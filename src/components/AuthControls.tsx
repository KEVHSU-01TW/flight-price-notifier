import { useState } from "react";
import { Link } from "react-router-dom";
import {
  SignInButton,
  SignUpButton,
  SignOutButton,
  ManageAccountButton,
} from "@lovable.dev/lovable-auth-js";
import { ArrowRight, LogOut, Settings2, Send } from "lucide-react";
import { lovable } from "@/integrations/lovable-client";
import { Button } from "@/components/ui/button";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Flight Price Notifier home">
      <span className="brand-mark">
        <Send size={21} strokeWidth={1.8} />
      </span>
      <span>
        Flight Price Notifier<span className="brand-chinese">機票降價通知</span>
      </span>
    </Link>
  );
}

export function AuthAction({
  kind = "signin",
  label,
  prominent = false,
}: {
  kind?: "signin" | "signup";
  label: string;
  prominent?: boolean;
}) {
  const [error, setError] = useState<string | null>(null);
  const Control = kind === "signup" ? SignUpButton : SignInButton;
  // Sessions are read reactively with useSession() everywhere (SiteHeader, ProtectedRoute),
  // so no router-invalidate step is needed after sign-in: the hook updates itself.
  return (
    <div className="auth-action">
      <Control
        client={lovable.auth}
        callbackURL="/app"
        errorCallbackURL="/sign-in"
        locale="zh-TW"
        onError={(e) => setError(e.message)}
      >
        <Button className={prominent ? "cta-button" : "header-signin"}>
          {label}
          <ArrowRight size={16} />
        </Button>
      </Control>
      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function AccountControls() {
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="account-controls">
      <ManageAccountButton
        client={lovable.auth}
        locale="zh-TW"
        onError={(e) => setError(e.message)}
      >
        <Button variant="ghost" aria-label="Manage account">
          <Settings2 />
          <span className="account-label">Manage account</span>
        </Button>
      </ManageAccountButton>
      <SignOutButton client={lovable.auth} callbackURL="/" onError={(e) => setError(e.message)}>
        <Button variant="outline">
          <LogOut />
          Sign Out
        </Button>
      </SignOutButton>
      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function SiteHeader({ account = false }: { account?: boolean }) {
  const { data: session } = lovable.auth.useSession();
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Brand />
        {account ? (
          <AccountControls />
        ) : (
          <div className="header-right">
            <a href="#how-it-works" className="nav-link">
              如何運作 <span>How it works</span>
            </a>
            {session ? (
              <Button asChild className="header-signin">
                <Link to="/app">
                  Dashboard / 儀表板
                  <ArrowRight />
                </Link>
              </Button>
            ) : (
              <AuthAction label="Sign in / 登入" />
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer page-container">
      <p>© 2026 Flight Price Notifier</p>
      <span>
        Made for your next adventure.
        <Send size={14} />
      </span>
    </footer>
  );
}
