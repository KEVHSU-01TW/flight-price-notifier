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
//
// vercel.json rewrites every /api/auth/* request here, carrying the original
// sub-path in a `__path` query parameter (a rewrite's destination otherwise
// replaces the path the function sees, which would make every route look
// like "/api/auth-handler" to the SDK's own router). This handler rebuilds
// the Request with the original /api/auth/<sub-path> URL before handing it
// to the SDK, so routing, redirects, and cookies all see the real path.
export const config = { runtime: "edge" };

export default async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const capturedPath = url.searchParams.get("__path") ?? "";
  url.searchParams.delete("__path");
  url.pathname = `/api/auth/${capturedPath}`;

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const forwardedRequest = new Request(url.toString(), {
    method: request.method,
    headers: request.headers,
    body: hasBody ? request.body : undefined,
    // Required by the edge runtime when forwarding a streaming body.
    ...(hasBody ? { duplex: "half" } : {}),
  } as RequestInit);

  const { getAuth } = await import("../src/integrations/auth/auth.server");
  const routes = getAuth().routes();
  const method = forwardedRequest.method.toUpperCase();
  const handle = method === "GET" ? routes.server.handlers.GET : routes.server.handlers.POST;
  return handle({ request: forwardedRequest });
}
