import { useState, useEffect, useRef, useCallback } from "react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const C = {
  bg: "#0A0D14",
  bgCard: "rgba(255,255,255,0.035)",
  bgCardHover: "rgba(255,255,255,0.06)",
  border: "rgba(255,255,255,0.07)",
  borderHover: "rgba(56,189,248,0.35)",
  accent: "#38BDF8",
  accentDim: "rgba(56,189,248,0.12)",
  accentStrong: "#7DD3FC",
  teal: "#2DD4BF",
  green: "#4ADE80",
  amber: "#FBBF24",
  purple: "#A78BFA",
  textPrimary: "#F1F5F9",
  textSecondary: "#94A3B8",
  textMuted: "#7E8CA3",
  featured: "rgba(56,189,248,0.06)",
  featuredBorder: "rgba(56,189,248,0.28)",
};

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif";
const FONT_BODY = "'IBM Plex Sans', sans-serif";
const FONT_MONO = "'IBM Plex Mono', monospace";

// ─── Global CSS ───────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background: ${C.bg};
      color: ${C.textPrimary};
      font-family: ${FONT_BODY};
      overflow-x: hidden;
      line-height: 1.6;
    }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: ${C.bg}; }
    ::-webkit-scrollbar-thumb { background: ${C.accent}; border-radius: 2px; }
    ::selection { background: rgba(56,189,248,0.2); color: ${C.accentStrong}; }
    a { color: inherit; text-decoration: none; }
    button { cursor: pointer; border: none; background: none; font-family: inherit; }

    @keyframes fadeInUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }
    @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
    @keyframes shimmer { from { background-position: -200% center; } to { background-position: 200% center; } }

    .accent-grad {
      background: linear-gradient(135deg, ${C.accent} 0%, ${C.teal} 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .glass {
      background: ${C.bgCard};
      border: 1px solid ${C.border};
      border-radius: 14px;
      transition: border-color .25s ease, background .25s ease, transform .2s ease;
    }
    .glass:hover { border-color: ${C.borderHover}; background: ${C.bgCardHover}; }
    .glass-featured {
      background: ${C.featured};
      border: 1px solid ${C.featuredBorder};
      border-radius: 16px;
      transition: border-color .25s ease, box-shadow .25s ease;
    }
    .glass-featured:hover {
      border-color: rgba(56,189,248,0.55);
      box-shadow: 0 0 48px rgba(56,189,248,0.08);
    }
    .btn-primary {
      background: linear-gradient(135deg, ${C.accent}, ${C.teal});
      color: #0A0D14; font-weight: 700; padding: 11px 24px; border-radius: 8px;
      font-family: ${FONT_BODY}; font-size: 13.5px; transition: opacity .2s, transform .2s;
      display: inline-flex; align-items: center; gap: 6px; letter-spacing: 0.2px;
    }
    .btn-primary:hover { opacity: .88; transform: translateY(-1px); }
    .btn-outline {
      border: 1px solid ${C.border}; color: ${C.textSecondary};
      padding: 11px 24px; border-radius: 8px; font-family: ${FONT_BODY}; font-size: 13.5px;
      transition: border-color .2s, color .2s, transform .2s;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-outline:hover { border-color: ${C.accent}; color: ${C.accent}; transform: translateY(-1px); }
    .btn-ghost {
      border: 1px solid rgba(255,255,255,0.1); color: ${C.textMuted};
      padding: 8px 16px; border-radius: 7px; font-family: ${FONT_BODY}; font-size: 12.5px;
      transition: border-color .2s, color .2s;
      display: inline-flex; align-items: center; gap: 5px;
    }
    .btn-ghost:hover { border-color: rgba(255,255,255,0.25); color: ${C.textPrimary}; }
    .section-label {
      display: inline-flex; align-items: center; gap: 6px;
      color: ${C.accent}; font-size: 11.5px; font-weight: 700;
      letter-spacing: 2px; text-transform: uppercase; font-family: ${FONT_BODY};
      margin-bottom: 14px;
    }
    .section-label::before {
      content: ''; display: inline-block; width: 18px; height: 1.5px;
      background: ${C.accent}; border-radius: 1px;
    }
    .nav-link {
      color: ${C.textSecondary}; font-size: 13px; font-weight: 500;
      transition: color .2s; cursor: pointer; font-family: ${FONT_BODY};
    }
    .nav-link:hover, .nav-link.active { color: ${C.textPrimary}; }
    .tag {
      display: inline-flex; font-size: 11px; font-weight: 600;
      padding: 3px 10px; border-radius: 100px; font-family: ${FONT_BODY};
      letter-spacing: .3px;
    }
    .featured-badge {
      display: inline-flex; align-items: center; gap: 5px;
      background: linear-gradient(135deg, rgba(56,189,248,0.18), rgba(45,212,191,0.14));
      border: 1px solid rgba(56,189,248,0.35);
      color: ${C.accent}; font-size: 11px; font-weight: 700;
      padding: 4px 12px; border-radius: 100px;
      letter-spacing: 1px; text-transform: uppercase; font-family: ${FONT_BODY};
    }
    .tech-chip {
      display: inline-flex; align-items: center;
      font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 6px;
      background: rgba(255,255,255,0.05); color: ${C.textSecondary};
      border: 1px solid rgba(255,255,255,0.09); font-family: ${FONT_MONO};
      transition: background .2s, color .2s, border-color .2s;
    }
    .tech-chip:hover { background: rgba(56,189,248,0.08); color: ${C.accent}; border-color: rgba(56,189,248,0.25); }

    @media (max-width: 900px) {
      .two-col { grid-template-columns: 1fr !important; }
      .three-col { grid-template-columns: 1fr !important; }
      .four-col { grid-template-columns: 1fr 1fr !important; }
      .hide-mobile { display: none !important; }
      .nav-links { display: none !important; }
    }
    @media (max-width: 600px) {
      .four-col { grid-template-columns: 1fr 1fr !important; }
      .hero-buttons { flex-direction: column; align-items: center; }
      .hero-buttons .btn-primary, .hero-buttons .btn-outline { width: 100%; max-width: 260px; justify-content: center; }
    }
  `}</style>
);

// ─── Scroll Progress Bar ───────────────────────────────────────────────────────
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const fn = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setP(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: `${p}%`, height: 2,
      background: `linear-gradient(90deg, ${C.accent}, ${C.teal})`,
      zIndex: 9999, transition: "width .1s linear",
    }} />
  );
}

// ─── Ambient Orbs (subtle, non-distracting) ───────────────────────────────────
function AmbientOrbs() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "8%", left: "3%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle,rgba(56,189,248,0.045) 0%,transparent 70%)" }} />
      <div style={{ position: "absolute", top: "55%", right: "4%", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle,rgba(45,212,191,0.035) 0%,transparent 70%)" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "35%", width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle,rgba(167,139,250,0.025) 0%,transparent 70%)" }} />
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
const NAV = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["SQL", "dashboard"],
  ["Education", "education"],
  ["Contact", "contact"],
];

function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = useCallback(id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), []);
  return (
    <nav style={{
      position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)",
      zIndex: 1000,
      background: scrolled ? "rgba(10,13,20,0.94)" : "rgba(10,13,20,0.5)",
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      borderRadius: 100,
      border: `1px solid ${scrolled ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.04)"}`,
      padding: "9px 22px", display: "flex", alignItems: "center", gap: 28,
      transition: "all .3s", maxWidth: "92vw",
      boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.4)" : "none",
    }}>
      <span style={{
        fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 14,
        background: `linear-gradient(135deg,${C.accent},${C.teal})`,
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        whiteSpace: "nowrap", letterSpacing: "-0.3px",
      }}>S. Singh</span>
      <div className="nav-links" style={{ display: "flex", gap: 22 }}>
        {NAV.map(([label, id]) => (
          <span key={id} className={`nav-link${active === id ? " active" : ""}`}
            onClick={() => go(id)}>{label}</span>
        ))}
      </div>
      <button className="btn-primary" style={{ padding: "7px 16px", fontSize: 12 }}
        onClick={() => go("contact")}>
        Contact Me
      </button>
    </nav>
  );
}

// ─── Typewriter ───────────────────────────────────────────────────────────────
function Typewriter({ words }) {
  const [idx, setIdx] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[idx];
    const timeout = setTimeout(() => {
      if (!del) {
        if (txt.length < word.length) setTxt(word.slice(0, txt.length + 1));
        else setTimeout(() => setDel(true), 1600);
      } else {
        if (txt.length > 0) setTxt(txt.slice(0, -1));
        else { setDel(false); setIdx((idx + 1) % words.length); }
      }
    }, del ? 45 : 85);
    return () => clearTimeout(timeout);
  }, [txt, del, idx, words]);
  return (
    <span style={{ color: C.accent, fontFamily: FONT_DISPLAY }}>
      {txt}<span style={{ animation: "blink 1s step-end infinite", color: C.accent }}>|</span>
    </span>
  );
}

// ─── SECTION 1: HERO ──────────────────────────────────────────────────────────
function Hero() {
  const go = useCallback(id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), []);
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", position: "relative", padding: "0 24px", textAlign: "center",
    }}>
      {/* Subtle grid background */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.25,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),
          linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)`,
        backgroundSize: "56px 56px",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 740, animation: "fadeInUp .7s ease both" }}>

        {/* Availability badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 32,
          background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.22)",
          color: C.green, fontSize: 11.5, fontWeight: 700, letterSpacing: "1.4px",
          padding: "5px 16px", borderRadius: 100, textTransform: "uppercase",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.green, animation: "pulse 1.5s ease infinite", display: "inline-block" }} />
          Available for Internships & Entry-Level Roles
        </div>

        {/* Name */}
        <h1 style={{
          fontFamily: FONT_DISPLAY,
          fontSize: "clamp(44px,7.5vw,88px)",
          fontWeight: 800, lineHeight: 1.04,
          letterSpacing: "-2.5px", marginBottom: 22,
        }}>
          <span className="accent-grad">Simranjeet</span>{" "}
          <span style={{ color: C.textPrimary }}>Singh</span>
        </h1>

        {/* Role typewriter */}
        <div style={{
          fontSize: "clamp(17px,2.6vw,26px)", fontFamily: FONT_DISPLAY,
          fontWeight: 600, marginBottom: 20, color: C.textSecondary,
          height: 40, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Typewriter words={[
            "Aspiring Data Analyst",
            "SQL Developer",
            "Power BI Developer",
            "BI & Reporting Analyst",
            "Python for Data Analytics",
          ]} />
        </div>

        {/* Tagline */}
        <p style={{
          fontSize: 16, color: C.textSecondary,
          maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.8,
        }}>
          BCA student at Chandigarh University (2023–2026) with hands-on experience in
          SQL, Power BI, Python, and Excel — building analytical solutions that turn raw data into actionable business insights.
        </p>

        {/* CTA buttons */}
        <div className="hero-buttons" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => go("projects")}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            View Projects
          </button>
          <a href="/Simranjeet_Singh_Resume.pdf" download style={{ textDecoration: "none" }}>
            <button className="btn-outline">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download Resume
            </button>
          </a>
          <button className="btn-outline" onClick={() => go("contact")}>
            Get in Touch
          </button>
        </div>

        {/* Stats row */}
        <div style={{
          marginTop: 64, display: "flex", gap: 44,
          justifyContent: "center", flexWrap: "wrap",
          paddingTop: 44, borderTop: `1px solid ${C.border}`,
        }}>
          {[
            ["Transactions Processed", "500K+"],
            ["Countries Covered", "37"],
            ["Certifications", "3"],
            ["CGPA", "8.34"],
          ].map(([l, v]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 34,
                background: `linear-gradient(135deg,${C.accent},${C.teal})`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                lineHeight: 1,
              }}>{v}</div>
              <div style={{ fontSize: 11.5, color: C.textMuted, letterSpacing: "0.8px", textTransform: "uppercase", marginTop: 6 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PORTFOLIO SUMMARY ────────────────────────────────────────────────────────
function Summary() {
  return (
    <section id="summary" style={{ padding: "20px 24px 80px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div className="glass" style={{
          padding: "32px 40px",
          borderLeft: `3px solid ${C.accent}`,
          background: "rgba(56,189,248,0.04)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
            <span className="section-label" style={{ marginBottom: 0 }}>Portfolio Summary</span>
            <span style={{ fontSize: 12, color: C.textMuted, fontFamily: FONT_MONO }}>Updated June 2026</span>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.85, color: C.textSecondary, marginBottom: 20 }}>
            <strong style={{ color: C.textPrimary }}>Simranjeet Singh</strong> is a final-year BCA student at Chandigarh University (CGPA: 8.34/10) with a strong foundation in data analytics and business intelligence. Flagship project: a full-stack <strong style={{ color: C.accent }}>Customer Lifetime Value & RFM Analytics Dashboard</strong> — processing 500K+ retail transactions from 4,300+ customers across 37 countries, deployed on Render. Additional hands-on experience in SQL analysis of 100K+ flight records, Python-based review scraping (5,000+ reviews), and Power BI dashboard design. Currently exploring Machine Learning with Scikit-learn and Apache Spark.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["SQL", "Power BI", "Python", "Excel", "DAX", "Pandas", "Flask", "Data Cleaning", "BI Reporting", "RFM Analysis", "Scikit-learn", "Apache Spark"].map(s => (
              <span key={s} className="tag" style={{
                background: C.accentDim, color: C.accent,
                border: `1px solid rgba(56,189,248,0.2)`,
              }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function About() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: .25 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  const go = useCallback(id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), []);
  return (
    <section id="about" ref={ref} style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div style={{ opacity: visible ? 1 : 0, animation: visible ? "fadeInUp .6s ease both" : "none" }}>
            <span className="section-label">About Me</span>
            <h2 style={{
              fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4vw,46px)",
              fontWeight: 800, letterSpacing: "-1.2px", marginBottom: 22, lineHeight: 1.12,
            }}>
              Data Analyst with a{" "}<span className="accent-grad">Business Mindset</span>
            </h2>
            <p style={{ color: C.textSecondary, fontSize: 15, lineHeight: 1.85, marginBottom: 16 }}>
              I'm a BCA student at Chandigarh University, graduating in 2026, with a consistent focus on data analytics and business intelligence. I've worked with real-world datasets — from 500K+ retail transactions and 100K+ flight records to 5,000+ scraped customer reviews — applying SQL, Power BI, Flask, and Python to extract insights that support business decisions.
            </p>
            <p style={{ color: C.textSecondary, fontSize: 15, lineHeight: 1.85, marginBottom: 30 }}>
              My flagship project is a live, deployed <strong style={{ color: C.textPrimary }}>CLV & RFM Analytics Dashboard</strong> covering 4,300+ customers across 37 countries — the kind of full-stack analytical work that goes beyond tutorials. Currently exploring Machine Learning (Scikit-learn) and Apache Spark.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => go("contact")}>Get in Touch</button>
              <a href="/Simranjeet_Singh_Resume.pdf" download style={{ textDecoration: "none" }}>
                <button className="btn-outline">↓ Resume PDF</button>
              </a>
            </div>
          </div>

          <div style={{ opacity: visible ? 1 : 0, animation: visible ? "fadeInUp .8s ease both" : "none" }}>
            <div className="four-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              {[
                ["Transactions Processed", "500K+", C.accent],
                ["Countries", "37", C.teal],
                ["Certifications", "3", C.amber],
                ["CGPA", "8.34/10", C.green],
              ].map(([label, value, color]) => (
                <div key={label} className="glass" style={{ padding: 26, textAlign: "center" }}>
                  <div style={{
                    fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 34, color,
                    marginBottom: 7, lineHeight: 1,
                  }}>{value}</div>
                  <div style={{ fontSize: 11.5, color: C.textMuted, letterSpacing: "0.4px" }}>{label}</div>
                </div>
              ))}
            </div>
            <div className="glass" style={{ padding: 22, borderLeft: `3px solid ${C.accent}` }}>
              <div style={{ fontSize: 14, color: C.textSecondary, fontStyle: "italic", lineHeight: 1.8 }}>
                "Every dataset has a story. My job is to find it, verify it, and present it in a way that drives better decisions."
              </div>
              <div style={{ marginTop: 10, fontSize: 12, color: C.accent, fontWeight: 700 }}>— Simranjeet Singh</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────
function Skills() {
  const groups = [
    {
      label: "Core Data Skills",
      color: C.accent,
      icon: "📊",
      items: [
        "SQL (Complex Queries, JOINs, CTEs, Window Functions)",
        "Data Cleaning & Transformation",
        "RFM Segmentation & Customer Analytics",
        "KPI Reporting & BI Dashboard Design",
        "Data Visualization & Storytelling",
        "ETL Workflows & Pipeline Design",
      ],
    },
    {
      label: "Tools & Platforms",
      color: C.teal,
      icon: "🛠",
      items: [
        "Power BI (DAX, Data Modeling, Auto-refresh)",
        "Python (Pandas, NumPy, Matplotlib, Flask)",
        "MySQL / SQL Server",
        "Excel (Pivot Tables, Advanced Formulas, Charts)",
        "Tableau (Intermediate)",
        "Git & GitHub · Render (Deployment)",
      ],
    },
    {
      label: "Programming & Other",
      color: C.amber,
      icon: "💡",
      items: [
        "Python · SQL · Java (Basic) · C++",
        "Web Scraping (BeautifulSoup, Selenium)",
        "Flask · HTML · CSS · JavaScript",
        "Statistical Analysis & Probability",
        "Apache Spark (Learning)",
        "Machine Learning — Scikit-learn (Learning)",
      ],
    },
  ];

  return (
    <section id="skills" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="section-label">Technical Skills</span>
          <h2 style={{
            fontFamily: FONT_DISPLAY,
            fontSize: "clamp(28px,4.5vw,48px)",
            fontWeight: 800, letterSpacing: "-1.2px",
          }}>
            Skills & <span className="accent-grad">Expertise</span>
          </h2>
        </div>

        <div className="three-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {groups.map(g => (
            <div key={g.label} className="glass" style={{ padding: 30 }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 10,
                paddingBottom: 14, borderBottom: `1px solid ${C.border}`, marginBottom: 20,
              }}>
                <span style={{ fontSize: 20 }}>{g.icon}</span>
                <div style={{
                  fontSize: 11.5, fontWeight: 700, letterSpacing: "1.5px",
                  textTransform: "uppercase", color: g.color, fontFamily: FONT_BODY,
                }}>
                  {g.label}
                </div>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 11 }}>
                {g.items.map(item => (
                  <li key={item} style={{
                    display: "flex", alignItems: "flex-start", gap: 9,
                    fontSize: 13.5, color: C.textSecondary, lineHeight: 1.5,
                  }}>
                    <span aria-hidden="true" style={{ color: g.color, marginTop: 3, flexShrink: 0, fontSize: 9 }}>▶</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tool Comfort Level */}
        <div className="glass" style={{ marginTop: 24, padding: 30 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", color: C.textMuted, marginBottom: 20 }}>
            Tool Proficiency
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
            {[
              ["SQL", "Proficient", C.accent],
              ["Excel", "Proficient", C.green],
              ["Power BI", "Working Knowledge", C.teal],
              ["Python + Flask + Pandas", "Working Knowledge", C.amber],
            ].map(([name, level, color]) => (
              <div key={name} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "13px 16px", borderRadius: 9,
                background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}`,
              }}>
                <span style={{ fontSize: 13.5, color: C.textSecondary, fontWeight: 500 }}>{name}</span>
                <span className="tag" style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}>{level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const CLV_PROJECT = {
  tag: "Python · Flask · SQL · Analytics",
  tagColor: C.accent,
  icon: "📈",
  title: "Customer Lifetime Value (CLV) & RFM Analytics Dashboard",
  subtitle: "Full-Stack Analytics Web Application · Live on Render",
  description: "A production-deployed analytics dashboard that processes 500K+ retail transactions from 4,300+ customers across 37 countries. Segments customers using RFM (Recency, Frequency, Monetary) methodology into 4 value tiers, calculates Customer Lifetime Value, and surfaces 10+ KPIs through an interactive, filter-driven web UI — replacing hours of manual Excel reporting.",
  dataset: "500K+ retail transactions · 4,300+ customers · 37 countries — raw CSV to live deployed dashboard",
  analysis: "Built end-to-end in Flask + Pandas: RFM segmentation logic written from scratch, Pandas data cleaning pipeline (nulls, duplicates, date standardization — ~30% accuracy improvement), dynamic country/date filters, and 10+ KPI cards that update in real time.",
  outcome: "Deployed on Render with version-controlled code on GitHub. Enables business teams to instantly identify Champions vs At-Risk customers, monitor country-level revenue trends, and act on retention priorities — without touching a spreadsheet.",
  features: [
    "500K+ transactions processed",
    "RFM Segmentation — 4 value tiers",
    "10+ Dynamic KPI cards",
    "Customer Lifetime Value Analysis",
    "Revenue Analysis & trend charts",
    "Country & Date Filtering",
    "Flask REST API backend",
    "Responsive UI · Deployed on Render",
  ],
  tools: ["Python", "Flask", "Pandas", "SQL", "HTML", "CSS", "JavaScript", "Git", "GitHub", "Render"],
  links: {
    live: "https://clv-rfm-analytics-dashboard.onrender.com",
    github: "https://github.com/Simarsingh121/clv-rfm-analytics-dashboard",
  },
};

const PROJECTS = [
  {
    tag: "SQL · Data Analysis",
    tagColor: C.accent,
    icon: "✈",
    title: "Airport Flight Data Analysis & Operational Optimization",
    dataset: "100K+ flight records — schedules, delays, airline routes, and on-time performance data",
    tools: ["SQL", "MySQL", "Window Functions", "Subqueries", "Multi-table JOINs"],
    analysis: "Analyzed 100K+ flight records using advanced SQL — window functions, subqueries, and multi-table joins — to identify where delays were concentrated by airline, route, and time period.",
    outcome: "Produced clean KPI reports on on-time performance and route efficiency, surfacing patterns that are invisible in raw data and can directly inform operational scheduling decisions.",
    links: { github: "" },
  },
  {
    tag: "Python · Sentiment Analysis",
    tagColor: C.teal,
    icon: "🛍",
    title: "Myntra Customer Review Scraper & Sentiment Analysis",
    dataset: "5,000+ product reviews scraped from Myntra product pages across multiple categories",
    tools: ["Python", "BeautifulSoup", "Selenium", "Pandas"],
    analysis: "Wrote a Python scraper to pull 5,000+ reviews from Myntra, then cleaned and structured the data in Pandas — fixing encoding issues, normalizing ratings, and tagging by product category.",
    outcome: "Identified recurring feedback themes across product categories — the kind of patterns invisible when reading reviews one at a time, and directly useful for merchandising and product decisions.",
    links: { github: "" },
  },
  {
    tag: "Power BI · Dashboards",
    tagColor: C.purple,
    icon: "📊",
    title: "Sales & Performance Power BI Dashboard",
    dataset: "Sales dataset with product, region, and date dimensions",
    tools: ["Power BI", "DAX", "Data Modeling", "Power Query"],
    analysis: "Designed an interactive Power BI dashboard using DAX measures to track sales trends, regional performance, and product-level breakdowns — built for at-a-glance executive monitoring.",
    outcome: "Delivered a dashboard that makes it easier to monitor business performance trends and supports clearer, faster reporting cycles.",
    links: { github: "" },
  },
  {
    tag: "Excel · Operations",
    tagColor: C.amber,
    icon: "🚌",
    title: "Bus Fleet Management System (Excel)",
    dataset: "Fleet scheduling and route records for a transport operation",
    tools: ["Excel", "Advanced Formulas", "Pivot Tables", "Charts"],
    analysis: "Built an Excel-based system to manage scheduling, tracking, and reporting for transport operations using advanced formulas and pivot tables to organize and summarize operational data.",
    outcome: "Improved the organization and consistency of fleet records, making schedules and summary reports easier to maintain and audit.",
    links: { github: "" },
  },
];

// ─── CLV Flagship Card ────────────────────────────────────────────────────────
function FlagshipCard({ project }) {
  return (
    <div className="glass-featured" style={{ padding: "36px 40px", marginBottom: 28 }}>
      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 26 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 36 }}>{project.icon}</span>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 7, flexWrap: "wrap" }}>
              <span className="featured-badge">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                Flagship Project
              </span>
              <span className="tag" style={{ background: `${project.tagColor}18`, color: project.tagColor, border: `1px solid ${project.tagColor}30` }}>
                {project.tag}
              </span>
            </div>
            <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: "clamp(18px,2.5vw,26px)", lineHeight: 1.2, letterSpacing: "-0.5px" }}>
              {project.title}
            </h3>
            <div style={{ fontSize: 12.5, color: C.textMuted, marginTop: 4, fontStyle: "italic" }}>{project.subtitle}</div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", flexShrink: 0 }}>
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer">
              <button className="btn-primary" style={{ fontSize: 12.5 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
                Live Demo
              </button>
            </a>
          )}
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noreferrer">
              <button className="btn-ghost">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                GitHub
              </button>
            </a>
          )}
        </div>
      </div>

      {/* Description */}
      <p style={{ fontSize: 15, color: C.textSecondary, lineHeight: 1.85, marginBottom: 28 }}>
        {project.description}
      </p>

      {/* Two-column body: details + features */}
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginBottom: 28 }}>
        {/* Left: Dataset / Analysis / Outcome */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <DetailRow label="Dataset" value={project.dataset} color={project.tagColor} />
          <DetailRow label="Approach" value={project.analysis} color={project.tagColor} />
          <div style={{
            padding: "14px 16px", borderRadius: 10,
            background: `${project.tagColor}0e`,
            borderLeft: `3px solid ${project.tagColor}`,
          }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "1.2px", color: project.tagColor, marginBottom: 5, textTransform: "uppercase" }}>
              Business Impact
            </div>
            <div style={{ fontSize: 13.5, color: C.textSecondary, lineHeight: 1.65 }}>{project.outcome}</div>
          </div>
        </div>

        {/* Right: Features */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.3px", color: C.textMuted, textTransform: "uppercase", marginBottom: 14 }}>
            Key Features
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {project.features.map(f => (
              <div key={f} style={{
                display: "flex", alignItems: "flex-start", gap: 7,
                fontSize: 12.5, color: C.textSecondary, lineHeight: 1.5,
              }}>
                <span style={{ color: C.accent, fontSize: 10, marginTop: 3, flexShrink: 0 }}>✦</span>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dashboard screenshot placeholder */}
      <div style={{
        marginBottom: 24, borderRadius: 10,
        border: `1px dashed rgba(56,189,248,0.25)`,
        background: "rgba(56,189,248,0.03)",
        padding: "22px 24px",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 8, minHeight: 100,
        color: C.textMuted, fontSize: 13,
      }}>
        <span style={{ fontSize: 28 }}>📸</span>
        <div>Dashboard screenshot — replace with: <code style={{ fontFamily: FONT_MONO, fontSize: 12, color: C.accent, background: "rgba(56,189,248,0.1)", padding: "2px 8px", borderRadius: 4 }}>&lt;img src="/clv-dashboard.png" alt="CLV Dashboard" /&gt;</code></div>
      </div>

      {/* Tech chips */}
      <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
        {project.tools.map(t => (
          <span key={t} className="tech-chip">{t}</span>
        ))}
      </div>
    </div>
  );
}

// ─── Standard Project Card ────────────────────────────────────────────────────
function ProjectCard({ project }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="glass"
      style={{
        padding: 28,
        borderColor: hover ? project.tagColor + "55" : C.border,
        transform: hover ? "translateY(-4px)" : "none",
        cursor: "default",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" style={{ fontSize: 28 }}>{project.icon}</span>
          <span className="tag" style={{
            background: `${project.tagColor}18`,
            color: project.tagColor,
            border: `1px solid ${project.tagColor}30`,
          }}>{project.tag}</span>
        </div>
        {project.links.github && (
          <a href={project.links.github} target="_blank" rel="noreferrer"
            style={{ fontSize: 12, color: C.textMuted, display: "flex", alignItems: "center", gap: 4, transition: "color .2s" }}
            onMouseEnter={e => e.currentTarget.style.color = C.accent}
            onMouseLeave={e => e.currentTarget.style.color = C.textMuted}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
            GitHub
          </a>
        )}
      </div>

      <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 19, marginBottom: 16, lineHeight: 1.3 }}>
        {project.title}
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
        <DetailRow label="Dataset" value={project.dataset} color={project.tagColor} />
        <DetailRow label="Analysis" value={project.analysis} color={project.tagColor} />
        <div style={{
          padding: "10px 14px", borderRadius: 8,
          background: `${project.tagColor}10`,
          borderLeft: `3px solid ${project.tagColor}`,
        }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "1px", color: project.tagColor, marginBottom: 4, textTransform: "uppercase" }}>
            Business Outcome
          </div>
          <div style={{ fontSize: 13.5, color: C.textSecondary, lineHeight: 1.6 }}>{project.outcome}</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {project.tools.map(t => (
          <span key={t} className="tech-chip">{t}</span>
        ))}
      </div>
    </div>
  );
}

function DetailRow({ label, value, color }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
      <span style={{
        fontSize: 10, fontWeight: 700, letterSpacing: "1px", color,
        textTransform: "uppercase", paddingTop: 3, minWidth: 64, flexShrink: 0,
        fontFamily: FONT_BODY,
      }}>{label}</span>
      <span style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>{value}</span>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <span className="section-label">Projects</span>
          <h2 style={{
            fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4.5vw,48px)",
            fontWeight: 800, letterSpacing: "-1.2px", marginBottom: 14,
          }}>
            Featured <span className="accent-grad">Projects</span>
          </h2>
          <p style={{ color: C.textSecondary, fontSize: 15, maxWidth: 460, margin: "0 auto" }}>
            Real-world analytical work — each project documents the dataset, methodology, and business outcome.
          </p>
        </div>

        {/* CLV Flagship — full width, first */}
        <FlagshipCard project={CLV_PROJECT} />

        {/* Other projects — grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(440px,1fr))", gap: 20 }}>
          {PROJECTS.map((p, i) => <ProjectCard key={i} project={p} />)}
        </div>
      </div>
    </section>
  );
}

// ─── SQL SHOWCASE ─────────────────────────────────────────────────────────────
function SQLShowcase() {
  return (
    <section id="dashboard" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <span className="section-label">SQL Showcase</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4.5vw,48px)", fontWeight: 800, letterSpacing: "-1.2px" }}>
            Analytics in <span className="accent-grad">Action</span>
          </h2>
        </div>

        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 24, alignItems: "start" }}>
          {/* SQL code block */}
          <div className="glass" style={{ padding: 28, fontFamily: FONT_MONO, fontSize: 13, overflow: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 18 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FC8181" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F6AD55" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#68D391" }} />
              <span style={{ color: C.textMuted, marginLeft: 8, fontSize: 11 }}>airport_delay_analysis.sql</span>
            </div>
            {[
              { t: "-- Rank airlines by average departure delay", c: "#475569" },
              { t: "\nSELECT", c: C.purple },
              { t: "\n  airline,", c: C.textSecondary },
              { t: "\n  COUNT(*) AS total_flights,", c: C.textSecondary },
              { t: "\n  ROUND(AVG(departure_delay), 2) AS avg_delay_min,", c: C.textSecondary },
              { t: "\n  RANK() OVER (", c: C.purple },
              { t: "ORDER BY", c: C.purple },
              { t: " AVG(departure_delay) ", c: C.textSecondary },
              { t: "DESC", c: C.purple },
              { t: ")", c: C.textPrimary },
              { t: "\n  AS delay_rank", c: C.green },
              { t: "\nFROM", c: C.purple },
              { t: " flight_operations", c: C.textSecondary },
              { t: "\nWHERE", c: C.purple },
              { t: " departure_delay > ", c: C.textSecondary },
              { t: "30", c: C.amber },
              { t: "\nGROUP BY", c: C.purple },
              { t: " airline", c: C.textSecondary },
              { t: "\nORDER BY", c: C.purple },
              { t: " delay_rank;", c: C.textSecondary },
            ].map((s, i) => (
              <span key={i} style={{ color: s.c, whiteSpace: "pre" }}>{s.t}</span>
            ))}
          </div>

          {/* Techniques */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", color: C.textMuted, marginBottom: 4 }}>
              Techniques Demonstrated
            </div>
            {[
              { label: "Joins across tables", color: C.accent, note: "Combine related data for analysis" },
              { label: "Aggregate functions", color: C.teal, note: "COUNT, AVG to summarize delay data" },
              { label: "Window functions", color: C.purple, note: "RANK() to compare airlines" },
              { label: "Filtering & grouping", color: C.amber, note: "WHERE / GROUP BY for focused queries" },
            ].map(k => (
              <div key={k.label} className="glass" style={{
                padding: "14px 18px", display: "flex", alignItems: "flex-start",
                gap: 12, borderTop: `2px solid ${k.color}20`,
              }}>
                <span aria-hidden="true" style={{ color: k.color, fontSize: 16, lineHeight: 1.4 }}>▹</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.textPrimary, marginBottom: 2 }}>{k.label}</div>
                  <div style={{ fontSize: 11.5, color: C.textMuted }}>{k.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── EDUCATION ────────────────────────────────────────────────────────────────
function Education() {
  const certs = [
    { name: "Data Analyst Certification", org: "Physics Wallah", color: C.accent, icon: "📊" },
    { name: "SQL for Data Science", org: "Udemy", color: C.teal, icon: "🗄" },
    { name: "Excel for Business", org: "Great Learning", color: C.purple, icon: "📗" },
  ];
  return (
    <section id="education" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <span className="section-label">Education</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4.5vw,48px)", fontWeight: 800, letterSpacing: "-1.2px" }}>
            Education & <span className="accent-grad">Certifications</span>
          </h2>
        </div>

        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          {/* Education */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.6px", color: C.textMuted, textTransform: "uppercase", marginBottom: 18 }}>Degree</div>
            <div className="glass" style={{ padding: 30, borderLeft: `3px solid ${C.accent}`, marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 20, marginBottom: 4, lineHeight: 1.2 }}>
                    Bachelor of Computer Applications (BCA)
                  </div>
                  <div style={{ color: C.accent, fontWeight: 600, fontSize: 14 }}>Chandigarh University, Punjab</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ padding: "3px 12px", background: C.accentDim, color: C.accent, borderRadius: 100, fontSize: 11, marginBottom: 6, whiteSpace: "nowrap" }}>
                    Aug 2023 – May 2026
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18, color: C.green }}>CGPA: 8.34 / 10</div>
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: C.textSecondary, lineHeight: 1.8, marginBottom: 16 }}>
                Full-time undergraduate program in Computer Applications with a self-directed specialization in data analytics and business intelligence. Completed multiple real-world analytical projects during coursework.
              </p>
              <div style={{ marginBottom: 8, fontSize: 11, fontWeight: 700, letterSpacing: "1.2px", color: C.textMuted, textTransform: "uppercase" }}>
                Relevant Coursework
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {["Database Management Systems", "Python Programming", "Statistics", "Business Intelligence", "Data Analytics", "Software Engineering"].map(s => (
                  <span key={s} className="tag" style={{ background: "rgba(255,255,255,0.04)", color: C.textMuted, border: `1px solid ${C.border}` }}>{s}</span>
                ))}
              </div>
            </div>

            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.6px", color: C.textMuted, textTransform: "uppercase", marginBottom: 14 }}>Achievements</div>
            {[
              { icon: "🏆", title: "Inter-College Debate — 1st Place", desc: "Winner, Inter-College Debate Competition · Represented college at inter-university technical fest", color: C.amber },
              { icon: "🎓", title: "Class Representative — 2 Consecutive Years", desc: "Managed communication between 60+ students and faculty, coordinated schedules, resolved batch issues", color: C.accent },
              { icon: "🏏", title: "College Cricket League — 3rd Place", desc: "Secured 3rd position representing the college team", color: C.green },
            ].map(a => (
              <div key={a.title} className="glass" style={{ padding: 16, marginBottom: 10, display: "flex", gap: 12, alignItems: "center" }}>
                <div aria-hidden="true" style={{ fontSize: 24, flexShrink: 0 }}>{a.icon}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: a.color }}>{a.title}</div>
                  <div style={{ fontSize: 12, color: C.textSecondary }}>{a.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.6px", color: C.textMuted, textTransform: "uppercase", marginBottom: 18 }}>Certifications</div>
            {certs.map((c, i) => (
              <div key={i} className="glass" style={{
                padding: 24, marginBottom: 14,
                borderLeft: `3px solid ${c.color}`,
                transition: "transform .2s",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateX(5px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateX(0)"}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div aria-hidden="true" style={{ fontSize: 26 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 3 }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: c.color, fontWeight: 500 }}>{c.org}</div>
                  </div>
                </div>
              </div>
            ))}

            <div className="glass" style={{ padding: 24, marginTop: 6, background: "rgba(56,189,248,0.04)" }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 14, marginBottom: 14, color: C.textPrimary }}>Currently Learning</div>
              {[
                "Machine Learning with Scikit-learn",
                "Apache Spark & Big Data",
                "Advanced DAX & Power BI (Power Query)",
                "Azure Data Fundamentals (DP-900)",
              ].map(s => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, color: C.textSecondary, marginBottom: 9 }}>
                  <span aria-hidden="true" style={{ color: C.accent, fontSize: 9 }}>●</span>{s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const inputStyle = {
    width: "100%", background: "transparent",
    border: `1px solid ${C.border}`,
    borderRadius: 9, padding: "12px 16px", color: C.textPrimary,
    fontSize: 14, outline: "none", fontFamily: FONT_BODY, marginBottom: 14,
    transition: "border-color .2s",
  };

  const handleSend = () => {
    if (!name || !email || !msg) return;
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
    window.location.href = `mailto:simarsir3@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" style={{ padding: "80px 24px 80px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <span className="section-label">Contact</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4.5vw,48px)", fontWeight: 800, letterSpacing: "-1.2px", marginBottom: 14 }}>
            Let's <span className="accent-grad">Connect</span>
          </h2>
          <p style={{ color: C.textSecondary, fontSize: 15 }}>
            Open to internships, entry-level data analyst roles, and project collaborations.
          </p>
        </div>

        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          <div>
            <div style={{ marginBottom: 24 }}>
              {[
                { icon: "✉", label: "Email", value: "simarsir3@gmail.com", color: C.accent, href: "mailto:simarsir3@gmail.com" },
                { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/simranjeet-singh-3abb9028b", color: C.teal, href: "https://linkedin.com/in/simranjeet-singh-3abb9028b" },
                { icon: "🐙", label: "GitHub", value: "github.com/Simarsingh121", color: C.purple, href: "https://github.com/Simarsingh121" },
                { icon: "📱", label: "Phone", value: "+91 72530 45784", color: C.amber, href: "tel:+917253045784" },
                { icon: "📍", label: "Location", value: "Saharanpur, Uttar Pradesh, India", color: C.textMuted, href: "https://www.google.com/maps/search/?api=1&query=Saharanpur,+Uttar+Pradesh,+India" },
              ].map(c => (
                <a key={c.label} href={c.href}
                  target="_blank" rel="noreferrer"
                  className="glass"
                  style={{ padding: "16px 18px", marginBottom: 10, display: "flex", alignItems: "center", gap: 14 }}>
                  <div aria-hidden="true" style={{
                    width: 42, height: 42, borderRadius: 10,
                    background: `${c.color}15`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0,
                  }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 2, letterSpacing: "0.5px" }}>{c.label}</div>
                    <div style={{ fontWeight: 600, color: c.color, fontSize: 13.5 }}>{c.value}</div>
                  </div>
                </a>
              ))}
            </div>
            <a href="/Simranjeet_Singh_Resume.pdf" download style={{ display: "block", textDecoration: "none" }}>
              <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Resume (PDF)
              </button>
            </a>
          </div>

          <div className="glass" style={{ padding: 30 }}>
            <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18, marginBottom: 22 }}>Send a Message</h3>

            <label style={{ display: "block", fontSize: 12, color: C.textMuted, marginBottom: 6 }} htmlFor="contact-name">Your Name</label>
            <input id="contact-name" value={name} onChange={e => setName(e.target.value)}
              placeholder="e.g. Priya Sharma" style={inputStyle}
              onFocus={e => e.target.style.borderColor = C.accent}
              onBlur={e => e.target.style.borderColor = C.border} />

            <label style={{ display: "block", fontSize: 12, color: C.textMuted, marginBottom: 6 }} htmlFor="contact-email">Your Email</label>
            <input id="contact-email" type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com" style={inputStyle}
              onFocus={e => e.target.style.borderColor = C.accent}
              onBlur={e => e.target.style.borderColor = C.border} />

            <label style={{ display: "block", fontSize: 12, color: C.textMuted, marginBottom: 6 }} htmlFor="contact-message">Your Message</label>
            <textarea id="contact-message" value={msg} onChange={e => setMsg(e.target.value)}
              placeholder="Let me know about the role or opportunity..." rows={4}
              style={{ ...inputStyle, resize: "vertical", marginBottom: 8 }}
              onFocus={e => e.target.style.borderColor = C.accent}
              onBlur={e => e.target.style.borderColor = C.border} />

            <p style={{ fontSize: 11.5, color: C.textMuted, marginBottom: 18, lineHeight: 1.55 }}>
              This opens your email app with the message pre-filled — nothing is sent automatically.
            </p>

            <button className="btn-primary"
              style={{
                width: "100%", justifyContent: "center",
                opacity: (!name || !email || !msg) ? 0.48 : 1,
                cursor: (!name || !email || !msg) ? "not-allowed" : "pointer",
              }}
              onClick={handleSend} disabled={!name || !email || !msg}>
              Open Email to Send ↗
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        maxWidth: 1100, margin: "72px auto 0",
        paddingTop: 30, borderTop: `1px solid ${C.border}`,
        display: "flex", justifyContent: "space-between",
        alignItems: "center", flexWrap: "wrap", gap: 12,
      }}>
        <div style={{
          fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 16,
          background: `linear-gradient(135deg,${C.accent},${C.teal})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>Simranjeet Singh</div>
        <div style={{ fontSize: 12, color: C.textMuted }}>
          BCA Student · Data Analyst · SQL · Power BI · Python · Flask · Pandas
        </div>
        <div style={{ fontSize: 12, color: C.textMuted }}>© 2026</div>
      </div>
    </section>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [active, setActive] = useState("hero");

  // SEO: improved title, description, OG tags
  useEffect(() => {
    document.title = "Simranjeet Singh | Data Analyst Portfolio — SQL, Power BI, Python, Flask";

    const setMeta = (name, content, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };

    setMeta("description", "Portfolio of Simranjeet Singh — final-year BCA student skilled in SQL, Power BI, Python, Flask, and Excel. Flagship project: Customer Lifetime Value & RFM Analytics Dashboard. Open to data analyst and BI roles.");
    setMeta("keywords", "data analyst portfolio, SQL developer, Power BI, Python analytics, RFM analysis, CLV dashboard, Flask, Pandas, business intelligence, MIS executive, reporting analyst");
    setMeta("og:title", "Simranjeet Singh | Data Analyst Portfolio", true);
    setMeta("og:description", "Aspiring Data Analyst — CLV & RFM Dashboard, SQL, Power BI, Python, Flask. BCA @ Chandigarh University. Open to internships & entry-level roles.", true);
    setMeta("og:type", "website", true);
    setMeta("og:url", "https://simranjeet-portfolio-nine.vercel.app", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", "Simranjeet Singh | Data Analyst Portfolio");
  }, []);

  useEffect(() => {
    const sections = ["about", "skills", "projects", "dashboard", "education", "contact"];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.35 });
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <GlobalStyle />
      <ScrollProgress />
      <AmbientOrbs />
      <Navbar active={active} />
      <main>
        <Hero />
        <Summary />
        <About />
        <Skills />
        <Projects />
        <SQLShowcase />
        <Education />
        <Contact />
      </main>
    </>
  );
}
