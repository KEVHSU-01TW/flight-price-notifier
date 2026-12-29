import { matchRoutes } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { routes } from "@/router";

// Match routes without rendering: rendering would run ProtectedRoute's live
// auth-client session check, which needs a browser/network this test lacks.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const matches = matchRoutes(routes, "/");

    expect(matches?.at(-1)?.route.path).not.toBe("*");
  });

  it("matches the dashboard route for /app", () => {
    const matches = matchRoutes(routes, "/app");

    expect(matches?.at(-1)?.route.path).toBe("app");
  });

  it("falls back to the not-found route for an unknown path", () => {
    const matches = matchRoutes(routes, "/this-page-does-not-exist");

    expect(matches?.at(-1)?.route.path).toBe("*");
  });
});
