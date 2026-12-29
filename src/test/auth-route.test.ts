import { describe, expect, it } from "vitest";
import { hasAppSession } from "@/lib/auth-route";

describe("Protected dashboard", () => {
  it("has no session for a signed-out visitor", () => {
    expect(hasAppSession(null)).toBe(false);
  });
  it("has a session for a visitor without requiring an email address", () => {
    expect(hasAppSession({ user: { id: "test-user" } })).toBe(true);
  });
});
