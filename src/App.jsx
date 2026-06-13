import { useState, useEffect, useRef } from "react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
// MODIFIED: Tightened palette — less rainbow, more professional BI tool look
const C = {
  bg: "#0A0D14",
  bgCard: "rgba(255,255,255,0.035)",
  bgCardHover: "rgba(255,255,255,0.06)",
  border: "rgba(255,255,255,0.07)",
  borderHover: "rgba(56,189,248,0.35)",
  accent: "#38BDF8",       // sky blue — data/analytics feel
  accentDim: "rgba(56,189,248,0.12)",
  accentStrong: "#7DD3FC",
  teal: "#2DD4BF",
  green: "#4ADE80",
  amber: "#FBBF24",
  textPrimary: "#F1F5F9",
  textSecondary: "#94A3B8",
  // MODIFIED: lightened from #475569 — original failed WCAG AA contrast (~2.5:1) on this background
  textMuted: "#7E8CA3",
};

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif";
const FONT_BODY = "'IBM Plex Sans', sans-serif";
const FONT_MONO = "'IBM Plex Mono', monospace";

// ─── Global CSS ───────────────────────────────────────────────────────────────
// MODIFIED: Stripped excessive animations; kept only professional transitions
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

    @keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }
    @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.45; } }
    @keyframes progressFill { from { width:0; } to { width:var(--w); } }

    .accent-grad {
      background: linear-gradient(135deg, ${C.accent} 0%, ${C.teal} 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .glass {
      background: ${C.bgCard};
      border: 1px solid ${C.border};
      border-radius: 12px;
      transition: border-color .25s ease, background .25s ease;
    }
    .glass:hover { border-color: ${C.borderHover}; background: ${C.bgCardHover}; }
    .btn-primary {
      background: linear-gradient(135deg, ${C.accent}, ${C.teal});
      color: #0A0D14; font-weight: 600; padding: 11px 26px; border-radius: 8px;
      font-family: ${FONT_BODY}; font-size: 14px; transition: opacity .2s, transform .2s;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-primary:hover { opacity: .9; transform: translateY(-1px); }
    .btn-outline {
      border: 1px solid ${C.border}; color: ${C.textSecondary};
      padding: 11px 26px; border-radius: 8px; font-family: ${FONT_BODY}; font-size: 14px;
      transition: border-color .2s, color .2s, transform .2s;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-outline:hover { border-color: ${C.accent}; color: ${C.accent}; transform: translateY(-1px); }
    .section-label {
      display: inline-flex; align-items: center; gap: 6px;
      color: ${C.accent}; font-size: 12px; font-weight: 600;
      letter-spacing: 1.8px; text-transform: uppercase; font-family: ${FONT_BODY};
      margin-bottom: 14px;
    }
    .nav-link {
      color: ${C.textSecondary}; font-size: 13px; font-weight: 500;
      transition: color .2s; cursor: pointer; font-family: ${FONT_BODY};
    }
    .nav-link:hover, .nav-link.active { color: ${C.textPrimary}; }
    .tag {
      display: inline-flex; font-size: 11px; font-weight: 600;
      padding: 3px 10px; border-radius: 100px; font-family: ${FONT_BODY};
      letter-spacing: .4px;
    }

    @media (max-width: 768px) {
      .two-col { grid-template-columns: 1fr !important; }
      .four-col { grid-template-columns: 1fr 1fr !important; }
      .hide-mobile { display: none !important; }
      .nav-links { display: none !important; }
    }
    @media (max-width: 480px) {
      .four-col { grid-template-columns: 1fr 1fr !important; }
    }
  `}</style>
);

// ─── Scroll Progress Bar (KEEP — subtle, professional) ────────────────────────
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const fn = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setP(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: `${p}%`, height: 2,
      background: `linear-gradient(90deg, ${C.accent}, ${C.teal})`,
      zIndex: 9999, transition: "width .1s",
    }} />
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
// MODIFIED: Removed "AI Assistant" nav item; updated nav labels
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
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <nav style={{
      position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)",
      zIndex: 1000,
      background: scrolled ? "rgba(10,13,20,0.92)" : "rgba(10,13,20,0.5)",
      backdropFilter: "blur(18px)",
      borderRadius: 100,
      border: `1px solid ${scrolled ? C.border : "rgba(255,255,255,0.04)"}`,
      padding: "9px 22px", display: "flex", alignItems: "center", gap: 28,
      transition: "all .3s", maxWidth: "90vw",
    }}>
      <span style={{
        fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 14,
        background: `linear-gradient(135deg,${C.accent},${C.teal})`,
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        whiteSpace: "nowrap",
      }}>S. Singh</span>
      <div className="nav-links" style={{ display: "flex", gap: 22 }}>
        {NAV.map(([label, id]) => (
          <span key={id} className={`nav-link${active === id ? " active" : ""}`}
            onClick={() => go(id)}>{label}</span>
        ))}
      </div>
      {/* MODIFIED: "Hire Me" → "Contact Me" — less salesy */}
      <button className="btn-primary" style={{ padding: "7px 16px", fontSize: 12 }}
        onClick={() => go("contact")}>
        Contact Me
      </button>
    </nav>
  );
}

// ─── Typewriter (KEEP — but words updated to be accurate/professional) ────────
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
// MODIFIED: Removed "Power BI Expert" → "Power BI Developer"
// MODIFIED: Rewrote tagline to clearly state BCA student positioning
// MODIFIED: Removed "Talk to AI Assistant" button — not relevant for recruiters
// MODIFIED: Download Resume now links to placeholder PDF path
// MODIFIED: Stats row — cleaner, no exaggeration
function Hero() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", position: "relative", padding: "0 24px", textAlign: "center",
    }}>
      {/* Subtle grid background — KEEP but dimmed */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.3,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),
          linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)`,
        backgroundSize: "56px 56px",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 720, animation: "fadeInUp .7s ease both" }}>

        {/* Availability badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 28,
          background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)",
          color: C.green, fontSize: 12, fontWeight: 600, letterSpacing: "1.2px",
          padding: "5px 14px", borderRadius: 100, textTransform: "uppercase",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.green, animation: "pulse 1.5s ease infinite", display: "inline-block" }} />
          Open to Internships & Entry-Level Roles
        </div>

        {/* Name */}
        <h1 style={{
          fontFamily: FONT_DISPLAY,
          fontSize: "clamp(42px,7vw,82px)",
          fontWeight: 800, lineHeight: 1.06,
          letterSpacing: "-2px", marginBottom: 20,
        }}>
          <span className="accent-grad">Simranjeet</span>{" "}
          <span style={{ color: C.textPrimary }}>Singh</span>
        </h1>

        {/* Role typewriter — MODIFIED: removed "Power BI Expert", added accurate roles */}
        <div style={{
          fontSize: "clamp(16px,2.5vw,24px)", fontFamily: FONT_DISPLAY,
          fontWeight: 500, marginBottom: 18, color: C.textSecondary,
          height: 36, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Typewriter words={[
            "Aspiring Data Analyst",
            "SQL Developer",
            "Power BI Developer",
            "Python for Data",
            "BI & Reporting",
          ]} />
        </div>

        {/* Tagline — MODIFIED: clearly states BCA student, tools, and value */}
        <p style={{
          fontSize: 16, color: C.textSecondary,
          maxWidth: 540, margin: "0 auto 36px", lineHeight: 1.75,
        }}>
          BCA student at Chandigarh University (2023–2026) with hands-on experience in
          SQL, Power BI, Python, and Excel — building analytical solutions that answer real business questions.
        </p>

        {/* CTA buttons — MODIFIED: removed "AI Assistant" button */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => go("projects")}>
            View Projects ↓
          </button>
          <a
            href="/Simranjeet_Singh_Resume.pdf"
            download
            style={{ textDecoration: "none" }}
          >
            <button className="btn-outline">
              ↓ Download Resume
            </button>
          </a>
          <button className="btn-outline" onClick={() => go("contact")}>
            Get in Touch
          </button>
        </div>

        {/* Stats row — KEEP, these are honest and concrete */}
        <div style={{
          marginTop: 60, display: "flex", gap: 40,
          justifyContent: "center", flexWrap: "wrap",
          paddingTop: 40, borderTop: `1px solid ${C.border}`,
        }}>
          {[
            ["Analytics Projects", "4"],
            ["Core Tools", "4"],
            ["Certifications", "3"],
            ["CGPA", "8.34"],
          ].map(([l, v]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 32,
                background: `linear-gradient(135deg,${C.accent},${C.teal})`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>{v}</div>
              <div style={{ fontSize: 12, color: C.textMuted, letterSpacing: "0.8px", textTransform: "uppercase", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 2 (NEW): PORTFOLIO SUMMARY ───────────────────────────────────────
// ADDED: Recruiter-friendly at-a-glance summary card — answers "who is this person" in 20 seconds
function Summary() {
  return (
    <section id="summary" style={{ padding: "40px 24px 80px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <div className="glass" style={{
          padding: "32px 40px",
          borderLeft: `3px solid ${C.accent}`,
          background: "rgba(56,189,248,0.04)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
            <span className="section-label" style={{ marginBottom: 0 }}>Portfolio Summary</span>
            <span style={{ fontSize: 12, color: C.textMuted, fontFamily: FONT_MONO }}>
              Updated June 2026
            </span>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: C.textSecondary, marginBottom: 20 }}>
            <strong style={{ color: C.textPrimary }}>Simranjeet Singh</strong> is a final-year BCA student at Chandigarh University (CGPA: 8.34/10) with a strong foundation in data analytics and business intelligence. He has worked on hands-on projects covering SQL-based operational analysis, Python-based data collection for sentiment analysis, Power BI dashboard design, and Excel-based operations reporting — building practical skills in data cleaning, querying, visualization, and reporting.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["SQL", "Power BI", "Python", "Excel", "DAX", "Pandas", "Data Cleaning", "BI Reporting"].map(s => (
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

// ─── About Section ────────────────────────────────────────────────────────────
// MODIFIED: Rewrote copy; removed over-engineered language
function About() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: .3 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  return (
    <section id="about" ref={ref} style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
          <div style={{ animation: visible ? "fadeInUp .6s ease both" : "none" }}>
            <span className="section-label">About Me</span>
            <h2 style={{
              fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4vw,44px)",
              fontWeight: 800, letterSpacing: "-1px", marginBottom: 22, lineHeight: 1.15,
            }}>
              Data Analyst with a{" "}<span className="accent-grad">Business Mindset</span>
            </h2>
            <p style={{ color: C.textSecondary, fontSize: 15, lineHeight: 1.8, marginBottom: 14 }}>
              I'm a BCA student at Chandigarh University, graduating in 2026, with a consistent focus on data analytics. I've worked with real-world datasets across operations, e-commerce, and sales — applying SQL, Power BI, and Python to extract insights that support business decisions.
            </p>
            <p style={{ color: C.textSecondary, fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>
              My goal is to join a team where I can contribute as a junior data analyst or BI analyst — helping turn raw data into dashboards, reports, and recommendations that people actually use.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>Get in Touch</button>
              <a href="/Simranjeet_Singh_Resume.pdf" download style={{ textDecoration: "none" }}>
                <button className="btn-outline">↓ Resume PDF</button>
              </a>
            </div>
          </div>

          <div style={{ animation: visible ? "fadeInUp .8s ease both" : "none" }}>
            <div className="four-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                ["Analytics Projects", "4", C.accent],
                ["Core Tools", "4", C.teal],
                ["Certifications", "3", C.amber],
                ["CGPA", "8.34/10", C.green],
              ].map(([label, value, color]) => (
                <div key={label} className="glass" style={{ padding: 24, textAlign: "center" }}>
                  <div style={{
                    fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 34, color,
                    marginBottom: 6,
                  }}>{value}</div>
                  <div style={{ fontSize: 12, color: C.textMuted, letterSpacing: "0.5px" }}>{label}</div>
                </div>
              ))}
            </div>
            <div className="glass" style={{ marginTop: 14, padding: 22, borderLeft: `3px solid ${C.accent}` }}>
              <div style={{ fontSize: 14, color: C.textSecondary, fontStyle: "italic", lineHeight: 1.75 }}>
                "Every dataset has a story. My job is to find it, verify it, and present it in a way that drives better decisions."
              </div>
              <div style={{ marginTop: 10, fontSize: 12, color: C.accent, fontWeight: 600 }}>— Simranjeet Singh</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 3: SKILLS ────────────────────────────────────────────────────────
// MODIFIED: Replaced skill rings (percent bars for soft skills = meaningless) with grouped skill tags
// Grouped into: Core Data Skills | Tools & Platforms | Supporting Skills
// Removed percentage displays for soft skills
function Skills() {
  const groups = [
    {
      label: "Core Data Skills",
      color: C.accent,
      items: [
        "SQL (Complex Queries, JOINs, CTEs, Window Functions)",
        "Data Cleaning & Transformation",
        "Data Analysis & Insight Generation",
        "BI Reporting & KPI Dashboards",
        "ETL Workflows",
        "Business Intelligence",
      ],
    },
    {
      label: "Tools & Platforms",
      color: C.teal,
      items: [
        "Power BI (DAX, Data Modeling, Auto-refresh)",
        "MySQL / SQL Server",
        "Python (Pandas, NumPy, Matplotlib)",
        "Excel (Pivot Tables, Advanced Formulas, Charts)",
        "Jupyter Notebook",
        "Tableau (Intermediate)",
        "Git & GitHub",
      ],
    },
    {
      label: "Supporting Skills",
      color: C.amber,
      items: [
        "Web Scraping (BeautifulSoup, Selenium)",
        "Statistical Analysis",
        "Data Visualization & Storytelling",
        "Problem Solving & Analytical Thinking",
        "Communication & Stakeholder Reporting",
        "Attention to Detail",
      ],
    },
  ];

  return (
    <section id="skills" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <span className="section-label">Technical Skills</span>
          <h2 style={{
            fontFamily: FONT_DISPLAY,
            fontSize: "clamp(28px,4.5vw,46px)",
            fontWeight: 800, letterSpacing: "-1px",
          }}>
            Skills & <span className="accent-grad">Expertise</span>
          </h2>
        </div>

        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {groups.map(g => (
            <div key={g.label} className="glass" style={{ padding: 28 }}>
              <div style={{
                fontSize: 12, fontWeight: 700, letterSpacing: "1.4px",
                textTransform: "uppercase", color: g.color,
                marginBottom: 18, fontFamily: FONT_BODY,
                paddingBottom: 12, borderBottom: `1px solid ${C.border}`,
              }}>
                {g.label}
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {g.items.map(item => (
                  <li key={item} style={{
                    display: "flex", alignItems: "flex-start", gap: 8,
                    fontSize: 13.5, color: C.textSecondary, lineHeight: 1.5,
                  }}>
                    <span aria-hidden="true" style={{ color: g.color, marginTop: 2, flexShrink: 0, fontSize: 10 }}>▶</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* MODIFIED: Removed numeric proficiency percentages (unverifiable/unrealistic for a fresher).
            Replaced with qualitative comfort levels, which are easier to defend in an interview. */}
        <div className="glass" style={{ marginTop: 24, padding: 28 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", color: C.textMuted, marginBottom: 20 }}>
            Tool Comfort Level
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
            {[
              ["SQL", "Proficient", C.accent],
              ["Excel", "Proficient", C.green],
              ["Power BI", "Working Knowledge", C.teal],
              ["Python (Pandas, NumPy)", "Working Knowledge", C.amber],
            ].map(([name, level, color]) => (
              <div key={name} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "12px 16px", borderRadius: 8,
                background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}`,
              }}>
                <span style={{ fontSize: 13, color: C.textSecondary, fontWeight: 500 }}>{name}</span>
                <span className="tag" style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}>{level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 2: PROJECTS ──────────────────────────────────────────────────────
// MODIFIED: Rewrote every project using Dataset | Tools | Analysis | Outcome
// MODIFIED: Removed fabricated metrics (e.g. "60% of delays", "70% reduction", "10,000+ reviews")
//           that cannot be backed up in an interview.
// MODIFIED: Removed invented GitHub repo links. `links.github` is left empty —
//           fill it in once a real repo exists. The link only renders if a URL is provided.
const PROJECTS = [
  {
    tag: "SQL · Data Analysis",
    tagColor: C.accent,
    icon: "✈",
    title: "Airport Flight Data Analysis",
    dataset: "Airport operational dataset — flight schedules, delays, and airline/route details",
    tools: ["SQL", "MySQL", "Joins", "Aggregation"],
    analysis: "Wrote SQL queries using joins across multiple tables, along with aggregation, filtering, and window functions, to study departure delays and compare performance across airlines and routes.",
    outcome: "Produced a structured view of delay patterns by airline and route — the kind of analysis that could support discussions on operational scheduling.",
    links: { github: "" },
  },
  {
    tag: "Python · Data Collection",
    tagColor: C.teal,
    icon: "🛍",
    title: "Myntra Customer Review Sentiment Scraper",
    dataset: "Customer reviews collected from Myntra product pages",
    tools: ["Python", "Web Scraping", "Pandas"],
    analysis: "Built a Python script to collect and organize customer review data from product pages, then cleaned and structured it for keyword and sentiment-pattern analysis.",
    outcome: "Created an organized dataset highlighting common themes in customer feedback — useful for spotting product-perception trends.",
    links: { github: "" },
  },
  {
    tag: "Power BI · Dashboards",
    tagColor: "#A78BFA",
    icon: "📊",
    title: "Sales & Performance Power BI Dashboard",
    dataset: "Sales dataset with product, region, and date dimensions",
    tools: ["Power BI", "DAX", "Data Modeling"],
    analysis: "Designed an interactive Power BI dashboard using DAX measures to track sales trends, regional performance, and product-level breakdowns, with visuals built for at-a-glance monitoring.",
    outcome: "Delivered a dashboard that makes it easier to monitor business performance trends and supports clearer reporting.",
    links: { github: "" },
  },
  {
    tag: "Excel · Operations",
    tagColor: C.amber,
    icon: "🚌",
    title: "Bus Fleet Management System (Excel)",
    dataset: "Fleet scheduling and route records for a transport operation",
    tools: ["Excel", "Formulas", "Pivot Tables", "Charts"],
    analysis: "Built an Excel-based system to manage scheduling, tracking, and reporting for transport operations, using formulas and pivot tables to organize and summarize operational data.",
    outcome: "Improved the organization and consistency of fleet records, making schedules and summary reports easier to maintain.",
    links: { github: "" },
  },
];

function ProjectCard({ project }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="glass"
      style={{
        padding: 28,
        borderColor: hover ? project.tagColor + "60" : C.border,
        transition: "border-color .25s, transform .2s",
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
        {/* GitHub link only renders if a real repo URL is provided — avoids dead/fake links */}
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

      <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 20, marginBottom: 16, lineHeight: 1.25 }}>
        {project.title}
      </h3>

      {/* Structured description */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
        <Row label="Dataset" value={project.dataset} color={project.tagColor} />
        <Row label="Analysis" value={project.analysis} color={project.tagColor} />
        <div style={{
          padding: "10px 14px", borderRadius: 8,
          background: `${project.tagColor}10`,
          borderLeft: `3px solid ${project.tagColor}`,
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1px", color: project.tagColor, marginBottom: 4, textTransform: "uppercase" }}>
            Business Outcome
          </div>
          <div style={{ fontSize: 13.5, color: C.textSecondary, lineHeight: 1.6 }}>{project.outcome}</div>
        </div>
      </div>

      {/* Tech tags */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {project.tools.map(t => (
          <span key={t} style={{
            fontSize: 11, padding: "3px 10px", borderRadius: 100,
            background: "rgba(255,255,255,0.04)", color: C.textMuted,
            border: `1px solid ${C.border}`, fontFamily: FONT_MONO,
          }}>{t}</span>
        ))}
      </div>

      {/* Dashboard screenshot placeholder — ADDED */}
      <div style={{
        marginTop: 16, padding: "10px 14px", borderRadius: 8,
        border: `1px dashed ${C.border}`,
        display: "flex", alignItems: "center", gap: 8,
        color: C.textMuted, fontSize: 12,
      }}>
        <span>🖼</span>
        <span>Add dashboard screenshot — replace this placeholder with an &lt;img&gt; tag</span>
      </div>
    </div>
  );
}

function Row({ label, value, color }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
      <span style={{
        fontSize: 10, fontWeight: 700, letterSpacing: "1px", color,
        textTransform: "uppercase", paddingTop: 3, minWidth: 62, flexShrink: 0,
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
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="section-label">Projects</span>
          <h2 style={{
            fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4.5vw,46px)",
            fontWeight: 800, letterSpacing: "-1px", marginBottom: 12,
          }}>
            Featured <span className="accent-grad">Projects</span>
          </h2>
          <p style={{ color: C.textSecondary, fontSize: 15, maxWidth: 440, margin: "0 auto" }}>
            Real-world analytical work — each project documents the dataset, methodology, and business outcome.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(460px,1fr))", gap: 20 }}>
          {PROJECTS.map((p, i) => <ProjectCard key={i} project={p} />)}
        </div>
      </div>
    </section>
  );
}

// ─── SQL Showcase (formerly "Dashboard" section — MODIFIED) ──────────────────
// MODIFIED: Renamed to "SQL Showcase"; removed fake live-tick data
// MODIFIED: Kept the SQL code block — it's effective and professional
// MODIFIED: Replaced the bar chart with a clean KPI summary table
function SQLShowcase() {
  return (
    <section id="dashboard" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="section-label">SQL Showcase</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4.5vw,46px)", fontWeight: 800, letterSpacing: "-1px" }}>
            Analytics in <span className="accent-grad">Action</span>
          </h2>
        </div>

        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 24, alignItems: "start" }}>
          {/* SQL code block — KEEP */}
          <div className="glass" style={{ padding: 28, fontFamily: FONT_MONO, fontSize: 13, overflow: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 16 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FC8181" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F6AD55" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#68D391" }} />
              <span style={{ color: C.textMuted, marginLeft: 8, fontSize: 11 }}>airport_delay_analysis.sql</span>
            </div>
            {[
              { t: "-- Rank airlines by average departure delay", c: "#475569" },
              { t: "\nSELECT", c: "#A78BFA" },
              { t: "\n  airline,", c: C.textSecondary },
              { t: "\n  COUNT(*) AS total_flights,", c: C.textSecondary },
              { t: "\n  ROUND(AVG(departure_delay), 2) AS avg_delay_min,", c: C.textSecondary },
              { t: "\n  RANK() OVER (", c: "#A78BFA" },
              { t: "ORDER BY", c: "#A78BFA" },
              { t: " AVG(departure_delay) ", c: C.textSecondary },
              { t: "DESC", c: "#A78BFA" },
              { t: ")", c: C.textPrimary },
              { t: "\n  AS delay_rank", c: C.green },
              { t: "\nFROM", c: "#A78BFA" },
              { t: " flight_operations", c: C.textSecondary },
              { t: "\nWHERE", c: "#A78BFA" },
              { t: " departure_delay > ", c: C.textSecondary },
              { t: "30", c: C.amber },
              { t: "\nGROUP BY", c: "#A78BFA" },
              { t: " airline", c: C.textSecondary },
              { t: "\nORDER BY", c: "#A78BFA" },
              { t: " delay_rank;", c: C.textSecondary },
            ].map((s, i) => (
              <span key={i} style={{ color: s.c, whiteSpace: "pre" }}>{s.t}</span>
            ))}
          </div>

          {/* MODIFIED: Removed fabricated KPIs (e.g. "200+ queries", "100K+ rows processed") —
              these were unverifiable and indefensible in an interview.
              Replaced with a list of concrete techniques used in this query. */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", color: C.textMuted, marginBottom: 4 }}>
              Techniques Demonstrated
            </div>
            {[
              { label: "Joins across tables", color: C.accent, note: "Combine related data for analysis" },
              { label: "Aggregate functions", color: C.teal, note: "COUNT, AVG to summarize delay data" },
              { label: "Window functions", color: "#A78BFA", note: "RANK() to compare airlines" },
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

// ─── SECTION 4: EDUCATION ────────────────────────────────────────────────────
// MODIFIED: Rewritten in ATS-style resume language
// MODIFIED: Coursework listed clearly; CGPA prominent
// MODIFIED: "Analytics Projects" achievement clarified
function Education() {
  // MODIFIED: Removed invented certification years — resume doesn't specify dates,
  // and a fabricated date is an easy thing for a recruiter to probe in an interview.
  const certs = [
    { name: "Data Analyst Certification", org: "Physics Wallah", color: C.accent, icon: "📊" },
    { name: "SQL for Data Science", org: "Udemy", color: C.teal, icon: "🗄" },
    { name: "Excel for Business", org: "Great Learning", color: "#A78BFA", icon: "📗" },
  ];
  return (
    <section id="education" style={{ padding: "80px 24px 100px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="section-label">Education</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4.5vw,46px)", fontWeight: 800, letterSpacing: "-1px" }}>
            Education & <span className="accent-grad">Certifications</span>
          </h2>
        </div>

        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          {/* Education */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.6px", color: C.textMuted, textTransform: "uppercase", marginBottom: 18 }}>Degree</div>
            <div className="glass" style={{ padding: 28, borderLeft: `3px solid ${C.accent}`, marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 21, marginBottom: 3 }}>
                    Bachelor of Computer Applications (BCA)
                  </div>
                  <div style={{ color: C.accent, fontWeight: 600, fontSize: 14 }}>Chandigarh University, Punjab</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ padding: "3px 10px", background: C.accentDim, color: C.accent, borderRadius: 100, fontSize: 11, marginBottom: 5 }}>
                    Aug 2023 – May 2026
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18, color: C.green }}>CGPA: 8.34 / 10</div>
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: C.textSecondary, lineHeight: 1.75, marginBottom: 14 }}>
                Full-time undergraduate program in Computer Applications with a self-directed specialization in data analytics and business intelligence. Completed multiple real-world analytical projects during coursework.
              </p>
              <div style={{ marginBottom: 6, fontSize: 11, fontWeight: 700, letterSpacing: "1.2px", color: C.textMuted, textTransform: "uppercase" }}>
                Relevant Coursework
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {["Database Management Systems", "Python Programming", "Statistics", "Business Intelligence", "Data Analytics", "Software Engineering"].map(s => (
                  <span key={s} className="tag" style={{ background: "rgba(255,255,255,0.04)", color: C.textMuted, border: `1px solid ${C.border}` }}>{s}</span>
                ))}
              </div>
            </div>

            {/* Achievements — MODIFIED: "Analytics Projects" renamed for clarity */}
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.6px", color: C.textMuted, textTransform: "uppercase", marginBottom: 14 }}>Achievements</div>
            {/* MODIFIED: Removed "Analytics Projects — Independent" card — it duplicated the
                Projects section and the "outside curriculum" framing conflicted with the
                "self-directed specialization" claim above. Kept only the two achievements
                that map directly to the resume. */}
            {[
              { icon: "🏆", title: "Inter-College Debate — 1st Place", desc: "Winner, Inter-College Debate Competition", color: C.amber },
              { icon: "🏏", title: "College Cricket League — 3rd Place", desc: "Secured 3rd position representing the college team", color: C.green },
            ].map(a => (
              <div key={a.title} className="glass" style={{ padding: 14, marginBottom: 10, display: "flex", gap: 12, alignItems: "center" }}>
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
                padding: 22, marginBottom: 14,
                borderLeft: `3px solid ${c.color}`,
                transition: "transform .2s",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateX(5px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateX(0)"}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div aria-hidden="true" style={{ fontSize: 26 }}>{c.icon}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 2 }}>{c.name}</div>
                      <div style={{ fontSize: 12, color: c.color }}>{c.org}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Currently Learning — KEEP with slight edit */}
            <div className="glass" style={{ padding: 22, marginTop: 6, background: "rgba(56,189,248,0.04)" }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Currently Learning</div>
              {[
                "Advanced DAX & Power Query (Power BI)",
                "Machine Learning with Scikit-learn",
                "Azure Data Fundamentals (DP-900)",
                "Tableau — Intermediate Level",
              ].map(s => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.textSecondary, marginBottom: 8 }}>
                  <span aria-hidden="true" style={{ color: C.accent, fontSize: 10 }}>●</span>{s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
// MODIFIED: Contact details now match the resume exactly (email, LinkedIn, location, phone).
// MODIFIED: Removed invented GitHub username — resume doesn't list one, and an empty/fake
//           GitHub link looks worse to a recruiter than no link at all. Replaced with Phone.
// MODIFIED: Removed the fake "Message Sent! I'll get back to you within 24 hours" flow —
//           the form had no backend, so that success state was a lie. The button now opens
//           a pre-filled email via mailto:, which actually works with zero setup.
// MODIFIED: Added accessible labels for all form fields.
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const inputStyle = {
    width: "100%", background: "transparent",
    border: `1px solid ${C.border}`,
    borderRadius: 8, padding: "11px 15px", color: C.textPrimary,
    fontSize: 14, outline: "none", fontFamily: FONT_BODY, marginBottom: 12,
  };

  const labelStyle = {
    display: "block", fontSize: 12, color: C.textMuted, marginBottom: 6,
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
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="section-label">Contact</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(28px,4.5vw,46px)", fontWeight: 800, letterSpacing: "-1px", marginBottom: 12 }}>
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
                { icon: "📱", label: "Phone", value: "+91 72530 45784", color: "#A78BFA", href: "tel:+917253045784" },
                { icon: "📍", label: "Location", value: "Saharanpur, Uttar Pradesh, India", color: C.amber, href: "https://www.google.com/maps/search/?api=1&query=Saharanpur,+Uttar+Pradesh,+India" },
              ].map(c => (
                <a key={c.label} href={c.href}
                  target="_blank" rel="noreferrer"
                  className="glass"
                  style={{
                    padding: 16, marginBottom: 10, display: "flex", alignItems: "center", gap: 14,
                  }}>
                  <div aria-hidden="true" style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: `${c.color}15`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                  }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 2 }}>{c.label}</div>
                    <div style={{ fontWeight: 500, color: c.color, fontSize: 13.5 }}>{c.value}</div>
                  </div>
                </a>
              ))}
            </div>
            <a href="/Simranjeet_Singh_Resume.pdf" download style={{ display: "block", textDecoration: "none" }}>
              <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                ↓ Download Resume (PDF)
              </button>
            </a>
          </div>

          <div className="glass" style={{ padding: 28 }}>
            <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Send a Message</h3>

            <label style={labelStyle} htmlFor="contact-name">Your Name</label>
            <input id="contact-name" value={name} onChange={e => setName(e.target.value)}
              placeholder="e.g. Priya Sharma" style={inputStyle}
              onFocus={e => e.target.style.borderColor = C.accent}
              onBlur={e => e.target.style.borderColor = C.border} />

            <label style={labelStyle} htmlFor="contact-email">Your Email</label>
            <input id="contact-email" type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com" style={inputStyle}
              onFocus={e => e.target.style.borderColor = C.accent}
              onBlur={e => e.target.style.borderColor = C.border} />

            <label style={labelStyle} htmlFor="contact-message">Your Message</label>
            <textarea id="contact-message" value={msg} onChange={e => setMsg(e.target.value)}
              placeholder="Let me know about the role or opportunity..." rows={4}
              style={{ ...inputStyle, resize: "vertical", marginBottom: 8 }}
              onFocus={e => e.target.style.borderColor = C.accent}
              onBlur={e => e.target.style.borderColor = C.border} />

            <p style={{ fontSize: 11.5, color: C.textMuted, marginBottom: 16, lineHeight: 1.5 }}>
              This opens your email app with the message pre-filled — nothing is sent automatically.
            </p>

            <button className="btn-primary"
              style={{
                width: "100%", justifyContent: "center",
                opacity: (!name || !email || !msg) ? 0.5 : 1,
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
        paddingTop: 28, borderTop: `1px solid ${C.border}`,
        display: "flex", justifyContent: "space-between",
        alignItems: "center", flexWrap: "wrap", gap: 12,
      }}>
        <div style={{
          fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 16,
          background: `linear-gradient(135deg,${C.accent},${C.teal})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>Simranjeet Singh</div>
        <div style={{ fontSize: 12, color: C.textMuted }}>
          BCA Student · Data Analyst · SQL · Power BI · Python
        </div>
        <div style={{ fontSize: 12, color: C.textMuted }}>© 2026</div>
      </div>
    </section>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
// MODIFIED: Removed <AIAssistant/> and <Particles/> — not relevant for recruiter portfolio
// MODIFIED: Section order optimized for recruiter journey:
//   Hero → Summary → About → Skills → Projects → SQL Showcase → Education → Contact
// MODIFIED: AmbientOrbs kept (subtle, non-distracting)
function AmbientOrbs() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "8%", left: "3%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle,rgba(56,189,248,0.05) 0%,transparent 70%)" }} />
      <div style={{ position: "absolute", top: "55%", right: "4%", width: 340, height: 340, borderRadius: "50%", background: "radial-gradient(circle,rgba(45,212,191,0.04) 0%,transparent 70%)" }} />
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("hero");

  // ADDED: Basic SEO — sets page title and meta description so the portfolio
  // shows up correctly when shared as a link or indexed by search engines.
  useEffect(() => {
    document.title = "Simranjeet Singh — Data Analyst Portfolio | SQL, Power BI, Python, Excel";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "Portfolio of Simranjeet Singh, a final-year BCA student skilled in SQL, Power BI, Python, and Excel — showcasing data analysis, BI dashboard, and reporting projects."
    );
  }, []);

  useEffect(() => {
    const sections = ["about", "skills", "projects", "dashboard", "education", "contact"];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: .4 });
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
