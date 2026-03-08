import { useState, useEffect } from "react";

// ──────────────────────────────────────────────
//  Styles
// ──────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --ink:    #0e0e0e;
    --paper:  #f7f4ef;
    --accent: #c8502a;
    --muted:  #8a8478;
    --border: #d9d4cc;
    --card:   #ffffff;
  }

  /* ── NAV BASE ── */
  .site-nav {
    position: sticky; top: 0; z-index: 100;
    background: var(--card);
    border-bottom: 1px solid var(--border);
    font-family: 'DM Sans', sans-serif;
    transition: box-shadow .25s;
  }
  .site-nav.scrolled {
    box-shadow: 0 4px 24px rgba(0,0,0,.07);
  }

  .nav-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 clamp(1rem, 4vw, 2.5rem);
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* ── BRAND ── */
  .nav-brand {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem;
    letter-spacing: .03em;
    color: var(--ink);
    text-decoration: none;
    flex-shrink: 0;
  }
  .nav-brand span { color: var(--accent); }

  /* ── DESKTOP LINKS ── */
  .nav-links {
    display: flex;
    align-items: center;
    gap: .25rem;
    list-style: none;
    margin: 0; padding: 0;
  }
  .nav-links a {
    display: block;
    padding: .45rem .9rem;
    font-size: .88rem;
    font-weight: 400;
    letter-spacing: .04em;
    color: var(--muted);
    text-decoration: none;
    border-radius: 2px;
    position: relative;
    transition: color .2s;
  }
  .nav-links a::after {
    content: '';
    position: absolute;
    bottom: 0; left: .9rem; right: .9rem;
    height: 1.5px;
    background: var(--accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform .25s ease;
  }
  .nav-links a:hover,
  .nav-links a.active { color: var(--ink); }
  .nav-links a:hover::after,
  .nav-links a.active::after { transform: scaleX(1); }

  /* ── CTA BUTTON ── */
  .nav-cta {
    margin-left: .75rem;
    padding: .42rem 1.1rem !important;
    background: var(--ink) !important;
    color: var(--paper) !important;
    border-radius: 2px !important;
    font-weight: 500 !important;
    letter-spacing: .05em !important;
    transition: background .2s !important;
  }
  .nav-cta::after { display: none !important; }
  .nav-cta:hover { background: #2a2a2a !important; color: var(--paper) !important; }

  /* ── HAMBURGER ── */
  .nav-toggler {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 36px; height: 36px;
    background: none;
    border: 1px solid var(--border);
    border-radius: 2px;
    cursor: pointer;
    padding: 0 8px;
    transition: border-color .2s;
  }
  .nav-toggler:hover { border-color: var(--ink); }
  .nav-toggler .bar {
    display: block;
    height: 1.5px;
    background: var(--ink);
    border-radius: 2px;
    transition: transform .3s ease, opacity .3s ease, width .3s ease;
    transform-origin: center;
  }
  /* Animate to X */
  .nav-toggler.open .bar:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
  .nav-toggler.open .bar:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .nav-toggler.open .bar:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

  /* ── MOBILE DRAWER ── */
  .nav-drawer {
    display: none;
    overflow: hidden;
    max-height: 0;
    transition: max-height .35s ease, opacity .3s ease;
    opacity: 0;
    border-top: 1px solid var(--border);
    background: var(--card);
  }
  .nav-drawer.open {
    max-height: 300px;
    opacity: 1;
  }
  .nav-drawer ul {
    list-style: none;
    margin: 0; padding: .5rem 0 1rem;
  }
  .nav-drawer ul li a {
    display: block;
    padding: .75rem clamp(1rem, 4vw, 2.5rem);
    font-size: .92rem;
    color: var(--muted);
    text-decoration: none;
    font-family: 'DM Sans', sans-serif;
    border-left: 2px solid transparent;
    transition: color .2s, border-color .2s, background .2s;
  }
  .nav-drawer ul li a:hover,
  .nav-drawer ul li a.active {
    color: var(--ink);
    border-left-color: var(--accent);
    background: var(--paper);
  }
  .nav-drawer .drawer-cta {
    margin: .5rem clamp(1rem, 4vw, 2.5rem) .5rem;
    display: block;
    text-align: center;
    padding: .65rem;
    background: var(--ink);
    color: var(--paper) !important;
    border-radius: 2px;
    font-weight: 500;
    letter-spacing: .05em;
    font-size: .88rem;
    text-decoration: none;
    border-left: none !important;
    transition: background .2s;
  }
  .nav-drawer .drawer-cta:hover { background: #2a2a2a !important; }

  /* ── RESPONSIVE BREAKPOINT ── */
  @media (max-width: 768px) {
    .nav-links    { display: none; }
    .nav-toggler  { display: flex; }
    .nav-drawer   { display: block; }
  }

  /* ── DEMO PAGE BODY ── */
  .demo-body {
    font-family: 'DM Sans', sans-serif;
    background: var(--paper);
    min-height: 100vh;
  }
  .demo-hero {
    max-width: 1200px;
    margin: 0 auto;
    padding: 5rem clamp(1rem, 4vw, 2.5rem) 3rem;
  }
  .demo-hero h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 5vw, 3.5rem);
    line-height: 1.12;
    margin-bottom: .75rem;
  }
  .demo-hero h2 em { color: var(--accent); font-style: normal; }
  .demo-hero p { color: var(--muted); font-size: 1rem; font-weight: 300; max-width: 480px; }
  .demo-section {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem clamp(1rem, 4vw, 2.5rem);
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1rem;
  }
  .demo-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 2px;
    padding: 1.5rem;
  }
  .demo-card h3 { font-family: 'Playfair Display', serif; font-size: 1.1rem; margin-bottom: .4rem; }
  .demo-card p  { font-size: .85rem; color: var(--muted); font-weight: 300; line-height: 1.6; }
  .active-page-label {
    display: inline-block;
    margin-top: .75rem;
    font-size: .75rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--accent);
    font-weight: 500;
  }
`;

// ──────────────────────────────────────────────
//  Nav pages content
// ──────────────────────────────────────────────
const PAGES = {
  Home: {
    headline: <>Welcome to <em>pro.file</em></>,
    sub: "Your all-in-one dashboard for managing orders, customers, and account settings.",
    cards: [
      { title: "Recent Orders",   body: "Browse and manage all incoming and past orders from one place." },
      { title: "Quick Stats",     body: "Revenue, refunds, and order status at a glance." },
      { title: "Account Health",  body: "Your profile is verified and your account is in good standing." },
    ],
  },
  About: {
    headline: <>Built for <em>commerce.</em></>,
    sub: "pro.file was designed to make running an e-commerce operation simple, elegant, and fast.",
    cards: [
      { title: "Our Mission",   body: "To remove friction from every step of the order management workflow." },
      { title: "The Team",      body: "A small group of designers and engineers obsessed with clean interfaces." },
      { title: "Open Source",   body: "Built on Vite, React, and Bootstrap — fast, modern, and transparent." },
    ],
  },
  Contact: {
    headline: <>Get in <em>touch.</em></>,
    sub: "Have a question, bug report, or partnership inquiry? We're one message away.",
    cards: [
      { title: "Support",     body: "support@profile.io — we reply within one business day." },
      { title: "Sales",       body: "sales@profile.io — for enterprise plans and custom integrations." },
      { title: "Press",       body: "press@profile.io — media kit and press inquiries welcome." },
    ],
  },
};

// ──────────────────────────────────────────────
//  Component
// ──────────────────────────────────────────────
export default function SiteNav() {
  const [activePage, setActivePage] = useState("Home");
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [scrolled,   setScrolled]   = useState(false);

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on nav
  const navigate = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  const page = PAGES[activePage];

  return (
    <>
      <style>{css}</style>
      <div className="demo-body">

        {/* ── NAVBAR ── */}
        <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
          <div className="nav-inner">

            {/* Brand */}
            <a className="nav-brand" onClick={() => navigate("Home")} style={{cursor:"pointer"}}>
              pro<span>.</span>file
            </a>

            {/* Desktop links */}
            <ul className="nav-links">
              {["Home","About","Contact"].map(p => (
                <li key={p}>
                  <a
                    className={activePage === p ? "active" : ""}
                    onClick={() => navigate(p)}
                    style={{cursor:"pointer"}}
                  >{p}</a>
                </li>
              ))}
              <li>
                <a className="nav-cta" style={{cursor:"pointer"}}>Sign In</a>
              </li>
            </ul>

            {/* Hamburger — Bootstrap d-md-none utility */}
            <button
              className={`nav-toggler d-md-none${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              <span className="bar" />
              <span className="bar" />
              <span className="bar" />
            </button>
          </div>

          {/* ── MOBILE DRAWER — Bootstrap collapse pattern ── */}
          <div className={`nav-drawer${menuOpen ? " open" : ""}`} id="mobileMenu">
            <ul>
              {["Home","About","Contact"].map(p => (
                <li key={p}>
                  <a
                    className={activePage === p ? "active" : ""}
                    onClick={() => navigate(p)}
                    style={{cursor:"pointer"}}
                  >{p}</a>
                </li>
              ))}
            </ul>
            <a className="drawer-cta" style={{cursor:"pointer"}}>Sign In</a>
          </div>
        </nav>

        {/* ── PAGE CONTENT ── */}
        <div className="demo-hero" key={activePage}>
          <h2>{page.headline}</h2>
          <p>{page.sub}</p>
          <span className="active-page-label">↳ {activePage}</span>
        </div>

        <div className="demo-section">
          {page.cards.map(c => (
            <div className="demo-card" key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}
