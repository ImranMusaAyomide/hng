import "./Feature.css";

const features = [
  {
    id: "voice",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>
      </svg>
    ),
    title: "Adaptive Voice Engine",
    desc: "Ink AI Learns your unique writing style and tone. The more you write, the more it sounds like you.",
  },
  {
    id: "content",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z"/><polyline points="13 2 13 9 20 9"/>
      </svg>
    ),
    title: "Instant Content Generation",
    desc: "From blog posts to social caption generators polished first drafts in under 10 seconds.",
  },
  {
    id: "templates",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
      </svg>
    ),
    title: "50+ content Templates",
    desc: "Pi-built templates for ads, email, product descriptions, landing pages and more.",
  },
  {
    id: "languages",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    title: "30+ Languages",
    desc: "Write and translate content across 30+ languages with native-level fluency.",
    featured: true,
  },
  {
    id: "plagiarism",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "Plagiarism-Free Guarantee",
    desc: "Every piece of content is original. Built-in checks ensure your work is always unique.",
    featured: true,
    center: true,
  },
  {
    id: "seo",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: "SEO Optimization",
    desc: "Integrated keyword analysis and readability scoring to rank higher, faster.",
    featured: true,
  },
];

const steps = [
  {
    num: "01",
    title: "Describe your content",
    desc: "Tell InkAI what you need: a blog post, email, ad copy and provide a brief or keywords.",
  },
  {
    num: "02",
    title: "AI generates a draft",
    desc: "In seconds, receive a polished draft that matches your tone, style, and brand voice.",
  },
  {
    num: "03",
    title: "Edit & refine",
    desc: "Use the inline editor to tweak, expand, or rephrase. InkAI assists you at every step.",
  },
  {
    num: "04",
    title: "Publish anywhere",
    desc: "Export to your CMS, copy to clipboard, or share directly. Your content, your way.",
  },
];

export default function Feature() {
  return (
    <div className="feat-page">

      {/* ─── Features ─── */}
      <section className="feat-section">
        <div className="feat-header">
          <h2 className="feat-title">Features</h2>
          <p className="feat-subtitle">Everything you need to write without limits</p>
        </div>

        {/* Row 1 */}
        <div className="feat-grid feat-grid--top">
          {features.slice(0, 3).map((f) => (
            <FeatureCard key={f.id} feature={f} />
          ))}
        </div>

        {/* Row 2 — with connector line */}
        <div className="feat-grid feat-grid--bottom">
          <div className="feat-connector" aria-hidden="true">
            <span className="feat-connector-dot feat-connector-dot--left" />
            <span className="feat-connector-line" />
            <span className="feat-connector-dot feat-connector-dot--center" />
            <span className="feat-connector-line" />
            <span className="feat-connector-dot feat-connector-dot--right" />
          </div>
          {features.slice(3).map((f) => (
            <FeatureCard key={f.id} feature={f} />
          ))}
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="hiw-section">
        <div className="feat-header">
          <h2 className="feat-title">How It Works</h2>
          <p className="feat-subtitle">From idea to published in four steps</p>
        </div>

        <div className="hiw-steps">
          {steps.map((s) => (
            <div key={s.num} className="hiw-step">
              <span className="hiw-num">{s.num}</span>
              <h3 className="hiw-step-title">{s.title}</h3>
              <p className="hiw-step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

function FeatureCard({ feature }) {
  return (
    <div className={`feat-card${feature.featured ? " feat-card--featured" : ""}${feature.center ? " feat-card--center" : ""}`}>
      <div className="feat-icon">{feature.icon}</div>
      <h3 className="feat-card-title">{feature.title}</h3>
      <p className="feat-card-desc">{feature.desc}</p>
    </div>
  );
}