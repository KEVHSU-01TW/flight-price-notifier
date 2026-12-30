// Vercel Function: the only server-side piece this app still needs once
// TanStack Start's SSR server is gone. Lovable Auth's OIDC token exchange and
// session-cookie signing (@lovable.dev/lovable-auth-js) run against the Fetch
// API (Request in, Response out) — the same contract this used under TanStack
// Start and under the Cloudflare Workers runtime it replaces, so it ports to
// Vercel unchanged. basePath defaults to /api/auth on both the client
// (src/integrations/auth/auth-client.ts) and the server.
//
// This file lives at a flat path (api/auth-handler.ts) rather than as a
// filesystem catch-all under api/auth/[...all].ts: on this project, Vercel's
// routing only dispatched to that catch-all for exactly one path segment
// (e.g. /api/auth/session matched, but /api/auth/sign-out/callback did not —
// it fell straight to Vercel's platform 404 before the function ever ran, so
// multi-segment auth flows like OIDC callbacks and federated sign-out broke).
// vercel.json instead rewrites every /api/auth/* request here explicitly, and
// the handler reads the original path straight off the incoming Request.
export const config = { runtime: "edge" };

export default async function handler(request: Request): Promise<Response> {
  const { getAuth } = await import("../src/integrations/auth/auth.server");
  const routes = getAuth().routes();
  const method = request.method.toUpperCase();
  const handle = method === "GET" ? routes.server.handlers.GET : routes.server.handlers.POST;
  return handle({ request });
}
