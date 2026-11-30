/**
 * Request helpers for route handlers (server side).
 */

const IP_RE = /^[0-9a-f:.]{3,45}$/i;
/** iyzico's documented placeholder IP, used when the client IP is unknown. */
const FALLBACK_IP = "85.34.78.112";

function firstHeader(req: Request, name: string): string {
  return (req.headers.get(name) ?? "").split(",")[0].trim();
}

function envOrigin(v: string | undefined, label: string): string | null {
  const raw = v?.trim();
  if (!raw) return null;
  try {
    return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).origin;
  } catch {
    console.error(`[origin] ${label} is not a valid URL — ignoring it`);
    return null;
  }
}

/**
 * Public origin of the site. Forwarded headers are never trusted:
 *   1. NEXT_PUBLIC_SITE_URL
 *   2. https://$VERCEL_PROJECT_PRODUCTION_URL on a Vercel production deploy
 *   3. https://$VERCEL_URL on any other Vercel deploy (previews)
 *   4. the request URL's own origin (local development)
 */
export function siteOrigin(req: Request): string {
  const configured = envOrigin(process.env.NEXT_PUBLIC_SITE_URL, "NEXT_PUBLIC_SITE_URL");
  if (configured) return configured;
  if (process.env.VERCEL_ENV === "production") {
    const prod = envOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL, "VERCEL_PROJECT_PRODUCTION_URL");
    if (prod) return prod;
  }
  const deploy = envOrigin(process.env.VERCEL_URL, "VERCEL_URL");
  if (deploy) return deploy;
  return new URL(req.url).origin;
}

/** Best-effort client IP (first x-forwarded-for hop, then x-real-ip). */
export function clientIp(req: Request): string {
  for (const name of ["x-forwarded-for", "x-real-ip"]) {
    const v = firstHeader(req, name);
    if (v && IP_RE.test(v)) return v;
  }
  return FALLBACK_IP;
}
