// Vercel Edge Function: the only server-side piece this app still needs once
// TanStack Start's SSR server is gone. Lovable Auth's OIDC token exchange and
// session-cookie signing (@lovable.dev/lovable-auth-js) run against the Fetch
// API (Request in, Response out) — the same contract this used under TanStack
// Start and under the Cloudflare Workers runtime it replaces, so it ports to
// Vercel's Edge runtime unchanged. basePath defaults to /api/auth on both the
// client (src/integrations/auth/auth-client.ts) and the server, matching this
// route's path.
export const config = { runtime: "edge" };

export default async function handler(request: Request): Promise<Response> {
  const { getAuth } = await import("../../src/integrations/auth/auth.server");
  const routes = getAuth().routes();
  const method = request.method.toUpperCase();
  const handle = method === "GET" ? routes.server.handlers.GET : routes.server.handlers.POST;
  return handle({ request });
}
