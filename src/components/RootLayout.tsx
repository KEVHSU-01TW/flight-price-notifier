import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, useRouteError } from "react-router-dom";
import { useEffect } from "react";
import { AuthSessionProvider } from "@lovable.dev/lovable-auth-js";
import { lovable } from "@/integrations/lovable-client";
import { reportLovableError } from "@/lib/lovable-error-reporting";

// One QueryClient for the whole app lifetime: this is a client-only SPA now, so
// there is no per-request SSR instance to worry about leaking cache between users.
const queryClient = new QueryClient();

export function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* No server-rendered session anymore: the client resolves it after mount,
          same as any other client-only auth SDK usage. */}
      <AuthSessionProvider client={lovable.auth} session={null}>
        <Outlet />
      </AuthSessionProvider>
    </QueryClientProvider>
  );
}

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ErrorBoundaryPage() {
  const error = useRouteError();

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
