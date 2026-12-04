/**
 * Resolves the public URL of the running deployment.
 *
 * Nothing in the app hard-codes a domain. Order of precedence:
 *  1. NEXT_PUBLIC_SITE_URL   — set this when a custom domain is attached
 *  2. VERCEL_PROJECT_PRODUCTION_URL — the stable *.vercel.app production URL
 *  3. VERCEL_URL             — the per-deployment preview URL
 *  4. http://localhost:3000  — local development
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (prod) return `https://${prod}`;
  const preview = process.env.VERCEL_URL;
  if (preview) return `https://${preview}`;
  return "http://localhost:3000";
}
