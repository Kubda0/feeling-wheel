# Feeling wheel

Feeling wheel at https://feelings.alunazee.org, hosted on Amplify (manual deploy, no Git connection) in us-west-2. Tap a feeling and the wheel spins it to the top and shows its path (core › secondary › outer).

- `site/index.html` — the whole app
- `bin/feeling-wheel.ts` — CDK entry point; region, domain and subdomain
- `lib/feeling-wheel-stack.ts` — Amplify app, `main` branch, custom domain
- `deploy-site.sh` — zips `site/` and uploads it to the `main` branch

Deploy: `npm install`, `npx cdk deploy`, then `./deploy-site.sh`.
