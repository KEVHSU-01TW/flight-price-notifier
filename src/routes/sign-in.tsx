import { Link, Navigate, useSearchParams } from "react-router-dom";
import { LockKeyhole, ArrowLeft } from "lucide-react";
import { AuthAction, Brand, SiteFooter } from "@/components/AuthControls";
import { lovable } from "@/integrations/lovable-client";
import { hasAppSession } from "@/lib/auth-route";
import { useDocumentHead } from "@/lib/use-document-head";

export default function SignIn() {
  useDocumentHead({
    title: "Sign in · Flight Price Notifier",
    description: "Sign in securely to your Flight Price Notifier account.",
    ogTitle: "Sign in · Flight Price Notifier",
    ogDescription: "Your next adventure starts here.",
  });

  const [searchParams] = useSearchParams();
  const error = searchParams.get("error") ?? undefined;
  const errorDescription = searchParams.get("error_description") ?? undefined;

  // Signed-in visitors skip straight to the dashboard — unless they were just
  // bounced back here with a sign-in error to show.
  const { data: session, isPending } = lovable.auth.useSession();
  if (!isPending && hasAppSession(session) && !error) {
    return <Navigate to="/app" replace />;
  }

  return (
    <div className="auth-page">
      <header className="page-container auth-header">
        <Brand />
        <Link className="secondary-link" to="/">
          <ArrowLeft size={16} />
          返回首頁
        </Link>
      </header>
      <main className="auth-main">
        <section className="auth-panel">
          <span className="feature-icon">
            <LockKeyhole size={26} />
          </span>
          <span className="section-kicker">YOUR NEXT ADVENTURE AWAITS</span>
          <h1>歡迎回來。</h1>
          <p className="auth-subtitle">Sign in to Flight Price Notifier</p>
          <p className="auth-explanation">
            使用你的 email 和密碼安全登入。
            <br />
            登入後，我們會帶你回到專屬儀表板。
          </p>
          {error && (
            <div role="alert" className="auth-alert">
              <strong>Sign-in did not complete.</strong>
              <p>{errorDescription || "Please try signing in again."}</p>
            </div>
          )}
          <AuthAction label="Sign in / 登入" prominent />
          <p className="auth-switch">
            還沒有帳號？{" "}
            <Link to="/sign-up">
              建立帳號 <span>Create account</span>
            </Link>
          </p>
          <div className="auth-secure">
            <LockKeyhole size={13} />
            Email、密碼與忘記密碼功能將在安全登入頁面開啟。
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
