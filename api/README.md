# T&E Card Grader API

Optional FastAPI visual-inspection service. Images are decoded, resized and re-encoded by the handler; the multipart framework may temporarily spool request bodies. The Docker Compose configuration mounts /tmp as ephemeral tmpfs. The service does not save photos or reports to application storage or a database.

## Local setup
- Python 3.12+
- Create a virtual environment and install requirements.txt.
- Copy .env.example to .env and load those values into the process environment.
- Configure OPENAI_API_KEY and OPENAI_MODEL only on the server.
- Keep AI_ANALYSIS_ENABLED=false until launch checks pass.
- Run: uvicorn main:app --reload

## Safeguards
- Every request requires explicit consent_to_external_processing=true.
- JPEG, PNG and WebP only; upload bytes, pixel count and resized edge length are configurable to limit decompression and memory abuse.
- Provider keys are server-only; never place them in browser code or commit them.
- Requests use store=false. Provider processing and retention remain subject to the provider's current terms and account controls.
- Basic in-memory throttling is a development guard, not production abuse protection.
- Add authentication, reverse-proxy rate limiting, monitoring and legal/privacy review before public enablement.
- The response is a structured visual observation, never authentication, a professional grade, grade prediction or market valuation.
- Container runs as a non-root user with a read-only root filesystem and ephemeral tmpfs for temporary request buffering.
- Do not publish port 8000 directly; keep it behind the HTTPS reverse proxy/private Docker network.
