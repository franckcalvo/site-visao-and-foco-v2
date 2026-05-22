/* team.jsx — "Nossa Equipe" section.
   Global: Team */

const teamStyles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 28,
    maxWidth: 1140,
    margin: "0 auto",
  },
  card: {
    background: "#fff",
    border: "1px solid var(--color-border)",
    borderRadius: 16,
    padding: "20px 20px 22px",
    textAlign: "left",
    boxShadow: "0 1px 3px rgba(15,17,23,.04), 0 8px 24px rgba(15,17,23,.04)",
    transition: "transform 200ms ease-out, box-shadow 200ms ease-out",
    display: "flex", flexDirection: "column",
  },
  videoSlot: {
    position: "relative",
    aspectRatio: "9 / 16",
    background: "linear-gradient(160deg, #1B4D8F 0%, #103564 100%)",
    borderRadius: 12,
    overflow: "hidden",
    cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    marginBottom: 16,
  },
  playBadge: {
    width: 56, height: 56, borderRadius: "50%",
    background: "rgba(255,255,255,.95)",
    display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: "0 6px 18px rgba(0,0,0,.25)",
  },
  videoHint: {
    position: "absolute", bottom: 12, left: 12, right: 12,
    textAlign: "center",
    fontFamily: "var(--font-mono)", fontSize: 10,
    color: "rgba(255,255,255,.85)",
    textTransform: "uppercase", letterSpacing: ".12em",
  },
  name: {
    fontFamily: "var(--font-heading)",
    fontWeight: 800, fontSize: 16,
    color: "#1B4D8F", margin: 0, letterSpacing: "-.01em",
  },
  role: {
    fontFamily: "var(--font-mono)", fontSize: 10,
    color: "var(--color-text-muted)",
    textTransform: "uppercase", letterSpacing: ".10em",
    marginTop: 4,
  },
  stars: {
    color: "#F76C1C", letterSpacing: 2, fontSize: 14, marginTop: 10,
  },
};

function VideoSlot({ placeholder }) {
  const [src, setSrc] = React.useState(null);
  const inputRef = React.useRef(null);
  const onPick = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setSrc(URL.createObjectURL(file));
  };
  return (
    <div style={teamStyles.videoSlot} onClick={() => !src && inputRef.current && inputRef.current.click()}>
      <input ref={inputRef} type="file" accept="video/*" onChange={onPick}
             style={{ display: "none" }} />
      {src ? (
        <video src={src} controls playsInline
               style={{ width: "100%", height: "100%", objectFit: "cover", background: "#000" }} />
      ) : (
        <>
          <div style={teamStyles.playBadge}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#1B4D8F" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <div style={teamStyles.videoHint}>{placeholder}</div>
        </>
      )}
    </div>
  );
}

function Team() {
  const members = [
    { id: "depo-1", name: "Fernanda Costa", role: "Aprovada · TRF-3 · São Paulo" },
    { id: "depo-2", name: "Ricardo Oliveira", role: "Aprovado · Polícia Federal · Brasília" },
    { id: "depo-3", name: "Mariana Santos", role: "Aprovada · INSS · Curitiba" },
    { id: "depo-4", name: "Lucas Almeida", role: "Aprovado · Banco do Brasil · Recife" },
  ];

  return (
    <section id="equipe" className="section" style={{ background: "#fff", paddingTop: 32 }} data-theme="light">
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 1fr)",
          gap: 56, alignItems: "center", marginBottom: 48,
        }}>
        <Reveal className="section-head" style={{ textAlign: "left", maxWidth: 720, margin: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20 }}>
            <img src="./assets/gabriela-circle.png" alt="Gabriela Melo"
                 style={{ width: 96, height: 96, display: "block", borderRadius: "50%", flexShrink: 0 }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{
                  fontFamily: "var(--font-body)", fontWeight: 700,
                  fontSize: 22, color: "#0F1117", letterSpacing: "-.01em",
                }}>visaoefococoncursos</span>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-label="Verificado" style={{ flexShrink: 0 }}>
                  <path fill="#0095F6" d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5 12 21.04l3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12zm-12.91 4.72l-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.49-7.33 7.34z"/>
                </svg>
                <span style={{ color: "#7A7D82", fontSize: 22, lineHeight: 1, letterSpacing: "1px" }}>···</span>
              </div>
              <div style={{
                fontFamily: "var(--font-body)", fontWeight: 400,
                fontSize: 16, color: "#7A7D82", lineHeight: 1.4,
              }}>Gabriela Melo – Concursos Públicos</div>
            </div>
          </div>
          <Eyebrow style={{ fontSize: 16, letterSpacing: ".18em" }}>Sobre Nós</Eyebrow>
          <img src="./assets/logo-official.png" alt="visão&foco"
               style={{ height: 72, width: "auto", display: "block", margin: "4px 0 32px", marginLeft: -8 }} />
          <p className="lead" style={{ color: "#0F1117", maxWidth: 720, margin: "0", textAlign: "left", fontSize: 21, lineHeight: 1.35, textTransform: "uppercase", fontWeight: 700 }}>
            Passe em concursos públicos das áreas administrativas, policiais, tribunais e bancárias em <span style={{ color: "#F76C1C" }}>menos de 1 ano</span>.
          </p>
          <p style={{
            margin: "20px 0 0", maxWidth: 720, textAlign: "left",
            fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.5,
            fontWeight: 600, fontStyle: "italic", color: "#0F1117",
          }}>
            Mesmo que tenha pouquíssimo tempo para estudar ou esteja começando do absoluto zero!
          </p>
        </Reveal>
        <Reveal delay={150} style={{ display: "flex", justifyContent: "center", marginTop: -80 }}>
          <img src="./assets/about-students.png" alt="Alunos aprovados"
               style={{ width: "100%", maxWidth: 560, height: "auto", display: "block" }} />
        </Reveal>
        </div>

        <Reveal style={{ textAlign: "center", maxWidth: 820, margin: "16px auto 40px" }}>
          <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "clamp(22px, 2.4vw, 30px)",
                       color: "#1B4D8F", lineHeight: 1.2, margin: 0, letterSpacing: "-.01em" }}>
            Alunos das minhas turmas exclusivas têm um recadinho pra você.
          </h3>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.55,
                      color: "#0F1117", fontWeight: 500, margin: "12px 0 0" }}>
            Conheça as histórias de crescimento e aprovações de concurseiros em diversos níveis.<br />
            <span style={{ fontStyle: "italic", color: "#1B4D8F", fontWeight: 600 }}>Clique nas imagens e assista ao vídeo.</span>
          </p>
        </Reveal>

        <div style={teamStyles.grid}>
          {members.map((m, i) => (
            <Reveal key={m.id} delay={i * 80}>
              <div
                style={teamStyles.card}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(15,17,23,.06), 0 18px 40px rgba(27,77,143,.10)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(15,17,23,.04), 0 8px 24px rgba(15,17,23,.04)"; }}
              >
                <VideoSlot placeholder={`Enviar vídeo · ${m.name}`} />
                <h3 style={teamStyles.name}>{m.name}</h3>
                <div style={teamStyles.role}>{m.role}</div>
                <div style={teamStyles.stars} aria-label="5 estrelas">★★★★★</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Team });
