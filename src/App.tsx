import { useState, useEffect, useRef } from "react"

// ── Data ──────────────────────────────────────────────────────────────────────
const REFERENCES = [
  { year: 2012, client: "Avant Projet Cabinet d'Architecture", building: "ECOBANK R+2 Vlavo / R+1 Batcho", lots: "Menuiserie Alu-Vitrerie, Cloisons Amovibles" },
  { year: 2013, client: "Dyjesck S.A", building: "7 agences BGFI Bank Bénin", lots: "Menuiserie Alu-Vitrerie, Cloisons Amovibles" },
  { year: 2017, client: "SOGEA SATOM BF", building: "Siège SO.SA", lots: "Cloison BA13, Cloison amovible, Faux plafonds" },
  { year: 2017, client: "SOGEA SATOM Bénin", building: "Siège Bolloré TB R+6", lots: "Cloison BA13, Cloison amovible" },
  { year: 2019, client: "SPC Construction", building: "R+2 Immeuble Sème One", lots: "Menuiserie Alu-Vitrerie, Cloisons Amovibles" },
  { year: 2019, client: "Avant Projet Cabinet d'Architecture", building: "R+5 Vittin Office Notarial / R+2 Siège Gras Savoye / Ecobank", lots: "Menuiserie Alu-Vitrerie, Cloisons Amovibles" },
  { year: 2021, client: "Dyjesck S.A", building: "R+8 Immeuble CNSS Cotonou Akpakpa", lots: "Mise en œuvre, Menuiserie Alu-vitrerie" },
  { year: 2022, client: "Dyjesck S.A", building: "État-Major / Forces Marines", lots: "Menuiserie Alu-vitrerie" },
  { year: 2022, client: "SGDS", building: "Aménagement plateau 3ème étage", lots: "Menuiserie Alu-Vitrerie, Cloisons Amovibles" },
  { year: 2022, client: "Projet V9K", building: "Résidences 9 villas R+2", lots: "Menuiserie Alu" },
  { year: 2023, client: "Avant Projet Cabinet d'Architecture", building: "SCIBSM R+4", lots: "Menuiserie Intérieure" },
  { year: 2023, client: "Espace Lumière Cofima", building: "R+3 Siège Cofima", lots: "Menuiserie Intérieure" },
  { year: 2023, client: "SOGEA SATOM BF", building: "Immeuble MOAD R+2", lots: "Menuiseries Alu intérieure/extérieure, Isolation, Bardage" },
  { year: 2023, client: "Dyjesck S.A", building: "Immeuble GAB / Ganhi", lots: "Menuiserie Intérieure et extérieure" },
  { year: 2023, client: "SIRAT / CERAB TP", building: "Marché communal de Pahou", lots: "Menuiserie Intérieure, Grilles de ventilation" },
  { year: 2023, client: "Webhelp", building: "R+4", lots: "Menuiserie Intérieure" },
  { year: 2023, client: "Data Center", building: "Siège", lots: "Menuiserie Intérieure et extérieure" },
]

const PRODUCTS = [
  { name: "Fenêtres & Portes", desc: "Aluminium haute performance — séries froide, rupture thermique, double vitrage.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 12h18"/><path d="M12 3v18"/></svg> },
  { name: "Murs rideaux", desc: "Façades vitrées et panneaux composites pour architectures ambitieuses.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/><path d="M3 9h18"/><path d="M3 15h18"/></svg> },
  { name: "Vérandas", desc: "Extensions lumineuses en aluminium sur mesure, robustes et élégantes.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M12 20v2"/><path d="m6.34 17.66-1.41 1.41"/><path d="M2 12h2"/><path d="m17.66 17.66 1.41 1.41"/><circle cx="12" cy="12" r="4"/></svg> },
  { name: "Portails & Clôtures", desc: "Sécurité et esthétique pour jardins, résidences et propriétés tertiaires.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21v-4"/><path d="M7 21v-7"/><path d="M11 21v-9"/><path d="M15 21v-7"/><path d="M19 21v-4"/><path d="M2 10s3-2 5-2 5 2 5 2 3-2 5-2 5 2 5 2"/></svg> },
  { name: "Louvres", desc: "Lames orientables aluminium pour contrôle lumière et aération naturelle.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg> },
  { name: "Mains courantes", desc: "Garde-corps et rampes aluminium conformes aux normes de sécurité.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 19 14-14"/><path d="M14 5h5v5"/></svg> },
  { name: "Plafonds aluminium", desc: "Systèmes de faux plafond alu et BA13 pour espaces tertiaires et sièges.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/></svg> },
  { name: "Isolation thermique", desc: "Rupture de pont thermique certifiée, simple et double vitrage sécurisé.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
  { name: "Coupe-feu", desc: "Menuiseries certifiées résistance au feu pour bâtiments industriels et bancaires.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 2.1 3 3.5 3 6a8 8 0 1 1-16 0c0-1.5 0-3 .5-4.5.5 1.5 2 3 5 4.5Z"/></svg> },
  { name: "Cloisons amovibles", desc: "Partitions flexibles pour aménagement d'espaces de travail modernes.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v18H3z"/><path d="M9 3v18"/><path d="M15 3v18"/></svg> },
  { name: "Doublage de murs", desc: "Isolation intérieure sur ossature aluminium — confort acoustique et thermique.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 11h20"/><path d="M2 17h20"/><path d="M2 5h20"/></svg> },
]

const SUPPLIERS = [
  "ABCD International", "Aluminium du Maroc", "Profils Systèmes", "Sepalumic",
  "Sepalumic", "TPR", "Mesapol", "Mas Group", "IGB", "Wintech", "Knauf", "ASE Europe",
]
const CLIENTS = [
  "SOGEA SATOM SA", "Dyjesck S.A", "Avant-Projet Cabinet", "JF Cabinet d'Architecture",
  "CERAB-TP", "H2 Cabinet d'Architecture", "BGFI Bank", "Société Générale",
  "Bank of Africa", "CGTS-SPA", "SCIBSM", "Espace Lumière",
]

const PORTFOLIO = [
  { src: "https://images.unsplash.com/photo-1690944851207-3f288c8fcd0b?w=700&h=500&fit=crop&auto=format", label: "Façade vitrée R+8 CNSS Akpakpa", desc: "Installation de murs rideaux haute performance pour ce projet d'envergure." },
  { src: "https://images.unsplash.com/photo-1523477593243-78bbf626fd3b?w=700&h=500&fit=crop&auto=format", label: "Mur rideau tertiaire Cotonou", desc: "Expertise technique en façades vitrées pour bâtiments de bureaux modernes." },
  { src: "https://images.unsplash.com/photo-1479293581560-aee98bb24f7f?w=700&h=500&fit=crop&auto=format", label: "Siège Bolloré TB R+6", desc: "Menuiserie aluminium et cloisons intérieures pour un environnement premium." },
  { src: "https://images.unsplash.com/photo-1479292889369-1a48f234247e?w=700&h=500&fit=crop&auto=format", label: "Cloisons bureaux BGFI Bank", desc: "Aménagement d'espaces bancaires avec cloisons amovibles et vitrées." },
  { src: "https://images.unsplash.com/photo-1532888277436-2286814f0ee1?w=700&h=500&fit=crop&auto=format", label: "Fenêtres aluminium résidentiel", desc: "Solutions sur mesure pour le confort et l'esthétique des villas de luxe." },
  { src: "https://images.unsplash.com/photo-1556621266-45150d1e9f4b?w=700&h=500&fit=crop&auto=format", label: "Bardage façade SOGEA SATOM", desc: "Protection et design extérieur avec nos systèmes de bardage en panneaux composites." },
]

// ── Hooks ─────────────────────────────────────────────────────────────────────
function useScrollY() {
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])
  return scrollY
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

// ── Cookie Banner ─────────────────────────────────────────────────────────────
function CookieBanner() {
  const [visible, setVisible] = useState(() => {
    try { return !localStorage.getItem("lfs-cookies") } catch { return true }
  })
  const accept = () => { localStorage.setItem("lfs-cookies", "1"); setVisible(false) }
  const decline = () => { localStorage.setItem("lfs-cookies", "0"); setVisible(false) }
  if (!visible) return null
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[200]"
      style={{
        background: "rgba(255,255,255,0.97)",
        borderTop: "1px solid rgba(37,99,255,0.25)",
        backdropFilter: "blur(16px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="text-xl mt-0.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5Z"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>
          </span>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            Nous utilisons des cookies pour améliorer votre expérience de navigation et analyser notre trafic.
            En continuant, vous acceptez notre{" "}
            <span className="text-blue-600 underline cursor-pointer">politique de confidentialité</span>.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={decline}
            className="px-4 py-2 text-sm text-slate-500 rounded-lg border transition-all hover:text-slate-900 hover:border-slate-500"
            style={{ border: "1px solid rgba(100,116,139,0.3)", fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em" }}
          >
            REFUSER
          </button>
          <button
            onClick={accept}
            className="px-6 py-2 text-sm font-bold text-white rounded-lg transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #2563ff, #38beff)",
              fontFamily: "'Barlow Condensed', sans-serif",
              letterSpacing: "0.06em",
              boxShadow: "0 0 20px rgba(37,99,255,0.4)",
            }}
          >
            ACCEPTER
          </button>
        </div>
      </div>
    </div>
  )
}

// ── 3D Tilt Card ──────────────────────────────────────────────────────────────
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false })
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x, y, active: true })
  }
  const style = tilt.active
    ? { transform: `perspective(900px) rotateX(${-tilt.y * 14}deg) rotateY(${tilt.x * 14}deg) translateZ(10px)`, transition: "transform 0.08s linear" }
    : { transform: "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)", transition: "transform 0.6s cubic-bezier(0.23,1,0.32,1)" }
  return (
    <div
      className={className}
      style={{ ...style, transformStyle: "preserve-3d" }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0, active: false })}
    >
      {children}
    </div>
  )
}

// ── Scroll Reveal ─────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useInView()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) translateZ(0)" : "translateY(48px) translateZ(-30px)",
        transition: `opacity 0.8s cubic-bezier(0.23,1,0.32,1) ${delay}ms, transform 0.8s cubic-bezier(0.23,1,0.32,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

// ── Animated Counter ──────────────────────────────────────────────────────────
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const { ref, visible } = useInView(0.3)
  useEffect(() => {
    if (!visible) return
    let frame = 0
    const frames = 80
    const timer = setInterval(() => {
      frame++
      const progress = frame / frames
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (frame >= frames) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [visible, target])
  return <span ref={ref}>{count}{suffix}</span>
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ scrollY }: { scrollY: number }) {
  const [open, setOpen] = useState(false)
  const scrolled = scrollY > 50
  const links = [
    { label: "Accueil", id: "hero" },
    { label: "À propos", id: "about" },
    { label: "Produits", id: "products" },
    { label: "Services", id: "services" },
    { label: "Réalisations", id: "realizations" },
    { label: "Contact", id: "contact" },
  ]
  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setOpen(false)
  }
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
      style={{
        background: scrolled ? "rgba(255,255,255,0.98)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(37,99,255,0.15)" : "none",
        padding: scrolled ? "12px 0" : "28px 0",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => go("hero")}
          className="flex items-center gap-4 group"
        >
          <div
            className="w-10 h-10 rounded-md flex items-center justify-center text-white text-sm font-black transition-all group-hover:scale-110"
            style={{
              background: "linear-gradient(135deg, #1e40af, #2563ff, #38beff)",
              boxShadow: "0 0 20px rgba(37,99,255,0.4)",
              fontFamily: "'Barlow Condensed', sans-serif",
            }}
          >
            LF
          </div>
          <span
            className="text-slate-950 font-black tracking-widest hidden sm:block"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.18em", fontSize: "1.3rem" }}
          >
            LF SYSTEMES
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className="text-[0.95rem] font-bold text-slate-800 hover:text-blue-700 transition-colors relative group"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.1em" }}
              >
                {l.label.toUpperCase()}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
                  style={{ background: "#1d4ed8" }}
                />
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => go("contact")}
              className="px-7 py-2.5 text-sm font-black text-white rounded-lg transition-all hover:scale-105 hover:shadow-xl"
              style={{
                background: "linear-gradient(135deg, #1e40af, #2563ff, #38beff)",
                fontFamily: "'Barlow Condensed', sans-serif",
                letterSpacing: "0.1em",
                boxShadow: "0 10px 25px -5px rgba(37,99,255,0.4)",
              }}
            >
              DEVIS GRATUIT
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button className="lg:hidden flex flex-col gap-1.5 p-1" onClick={() => setOpen(!open)}>
          <span className="block w-6 h-0.5 bg-slate-900 transition-all duration-300" style={{ transform: open ? "rotate(45deg) translateY(8px)" : "none" }} />
          <span className="block w-6 h-0.5 bg-slate-900 transition-all duration-300" style={{ opacity: open ? 0 : 1 }} />
          <span className="block w-6 h-0.5 bg-slate-900 transition-all duration-300" style={{ transform: open ? "rotate(-45deg) translateY(-8px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="lg:hidden overflow-hidden transition-all duration-400"
        style={{ maxHeight: open ? "500px" : "0", background: "rgba(255,255,255,0.99)", borderTop: open ? "1px solid rgba(37,99,255,0.1)" : "none" }}
      >
        <div className="px-6 py-4 space-y-1">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="block w-full text-left py-3 text-sm text-slate-600 border-b border-slate-100 hover:text-blue-600 transition-colors"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.12em" }}
            >
              {l.label.toUpperCase()}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="mt-4 w-full py-3 text-sm text-white font-bold rounded-lg"
            style={{ background: "linear-gradient(135deg, #2563ff, #38beff)", fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.1em" }}
          >
            DEVIS GRATUIT
          </button>
        </div>
      </div>
    </nav>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero({ scrollY }: { scrollY: number }) {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 })
  const handleMouse = (e: React.MouseEvent<HTMLElement>) => {
    setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
  }
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouse}
    >
      {/* Parallax BG */}
      <div
        className="absolute inset-0"
        style={{
          transform: `translateY(${scrollY * 0.38}px) scale(1.1)`,
          backgroundImage: "url(https://images.unsplash.com/photo-1690944851207-3f288c8fcd0b?w=1920&h=1200&fit=crop&auto=format)",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          willChange: "transform",
        }}
      />

      {/* Layered overlays */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0.8) 100%)" }} />

      {/* Animated grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37,99,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,255,0.1) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
          transform: `translate(${(mouse.x - 0.5) * -20}px, ${(mouse.y - 0.5) * -20}px)`,
          transition: "transform 0.3s ease",
        }}
      />

      {/* Glow orbs */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(37,99,255,0.12) 0%, transparent 70%)",
          top: "20%",
          left: `${mouse.x * 100 - 20}%`,
          transform: "translateX(-50%)",
          transition: "left 0.5s ease",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(56,190,255,0.08) 0%, transparent 70%)",
          bottom: "20%",
          right: "10%",
        }}
      />

      {/* Accent lines */}
      <div className="absolute top-1/3 left-0 w-2/5 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,255,0.6), transparent)" }} />
      <div className="absolute bottom-1/3 right-0 w-1/4 h-px" style={{ background: "linear-gradient(270deg, transparent, rgba(56,190,255,0.5), transparent)" }} />

      {/* Content layer — moves opposite to scroll for depth */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
        style={{ transform: `translateY(${scrollY * -0.12}px)` }}
      >

        {/* Title with 3D shadow */}
        <h1
          className="text-slate-950 font-black mb-6 leading-none"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "clamp(3.8rem, 11vw, 9rem)",
            letterSpacing: "-0.02em",
          }}
        >
          L'ALUMINIUM
          <br />
          <span className="shimmer-text">
            RÉINVENTÉ
          </span>
        </h1>

        <p
          className="text-slate-800 text-xl mb-3 max-w-2xl mx-auto leading-relaxed font-semibold"
          style={{
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Plus de <strong className="text-blue-600 font-black">20 ans d'expertise</strong> en aluminium, verre et solutions techniques intégrées au service des chantiers d'Afrique de l'Ouest.
        </p>
        <p
          className="text-slate-600 text-xs mb-14 tracking-[0.22em] font-bold"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          MENUISERIE · MURS RIDEAUX · ISOLATION · CLOISONS · BARDAGE
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-10 py-4 text-white font-black text-lg rounded-lg transition-all hover:scale-105 animate-pulse-glow"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              letterSpacing: "0.1em",
              background: "linear-gradient(135deg, #1d4ed8, #2563ff, #38beff)",
              boxShadow: "0 0 40px rgba(37,99,255,0.5)",
            }}
          >
            DEMANDER UN DEVIS →
          </button>
          <button
            onClick={() => document.getElementById("realizations")?.scrollIntoView({ behavior: "smooth" })}
            className="px-10 py-4 font-black text-lg rounded-lg transition-all hover:scale-105"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              letterSpacing: "0.1em",
              color: "#1d4ed8",
              border: "2px solid #1d4ed8",
              background: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(8px)",
            }}
          >
            VOIR NOS RÉALISATIONS
          </button>
        </div>
      </div>

    </section>
  )
}

// ── Stats Bar ─────────────────────────────────────────────────────────────────
function Stats() {
  const items = [
    { val: 20, suf: "+", label: "Années d'expertise" },
    { val: 17, suf: "", label: "Références majeures" },
    { val: 12, suf: "", label: "Fournisseurs partenaires" },
    { val: 100, suf: "%", label: "Délais respectés" },
  ]
  return (
    <section style={{ background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)" }}>
      <div
        className="max-w-7xl mx-auto px-6 py-8 md:py-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        style={{ borderTop: "1px solid rgba(37,99,255,0.1)", borderBottom: "1px solid rgba(37,99,255,0.1)" }}
      >
        {items.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <div
              className="text-center p-6 rounded-xl group hover:scale-105 transition-transform cursor-default"
              style={{ border: "1px solid rgba(37,99,255,0.15)", background: "#ffffff", boxShadow: "0 10px 30px rgba(37,99,255,0.05)" }}
            >
              <div
                className="font-black text-5xl mb-2"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  color: "#1d4ed8",
                }}
              >
                <Counter target={s.val} suffix={s.suf} />
              </div>
              <div className="text-slate-500 text-sm leading-snug" style={{ fontFamily: "'Inter', sans-serif" }}>{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ── About ─────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-8 md:py-16 relative overflow-hidden" style={{ background: "#ffffff" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(ellipse at 80% 50%, rgba(37,99,255,0.05) 0%, transparent 60%)" }}
      />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <Reveal>
            <div>
              <span
                className="text-xs text-blue-600 mb-5 block"
                style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.3em" }}
              >
                À PROPOS DE NOUS
              </span>
              <h2
                className="text-slate-900 font-black mb-7 leading-tight"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.2rem)", letterSpacing: "-0.01em" }}
              >
                ENTREPRISE D'ALUMINIUM
                <br />
                <span className="text-blue-700">ENTIÈREMENT INTÉGRÉE</span>
              </h2>
              <p
                className="text-slate-600 text-base mb-8 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                LF SYSTEMES dispose d'un atelier de fabrication, d'une usine de laminage de verre et de doublage, et d'équipements de pointe importés de l'étranger — une capacité industrielle complète pour répondre aux projets les plus ambitieux d'Afrique de l'Ouest.
              </p>
              <div className="space-y-3 mb-10">
                {[
                  "Ligne automatique de laminage de verre importée",
                  "Ligne de lavage et séchage de verre haute précision",
                  "Plusieurs lignes d'usinage des ouvrages en aluminium",
                  "Doublage, perçage et polissage industriels",
                  "Systèmes d'échafaudages sécurisés intérieur / extérieur",
                  "Personnel administratif et technique dédié",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: "linear-gradient(135deg, #2563ff, #38beff)" }} />
                    <span className="text-slate-600 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{item}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-3 font-bold rounded-lg text-blue-600 transition-all hover:scale-105"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: "0.1em",
                  background: "rgba(37,99,255,0.08)",
                  border: "1px solid rgba(37,99,255,0.3)",
                }}
              >
                NOUS CONTACTER →
              </button>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="relative">
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid rgba(37,99,255,0.1)", boxShadow: "0 40px 100px rgba(0,0,0,0.1)" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?w=900&h=650&fit=crop&auto=format"
                  alt="Atelier industriel LF Systèmes"
                  className="w-full h-80 object-cover"
                  style={{ background: "#f8fafc" }}
                />
              </div>
              {/* Float card */}
              <div
                className="absolute -bottom-10 -left-10 w-52 h-40 rounded-xl overflow-hidden animate-float"
                style={{
                  border: "2px solid rgba(56,190,255,0.2)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                  animationDelay: "1.5s",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1717386255767-52643970d483?w=450&h=320&fit=crop&auto=format"
                  alt="Ligne de production aluminium"
                  className="w-full h-full object-cover"
                  style={{ background: "#f8fafc" }}
                />
              </div>
              {/* Badge */}
              <div
                className="absolute -top-5 -right-5 px-5 py-4 rounded-2xl text-center animate-float"
                style={{
                  background: "linear-gradient(135deg, #1d4ed8, #38beff)",
                  boxShadow: "0 0 50px rgba(37,99,255,0.4)",
                }}
              >
                <div className="font-black text-white text-3xl leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>20+</div>
                <div className="text-white/80 text-xs font-bold tracking-wider mt-0.5">ANS D'EXPERTISE</div>
              </div>
              {/* Decorative ring */}
              <div
                className="absolute -z-10 -inset-4 rounded-3xl"
                style={{ border: "1px solid rgba(37,99,255,0.05)", background: "rgba(37,99,255,0.02)" }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ── Products ──────────────────────────────────────────────────────────────────
function Products() {
  return (
    <section id="products" className="py-8 md:py-16 relative overflow-hidden" style={{ background: "#f8fafc" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(ellipse at 20% 30%, rgba(37,99,255,0.06) 0%, transparent 55%)" }}
      />
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-18 mb-16">
            <span
              className="text-xs text-blue-600 mb-5 block"
              style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.3em" }}
            >
              NOS PRODUITS
            </span>
            <h2
              className="text-slate-900 font-black mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.2rem)", letterSpacing: "-0.01em" }}
            >
              SYSTÈMES FINIS EN{" "}
              <span className="text-blue-700">
                ALUMINIUM
              </span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
              Une gamme complète, de la série froide à la rupture thermique, pour tous vos projets résidentiels, tertiaires et industriels.
            </p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 70}>
              <TiltCard className="h-full">
                <div
                  className="p-6 rounded-xl h-full cursor-default transition-all duration-300 group"
                  style={{
                    background: "rgba(255,255,255,0.9)",
                    border: "1px solid rgba(37,99,255,0.1)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement
                    el.style.borderColor = "rgba(56,190,255,0.4)"
                    el.style.background = "#ffffff"
                    el.style.boxShadow = "0 20px 60px rgba(37,99,255,0.1), inset 0 1px 0 rgba(56,190,255,0.1)"
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement
                    el.style.borderColor = "rgba(37,99,255,0.1)"
                    el.style.background = "rgba(255,255,255,0.9)"
                    el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.03)"
                  }}
                >
                  <div
                    className="text-2xl mb-4 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "rgba(37,99,255,0.08)", border: "1px solid rgba(37,99,255,0.15)" }}
                  >
                    <span style={{ color: "#2563ff", fontFamily: "monospace", fontSize: "1rem" }}>{p.icon}</span>
                  </div>
                  <h3
                    className="text-slate-900 font-bold text-base mb-2"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.04em" }}
                  >
                    {p.name}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {p.desc}
                  </p>
                  <div
                    className="mt-5 h-px"
                    style={{ background: "linear-gradient(90deg, #2563ff, #38beff, transparent)", width: "40%" }}
                  />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Services ──────────────────────────────────────────────────────────────────
function Services() {
  const svcs = [
    {
      title: "Menuiserie Alu-Vitrerie",
      img: "https://images.unsplash.com/photo-1479293581560-aee98bb24f7f?w=700&h=500&fit=crop&auto=format",
      desc: "Pose et installation de menuiseries aluminium et vitrages haute performance pour tous types de bâtiments commerciaux et résidentiels.",
    },
    {
      title: "Cloisons Amovibles",
      img: "https://images.unsplash.com/photo-1479292889369-1a48f234247e?w=700&h=500&fit=crop&auto=format",
      desc: "Conception et mise en œuvre de cloisons modulaires pour aménagement d'espaces tertiaires, open spaces et bureaux cloisonnés.",
    },
    {
      title: "Faux Plafonds",
      img: "https://images.unsplash.com/photo-1523477593243-78bbf626fd3b?w=700&h=500&fit=crop&auto=format",
      desc: "Systèmes de faux plafonds aluminium et BA13 pour intégration technique parfaite dans hôtels, sièges bancaires et bureaux.",
    },
    {
      title: "Bardage & Isolation",
      img: "https://images.unsplash.com/photo-1532888277436-2286814f0ee1?w=700&h=500&fit=crop&auto=format",
      desc: "Bardage de façade et isolation thermique/acoustique avec rupture de pont thermique certifiée pour un confort optimal.",
    },
  ]
  return (
    <section id="services" className="py-8 md:py-16 relative overflow-hidden" style={{ background: "#ffffff" }}>
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span
              className="text-xs text-blue-600 mb-5 block"
              style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.3em" }}
            >
              NOS SERVICES
            </span>
            <h2
              className="text-slate-900 font-black"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.2rem)", letterSpacing: "-0.01em" }}
            >
              MISE EN ŒUVRE &{" "}
              <span className="text-blue-700">EXPERTISE CHANTIER</span>
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {svcs.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div
                className="group relative overflow-hidden rounded-2xl cursor-default"
                style={{ height: 300, border: "1px solid rgba(37,99,255,0.1)" }}
              >
                <img
                  src={s.img}
                  alt={s.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  style={{ background: "#f8fafc", transitionDuration: "700ms" }}
                />
                <div
                  className="absolute inset-0 transition-all duration-500"
                  style={{ background: "linear-gradient(0deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 55%, rgba(255,255,255,0.05) 100%)" }}
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: "rgba(255,255,255,0.2)" }}
                />
                <div
                  className="absolute left-0 right-0 bottom-0 p-6"
                  style={{ transform: "translateY(0)" }}
                >
                  <div
                    className="w-6 h-0.5 mb-3 transition-all duration-400 group-hover:w-12"
                    style={{ background: "linear-gradient(90deg, #2563ff, #38beff)" }}
                  />
                  <h3
                    className="text-slate-900 font-bold text-xl mb-0 group-hover:mb-3 transition-all duration-300"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em" }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-slate-600 text-sm leading-relaxed max-h-0 overflow-hidden group-hover:max-h-24 transition-all duration-500 ease-in-out"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {s.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Promises ──────────────────────────────────────────────────────────────────
function Promises() {
  const items = [
    { val: "300 MPa", title: "Force adéquate", desc: "Alliages d'aluminium atteignant 300 MPa — plus résistants que certains aciers pour une durabilité exceptionnelle." },
    { val: "∞", title: "Anti-corrosion", desc: "Film oxydé protecteur qui se reforme naturellement en cas de rayure. Résistance totale aux intempéries tropicales." },
    { val: "100%", title: "Non toxique", desc: "Surface lisse, hygiénique, sans développement de germes. Idéal pour hôpitaux, banques et espaces de travail." },
    { val: "95%", title: "Recyclable", desc: "Esthétique durable renforcée par anodisation ou thermolaquage. Recyclable à 95% pour un impact environnemental réduit." },
  ]
  return (
    <section className="py-8 md:py-16 relative overflow-hidden" style={{ background: "#ffffff" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(ellipse at 70% 70%, rgba(56,190,255,0.05) 0%, transparent 55%)" }}
      />
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span
              className="text-xs text-blue-600 mb-5 block"
              style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.3em" }}
            >
              NOS PROMESSES
            </span>
            <h2
              className="text-slate-900 font-black"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.2rem)", letterSpacing: "-0.01em" }}
            >
              LES AVANTAGES DE{" "}
              <span className="text-blue-700">
                L'ALUMINIUM
              </span>
            </h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <TiltCard className="h-full">
                <div
                  className="p-8 rounded-xl h-full text-center transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.85)",
                    border: "1px solid rgba(37,99,255,0.12)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement
                    el.style.borderColor = "rgba(56,190,255,0.4)"
                    el.style.boxShadow = "0 30px 80px rgba(37,99,255,0.1), inset 0 1px 0 rgba(56,190,255,0.05)"
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement
                    el.style.borderColor = "rgba(37,99,255,0.12)"
                    el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.02)"
                  }}
                >
                  <div
                    className="font-black text-4xl mb-4"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      color: "#1d4ed8",
                    }}
                  >
                    {p.val}
                  </div>
                  <h3
                    className="text-slate-900 font-bold text-base mb-3"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {p.desc}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Realizations ──────────────────────────────────────────────────────────────
function Realizations() {
  const [yearFilter, setYearFilter] = useState<number | null>(null)
  const years = [...new Set(REFERENCES.map((r) => r.year))].sort((a, b) => b - a)
  const filtered = yearFilter ? REFERENCES.filter((r) => r.year === yearFilter) : REFERENCES

  return (
    <section id="realizations" className="py-8 md:py-16 relative overflow-hidden" style={{ background: "#f8fafc" }}>
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span
              className="text-xs text-blue-600 mb-5 block"
              style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.3em" }}
            >
              PORTFOLIO & RÉFÉRENCES
            </span>
            <h2
              className="text-slate-900 font-black"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.2rem)", letterSpacing: "-0.01em" }}
            >
              NOS{" "}
              <span className="text-blue-700">RÉALISATIONS</span>
            </h2>
          </div>
        </Reveal>

        {/* Portfolio grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {PORTFOLIO.map((img, i) => (
            <Reveal key={img.label} delay={i * 50}>
              <div className="group cursor-default">
                <div
                  className="relative overflow-hidden rounded-xl mb-4"
                  style={{ height: 260, border: "1px solid rgba(37,99,255,0.1)" }}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    style={{ background: "#f8fafc", transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "rgba(37,99,255,0.05)" }}
                  />
                </div>
                <div className="px-2">
                  <h3 className="text-slate-900 text-lg font-black mb-1 group-hover:text-blue-700 transition-colors" style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.02em" }}>
                    {img.label.toUpperCase()}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {img.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* References */}
        <Reveal>
          <div className="mb-8">
            <div className="flex flex-wrap items-end gap-4 mb-6">
              <div>
                <h3
                  className="text-slate-900 font-black text-2xl mb-1"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.08em" }}
                >
                  RÉFÉRENCES TECHNIQUES
                </h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: "#2563ff" }} />
                  <p className="text-slate-500 text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    DÉLAI RESPECTÉ SUR L'ENSEMBLE DES CHANTIERS
                  </p>
                </div>
              </div>
            </div>
            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                onClick={() => setYearFilter(null)}
                className="px-3.5 py-1.5 rounded-md text-xs font-bold transition-all"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  background: !yearFilter ? "linear-gradient(135deg, #2563ff, #38beff)" : "rgba(37,99,255,0.05)",
                  color: !yearFilter ? "white" : "#64748b",
                  border: "1px solid rgba(37,99,255,0.2)",
                }}
              >
                TOUS ({REFERENCES.length})
              </button>
              {years.map((y) => (
                <button
                  key={y}
                  onClick={() => setYearFilter(yearFilter === y ? null : y)}
                  className="px-3.5 py-1.5 rounded-md text-xs font-bold transition-all"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    background: yearFilter === y ? "linear-gradient(135deg, #2563ff, #38beff)" : "#ffffff",
                    color: yearFilter === y ? "white" : "#64748b",
                    border: "1px solid rgba(37,99,255,0.1)",
                  }}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Table desktop */}
        <Reveal>
          <div
            className="hidden md:block overflow-hidden rounded-xl"
            style={{ border: "1px solid rgba(37,99,255,0.15)", background: "#ffffff" }}
          >
            <table className="w-full">
              <thead>
                <tr style={{ background: "rgba(37,99,255,0.05)", borderBottom: "1px solid rgba(37,99,255,0.1)" }}>
                  {["Année", "Client", "Chantier / Immeuble", "Lots réalisés"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-3.5 text-xs font-bold"
                      style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em", color: "#2563ff" }}
                    >
                      {h.toUpperCase()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr
                    key={i}
                    className="transition-colors duration-150 hover:bg-slate-50"
                    style={{ borderBottom: "1px solid rgba(37,99,255,0.05)" }}
                  >
                    <td className="px-5 py-3.5 text-sm font-bold text-blue-600 whitespace-nowrap" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {r.year}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-900 font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {r.client}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {r.building}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-500" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {r.lots}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Cards mobile */}
        <div className="md:hidden space-y-3">
          {filtered.map((r, i) => (
            <Reveal key={i} delay={i * 20}>
              <div
                className="p-4 rounded-xl"
                style={{ border: "1px solid rgba(37,99,255,0.12)", background: "#ffffff" }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold text-blue-600" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{r.year}</span>
                  <span className="text-slate-900 text-sm font-bold" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{r.client}</span>
                </div>
                <p className="text-slate-600 text-sm mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>{r.building}</p>
                <p className="text-slate-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>{r.lots}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Partners ──────────────────────────────────────────────────────────────────
function Partners() {
  return (
    <section className="py-8 md:py-16 relative overflow-hidden" style={{ background: "#ffffff" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(ellipse at 50% 100%, rgba(37,99,255,0.05) 0%, transparent 60%)" }}
      />
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span
              className="text-xs text-blue-600 mb-5 block"
              style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.3em" }}
            >
              NOTRE ÉCOSYSTÈME
            </span>
            <h2
              className="text-slate-900 font-black"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.2rem)", letterSpacing: "-0.01em" }}
            >
              FOURNISSEURS &{" "}
              <span className="text-blue-700">CLIENTS</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-14">
          <Reveal>
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-6 h-px" style={{ background: "linear-gradient(90deg, #2563ff, #38beff)" }} />
                <h3
                  className="font-bold text-slate-800 tracking-widest text-sm"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.22em" }}
                >
                  FOURNISSEURS PARTENAIRES
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {SUPPLIERS.map((s) => (
                  <span
                    key={s}
                    className="px-4 py-2 rounded-lg text-sm text-slate-600 cursor-default transition-all hover:text-blue-600 hover:scale-105"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      border: "1px solid rgba(37,99,255,0.15)",
                      background: "#ffffff",
                      backdropFilter: "blur(4px)",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(56,190,255,0.4)")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(37,99,255,0.15)")}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-6 h-px" style={{ background: "linear-gradient(90deg, #38beff, #2563ff)" }} />
                <h3
                  className="font-bold text-slate-800 tracking-widest text-sm"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.22em" }}
                >
                  NOS CLIENTS
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {CLIENTS.map((c) => (
                  <span
                    key={c}
                    className="px-4 py-2 rounded-lg text-sm text-slate-600 cursor-default transition-all hover:text-blue-600 hover:scale-105"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      border: "1px solid rgba(56,190,255,0.15)",
                      background: "#ffffff",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(56,190,255,0.4)")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(56,190,255,0.15)")}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: "", email: "", phone: "", message: "" })
    setTimeout(() => setSent(false), 5000)
  }

  const inputStyle = {
    background: "#ffffff",
    border: "1px solid rgba(37,99,255,0.2)",
    color: "#0f172a",
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    transition: "border-color 0.25s ease, box-shadow 0.25s ease",
  }

  return (
    <section id="contact" className="py-8 md:py-16 relative overflow-hidden" style={{ background: "#f8fafc" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(ellipse at 50% 40%, rgba(37,99,255,0.05) 0%, transparent 65%)" }}
      />
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span
              className="text-xs text-blue-600 mb-5 block"
              style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.3em" }}
            >
              CONTACT
            </span>
            <h2
              className="text-slate-900 font-black mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.2rem)", letterSpacing: "-0.01em" }}
            >
              DÉMARRONS VOTRE{" "}
              <span className="text-blue-700">PROJET</span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
              Notre équipe technique est disponible pour étudier votre dossier et vous proposer la solution aluminium la plus adaptée à vos besoins.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-5 gap-14">
          {/* Info */}
          <Reveal className="md:col-span-2">
            <div>
              <h3
                className="text-slate-900 font-bold text-lg mb-8 tracking-widest"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.18em" }}
              >
                INFORMATIONS
              </h3>
              <div className="space-y-7">
                {[
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
                    label: "Adresse",
                    value: "Fidjirosse, Cotonou, Bénin",
                    href: undefined,
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.7 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
                    label: "Téléphone",
                    value: "(00) 229 97 68 43 38",
                    href: "tel:+22997684338",
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
                    label: "E-mail",
                    value: "lfsystemessarl@gmail.com",
                    href: "mailto:lfsystemessarl@gmail.com",
                  },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-lg"
                      style={{ background: "rgba(37,99,255,0.06)", border: "1px solid rgba(37,99,255,0.15)" }}
                    >
                      {c.icon}
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-1" style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.15em" }}>
                        {c.label.toUpperCase()}
                      </div>
                      {c.href ? (
                        <a
                          href={c.href}
                          className="text-slate-700 text-sm hover:text-blue-600 transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {c.value}
                        </a>
                      ) : (
                        <span className="text-slate-700 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{c.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div
                className="mt-10 rounded-xl overflow-hidden flex flex-col items-center justify-center gap-2"
                style={{ height: 180, background: "#ffffff", border: "1px solid rgba(37,99,255,0.15)" }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>
                <p className="text-slate-600 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Fidjirosse, Cotonou<br />
                  <span className="text-xs text-slate-400">République du Bénin</span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={150} className="md:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              {sent && (
                <div
                  className="p-4 rounded-xl flex items-center gap-3"
                  style={{ background: "rgba(37,99,255,0.05)", border: "1px solid rgba(56,190,255,0.3)" }}
                >
                  <span className="text-xl">✅</span>
                  <p className="text-blue-600 text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Message envoyé avec succès ! Notre équipe vous contactera dans les plus brefs délais.
                  </p>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { key: "name" as const, label: "NOM COMPLET *", type: "text", required: true },
                  { key: "email" as const, label: "E-MAIL *", type: "email", required: true },
                ].map(({ key, label, type, required }) => (
                  <div key={key}>
                    <label
                      className="text-xs text-slate-400 mb-2 block"
                      style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em" }}
                    >
                      {label}
                    </label>
                    <input
                      type={type}
                      required={required}
                      value={form[key]}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg text-sm"
                      style={inputStyle}
                      onFocus={(e) => {
                        e.target.style.borderColor = "rgba(56,190,255,0.5)"
                        e.target.style.boxShadow = "0 0 0 3px rgba(37,99,255,0.05)"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "rgba(37,99,255,0.2)"
                        e.target.style.boxShadow = "none"
                      }}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label
                  className="text-xs text-slate-400 mb-2 block"
                  style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em" }}
                >
                  TÉLÉPHONE
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="+229 __ __ __ __"
                  className="w-full px-4 py-3 rounded-lg text-sm"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(56,190,255,0.5)"
                    e.target.style.boxShadow = "0 0 0 3px rgba(37,99,255,0.05)"
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(37,99,255,0.2)"
                    e.target.style.boxShadow = "none"
                  }}
                />
              </div>

              <div>
                <label
                  className="text-xs text-slate-400 mb-2 block"
                  style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em" }}
                >
                  MESSAGE *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Décrivez votre projet, les produits souhaités, les dimensions approximatives et toute information utile..."
                  className="w-full px-4 py-3 rounded-lg text-sm resize-none"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(56,190,255,0.5)"
                    e.target.style.boxShadow = "0 0 0 3px rgba(37,99,255,0.05)"
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(37,99,255,0.2)"
                    e.target.style.boxShadow = "none"
                  }}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 text-white font-black text-lg rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: "0.12em",
                  background: "linear-gradient(135deg, #1d4ed8, #2563ff, #38beff)",
                  boxShadow: "0 0 40px rgba(37,99,255,0.2)",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 60px rgba(37,99,255,0.4)" }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 40px rgba(37,99,255,0.2)" }}
              >
                ENVOYER LE MESSAGE →
              </button>

              <p className="text-xs text-slate-400 text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
                Vos informations sont confidentielles et ne seront jamais partagées avec des tiers.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  return (
    <footer
      className="py-14 relative"
      style={{ background: "#ffffff", borderTop: "1px solid rgba(37,99,255,0.1)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-black text-sm"
                style={{ background: "linear-gradient(135deg, #2563ff, #38beff)", boxShadow: "0 0 20px rgba(37,99,255,0.3)" }}
              >
                LF
              </div>
              <span
                className="text-slate-900 font-black tracking-widest"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.18em", fontSize: "1.05rem" }}
              >
                LF SYSTEMES
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              Entreprise d'aluminium entièrement intégrée — atelier, usine de laminage de verre et doublage. Plus de 20 ans au service de l'Afrique de l'Ouest.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-slate-900 font-bold mb-4 text-xs tracking-widest"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.22em" }}
            >
              NAVIGATION
            </h4>
            <div className="space-y-2">
              {[
                { label: "Accueil", id: "hero" },
                { label: "À propos", id: "about" },
                { label: "Produits", id: "products" },
                { label: "Réalisations", id: "realizations" },
                { label: "Contact", id: "contact" },
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="block text-slate-500 hover:text-blue-600 text-sm transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact quick */}
          <div>
            <h4
              className="text-slate-900 font-bold mb-4 text-xs tracking-widest"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.22em" }}
            >
              CONTACT RAPIDE
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+22997684338"
                className="flex items-center gap-2 text-slate-600 hover:text-blue-600 text-sm transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.7 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                (00) 229 97 68 43 38
              </a>
              <a
                href="mailto:lfsystemessarl@gmail.com"
                className="flex items-center gap-2 text-slate-600 hover:text-blue-600 text-sm transition-colors break-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                lfsystemessarl@gmail.com
              </a>
              <p className="flex items-center gap-2 text-slate-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                Fidjirosse, Cotonou, Bénin
              </p>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}
        >
          <p className="text-slate-400 text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            © 2024 LF SYSTEMES SARL — TOUS DROITS RÉSERVÉS
          </p>
          <p className="text-slate-400 text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            FIDJIROSSE · COTONOU · BÉNIN
          </p>
        </div>
      </div>
    </footer>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const scrollY = useScrollY()
  return (
    <div style={{ background: "#f8fafc" }}>
      <CookieBanner />
      <Navbar scrollY={scrollY} />
      <Hero scrollY={scrollY} />
      <Stats />
      <About />
      <Products />
      <Services />
      <Promises />
      <Realizations />
      <Partners />
      <Contact />
      <Footer />
    </div>
  )
}
