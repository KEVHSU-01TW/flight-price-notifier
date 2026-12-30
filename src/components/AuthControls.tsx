import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LogOut, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/hooks/use-session";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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

/**
 * Email/password form backed directly by Supabase Auth
 * (`supabase.auth.signUp` / `signInWithPassword`). Renders on the sign-in and
 * sign-up pages themselves.
 */
export function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const { data, error: authError } =
        mode === "signup"
          ? await supabase.auth.signUp({ email, password })
          : await supabase.auth.signInWithPassword({ email, password });

      if (authError) {
        setError(authError.message);
        return;
      }

      if (mode === "signup" && !data.session) {
        // The Supabase project requires confirming the email before a session starts.
        setAwaitingConfirmation(true);
        return;
      }

      navigate("/app");
    } finally {
      setSubmitting(false);
    }
  };

  if (awaitingConfirmation) {
    return (
      <div role="status" className="auth-explanation">
        帳號已建立，請查看你的信箱完成驗證後再登入。
        <br />
        Account created — check your email to confirm it, then sign in.
      </div>
    );
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="auth-field">
        <Label htmlFor={`${mode}-email`}>Email</Label>
        <Input
          id={`${mode}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>
      <div className="auth-field">
        <Label htmlFor={`${mode}-password`}>密碼 Password</Label>
        <Input
          id={`${mode}-password`}
          name="password"
          type="password"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          required
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      <Button type="submit" className="cta-button" disabled={submitting}>
        {submitting
          ? "請稍候… / Please wait…"
          : mode === "signup"
            ? "Create account / 註冊"
            : "Sign in / 登入"}
        <ArrowRight size={16} />
      </Button>
      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export function AccountControls() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    const { error: signOutError } = await supabase.auth.signOut();
    setSigningOut(false);
    if (signOutError) {
      setError(signOutError.message);
      return;
    }
    navigate("/");
  };

  return (
    <div className="account-controls">
      <Button variant="outline" onClick={handleSignOut} disabled={signingOut}>
        <LogOut />
        Sign Out
      </Button>
      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function SiteHeader({ account = false }: { account?: boolean }) {
  const { data: session } = useSession();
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
              <Button asChild className="header-signin">
                <Link to="/sign-in">
                  Sign in / 登入
                  <ArrowRight />
                </Link>
              </Button>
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
