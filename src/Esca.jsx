"use client"
import { useState, useEffect, useRef } from "react";

// Inject Google Fonts + keyframes
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Bebas+Neue&family=Barlow:wght@300;400;500;600;700&family=Barlow+Condensed:wght@400;700;900&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --earth: #1a1208;
      --dirt: #3d2b1f;
      --amber: #f5a623;
      --steel: #c8c8c8;
      --rust: #b84a0c;
      --sky: #4a90d9;
      --lime: #a8cc1c;
    }

    html { scroll-behavior: smooth; }
    body { background: var(--earth); color: white; font-family: 'Barlow', sans-serif; overflow-x: hidden; cursor: none; }

    /* Custom cursor */
    .cursor { position: fixed; width: 14px; height: 14px; background: var(--amber); border-radius: 50%; pointer-events: none; z-index: 9999; transform: translate(-50%,-50%); transition: transform 0.1s, width 0.2s, height 0.2s; mix-blend-mode: difference; }
    .cursor-ring { position: fixed; width: 36px; height: 36px; border: 2px solid var(--amber); border-radius: 50%; pointer-events: none; z-index: 9998; transform: translate(-50%,-50%); transition: all 0.15s ease; }
    body:hover .cursor-ring { opacity: 1; }

    /* Noise overlay */
    body::before {
      content: '';
      position: fixed; inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
      pointer-events: none; z-index: 9990; opacity: 0.35;
    }

    @keyframes fadeUp { from { opacity: 0; transform: translateY(60px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideRight { from { transform: scaleX(0); } to { transform: scaleX(1); } }
    @keyframes crawl { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @keyframes dig { 0%,100% { transform: rotate(-15deg) translateY(0); } 50% { transform: rotate(5deg) translateY(8px); } }
    @keyframes pulse-amber { 0%,100% { box-shadow: 0 0 0 0 rgba(245,166,35,0.4); } 50% { box-shadow: 0 0 0 20px rgba(245,166,35,0); } }
    @keyframes truck { from { transform: translateX(-120%); } to { transform: translateX(120vw); } }
    @keyframes countUp { from { opacity: 0; transform: scale(0.5); } to { opacity: 1; transform: scale(1); } }
    @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
    @keyframes groundShake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } }
    @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
    @keyframes revealText { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0% 0 0); } }
    @keyframes borderRun { 0% { background-position: 0% 0%; } 100% { background-position: 200% 0%; } }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

    .animate-fadeUp { animation: fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) both; }
    .animate-fadeIn { animation: fadeIn 1s ease both; }
    .animate-truck { animation: truck 8s linear infinite; }
    .animate-dig { animation: dig 2s ease-in-out infinite; }
    .animate-float { animation: float 4s ease-in-out infinite; }
    .animate-shimmer { background: linear-gradient(90deg, var(--amber) 0%, #fff5d4 50%, var(--amber) 100%); background-size: 200% auto; animation: shimmer 2s linear infinite; -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .animate-pulse-amber { animation: pulse-amber 2s infinite; }
    .animate-spin { animation: spin 20s linear infinite; }

    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.2s; }
    .delay-3 { animation-delay: 0.3s; }
    .delay-4 { animation-delay: 0.4s; }
    .delay-5 { animation-delay: 0.5s; }
    .delay-6 { animation-delay: 0.7s; }
    .delay-7 { animation-delay: 0.9s; }

    .font-display { font-family: 'Bebas Neue', sans-serif; }
    .font-black { font-family: 'Black Han Sans', sans-serif; }
    .font-condensed { font-family: 'Barlow Condensed', sans-serif; }

    .text-amber { color: var(--amber); }
    .text-rust { color: var(--rust); }
    .text-steel { color: var(--steel); }
    .text-sky { color: var(--sky); }
    .text-lime { color: var(--lime); }

    .bg-earth { background-color: var(--earth); }
    .bg-dirt { background-color: var(--dirt); }
    .bg-amber { background-color: var(--amber); }
    .bg-rust { background-color: var(--rust); }

    /* Scrolling ticker */
    .ticker-wrap { overflow: hidden; background: var(--amber); }
    .ticker-inner { display: flex; width: max-content; animation: crawl 20s linear infinite; }
    .ticker-inner:hover { animation-play-state: paused; }

    /* Diagonal section divider */
    .clip-diag { clip-path: polygon(0 5%, 100% 0, 100% 95%, 0 100%); }
    .clip-diag-rev { clip-path: polygon(0 0, 100% 5%, 100% 100%, 0 95%); }

    /* Service card hover */
    .service-card { transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease; }
    .service-card:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 30px 60px rgba(0,0,0,0.5), 0 0 0 1px var(--amber); }
    .service-card:hover .service-icon { animation: dig 0.6s ease-in-out; }

    /* Magnetic button */
    .btn-mag { position: relative; overflow: hidden; transition: transform 0.3s ease; }
    .btn-mag::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, var(--rust), var(--amber)); transform: translateX(-100%); transition: transform 0.4s cubic-bezier(0.16,1,0.3,1); z-index: 0; }
    .btn-mag:hover::before { transform: translateX(0); }
    .btn-mag:hover { transform: scale(1.05) translateY(-2px); box-shadow: 0 20px 40px rgba(245,166,35,0.4); }
    .btn-mag span { position: relative; z-index: 1; }

    /* Nav underline */
    .nav-link { position: relative; }
    .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 2px; background: var(--amber); transition: width 0.3s ease; }
    .nav-link:hover::after { width: 100%; }

    /* Reveal on scroll */
    .reveal { opacity: 0; transform: translateY(50px); transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1); }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .reveal-left { opacity: 0; transform: translateX(-60px); transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1); }
    .reveal-left.visible { opacity: 1; transform: translateX(0); }
    .reveal-right { opacity: 0; transform: translateX(60px); transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1); }
    .reveal-right.visible { opacity: 1; transform: translateX(0); }
    .reveal-scale { opacity: 0; transform: scale(0.8); transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1); }
    .reveal-scale.visible { opacity: 1; transform: scale(1); }

    /* Grid lines background */
    .grid-bg { background-image: linear-gradient(rgba(245,166,35,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.04) 1px, transparent 1px); background-size: 60px 60px; }

    /* Image overlay on hover */
    .img-hover { overflow: hidden; }
    .img-hover img { transition: transform 0.7s cubic-bezier(0.16,1,0.3,1); }
    .img-hover:hover img { transform: scale(1.08); }
    .img-hover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(245,166,35,0.15), transparent); opacity: 0; transition: opacity 0.4s ease; }
    .img-hover:hover::after { opacity: 1; }

    /* Stripe accent */
    .stripe { background: repeating-linear-gradient(-45deg, var(--amber), var(--amber) 4px, transparent 4px, transparent 14px); }

    /* Number counter */
    .stat-num { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3rem, 8vw, 6rem); line-height: 1; }

    /* Hero text size */
    .hero-title { font-size: clamp(4rem, 15vw, 12rem); line-height: 0.88; }
    .hero-sub { font-size: clamp(1rem, 3vw, 1.8rem); }

    /* Horizontal scroll */
    .scroll-x { overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none; }
    .scroll-x::-webkit-scrollbar { display: none; }

    /* Form styles */
    input, textarea, select { background: rgba(255,255,255,0.05); border: 1px solid rgba(245,166,35,0.3); color: white; padding: 14px 18px; width: 100%; font-family: 'Barlow', sans-serif; font-size: 1rem; outline: none; transition: border-color 0.3s, background 0.3s; }
    input:focus, textarea:focus { border-color: var(--amber); background: rgba(245,166,35,0.08); }
    input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.35); }
    label { font-family: 'Barlow Condensed', sans-serif; font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--amber); display: block; margin-bottom: 6px; }

    /* Mobile nav */
    .mobile-menu { transform: translateX(100%); transition: transform 0.4s cubic-bezier(0.16,1,0.3,1); }
    .mobile-menu.open { transform: translateX(0); }

    /* Progress bar */
    .progress-bar { position: fixed; top: 0; left: 0; height: 3px; background: linear-gradient(90deg, var(--rust), var(--amber)); z-index: 9999; transition: width 0.1s; }

    /* Excavator animation in hero */
    .excavator-arm { transform-origin: 80% 40%; }

    @media (max-width: 768px) {
      .hero-title { font-size: clamp(3rem, 18vw, 6rem); }
    }
  `}</style>
);

// Images from uploads (base64 shown as src references)
const IMG = {
  truck: "/1775820542677_image.png",
  excavator: "/1775820559360_image.jpg",
  septic: "/1775820599481_image.png",
  pond: "/1775820609906_image.png",
  demolation: "/demolition_480529037_1088076153119867_5856451900660448390_n.jpg",
  erosion: "/erosion_480851784_1088075816453234_8013219250120812386_n.jpg",
  wetland: "/wetland_480577541_1088076156453200_5052639007550813962_n.jpg",
  snow_plowing: "/snow_51064622_366191027505385_6540029323905073152_n.jpg",
};

// Custom cursor
function Cursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) { cursorRef.current.style.left = e.clientX + "px"; cursorRef.current.style.top = e.clientY + "px"; }
      if (ringRef.current) { ringRef.current.style.left = e.clientX + "px"; ringRef.current.style.top = e.clientY + "px"; }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

// Scroll progress bar
function ProgressBar() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const handler = () => {
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setWidth(pct);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return <div className="progress-bar" style={{ width: width + "%" }} />;
}

// Reveal on scroll hook
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// Animated counter
function Counter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = end / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// Ticker bar
function Ticker() {
  const items = ["EXCAVATION", "SEPTIC SYSTEMS", "POND CONSTRUCTION", "HYDRO-MULCHING", "DEMOLITION", "SNOW PLOWING", "WETLAND DELINEATION", "AGGREGATE SUPPLY", "EROSION CONTROL"];
  return (
    <div className="ticker-wrap py-3 relative z-10" style={{ marginTop: "72px" }}>
      <div className="ticker-inner">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="font-condensed font-bold text-sm tracking-widest text-earth px-8 uppercase flex items-center gap-4">
            {item} <span className="text-rust opacity-60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// Navbar
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = ["Services", "Projects", "About", "Contact"];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(26,18,8,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(245,166,35,0.15)" : "none",
        transition: "all 0.4s ease", padding: "0 2rem"
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          <a href="#home" style={{ textDecoration: "none" }}>
            <div className="font-display" style={{ fontSize: "1.8rem", color: "var(--amber)", letterSpacing: "0.05em", lineHeight: 1 }}>
              LOGAN'S<br />
              <span style={{ color: "white", fontSize: "0.9rem", letterSpacing: "0.4em", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}>EXCAVATING</span>
            </div>
          </a>

          <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }} className="hidden-mobile">
            {links.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="nav-link font-condensed"
                style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none", fontSize: "0.85rem", letterSpacing: "0.15em", fontWeight: 700, textTransform: "uppercase" }}>
                {link}
              </a>
            ))}
            <a href="tel:3204696128" className="btn-mag font-condensed"
              style={{ border: "2px solid var(--amber)", color: "var(--amber)", padding: "10px 24px", textDecoration: "none", fontSize: "0.85rem", letterSpacing: "0.15em", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
              <span>📞 (320) 469-6128</span>
            </a>
          </div>

          <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", color: "var(--amber)", cursor: "none", fontSize: "1.5rem", display: "none" }} className="show-mobile">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${open ? "open" : ""}`} style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: "80vw", maxWidth: 360,
        background: "var(--dirt)", zIndex: 999, padding: "6rem 2rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem"
      }}>
        {links.map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)} className="font-display"
            style={{ color: "white", textDecoration: "none", fontSize: "2.5rem", letterSpacing: "0.08em", borderBottom: "1px solid rgba(245,166,35,0.2)", paddingBottom: "1rem" }}>
            {link}
          </a>
        ))}
        <a href="tel:3204696128" style={{ color: "var(--amber)", fontSize: "1.2rem", fontFamily: "'Barlow Condensed'", fontWeight: 700 }}>📞 (320) 469-6128</a>
      </div>

      <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } .show-mobile { display: block !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
      `}</style>
    </>
  );
}

// Hero section
function Hero() {
  return (
    <section id="home" style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "flex-end", overflow: "hidden", paddingBottom: "6rem" }}>
      {/* Background image */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img src={IMG.pond} alt="Excavation site" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(26,18,8,0.92) 0%, rgba(26,18,8,0.6) 50%, rgba(26,18,8,0.85) 100%)" }} />
      </div>

      {/* Diagonal stripe accent */}
      <div className="stripe" style={{ position: "absolute", top: 0, right: 0, width: "40%", height: "6px", zIndex: 2, opacity: 0.8 }} />

      {/* Geometric accent shapes */}
      <div style={{ position: "absolute", top: "15%", right: "8%", width: 200, height: 200, border: "1px solid rgba(245,166,35,0.2)", transform: "rotate(45deg)", zIndex: 1 }} className="animate-float" />
      <div style={{ position: "absolute", top: "20%", right: "12%", width: 120, height: 120, border: "1px solid rgba(245,166,35,0.1)", transform: "rotate(30deg)", zIndex: 1 }} />

      {/* Est. badge */}
      <div className="animate-spin" style={{
        position: "absolute", top: "25%", right: "10%", zIndex: 3,
        width: 120, height: 120
      }}>
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%" }}>
          <defs><path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
          <text fontSize="10" fill="rgba(245,166,35,0.6)" fontFamily="'Barlow Condensed'" fontWeight="700" letterSpacing="4">
            <textPath href="#circle">MINNESOTA • EXCAVATING • SINCE 1950s •</textPath>
          </text>
        </svg>
      </div>

      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1400, margin: "0 auto", padding: "0 2rem" }}>
        <p className="animate-fadeUp delay-1 font-condensed" style={{ color: "var(--amber)", letterSpacing: "0.35em", fontSize: "0.8rem", marginBottom: "1rem", fontWeight: 700, textTransform: "uppercase" }}>
          ▶ Third Generation • Milaca, Minnesota
        </p>

        <h1 className="hero-title font-display animate-fadeUp delay-2" style={{ color: "white", marginBottom: "1.5rem" }}>
          WE MOVE<br />
          <span className="animate-shimmer">THE EARTH.</span>
        </h1>

        <p className="hero-sub animate-fadeUp delay-3" style={{ color: "rgba(255,255,255,0.65)", maxWidth: 500, lineHeight: 1.6, marginBottom: "2.5rem", fontWeight: 300 }}>
          Full-service excavating, septic systems, pond construction, and aggregate supply — built on decades of Minnesota grit.
        </p>

        <div className="animate-fadeUp delay-4" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a href="#contact" className="btn-mag font-condensed animate-pulse-amber"
            style={{ background: "var(--amber)", color: "var(--earth)", padding: "16px 40px", textDecoration: "none", fontSize: "0.9rem", letterSpacing: "0.2em", fontWeight: 900, textTransform: "uppercase", display: "inline-block" }}>
            <span>GET A FREE QUOTE</span>
          </a>
          <a href="#services" className="btn-mag font-condensed"
            style={{ border: "2px solid rgba(255,255,255,0.4)", color: "white", padding: "16px 40px", textDecoration: "none", fontSize: "0.9rem", letterSpacing: "0.2em", fontWeight: 700, textTransform: "uppercase" }}>
            <span>OUR SERVICES</span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fadeUp delay-7" style={{ position: "absolute", right: "2rem", bottom: "-3rem", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <span className="font-condensed" style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "rgba(255,255,255,0.4)", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>SCROLL</span>
          <div style={{ width: 1, height: 60, background: "linear-gradient(to bottom, rgba(245,166,35,0.8), transparent)" }} />
        </div>
      </div>
    </section>
  );
}

// Ticker below hero
function StatsBanner() {
  const stats = [
    { num: 30, suffix: "+", label: "Years in Business" },
    { num: 500, suffix: "+", label: "Projects Completed" },
    { num: 3, suffix: "rd", label: "Generation Family Business" },
    { num: 100, suffix: "%", label: "Minnesota Proud" },
  ];

  return (
    <section style={{ background: "var(--dirt)", padding: "4rem 2rem", borderTop: "2px solid rgba(245,166,35,0.15)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "3rem", textAlign: "center" }}>
        {stats.map((s, i) => (
          <div key={i} className="reveal-scale" style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="stat-num text-amber">
              <Counter end={s.num} suffix={s.suffix} />
            </div>
            <div className="font-condensed" style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 8 }}>
              {s.label}
            </div>
            <div style={{ width: 40, height: 2, background: "var(--amber)", margin: "12px auto 0", opacity: 0.5 }} />
          </div>
        ))}
      </div>
    </section>
  );
}

// Services
function Services() {
  const services = [
    { icon: "⛏️", title: "Excavation", desc: "Land clearing, site preparation, grading, and precision earthwork for residential and commercial projects across Central Minnesota.", img: IMG.excavator },
    { icon: "🚛", title: "Aggregate Supply", desc: "Sand, gravel, topsoil, and fill material delivered right to your job site. Quality aggregate products sourced locally.", img: IMG.truck },
    { icon: "🔧", title: "Septic Systems", desc: "Full septic system design, installation, inspection and compliance. Licensed and experienced technicians ensuring proper installation.", img: IMG.septic },
    { icon: "💧", title: "Pond Construction", desc: "Custom pond excavation and shoreline work. From small decorative ponds to large retention basins.", img: IMG.pond },
    { icon: "🌱", title: "Hydro-Mulching", desc: "Erosion control and revegetation services using hydro-mulching techniques to protect your land after excavation work.", img: IMG.erosion },
    { icon: "🏗️", title: "Demolition", desc: "Safe and efficient structure demolition and site clearance. We handle everything from small outbuildings to larger structures.", img: IMG.demolation },
    { icon: "❄️", title: "Snow Plowing", desc: "Commercial and residential snow removal services throughout the Milaca, MN area. Keep your property safe all winter.", img: IMG.snow_plowing },
    { icon: "🌿", title: "Wetland Services", desc: "Wetland delineation, regulatory approvals, and compliance assistance for projects near sensitive water areas.", img: IMG.wetland },
  ];

  return (
    <section id="services" style={{ background: "var(--earth)", padding: "8rem 2rem", position: "relative", overflow: "hidden" }} className="grid-bg">
      {/* Decorative element */}
      <div style={{ position: "absolute", left: -100, top: "50%", width: 400, height: 400, border: "1px solid rgba(245,166,35,0.06)", borderRadius: "50%", transform: "translateY(-50%)" }} />

      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ marginBottom: "5rem" }}>
          <p className="reveal font-condensed" style={{ color: "var(--amber)", letterSpacing: "0.35em", fontSize: "0.75rem", textTransform: "uppercase", marginBottom: "1rem" }}>
            ▶ What We Do
          </p>
          <h2 className="reveal font-display" style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.9, color: "white" }}>
            BUILT TO<br />HANDLE IT ALL
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "1.5rem" }}>
            <div className="reveal" style={{ width: 80, height: 2, background: "var(--amber)" }} />
            <p className="reveal" style={{ color: "rgba(255,255,255,0.5)", fontSize: "1rem", maxWidth: 400, lineHeight: 1.6 }}>
              From first dig to final grade, Logan's Excavating handles every phase of your project.
            </p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5px", background: "rgba(245,166,35,0.1)" }}>
          {services.map((s, i) => (
            <div key={i} className="service-card reveal" style={{
              background: "var(--earth)", padding: "2.5rem 2rem", position: "relative", overflow: "hidden",
              transitionDelay: `${(i % 4) * 0.1}s`, cursor: "none"
            }}>
              {s.img && (
                <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                  <img src={s.img} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.08, transition: "opacity 0.4s, transform 0.6s", transform: "scale(1.1)" }} />
                </div>
              )}
              <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "3px", background: "linear-gradient(90deg, var(--rust), var(--amber))", transform: "scaleX(0)", transformOrigin: "left", transition: "transform 0.4s ease" }} className="hover-line" />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div className="service-icon" style={{ fontSize: "2.5rem", marginBottom: "1.2rem" }}>{s.icon}</div>
                <h3 className="font-condensed" style={{ fontSize: "1.4rem", fontWeight: 900, letterSpacing: "0.05em", color: "white", marginBottom: "0.8rem", textTransform: "uppercase" }}>{s.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", lineHeight: 1.7, fontWeight: 300 }}>{s.desc}</p>
                <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", gap: 8, color: "var(--amber)", fontSize: "0.75rem", fontFamily: "'Barlow Condensed'", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  Learn More <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`.service-card:hover .hover-line { transform: scaleX(1) !important; } .service-card:hover img { opacity: 0.18 !important; transform: scale(1) !important; }`}</style>
    </section>
  );
}

// About
function About() {
  return (
    <section id="about" style={{ background: "var(--dirt)", padding: "8rem 2rem", overflow: "hidden" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        {/* Image collage left */}
        <div style={{ position: "relative" }} className="reveal-left">
          <div className="img-hover" style={{ position: "relative", aspectRatio: "4/5", overflow: "hidden" }}>
            <img src={IMG.excavator} alt="Excavator at work" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,18,8,0.6), transparent 50%)" }} />
          </div>
          {/* Floating card */}
          <div style={{ position: "absolute", bottom: -30, right: -30, background: "var(--amber)", padding: "2rem", width: 200, zIndex: 2 }}>
            <div className="font-display" style={{ fontSize: "4rem", color: "var(--earth)", lineHeight: 1 }}>3RD</div>
            <div className="font-condensed" style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(26,18,8,0.7)", fontWeight: 700 }}>Generation<br />Family Business</div>
          </div>
          {/* Small secondary image */}
          <div className="img-hover" style={{ position: "absolute", top: -20, right: -20, width: 160, height: 160, overflow: "hidden", border: "4px solid var(--earth)" }}>
            <img src={IMG.septic} alt="Septic install" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          {/* Corner accent */}
          <div className="stripe" style={{ position: "absolute", bottom: 0, left: 0, width: 60, height: 60, zIndex: 3, opacity: 0.7 }} />
        </div>

        {/* Text right */}
        <div className="reveal-right">
          <p className="font-condensed" style={{ color: "var(--amber)", letterSpacing: "0.35em", fontSize: "0.75rem", textTransform: "uppercase", marginBottom: "1rem" }}>
            ▶ Our Story
          </p>
          <h2 className="font-display" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: 0.92, color: "white", marginBottom: "2rem" }}>
            MINNESOTA<br />EARTH, MOVED<br />
            <span style={{ color: "var(--amber)" }}>WITH PRIDE.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "1.5rem", fontWeight: 300 }}>
            Logan's Excavating is a third-generation small business rooted in Milaca, Minnesota. We've been moving earth and building the infrastructure that Central Minnesota communities depend on for decades.
          </p>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "2.5rem", fontWeight: 300 }}>
            From septic systems to pond construction, from hydro-mulching to aggregate delivery — we bring the same family-owned dedication and local expertise to every single job, no matter the size.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "2.5rem" }}>
            {["Licensed & Insured", "Family Owned", "Local Expertise", "Free Estimates"].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.7)", fontSize: "0.9rem" }}>
                <span style={{ color: "var(--amber)", fontSize: "0.75rem" }}>✦</span>
                <span className="font-condensed" style={{ fontWeight: 700, letterSpacing: "0.05em" }}>{item}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="tel:3204696128" className="btn-mag font-condensed"
              style={{ background: "var(--rust)", color: "white", padding: "14px 32px", textDecoration: "none", fontSize: "0.85rem", letterSpacing: "0.2em", fontWeight: 900, textTransform: "uppercase" }}>
              <span>CALL NOW</span>
            </a>
            <a href="https://www.facebook.com/Logans-Excavating-291589474965541/" target="_blank" rel="noopener noreferrer" className="btn-mag font-condensed"
              style={{ border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.7)", padding: "14px 32px", textDecoration: "none", fontSize: "0.85rem", letterSpacing: "0.2em", fontWeight: 700, textTransform: "uppercase" }}>
              <span>FACEBOOK</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 768px) { #about > div { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// Projects gallery
function Projects() {
  const projects = [
    { img: IMG.truck, title: "Aggregate Delivery", desc: "Milaca, MN", tag: "Aggregate" },
    { img: IMG.excavator, title: "Site Excavation", desc: "Central Minnesota", tag: "Excavation" },
    { img: IMG.septic, title: "Septic System Install", desc: "Residential Property", tag: "Septic" },
    { img: IMG.pond, title: "Pond Construction", desc: "Mille Lacs County", tag: "Waterwork" },
  ];

  return (
    <section id="projects" style={{ background: "var(--earth)", padding: "8rem 2rem", overflow: "hidden" }} className="grid-bg">
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <p className="reveal font-condensed" style={{ color: "var(--amber)", letterSpacing: "0.35em", fontSize: "0.75rem", textTransform: "uppercase", marginBottom: "1rem" }}>▶ Recent Work</p>
            <h2 className="reveal font-display" style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.9, color: "white" }}>
              PROJECTS<br />IN THE FIELD
            </h2>
          </div>
          <a href="#contact" className="reveal btn-mag font-condensed"
            style={{ border: "1px solid rgba(245,166,35,0.4)", color: "var(--amber)", padding: "12px 28px", textDecoration: "none", fontSize: "0.8rem", letterSpacing: "0.2em", fontWeight: 700, textTransform: "uppercase", alignSelf: "center" }}>
            <span>START YOUR PROJECT →</span>
          </a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "300px 300px", gap: "4px" }}>
          {projects.map((p, i) => (
            <div key={i} className="img-hover reveal" style={{
              position: "relative", overflow: "hidden", cursor: "none",
              gridRow: i === 0 ? "1 / 3" : "auto",
              transitionDelay: `${i * 0.1}s`
            }}>
              <img src={p.img} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,18,8,0.9) 0%, transparent 50%)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, padding: "1.5rem" }}>
                <span style={{ background: "var(--amber)", color: "var(--earth)", padding: "3px 10px", fontSize: "0.65rem", fontFamily: "'Barlow Condensed'", fontWeight: 900, letterSpacing: "0.15em", textTransform: "uppercase", display: "inline-block", marginBottom: 8 }}>{p.tag}</span>
                <h3 className="font-condensed" style={{ color: "white", fontSize: i === 0 ? "1.8rem" : "1.2rem", fontWeight: 900, letterSpacing: "0.03em", textTransform: "uppercase", marginBottom: 4 }}>{p.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem" }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 768px) { #projects > div > div:last-child { grid-template-columns: 1fr !important; grid-template-rows: auto !important; } #projects > div > div:last-child > div { min-height: 250px; grid-row: auto !important; } }`}</style>
    </section>
  );
}

// Animated truck belt
function TruckBelt() {
  return (
    <div style={{ background: "var(--rust)", overflow: "hidden", padding: "3rem 0", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center" }}>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", width: "100%" }} />
      </div>
      <div className="animate-truck" style={{ display: "flex", gap: "3rem", alignItems: "center", whiteSpace: "nowrap" }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "3rem" }}>
            <span style={{ fontSize: "4rem" }}>🚛</span>
            <span className="font-display" style={{ fontSize: "2.5rem", color: "rgba(255,255,255,0.15)", letterSpacing: "0.1em" }}>LOGAN'S EXCAVATING</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Contact
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true);
    }
  };

  return (
    <section id="contact" style={{ background: "var(--earth)", padding: "8rem 2rem", position: "relative", overflow: "hidden" }} className="grid-bg">
      {/* BG accent */}
      <div style={{ position: "absolute", right: -200, top: "50%", width: 600, height: 600, border: "1px solid rgba(245,166,35,0.05)", borderRadius: "50%", transform: "translateY(-50%)" }} />

      <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start" }}>
        {/* Left info */}
        <div className="reveal-left">
          <p className="font-condensed" style={{ color: "var(--amber)", letterSpacing: "0.35em", fontSize: "0.75rem", textTransform: "uppercase", marginBottom: "1rem" }}>▶ Let's Work Together</p>
          <h2 className="font-display" style={{ fontSize: "clamp(3rem, 6vw, 5rem)", lineHeight: 0.9, color: "white", marginBottom: "2rem" }}>
            READY TO<br />BREAK GROUND?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "1rem", lineHeight: 1.8, fontWeight: 300, marginBottom: "3rem" }}>
            Whether you're planning a small residential project or a large commercial excavation, Logan's is ready to help. Call us or fill out the form for a free estimate.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {[
              { icon: "📍", label: "Address", val: "16239 130th Avenue, Milaca, MN 56353" },
              { icon: "📞", label: "Phone", val: "(320) 469-6128", href: "tel:3204696128" },
              { icon: "✉️", label: "Email", val: "Logan@LogansExcavating.com", href: "mailto:Logan@LogansExcavating.com" },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, background: "rgba(245,166,35,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div className="font-condensed" style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>{c.label}</div>
                  {c.href
                    ? <a href={c.href} style={{ color: "white", textDecoration: "none", fontSize: "1rem", fontWeight: 500, transition: "color 0.3s" }} onMouseOver={e => e.target.style.color = "var(--amber)"} onMouseOut={e => e.target.style.color = "white"}>{c.val}</a>
                    : <span style={{ color: "white", fontSize: "0.95rem", fontWeight: 400 }}>{c.val}</span>
                  }
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "3rem", padding: "1.5rem", background: "rgba(245,166,35,0.05)", borderLeft: "3px solid var(--amber)" }}>
            <p className="font-condensed" style={{ color: "var(--amber)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Service Area</p>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", lineHeight: 1.6 }}>Milaca, Mille Lacs County, and throughout Central Minnesota</p>
          </div>
        </div>

        {/* Form right */}
        <div className="reveal-right">
          {sent ? (
            <div style={{ padding: "4rem 2rem", textAlign: "center", border: "1px solid rgba(245,166,35,0.2)", background: "rgba(245,166,35,0.05)" }}>
              <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>✅</div>
              <h3 className="font-display" style={{ fontSize: "2.5rem", color: "var(--amber)", marginBottom: "1rem" }}>MESSAGE SENT!</h3>
              <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>Thanks for reaching out! Logan's team will get back to you soon with your free estimate.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label>Full Name *</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Smith" />
                </div>
                <div>
                  <label>Phone Number</label>
                  <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(320) 000-0000" />
                </div>
              </div>
              <div>
                <label>Email Address *</label>
                <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" type="email" />
              </div>
              <div>
                <label>Service Needed</label>
                <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(245,166,35,0.3)", color: "rgba(255,255,255,0.8)", padding: "14px 18px", width: "100%", fontSize: "1rem", outline: "none" }}>
                  <option value="" style={{ background: "#1a1208" }}>Select a service...</option>
                  {["Excavation", "Aggregate Supply", "Septic System", "Pond Construction", "Hydro-Mulching", "Demolition", "Snow Plowing", "Wetland Services", "Other"].map(s => (
                    <option key={s} value={s} style={{ background: "#1a1208" }}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label>Project Details *</label>
                <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Describe your project, timeline, and location..." rows={5} style={{ resize: "vertical" }} />
              </div>
              <button onClick={handleSubmit} className="btn-mag font-condensed"
                style={{ background: "var(--amber)", color: "var(--earth)", padding: "18px 40px", border: "none", fontSize: "0.9rem", letterSpacing: "0.2em", fontWeight: 900, textTransform: "uppercase", cursor: "none", width: "100%" }}>
                <span>SEND REQUEST FOR FREE QUOTE →</span>
              </button>
              <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", textAlign: "center", letterSpacing: "0.05em" }}>We typically respond within 24 hours</p>
            </div>
          )}
        </div>
      </div>

      <style>{`@media (max-width: 768px) { #contact > div { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer style={{ background: "#0d0a04", padding: "4rem 2rem 2rem", borderTop: "1px solid rgba(245,166,35,0.1)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "4rem", marginBottom: "4rem" }}>
          <div>
            <div className="font-display" style={{ fontSize: "2.5rem", color: "var(--amber)", letterSpacing: "0.05em", marginBottom: "1rem" }}>
              LOGAN'S<br />
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "1rem", fontFamily: "'Barlow Condensed'", fontWeight: 700, letterSpacing: "0.4em" }}>EXCAVATING</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.9rem", lineHeight: 1.8, maxWidth: 320, fontWeight: 300 }}>
              Third-generation excavating company proudly serving Milaca, Minnesota and Central MN. Moving earth the right way, every time.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
              <a href="https://www.facebook.com/Logans-Excavating-291589474965541/" target="_blank" rel="noopener noreferrer"
                style={{ width: 36, height: 36, border: "1px solid rgba(245,166,35,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.9rem", transition: "all 0.3s" }}
                onMouseOver={e => { e.currentTarget.style.borderColor = "var(--amber)"; e.currentTarget.style.color = "var(--amber)"; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(245,166,35,0.3)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}>
                f
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-condensed" style={{ color: "var(--amber)", fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Services</h4>
            {["Excavation", "Aggregate Supply", "Septic Systems", "Pond Construction", "Hydro-Mulching", "Demolition", "Snow Plowing"].map(s => (
              <a key={s} href="#services" style={{ display: "block", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: "0.85rem", marginBottom: "0.75rem", fontWeight: 300, transition: "color 0.2s" }}
                onMouseOver={e => e.target.style.color = "white"} onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.4)"}>{s}</a>
            ))}
          </div>

          <div>
            <h4 className="font-condensed" style={{ color: "var(--amber)", fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Contact</h4>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", lineHeight: 2, fontWeight: 300 }}>
              16239 130th Ave<br />Milaca, MN 56353<br /><br />
              <a href="tel:3204696128" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>(320) 469-6128</a><br />
              <a href="mailto:Logan@LogansExcavating.com" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", wordBreak: "break-all" }}>Logan@LogansExcavating.com</a>
            </p>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.75rem", letterSpacing: "0.1em" }}>© 2024 Logan's Excavating LLC. All rights reserved. Milaca, Minnesota.</p>
          <p style={{ color: "rgba(255,255,255,0.15)", fontSize: "0.7rem" }}>Licensed & Insured • Serving Central MN</p>
        </div>
      </div>
      <style>{`@media (max-width: 768px) { footer > div > div:first-child { grid-template-columns: 1fr !important; } }`}</style>
    </footer>
  );
}

export default function Escavation() {
  useReveal();

  return (
    <>
      <GlobalStyles />
      <Cursor />
      <ProgressBar />
      <Navbar />
      <Ticker />
      <Hero />
      <StatsBanner />
      <Services />
      <About />
      <Projects />
      <TruckBelt />
      <Contact />
      <Footer />
    </>
  );
}