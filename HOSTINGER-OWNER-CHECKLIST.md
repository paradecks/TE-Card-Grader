# Hostinger Setup — Owner Handoff Checklist

This project is prepared for GitHub-first deployment. No App Builder is involved. GitHub remains the source of truth.

## What is prepared

- Static product website and workbench under the repository root.
- Optional FastAPI AI service in `api/`.
- Docker Compose API service with a non-root runtime, read-only filesystem, tmpfs, resource caps, healthcheck and port bound to `127.0.0.1:8000`.
- Nginx HTTPS reverse-proxy location in `deploy/nginx-api-location.conf`.
- Baseline HTTPS security headers in `deploy/nginx-security-headers.conf`.
- Nginx shared rate/connection zones in `deploy/nginx-rate-limit-http.conf`.
- AI disabled by default; no provider secret or model ID is committed.
- API container uses read-only root filesystem and ephemeral tmpfs for temporary request buffers.

## Decisions/information needed before server setup

1. **Subdomain:** choose the public hostname (suggestion: `cards.creativeentire.store`, subject to availability and your preference).
2. **Hostinger server:** confirm whether the existing Hostinger KVM VPS used for THEORY should host this project too, or whether a separate hosting plan/VPS is preferred. Do not deploy until the current server's domains, ports, reverse proxy and resource use have been checked.
3. **DNS and access:** the subdomain must be created in Hostinger and pointed to the chosen server. Provide access through an approved Hostinger connection/session or perform the guided steps yourself; do not paste passwords, SSH private keys or API secrets into chat.
4. **AI provider:** the current optional adapter uses OpenAI Responses. Before enabling it, choose a model and a spending/usage ceiling. Add the API key directly to the server's protected environment file, never to GitHub or browser code.
5. **License:** confirm the license for the two free products before describing them as open source. Until then they are free-to-use product plans with source rights reserved.
6. **Pricing:** approve or revise the provisional premium proposals only after the feature scope and service costs are verified.

## Suggested deployment shape

- Hostinger subdomain document root serves the static website and browser workbench over HTTPS.
- Docker Compose runs the API service privately.
- Nginx proxies only `/api/` to loopback port 8000.
- AI remains disabled until production authentication, rate limiting, privacy/retention disclosures, model evaluation and usage limits are ready.

## First server session

1. From an SSH session, clone the launch branch and run the read-only preflight:\n   `git clone --branch launch/sports-flagship-site https://github.com/paradecks/TE-Card-Grader.git`\n   `cd TE-Card-Grader`\n   `sudo bash deploy/hostinger-preflight.sh`\n   It reports OS, resources, container names/ports and web-server status without printing environment secrets. Review the output before sharing it. This verifies the current VPS operating system, Docker/Compose versions, Nginx/Apache setup, ports, disk/RAM and current deployments.
2. Choose an isolated project directory and Docker network. Never overwrite the THEORY stack or its data.
3. Create the subdomain and document root; verify DNS and HTTPS.
4. Deploy the static site from the approved GitHub branch.
5. Deploy the optional API container with `AI_ANALYSIS_ENABLED=false`.
6. Include `deploy/nginx-rate-limit-http.conf` inside the Nginx `http {}` context. Add `deploy/nginx-security-headers.conf` and `deploy/nginx-api-location.conf` to the HTTPS virtual host, validate Nginx, reload it and verify `/api/health` through HTTPS.
7. Test the free tools first. Keep AI disabled until the separate security and privacy gates pass.

## Do not send in chat

- Hostinger account password.
- SSH private key or passphrase.
- OpenAI API key.
- Database credentials or other server secrets.

Use Hostinger's secure control panel or a protected server-side environment file for secrets.
