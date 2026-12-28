import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { LockKeyhole, ArrowLeft } from "lucide-react";
import { AuthAction, Brand, SiteFooter } from "@/components/AuthControls";

export const Route = createFileRoute("/sign-in")({
  validateSearch: (search: Record<string, unknown>): { error?: string; error_description?: string } => ({ ...(typeof search["error"] === "string" ? { error: search["error"] } : {}), ...(typeof search["error_description"] === "string" ? { error_description: search["error_description"] } : {}) }),
  beforeLoad: ({ context, search }) => { if (context.session && !search.error) throw redirect({ to: "/app" }); },
  head: () => ({ meta: [{ title: "Sign in · Flight Price Notifier" }, { name: "description", content: "Sign in securely to your Flight Price Notifier account." }, { property: "og:title", content: "Sign in · Flight Price Notifier" }, { property: "og:description", content: "Your next adventure starts here." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: SignIn,
});

function SignIn() {
  const { error, error_description } = Route.useSearch();
  return <div className="auth-page"><header className="page-container auth-header"><Brand /><Link className="secondary-link" to="/"><ArrowLeft size={16} />返回首頁</Link></header><main className="auth-main"><section className="auth-panel"><span className="feature-icon"><LockKeyhole size={26} /></span><span className="section-kicker">YOUR NEXT ADVENTURE AWAITS</span><h1>歡迎回來。</h1><p className="auth-subtitle">Sign in to Flight Price Notifier</p><p className="auth-explanation">使用你的 email 和密碼安全登入。<br />登入後，我們會帶你回到專屬儀表板。</p>{error && <div role="alert" className="auth-alert"><strong>Sign-in did not complete.</strong><p>{error_description || "Please try signing in again."}</p></div>}<AuthAction label="Sign in / 登入" prominent /><p className="auth-switch">還沒有帳號？ <Link to="/sign-up">建立帳號 <span>Create account</span></Link></p><div className="auth-secure"><LockKeyhole size={13} />Email、密碼與忘記密碼功能將在安全登入頁面開啟。</div></section></main><SiteFooter /></div>;
}