import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Send, ArrowLeft } from "lucide-react";
import { AuthAction, Brand, SiteFooter } from "@/components/AuthControls";

export const Route = createFileRoute("/sign-up")({
  beforeLoad: ({ context }) => { if (context.session) throw redirect({ to: "/app" }); },
  head: () => ({ meta: [{ title: "Create account · Flight Price Notifier" }, { name: "description", content: "Create your Flight Price Notifier account with an email and password." }, { property: "og:title", content: "Create account · Flight Price Notifier" }, { property: "og:description", content: "A better price. Your next adventure." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: SignUp,
});

function SignUp() {
  return <div className="auth-page"><header className="page-container auth-header"><Brand /><Link className="secondary-link" to="/"><ArrowLeft size={16} />返回首頁</Link></header><main className="auth-main"><section className="auth-panel"><span className="feature-icon"><Send size={26} /></span><span className="section-kicker">GOOD FARES. GREAT POSSIBILITIES.</span><h1>你的旅程，從這裡開始。</h1><p className="auth-subtitle">Create your Flight Price Notifier account</p><p className="auth-explanation">用 email 和密碼建立帳號。<br />讓下一趟旅行，多一點可能。</p><AuthAction kind="signup" label="Create account / 註冊" prominent /><p className="auth-switch">已經有帳號？ <Link to="/sign-in">登入 <span>Sign in</span></Link></p><div className="auth-secure">註冊將在安全頁面開啟，不需要確認 email。</div></section></main><SiteFooter /></div>;
}