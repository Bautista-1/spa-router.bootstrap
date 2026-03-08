import { useState } from "react";

// ──────────────────────────────────────────────
//  Inline styles / CSS injected once
// ──────────────────────────────────────────────
const globalCSS = `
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

  body {
    background: var(--paper);
    font-family: 'DM Sans', sans-serif;
    color: var(--ink);
    min-height: 100vh;
  }

  .gate-wrapper {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  /* ── LEFT PANEL ── */
  .gate-left {
    background: var(--ink);
    color: var(--paper);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 3rem;
    position: relative;
    overflow: hidden;
  }
  .gate-left::before {
    content: '';
    position: absolute;
    width: 400px; height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(200,80,42,.35) 0%, transparent 70%);
    top: -80px; right: -100px;
  }
  .gate-left::after {
    content: '';
    position: absolute;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(200,80,42,.2) 0%, transparent 70%);
    bottom: 60px; left: -80px;
  }
  .brand { font-family: 'Playfair Display', serif; font-size: 1.6rem; letter-spacing: .04em; z-index: 1; }
  .brand span { color: var(--accent); }
  .left-headline {
    z-index: 1;
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 3.5vw, 3rem);
    line-height: 1.15;
  }
  .left-headline em { color: var(--accent); font-style: normal; }
  .left-sub { margin-top: .75rem; font-weight: 300; color: #a09a90; font-size: .95rem; }
  .left-footer { font-size: .78rem; color: #5c5650; z-index: 1; }

  /* ── RIGHT PANEL ── */
  .gate-right {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    background: var(--paper);
  }
  .card-shell {
    width: 100%;
    max-width: 440px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 2px;
    padding: 2.75rem 2.5rem;
    box-shadow: 0 4px 40px rgba(0,0,0,.06);
    animation: slideUp .45s ease both;
  }
  @keyframes slideUp {
    from { opacity:0; transform: translateY(18px); }
    to   { opacity:1; transform: translateY(0); }
  }

  .step-pill {
    display: inline-flex; align-items: center; gap: .4rem;
    font-size: .72rem; font-weight: 500; letter-spacing: .1em;
    text-transform: uppercase; color: var(--accent);
    background: #fdf0eb; border: 1px solid #f0c9bb;
    border-radius: 50px; padding: .25rem .75rem;
    margin-bottom: 1.25rem;
  }
  .step-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--accent);
    animation: pulse 1.6s ease-in-out infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }

  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.65rem; margin-bottom: .35rem;
  }
  .card-sub { color: var(--muted); font-size: .88rem; margin-bottom: 1.75rem; font-weight: 300; }

  /* ── FIELDS ── */
  .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; }
  .field-group { margin-bottom: 1rem; }
  label {
    display: block; font-size: .78rem; font-weight: 500;
    letter-spacing: .06em; text-transform: uppercase;
    color: var(--muted); margin-bottom: .4rem;
  }
  input[type=text], input[type=email], input[type=password] {
    width: 100%; padding: .65rem .85rem;
    border: 1px solid var(--border); border-radius: 2px;
    background: var(--paper); font-family: 'DM Sans', sans-serif;
    font-size: .92rem; color: var(--ink);
    transition: border-color .2s, box-shadow .2s;
    outline: none;
  }
  input:focus {
    border-color: var(--ink);
    box-shadow: 0 0 0 3px rgba(14,14,14,.07);
  }
  input.is-invalid { border-color: var(--accent); }
  .err-msg { font-size: .75rem; color: var(--accent); margin-top: .3rem; }

  /* ── PASSWORD STRENGTH ── */
  .strength-bar { display: flex; gap: 3px; margin-top: .4rem; }
  .strength-seg {
    height: 3px; flex: 1; border-radius: 2px;
    background: var(--border); transition: background .3s;
  }
  .strength-seg.weak   { background: #e05d44; }
  .strength-seg.fair   { background: #e09a44; }
  .strength-seg.good   { background: #6ab04c; }
  .strength-seg.strong { background: #27ae60; }
  .strength-label { font-size: .72rem; color: var(--muted); margin-top: .2rem; }

  /* ── CHECKBOX ── */
  .terms-row {
    display: flex; align-items: flex-start; gap: .6rem;
    margin: 1.25rem 0; font-size: .85rem;
  }
  .custom-cb { position: relative; flex-shrink: 0; margin-top: 2px; }
  .custom-cb input { opacity: 0; position: absolute; width: 0; height: 0; }
  .cb-box {
    display: block; width: 18px; height: 18px;
    border: 2px solid var(--border); border-radius: 2px;
    background: var(--paper); cursor: pointer;
    transition: border-color .2s, background .2s;
    position: relative;
  }
  .custom-cb input:checked ~ .cb-box {
    background: var(--ink); border-color: var(--ink);
  }
  .custom-cb input:checked ~ .cb-box::after {
    content: '';
    position: absolute; left: 4px; top: 1px;
    width: 6px; height: 10px;
    border: 2px solid white; border-top: none; border-left: none;
    transform: rotate(45deg);
  }
  .terms-text { color: var(--muted); line-height: 1.5; }
  .terms-text a { color: var(--ink); font-weight: 500; text-decoration: underline; cursor: pointer; }

  /* ── BUTTONS ── */
  .btn-primary {
    width: 100%; padding: .78rem;
    background: var(--ink); color: var(--paper);
    border: none; border-radius: 2px; cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: .92rem; font-weight: 500;
    letter-spacing: .04em;
    transition: background .2s, transform .1s;
    margin-top: .5rem;
  }
  .btn-primary:hover  { background: #2a2a2a; }
  .btn-primary:active { transform: scale(.99); }
  .btn-primary:disabled { background: var(--border); color: var(--muted); cursor: not-allowed; }

  .btn-ghost {
    width: 100%; padding: .78rem;
    background: transparent; color: var(--ink);
    border: 1px solid var(--border); border-radius: 2px; cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: .92rem; font-weight: 400;
    transition: border-color .2s;
    margin-top: .5rem;
  }
  .btn-ghost:hover { border-color: var(--ink); }

  .divider { border: none; border-top: 1px solid var(--border); margin: 1.5rem 0; }

  /* ── SUCCESS ── */
  .success-card {
    text-align: center; animation: slideUp .4s ease both;
  }
  .success-icon {
    width: 56px; height: 56px; border-radius: 50%;
    background: #eaf7ee; border: 2px solid #6ab04c;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.25rem;
    font-size: 1.5rem;
  }
  .success-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem; margin-bottom: .5rem;
  }
  .success-sub { color: var(--muted); font-size: .9rem; margin-bottom: 1.75rem; }

  /* ── RESPONSIVE ── */
  @media (max-width: 768px) {
    .gate-wrapper { grid-template-columns: 1fr; }
    .gate-left { display: none; }
    .gate-right { padding: 1.5rem 1rem; }
    .card-shell { padding: 2rem 1.5rem; }
  }
`;

// ──────────────────────────────────────────────
//  Helpers
// ──────────────────────────────────────────────
function getPasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8)  score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const classes = ["", "weak", "fair", "good", "strong"];
  return { score, label: labels[score] || "", cls: classes[score] || "" };
}

// ──────────────────────────────────────────────
//  Step 1 — Identity Verification
// ──────────────────────────────────────────────
function IdentityStep({ onVerified }) {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const strength = getPasswordStrength(form.password);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = "Required";
    if (!form.lastName.trim())  errs.lastName  = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email";
    if (form.password.length < 8) errs.password = "Min 8 characters";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) onVerified(form);
  };

  return (
    <>
      <div className="step-pill"><span className="step-dot" /> Step 1 of 2 — Identity</div>
      <h1 className="card-title">Who are you?</h1>
      <p className="card-sub">Verify your identity before completing registration.</p>

      <div className="field-row">
        <div className="field-group">
          <label>First Name</label>
          <input type="text" placeholder="Name" value={form.firstName}
            onChange={set("firstName")} className={errors.firstName ? "is-invalid" : ""} />
          {errors.firstName && <p className="err-msg">{errors.firstName}</p>}
        </div>
        <div className="field-group">
          <label>Last Name</label>
          <input type="text" placeholder="Last Name" value={form.lastName}
            onChange={set("lastName")} className={errors.lastName ? "is-invalid" : ""} />
          {errors.lastName && <p className="err-msg">{errors.lastName}</p>}
        </div>
      </div>

      <div className="field-group">
        <label>Email Address</label>
        <input type="email" placeholder="ada@example.com" value={form.email}
          onChange={set("email")} className={errors.email ? "is-invalid" : ""} />
        {errors.email && <p className="err-msg">{errors.email}</p>}
      </div>

      <div className="field-group">
        <label>Password</label>
        <input type="password" placeholder="••••••••" value={form.password}
          onChange={set("password")} className={errors.password ? "is-invalid" : ""} />
        {form.password && (
          <>
            <div className="strength-bar">
              {[1,2,3,4].map(i => (
                <div key={i} className={`strength-seg ${i <= strength.score ? strength.cls : ""}`} />
              ))}
            </div>
            <p className="strength-label">{strength.label}</p>
          </>
        )}
        {errors.password && <p className="err-msg">{errors.password}</p>}
      </div>

      <button className="btn-primary" onClick={handleSubmit}>Continue →</button>
    </>
  );
}

// ──────────────────────────────────────────────
//  Step 2 — Registration Form
// ──────────────────────────────────────────────
function RegistrationStep({ identity, onBack, onComplete }) {
  const [username, setUsername] = useState("");
  const [agreed, setAgreed]     = useState(false);
  const [showTC, setShowTC]     = useState(false);
  const [errors, setErrors]     = useState({});

  const validate = () => {
    const errs = {};
    if (!username.trim()) errs.username = "Choose a username";
    if (!agreed) errs.agreed = "You must accept the Terms & Conditions";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) onComplete();
  };

  return (
    <>
      <div className="step-pill"><span className="step-dot" /> Step 2 of 2 — Register</div>
      <h1 className="card-title">Complete registration</h1>
      <p className="card-sub">
        Registering as <strong>{identity.firstName} {identity.lastName}</strong>
        &nbsp;·&nbsp;{identity.email}
      </p>

      <div className="field-group">
        <label>Username</label>
        <input type="text" placeholder="Username" value={username}
          onChange={e => setUsername(e.target.value)}
          className={errors.username ? "is-invalid" : ""} />
        {errors.username && <p className="err-msg">{errors.username}</p>}
      </div>

      <hr className="divider" />

      {/* Terms checkbox */}
      <div className="terms-row">
        <label className="custom-cb">
          <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
          <span className="cb-box" />
        </label>
        <p className="terms-text">
          I have read and agree to the&nbsp;
          <a onClick={() => setShowTC(true)}>Terms &amp; Conditions</a>
          &nbsp;and&nbsp;
          <a onClick={() => setShowTC(true)}>Privacy Policy</a>.
        </p>
      </div>
      {errors.agreed && <p className="err-msg" style={{marginTop:"-.5rem",marginBottom:".75rem"}}>{errors.agreed}</p>}

      {/* T&C inline drawer */}
      {showTC && (
        <div style={{
          background:"var(--paper)", border:"1px solid var(--border)",
          borderRadius:"2px", padding:"1rem", fontSize:".8rem",
          color:"var(--muted)", lineHeight:"1.7", maxHeight:"130px",
          overflowY:"auto", marginBottom:"1rem"
        }}>
          <strong style={{color:"var(--ink)",display:"block",marginBottom:".4rem"}}>Terms &amp; Conditions</strong>
          By registering, you agree to abide by our community guidelines and usage policies.
          Your personal data will be processed in accordance with our Privacy Policy. We will
          never sell your data to third parties. You may withdraw consent at any time by
          deleting your account. Unauthorised use of this service is strictly prohibited.
          All content submitted remains subject to our content moderation standards.
          <br/><br/>
          <strong style={{color:"var(--ink)"}}>Privacy Policy</strong><br/>
          We collect only the data necessary to operate this service. Data is encrypted at
          rest and in transit. You have the right to access, rectify, or erase your data at
          any time by contacting support.
        </div>
      )}

      <button className="btn-primary" onClick={handleSubmit}>Create Account</button>
      <button className="btn-ghost" onClick={onBack}>← Back</button>
    </>
  );
}

// ──────────────────────────────────────────────
//  Success Screen
// ──────────────────────────────────────────────
function SuccessScreen({ identity }) {
  return (
    <div className="success-card">
      <div className="success-icon">✓</div>
      <h2 className="success-title">You're in, {identity.firstName}.</h2>
      <p className="success-sub">Your account has been created successfully.<br/>Check {identity.email} for a confirmation link.</p>
      <button className="btn-primary" style={{maxWidth:"220px",margin:"0 auto"}}>
        Go to Dashboard
      </button>
    </div>
  );
}

// ──────────────────────────────────────────────
//  Root Component
// ──────────────────────────────────────────────
export default function IdentityGate() {
  const [step, setStep]       = useState(1); // 1 | 2 | "done"
  const [identity, setIdentity] = useState(null);

  const handleVerified = (data) => { setIdentity(data); setStep(2); };
  const handleComplete = () => setStep("done");

  return (
    <>
      <style>{globalCSS}</style>
      <div className="gate-wrapper">

        {/* ── LEFT ── */}
        <div className="gate-left">
          <div className="brand">pro<span>.</span>file</div>
          <div>
            <h2 className="left-headline">
              Your identity,<br/><em>your access.</em>
            </h2>
            <p className="left-sub">
              Confirm who you are before<br/>claiming your space.
            </p>
          </div>
          <p className="left-footer">© 2026 Profile Inc. · Privacy · Terms</p>
        </div>

        {/* ── RIGHT ── */}
        <div className="gate-right">
          <div className="card-shell">
            {step === 1 && <IdentityStep onVerified={handleVerified} />}
            {step === 2 && (
              <RegistrationStep
                identity={identity}
                onBack={() => setStep(1)}
                onComplete={handleComplete}
              />
            )}
            {step === "done" && <SuccessScreen identity={identity} />}
          </div>
        </div>

      </div>
    </>
  );
}
