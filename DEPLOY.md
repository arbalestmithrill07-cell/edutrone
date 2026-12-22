# Deploying EduTrone — free link now, custom domain later

EduTrone has **no hard-coded domain**. Every absolute URL (SEO metadata, OG image,
sitemap, robots, the Settings → Domain card) comes from `lib/site.ts`:

1. `NEXT_PUBLIC_SITE_URL` (set this once you have a custom domain)
2. `VERCEL_PROJECT_PRODUCTION_URL` (the free `*.vercel.app` address — automatic)
3. `VERCEL_URL` (preview deployments — automatic)
4. `http://localhost:3000` (local)

So you can share the free link today and switch to a custom domain later without code changes.

## Automatic deploys

The GitHub repo is connected to Vercel: every push to `master` updates https://edutrone.vercel.app.
Pushes to other branches create preview deployments. The manual steps below are only a fallback.

## 1. Publish a free shareable link (Vercel)

One-time: create a free account at https://vercel.com (sign up with GitHub or email).

```powershell
pnpm dlx vercel login
```

```powershell
pnpm dlx vercel --prod
```

Answer the prompts (scope: your account, project name: `edutrone`). Vercel prints a URL such as
`https://edutrone.vercel.app` (or `edutrone-<something>.vercel.app` if the name is taken).
That is the link you send to your client. Redeploy after changes with the same `vercel --prod` command.

### Demo logins for your client
Open the link → **Log in** → pick a role (Admin, Teacher, Counselor, Student, Guardian).
No password is needed in the Phase 1 demo; every visitor sees the same sample school.

### Optional: hide the demo from the public
In Vercel → Project → Settings → **Deployment Protection**, enable password protection
(Pro plan) or Vercel Authentication, and share the password with your client only.

## 2. Add a custom domain later

1. Buy the domain (e.g. `edutrone.com`) from any registrar.
2. Vercel → Project → Settings → **Domains** → Add `edutrone.com` and `app.edutrone.com`.
3. At your registrar, add the DNS records Vercel shows (usually an `A` record `76.76.21.21`
   for the apex and a `CNAME` to `cname.vercel-dns.com` for `app`).
4. Vercel → Settings → **Environment Variables** → add `NEXT_PUBLIC_SITE_URL=https://app.edutrone.com`
   (or the marketing domain) → **Redeploy**.

The old `*.vercel.app` link keeps working, so links already shared don't break.

## 3. A client wants *their own* domain (white-label)

For a client such as `portal.northside.edu`:

1. Add `portal.northside.edu` under the same Vercel project → Domains.
2. The client adds a `CNAME portal → cname.vercel-dns.com` record at their DNS provider.
3. Vercel issues HTTPS automatically. Their users log in at their own address.

In Phase 2, each organization gets a `custom_domain` column; middleware maps the incoming host to the
organization so branding (logo upload in Settings → Branding) is applied per client.
