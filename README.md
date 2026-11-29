# infervue.com landing page

Two static pages: `index.html` (English, at infervue.com) and `es/index.html` (Spanish, at infervue.com/es/), linked by the EN/ES switch in the header. Fonts load from Google Fonts. There is no build step and no backend. Upload the whole folder, including `es/`.

When you change copy on one page, change it on the other too.

The quote form opens the visitor's email app with their details filled in, addressed to **hello@infervue.com**. Set up that address first (Shopify → Settings → Domains → infervue.com → Email forwarding), or the requests go nowhere.

## Preview locally

```bash
python3 -m http.server 8743
```

Then open http://localhost:8743.

## Put it online (pick one)

### Option A: Netlify (simplest)

1. Go to app.netlify.com → Add new site → Deploy manually, and drag this folder in.
2. Site configuration → Domain management → Add a domain → `infervue.com`.
3. In Shopify (Settings → Domains → infervue.com → DNS settings → Manage):
   - Set the `@` A record to `75.2.60.5`, replacing Shopify's `23.227.38.66`.
   - Set the `www` CNAME to `<your-site>.netlify.app`, replacing `shops.myshopify.com`.
4. Netlify issues the HTTPS certificate once DNS updates (minutes to a few hours).

### Option B: GitHub Pages

1. Push this folder to a repository and enable Pages (Settings → Pages → Deploy from branch).
2. Set the custom domain to `infervue.com` in Pages settings.
3. In Shopify DNS:
   - Four A records on `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - The `www` CNAME to `<your-user>.github.io`.
4. Tick "Enforce HTTPS" once the certificate is ready.

Before changing DNS, turn off the redirect to riikkza.com on the domain page in Shopify. Shopify may also require you to disconnect the domain from the Online Store before it lets you edit the `@` and `www` records.

Check the current Netlify and GitHub IPs in their docs before you edit DNS.

## Before you publish

- [ ] hello@infervue.com forwarding works (send yourself a test).
- [ ] You're happy showing your name and role in the Team section.
- [ ] You're ready to offer free pilots publicly.
- [ ] Optional: add a Spanish version for Chile.
