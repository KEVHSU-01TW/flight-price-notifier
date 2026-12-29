import { Plane, ArrowUpRight, Radar } from "lucide-react";
import { lovable } from "@/integrations/lovable-client";
import { SiteHeader, SiteFooter } from "@/components/AuthControls";
import { useDocumentHead } from "@/lib/use-document-head";

export default function Dashboard() {
  useDocumentHead({
    title: "Your dashboard · Flight Price Notifier",
    description: "Your personal Flight Price Notifier dashboard.",
    ogTitle: "Your dashboard · Flight Price Notifier",
    ogDescription: "Your next adventure starts with a better fare.",
    robots: "noindex, nofollow",
  });

  // ProtectedRoute (in the router) already waits out isPending and redirects
  // signed-out visitors, so by the time this renders a session is present.
  const { data: session } = lovable.auth.useSession();
  if (!session)
    return (
      <div className="dashboard-loading" role="status">
        正在返回登入頁面…
      </div>
    );

  return (
    <div className="dashboard-page">
      <SiteHeader account />
      <main className="dashboard-main page-container">
        <div className="dashboard-heading">
          <span className="section-kicker">YOUR TRAVEL SPACE</span>
          <h1>
            Hi {session.user.email || session.user.name || "traveler"}
            <span className="greeting-dot">.</span>
          </h1>
          <p>很高興見到你。準備好迎接下一趟旅行了嗎？</p>
        </div>
        <section className="dashboard-empty">
          <div className="dashboard-illustration">
            <span className="empty-orbit" />
            <Plane size={46} strokeWidth={1.3} />
          </div>
          <div className="coming-soon">
            <span className="status-dot" />
            COMING SOON
          </div>
          <h2>好旅程，正在準備中。</h2>
          <p>你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。</p>
          <p className="empty-english">
            Your dashboard is coming soon. Route-subscription will be added in the next milestone.
          </p>
          <div className="future-routes">
            <span>
              <Radar size={16} />
              從台北出發
            </span>
            <span>
              東京 NRT
              <ArrowUpRight size={14} />
            </span>
            <span>
              首爾 ICN
              <ArrowUpRight size={14} />
            </span>
          </div>
        </section>
        <p className="dashboard-note">
          目前尚未啟用航線追蹤或票價通知。<span>Something worth looking forward to.</span>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
