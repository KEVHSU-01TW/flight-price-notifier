import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { lovable } from "@/integrations/lovable-client";
import { hasAppSession } from "@/lib/auth-route";

// Client-side replacement for the old server-rendered `beforeLoad` guard: there is
// no request/cookie to read during SSR anymore, so the guard waits for the auth
// client to resolve the session in the browser before deciding.
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { data: session, isPending } = lovable.auth.useSession();

  if (isPending) {
    return (
      <div className="dashboard-loading" role="status">
        正在載入你的旅程…
      </div>
    );
  }

  if (!hasAppSession(session)) {
    return <Navigate to="/sign-in" replace />;
  }

  return <>{children}</>;
}

// Signed-in visitors land on /app instead of seeing the sign-in / sign-up forms again.
export function RedirectIfSignedIn({ children }: { children: ReactNode }) {
  const { data: session, isPending } = lovable.auth.useSession();

  if (!isPending && hasAppSession(session)) {
    return <Navigate to="/app" replace />;
  }

  return <>{children}</>;
}
