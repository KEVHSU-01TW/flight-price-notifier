import { redirect } from "@tanstack/react-router";

export function requireAppSession(session: unknown) {
  if (!session) throw redirect({ to: "/sign-in" });
}