import { useState, useEffect } from "react";

// ════════════════════════════════════════════════
//  GLOBAL CSS
// ════════════════════════════════════════════════
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --ink:    #0e0e0e;
    --paper:  #f7f4ef;
    --accent: #c8502a;
    --muted:  #8a8478;
    --border: #d9d4cc;
    --card:   #ffffff;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    background: var(--paper);
    font-family: 'DM Sans', sans-serif;
    color: var(--ink);
    min-height: 100vh;
  }

  /* ────────────────────────────────────────────
     NAVBAR
  ──────────────────────────────────────────── */
  .site-nav {
    position: sticky; top: 0; z-index: 200;
    background: var(--card);
    border-bottom: 1px solid var(--border);
    transition: box-shadow .25s;
  }
  .site-nav.scrolled { box-shadow: 0 4px 24px rgba(0,0,0,.07); }

  .nav-inner {
    max-width: 1200px; margin: 0 auto;
    padding: 0 clamp(1rem, 4vw, 2.5rem);
    height: 64px;
    display: flex; align-items: center; justify-content: space-between;
  }

  .nav-brand {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem; letter-spacing: .03em;
    color: var(--ink); text-decoration: none; cursor: pointer;
    flex-shrink: 0;
  }
  .nav-brand span { color: var(--accent); }

  .nav-links {
    display: flex; align-items: center; gap: .25rem;
    list-style: none; margin: 0; padding: 0;
  }
  .nav-links a {
    display: block; padding: .45rem .9rem;
    font-size: .88rem; font-weight: 400; letter-spacing: .04em;
    color: var(--muted); text-decoration: none; border-radius: 2px;
    position: relative; cursor: pointer; transition: color .2s;
  }
  .nav-links a::after {
    content: ''; position: absolute;
    bottom: 0; left: .9rem; right: .9rem;
    height: 1.5px; background: var(--accent);
    transform: scaleX(0); transform-origin: left;
    transition: transform .25s ease;
  }
  .nav-links a:hover, .nav-links a.active { color: var(--ink); }
  .nav-links a:hover::after, .nav-links a.active::after { transform: scaleX(1); }

  .nav-cta {
    margin-left: .75rem !important;
    padding: .42rem 1.1rem !important;
    background: var(--ink) !important; color: var(--paper) !important;
    border-radius: 2px !important; font-weight: 500 !important;
    letter-spacing: .05em !important; transition: background .2s !important;
  }
  .nav-cta::after { display: none !important; }
  .nav-cta:hover  { background: #2a2a2a !important; color: var(--paper) !important; }

  .nav-toggler {
    display: none; flex-direction: column; justify-content: center;
    gap: 5px; width: 36px; height: 36px; background: none;
    border: 1px solid var(--border); border-radius: 2px;
    cursor: pointer; padding: 0 8px; transition: border-color .2s;
  }
  .nav-toggler:hover { border-color: var(--ink); }
  .nav-toggler .bar {
    display: block; height: 1.5px; background: var(--ink);
    border-radius: 2px; transition: transform .3s ease, opacity .3s ease;
    transform-origin: center;
  }
  .nav-toggler.open .bar:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
  .nav-toggler.open .bar:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .nav-toggler.open .bar:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

  .nav-drawer {
    display: none; overflow: hidden;
    max-height: 0; opacity: 0;
    transition: max-height .35s ease, opacity .3s ease;
    border-top: 1px solid var(--border); background: var(--card);
  }
  .nav-drawer.open { max-height: 300px; opacity: 1; }
  .nav-drawer ul { list-style: none; margin: 0; padding: .5rem 0 1rem; }
  .nav-drawer ul li a {
    display: block; padding: .75rem clamp(1rem, 4vw, 2.5rem);
    font-size: .92rem; color: var(--muted); text-decoration: none;
    cursor: pointer; border-left: 2px solid transparent;
    transition: color .2s, border-color .2s, background .2s;
  }
  .nav-drawer ul li a:hover, .nav-drawer ul li a.active {
    color: var(--ink); border-left-color: var(--accent); background: var(--paper);
  }
  .drawer-cta {
    margin: .5rem clamp(1rem, 4vw, 2.5rem);
    display: block; text-align: center; padding: .65rem;
    background: var(--ink); color: var(--paper) !important;
    border-radius: 2px; font-weight: 500; letter-spacing: .05em;
    font-size: .88rem; text-decoration: none; cursor: pointer;
    transition: background .2s;
  }
  .drawer-cta:hover { background: #2a2a2a !important; }

  @media (max-width: 768px) {
    .nav-links   { display: none; }
    .nav-toggler { display: flex; }
    .nav-drawer  { display: block; }
  }

  /* ────────────────────────────────────────────
     PAGE TRANSITIONS
  ──────────────────────────────────────────── */
  .page-enter {
    animation: pageIn .35s ease both;
  }
  @keyframes pageIn {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ────────────────────────────────────────────
     HOME PAGE
  ──────────────────────────────────────────── */
  .home-hero {
    max-width: 1200px; margin: 0 auto;
    padding: 5rem clamp(1rem, 4vw, 2.5rem) 3rem;
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 3rem; align-items: center;
  }
  .home-hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.4rem, 5vw, 3.8rem);
    line-height: 1.1; margin-bottom: 1rem;
  }
  .home-hero h1 em { color: var(--accent); font-style: normal; }
  .home-hero p { color: var(--muted); font-size: 1rem; font-weight: 300; line-height: 1.7; max-width: 400px; }
  .hero-btns { display: flex; gap: .75rem; margin-top: 1.75rem; flex-wrap: wrap; }
  .hero-btn-primary {
    padding: .7rem 1.5rem; background: var(--ink); color: var(--paper);
    border: none; border-radius: 2px; font-family: 'DM Sans', sans-serif;
    font-size: .92rem; font-weight: 500; cursor: pointer;
    transition: background .2s;
  }
  .hero-btn-primary:hover { background: #2a2a2a; }
  .hero-btn-ghost {
    padding: .7rem 1.5rem; background: transparent; color: var(--ink);
    border: 1px solid var(--border); border-radius: 2px;
    font-family: 'DM Sans', sans-serif; font-size: .92rem;
    cursor: pointer; transition: border-color .2s;
  }
  .hero-btn-ghost:hover { border-color: var(--ink); }

  .hero-visual {
    display: grid; grid-template-columns: 1fr 1fr; gap: .75rem;
  }
  .hero-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 2px; padding: 1.25rem;
  }
  .hero-card .hc-val {
    font-family: 'Playfair Display', serif;
    font-size: 1.8rem; line-height: 1;
  }
  .hero-card .hc-val.accent { color: var(--accent); }
  .hero-card .hc-lbl { font-size: .72rem; color: var(--muted); text-transform: uppercase; letter-spacing: .08em; margin-top: .3rem; }
  .hero-card .hc-trend { font-size: .78rem; color: #27ae60; margin-top: .4rem; }

  .home-features {
    max-width: 1200px; margin: 0 auto;
    padding: 3rem clamp(1rem, 4vw, 2.5rem);
    border-top: 1px solid var(--border);
  }
  .features-label {
    font-size: .72rem; letter-spacing: .12em; text-transform: uppercase;
    color: var(--muted); margin-bottom: 1.5rem;
  }
  .features-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1px; border: 1px solid var(--border); border-radius: 2px; overflow: hidden;
  }
  .feature-item {
    background: var(--card); padding: 1.5rem;
    transition: background .2s;
  }
  .feature-item:hover { background: var(--paper); }
  .fi-icon { font-size: 1.4rem; margin-bottom: .75rem; }
  .fi-title { font-weight: 500; font-size: .92rem; margin-bottom: .35rem; }
  .fi-desc  { font-size: .82rem; color: var(--muted); line-height: 1.6; font-weight: 300; }

  @media (max-width: 768px) {
    .home-hero { grid-template-columns: 1fr; }
    .hero-visual { display: none; }
  }

  /* ────────────────────────────────────────────
     ABOUT PAGE
  ──────────────────────────────────────────── */
  .about-page {
    max-width: 1200px; margin: 0 auto;
    padding: 4rem clamp(1rem, 4vw, 2.5rem);
  }
  .about-header { margin-bottom: 3rem; }
  .about-header h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 4vw, 3rem); margin-bottom: .5rem;
  }
  .about-header h1 em { color: var(--accent); font-style: normal; }
  .about-header p { color: var(--muted); font-weight: 300; font-size: .95rem; max-width: 500px; line-height: 1.7; }

  .about-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1rem; margin-bottom: 3rem;
  }
  .about-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 2px; padding: 1.75rem;
  }
  .about-card .ac-num {
    font-family: 'Playfair Display', serif;
    font-size: 2.5rem; color: var(--border); line-height: 1;
    margin-bottom: .5rem;
  }
  .about-card h3 { font-size: 1rem; font-weight: 500; margin-bottom: .4rem; }
  .about-card p  { font-size: .85rem; color: var(--muted); line-height: 1.7; font-weight: 300; }

  .about-strip {
    background: var(--ink); color: var(--paper);
    border-radius: 2px; padding: 2.5rem;
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 1.5rem;
  }
  .about-strip h2 {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
  }
  .about-strip h2 em { color: var(--accent); font-style: normal; }
  .about-strip p { font-size: .88rem; color: #a09a90; margin-top: .25rem; font-weight: 300; }
  .strip-btn {
    padding: .65rem 1.5rem; background: var(--accent); color: white;
    border: none; border-radius: 2px; font-family: 'DM Sans', sans-serif;
    font-size: .88rem; font-weight: 500; cursor: pointer; white-space: nowrap;
    transition: opacity .2s;
  }
  .strip-btn:hover { opacity: .85; }

  /* ────────────────────────────────────────────
     CONTACT PAGE
  ──────────────────────────────────────────── */
  .contact-page {
    max-width: 1200px; margin: 0 auto;
    padding: 4rem clamp(1rem, 4vw, 2.5rem);
    display: grid; grid-template-columns: 1fr 1.4fr; gap: 3rem; align-items: start;
  }
  .contact-left h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 4vw, 3rem); margin-bottom: .5rem;
  }
  .contact-left h1 em { color: var(--accent); font-style: normal; }
  .contact-left p { color: var(--muted); font-weight: 300; font-size: .92rem; line-height: 1.7; margin-bottom: 2rem; }

  .contact-channels { display: flex; flex-direction: column; gap: .75rem; }
  .contact-ch {
    display: flex; align-items: center; gap: .85rem;
    padding: .9rem 1rem; background: var(--card);
    border: 1px solid var(--border); border-radius: 2px;
    transition: border-color .2s;
  }
  .contact-ch:hover { border-color: var(--ink); }
  .ch-icon { font-size: 1.2rem; flex-shrink: 0; }
  .ch-label { font-size: .72rem; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
  .ch-val   { font-size: .88rem; font-weight: 500; }

  .contact-form {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 2px; padding: 2rem;
  }
  .contact-form h2 {
    font-family: 'Playfair Display', serif;
    font-size: 1.2rem; margin-bottom: 1.25rem;
  }
  .cf-field { margin-bottom: .9rem; }
  .cf-field label {
    display: block; font-size: .72rem; font-weight: 500;
    letter-spacing: .07em; text-transform: uppercase;
    color: var(--muted); margin-bottom: .35rem;
  }
  .cf-field input, .cf-field textarea, .cf-field select {
    width: 100%; padding: .6rem .85rem;
    border: 1px solid var(--border); border-radius: 2px;
    background: var(--paper); font-family: 'DM Sans', sans-serif;
    font-size: .9rem; color: var(--ink); outline: none;
    transition: border-color .2s;
  }
  .cf-field textarea { height: 100px; resize: vertical; }
  .cf-field input:focus, .cf-field textarea:focus, .cf-field select:focus {
    border-color: var(--ink);
  }
  .cf-row { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; }
  .cf-submit {
    width: 100%; margin-top: .5rem;
    padding: .72rem; background: var(--ink); color: var(--paper);
    border: none; border-radius: 2px; font-family: 'DM Sans', sans-serif;
    font-size: .92rem; font-weight: 500; cursor: pointer;
    transition: background .2s;
  }
  .cf-submit:hover { background: #2a2a2a; }
  .cf-sent {
    text-align: center; padding: 1.5rem 0;
    animation: pageIn .3s ease both;
  }
  .cf-sent .sent-icon {
    font-size: 2rem; margin-bottom: .5rem;
  }
  .cf-sent p { color: var(--muted); font-size: .88rem; }

  @media (max-width: 768px) {
    .contact-page { grid-template-columns: 1fr; }
  }

  /* ────────────────────────────────────────────
     IDENTITY GATE (modal overlay)
  ──────────────────────────────────────────── */
  .modal-overlay {
    position: fixed; inset: 0; z-index: 500;
    background: rgba(14,14,14,.55);
    backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center;
    padding: 1rem;
    animation: fadeOverlay .25s ease both;
  }
  @keyframes fadeOverlay { from{opacity:0} to{opacity:1} }

  .modal-gate {
    width: 100%; max-width: 900px;
    display: grid; grid-template-columns: 1fr 1fr;
    border-radius: 4px; overflow: hidden;
    box-shadow: 0 24px 80px rgba(0,0,0,.25);
    animation: scaleIn .3s ease both;
  }
  @keyframes scaleIn { from{opacity:0;transform:scale(.96)} to{opacity:1;transform:scale(1)} }

  .gate-left {
    background: var(--ink); color: var(--paper);
    display: flex; flex-direction: column;
    justify-content: space-between; padding: 3rem;
    position: relative; overflow: hidden;
  }
  .gate-left::before {
    content: ''; position: absolute;
    width: 350px; height: 350px; border-radius: 50%;
    background: radial-gradient(circle, rgba(200,80,42,.35) 0%, transparent 70%);
    top: -60px; right: -80px;
  }
  .gate-left::after {
    content: ''; position: absolute;
    width: 250px; height: 250px; border-radius: 50%;
    background: radial-gradient(circle, rgba(200,80,42,.2) 0%, transparent 70%);
    bottom: 40px; left: -60px;
  }
  .gl-brand { font-family: 'Playfair Display', serif; font-size: 1.4rem; z-index: 1; }
  .gl-brand span { color: var(--accent); }
  .gl-headline {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.6rem, 2.5vw, 2.2rem); line-height: 1.15; z-index: 1;
  }
  .gl-headline em { color: var(--accent); font-style: normal; }
  .gl-sub  { margin-top: .6rem; font-weight: 300; color: #a09a90; font-size: .88rem; }
  .gl-foot { font-size: .75rem; color: #5c5650; z-index: 1; }

  .gate-right {
    background: var(--paper);
    display: flex; align-items: center; justify-content: center; padding: 2rem;
  }
  .card-shell {
    width: 100%; background: var(--card);
    border: 1px solid var(--border); border-radius: 2px;
    padding: 2.25rem 2rem;
    box-shadow: 0 4px 40px rgba(0,0,0,.06);
    animation: slideUp .4s ease both;
  }
  @keyframes slideUp {
    from { opacity:0; transform:translateY(14px); }
    to   { opacity:1; transform:translateY(0); }
  }

  .step-pill {
    display: inline-flex; align-items: center; gap: .4rem;
    font-size: .7rem; font-weight: 500; letter-spacing: .1em;
    text-transform: uppercase; color: var(--accent);
    background: #fdf0eb; border: 1px solid #f0c9bb;
    border-radius: 50px; padding: .22rem .7rem; margin-bottom: 1rem;
  }
  .step-dot {
    width: 6px; height: 6px; border-radius: 50%; background: var(--accent);
    animation: pulse 1.6s ease-in-out infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }

  .card-title { font-family: 'Playfair Display', serif; font-size: 1.5rem; margin-bottom: .3rem; }
  .card-sub   { color: var(--muted); font-size: .85rem; margin-bottom: 1.5rem; font-weight: 300; }

  .field-row  { display: grid; grid-template-columns: 1fr 1fr; gap: .65rem; }
  .field-group { margin-bottom: .85rem; }
  .field-group label {
    display: block; font-size: .72rem; font-weight: 500;
    letter-spacing: .07em; text-transform: uppercase;
    color: var(--muted); margin-bottom: .35rem;
  }
  .field-group input {
    width: 100%; padding: .58rem .8rem;
    border: 1px solid var(--border); border-radius: 2px;
    background: var(--paper); font-family: 'DM Sans', sans-serif;
    font-size: .88rem; color: var(--ink); outline: none;
    transition: border-color .2s, box-shadow .2s;
  }
  .field-group input:focus {
    border-color: var(--ink); box-shadow: 0 0 0 3px rgba(14,14,14,.07);
  }
  .field-group input.is-invalid { border-color: var(--accent); }
  .err-msg { font-size: .72rem; color: var(--accent); margin-top: .25rem; }

  .strength-bar { display: flex; gap: 3px; margin-top: .35rem; }
  .strength-seg { height: 3px; flex: 1; border-radius: 2px; background: var(--border); transition: background .3s; }
  .strength-seg.weak   { background: #e05d44; }
  .strength-seg.fair   { background: #e09a44; }
  .strength-seg.good   { background: #6ab04c; }
  .strength-seg.strong { background: #27ae60; }
  .strength-label { font-size: .7rem; color: var(--muted); margin-top: .15rem; }

  .terms-row { display: flex; align-items: flex-start; gap: .55rem; margin: 1rem 0; font-size: .83rem; }
  .custom-cb { position: relative; flex-shrink: 0; margin-top: 2px; }
  .custom-cb input { opacity: 0; position: absolute; width: 0; height: 0; }
  .cb-box {
    display: block; width: 17px; height: 17px;
    border: 2px solid var(--border); border-radius: 2px;
    background: var(--paper); cursor: pointer; position: relative;
    transition: border-color .2s, background .2s;
  }
  .custom-cb input:checked ~ .cb-box { background: var(--ink); border-color: var(--ink); }
  .custom-cb input:checked ~ .cb-box::after {
    content: ''; position: absolute; left: 3px; top: 0px;
    width: 6px; height: 10px;
    border: 2px solid white; border-top: none; border-left: none;
    transform: rotate(45deg);
  }
  .terms-text { color: var(--muted); line-height: 1.5; }
  .terms-text a { color: var(--ink); font-weight: 500; text-decoration: underline; cursor: pointer; }

  .btn-primary {
    width: 100%; padding: .7rem; background: var(--ink); color: var(--paper);
    border: none; border-radius: 2px; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: .9rem; font-weight: 500;
    letter-spacing: .04em; transition: background .2s, transform .1s; margin-top: .4rem;
  }
  .btn-primary:hover  { background: #2a2a2a; }
  .btn-primary:active { transform: scale(.99); }
  .btn-ghost {
    width: 100%; padding: .7rem; background: transparent; color: var(--ink);
    border: 1px solid var(--border); border-radius: 2px; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: .9rem;
    transition: border-color .2s; margin-top: .4rem;
  }
  .btn-ghost:hover { border-color: var(--ink); }
  .form-divider { border: none; border-top: 1px solid var(--border); margin: 1.25rem 0; }

  .success-card { text-align: center; animation: slideUp .4s ease both; }
  .success-icon {
    width: 52px; height: 52px; border-radius: 50%;
    background: #eaf7ee; border: 2px solid #6ab04c;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1rem; font-size: 1.4rem;
  }
  .success-title { font-family: 'Playfair Display', serif; font-size: 1.4rem; margin-bottom: .4rem; }
  .success-sub   { color: var(--muted); font-size: .85rem; margin-bottom: 1.5rem; }

  .close-modal {
    position: absolute; top: 1rem; right: 1rem;
    width: 32px; height: 32px; border-radius: 50%;
    background: var(--paper); border: 1px solid var(--border);
    cursor: pointer; font-size: 1rem; display: flex;
    align-items: center; justify-content: center;
    transition: background .2s;
  }
  .close-modal:hover { background: var(--border); }

  @media (max-width: 640px) {
    .modal-gate { grid-template-columns: 1fr; }
    .gate-left  { display: none; }
  }

  /* ────────────────────────────────────────────
     ORDERS TABLE PAGE
  ──────────────────────────────────────────── */
  .orders-page {
    padding: 2.5rem clamp(1rem, 4vw, 2.5rem);
    max-width: 1200px; margin: 0 auto;
  }
  .page-header {
    display: flex; align-items: flex-end; justify-content: space-between;
    flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;
  }
  .page-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.6rem, 3vw, 2.2rem); line-height: 1.1;
  }
  .page-title span { color: var(--accent); }
  .page-sub { color: var(--muted); font-size: .85rem; margin-top: .25rem; font-weight: 300; }

  .stat-row { display: flex; gap: .75rem; flex-wrap: wrap; margin-bottom: 1.75rem; }
  .stat-pill {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 2px; padding: .7rem 1.1rem;
    display: flex; flex-direction: column; gap: .15rem; min-width: 130px;
  }
  .stat-pill .s-val { font-family: 'Playfair Display', serif; font-size: 1.4rem; line-height: 1; }
  .stat-pill .s-lbl { font-size: .72rem; color: var(--muted); text-transform: uppercase; letter-spacing: .07em; }
  .stat-pill.accent .s-val { color: var(--accent); }

  .toolbar { display: flex; align-items: center; gap: .75rem; flex-wrap: wrap; margin-bottom: 1rem; }
  .search-wrap { position: relative; flex: 1; min-width: 180px; max-width: 320px; }
  .search-wrap input {
    width: 100%; padding: .55rem .85rem .55rem 2.25rem;
    border: 1px solid var(--border); border-radius: 2px;
    background: var(--card); font-family: 'DM Sans', sans-serif;
    font-size: .88rem; color: var(--ink); outline: none; transition: border-color .2s;
  }
  .search-wrap input:focus { border-color: var(--ink); }
  .search-icon {
    position: absolute; left: .7rem; top: 50%; transform: translateY(-50%);
    color: var(--muted); font-size: .9rem; pointer-events: none;
  }
  .filter-btn {
    padding: .55rem 1rem; border: 1px solid var(--border); border-radius: 2px;
    background: var(--card); font-family: 'DM Sans', sans-serif;
    font-size: .83rem; cursor: pointer; color: var(--ink);
    transition: border-color .2s, background .2s; white-space: nowrap;
  }
  .filter-btn:hover, .filter-btn.active { border-color: var(--ink); background: var(--ink); color: var(--paper); }

  .table-card { background: var(--card); border: 1px solid var(--border); border-radius: 2px; overflow: hidden; }
  .table-responsive { overflow-x: auto; -webkit-overflow-scrolling: touch; }

  table { width: 100%; border-collapse: collapse; font-size: .88rem; }
  thead tr { border-bottom: 2px solid var(--border); }
  thead th {
    padding: .85rem 1rem; text-align: left;
    font-size: .72rem; font-weight: 500; letter-spacing: .09em;
    text-transform: uppercase; color: var(--muted); white-space: nowrap;
    cursor: pointer; user-select: none; transition: color .15s;
  }
  thead th:hover { color: var(--ink); }
  thead th .sort-icon { margin-left: .3rem; opacity: .4; font-size: .65rem; }
  thead th.sorted .sort-icon { opacity: 1; color: var(--accent); }
  tbody tr { border-bottom: 1px solid var(--border); transition: background .15s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: var(--paper); }
  td { padding: .9rem 1rem; vertical-align: middle; white-space: nowrap; }

  .order-id { font-weight: 500; letter-spacing: .03em; }
  .order-id small { display: block; font-size: .72rem; color: var(--muted); font-weight: 300; }

  .customer-cell { display: flex; align-items: center; gap: .65rem; }
  .avatar {
    width: 32px; height: 32px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: .72rem; font-weight: 500; flex-shrink: 0;
    color: var(--paper); letter-spacing: .03em;
  }
  .avatar.c1{background:#2c4a3e} .avatar.c2{background:#3b3060}
  .avatar.c3{background:#5c3028} .avatar.c4{background:#1a3a5c}
  .avatar.c5{background:#4a3800} .avatar.c6{background:#2c1a4a}
  .avatar.c7{background:#1a4a3a} .avatar.c8{background:#5c2828}
  .cust-name  { font-weight: 400; }
  .cust-email { font-size: .75rem; color: var(--muted); }

  .amount { font-family: 'Playfair Display', serif; font-size: 1rem; }
  .amount.negative { color: var(--accent); }

  .badge {
    display: inline-flex; align-items: center; gap: .35rem;
    padding: .22rem .65rem; border-radius: 50px;
    font-size: .72rem; font-weight: 500; letter-spacing: .05em;
    text-transform: uppercase; white-space: nowrap;
  }
  .badge-dot { width: 5px; height: 5px; border-radius: 50%; }
  .badge.delivered  { background: #eaf7ee; color: #27863a; }
  .badge.delivered  .badge-dot { background: #27863a; }
  .badge.processing { background: #fff8e1; color: #b07d00; }
  .badge.processing .badge-dot { background: #e0a800; }
  .badge.shipped    { background: #e8f0fe; color: #1a56c4; }
  .badge.shipped    .badge-dot { background: #1a56c4; }
  .badge.cancelled  { background: #fdecea; color: #c0392b; }
  .badge.cancelled  .badge-dot { background: #c0392b; }
  .badge.refunded   { background: #f5f0ff; color: #6b3fa0; }
  .badge.refunded   .badge-dot { background: #6b3fa0; }

  .pay-method { display: inline-flex; align-items: center; gap: .4rem; font-size: .82rem; color: var(--muted); }
  .pay-icon   { font-size: 1rem; }

  .action-btn {
    background: none; border: 1px solid var(--border); border-radius: 2px;
    padding: .3rem .65rem; font-size: .75rem; cursor: pointer; color: var(--ink);
    font-family: 'DM Sans', sans-serif; transition: border-color .15s, background .15s;
  }
  .action-btn:hover { border-color: var(--ink); background: var(--ink); color: var(--paper); }

  .table-footer {
    padding: .85rem 1rem; border-top: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: .75rem;
  }
  .page-info { font-size: .8rem; color: var(--muted); }
  .page-btns { display: flex; gap: .4rem; }
  .page-btn {
    width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;
    border: 1px solid var(--border); border-radius: 2px;
    background: var(--card); cursor: pointer; font-size: .82rem;
    transition: border-color .15s, background .15s;
  }
  .page-btn:hover   { border-color: var(--ink); }
  .page-btn.current { background: var(--ink); color: var(--paper); border-color: var(--ink); }
  .page-btn:disabled { opacity: .35; cursor: not-allowed; }

  .empty-state { text-align: center; padding: 3rem 1rem; color: var(--muted); font-size: .9rem; }
  .empty-state .e-icon { font-size: 2rem; margin-bottom: .5rem; opacity: .4; }

  /* ────────────────────────────────────────────
     FOOTER
  ──────────────────────────────────────────── */
  .site-footer {
    border-top: 1px solid var(--border);
    background: var(--card);
    margin-top: 4rem;
  }
  .footer-inner {
    max-width: 1200px; margin: 0 auto;
    padding: 2.5rem clamp(1rem, 4vw, 2.5rem);
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 1rem;
  }
  .footer-brand { font-family: 'Playfair Display', serif; font-size: 1.1rem; }
  .footer-brand span { color: var(--accent); }
  .footer-links { display: flex; gap: 1.5rem; list-style: none; }
  .footer-links a {
    font-size: .82rem; color: var(--muted); text-decoration: none; cursor: pointer;
    transition: color .2s;
  }
  .footer-links a:hover { color: var(--ink); }
  .footer-copy { font-size: .78rem; color: var(--muted); }
`;

// ════════════════════════════════════════════════
//  DATA
// ════════════════════════════════════════════════
const ORDERS = [
  { id:"ORD-8841", date:"Mar 04, 2026", customer:"Ada Lovelace",   email:"ada@example.com",     amount:249.00,  status:"delivered",  method:"Visa",       methodIcon:"💳", avatarCls:"c1" },
  { id:"ORD-8840", date:"Mar 04, 2026", customer:"James Holloway", email:"j.holloway@mail.com",  amount:89.50,   status:"processing", method:"PayPal",     methodIcon:"🅿️", avatarCls:"c2" },
  { id:"ORD-8839", date:"Mar 03, 2026", customer:"Nadia Osei",     email:"nadia@webco.io",       amount:520.00,  status:"shipped",    method:"Mastercard", methodIcon:"💳", avatarCls:"c3" },
  { id:"ORD-8838", date:"Mar 03, 2026", customer:"Luca Ferretti",  email:"luca.f@italy.net",     amount:34.99,   status:"cancelled",  method:"Apple Pay",  methodIcon:"🍎", avatarCls:"c4" },
  { id:"ORD-8837", date:"Mar 02, 2026", customer:"Priya Nair",     email:"p.nair@inbox.com",     amount:178.25,  status:"delivered",  method:"Visa",       methodIcon:"💳", avatarCls:"c5" },
  { id:"ORD-8836", date:"Mar 02, 2026", customer:"Tom Eriksson",   email:"tom@nordic.se",        amount:-45.00,  status:"refunded",   method:"Mastercard", methodIcon:"💳", avatarCls:"c6" },
  { id:"ORD-8835", date:"Mar 01, 2026", customer:"Yuki Tanaka",    email:"yuki@jp-store.com",    amount:310.00,  status:"delivered",  method:"Google Pay", methodIcon:"🔵", avatarCls:"c7" },
  { id:"ORD-8834", date:"Mar 01, 2026", customer:"Sara Mbeki",     email:"sara.m@africa.co",     amount:67.80,   status:"processing", method:"PayPal",     methodIcon:"🅿️", avatarCls:"c8" },
  { id:"ORD-8833", date:"Feb 28, 2026", customer:"Ada Lovelace",   email:"ada@example.com",      amount:129.95,  status:"shipped",    method:"Visa",       methodIcon:"💳", avatarCls:"c1" },
  { id:"ORD-8832", date:"Feb 28, 2026", customer:"James Holloway", email:"j.holloway@mail.com",  amount:55.00,   status:"delivered",  method:"Apple Pay",  methodIcon:"🍎", avatarCls:"c2" },
  { id:"ORD-8831", date:"Feb 27, 2026", customer:"Nadia Osei",     email:"nadia@webco.io",       amount:990.00,  status:"delivered",  method:"Mastercard", methodIcon:"💳", avatarCls:"c3" },
  { id:"ORD-8830", date:"Feb 27, 2026", customer:"Luca Ferretti",  email:"luca.f@italy.net",     amount:210.40,  status:"shipped",    method:"Visa",       methodIcon:"💳", avatarCls:"c4" },
];

const PAGE_SIZE = 8;
const FILTERS   = ["All","Delivered","Processing","Shipped","Cancelled","Refunded"];

function initials(name) { return name.split(" ").map(n=>n[0]).join("").toUpperCase(); }
function getStrength(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return { score: s, label: ["","Weak","Fair","Good","Strong"][s]||"", cls: ["","weak","fair","good","strong"][s]||"" };
}

// ════════════════════════════════════════════════
//  NAV
// ════════════════════════════════════════════════
function SiteNav({ page, setPage, onSignIn }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (p) => { setPage(p); setMenuOpen(false); };

  return (
    <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <span className="nav-brand" onClick={() => go("home")}>pro<span>.</span>file</span>
        <ul className="nav-links">
          {["home","about","contact"].map(p => (
            <li key={p}>
              <a className={page===p ? "active" : ""} onClick={() => go(p)}>
                {p.charAt(0).toUpperCase()+p.slice(1)}
              </a>
            </li>
          ))}
          <li><a className="nav-cta" onClick={onSignIn}>Register</a></li>
        </ul>
        <button
          className={`nav-toggler d-md-none${menuOpen?" open":""}`}
          onClick={() => setMenuOpen(o=>!o)}
          aria-label="Toggle navigation"
        >
          <span className="bar"/><span className="bar"/><span className="bar"/>
        </button>
      </div>
      <div className={`nav-drawer${menuOpen?" open":""}`}>
        <ul>
          {["home","about","contact"].map(p => (
            <li key={p}>
              <a className={page===p?"active":""} onClick={() => go(p)}>
                {p.charAt(0).toUpperCase()+p.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <a className="drawer-cta" onClick={onSignIn}>Register</a>
      </div>
    </nav>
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
            <button className="hero-btn-primary" onClick={onRegister}>Get Started</button>
            <button className="hero-btn-ghost"   onClick={onOrders}>View Orders →</button>
          </div>
        </div>
        <div className="hero-visual">
          {[
            { val:"2,841", lbl:"Orders This Month", trend:"↑ 12% vs last month" },
            { val:"$94.2k", lbl:"Revenue", trend:"↑ 8% vs last month", accent:true },
            { val:"98.4%", lbl:"Fulfilment Rate", trend:"↑ 0.3% vs last month" },
            { val:"4", lbl:"Pending Review", trend:"2 flagged for action" },
          ].map(c => (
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
            { icon:"🔐", title:"Identity Verification",  desc:"Two-step registration with live password strength scoring and T&C acceptance." },
            { icon:"📦", title:"Order Management",       desc:"Sortable, filterable, paginated order table with status badges and refund tracking." },
            { icon:"📊", title:"Live Analytics",         desc:"Revenue, fulfilment, and refund stats always visible at the top of your dashboard." },
            { icon:"📱", title:"Fully Responsive",       desc:"Collapses gracefully on mobile — from desktop dashboards to pocket-sized views." },
          ].map(f => (
            <div className="feature-item" key={f.title}>
              <div className="fi-icon">{f.icon}</div>
              <div className="fi-title">{f.title}</div>
              <div className="fi-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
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
        <p>pro.file was designed from scratch to make running an e-commerce operation simple, elegant, and fast — without the bloat of legacy platforms.</p>
      </div>
      <div className="about-grid">
        {[
          { num:"01", title:"Our Mission",  body:"Remove friction from every step of the order management workflow — from registration to fulfilment." },
          { num:"02", title:"The Stack",    body:"Built on Vite, React, and Bootstrap. Fast by default, customisable by design, and entirely open." },
          { num:"03", title:"The Team",     body:"A small group of designers and engineers obsessed with clean interfaces and well-crafted interactions." },
          { num:"04", title:"Privacy First",body:"We collect only what we need, encrypt everything, and never sell your data to third parties. Ever." },
          { num:"05", title:"Open Source",  body:"The core platform is open source. Inspect it, fork it, contribute back — we believe in transparency." },
          { num:"06", title:"Support",      body:"Human support via email, seven days a week. No chatbots. No ticket queues. Just answers." },
        ].map(c => (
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
          <p>Create your account in under two minutes — no credit card required.</p>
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
  const set = k => e => setForm(f => ({...f,[k]:e.target.value}));

  return (
    <div className="contact-page page-enter">
      <div className="contact-left">
        <h1>Get in <em>touch.</em></h1>
        <p>Have a question, a bug report, or a partnership inquiry? We're one message away and reply within one business day.</p>
        <div className="contact-channels">
          {[
            { icon:"📧", label:"Support",  val:"support@profile.io" },
            { icon:"💼", label:"Sales",    val:"sales@profile.io" },
            { icon:"📰", label:"Press",    val:"press@profile.io" },
            { icon:"📍", label:"Location", val:"San Francisco, CA" },
          ].map(c => (
            <div className="contact-ch" key={c.label}>
              <span className="ch-icon">{c.icon}</span>
              <div>
                <div className="ch-label">{c.label}</div>
                <div className="ch-val">{c.val}</div>
              </div>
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
              <div className="cf-field">
                <label>Name</label>
                <input type="text" placeholder="Ada Lovelace" value={form.name} onChange={set("name")} />
              </div>
              <div className="cf-field">
                <label>Email</label>
                <input type="email" placeholder="ada@example.com" value={form.email} onChange={set("email")} />
              </div>
            </div>
            <div className="cf-field">
              <label>Subject</label>
              <select value={form.subject} onChange={set("subject")}>
                <option value="">Select a topic…</option>
                <option>General Enquiry</option>
                <option>Technical Support</option>
                <option>Sales / Pricing</option>
                <option>Partnership</option>
                <option>Press</option>
              </select>
            </div>
            <div className="cf-field">
              <label>Message</label>
              <textarea placeholder="How can we help?" value={form.message} onChange={set("message")} />
            </div>
            <button className="cf-submit" onClick={() => form.email && setSent(true)}>
              Send Message →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════
//  ORDERS TABLE
// ════════════════════════════════════════════════
function OrdersPage() {
  const [search,  setSearch]  = useState("");
  const [filter,  setFilter]  = useState("All");
  const [page,    setPage]    = useState(1);
  const [sortKey, setSortKey] = useState("id");
  const [sortDir, setSortDir] = useState("desc");

  const handleSort = key => {
    if (sortKey === key) setSortDir(d => d==="asc"?"desc":"asc");
    else { setSortKey(key); setSortDir("asc"); }
    setPage(1);
  };

  const filtered = ORDERS.filter(o => {
    const mf = filter==="All" || o.status===filter.toLowerCase();
    const q  = search.toLowerCase();
    return mf && (!q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.email.toLowerCase().includes(q));
  });

  const sorted = [...filtered].sort((a,b) => {
    let av=a[sortKey], bv=b[sortKey];
    if (typeof av==="string") { av=av.toLowerCase(); bv=bv.toLowerCase(); }
    return av<bv ? (sortDir==="asc"?-1:1) : av>bv ? (sortDir==="asc"?1:-1) : 0;
  });

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const rows       = sorted.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const totalRevenue = ORDERS.filter(o=>o.status!=="cancelled"&&o.amount>0).reduce((s,o)=>s+o.amount,0);
  const refundTotal  = Math.abs(ORDERS.filter(o=>o.amount<0).reduce((s,o)=>s+o.amount,0));
  const pendingCount = ORDERS.filter(o=>["processing","shipped"].includes(o.status)).length;

  const sortIcon = key => sortKey!==key
    ? <span className="sort-icon">⇅</span>
    : <span className="sort-icon">{sortDir==="asc"?"↑":"↓"}</span>;

  return (
    <div className="orders-page page-enter">
      <div className="page-header">
        <div>
          <h1 className="page-title">Orders <span>&</span> Transactions</h1>
          <p className="page-sub">All customer purchases, payments, and refunds in one place.</p>
        </div>
      </div>

      <div className="stat-row">
        <div className="stat-pill"><span className="s-val">{ORDERS.length}</span><span className="s-lbl">Total Orders</span></div>
        <div className="stat-pill accent"><span className="s-val">${totalRevenue.toLocaleString("en-US",{minimumFractionDigits:2})}</span><span className="s-lbl">Revenue</span></div>
        <div className="stat-pill"><span className="s-val">{pendingCount}</span><span className="s-lbl">In Progress</span></div>
        <div className="stat-pill"><span className="s-val">${refundTotal.toFixed(2)}</span><span className="s-lbl">Refunded</span></div>
      </div>

      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search order, customer…" value={search}
            onChange={e=>{setSearch(e.target.value);setPage(1);}} />
        </div>
        {FILTERS.map(f=>(
          <button key={f} className={`filter-btn${filter===f?" active":""}`}
            onClick={()=>{setFilter(f);setPage(1);}}>{f}</button>
        ))}
      </div>

      <div className="table-card">
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                {[["id","Order"],["customer","Customer"],["date","Date"],["amount","Amount"],["status","Status"]].map(([k,l])=>(
                  <th key={k} className={sortKey===k?"sorted":""} onClick={()=>handleSort(k)}>{l} {sortIcon(k)}</th>
                ))}
                <th>Payment</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length===0 ? (
                <tr><td colSpan={7}><div className="empty-state"><div className="e-icon">📭</div>No orders match your search.</div></td></tr>
              ) : rows.map(o=>(
                <tr key={o.id}>
                  <td><div className="order-id">{o.id}<small>{o.date}</small></div></td>
                  <td>
                    <div className="customer-cell">
                      <div className={`avatar ${o.avatarCls}`}>{initials(o.customer)}</div>
                      <div><div className="cust-name">{o.customer}</div><div className="cust-email">{o.email}</div></div>
                    </div>
                  </td>
                  <td>{o.date}</td>
                  <td><span className={`amount${o.amount<0?" negative":""}`}>{o.amount<0?"−":""}${Math.abs(o.amount).toFixed(2)}</span></td>
                  <td><span className={`badge ${o.status}`}><span className="badge-dot"/>{o.status.charAt(0).toUpperCase()+o.status.slice(1)}</span></td>
                  <td><span className="pay-method"><span className="pay-icon">{o.methodIcon}</span>{o.method}</span></td>
                  <td><button className="action-btn">View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages>1&&(
          <div className="table-footer">
            <span className="page-info">Showing {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE,sorted.length)} of {sorted.length} orders</span>
            <div className="page-btns">
              <button className="page-btn" onClick={()=>setPage(p=>p-1)} disabled={page===1}>‹</button>
              {Array.from({length:totalPages},(_,i)=>(
                <button key={i+1} className={`page-btn${page===i+1?" current":""}`} onClick={()=>setPage(i+1)}>{i+1}</button>
              ))}
              <button className="page-btn" onClick={()=>setPage(p=>p+1)} disabled={page===totalPages}>›</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════
//  IDENTITY GATE MODAL
// ════════════════════════════════════════════════
function IdentityModal({ onClose, onDone }) {
  const [step, setStep]         = useState(1);
  const [identity, setIdentity] = useState(null);

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-gate" style={{position:"relative"}}>
        <button className="close-modal" onClick={onClose} style={{position:"absolute",top:"1rem",right:"1rem",zIndex:10}}>✕</button>

        {/* Left panel */}
        <div className="gate-left">
          <div className="gl-brand">pro<span>.</span>file</div>
          <div>
            <h2 className="gl-headline">Your identity,<br/><em>your access.</em></h2>
            <p className="gl-sub">Confirm who you are before claiming your space.</p>
          </div>
          <p className="gl-foot">© 2026 Profile Inc.</p>
        </div>

        {/* Right panel */}
        <div className="gate-right">
          <div className="card-shell">
            {step===1 && <IdentityStep onVerified={d=>{setIdentity(d);setStep(2);}} />}
            {step===2 && <RegistrationStep identity={identity} onBack={()=>setStep(1)} onComplete={()=>setStep("done")} />}
            {step==="done" && <SuccessScreen identity={identity} onClose={onDone} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function IdentityStep({ onVerified }) {
  const [form, setForm]   = useState({ firstName:"", lastName:"", email:"", password:"" });
  const [errors, setErrors] = useState({});
  const strength = getStrength(form.password);
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));

  const submit = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName="Required";
    if (!form.lastName.trim())  errs.lastName="Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email="Enter a valid email";
    if (form.password.length<8) errs.password="Min 8 characters";
    setErrors(errs);
    if (!Object.keys(errs).length) onVerified(form);
  };

  return (
    <>
      <div className="step-pill"><span className="step-dot"/>Step 1 of 2 — Identity</div>
      <h1 className="card-title">Who are you?</h1>
      <p className="card-sub">Verify your identity before completing registration.</p>
      <div className="field-row">
        <div className="field-group">
          <label>First Name</label>
          <input type="text" placeholder="Ada" value={form.firstName} onChange={set("firstName")} className={errors.firstName?"is-invalid":""} />
          {errors.firstName&&<p className="err-msg">{errors.firstName}</p>}
        </div>
        <div className="field-group">
          <label>Last Name</label>
          <input type="text" placeholder="Lovelace" value={form.lastName} onChange={set("lastName")} className={errors.lastName?"is-invalid":""} />
          {errors.lastName&&<p className="err-msg">{errors.lastName}</p>}
        </div>
      </div>
      <div className="field-group">
        <label>Email</label>
        <input type="email" placeholder="ada@example.com" value={form.email} onChange={set("email")} className={errors.email?"is-invalid":""} />
        {errors.email&&<p className="err-msg">{errors.email}</p>}
      </div>
      <div className="field-group">
        <label>Password</label>
        <input type="password" placeholder="••••••••" value={form.password} onChange={set("password")} className={errors.password?"is-invalid":""} />
        {form.password&&(
          <><div className="strength-bar">{[1,2,3,4].map(i=><div key={i} className={`strength-seg${i<=strength.score?" "+strength.cls:""}`}/>)}</div>
          <p className="strength-label">{strength.label}</p></>
        )}
        {errors.password&&<p className="err-msg">{errors.password}</p>}
      </div>
      <button className="btn-primary" onClick={submit}>Continue →</button>
    </>
  );
}

function RegistrationStep({ identity, onBack, onComplete }) {
  const [username, setUsername] = useState("");
  const [agreed,   setAgreed]   = useState(false);
  const [showTC,   setShowTC]   = useState(false);
  const [errors,   setErrors]   = useState({});

  const submit = () => {
    const errs = {};
    if (!username.trim()) errs.username="Choose a username";
    if (!agreed) errs.agreed="You must accept the Terms & Conditions";
    setErrors(errs);
    if (!Object.keys(errs).length) onComplete();
  };

  return (
    <>
      <div className="step-pill"><span className="step-dot"/>Step 2 of 2 — Register</div>
      <h1 className="card-title">Complete registration</h1>
      <p className="card-sub"><strong>{identity.firstName} {identity.lastName}</strong> · {identity.email}</p>
      <div className="field-group">
        <label>Username</label>
        <input type="text" placeholder="ada_lovelace" value={username} onChange={e=>setUsername(e.target.value)} className={errors.username?"is-invalid":""} />
        {errors.username&&<p className="err-msg">{errors.username}</p>}
      </div>
      <hr className="form-divider"/>
      <div className="terms-row">
        <label className="custom-cb">
          <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)}/>
          <span className="cb-box"/>
        </label>
        <p className="terms-text">I agree to the <a onClick={()=>setShowTC(t=>!t)}>Terms &amp; Conditions</a> and <a onClick={()=>setShowTC(t=>!t)}>Privacy Policy</a>.</p>
      </div>
      {errors.agreed&&<p className="err-msg" style={{marginBottom:".65rem"}}>{errors.agreed}</p>}
      {showTC&&(
        <div style={{background:"var(--paper)",border:"1px solid var(--border)",borderRadius:"2px",padding:".85rem",fontSize:".78rem",color:"var(--muted)",lineHeight:"1.7",maxHeight:"110px",overflowY:"auto",marginBottom:".75rem"}}>
          <strong style={{color:"var(--ink)",display:"block",marginBottom:".3rem"}}>Terms &amp; Conditions</strong>
          By registering you agree to abide by our community guidelines. Your data is processed per our Privacy Policy and never sold to third parties. You may delete your account at any time.
        </div>
      )}
      <button className="btn-primary" onClick={submit}>Create Account</button>
      <button className="btn-ghost"   onClick={onBack}>← Back</button>
    </>
  );
}

function SuccessScreen({ identity, onClose }) {
  return (
    <div className="success-card">
      <div className="success-icon">✓</div>
      <h2 className="success-title">You're in, {identity.firstName}.</h2>
      <p className="success-sub">Account created! Check {identity.email} for a confirmation link.</p>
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
//  ROOT APP
// ════════════════════════════════════════════════
export default function App() {
  const [page,      setPage]      = useState("home");
  const [showModal, setShowModal] = useState(false);

  const goOrders   = () => setPage("orders");
  const openModal  = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <>
      <style>{CSS}</style>

      <SiteNav page={page} setPage={setPage} onSignIn={openModal} />

      {page==="home"    && <HomePage    onRegister={openModal}  onOrders={goOrders} />}
      {page==="about"   && <AboutPage   onRegister={openModal} />}
      {page==="contact" && <ContactPage />}
      {page==="orders"  && <OrdersPage />}

      <SiteFooter setPage={setPage} />

      {showModal && <IdentityModal onClose={closeModal} onDone={closeModal} />}
    </>
  );
}
