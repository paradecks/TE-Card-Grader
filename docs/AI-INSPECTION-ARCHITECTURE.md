# AI inspection architecture

The optional FastAPI service in api/ accepts front/back card images only after explicit per-request consent. It validates and re-encodes images in memory and calls the OpenAI Responses API using server-side credentials and strict structured output.

Official technical references:
- [Image and vision inputs](https://developers.openai.com/api/docs/guides/images-vision)
- [Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create)

AI is disabled by default. OPENAI_API_KEY and OPENAI_MODEL are server-only environment variables; no model default is hard-coded. store=false is requested, but this is not a blanket promise about provider-side retention.

Before public enablement: select a model and measure cost on representative cards; review provider data terms; add authentication and production rate limiting; test corrupt/oversized/adversarial uploads; validate HTTPS proxy routing; run a human-reviewed evaluation set; publish privacy, terms and AI disclosures. Keep AI disabled until complete.

AI outputs are visible observations with evidence location, confidence, severity and human-review flags. It must not authenticate, claim exact variants without evidence, predict third-party grades, invent market value or issue a professional grade. Geometric centering remains separate from visual impressions.


The Hostinger deployment includes a shared Nginx request-rate and connection limit (`deploy/nginx-rate-limit-http.conf` plus directives in `deploy/nginx-api-location.conf`). These are baseline controls, not a substitute for authentication, monitoring or a managed abuse-prevention system.
