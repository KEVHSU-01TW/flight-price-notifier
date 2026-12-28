import { describe, expect, it } from "vitest";
import { requireAppSession } from "@/lib/auth-route";

describe("Protected dashboard", () => {
  it("refuses a signed-out visitor and sends them to sign-in", () => {
    let result: unknown;
    try { requireAppSession(null); } catch (error) { result = error; }
    expect(result).toMatchObject({ options: { to: "/sign-in" } });
  });
  it("allows a visitor with a session without requiring an email address", () => {
    expect(() => requireAppSession({ user: { id: "test-user" } })).not.toThrow();
  });
});