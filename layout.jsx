/* layout.jsx — Navbar, Ticker, Footer (always visible chrome).
   Globals: Navbar, Ticker, Footer */

const layoutStyles = {
  /* Navbar */
  nav: {
    position: "fixed", top: 0, left: 0, right: 0, height: 64, zIndex: 900,
    display: "flex", alignItems: "center", gap: 24,
    padding: "0 32px",
    background: "rgba(255,255,255,.88)",
    backdropFilter: "blur(12px) saturate(1.5)",
    WebkitBackdropFilter: "blur(12px) saturate(1.5)",
    borderBottom: "1px solid rgba(15,17,23,.08)",
    transition: "background 300ms ease-out, box-shadow 300ms ease-out",
  },
  navScrolled: { background: "rgba(255,255,255,.96)", boxShadow: "0 1px 0 rgba(15,17,23,.06), 0 8px 24px rgba(15,17,23,.06)" },
  navLogo: {
    display: "flex", alignItems: "center", gap: 10,
    textDecoration: "none", marginRight: "auto",
    height: 40,
  },
  navLogoImg: { height: 40, width: "auto", display: "block" },
  navLogoSub: {
    display: "flex", alignItems: "center", gap: 10,
    paddingLeft: 10, borderLeft: "1px solid rgba(15,17,23,.12)",
  },
  navSocialLink: {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    width: 28, height: 28, borderRadius: 6,
    color: "rgba(15,17,23,.55)", textDecoration: "none",
    transition: "all 160ms ease-out",
  },
  navLinks: { display: "flex", gap: 2 },
  navLink: {
    padding: "7px 14px", borderRadius: 4,
    fontFamily: "var(--font-heading)", fontSize: 13, fontWeight: 600,
    color: "rgba(15,17,23,.65)", textDecoration: "none",
    cursor: "pointer", transition: "all 150ms ease-out",
    background: "transparent", border: "none",
  },
  navLinkActive: { color: "var(--color-dark)", background: "rgba(15,17,23,.06)" },
  navActions: { display: "flex", gap: 8, alignItems: "center" },

  /* Newsletter (was Ticker) — same blue bar pattern */
  tickerSection: {
    background: "#0F1117",
    padding: "40px 0",
    borderTop: "1px solid rgba(255,255,255,.08)",
    borderBottom: "1px solid rgba(255,255,255,.08)",
  },
  newsletterInner: {
    display: "flex", flexDirection: "column", alignItems: "center", gap: 16,
    textAlign: "center",
  },
  newsletterEyebrow: {
    fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600,
    color: "var(--color-primary)",
    letterSpacing: ".14em", textTransform: "uppercase",
  },
  newsletterTitle: {
    fontFamily: "var(--font-heading)", fontWeight: 800,
    fontSize: "clamp(22px, 2.4vw, 30px)",
    color: "#fff", letterSpacing: "-.01em", lineHeight: 1.2,
  },
  newsletterForm: {
    display: "flex", gap: 12, marginTop: 12,
    width: "100%", maxWidth: 720, flexWrap: "wrap",
  },
  newsletterInput: {
    flex: "1 1 320px", minWidth: 0,
    background: "#F3F4F6", border: "1px solid rgba(255,255,255,.15)",
    borderRadius: 999, padding: "14px 22px",
    fontFamily: "var(--font-body)", fontSize: 14,
    color: "var(--color-dark)", outline: "none",
  },
  newsletterBtn: {
    background: "var(--color-warm)", color: "var(--color-dark)",
    border: "none", borderRadius: 999,
    padding: "14px 40px",
    fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 14,
    letterSpacing: ".08em", textTransform: "uppercase",
    cursor: "pointer", transition: "all 160ms ease-out",
    boxShadow: "0 4px 12px rgba(254,187,3,.30)",
  },

  /* Footer */
  footer: {
    background: "#fff", color: "#3A3D42",
    padding: "80px 0 32px",
    borderTop: "1px solid var(--color-border)",
  },
  footerGrid: {
    display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr",
    gap: 48, marginBottom: 48,
  },
  footerLogoImg: { height: 48, width: "auto", marginBottom: 16, display: "block" },
  footerTag: { fontSize: 14, color: "#7A7D82", lineHeight: 1.65, maxWidth: 320, marginBottom: 24 },
  footerColTitle: {
    fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 12,
    color: "#0F1117", marginBottom: 16, textTransform: "uppercase", letterSpacing: ".1em",
  },
  footerLink: {
    fontSize: 13, color: "#3A3D42", textDecoration: "none",
    display: "block", padding: "5px 0", transition: "color 150ms ease-out",
  },
  footerBottom: {
    borderTop: "1px solid var(--color-border)",
    paddingTop: 24,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    flexWrap: "wrap", gap: 16,
    fontSize: 12, color: "rgba(255,255,255,.4)",
  },
};

/* ── Navbar ───────────────────────────────────────────── */
function Navbar({ active = "metodo", onNav, onCta, showAbout = true }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const items = [
    ["hero", "Home"],
    ["sobre", "Sobre Nós"],
    ["metodo", "Cursos"],
    ["mentoria", "Contato"],
    ["blog", "Blog"],
  ];
  return (
    <nav style={{ ...layoutStyles.nav, ...(scrolled ? layoutStyles.navScrolled : null) }}>
      <div style={layoutStyles.navLogo}>
        <a href="#hero" onClick={(e) => { e.preventDefault(); onNav && onNav("hero"); }} style={{ display: "inline-flex" }}>
          <img src="./assets/logo-official.png" alt="visão&foco" style={layoutStyles.navLogoImg} />
        </a>
        <span style={layoutStyles.navLogoSub}>
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer"
             aria-label="Instagram" style={layoutStyles.navSocialLink}
             onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-primary)"; e.currentTarget.style.background = "rgba(15,17,23,.06)"; }}
             onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(15,17,23,.55)"; e.currentTarget.style.background = "transparent"; }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="5"></rect>
              <circle cx="12" cy="12" r="4"></circle>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle>
            </svg>
          </a>
          <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer"
             aria-label="Facebook" style={layoutStyles.navSocialLink}
             onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-primary)"; e.currentTarget.style.background = "rgba(15,17,23,.06)"; }}
             onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(15,17,23,.55)"; e.currentTarget.style.background = "transparent"; }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v7A10 10 0 0 0 22 12z"></path>
            </svg>
          </a>
          <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer"
             aria-label="YouTube" style={layoutStyles.navSocialLink}
             onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-primary)"; e.currentTarget.style.background = "rgba(15,17,23,.06)"; }}
             onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(15,17,23,.55)"; e.currentTarget.style.background = "transparent"; }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"></path>
            </svg>
          </a>
          <a href="https://tiktok.com/" target="_blank" rel="noopener noreferrer"
             aria-label="TikTok" style={layoutStyles.navSocialLink}
             onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-primary)"; e.currentTarget.style.background = "rgba(15,17,23,.06)"; }}
             onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(15,17,23,.55)"; e.currentTarget.style.background = "transparent"; }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.6 5.8a5.3 5.3 0 0 1-3.2-1.1A5.3 5.3 0 0 1 14.5 1h-3.4v14.3a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .8.1V9.2a6.1 6.1 0 1 0 5.3 6V8.4a8.7 8.7 0 0 0 5.1 1.7V6.7c-.3 0-.7-.3 0-.9z"></path>
            </svg>
          </a>
        </span>
      </div>
      <div style={layoutStyles.navLinks}>
        {items.map(([k, label]) => (
          <button key={k}
                  style={{ ...layoutStyles.navLink, ...(active === k ? layoutStyles.navLinkActive : null) }}
                  onClick={() => onNav && onNav(k)}>
            {label}
          </button>
        ))}
      </div>
      <div style={layoutStyles.navActions}>
        <Button variant="primary" size="sm" iconRight="arrow-right" onClick={onCta}>
          Área do aluno
        </Button>
      </div>
    </nav>
  );
}

/* ── Ticker — horizontal infinite scroll ──────────────── */
function Ticker() {
  const [email, setEmail] = React.useState("");
  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setEmail("");
  };
  return (
    <div style={layoutStyles.tickerSection}>
      <div className="container" style={layoutStyles.newsletterInner}>
        <div style={layoutStyles.newsletterEyebrow}>
          Receba lembretes por e-mail sempre que eu postar um conteúdo novo
        </div>
        <div style={layoutStyles.newsletterTitle}>
          Seja avisado das minhas lives gratuitas
        </div>
        <form onSubmit={onSubmit} style={layoutStyles.newsletterForm}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite aqui seu melhor e-mail"
            style={layoutStyles.newsletterInput}
            aria-label="Seu e-mail"
          />
          <button
            type="submit"
            style={layoutStyles.newsletterBtn}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 18px rgba(254,187,3,.45)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(254,187,3,.30)"; }}
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}

/* ── Footer ───────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={layoutStyles.footer}>
      <div className="container">
        <div style={layoutStyles.footerGrid}>
          <div>
            <img src="./assets/logo-official.png" alt="visão&foco" style={layoutStyles.footerLogoImg} />
            <p style={layoutStyles.footerTag}>
              Método. Foco. Aprovação. Preparação para concursos públicos com mentoria de Gabriela Melo.
            </p>
          </div>
          <div>
            <div style={layoutStyles.footerColTitle}>Método VF</div>
            <a style={layoutStyles.footerLink} href="#metodo">Como funciona</a>
            <a style={layoutStyles.footerLink} href="#metodo">Diagnóstico inicial</a>
            <a style={layoutStyles.footerLink} href="#metodo">Cronograma estratégico</a>
            <a style={layoutStyles.footerLink} href="#metodo">Revisão espaçada</a>
          </div>
          <div>
            <div style={layoutStyles.footerColTitle}>Mentoria</div>
            <a style={layoutStyles.footerLink} href="#mentoria">Mentoria individual</a>
            <a style={layoutStyles.footerLink} href="#mentoria">Grupo VF</a>
            <a style={layoutStyles.footerLink} href="#mentoria">Próxima turma</a>
            <a style={layoutStyles.footerLink} href="#resultados">Aprovados</a>
          </div>
          <div>
            <div style={layoutStyles.footerColTitle}>Contato</div>
            <a style={layoutStyles.footerLink} href="#">WhatsApp</a>
            <a style={layoutStyles.footerLink} href="#">Instagram @visaoefoco</a>
            <a style={layoutStyles.footerLink} href="#">YouTube</a>
            <a style={layoutStyles.footerLink} href="#">contato@visaoefoco.com.br</a>
          </div>
        </div>
        <div style={layoutStyles.footerBottom}>
          <div style={{ color: "#0F1117", fontWeight: 500 }}>© 2026 Visão e Foco · CNPJ 00.000.000/0001-00 · visaoefoco.com.br</div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <a href="#" style={{ color: "#7A7D82", textDecoration: "none", fontSize: 12 }}>Privacidade</a>
            <a href="#" style={{ color: "#7A7D82", textDecoration: "none", fontSize: 12 }}>Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Navbar, Ticker, Footer });
