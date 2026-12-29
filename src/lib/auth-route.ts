// A session is present once the client confirms sign-in. Kept as a small pure
// function so route guards (and their tests) don't need to render anything.
export function hasAppSession(session: unknown): boolean {
  return session != null;
}
