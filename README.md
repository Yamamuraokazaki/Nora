# Nora

Standalone mobile-first fictional AI messenger. No application login, no Interlude dependencies, no server-side conversation storage, and no built-in provider key. The static site is in `site/`; its initial code and assets were migrated from the existing Nora publication.

## Deployment

Cloudflare Workers Static Assets, with a separate Worker named `nora` and an enabled workers.dev route. Run `npx wrangler deploy` from this repository after authenticating Wrangler to your own Cloudflare account. No build step or purchased infrastructure is required for static assets within the free service limits.

Alternatively, configure this repository's Actions secrets `CLOUDFLARE_API_TOKEN` (scoped to the intended account with Workers Scripts: Edit) and `CLOUDFLARE_ACCOUNT_ID`; run the **Deploy Nora to Cloudflare** workflow. Subsequent pushes to main deploy automatically. The workflow validates JavaScript and skips deployment safely if either secret is missing. Do not commit tokens. No Cloudflare Access policy is configured by the repository.

The API key for live chat is separate from Cloudflare credentials; enter your own free-model provider key in the app's settings. The app retains the key in page memory, not source or persistent storage. Check-ins are in-app only.

## Migration

Browser storage is scoped to an origin, so old messages won't automatically follow a domain change. Export conversation JSON from the old Nora site, then import it in the new site's settings. Re-select the wallpaper if desired. No existing deployment is deleted by this migration.
