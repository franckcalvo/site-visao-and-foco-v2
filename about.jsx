/* about.jsx — "Sobre a Gabriela" section with editable photo slot.
   Globals: About */

const aboutStyles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.15fr)",
    gap: 64,
    alignItems: "center",
  },
  photoFrame: {
    position: "relative",
    aspectRatio: "4 / 5",
    borderRadius: "var(--radius-xl)",
    overflow: "hidden",
    border: "1px solid var(--color-border)",
    background: "var(--bg-2)",
    boxShadow: "var(--shadow-lg)",
  },
  photoDecor1: {
    position: "absolute",
    inset: "-24px auto auto -24px",
    width: 96, height: 96, borderRadius: "var(--radius-lg)",
    background: "var(--color-warm)",
    boxShadow: "var(--shadow-glow-warm)",
    zIndex: -1,
  },
  photoDecor2: {
    position: "absolute",
    inset: "auto -24px -24px auto",
    width: 120, height: 120, borderRadius: "50%",
    background: "var(--color-accent)",
    opacity: 0.85,
    boxShadow: "var(--shadow-glow-accent)",
    zIndex: -1,
  },
  badgeRow: {
    display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24,
  },
  quote: {
    fontFamily: "var(--font-heading)", fontWeight: 800,
    fontSize: "clamp(24px, 2.4vw, 32px)",
    lineHeight: 1.25, letterSpacing: "-.02em",
    color: "var(--color-text-heading)",
    marginBottom: 24,
  },
  body: {
    fontFamily: "var(--font-body)", fontSize: 16,
    color: "#0F1117", lineHeight: 1.7,
    marginBottom: 16,
  },
  signature: {
    marginTop: 28,
    display: "flex", alignItems: "center", gap: 16,
    paddingTop: 24, borderTop: "1px solid var(--color-border)",
  },
  sigName: {
    fontFamily: "var(--font-heading)", fontWeight: 800,
    fontSize: 18, color: "var(--color-text-heading)",
    letterSpacing: "-.01em",
  },
  sigRole: {
    fontFamily: "var(--font-mono)", fontSize: 11,
    color: "var(--color-text-muted)", textTransform: "uppercase",
    letterSpacing: ".1em", marginTop: 4,
  },
  timeline: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 24,
    marginTop: 64,
    paddingTop: 48,
    borderTop: "1px solid var(--color-border)",
  },
  tlItem: { position: "relative" },
  tlYear: {
    fontFamily: "var(--font-mono)", fontSize: 11,
    color: "var(--color-primary)", fontWeight: 600,
    letterSpacing: ".1em", marginBottom: 10,
  },
  tlTitle: {
    fontFamily: "var(--font-heading)", fontWeight: 800,
    fontSize: 18, color: "var(--color-text-heading)",
    lineHeight: 1.3, marginBottom: 8,
    letterSpacing: "-.01em",
  },
  tlDesc: {
    fontFamily: "var(--font-body)", fontSize: 13,
    color: "var(--color-text-body)", lineHeight: 1.6,
  },
  blogHead: {
    marginTop: 80, marginBottom: 32,
    paddingTop: 48, borderTop: "1px solid var(--color-border)",
    display: "flex", alignItems: "flex-end", justifyContent: "space-between",
    gap: 32, flexWrap: "wrap",
  },
  blogGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 28,
  },
  blogCard: {
    background: "#fff",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-lg)",
    overflow: "hidden",
    display: "flex", flexDirection: "column",
    boxShadow: "0 1px 3px rgba(15,17,23,.04), 0 8px 24px rgba(15,17,23,.04)",
    transition: "transform 200ms ease-out, box-shadow 200ms ease-out",
    cursor: "pointer",
  },
  blogThumb: {
    aspectRatio: "16 / 10",
    background: "var(--color-surface)",
    borderBottom: "1px solid var(--color-border)",
  },
  blogBody: { padding: "20px 22px 22px", display: "flex", flexDirection: "column", flex: 1 },
  blogCat: {
    fontFamily: "var(--font-mono)", fontSize: 10,
    color: "var(--color-primary)", fontWeight: 700,
    textTransform: "uppercase", letterSpacing: ".14em",
    marginBottom: 10,
  },
  blogTitle: {
    fontFamily: "var(--font-heading)", fontWeight: 800,
    fontSize: 18, color: "#0F1117",
    lineHeight: 1.3, letterSpacing: "-.01em",
    margin: "0 0 10px",
  },
  blogExcerpt: {
    fontFamily: "var(--font-body)", fontSize: 14,
    color: "#3A3D42", lineHeight: 1.55,
    margin: "0 0 16px",
  },
  blogMeta: {
    marginTop: "auto",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    fontFamily: "var(--font-mono)", fontSize: 11,
    color: "var(--color-text-muted)",
    textTransform: "uppercase", letterSpacing: ".1em",
  },
  blogReadMore: {
    color: "var(--color-primary)", fontWeight: 700,
  },
};

function About() {
  const posts = [
    {
      id: "blog-1",
      cat: "Método",
      title: "Como priorizar matérias pelo peso do edital (sem se perder)",
      excerpt: "O erro mais comum de quem começa do zero é estudar tudo igual. Veja como eu monto a matriz de peso × esforço em 20 minutos.",
      date: "15 mai 2026",
      read: "6 min",
    },
    {
      id: "blog-2",
      cat: "Carreira",
      title: "Polícia Federal vs PRF: qual concurso compensa mais hoje?",
      excerpt: "Salário inicial, exigências, dificuldade da prova e qualidade de vida — comparativo direto entre as duas carreiras.",
      date: "08 mai 2026",
      read: "9 min",
    },
    {
      id: "blog-3",
      cat: "Rotina",
      title: "3 horas por dia é suficiente? Plano real para quem trabalha CLT",
      excerpt: "Estudar pouco e bem vence estudar muito e mal. Mostro a divisão de blocos, revisão espaçada e o que cortar da semana.",
      date: "01 mai 2026",
      read: "7 min",
    },
  ];
  return (
    <section id="sobre" className="section" style={{ background: "#fff" }} data-theme="light">
      <div className="container">
        <div style={aboutStyles.grid} className="about-grid">
          <Reveal>
            <div style={{ position: "relative" }}>
              <div style={aboutStyles.photoDecor1} aria-hidden="true" />
              <div style={aboutStyles.photoDecor2} aria-hidden="true" />
              <div style={aboutStyles.photoFrame}>
                <image-slot
                  id="gabriela-photo"
                  shape="rect"
                  placeholder="Solte aqui uma foto da Gabriela (proporção retrato, 4:5)"
                  style={{ width: "100%", height: "100%", borderRadius: "inherit" }}
                ></image-slot>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <Eyebrow style={{ color: "var(--color-primary)", fontSize: 14, letterSpacing: ".14em" }}>★ Sobre a Gabriela Melo</Eyebrow>
            <h2 style={{ marginTop: 12, marginBottom: 16, color: "#0F1117", fontSize: "clamp(20px, 2vw, 26px)", lineHeight: 1.3 }}>
              Aqui é a Gabi Melo, eu preparo pessoas comuns em <span style={{ color: "var(--color-accent)" }}>menos de 01 ano</span> para passar <span style={{ color: "#0F1117" }}>em um concurso público da área policial, mesmo que estejam </span><span style={{ color: "var(--color-accent)" }}>começando do zero.</span>
            </h2>
            <p style={aboutStyles.body}>
              Em um cenário para concursos cada vez mais competitivo e profissionalizado, minha missão é ajudar pessoas comuns a mudarem ou melhorarem de vida passando em um concurso policial ou administrativo.
            </p>
            <p style={aboutStyles.body}>
              Eu verdadeiramente acredito que <strong>o concurso público transforma, muda e melhora vidas!</strong> Foi a escolha que mudou a minha vida (mesmo não tendo condições e nem muito tempo para estudar), e pode mudar a sua também, te dando condições de realizar os seus sonhos, e proporcionar o melhor para si e para as pessoas que ama.
            </p>
            <p style={aboutStyles.body}>
              Fui aprovada <strong>10 vezes</strong>, incluindo na <strong>Marinha do Brasil</strong> e <strong>Polícia Federal</strong>. Fiz especializações em Master Coach, Advanced Practitioner PNL, Aprendizagem Acelerada, e sou idealizadora do <strong>Falcão Negro</strong>, método que vem acelerando a aprovação de centenas de concurseiros.
            </p>
          </Reveal>
        </div>

        <div style={aboutStyles.blogHead}>
          <div>
            <Eyebrow style={{ color: "var(--color-primary)", fontSize: 14, letterSpacing: ".14em" }}>◈ Nosso Blog</Eyebrow>
            <h2 style={{ marginTop: 10, marginBottom: 6, color: "#0F1117", fontSize: "clamp(22px, 2.2vw, 30px)", lineHeight: 1.2, fontWeight: 800 }}>
              Conteúdo prático pra quem está na preparação.
            </h2>
            <p style={{ margin: 0, fontFamily: "var(--font-body)", color: "#0F1117", fontSize: 16, lineHeight: 1.6 }}>
              Método, rotina e bastidores de quem já passou. Atualizado toda semana.
            </p>
          </div>
          <a href="#blog" style={{
            fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700,
            color: "var(--color-primary)", textTransform: "uppercase", letterSpacing: ".12em",
            textDecoration: "none", whiteSpace: "nowrap",
          }}>Ver todos os posts →</a>
        </div>
        <div style={aboutStyles.blogGrid} className="about-blog-grid">
          {posts.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <article
                style={aboutStyles.blogCard}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(15,17,23,.06), 0 18px 40px rgba(0,151,243,.10)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(15,17,23,.04), 0 8px 24px rgba(15,17,23,.04)"; }}
              >
                <div style={aboutStyles.blogThumb}>
                  <image-slot
                    id={p.id}
                    shape="rect"
                    placeholder="Solte a thumbnail do post (16:10)"
                    style={{ width: "100%", height: "100%" }}
                  ></image-slot>
                </div>
                <div style={aboutStyles.blogBody}>
                  <div style={aboutStyles.blogCat}>{p.cat}</div>
                  <h3 style={aboutStyles.blogTitle}>{p.title}</h3>
                  <p style={aboutStyles.blogExcerpt}>{p.excerpt}</p>
                  <div style={aboutStyles.blogMeta}>
                    <span>{p.date} · {p.read}</span>
                    <span style={aboutStyles.blogReadMore}>Ler →</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { About });
