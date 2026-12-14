"""Opt-in T&E visual inspection API. Uploads are not persisted to application storage."""
from __future__ import annotations
import base64, io, json, os, time, warnings
from collections import defaultdict, deque
from typing import Any
from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from PIL import Image, UnidentifiedImageError
from openai import OpenAI

MAX_BYTES=int(os.getenv("MAX_IMAGE_BYTES","8388608"))
MAX_EDGE=int(os.getenv("MAX_IMAGE_EDGE","2000"))
MAX_PIXELS=int(os.getenv("MAX_IMAGE_PIXELS","25000000"))
Image.MAX_IMAGE_PIXELS=MAX_PIXELS
WINDOW=int(os.getenv("AI_RATE_LIMIT_WINDOW_SECONDS","900"))
LIMIT=int(os.getenv("AI_RATE_LIMIT_COUNT","3"))
hits:dict[str,deque[float]]=defaultdict(deque)
app=FastAPI(title="T&E Card Grader API",version="0.1.0")

SCHEMA:dict[str,Any]={
 "type":"object","additionalProperties":False,
 "properties":{
  "summary":{"type":"string"},
  "card_identification_candidate":{"type":"string"},
  "identification_confidence":{"type":"number","minimum":0,"maximum":1},
  "image_quality":{"type":"object","additionalProperties":False,"properties":{
   "overall_confidence":{"type":"number","minimum":0,"maximum":1},
   "front_notes":{"type":"string"},"back_notes":{"type":"string"},
   "retake_recommended":{"type":"boolean"}},
   "required":["overall_confidence","front_notes","back_notes","retake_recommended"]},
  "observations":{"type":"array","items":{"type":"object","additionalProperties":False,
   "properties":{
    "category":{"type":"string","enum":["corners","edges","surface","print_or_finish","centering_visual","image_quality"]},
    "finding":{"type":"string"},"evidence_location":{"type":"string"},
    "confidence":{"type":"number","minimum":0,"maximum":1},
    "severity":{"type":"string","enum":["none","minor","moderate","major","uncertain"]},
    "human_review_required":{"type":"boolean"}},
   "required":["category","finding","evidence_location","confidence","severity","human_review_required"]}},
  "limitations":{"type":"string"},"human_review_required":{"type":"boolean"}},
 "required":["summary","card_identification_candidate","identification_confidence","image_quality","observations","limitations","human_review_required"]}

INSTRUCTIONS="""Inspect only what is visible in the supplied card photographs. Do not authenticate,
verify certification, identify exact parallels or print runs without evidence, estimate market value,
predict professional grades, or assign any numeric/professional grade. Never infer unseen defects.
Describe each visible observation with a specific location, confidence and severity. Glare, sleeves,
shadows, blur, crop, perspective, low resolution and partial views lower confidence and may warrant
a retake. Visual centering impressions are not measurements; refer users to the separate geometric
centering tool. Empty findings are better than invented findings. Every finding requires human review.
This is a personal inspection aid, not grading or authentication."""

def rate_limit(key:str)->None:
 now=time.monotonic(); q=hits[key]
 while q and now-q[0]>WINDOW:q.popleft()
 if len(q)>=LIMIT:raise HTTPException(429,"AI inspection limit reached; try later.")
 q.append(now)

async def encode_image(file:UploadFile|None)->str|None:
 if file is None:return None
 if (file.content_type or "").lower() not in {"image/jpeg","image/png","image/webp"}:
  raise HTTPException(415,"Use a JPEG, PNG or WebP image.")
 raw=await file.read(MAX_BYTES+1)
 if not raw or len(raw)>MAX_BYTES:raise HTTPException(413,"Image is empty or exceeds the configured size limit.")
 try:
  with warnings.catch_warnings():
   warnings.simplefilter("error",Image.DecompressionBombWarning)
   with Image.open(io.BytesIO(raw)) as im:
    if im.width*im.height>MAX_PIXELS:raise HTTPException(413,"Image dimensions exceed the configured pixel limit.")
    im.verify()
   with Image.open(io.BytesIO(raw)) as im:
    if im.width*im.height>MAX_PIXELS:raise HTTPException(413,"Image dimensions exceed the configured pixel limit.")
    im=im.convert("RGB");im.thumbnail((MAX_EDGE,MAX_EDGE))
    out=io.BytesIO();im.save(out,format="JPEG",quality=88,optimize=True)
 except HTTPException:raise
 except (Image.DecompressionBombError,Image.DecompressionBombWarning):
  raise HTTPException(413,"Image dimensions exceed the configured pixel limit.")
 except (UnidentifiedImageError,OSError,ValueError):
  raise HTTPException(400,"The uploaded file is not a readable image.")
 return "data:image/jpeg;base64,"+base64.b64encode(out.getvalue()).decode("ascii")

@app.get("/api/health")
def health():
 configured=bool(os.getenv("OPENAI_API_KEY") and os.getenv("OPENAI_MODEL"))
 enabled=os.getenv("AI_ANALYSIS_ENABLED","false").lower()=="true"
 return {"ok":True,"ai_enabled":enabled and configured,"provider":"openai" if enabled and configured else None}

@app.post("/api/analyze")
async def analyze(request:Request,consent_to_external_processing:str=Form(...),
 front_image:UploadFile|None=File(None),back_image:UploadFile|None=File(None),
 card_context:str=Form("")):
 if consent_to_external_processing.lower()!="true":
  raise HTTPException(400,"Explicit consent is required before sending images to an AI provider.")
 if os.getenv("AI_ANALYSIS_ENABLED","false").lower()!="true":
  raise HTTPException(503,"AI analysis is not enabled on this deployment.")
 key,model=os.getenv("OPENAI_API_KEY"),os.getenv("OPENAI_MODEL")
 if not key or not model:raise HTTPException(503,"AI provider is not configured.")
 client_ip=request.headers.get("x-real-ip") or (request.client.host if request.client else "unknown")
 rate_limit(client_ip)
 front,back=await encode_image(front_image),await encode_image(back_image)
 if not front and not back:raise HTTPException(400,"Upload at least one card image.")
 content=[{"type":"input_text","text":"Inspect cautiously. Collector context (unverified): "+card_context[:1000]}]
 if front:content += [{"type":"input_text","text":"FRONT IMAGE"},{"type":"input_image","image_url":front,"detail":"high"}]
 if back:content += [{"type":"input_text","text":"BACK IMAGE"},{"type":"input_image","image_url":back,"detail":"high"}]
 try:
  response=OpenAI(api_key=key).responses.create(model=model,instructions=INSTRUCTIONS,
   input=[{"role":"user","content":content}],
   text={"format":{"type":"json_schema","name":"card_visual_inspection","strict":True,"schema":SCHEMA}},
   store=False,max_output_tokens=1800)
  if getattr(response,"status",None)!="completed":
   raise HTTPException(502,"The AI provider did not complete the inspection. Please try again with clearer images.")
  for item in (getattr(response,"output",None) or []):
   if getattr(item,"type",None)=="message":
    for part in (getattr(item,"content",None) or []):
     if getattr(part,"type",None)=="refusal":
      raise HTTPException(422,"The AI provider declined this inspection request.")
  if not response.output_text:raise HTTPException(502,"The provider returned no inspection result.")
  result=json.loads(response.output_text)
  result.update({"provider":"openai","model":model,"analyzed_at":time.strftime("%Y-%m-%dT%H:%M:%SZ",time.gmtime()),
   "human_review_required":True,"external_processing_consent":True})
  return result
 except HTTPException:raise
 except Exception:
  raise HTTPException(502,"AI inspection failed. This service did not save the image or report.")
