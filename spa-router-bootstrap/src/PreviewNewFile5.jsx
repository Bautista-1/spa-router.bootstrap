import { useState, useEffect, useRef } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --ink:    #0e0e0e;
    --paper:  #f7f4ef;
    --accent: #c8502a;
    --muted:  #8a8478;
    --border: #d9d4cc;
    --card:   #ffffff;
    --nav-h:  60px;
    --bot-h:  64px;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  body {
    background: var(--paper);
    font-family: 'DM Sans', sans-serif;
    color: var(--ink); min-height: 100vh;
    padding-bottom: var(--bot-h);
  }
  button, a, [role=button] { -webkit-tap-highlight-color: transparent; }
  input, select, textarea { font-size: 16px !important; }

  /* ── TOP NAV ── */
  .site-nav {
    position: sticky; top: 0; z-index: 200;
    background: var(--card); border-bottom: 1px solid var(--border);
    transition: box-shadow .25s; height: var(--nav-h);
  }
  .site-nav.scrolled { box-shadow: 0 4px 24px rgba(0,0,0,.08); }
  .nav-inner {
    max-width: 1200px; margin: 0 auto; padding: 0 1rem;
    height: 100%; display: flex; align-items: center; justify-content: space-between;
  }
  .nav-brand { font-family: 'Playfair Display', serif; font-size: 1.25rem; letter-spacing: .03em; color: var(--ink); cursor: pointer; flex-shrink: 0; }
  .nav-brand span { color: var(--accent); }
  .nav-links { display: none; align-items: center; gap: .25rem; list-style: none; margin: 0; padding: 0; }
  .nav-links a { display: block; padding: .45rem .9rem; font-size: .88rem; font-weight: 400; letter-spacing: .04em; color: var(--muted); cursor: pointer; position: relative; transition: color .2s; }
  .nav-links a::after { content: ''; position: absolute; bottom: 0; left: .9rem; right: .9rem; height: 1.5px; background: var(--accent); transform: scaleX(0); transform-origin: left; transition: transform .25s ease; }
  .nav-links a:hover, .nav-links a.active { color: var(--ink); }
  .nav-links a:hover::after, .nav-links a.active::after { transform: scaleX(1); }
  .nav-cta { margin-left: .75rem !important; padding: .4rem 1rem !important; background: var(--ink) !important; color: var(--paper) !important; border-radius: 2px !important; font-weight: 500 !important; transition: background .2s !important; }
  .nav-cta::after { display: none !important; }
  .nav-cta:hover { background: #2a2a2a !important; color: var(--paper) !important; }
  .nav-register-btn { display: flex; padding: .4rem .85rem; background: var(--ink); color: var(--paper); border: none; border-radius: 2px; font-family: 'DM Sans', sans-serif; font-size: .82rem; font-weight: 500; cursor: pointer; transition: background .2s; white-space: nowrap; }
  .nav-register-btn:hover { background: #2a2a2a; }

  @media (min-width: 768px) {
    body { padding-bottom: 0; }
    .nav-inner { padding: 0 clamp(1rem,4vw,2.5rem); }
    .nav-links { display: flex; }
    .nav-register-btn { display: none; }
    .bottom-nav { display: none !important; }
  }

  /* ── BOTTOM NAV ── */
  .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; z-index: 300; height: var(--bot-h); background: var(--card); border-top: 1px solid var(--border); display: flex; align-items: stretch; box-shadow: 0 -4px 20px rgba(0,0,0,.07); }
  .bot-item { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; background: none; border: none; cursor: pointer; padding: 0; transition: background .15s; -webkit-tap-highlight-color: transparent; position: relative; }
  .bot-item:active { background: var(--paper); }
  .bot-item.active .bot-icon, .bot-item.active .bot-label { color: var(--accent); }
  .bot-item.active::after { content: ''; position: absolute; top: 0; left: 25%; right: 25%; height: 2px; background: var(--accent); border-radius: 0 0 2px 2px; }
  .bot-icon  { font-size: 1.3rem; color: var(--muted); transition: color .2s; }
  .bot-label { font-size: .6rem; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); transition: color .2s; font-weight: 500; }
  .bot-item.bot-register { background: var(--ink); }
  .bot-item.bot-register .bot-icon { color: var(--paper); }
  .bot-item.bot-register .bot-label { color: rgba(255,255,255,.7); }
  .bot-item.bot-register:active { background: #2a2a2a; }
  .bot-item.bot-register::after { display: none; }

  /* ── PAGE TRANSITIONS ── */
  .page-enter { animation: pageIn .3s ease both; }
  @keyframes pageIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }

  /* ── SECTION SHARED ── */
  .section-wrap { width: 100%; box-sizing: border-box; padding: 3rem clamp(1.25rem, 6vw, 4rem); }
  .section-label { font-size: .7rem; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); margin-bottom: .6rem; }
  .section-title { font-family: 'Playfair Display', serif; font-size: clamp(1.8rem,5vw,2.8rem); line-height: 1.1; margin-bottom: .65rem; }
  .section-title em { color: var(--accent); font-style: normal; }
  .section-sub { color: var(--muted); font-size: .92rem; font-weight: 300; line-height: 1.7; max-width: 520px; }

  @media (min-width: 768px) {
    .section-wrap { padding: 4.5rem clamp(1.25rem, 6vw, 4rem); width: 100%; }
  }

  /* ── HOME HERO ── */
  .home-hero { width: 100%; padding: 2.5rem clamp(1.25rem, 6vw, 4rem) 2rem; box-sizing: border-box; }
  .home-hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(2rem,8vw,3.8rem); line-height: 1.1; margin-bottom: .75rem; }
  .home-hero h1 em { color: var(--accent); font-style: normal; }
  .home-hero > div > p { color: var(--muted); font-size: .95rem; font-weight: 300; line-height: 1.7; max-width: 420px; }
  .hero-btns { display: flex; gap: .65rem; margin-top: 1.5rem; flex-wrap: wrap; }
  .hero-btn-primary { flex: 1; min-width: 130px; padding: .85rem 1.25rem; background: var(--ink); color: var(--paper); border: none; border-radius: 2px; font-family: 'DM Sans', sans-serif; font-size: .92rem; font-weight: 500; cursor: pointer; transition: background .2s; text-align: center; }
  .hero-btn-primary:hover { background: #2a2a2a; }
  .hero-btn-ghost { flex: 1; min-width: 130px; padding: .85rem 1.25rem; background: transparent; color: var(--ink); border: 1px solid var(--border); border-radius: 2px; font-family: 'DM Sans', sans-serif; font-size: .92rem; cursor: pointer; transition: border-color .2s; text-align: center; }
  .hero-btn-ghost:hover { border-color: var(--ink); }
  .hero-visual { display: grid; grid-template-columns: 1fr 1fr; gap: .65rem; margin-top: 1.75rem; }
  .hero-card { background: var(--card); border: 1px solid var(--border); border-radius: 2px; padding: 1rem; }
  .hero-card .hc-val { font-family: 'Playfair Display', serif; font-size: 1.5rem; line-height: 1; }
  .hero-card .hc-val.accent { color: var(--accent); }
  .hero-card .hc-lbl  { font-size: .68rem; color: var(--muted); text-transform: uppercase; letter-spacing: .07em; margin-top: .25rem; }
  .hero-card .hc-trend { font-size: .72rem; color: #27ae60; margin-top: .3rem; }

  /* ── FEATURES ── */
  .home-features { width: 100%; padding: 2rem clamp(1.25rem, 6vw, 4rem) 1rem; border-top: 1px solid var(--border); box-sizing: border-box; }
  .features-label { font-size: .7rem; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); margin-bottom: 1rem; }
  .features-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; border: 1px solid var(--border); border-radius: 2px; overflow: hidden; }
  .feature-item { background: var(--card); padding: 1.1rem; transition: background .2s; }
  .feature-item:active { background: var(--paper); }
  .fi-icon  { font-size: 1.2rem; margin-bottom: .5rem; }
  .fi-title { font-weight: 500; font-size: .88rem; margin-bottom: .25rem; }
  .fi-desc  { font-size: .78rem; color: var(--muted); line-height: 1.55; font-weight: 300; }

  @media (min-width: 768px) {
    .home-hero { padding: 4rem clamp(1.25rem,6vw,4rem) 3rem; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 2.5rem; align-items: center; width: 100%; }
    .hero-visual { margin-top: 0; }
    .home-features { padding: 3rem clamp(1.25rem,6vw,4rem); }
    .features-grid { grid-template-columns: repeat(4,1fr); }
    .hero-btn-primary, .hero-btn-ghost { flex: none; min-width: auto; }
  }

  /* ── TESTIMONIALS ── */
  .testimonials { background: var(--ink); }
  .testimonials .section-wrap { padding-top: 3rem; padding-bottom: 3rem; }
  .testimonials .section-label { color: #5c5650; }
  .testimonials .section-title { color: var(--paper); }
  .testimonials .section-title em { color: var(--accent); }
  .testi-grid { display: grid; grid-template-columns: 1fr; gap: .85rem; margin-top: 2rem; }
  .testi-card { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 2px; padding: 1.5rem; }
  .testi-stars { color: var(--accent); font-size: .85rem; margin-bottom: .85rem; letter-spacing: .1em; }
  .testi-body { font-size: .9rem; color: #c8c2b8; line-height: 1.7; font-weight: 300; margin-bottom: 1.25rem; }
  .testi-author { display: flex; align-items: center; gap: .65rem; }
  .testi-avatar { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: .72rem; font-weight: 500; color: var(--paper); flex-shrink: 0; }
  .testi-name  { font-size: .85rem; font-weight: 500; color: var(--paper); }
  .testi-role  { font-size: .75rem; color: #5c5650; }

  @media (min-width: 768px) {
    .testi-grid { grid-template-columns: repeat(3,1fr); }
    .testimonials .section-wrap { padding-top: 4.5rem; padding-bottom: 4.5rem; }
  }

  /* ── PRICING ── */
  .pricing-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; margin-top: 2rem; }
  .pricing-card { background: var(--card); border: 1px solid var(--border); border-radius: 2px; padding: 1.75rem; position: relative; transition: box-shadow .2s; }
  .pricing-card.featured { border-color: var(--ink); box-shadow: 0 8px 40px rgba(0,0,0,.1); }
  .pricing-badge { position: absolute; top: -1px; left: 1.75rem; background: var(--accent); color: white; font-size: .67rem; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; padding: .2rem .65rem; border-radius: 0 0 3px 3px; }
  .pricing-name  { font-size: .75rem; text-transform: uppercase; letter-spacing: .1em; color: var(--muted); font-weight: 500; margin-bottom: .5rem; }
  .pricing-price { font-family: 'Playfair Display', serif; font-size: 2.4rem; line-height: 1; }
  .pricing-price sup { font-size: 1.1rem; vertical-align: super; font-family: 'DM Sans', sans-serif; font-weight: 300; }
  .pricing-price sub { font-size: .82rem; color: var(--muted); font-family: 'DM Sans', sans-serif; font-weight: 300; }
  .pricing-desc { font-size: .82rem; color: var(--muted); margin: .6rem 0 1.25rem; font-weight: 300; line-height: 1.6; }
  .pricing-divider { border: none; border-top: 1px solid var(--border); margin-bottom: 1.25rem; }
  .pricing-features { list-style: none; display: flex; flex-direction: column; gap: .55rem; margin-bottom: 1.5rem; }
  .pricing-features li { font-size: .85rem; display: flex; align-items: center; gap: .5rem; }
  .pricing-features li::before { content: '✓'; color: #27ae60; font-size: .75rem; font-weight: 700; flex-shrink: 0; }
  .pricing-features li.off { color: var(--muted); }
  .pricing-features li.off::before { content: '–'; color: var(--border); }
  .pricing-btn { width: 100%; padding: .8rem; border-radius: 2px; font-family: 'DM Sans', sans-serif; font-size: .9rem; font-weight: 500; cursor: pointer; transition: all .2s; min-height: 48px; }
  .pricing-btn.dark { background: var(--ink); color: var(--paper); border: none; }
  .pricing-btn.dark:hover { background: #2a2a2a; }
  .pricing-btn.outline { background: transparent; color: var(--ink); border: 1px solid var(--border); }
  .pricing-btn.outline:hover { border-color: var(--ink); }

  @media (min-width: 768px) {
    .pricing-grid { grid-template-columns: repeat(3,1fr); }
  }

  /* ── FAQ ── */
  .faq-list { margin-top: 2rem; display: flex; flex-direction: column; gap: .5rem; width: 100%; }
  .faq-item { background: var(--card); border: 1px solid var(--border); border-radius: 2px; overflow: hidden; }
  .faq-q {
    width: 100%; padding: 1.1rem 1.25rem; display: flex; align-items: center; justify-content: space-between;
    background: none; border: none; cursor: pointer; text-align: left;
    font-family: 'DM Sans', sans-serif; font-size: .92rem; font-weight: 500; color: var(--ink);
    min-height: 54px; transition: background .15s; gap: 1rem;
  }
  .faq-q:active { background: var(--paper); }
  .faq-chevron { font-size: .75rem; color: var(--muted); flex-shrink: 0; transition: transform .25s ease; }
  .faq-chevron.open { transform: rotate(180deg); }
  .faq-a { max-height: 0; overflow: hidden; transition: max-height .3s ease, opacity .25s ease; opacity: 0; }
  .faq-a.open { max-height: 300px; opacity: 1; }
  .faq-a-inner { padding: 0 1.25rem 1.1rem; font-size: .88rem; color: var(--muted); line-height: 1.7; font-weight: 300; }

  /* ── DASHBOARD PREVIEW ── */
  .dash-section { background: var(--ink); }
  .dash-section .section-wrap { padding-bottom: 0; }
  .dash-section .section-title { color: var(--paper); }
  .dash-section .section-sub   { color: #a09a90; }
  .dash-section .section-label { color: #5c5650; }
  .dash-preview {
    margin-top: 2.5rem;
    background: #141414;
    border: 1px solid #2a2a2a;
    border-bottom: none;
    border-radius: 6px 6px 0 0;
    overflow: hidden;
  }
  .dash-topbar {
    background: #1a1a1a; border-bottom: 1px solid #2a2a2a;
    padding: .65rem 1rem; display: flex; align-items: center; gap: .5rem;
  }
  .dash-dot { width: 10px; height: 10px; border-radius: 50%; }
  .dash-title { font-size: .75rem; color: #5c5650; margin-left: .5rem; letter-spacing: .05em; }
  .dash-body { padding: 1.25rem; display: flex; flex-direction: column; gap: 1rem; }
  .dash-row  { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; }
  .dash-row.four { grid-template-columns: repeat(2,1fr); }
  .dash-widget { background: #1e1e1e; border: 1px solid #2a2a2a; border-radius: 3px; padding: 1rem; }
  .dw-label { font-size: .62rem; text-transform: uppercase; letter-spacing: .09em; color: #5c5650; margin-bottom: .35rem; }
  .dw-val   { font-family: 'Playfair Display', serif; font-size: 1.4rem; color: var(--paper); line-height: 1; }
  .dw-val.gr { color: #4caf70; }
  .dw-val.rd { color: var(--accent); }
  .dw-trend  { font-size: .68rem; color: #4caf70; margin-top: .2rem; }
  .dash-table-widget { background: #1e1e1e; border: 1px solid #2a2a2a; border-radius: 3px; overflow: hidden; }
  .dtw-head { padding: .65rem 1rem; border-bottom: 1px solid #2a2a2a; font-size: .65rem; text-transform: uppercase; letter-spacing: .09em; color: #5c5650; }
  .dtw-row  { padding: .65rem 1rem; border-bottom: 1px solid #1a1a1a; display: flex; align-items: center; justify-content: space-between; font-size: .75rem; color: #a09a90; }
  .dtw-row:last-child { border-bottom: none; }
  .dtw-badge { font-size: .62rem; padding: .15rem .5rem; border-radius: 50px; font-weight: 500; }
  .dtw-badge.g { background: #1a3a22; color: #4caf70; }
  .dtw-badge.y { background: #3a3010; color: #e0a800; }
  .dtw-badge.b { background: #102040; color: #5b8fe8; }

  @media (min-width: 768px) {
    .dash-row.four { grid-template-columns: repeat(4,1fr); }
    .dash-body { padding: 1.5rem; }
  }

  /* ── ABOUT PAGE ── */
  .about-page { width: 100%; padding: 2.5rem clamp(1.25rem,6vw,4rem) 2rem; box-sizing: border-box; }
  .about-header { margin-bottom: 2rem; }
  .about-header h1 { font-family: 'Playfair Display', serif; font-size: clamp(1.8rem,7vw,3rem); margin-bottom: .5rem; }
  .about-header h1 em { color: var(--accent); font-style: normal; }
  .about-header p { color: var(--muted); font-weight: 300; font-size: .92rem; max-width: 500px; line-height: 1.7; }
  .about-grid { display: grid; grid-template-columns: 1fr; gap: .75rem; margin-bottom: 2rem; }
  .about-card { background: var(--card); border: 1px solid var(--border); border-radius: 2px; padding: 1.25rem; }
  .about-card .ac-num { font-family: 'Playfair Display', serif; font-size: 2rem; color: var(--border); line-height: 1; margin-bottom: .4rem; }
  .about-card h3 { font-size: .95rem; font-weight: 500; margin-bottom: .35rem; }
  .about-card p  { font-size: .83rem; color: var(--muted); line-height: 1.65; font-weight: 300; }
  .about-strip { background: var(--ink); color: var(--paper); border-radius: 2px; padding: 2rem 1.25rem; display: flex; flex-direction: column; gap: 1.25rem; }
  .about-strip h2 { font-family: 'Playfair Display', serif; font-size: 1.4rem; }
  .about-strip h2 em { color: var(--accent); font-style: normal; }
  .about-strip p { font-size: .85rem; color: #a09a90; margin-top: .2rem; font-weight: 300; }
  .strip-btn { padding: .85rem 1.5rem; background: var(--accent); color: white; border: none; border-radius: 2px; font-family: 'DM Sans', sans-serif; font-size: .9rem; font-weight: 500; cursor: pointer; width: 100%; transition: opacity .2s; }
  .strip-btn:hover { opacity: .85; }

  @media (min-width: 768px) {
    .about-page { padding: 4rem clamp(1.25rem,6vw,4rem); }
    .about-grid { grid-template-columns: repeat(3,1fr); gap: 1rem; }
    .about-strip { flex-direction: row; align-items: center; justify-content: space-between; padding: 2.5rem; }
    .strip-btn { width: auto; }
  }

  /* ── CONTACT PAGE ── */
  .contact-page { width: 100%; padding: 2.5rem clamp(1.25rem,6vw,4rem) 2rem; display: flex; flex-direction: column; gap: 2rem; box-sizing: border-box; }
  .contact-left h1 { font-family: 'Playfair Display', serif; font-size: clamp(1.8rem,7vw,3rem); margin-bottom: .5rem; }
  .contact-left h1 em { color: var(--accent); font-style: normal; }
  .contact-left > p { color: var(--muted); font-weight: 300; font-size: .92rem; line-height: 1.7; margin-bottom: 1.5rem; }
  .contact-channels { display: flex; flex-direction: column; gap: .6rem; }
  .contact-ch { display: flex; align-items: center; gap: .85rem; padding: .85rem 1rem; background: var(--card); border: 1px solid var(--border); border-radius: 2px; min-height: 56px; transition: border-color .2s; }
  .contact-ch:active { border-color: var(--ink); }
  .ch-icon  { font-size: 1.2rem; flex-shrink: 0; }
  .ch-label { font-size: .68rem; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
  .ch-val   { font-size: .88rem; font-weight: 500; }
  .contact-form { background: var(--card); border: 1px solid var(--border); border-radius: 2px; padding: 1.5rem; }
  .contact-form h2 { font-family: 'Playfair Display', serif; font-size: 1.15rem; margin-bottom: 1.1rem; }
  .cf-field { margin-bottom: .85rem; }
  .cf-field label { display: block; font-size: .7rem; font-weight: 500; letter-spacing: .07em; text-transform: uppercase; color: var(--muted); margin-bottom: .3rem; }
  .cf-field input, .cf-field textarea, .cf-field select { width: 100%; padding: .75rem .85rem; border: 1px solid var(--border); border-radius: 2px; background: var(--paper); font-family: 'DM Sans', sans-serif; color: var(--ink); outline: none; transition: border-color .2s; }
  .cf-field textarea { height: 90px; resize: vertical; }
  .cf-field input:focus, .cf-field textarea:focus, .cf-field select:focus { border-color: var(--ink); }
  .cf-row { display: grid; grid-template-columns: 1fr 1fr; gap: .65rem; }
  .cf-submit { width: 100%; margin-top: .4rem; padding: .85rem; background: var(--ink); color: var(--paper); border: none; border-radius: 2px; font-family: 'DM Sans', sans-serif; font-size: .92rem; font-weight: 500; cursor: pointer; transition: background .2s; min-height: 48px; }
  .cf-submit:hover { background: #2a2a2a; }
  .cf-sent { text-align: center; padding: 1.5rem 0; animation: pageIn .3s ease both; }
  .cf-sent .sent-icon { font-size: 2rem; margin-bottom: .5rem; }
  .cf-sent p { color: var(--muted); font-size: .88rem; }

  @media (min-width: 768px) {
    .contact-page { flex-direction: row; align-items: start; padding: 4rem clamp(1.25rem,6vw,4rem); gap: 3rem; }
    .contact-left { flex: 1; }
    .contact-form { flex: 1.4; }
  }

  /* ── ORDERS PAGE ── */
  .orders-page { padding: 1.5rem clamp(1.25rem,6vw,4rem) 2rem; width: 100%; box-sizing: border-box; }
  .page-header { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: .75rem; margin-bottom: 1.25rem; }
  .page-title { font-family: 'Playfair Display', serif; font-size: clamp(1.4rem,6vw,2.2rem); line-height: 1.1; }
  .page-title span { color: var(--accent); }
  .page-sub { color: var(--muted); font-size: .82rem; margin-top: .2rem; font-weight: 300; }
  .stat-row { display: flex; gap: .6rem; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-bottom: 1.25rem; padding-bottom: .25rem; scrollbar-width: none; }
  .stat-row::-webkit-scrollbar { display: none; }
  .stat-pill { background: var(--card); border: 1px solid var(--border); border-radius: 2px; padding: .65rem 1rem; display: flex; flex-direction: column; gap: .1rem; min-width: 110px; flex-shrink: 0; }
  .stat-pill .s-val { font-family: 'Playfair Display', serif; font-size: 1.25rem; line-height: 1; }
  .stat-pill .s-lbl { font-size: .67rem; color: var(--muted); text-transform: uppercase; letter-spacing: .07em; }
  .stat-pill.accent .s-val { color: var(--accent); }
  .toolbar { display: flex; align-items: center; gap: .5rem; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-bottom: .85rem; padding-bottom: .25rem; scrollbar-width: none; }
  .toolbar::-webkit-scrollbar { display: none; }
  .search-wrap { position: relative; flex-shrink: 0; width: 180px; }
  .search-wrap input { width: 100%; padding: .6rem .85rem .6rem 2rem; border: 1px solid var(--border); border-radius: 2px; background: var(--card); font-family: 'DM Sans', sans-serif; font-size: .85rem; color: var(--ink); outline: none; transition: border-color .2s; }
  .search-wrap input:focus { border-color: var(--ink); }
  .search-icon { position: absolute; left: .6rem; top: 50%; transform: translateY(-50%); color: var(--muted); font-size: .85rem; pointer-events: none; }
  .filter-btn { padding: .55rem .9rem; border: 1px solid var(--border); border-radius: 50px; background: var(--card); font-family: 'DM Sans', sans-serif; font-size: .78rem; cursor: pointer; color: var(--muted); transition: border-color .2s, background .2s; white-space: nowrap; flex-shrink: 0; min-height: 36px; }
  .filter-btn:active, .filter-btn.active { border-color: var(--ink); background: var(--ink); color: var(--paper); }
  .table-card { background: var(--card); border: 1px solid var(--border); border-radius: 2px; overflow: hidden; }
  .table-responsive { overflow-x: auto; -webkit-overflow-scrolling: touch; }
  table { width: 100%; border-collapse: collapse; font-size: .82rem; }
  thead tr { border-bottom: 2px solid var(--border); }
  thead th { padding: .75rem .85rem; text-align: left; font-size: .67rem; font-weight: 500; letter-spacing: .09em; text-transform: uppercase; color: var(--muted); white-space: nowrap; cursor: pointer; user-select: none; transition: color .15s; }
  thead th:hover { color: var(--ink); }
  thead th .sort-icon { margin-left: .25rem; opacity: .4; font-size: .6rem; }
  thead th.sorted .sort-icon { opacity: 1; color: var(--accent); }
  tbody tr { border-bottom: 1px solid var(--border); transition: background .15s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:active { background: var(--paper); }
  td { padding: .85rem; vertical-align: middle; white-space: nowrap; }
  .order-id { font-weight: 500; letter-spacing: .02em; }
  .order-id small { display: block; font-size: .68rem; color: var(--muted); font-weight: 300; }
  .customer-cell { display: flex; align-items: center; gap: .6rem; }
  .avatar { width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: .68rem; font-weight: 500; flex-shrink: 0; color: var(--paper); }
  .avatar.c1{background:#2c4a3e} .avatar.c2{background:#3b3060} .avatar.c3{background:#5c3028} .avatar.c4{background:#1a3a5c} .avatar.c5{background:#4a3800} .avatar.c6{background:#2c1a4a} .avatar.c7{background:#1a4a3a} .avatar.c8{background:#5c2828}
  .cust-name  { font-weight: 400; font-size: .85rem; }
  .cust-email { font-size: .7rem; color: var(--muted); }
  .amount { font-family: 'Playfair Display', serif; font-size: .95rem; }
  .amount.negative { color: var(--accent); }
  .badge { display: inline-flex; align-items: center; gap: .3rem; padding: .2rem .6rem; border-radius: 50px; font-size: .67rem; font-weight: 500; letter-spacing: .05em; text-transform: uppercase; white-space: nowrap; }
  .badge-dot { width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0; }
  .badge.delivered{background:#eaf7ee;color:#27863a} .badge.delivered .badge-dot{background:#27863a}
  .badge.processing{background:#fff8e1;color:#b07d00} .badge.processing .badge-dot{background:#e0a800}
  .badge.shipped{background:#e8f0fe;color:#1a56c4} .badge.shipped .badge-dot{background:#1a56c4}
  .badge.cancelled{background:#fdecea;color:#c0392b} .badge.cancelled .badge-dot{background:#c0392b}
  .badge.refunded{background:#f5f0ff;color:#6b3fa0} .badge.refunded .badge-dot{background:#6b3fa0}
  .pay-method { display: inline-flex; align-items: center; gap: .35rem; font-size: .78rem; color: var(--muted); }
  .action-btn { background: none; border: 1px solid var(--border); border-radius: 2px; padding: .4rem .7rem; font-size: .72rem; cursor: pointer; color: var(--ink); font-family: 'DM Sans', sans-serif; min-height: 34px; transition: border-color .15s, background .15s; }
  .action-btn:active { border-color: var(--ink); background: var(--ink); color: var(--paper); }
  .table-footer { padding: .75rem .85rem; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .65rem; }
  .page-info { font-size: .75rem; color: var(--muted); }
  .page-btns { display: flex; gap: .35rem; }
  .page-btn { width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border); border-radius: 2px; background: var(--card); cursor: pointer; font-size: .8rem; transition: border-color .15s, background .15s; }
  .page-btn:active { border-color: var(--ink); }
  .page-btn.current { background: var(--ink); color: var(--paper); border-color: var(--ink); }
  .page-btn:disabled { opacity: .35; cursor: not-allowed; }
  .empty-state { text-align: center; padding: 2.5rem 1rem; color: var(--muted); font-size: .88rem; }
  .empty-state .e-icon { font-size: 1.8rem; margin-bottom: .4rem; opacity: .4; }

  @media (min-width: 768px) {
    .orders-page { padding: 2.5rem clamp(1.25rem,6vw,4rem); }
    .toolbar { flex-wrap: wrap; overflow-x: visible; }
    .search-wrap { width: auto; max-width: 280px; flex: 1; }
    .filter-btn { border-radius: 2px; }
    tbody tr:hover { background: var(--paper); }
    .action-btn:hover { border-color: var(--ink); background: var(--ink); color: var(--paper); }
  }

  /* ── IDENTITY MODAL ── */
  .modal-overlay { position: fixed; inset: 0; z-index: 500; background: rgba(14,14,14,.5); backdrop-filter: blur(3px); display: flex; align-items: flex-end; animation: fadeOverlay .2s ease both; }
  @keyframes fadeOverlay { from{opacity:0} to{opacity:1} }
  .modal-gate { width: 100%; max-height: 95dvh; background: var(--paper); border-radius: 18px 18px 0 0; overflow-y: auto; -webkit-overflow-scrolling: touch; animation: sheetUp .3s cubic-bezier(.32,1,.28,1) both; position: relative; }
  @keyframes sheetUp { from{transform:translateY(100%)} to{transform:translateY(0)} }
  .modal-handle { width: 36px; height: 4px; border-radius: 2px; background: var(--border); margin: .75rem auto .25rem; }
  .close-modal { position: absolute; top: .85rem; right: 1rem; width: 32px; height: 32px; border-radius: 50%; background: var(--paper); border: 1px solid var(--border); cursor: pointer; font-size: .9rem; display: flex; align-items: center; justify-content: center; transition: background .2s; z-index: 10; }
  .close-modal:hover { background: var(--border); }
  .sheet-brand { background: var(--ink); color: var(--paper); padding: 1.25rem 1.25rem 1.5rem; position: relative; overflow: hidden; }
  .sheet-brand::before { content:''; position:absolute; width:200px; height:200px; border-radius:50%; background: radial-gradient(circle,rgba(200,80,42,.35) 0%,transparent 70%); top:-50px; right:-60px; }
  .sb-logo { font-family:'Playfair Display',serif; font-size:1.2rem; z-index:1; position:relative; }
  .sb-logo span { color:var(--accent); }
  .sb-head { font-family:'Playfair Display',serif; font-size:1.4rem; line-height:1.15; margin-top:.6rem; z-index:1; position:relative; }
  .sb-head em { color:var(--accent); font-style:normal; }
  .sb-sub { font-size:.82rem; color:#a09a90; margin-top:.3rem; font-weight:300; z-index:1; position:relative; }
  .step-progress { display: flex; gap: 4px; padding: 1rem 1.25rem .25rem; }
  .step-seg { height: 3px; flex: 1; border-radius: 2px; background: var(--border); transition: background .3s; }
  .step-seg.done { background: var(--accent); }
  .step-seg.active { background: var(--ink); }
  .card-shell { padding: 1.25rem 1.25rem 2rem; }
  .step-pill { display: inline-flex; align-items: center; gap: .4rem; font-size: .68rem; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: var(--accent); background: #fdf0eb; border: 1px solid #f0c9bb; border-radius: 50px; padding: .2rem .65rem; margin-bottom: .85rem; }
  .step-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); animation: pulse 1.6s ease-in-out infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }
  .card-title { font-family:'Playfair Display',serif; font-size:1.35rem; margin-bottom:.25rem; }
  .card-sub   { color:var(--muted); font-size:.83rem; margin-bottom:1.25rem; font-weight:300; line-height:1.5; }
  .field-row   { display:grid; grid-template-columns:1fr 1fr; gap:.6rem; }
  .field-group { margin-bottom:.8rem; }
  .field-group label { display:block; font-size:.68rem; font-weight:500; letter-spacing:.07em; text-transform:uppercase; color:var(--muted); margin-bottom:.3rem; }
  .field-group input { width:100%; padding:.75rem .8rem; border:1px solid var(--border); border-radius:2px; background:var(--paper); font-family:'DM Sans',sans-serif; color:var(--ink); outline:none; transition:border-color .2s, box-shadow .2s; min-height:48px; }
  .field-group input:focus { border-color:var(--ink); box-shadow:0 0 0 3px rgba(14,14,14,.07); }
  .field-group input.is-invalid { border-color:var(--accent); }
  .err-msg { font-size:.7rem; color:var(--accent); margin-top:.2rem; }
  .strength-bar { display:flex; gap:3px; margin-top:.3rem; }
  .strength-seg { height:3px; flex:1; border-radius:2px; background:var(--border); transition:background .3s; }
  .strength-seg.weak{background:#e05d44} .strength-seg.fair{background:#e09a44} .strength-seg.good{background:#6ab04c} .strength-seg.strong{background:#27ae60}
  .strength-label { font-size:.68rem; color:var(--muted); margin-top:.15rem; }
  .terms-row { display:flex; align-items:flex-start; gap:.55rem; margin:1rem 0; }
  .custom-cb { position:relative; flex-shrink:0; margin-top:3px; }
  .custom-cb input { opacity:0; position:absolute; width:0; height:0; }
  .cb-box { display:block; width:20px; height:20px; border:2px solid var(--border); border-radius:2px; background:var(--paper); cursor:pointer; position:relative; transition:border-color .2s, background .2s; }
  .custom-cb input:checked ~ .cb-box { background:var(--ink); border-color:var(--ink); }
  .custom-cb input:checked ~ .cb-box::after { content:''; position:absolute; left:4px; top:1px; width:7px; height:11px; border:2px solid white; border-top:none; border-left:none; transform:rotate(45deg); }
  .terms-text { color:var(--muted); line-height:1.55; font-size:.83rem; }
  .terms-text a { color:var(--ink); font-weight:500; text-decoration:underline; cursor:pointer; }
  .btn-primary { width:100%; padding:.85rem; background:var(--ink); color:var(--paper); border:none; border-radius:2px; cursor:pointer; font-family:'DM Sans',sans-serif; font-size:.92rem; font-weight:500; letter-spacing:.04em; transition:background .2s; margin-top:.5rem; min-height:50px; }
  .btn-primary:hover { background:#2a2a2a; }
  .btn-ghost { width:100%; padding:.85rem; background:transparent; color:var(--ink); border:1px solid var(--border); border-radius:2px; cursor:pointer; font-family:'DM Sans',sans-serif; font-size:.9rem; transition:border-color .2s; margin-top:.5rem; min-height:50px; }
  .btn-ghost:hover { border-color:var(--ink); }
  .form-divider { border:none; border-top:1px solid var(--border); margin:1.1rem 0; }
  .success-card { text-align:center; padding:1rem 0 1.5rem; animation:pageIn .4s ease both; }
  .success-icon { width:56px; height:56px; border-radius:50%; background:#eaf7ee; border:2px solid #6ab04c; display:flex; align-items:center; justify-content:center; margin:0 auto 1rem; font-size:1.5rem; }
  .success-title { font-family:'Playfair Display',serif; font-size:1.4rem; margin-bottom:.4rem; }
  .success-sub   { color:var(--muted); font-size:.85rem; margin-bottom:1.5rem; line-height:1.6; }

  @media (min-width: 640px) {
    .modal-overlay { align-items: center; justify-content: center; padding: 1rem; }
    .modal-gate { max-width: 560px; border-radius: 4px; max-height: 90dvh; animation: scaleIn .3s ease both; }
    @keyframes scaleIn { from{opacity:0;transform:scale(.96)} to{opacity:1;transform:scale(1)} }
    .modal-handle { display: none; }
    .sheet-brand { padding: 2rem 2rem 2.25rem; }
    .card-shell  { padding: 1.75rem 2rem 2rem; }
  }

  /* ── FOOTER ── */
  .site-footer { border-top: 1px solid var(--border); background: var(--card); margin-top: 3rem; }
  .footer-inner { width: 100%; padding: 1.5rem clamp(1.25rem,6vw,4rem); display: flex; flex-direction: column; align-items: center; gap: .85rem; text-align: center; box-sizing: border-box; }
  .footer-brand { font-family:'Playfair Display',serif; font-size:1.1rem; }
  .footer-brand span { color:var(--accent); }
  .footer-links { display: flex; gap: 1.25rem; list-style: none; flex-wrap: wrap; justify-content: center; }
  .footer-links a { font-size:.82rem; color:var(--muted); cursor:pointer; transition:color .2s; }
  .footer-links a:hover { color:var(--ink); }
  .footer-copy { font-size:.75rem; color:var(--muted); }
  @media (min-width:768px) {
    .footer-inner { flex-direction: row; justify-content: space-between; padding: 2rem clamp(1.25rem,6vw,4rem); text-align: left; }
  }
`;

// ════════════════════════════════════════════════
//  DATA
// ════════════════════════════════════════════════
const ORDERS = [
  { id:"ORD-8841", date:"Mar 04, 2026", customer:"Ada Lovelace",   email:"ada@example.com",    amount:249.00,  status:"delivered",  method:"Visa",       methodIcon:"💳", avatarCls:"c1" },
  { id:"ORD-8840", date:"Mar 04, 2026", customer:"James Holloway", email:"j.holloway@mail.com", amount:89.50,   status:"processing", method:"PayPal",     methodIcon:"🅿️", avatarCls:"c2" },
  { id:"ORD-8839", date:"Mar 03, 2026", customer:"Nadia Osei",     email:"nadia@webco.io",      amount:520.00,  status:"shipped",    method:"Mastercard", methodIcon:"💳", avatarCls:"c3" },
  { id:"ORD-8838", date:"Mar 03, 2026", customer:"Luca Ferretti",  email:"luca.f@italy.net",    amount:34.99,   status:"cancelled",  method:"Apple Pay",  methodIcon:"🍎", avatarCls:"c4" },
  { id:"ORD-8837", date:"Mar 02, 2026", customer:"Priya Nair",     email:"p.nair@inbox.com",    amount:178.25,  status:"delivered",  method:"Visa",       methodIcon:"💳", avatarCls:"c5" },
  { id:"ORD-8836", date:"Mar 02, 2026", customer:"Tom Eriksson",   email:"tom@nordic.se",       amount:-45.00,  status:"refunded",   method:"Mastercard", methodIcon:"💳", avatarCls:"c6" },
  { id:"ORD-8835", date:"Mar 01, 2026", customer:"Yuki Tanaka",    email:"yuki@jp-store.com",   amount:310.00,  status:"delivered",  method:"Google Pay", methodIcon:"🔵", avatarCls:"c7" },
  { id:"ORD-8834", date:"Mar 01, 2026", customer:"Sara Mbeki",     email:"sara.m@africa.co",    amount:67.80,   status:"processing", method:"PayPal",     methodIcon:"🅿️", avatarCls:"c8" },
  { id:"ORD-8833", date:"Feb 28, 2026", customer:"Ada Lovelace",   email:"ada@example.com",     amount:129.95,  status:"shipped",    method:"Visa",       methodIcon:"💳", avatarCls:"c1" },
  { id:"ORD-8832", date:"Feb 28, 2026", customer:"James Holloway", email:"j.holloway@mail.com", amount:55.00,   status:"delivered",  method:"Apple Pay",  methodIcon:"🍎", avatarCls:"c2" },
  { id:"ORD-8831", date:"Feb 27, 2026", customer:"Nadia Osei",     email:"nadia@webco.io",      amount:990.00,  status:"delivered",  method:"Mastercard", methodIcon:"💳", avatarCls:"c3" },
  { id:"ORD-8830", date:"Feb 27, 2026", customer:"Luca Ferretti",  email:"luca.f@italy.net",    amount:210.40,  status:"shipped",    method:"Visa",       methodIcon:"💳", avatarCls:"c4" },
];

const PAGE_SIZE = 8;
const FILTERS   = ["All","Delivered","Processing","Shipped","Cancelled","Refunded"];
function initials(n){ return n.split(" ").map(x=>x[0]).join("").toUpperCase(); }
function getStrength(pw){
  let s=0;
  if(pw.length>=8)s++; if(/[A-Z]/.test(pw))s++; if(/[0-9]/.test(pw))s++; if(/[^A-Za-z0-9]/.test(pw))s++;
  return{score:s,label:["","Weak","Fair","Good","Strong"][s]||"",cls:["","weak","fair","good","strong"][s]||""};
}

const TESTIMONIALS = [
  { body:"Switching to pro.file cut our order processing time in half. The interface is clean, fast, and our whole team adopted it within a day.", name:"Priya Nair", role:"Operations Lead, Kova Store", stars:5, av:"c5" },
  { body:"The identity verification flow is the most seamless we've ever used. Customers complete registration without a single support ticket.", name:"Tom Eriksson", role:"CTO, Nordic Goods", stars:5, av:"c6" },
  { body:"Finally a dashboard that doesn't feel like a spreadsheet. The mobile view is exceptional — I manage orders from my phone on the go.", name:"Sara Mbeki", role:"Founder, Nia Boutique", stars:5, av:"c8" },
];

const FAQS = [
  { q:"Is there a free trial?", a:"Yes — every plan starts with a 14-day free trial. No credit card required. You can upgrade, downgrade, or cancel at any time during or after the trial." },
  { q:"How does identity verification work?", a:"Users complete a two-step flow: first they provide their name, email, and a strong password; then they choose a username and accept the Terms & Conditions. All data is encrypted at rest and in transit." },
  { q:"Can I import existing orders?", a:"Absolutely. pro.file supports CSV and JSON imports for orders and customer records. Our migration guide walks you through the process in under 10 minutes." },
  { q:"What payment methods do you support?", a:"We track all major payment methods including Visa, Mastercard, PayPal, Apple Pay, and Google Pay. New gateways can be added on request for Enterprise plans." },
  { q:"Is pro.file mobile-friendly?", a:"Yes — the entire platform is designed mobile-first. There's a persistent bottom navigation bar on phones, touch-optimised inputs, and a bottom-sheet registration flow." },
  { q:"How do I cancel my subscription?", a:"You can cancel anytime from your account settings. Your data remains accessible until the end of your billing period, then is securely deleted upon request." },
];

// ════════════════════════════════════════════════
//  BOTTOM NAV
// ════════════════════════════════════════════════
const BOT_ITEMS = [
  { id:"home", icon:"🏠", label:"Home" },
  { id:"about", icon:"ℹ️", label:"About" },
  { id:"contact", icon:"✉️", label:"Contact" },
];
function BottomNav({ page, setPage, onRegister }) {
  return (
    <nav className="bottom-nav">
      {BOT_ITEMS.map(item=>(
        <button key={item.id} className={`bot-item${page===item.id?" active":""}`} onClick={()=>setPage(item.id)}>
          <span className="bot-icon">{item.icon}</span>
          <span className="bot-label">{item.label}</span>
        </button>
      ))}
      <button className="bot-item bot-register" onClick={onRegister}>
        <span className="bot-icon">👤</span>
        <span className="bot-label">Register</span>
      </button>
    </nav>
  );
}

// ════════════════════════════════════════════════
//  TOP NAV
// ════════════════════════════════════════════════
function SiteNav({ page, setPage, onSignIn }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(()=>{ const fn=()=>setScrolled(window.scrollY>8); window.addEventListener("scroll",fn); return()=>window.removeEventListener("scroll",fn); },[]);
  return (
    <nav className={`site-nav${scrolled?" scrolled":""}`}>
      <div className="nav-inner">
        <span className="nav-brand" onClick={()=>setPage("home")}>pro<span>.</span>file</span>
        <ul className="nav-links">
          {["home","about","contact"].map(p=>(
            <li key={p}><a className={page===p?"active":""} onClick={()=>setPage(p)}>{p.charAt(0).toUpperCase()+p.slice(1)}</a></li>
          ))}
          <li><a className="nav-cta" onClick={onSignIn}>Register</a></li>
        </ul>
        <button className="nav-register-btn" onClick={onSignIn}>Register</button>
      </div>
    </nav>
  );
}

// ════════════════════════════════════════════════
//  TESTIMONIALS
// ════════════════════════════════════════════════
function Testimonials() {
  return (
    <section className="testimonials">
      <div className="section-wrap">
        <p className="section-label">What customers say</p>
        <h2 className="section-title">Trusted by teams <em>worldwide.</em></h2>
        <div className="testi-grid">
          {TESTIMONIALS.map(t=>(
            <div className="testi-card" key={t.name}>
              <div className="testi-stars">{"★".repeat(t.stars)}</div>
              <p className="testi-body">"{t.body}"</p>
              <div className="testi-author">
                <div className={`testi-avatar avatar ${t.av}`}>{initials(t.name)}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ════════════════════════════════════════════════
//  PRICING
// ════════════════════════════════════════════════
function Pricing({ onRegister }) {
  const plans = [
    { name:"Starter", price:0,  desc:"Perfect for solo sellers just getting started.", features:["Up to 100 orders/mo","Order & payment tracking","Email support","Mobile app access"], missing:["Advanced analytics","Custom integrations","Priority support"], btn:"outline" },
    { name:"Growth",  price:29, desc:"For growing stores that need more power and insight.", features:["Up to 2,000 orders/mo","Advanced analytics","CSV/JSON imports","Priority email support","Mobile app access","Custom integrations"], missing:[], btn:"dark", badge:"Most Popular" },
    { name:"Enterprise", price:99, desc:"Unlimited scale, dedicated support, and full control.", features:["Unlimited orders","Everything in Growth","Dedicated account manager","Custom SLAs","SSO & advanced security","API access"], missing:[], btn:"outline" },
  ];
  return (
    <section>
      <div className="section-wrap">
        <p className="section-label">Simple pricing</p>
        <h2 className="section-title">Pay for what you <em>need.</em></h2>
        <p className="section-sub">All plans include a 14-day free trial. No credit card required to start.</p>
        <div className="pricing-grid">
          {plans.map(p=>(
            <div className={`pricing-card${p.badge?" featured":""}`} key={p.name}>
              {p.badge && <div className="pricing-badge">{p.badge}</div>}
              <div className="pricing-name">{p.name}</div>
              <div className="pricing-price">
                {p.price===0 ? "Free" : <><sup>$</sup>{p.price}<sub>/mo</sub></>}
              </div>
              <p className="pricing-desc">{p.desc}</p>
              <hr className="pricing-divider"/>
              <ul className="pricing-features">
                {p.features.map(f=><li key={f}>{f}</li>)}
                {p.missing.map(f=><li key={f} className="off">{f}</li>)}
              </ul>
              <button className={`pricing-btn ${p.btn}`} onClick={onRegister}>
                {p.price===0?"Get Started Free":"Start Free Trial"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ════════════════════════════════════════════════
//  FAQ
// ════════════════════════════════════════════════
function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{borderTop:"1px solid var(--border)",width:"100%"}}>
      <div className="section-wrap">
        <p className="section-label">Got questions?</p>
        <h2 className="section-title">Frequently <em>asked.</em></h2>
        <div className="faq-list">
          {FAQS.map((f,i)=>(
            <div className="faq-item" key={i}>
              <button className="faq-q" onClick={()=>setOpen(open===i?null:i)}>
                {f.q}
                <span className={`faq-chevron${open===i?" open":""}`}>▼</span>
              </button>
              <div className={`faq-a${open===i?" open":""}`}>
                <div className="faq-a-inner">{f.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ════════════════════════════════════════════════
//  DASHBOARD PREVIEW
// ════════════════════════════════════════════════
function DashboardPreview({ onRegister }) {
  return (
    <section className="dash-section">
      <div className="section-wrap">
        <p className="section-label">See it in action</p>
        <h2 className="section-title">Your <em>dashboard</em> awaits.</h2>
        <p className="section-sub">Everything you need to run your store — at a glance, on any device.</p>
        <div style={{marginTop:"1.25rem"}}>
          <button style={{padding:".75rem 1.5rem",background:"var(--accent)",color:"white",border:"none",borderRadius:"2px",fontFamily:"'DM Sans',sans-serif",fontSize:".92rem",fontWeight:500,cursor:"pointer"}} onClick={onRegister}>
            Unlock Your Dashboard →
          </button>
        </div>

        <div className="dash-preview">
          <div className="dash-topbar">
            <div className="dash-dot" style={{background:"#ff5f57"}}/>
            <div className="dash-dot" style={{background:"#febc2e"}}/>
            <div className="dash-dot" style={{background:"#28c840"}}/>
            <span className="dash-title">pro.file — Dashboard</span>
          </div>
          <div className="dash-body">
            <div className="dash-row four">
              {[
                { l:"Revenue", v:"$94.2k", t:"↑ 8%", c:"gr" },
                { l:"Orders",  v:"2,841",  t:"↑ 12%", c:"gr" },
                { l:"Refunds", v:"$45.00", t:"↓ 3%",  c:"rd" },
                { l:"Pending", v:"4",      t:"2 flagged" },
              ].map(w=>(
                <div className="dash-widget" key={w.l}>
                  <div className="dw-label">{w.l}</div>
                  <div className={`dw-val${w.c?" "+w.c:""}`}>{w.v}</div>
                  <div className="dw-trend">{w.t}</div>
                </div>
              ))}
            </div>
            <div className="dash-table-widget">
              <div className="dtw-head">Recent Orders</div>
              {[
                { id:"ORD-8841", name:"Ada Lovelace",   amt:"$249.00", st:"delivered", sc:"g" },
                { id:"ORD-8840", name:"James Holloway", amt:"$89.50",  st:"processing",sc:"y" },
                { id:"ORD-8839", name:"Nadia Osei",     amt:"$520.00", st:"shipped",   sc:"b" },
                { id:"ORD-8837", name:"Priya Nair",     amt:"$178.25", st:"delivered", sc:"g" },
              ].map(r=>(
                <div className="dtw-row" key={r.id}>
                  <span style={{fontWeight:500,color:"#c8c2b8"}}>{r.id}</span>
                  <span>{r.name}</span>
                  <span style={{fontFamily:"'Playfair Display',serif",color:"#c8c2b8"}}>{r.amt}</span>
                  <span className={`dtw-badge ${r.sc}`}>{r.st}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ════════════════════════════════════════════════
//  HOME
// ════════════════════════════════════════════════
function HomePage({ onRegister, onOrders }) {
  return (
    <div className="page-enter">
      <div className="home-hero">
        <div>
          <h1>Commerce,<br/><em>refined.</em></h1>
          <p>pro.file brings order management, customer tracking, and payment analytics into one elegant workspace.</p>
          <div className="hero-btns">
            <button className="hero-btn-primary" onClick={onRegister}>Get Started Free</button>
            <button className="hero-btn-ghost"   onClick={onOrders}>View Orders →</button>
          </div>
        </div>
        <div className="hero-visual">
          {[
            { val:"2,841",  lbl:"Orders This Month", trend:"↑ 12% vs last month" },
            { val:"$94.2k", lbl:"Revenue",            trend:"↑ 8% vs last month", accent:true },
            { val:"98.4%",  lbl:"Fulfilment Rate",    trend:"↑ 0.3% vs last month" },
            { val:"4",      lbl:"Pending Review",     trend:"2 flagged" },
          ].map(c=>(
            <div className="hero-card" key={c.lbl}>
              <div className={`hc-val${c.accent?" accent":""}`}>{c.val}</div>
              <div className="hc-lbl">{c.lbl}</div>
              <div className="hc-trend">{c.trend}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="home-features">
        <p className="features-label">Everything you need</p>
        <div className="features-grid">
          {[
            { icon:"🔐", title:"Identity Verification", desc:"Two-step registration with password strength scoring." },
            { icon:"📦", title:"Order Management",      desc:"Sortable, filterable orders with status badges." },
            { icon:"📊", title:"Live Analytics",        desc:"Revenue and refund stats always visible." },
            { icon:"📱", title:"Mobile Ready",          desc:"Designed for phones first, beautiful everywhere." },
          ].map(f=>(
            <div className="feature-item" key={f.title}>
              <div className="fi-icon">{f.icon}</div>
              <div className="fi-title">{f.title}</div>
              <div className="fi-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <Testimonials/>
      <Pricing onRegister={onRegister}/>
      <DashboardPreview onRegister={onRegister}/>
      <FAQ/>
    </div>
  );
}

// ════════════════════════════════════════════════
//  ABOUT
// ════════════════════════════════════════════════
function AboutPage({ onRegister }) {
  return (
    <div className="about-page page-enter">
      <div className="about-header">
        <h1>Built for <em>commerce.</em></h1>
        <p>pro.file was designed to make running an e-commerce operation simple, elegant, and fast — without the bloat of legacy platforms.</p>
      </div>
      <div className="about-grid">
        {[
          { num:"01", title:"Our Mission",   body:"Remove friction from every step of the order management workflow." },
          { num:"02", title:"The Stack",     body:"Built on Vite, React, and Bootstrap. Fast by default, customisable by design." },
          { num:"03", title:"The Team",      body:"Designers and engineers obsessed with clean interfaces." },
          { num:"04", title:"Privacy First", body:"We collect only what's needed and never sell your data." },
          { num:"05", title:"Open Source",   body:"The core platform is open source — inspect, fork, contribute." },
          { num:"06", title:"Support",       body:"Human support via email, seven days a week. No chatbots." },
        ].map(c=>(
          <div className="about-card" key={c.num}>
            <div className="ac-num">{c.num}</div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </div>
        ))}
      </div>
      <div className="about-strip">
        <div>
          <h2>Ready to get <em>started?</em></h2>
          <p>Create your account in under two minutes.</p>
        </div>
        <button className="strip-btn" onClick={onRegister}>Create Account</button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════
//  CONTACT
// ════════════════════════════════════════════════
function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));
  return (
    <div className="contact-page page-enter">
      <div className="contact-left">
        <h1>Get in <em>touch.</em></h1>
        <p>Have a question, bug report, or partnership inquiry? We reply within one business day.</p>
        <div className="contact-channels">
          {[
            { icon:"📧", label:"Support",  val:"support@profile.io" },
            { icon:"💼", label:"Sales",    val:"sales@profile.io" },
            { icon:"📰", label:"Press",    val:"press@profile.io" },
            { icon:"📍", label:"Location", val:"San Francisco, CA" },
          ].map(c=>(
            <div className="contact-ch" key={c.label}>
              <span className="ch-icon">{c.icon}</span>
              <div><div className="ch-label">{c.label}</div><div className="ch-val">{c.val}</div></div>
            </div>
          ))}
        </div>
      </div>
      <div className="contact-form">
        {sent ? (
          <div className="cf-sent">
            <div className="sent-icon">✉️</div>
            <h3 style={{fontFamily:"'Playfair Display',serif",marginBottom:".4rem"}}>Message sent!</h3>
            <p>We'll get back to you at <strong>{form.email}</strong> within one business day.</p>
          </div>
        ) : (
          <>
            <h2>Send a message</h2>
            <div className="cf-row">
              <div className="cf-field"><label>Name</label><input type="text" placeholder="Ada Lovelace" value={form.name} onChange={set("name")}/></div>
              <div className="cf-field"><label>Email</label><input type="email" placeholder="ada@example.com" value={form.email} onChange={set("email")}/></div>
            </div>
            <div className="cf-field">
              <label>Subject</label>
              <select value={form.subject} onChange={set("subject")}>
                <option value="">Select a topic…</option>
                <option>General Enquiry</option><option>Technical Support</option>
                <option>Sales / Pricing</option><option>Partnership</option><option>Press</option>
              </select>
            </div>
            <div className="cf-field"><label>Message</label><textarea placeholder="How can we help?" value={form.message} onChange={set("message")}/></div>
            <button className="cf-submit" onClick={()=>form.email&&setSent(true)}>Send Message →</button>
          </>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════
//  ORDERS
// ════════════════════════════════════════════════
function OrdersPage() {
  const [search,  setSearch]  = useState("");
  const [filter,  setFilter]  = useState("All");
  const [page,    setPage]    = useState(1);
  const [sortKey, setSortKey] = useState("id");
  const [sortDir, setSortDir] = useState("desc");
  const handleSort = key => { if(sortKey===key) setSortDir(d=>d==="asc"?"desc":"asc"); else{setSortKey(key);setSortDir("asc");} setPage(1); };
  const filtered = ORDERS.filter(o=>{ const mf=filter==="All"||o.status===filter.toLowerCase(); const q=search.toLowerCase(); return mf&&(!q||o.id.toLowerCase().includes(q)||o.customer.toLowerCase().includes(q)||o.email.toLowerCase().includes(q)); });
  const sorted = [...filtered].sort((a,b)=>{ let av=a[sortKey],bv=b[sortKey]; if(typeof av==="string"){av=av.toLowerCase();bv=bv.toLowerCase();} return av<bv?(sortDir==="asc"?-1:1):av>bv?(sortDir==="asc"?1:-1):0; });
  const totalPages=Math.ceil(sorted.length/PAGE_SIZE), rows=sorted.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE);
  const totalRevenue=ORDERS.filter(o=>o.status!=="cancelled"&&o.amount>0).reduce((s,o)=>s+o.amount,0);
  const refundTotal=Math.abs(ORDERS.filter(o=>o.amount<0).reduce((s,o)=>s+o.amount,0));
  const pendingCount=ORDERS.filter(o=>["processing","shipped"].includes(o.status)).length;
  const sortIcon=key=>sortKey!==key?<span className="sort-icon">⇅</span>:<span className="sort-icon">{sortDir==="asc"?"↑":"↓"}</span>;
  return (
    <div className="orders-page page-enter">
      <div className="page-header">
        <div><h1 className="page-title">Orders <span>&</span> Transactions</h1><p className="page-sub">Purchases, payments, and refunds.</p></div>
      </div>
      <div className="stat-row">
        <div className="stat-pill"><span className="s-val">{ORDERS.length}</span><span className="s-lbl">Orders</span></div>
        <div className="stat-pill accent"><span className="s-val">${totalRevenue.toLocaleString("en-US",{minimumFractionDigits:2})}</span><span className="s-lbl">Revenue</span></div>
        <div className="stat-pill"><span className="s-val">{pendingCount}</span><span className="s-lbl">In Progress</span></div>
        <div className="stat-pill"><span className="s-val">${refundTotal.toFixed(2)}</span><span className="s-lbl">Refunded</span></div>
      </div>
      <div className="toolbar">
        <div className="search-wrap"><span className="search-icon">🔍</span><input type="text" placeholder="Search…" value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}/></div>
        {FILTERS.map(f=><button key={f} className={`filter-btn${filter===f?" active":""}`} onClick={()=>{setFilter(f);setPage(1);}}>{f}</button>)}
      </div>
      <div className="table-card">
        <div className="table-responsive">
          <table>
            <thead><tr>
              {[["id","Order"],["customer","Customer"],["date","Date"],["amount","Amount"],["status","Status"]].map(([k,l])=>(
                <th key={k} className={sortKey===k?"sorted":""} onClick={()=>handleSort(k)}>{l}{sortIcon(k)}</th>
              ))}
              <th>Pay</th><th></th>
            </tr></thead>
            <tbody>
              {rows.length===0?(<tr><td colSpan={7}><div className="empty-state"><div className="e-icon">📭</div>No orders match.</div></td></tr>)
              :rows.map(o=>(
                <tr key={o.id}>
                  <td><div className="order-id">{o.id}<small>{o.date}</small></div></td>
                  <td><div className="customer-cell"><div className={`avatar ${o.avatarCls}`}>{initials(o.customer)}</div><div><div className="cust-name">{o.customer}</div><div className="cust-email">{o.email}</div></div></div></td>
                  <td>{o.date}</td>
                  <td><span className={`amount${o.amount<0?" negative":""}`}>{o.amount<0?"−":""}${Math.abs(o.amount).toFixed(2)}</span></td>
                  <td><span className={`badge ${o.status}`}><span className="badge-dot"/>{o.status.charAt(0).toUpperCase()+o.status.slice(1)}</span></td>
                  <td><span className="pay-method">{o.methodIcon} {o.method}</span></td>
                  <td><button className="action-btn">View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages>1&&(
          <div className="table-footer">
            <span className="page-info">Showing {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE,sorted.length)} of {sorted.length}</span>
            <div className="page-btns">
              <button className="page-btn" onClick={()=>setPage(p=>p-1)} disabled={page===1}>‹</button>
              {Array.from({length:totalPages},(_,i)=><button key={i+1} className={`page-btn${page===i+1?" current":""}`} onClick={()=>setPage(i+1)}>{i+1}</button>)}
              <button className="page-btn" onClick={()=>setPage(p=>p+1)} disabled={page===totalPages}>›</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════
//  IDENTITY MODAL
// ════════════════════════════════════════════════
function IdentityModal({ onClose, onDone }) {
  const [step, setStep] = useState(1);
  const [identity, setIdentity] = useState(null);
  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-gate">
        <div className="modal-handle"/>
        <button className="close-modal" onClick={onClose}>✕</button>
        <div className="sheet-brand">
          <div className="sb-logo">pro<span>.</span>file</div>
          <h2 className="sb-head">Your identity,<br/><em>your access.</em></h2>
          <p className="sb-sub">Confirm who you are before claiming your space.</p>
        </div>
        <div className="step-progress">
          <div className={`step-seg${step===1?" active":step>1?" done":""}`}/>
          <div className={`step-seg${step===2?" active":step==="done"?" done":""}`}/>
        </div>
        <div className="card-shell">
          {step===1&&<IdentityStep onVerified={d=>{setIdentity(d);setStep(2);}}/>}
          {step===2&&<RegistrationStep identity={identity} onBack={()=>setStep(1)} onComplete={()=>setStep("done")}/>}
          {step==="done"&&<SuccessScreen identity={identity} onClose={onDone}/>}
        </div>
      </div>
    </div>
  );
}
function IdentityStep({ onVerified }) {
  const [form,setForm]=useState({firstName:"",lastName:"",email:"",password:""});
  const [errors,setErrors]=useState({});
  const strength=getStrength(form.password);
  const set=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  const submit=()=>{
    const errs={};
    if(!form.firstName.trim())errs.firstName="Required";
    if(!form.lastName.trim())errs.lastName="Required";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))errs.email="Enter a valid email";
    if(form.password.length<8)errs.password="Min 8 characters";
    setErrors(errs);
    if(!Object.keys(errs).length)onVerified(form);
  };
  return(<>
    <div className="step-pill"><span className="step-dot"/>Step 1 of 2 — Identity</div>
    <h1 className="card-title">Who are you?</h1>
    <p className="card-sub">Verify your identity before completing registration.</p>
    <div className="field-row">
      <div className="field-group"><label>First Name</label><input type="text" placeholder="Ada" value={form.firstName} onChange={set("firstName")} className={errors.firstName?"is-invalid":""}/>{errors.firstName&&<p className="err-msg">{errors.firstName}</p>}</div>
      <div className="field-group"><label>Last Name</label><input type="text" placeholder="Lovelace" value={form.lastName} onChange={set("lastName")} className={errors.lastName?"is-invalid":""}/>{errors.lastName&&<p className="err-msg">{errors.lastName}</p>}</div>
    </div>
    <div className="field-group"><label>Email</label><input type="email" placeholder="ada@example.com" value={form.email} onChange={set("email")} className={errors.email?"is-invalid":""}/>{errors.email&&<p className="err-msg">{errors.email}</p>}</div>
    <div className="field-group"><label>Password</label><input type="password" placeholder="••••••••" value={form.password} onChange={set("password")} className={errors.password?"is-invalid":""}/>
      {form.password&&(<><div className="strength-bar">{[1,2,3,4].map(i=><div key={i} className={`strength-seg${i<=strength.score?" "+strength.cls:""}`}/>)}</div><p className="strength-label">{strength.label}</p></>)}
      {errors.password&&<p className="err-msg">{errors.password}</p>}
    </div>
    <button className="btn-primary" onClick={submit}>Continue →</button>
  </>);
}
function RegistrationStep({ identity, onBack, onComplete }) {
  const [username,setUsername]=useState("");
  const [agreed,setAgreed]=useState(false);
  const [showTC,setShowTC]=useState(false);
  const [errors,setErrors]=useState({});
  const submit=()=>{
    const errs={};
    if(!username.trim())errs.username="Choose a username";
    if(!agreed)errs.agreed="You must accept the Terms & Conditions";
    setErrors(errs);
    if(!Object.keys(errs).length)onComplete();
  };
  return(<>
    <div className="step-pill"><span className="step-dot"/>Step 2 of 2 — Register</div>
    <h1 className="card-title">Complete registration</h1>
    <p className="card-sub"><strong>{identity.firstName} {identity.lastName}</strong><br/>{identity.email}</p>
    <div className="field-group"><label>Username</label><input type="text" placeholder="ada_lovelace" value={username} onChange={e=>setUsername(e.target.value)} className={errors.username?"is-invalid":""}/>{errors.username&&<p className="err-msg">{errors.username}</p>}</div>
    <hr className="form-divider"/>
    <div className="terms-row">
      <label className="custom-cb"><input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)}/><span className="cb-box"/></label>
      <p className="terms-text">I agree to the <a onClick={()=>setShowTC(t=>!t)}>Terms &amp; Conditions</a> and <a onClick={()=>setShowTC(t=>!t)}>Privacy Policy</a>.</p>
    </div>
    {errors.agreed&&<p className="err-msg" style={{marginBottom:".6rem"}}>{errors.agreed}</p>}
    {showTC&&<div style={{background:"var(--paper)",border:"1px solid var(--border)",borderRadius:"2px",padding:".85rem",fontSize:".78rem",color:"var(--muted)",lineHeight:"1.7",maxHeight:"100px",overflowY:"auto",marginBottom:".75rem"}}><strong style={{color:"var(--ink)",display:"block",marginBottom:".25rem"}}>Terms &amp; Conditions</strong>By registering you agree to our community guidelines. Your data is processed per our Privacy Policy and never sold. You may delete your account at any time.</div>}
    <button className="btn-primary" onClick={submit}>Create Account</button>
    <button className="btn-ghost" onClick={onBack}>← Back</button>
  </>);
}
function SuccessScreen({ identity, onClose }) {
  return(
    <div className="success-card">
      <div className="success-icon">✓</div>
      <h2 className="success-title">You're in, {identity.firstName}.</h2>
      <p className="success-sub">Account created!<br/>Check {identity.email} for a confirmation link.</p>
      <button className="btn-primary" style={{maxWidth:"200px",margin:"0 auto"}} onClick={onClose}>Go to Dashboard</button>
    </div>
  );
}

// ════════════════════════════════════════════════
//  FOOTER
// ════════════════════════════════════════════════
function SiteFooter({ setPage }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="footer-brand">pro<span>.</span>file</span>
        <ul className="footer-links">
          {["home","about","contact"].map(p=>(
            <li key={p}><a onClick={()=>setPage(p)}>{p.charAt(0).toUpperCase()+p.slice(1)}</a></li>
          ))}
          <li><a>Privacy</a></li>
        </ul>
        <span className="footer-copy">© 2026 Profile Inc.</span>
      </div>
    </footer>
  );
}

// ════════════════════════════════════════════════
//  ROOT
// ════════════════════════════════════════════════
export default function App() {
  const [page,      setPage]      = useState("home");
  const [showModal, setShowModal] = useState(false);
  return (
    <>
      <style>{CSS}</style>
      <SiteNav page={page} setPage={setPage} onSignIn={()=>setShowModal(true)}/>
      {page==="home"    && <HomePage    onRegister={()=>setShowModal(true)} onOrders={()=>setPage("orders")}/>}
      {page==="about"   && <AboutPage   onRegister={()=>setShowModal(true)}/>}
      {page==="contact" && <ContactPage/>}
      {page==="orders"  && <OrdersPage/>}
      <SiteFooter setPage={setPage}/>
      <BottomNav page={page} setPage={setPage} onRegister={()=>setShowModal(true)}/>
      {showModal&&<IdentityModal onClose={()=>setShowModal(false)} onDone={()=>setShowModal(false)}/>}
    </>
  );
}
