import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Radar,
  Mail,
  CircleCheck,
  Plane,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/AuthControls";
import { Button } from "@/components/ui/button";
import { useDocumentHead } from "@/lib/use-document-head";
import globe from "@/assets/flight-globe.png.asset.json";

const features = [
  {
    icon: Radar,
    number: "01",
    title: "盯緊熱門航線",
    english: "Always-on route watching",
    description: "持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。",
    detail: "少一點搜尋，多一點期待。",
  },
  {
    icon: Mail,
    number: "02",
    title: "達標自動通知",
    english: "Target-price email alerts",
    description: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。",
    detail: "好價格，不再擦身而過。",
  },
  {
    icon: CircleCheck,
    number: "03",
    title: "隨時取消",
    english: "Cancel anytime",
    description: "月訂閱制，不想用隨時停，沒有綁約。",
    detail: "你的旅程，你做決定。",
  },
];

export default function Index() {
  useDocumentHead({
    title: "Flight Price Notifier · 機票降價通知",
    description:
      "設定航線與目標價，機票降價就通知你。 Set a route and a target price — we email you when the fare drops.",
    ogTitle: "Flight Price Notifier · Travel on your terms",
    ogDescription: "Set a route and a target price — we email you when the fare drops.",
    ogImage: globe.url,
  });

  return (
    <div className="site-page">
      <SiteHeader />
      <main>
        <section className="hero page-container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              好價格，值得等。 <span className="eyebrow-divider" /> TRAVEL ON YOUR TERMS
            </div>
            <h1 id="hero-title">
              Flight Price
              <br />
              <span>Notifier</span>
              <span className="title-dot">.</span>
            </h1>
            <h2>
              設定航線與目標價，
              <br />
              機票降價就通知你
            </h2>
            <p className="hero-description">
              Set a route and a target price — we email you
              <br className="desktop-break" /> when the fare drops.
            </p>
            <div className="hero-actions">
              <Button asChild className="cta-button">
                <Link to="/sign-up">
                  開始你的旅程
                  <ArrowRight size={16} />
                </Link>
              </Button>
              <a className="secondary-link" href="#how-it-works">
                了解如何運作 <ArrowDown size={16} />
              </a>
            </div>
            <div className="hero-note">
              <ShieldCheck size={15} />
              <span>不用每天查票價，把時間留給旅行。</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              className="globe-image"
              src={globe.url}
              alt="A glowing violet globe with flight paths across Asia"
              fetchPriority="high"
            />
            <div className="orbit-label tokyo">
              <span className="city-dot" />
              <div>
                <strong>
                  東京 <span>Tokyo</span>
                </strong>
                <small>NRT · JAPAN</small>
              </div>
              <Plane size={17} />
            </div>
            <div className="orbit-label seoul">
              <span className="city-dot" />
              <div>
                <strong>
                  首爾 <span>Seoul</span>
                </strong>
                <small>ICN · SOUTH KOREA</small>
              </div>
              <Plane size={17} />
            </div>
            <div className="taipei-label">
              <span className="taipei-pin" />
              <strong>
                台北 <span>Taipei</span>
              </strong>
              <small>TPE · YOUR DEPARTURE</small>
            </div>
            <div className="visual-caption">
              <span /> Your next adventure starts with a better fare.
            </div>
          </div>
        </section>
        <div className="routes-strip page-container">
          <span className="routes-heading">從台北出發，讓世界更近一點。</span>
          <div className="route-name">
            <span>TPE</span>
            <span className="route-line" />
            <Plane size={16} />
            <span className="route-line" />
            <span>東京 NRT</span>
          </div>
          <div className="route-name">
            <span>TPE</span>
            <span className="route-line" />
            <Plane size={16} />
            <span className="route-line" />
            <span>首爾 ICN</span>
          </div>
          <span className="strip-note">熱門航線，聰明出發</span>
        </div>
        <section
          id="how-it-works"
          className="features-section page-container"
          aria-labelledby="features-title"
        >
          <div className="section-heading">
            <div>
              <span className="section-kicker">LESS SEARCHING. MORE TRAVELING.</span>
              <h2 id="features-title">你負責期待，我們負責留意。</h2>
            </div>
            <p>
              不用守著螢幕刷新。
              <br />
              讓好價格，自己找到你。
            </p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, number, title, english, description, detail }) => (
              <article className="feature-card" key={number}>
                <div className="feature-top">
                  <span className="feature-icon">
                    <Icon size={24} strokeWidth={1.6} />
                  </span>
                  <span className="feature-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p className="feature-english">{english}</p>
                <p className="feature-description">{description}</p>
                <div className="feature-detail">
                  <span />
                  {detail}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="journey-banner page-container">
          <div className="banner-icon">
            <Sparkles size={26} />
          </div>
          <div className="banner-copy">
            <h2>下一趟旅行，從一個好價格開始。</h2>
            <p>A little patience. A better price. Your next adventure.</p>
          </div>
          <Link className="banner-link" to="/sign-up">
            建立帳號 <ArrowRight size={18} />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
