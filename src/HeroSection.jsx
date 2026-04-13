import "./HeroSection.css";
import heroImg from "./assets/heroimg.svg";

const navLinks = ["Features", "How It Works", "Testimonials", "Pricing"];

export default function HeroSection() {
  return (
    <div className="hero-page">
      {/* ── Navbar ── */}
      <nav className="hero-nav">
        <div className="hero-nav-inner">
          <a href="#" className="hero-logo">
            Ink<span className="hero-logo-accent">Write</span>
          </a>
          <ul className="hero-nav-links">
            {navLinks.map((l) => (
              <li key={l}>
                <a href="#" className="hero-nav-link">{l}</a>
              </li>
            ))}
          </ul>
          <div className="hero-nav-actions">
            <a href="#" className="hero-btn-login">Login</a>
            <a href="#" className="hero-btn-cta">Get Started</a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-left">
          <div className="hero-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="6"/><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/>
            </svg>
            Trusted by 50,000+ writer.
          </div>

          <h1 className="hero-title">
            Write <span className="hero-title-accent">brilliantly,</span>
            <br />effortlessly.
          </h1>

          <p className="hero-subtitle">
            The AI writing assistant that adapts to your voice. Create blog posts, emails, ads, and more in seconds, not hours.
          </p>

          <div className="hero-actions">
            <a href="#" className="hero-cta-primary">
              Start Writing Free
              <span className="hero-cta-arrow">→</span>
            </a>
            <a href="#" className="hero-cta-ghost">
              <span className="hero-play-btn">
                <svg width="12" height="13" viewBox="0 0 12 14" fill="currentColor">
                  <path d="M1 1l10 6-10 6V1z"/>
                </svg>
              </span>
              See it in Action
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-img-wrap">
            <img src={heroImg} alt="AI writing visualization" className="hero-img" />
          </div>
        </div>
      </section>
    </div>
  );
}