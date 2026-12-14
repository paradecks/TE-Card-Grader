/* T&E personal inspection report model — observations are not professional grades. */
(function(root){
 'use strict';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function section(title,body){return '<section class="report-section"><h3>'+esc(title)+'</h3>'+body+'</section>'}
 function render(record){
  const r=record||{},i=r.identity||{},c=r.condition||{},m=r.centering||{},e=r.evidence||{},collection=r.collection||{};
  const title=[i.year,i.manufacturer,i.subject,i.cardNumber].filter(Boolean).join(' · ')||'Untitled card';
  const field=(label,value)=>'<div><b>'+esc(label)+'</b><span>'+esc(value||'Not assessed')+'</span></div>';
  const sports=r.editionData?.sports||{};
  const sportsFields='<div class="report-fields">'+field('Sport',sports.sport)+field('League',sports.league)+field('Team',sports.team)+field('Parallel / insert',sports.parallel)+field('Serial numbering',sports.serialNumber)+field('Rookie designation',sports.rookie)+field('Autograph / memorabilia',sports.autograph)+'</div>';
  const observations=[
   field('Corners',c.corners),field('Edges',c.edges),field('Surface',c.surface),
   field('Overall personal assessment',c.overall)
  ].join('');
  const centering=[field('Left : Right',m.horizontal),field('Top : Bottom',m.vertical),
   field('Measurement method',m.method==='eight-point-image-plane'?'Eight-point image-plane marking':'Manual border entry'),
   field('Raw border values',[m.left,m.right,m.top,m.bottom].map(v=>v==null?'—':v).join(' / '))].join('');
  const safeImage=src=>['data:image/png;base64,','data:image/jpeg;base64,','data:image/webp;base64,','data:image/gif;base64,'].some(prefix=>String(src||'').startsWith(prefix));
  const imageMarkup=[e.frontImage,e.backImage].map((src,n)=>safeImage(src)?'<figure><img class="report-evidence-img" alt="'+(n?'Back':'Front')+' card evidence" src="'+src+'"><figcaption>'+(n?'Back':'Front')+' image · local evidence</figcaption></figure>':'').join('');
  const evidence=field('Front image',e.frontImage?'Attached in local record':'Not attached')+field('Back image',e.backImage?'Attached in local record':'Not attached')+field('Photo notes',e.photoNotes)+imageMarkup;
  const ai=r.aiAnalysis?'<p>'+esc(r.aiAnalysis.summary||'AI inspection completed.')+'</p><p><b>Provider / model:</b> '+esc((r.aiAnalysis.provider||'unspecified')+' / '+(r.aiAnalysis.model||'unspecified'))+' · <b>Analyzed:</b> '+esc(r.aiAnalysis.analyzed_at||'not recorded')+'</p><div class="report-fields">'+(r.aiAnalysis.observations||[]).map(o=>'<div><b>'+esc(o.category)+' · '+esc(o.severity)+' · confidence '+esc(o.confidence)+'</b><span>'+esc(o.finding)+' — '+esc(o.evidence_location)+'</span></div>').join('')+'</div><p><b>Image quality:</b> '+esc(r.aiAnalysis.image_quality?.overall_confidence??'Not supplied')+' · '+esc(r.aiAnalysis.image_quality?.front_notes||'')+' '+esc(r.aiAnalysis.image_quality?.back_notes||'')+'</p><p><b>Limitations:</b> '+esc(r.aiAnalysis.limitations||'')+'</p><p>AI output is an estimate and requires human review.</p>':'<p>No AI analysis is attached to this record. Visual observations remain collector-entered.</p>';
  return '<article class="te-report"><p class="report-kicker">T&amp;E · PERSONAL COLLECTOR INSPECTION</p><h2>'+esc(title)+'</h2><p class="report-disclaimer">Personal documentation only — not authentication, a professional grade, or a prediction of any grading company result.</p>'+
   section('01 · Card identification','<div class="report-fields">'+field('Subject',i.subject)+field('Year',i.year)+field('Manufacturer',i.manufacturer)+field('Set',i.setName)+field('Card number',i.cardNumber)+field('Personal record ID',i.recordId)+'</div>')+
   section('01A · Sports card details',sportsFields)+section('02 · Centering measurements','<div class="report-fields">'+centering+'</div><p>Measurements depend on image angle, crop, point placement and consistent border measurement. Perspective correction is not performed.</p>')+
   section('03 · Condition observations','<div class="report-fields">'+observations+'</div><p>'+esc(c.notes||'No additional condition notes supplied.')+'</p>')+
   section('04 · Image evidence','<div class="report-fields">'+evidence+'</div>')+
   section('05 · Automated analysis status',ai)+
   section('06 · Method, confidence & limitations','<p>Only values explicitly marked as measurements are calculated. Condition labels are personal observations. No automated defect detection, card authentication, market valuation, or third-party grade prediction is claimed. Review the card under suitable lighting and confirm every observation yourself.</p>')+
   section('07 · Record provenance','<div class="report-fields">'+field('Created',r.provenance?.createdAt||r.created)+field('Updated',r.provenance?.updatedAt)+field('Source',r.provenance?.source||'user-entered')+'</div>')+
   section('08 · Collection details','<div class="report-fields">'+field('Tags',(collection.tags||[]).join(', '))+field('Acquired on',collection.acquiredOn)+field('Acquisition source',collection.source)+'</div>')+'</article>';
 }
 root.TECardReport={render};
})(window);
