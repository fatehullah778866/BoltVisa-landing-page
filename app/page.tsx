'use client'; // Required for the handleSubmit and scroll logic

import { useEffect, useState } from 'react';

export default function Home() {
  const [success, setSuccess] = useState<{ [key: string]: boolean }>({});

  // Handle the form submission
  const handleSubmit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    setSuccess(prev => ({ ...prev, [id]: true }));
  };

  // Handle the Scroll Reveal logic
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { 
        if (e.isIntersecting) e.target.classList.add('visible'); 
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.feature-item').forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <nav>
        <div className="nav-logo">Bolt Visa</div>
        <div className="nav-badge">Coming Soon</div>
      </nav>

      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-grid"></div>
        <div className="hero-content">
          <p className="hero-eyebrow">Intelligence Platform for Visa Professionals</p>
          <h1 className="hero-title">Bolt <em>Visa</em></h1>
          <p className="hero-sub">Cut processing time in half by surfacing the intelligence other systems miss.</p>
          
          {!success['hero'] ? (
            <form className="hero-form" onSubmit={(e) => handleSubmit(e, 'hero')}>
              <input type="email" placeholder="Your work email" required />
              <button type="submit">Join Waitlist</button>
            </form>
          ) : (
            <p className="success-msg" style={{ display: 'block' }}>✓ You're on the list. We'll be in touch.</p>
          )}
          
          <p className="hero-note">No spam. Early access only. Unsubscribe anytime.</p>
        </div>
      </section>

      <div className="divider">
        <div className="divider-line"></div>
        <div className="divider-mark">✦</div>
        <div className="divider-line"></div>
      </div>

      <section className="features">
        <p className="features-label">Why Bolt Visa</p>
        <div className="feature-item">
          <div className="feature-num">01</div>
          <div className="feature-body">
            <h3 className="feature-title">Intelligence that surfaces what others bury</h3>
            <p className="feature-text">Bolt Visa scans application data and regulatory updates in real time.</p>
          </div>
        </div>

        <div className="feature-item">
          <div className="feature-num">02</div>
          <div className="feature-body">
            <h3 className="feature-title">Precision built for compliance</h3>
            <p className="feature-text">Every recommendation is backed by live regulatory data and jurisdiction-specific rules. Not generic advice — case-specific intelligence that keeps your clients compliant.</p>
         </div>
        </div>

        <div className="feature-item">
          <div className="feature-num">03</div>
          <div className="feature-body">
            <h3 className="feature-title">Your entire pipeline, unified</h3>
            <p className="feature-text">Track dozens of active applications without losing context. Deadlines, document status, and next actions — all visible at a glance, without digging through spreadsheets.</p>
          </div>
        </div>
        {/* Add your other feature items here... */}
      </section>



        <div className="divider">
          <div className="divider-line"></div>
          <div className="divider-mark">✦</div>
          <div className="divider-line"></div>
        </div>


      <section className="features">
        <p className="faq-label">Common Questions</p>

            <div className="faq-item">
              <p className="faq-q">What is Bolt Visa and who is it built for?</p>
              <p className="faq-a">Bolt Visa is a visa intelligence platform designed specifically for immigration consultants, law firms, and in-house mobility teams managing multiple cases. If you process more than 5 applications a month, Bolt Visa will change how you work.</p>
            </div>

            <div className="faq-item">
              <p className="faq-q">Who can use the Bolt Visa?</p>
              <p className="faq-a">Individuals, businesses, and organizations looking for accurate, up-to-date Visa information and guidance can use Bolt Visa to make informed decisions.</p>
            </div>

            <div className="faq-item">
              <p className="faq-q">What kind of information does Bolt Visa provide?</p>
              <p className="faq-a">Bolt Visa delivers Visa rules, eligibility criteria, processing updates, deadlines, reminders, and country-specific guidance—all in one platform.</p>
            </div>

            <div className="faq-item">
              <p className="faq-q">How secure is my client data?</p>
              <p className="faq-a">Data security is non-negotiable in immigration work. Bolt Visa is built with end-to-end encryption, role-based access controls, and full audit trails — designed to meet the standards your clients and regulatory bodies expect.</p>
            </div>

            <div className="faq-item">
              <p className="faq-q">How does Bolt Visa ensure accuracy?</p>
              <p className="faq-a">Bolt Visa uses real-time data from official sources and intelligent analytics to keep all Visa information current and reliable</p>
            </div>
      </section>



      <section className="bottom-cta">
        <div className="bottom-cta-content">
          <h2 className="bottom-cta-title">Ready to process <em>smarter?</em></h2>
          {!success['bottom'] ? (
            <form className="bottom-form" onSubmit={(e) => handleSubmit(e, 'bottom')}>
              <input type="email" placeholder="Your work email" required />
              <button type="submit">Get Early Access</button>
            </form>
          ) : (
            <p className="success-msg" style={{ display: 'block' }}>✓ You're on the list.</p>
          )}
        </div>
      </section>

      <footer>
        <div className="footer-logo">Bolt Visa</div>
        <ul className="footer-links">
          <li><a href="#">Twitter / X</a></li>
          <li><a href="#">LinkedIn</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
        <p className="footer-copy">© 2026 Bolt Visa. All rights reserved.</p>
      </footer>
    </main>
  );
}