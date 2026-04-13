import "./UseCase.css";

const useCases = [
  {
    id: "blog",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
    title: "Blog Posts",
    desc: "Long-form articles optimised for SEO and reader engagement.",
  },
  {
    id: "email",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    title: "Email Campaigns",
    desc: "Subject lines, drip sequences, and newsletters that convert.",
  },
  {
    id: "adcopy",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    title: "Ad Copy",
    desc: "Facebook, Google, and Instagram ads that drive clicks.",
  },
  {
    id: "social",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 2H3v16h5v4l4-4h5l4-4V2z"/>
      </svg>
    ),
    title: "Social Media",
    desc: "Platform-native captions, threads, and post ideas.",
  },
  {
    id: "website",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    title: "Website Copy",
    desc: "Landing pages, product descriptions, and about sections.",
  },
  {
    id: "academic",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
      </svg>
    ),
    title: "Academic Writing",
    desc: "Research summaries, essays, and study guides.",
  },
];

const testimonials = [
  {
    id: "sarah",
    stars: 3,
    quote: "InkAI cut my content production time by 70%. I went from 2 blog posts a week to 8 without sacrificing quality.",
    name: "Sarah Chen",
    role: "Content Marketing Lead, Notion",
  },
  {
    id: "emily",
    stars: 3,
    quote: "The voice adaptation is unreal. After a week, I was writing in my exact tone. My audience couldn't tell the difference.",
    name: "Emily Rodriguez",
    role: "Freelance Writer, Forbes",
  },
  {
    id: "marcus",
    stars: 4,
    quote: "We replaced three separate tools with InkAI. Blog writing, email sequences, ad copy — it handles everything.",
    name: "Marcus Johnson",
    role: "Marketer",
  },
];

function Stars({ count }) {
  return (
    <div className="uc-stars">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f5a623" stroke="none">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

export default function UseCase() {
  return (
    <div className="uc-page">

      {/* ── Use Cases ── */}
      <section className="uc-section">
        <div className="uc-header">
          <h2 className="uc-title">Use Cases</h2>
          <p className="uc-subtitle">One tool, endless possibilities</p>
        </div>
        <div className="uc-grid">
          {useCases.map((u) => (
            <div key={u.id} className="uc-card">
              <div className="uc-icon">{u.icon}</div>
              <div className="uc-card-body">
                <h3 className="uc-card-title">{u.title}</h3>
                <p className="uc-card-desc">{u.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="test-section">
        <div className="uc-header">
          <h2 className="uc-title test-title">Testimonials</h2>
          <p className="uc-subtitle test-subtitle">Loved by 50,000+ writers</p>
        </div>
        <div className="test-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="test-card">
              <Stars count={t.stars} />
              <p className="test-quote">{t.quote}</p>
              <div className="test-author">
                <span className="test-name">{t.name}</span>
                <span className="test-role">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}