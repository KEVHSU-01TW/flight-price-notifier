// Created by the Lovable Auth integration. Edit to tune SDK options; it is
// only re-created when deleted.
import { createAuthServer, type AuthServer } from "@lovable.dev/lovable-auth-js/server";

// Relative import, not the "@/" alias: the Vercel Edge Function bundler for
// api/auth/[...all].ts only resolves relative imports, not tsconfig paths.
import { AUTH_SETUP } from "./setup";

let instance: AuthServer | null = null;

export function getAuth(): AuthServer {
  if (!instance) {
    instance = createAuthServer({
      setup: AUTH_SETUP,
      trustRequestOrigin: true,
      errorURL: "/sign-in",
    });
  }
  return instance;
}
