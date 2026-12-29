import { Link } from "react-router-dom";
import { Send, ArrowLeft } from "lucide-react";
import { AuthAction, Brand, SiteFooter } from "@/components/AuthControls";
import { RedirectIfSignedIn } from "@/components/ProtectedRoute";
import { useDocumentHead } from "@/lib/use-document-head";

export default function SignUp() {
  useDocumentHead({
    title: "Create account · Flight Price Notifier",
    description: "Create your Flight Price Notifier account with an email and password.",
    ogTitle: "Create account · Flight Price Notifier",
    ogDescription: "A better price. Your next adventure.",
  });

  return (
    <RedirectIfSignedIn>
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
              <Send size={26} />
            </span>
            <span className="section-kicker">GOOD FARES. GREAT POSSIBILITIES.</span>
            <h1>你的旅程，從這裡開始。</h1>
            <p className="auth-subtitle">Create your Flight Price Notifier account</p>
            <p className="auth-explanation">
              用 email 和密碼建立帳號。
              <br />
              讓下一趟旅行，多一點可能。
            </p>
            <AuthAction kind="signup" label="Create account / 註冊" prominent />
            <p className="auth-switch">
              已經有帳號？{" "}
              <Link to="/sign-in">
                登入 <span>Sign in</span>
              </Link>
            </p>
            <div className="auth-secure">註冊將在安全頁面開啟，不需要確認 email。</div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </RedirectIfSignedIn>
  );
}
