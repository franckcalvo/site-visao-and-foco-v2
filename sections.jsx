/* sections.jsx — V2 — Design impactante, mesmo palette + fontes */

const { useEffect, useState } = React;

/* ─── Countdown Timer ────────────────────────────────── */
function Countdown({ target }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const end = new Date(target).getTime();
    const tick = () => {
      const diff = end - Date.now();
      if (diff <= 0) return;
      setTime({ d: Math.floor(diff/864e5), h: Math.floor((diff%864e5)/36e5), m: Math.floor((diff%36e5)/6e4), s: Math.floor((diff%6e4)/1e3) });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  const numStyle = { fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(24px,3.5vw,42px)", color:"#fff", lineHeight:1, display:"block", background:"rgba(255,255,255,.08)", borderRadius:10, padding:"10px 14px", border:"1px solid rgba(255,255,255,.12)" };
  const lblStyle = { fontFamily:"var(--font-mono)", fontSize:10, letterSpacing:".12em", textTransform:"uppercase", color:"rgba(255,255,255,.45)", marginTop:6, display:"block" };
  const sepStyle = { fontFamily:"var(--font-heading)", fontWeight:900, fontSize:30, color:"var(--color-primary)", paddingBottom:18, alignSelf:"flex-end" };
  return (
    <div style={{ display:"flex", alignItems:"flex-end", gap:6 }}>
      {[["d","dias"],["h","hrs"],["m","min"],["s","seg"]].map(([k,l],i) => (
        <React.Fragment key={k}>
          {i > 0 && <span style={sepStyle}>:</span>}
          <div style={{ textAlign:"center", minWidth:52 }}>
            <span style={numStyle}>{String(time[k]).padStart(2,"0")}</span>
            <span style={lblStyle}>{l}</span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

/* ─── Floating WhatsApp ──────────────────────────────── */
function FloatingWhatsApp({ href = "https://wa.me/" }) {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 1500); return () => clearTimeout(t); }, []);
  return (
    <>
      <style>{`@keyframes ring-wa{0%{transform:scale(1);opacity:.6}100%{transform:scale(2.2);opacity:0}}`}</style>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" style={{ position:"fixed", bottom:28, right:28, zIndex:9999, width:64, height:64, borderRadius:"50%", background:"linear-gradient(135deg,#22C55E,#16A34A)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 8px 28px rgba(34,197,94,.55)", textDecoration:"none", opacity:show?1:0, transform:show?"scale(1) translateY(0)":"scale(.4) translateY(24px)", transition:"opacity 500ms ease,transform 500ms cubic-bezier(0.34,1.56,0.64,1)" }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.821 11.821 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
        <span style={{ position:"absolute", inset:-5, borderRadius:"50%", border:"2px solid rgba(34,197,94,.5)", animation:"ring-wa 2s ease-out infinite", pointerEvents:"none" }} />
      </a>
    </>
  );
}

/* ─── HERO V2 ─────────────────────────────────────────── */
function Hero({ onCta, badge }) {
  const TARGET = "2026-06-30T00:00:00";
  const badgeText = badge || "★ Próxima turma · Junho 2026 · 8 vagas";
  return (
    <section id="hero" style={{ position:"relative", overflow:"hidden", minHeight:"100vh", background:"linear-gradient(160deg,#060C1A 0%,#0A1428 55%,#071020 100%)", paddingTop:64, display:"flex", alignItems:"center" }}>
      <div aria-hidden="true" style={{ position:"absolute", inset:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(0,151,243,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,151,243,.06) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />
      <div aria-hidden="true" style={{ position:"absolute", width:800, height:800, borderRadius:"50%", background:"var(--color-primary)", top:-250, right:-180, opacity:.11, filter:"blur(110px)", pointerEvents:"none" }} />
      <div aria-hidden="true" style={{ position:"absolute", width:450, height:450, borderRadius:"50%", background:"var(--color-accent)", bottom:-100, left:"-8%", opacity:.10, filter:"blur(90px)", pointerEvents:"none" }} />
      <div aria-hidden="true" style={{ position:"absolute", width:350, height:350, borderRadius:"50%", background:"var(--color-warm)", top:"40%", left:"40%", opacity:.07, filter:"blur(90px)", pointerEvents:"none" }} />
      <div className="container" style={{ position:"relative", zIndex:5, padding:"80px 0", width:"100%" }}>
        <Reveal>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:36 }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:10, background:"rgba(0,151,243,.14)", border:"1px solid rgba(0,151,243,.35)", borderRadius:999, padding:"9px 22px" }}>
              <span style={{ width:8, height:8, borderRadius:"50%", background:"var(--color-primary)", boxShadow:"0 0 10px var(--color-primary)", display:"inline-block", flexShrink:0 }} />
              <span style={{ fontFamily:"var(--font-mono)", fontSize:12, fontWeight:600, letterSpacing:".12em", textTransform:"uppercase", color:"var(--color-primary-light)" }}>{badgeText}</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h1 style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(40px,7vw,88px)", lineHeight:1.0, letterSpacing:"-.03em", textAlign:"center", color:"#fff", marginBottom:28, maxWidth:920, marginLeft:"auto", marginRight:"auto" }}>
            Aprovação em{" "}
            <span style={{ background:"linear-gradient(90deg,var(--color-primary-light),var(--color-primary))", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>concurso público</span>
            {" "}em menos de{" "}
            <span style={{ color:"var(--color-warm)", display:"inline-block", position:"relative" }}>
              1 ano
              <svg style={{ position:"absolute", bottom:-10, left:0, width:"100%", overflow:"visible" }} height="8" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 6 Q25 1 50 6 Q75 11 100 6" stroke="#FEBB03" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </span>.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p style={{ fontFamily:"var(--font-body)", fontSize:"clamp(16px,1.8vw,20px)", color:"rgba(255,255,255,.65)", lineHeight:1.75, textAlign:"center", maxWidth:560, margin:"0 auto 44px" }}>
            Passe em menos de 01 ano em um Concurso Público Policial ou Administrativo com o método certo e acompanhamento humano de verdade.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", marginBottom:64 }}>
            <button onClick={onCta} style={{ background:"linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))", color:"#fff", border:"none", cursor:"pointer", fontFamily:"var(--font-heading)", fontWeight:800, fontSize:17, padding:"18px 42px", borderRadius:999, boxShadow:"0 10px 32px rgba(0,151,243,.45)", display:"flex", alignItems:"center", gap:10, transition:"transform 150ms ease,box-shadow 150ms ease" }}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 16px 40px rgba(0,151,243,.55)"}}
            onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 10px 32px rgba(0,151,243,.45)"}}>
              Nossos Materiais
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
            <button style={{ background:"transparent", color:"#fff", border:"2px solid rgba(255,255,255,.25)", cursor:"pointer", fontFamily:"var(--font-heading)", fontWeight:700, fontSize:17, padding:"18px 42px", borderRadius:999, display:"flex", alignItems:"center", gap:10, transition:"border-color 150ms ease,background 150ms ease" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,.65)";e.currentTarget.style.background="rgba(255,255,255,.05)"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,.25)";e.currentTarget.style.background="transparent"}}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
              Sobre Nós
            </button>
          </div>
        </Reveal>
        <Reveal delay={400}>
          <div style={{ display:"flex", flexWrap:"wrap", gap:40, justifyContent:"center", alignItems:"center", paddingTop:40, borderTop:"1px solid rgba(255,255,255,.08)" }}>
            <div style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"var(--font-mono)", fontSize:11, letterSpacing:".12em", textTransform:"uppercase", color:"rgba(255,255,255,.4)", marginBottom:14 }}>Próxima turma em</div>
              <Countdown target={TARGET} />
            </div>
            <div style={{ width:1, height:80, background:"rgba(255,255,255,.10)", flexShrink:0 }} />
            {[["847+","alunos ativos"],["92%","taxa de aprovação"],["<1 ano","aprovação média"]].map(([n,l])=>(
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(26px,3vw,40px)", color:"#fff", lineHeight:1, letterSpacing:"-.02em" }}>{n}</div>
                <div style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"rgba(255,255,255,.4)", marginTop:8, textTransform:"uppercase", letterSpacing:".1em" }}>{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── FEATURES V2 ─────────────────────────────────────── */
function Features() {
  const items = [
    { num:"01", icon:"book-open", title:"Estude gratuitamente com todos os conteúdos do nosso blog", desc:"Cerca de 50 mil concurseiros já aprenderam sobre como passar em um concurso público com nossos posts, planejamentos, vídeos, e muito mais.", cta:"Quero conhecer", accent:"var(--color-primary)" },
    { num:"02", icon:"award", title:"Passe em menos de 01 ano em um Concurso Público Policial ou Administrativo.", desc:"Com método comprovado, mentoria real e acompanhamento individualizado — não mais conteúdo, mas a direção certa.", cta:"Saiba mais", accent:"var(--color-accent)" },
  ];
  return (
    <section id="metodo" style={{ background:"#fff", padding:"96px 0" }} data-theme="light">
      <div className="container">
        <Reveal className="section-head section-head-center" style={{ marginBottom:64 }}>
          <Eyebrow>O Método VF</Eyebrow>
          <h2>Por que funciona?</h2>
        </Reveal>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:28, maxWidth:900, margin:"0 auto" }}>
          {items.map((item,i)=>(
            <Reveal key={item.num} delay={i*100}>
              <div style={{ background:"var(--color-primary-darker)", borderRadius:20, overflow:"hidden", display:"flex", flexDirection:"column", position:"relative", minHeight:380, border:"1px solid rgba(255,255,255,.06)" }}>
                <div aria-hidden="true" style={{ position:"absolute", top:-10, right:16, fontFamily:"var(--font-heading)", fontWeight:900, fontSize:150, lineHeight:1, color:"rgba(255,255,255,.04)", pointerEvents:"none", userSelect:"none", letterSpacing:"-.04em" }}>{item.num}</div>
                <div style={{ height:4, background:`linear-gradient(90deg,${item.accent},transparent)`, flexShrink:0 }} />
                <div style={{ padding:"36px 36px 32px", flex:1, display:"flex", flexDirection:"column", position:"relative", zIndex:1 }}>
                  <div style={{ width:52, height:52, borderRadius:14, background:`${item.accent}22`, border:`1px solid ${item.accent}44`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:24 }}>
                    <Icon name={item.icon} size={24} color={item.accent} strokeWidth={2} />
                  </div>
                  <div style={{ fontFamily:"var(--font-heading)", fontWeight:800, fontSize:18, color:"#fff", lineHeight:1.3, marginBottom:12 }}>{item.title}</div>
                  <div style={{ fontFamily:"var(--font-body)", fontSize:14, color:"rgba(255,255,255,.70)", lineHeight:1.65, marginBottom:28, flex:1 }}>{item.desc}</div>
                  <a href="#" onClick={e=>e.preventDefault()} style={{ alignSelf:"flex-start", display:"inline-flex", alignItems:"center", gap:8, background:"var(--color-warm)", color:"var(--color-dark)", padding:"13px 28px", borderRadius:999, fontFamily:"var(--font-heading)", fontWeight:800, fontSize:13, letterSpacing:".08em", textTransform:"uppercase", textDecoration:"none", boxShadow:"0 6px 18px rgba(254,187,3,.35)", transition:"transform 150ms ease,box-shadow 150ms ease" }}
                  onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 10px 28px rgba(254,187,3,.52)"}}
                  onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 6px 18px rgba(254,187,3,.35)"}}>
                    {item.cta}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── STEPS V2 ────────────────────────────────────────── */
function Steps() {
  return (
    <section style={{ background:"#fff", padding:"0 0 80px" }} data-theme="light">
      <div className="container">
        <div style={{ position:"relative", overflow:"hidden", background:"linear-gradient(135deg,#060C1A 0%,#0A1428 60%,#071020 100%)", borderRadius:24, padding:"72px 60px", boxShadow:"0 32px 80px rgba(6,12,26,.55)" }}>
          <div aria-hidden="true" style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(0,151,243,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,151,243,.06) 1px,transparent 1px)", backgroundSize:"40px 40px", pointerEvents:"none" }} />
          <div aria-hidden="true" style={{ position:"absolute", right:-100, top:"50%", transform:"translateY(-50%)", width:450, height:450, borderRadius:"50%", background:"var(--color-primary)", opacity:.08, filter:"blur(90px)", pointerEvents:"none" }} />
          <div style={{ position:"relative", zIndex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:20, textAlign:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:14, color:"var(--color-primary)", fontFamily:"var(--font-mono)", fontSize:12, fontWeight:600, letterSpacing:".14em", textTransform:"uppercase" }}>
              <span style={{ width:40, height:2, background:"var(--color-primary)" }} />Suporte direto<span style={{ width:40, height:2, background:"var(--color-primary)" }} />
            </div>
            <h2 style={{ color:"#fff", fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(28px,3.5vw,48px)", lineHeight:1.1, letterSpacing:"-.02em", margin:0, maxWidth:700 }}>
              Dúvidas sobre o método?{" "}<span style={{ color:"var(--color-primary-light)" }}>Fale com nosso suporte!</span>
            </h2>
            <p style={{ color:"rgba(255,255,255,.60)", fontFamily:"var(--font-body)", fontSize:18, maxWidth:480, margin:0, lineHeight:1.7 }}>Resposta em minutos. Sem robô, sem script. A equipe da Gabriela te atende de verdade.</p>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" style={{ marginTop:16, display:"inline-flex", alignItems:"center", gap:14, background:"linear-gradient(135deg,#22C55E,#16A34A)", color:"#fff", padding:"20px 48px", borderRadius:999, fontFamily:"var(--font-heading)", fontWeight:800, fontSize:18, textDecoration:"none", boxShadow:"0 14px 36px rgba(34,197,94,.42)", transition:"transform 150ms ease,box-shadow 150ms ease" }}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 20px 48px rgba(34,197,94,.58)"}}
            onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 14px 36px rgba(34,197,94,.42)"}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.821 11.821 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              Suporte via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS V2 ─────────────────────────────────── */
function Testimonials() {
  const items = [
    { initial:"F", name:"Fernanda Costa", role:"Analista Judiciária · TRF-3 · São Paulo", avatarBg:"linear-gradient(135deg,var(--color-primary-dark),var(--color-primary))", quote:"Passei no TRF em 8 meses estudando 2 horas por dia. O método da Gabriela mudou minha relação com os estudos — aprendi a estudar certo, não mais." },
    { initial:"R", name:"Ricardo Oliveira", role:"Policial Federal · DEPOL · Brasília", avatarBg:"linear-gradient(135deg,var(--color-accent-dark),var(--color-accent))", quote:"Tentei 4 vezes sem método. No Método VF, passei na primeira. A diferença é a direção — você não estuda mais, você estuda melhor." },
    { initial:"M", name:"Mariana Santos", role:"Técnica Administrativa · INSS · Curitiba", avatarBg:"linear-gradient(135deg,var(--color-warm-dark),var(--color-warm))", avatarColor:"var(--color-dark)", quote:"Trabalho o dia todo e ainda aprovei em menos de 10 meses. A mentoria individual fez toda a diferença — alguém do meu lado de verdade." },
  ];
  return (
    <section id="resultados" style={{ background:"#0A0F1C", padding:"96px 0", position:"relative", overflow:"hidden" }}>
      <div aria-hidden="true" style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(0,151,243,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,151,243,.05) 1px,transparent 1px)", backgroundSize:"60px 60px", pointerEvents:"none" }} />
      <div className="container" style={{ position:"relative", zIndex:1 }}>
        <Reveal className="section-head section-head-center">
          <Eyebrow dark>★ Resultados reais</Eyebrow>
          <h2 style={{ color:"#fff" }}>Quem aplicou o método, passou.</h2>
          <p className="lead" style={{ color:"rgba(255,255,255,.60)" }}>Aprovação real de pessoas reais — trabalhadores que estudavam nas horas vagas.</p>
        </Reveal>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24, marginBottom:56 }}>
          {items.map((t,i)=>(
            <Reveal key={t.name} delay={i*100}>
              <div style={{ background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.08)", borderRadius:20, padding:"36px 30px", position:"relative", transition:"border-color 200ms ease,transform 200ms ease" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(0,151,243,.40)";e.currentTarget.style.transform="translateY(-5px)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,.08)";e.currentTarget.style.transform="translateY(0)"}}>
                <div aria-hidden="true" style={{ fontFamily:"Georgia,serif", fontSize:90, lineHeight:.75, color:"var(--color-primary)", opacity:.20, marginBottom:4, marginLeft:-4, userSelect:"none" }}>"</div>
                <div style={{ color:"var(--color-warm)", letterSpacing:3, fontSize:14, marginBottom:16 }}>★★★★★</div>
                <p style={{ fontFamily:"var(--font-body)", fontSize:15, color:"rgba(255,255,255,.82)", lineHeight:1.72, marginBottom:24, fontStyle:"italic" }}>"{t.quote}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:46, height:46, borderRadius:"50%", background:t.avatarBg, color:t.avatarColor||"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--font-heading)", fontWeight:900, fontSize:16, flexShrink:0 }}>{t.initial}</div>
                  <div>
                    <div style={{ fontFamily:"var(--font-heading)", fontWeight:700, fontSize:14, color:"#fff" }}>{t.name}</div>
                    <div style={{ fontFamily:"var(--font-body)", fontSize:12, color:"rgba(255,255,255,.50)" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.08)", borderRadius:20, overflow:"hidden" }}>
            {[["847+","alunos ativos"],["92%","taxa de aprovação"],["<1 ano","aprovação média"],["5 ★","avaliação"]].map(([n,l],i)=>(
              <div key={l} style={{ padding:"36px 24px", textAlign:"center", borderRight:i<3?"1px solid rgba(255,255,255,.08)":"none" }}>
                <div style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(28px,3.5vw,52px)", color:"#fff", lineHeight:1, letterSpacing:"-.02em", marginBottom:10 }}>{n}</div>
                <div style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"rgba(255,255,255,.42)", textTransform:"uppercase", letterSpacing:".1em" }}>{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── PRICING V2 ──────────────────────────────────────── */
function Pricing({ onCta }) {
  const tiers = [
    { tag:"Self-paced", title:"Método Online", price:"R$ 397", unit:"/único", highlight:false, features:["Acesso ao Método VF completo","Cronograma estratégico","Mapas mentais por disciplina","Comunidade aberta"], cta:"Começar agora" },
    { tag:"Mais popular", title:"Mentoria Individual", price:"R$ 1.200", unit:"/mês", highlight:true, features:["Tudo do Método Online","Sessões 1:1 semanais com Gabriela","Suporte via Telegram","Acesso ao Grupo VF fechado","Acompanhamento até a aprovação"], cta:"Quero a mentoria" },
    { tag:"Em grupo", title:"Grupo VF", price:"R$ 497", unit:"/mês", highlight:false, features:["Tudo do Método Online","Encontros ao vivo quinzenais","Comunidade fechada de mentorados","Suporte coletivo"], cta:"Entrar no grupo" },
  ];
  return (
    <section id="mentoria" style={{ background:"#F1F4F9", padding:"96px 0" }} data-theme="light">
      <div className="container">
        <Reveal className="section-head section-head-center">
          <Eyebrow>Três caminhos</Eyebrow>
          <h2>Escolha o nível de acompanhamento.</h2>
          <p className="lead">O método é o mesmo. O que muda é o quanto a Gabriela e a comunidade caminham com você.</p>
        </Reveal>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24, alignItems:"start" }}>
          {tiers.map((t,i)=>(
            <Reveal key={t.title} delay={i*100}>
              <div style={{ background:t.highlight?"var(--color-primary-darker)":"#fff", borderRadius:20, border:t.highlight?"2px solid var(--color-accent)":"2px solid var(--color-border)", boxShadow:t.highlight?"0 28px 72px rgba(252,18,10,.22),0 8px 24px rgba(0,0,0,.08)":"var(--shadow-md)", position:"relative", transform:t.highlight?"scale(1.04)":"scale(1)", padding:32, display:"flex", flexDirection:"column" }}>
                {t.highlight&&<div style={{ position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", background:"var(--color-accent)", color:"#fff", fontFamily:"var(--font-mono)", fontWeight:700, fontSize:11, letterSpacing:".1em", textTransform:"uppercase", padding:"7px 22px", borderRadius:"0 0 14px 14px" }}>★ Mais popular</div>}
                <div style={{ fontFamily:"var(--font-mono)", fontSize:11, textTransform:"uppercase", letterSpacing:".1em", color:t.highlight?"rgba(255,255,255,.5)":"var(--color-text-muted)", fontWeight:600, marginTop:t.highlight?18:0 }}>{t.tag}</div>
                <div style={{ fontFamily:"var(--font-heading)", fontWeight:800, fontSize:22, color:t.highlight?"#fff":"var(--color-text-heading)", marginTop:8 }}>{t.title}</div>
                <div style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:42, color:t.highlight?"#fff":"var(--color-text-heading)", letterSpacing:"-.02em", marginTop:20, lineHeight:1 }}>
                  {t.price}<span style={{ fontWeight:400, fontSize:14, color:t.highlight?"rgba(255,255,255,.45)":"var(--color-text-muted)" }}>{t.unit}</span>
                </div>
                <div style={{ height:1, background:t.highlight?"rgba(255,255,255,.10)":"var(--color-border)", margin:"22px 0" }} />
                <ul style={{ listStyle:"none", padding:0, margin:"0 0 28px", flex:1 }}>
                  {t.features.map(f=>(
                    <li key={f} style={{ display:"flex", gap:10, alignItems:"flex-start", padding:"8px 0", fontFamily:"var(--font-body)", fontSize:13, color:t.highlight?"rgba(255,255,255,.82)":"var(--color-text-body)" }}>
                      <Icon name="check-circle" size={16} color={t.highlight?"var(--color-primary-light)":"var(--color-primary)"} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={onCta} style={{ width:"100%", padding:"17px 0", borderRadius:999, border:"none", cursor:"pointer", fontFamily:"var(--font-heading)", fontWeight:800, fontSize:15, background:t.highlight?"var(--color-accent)":"var(--color-primary)", color:"#fff", boxShadow:t.highlight?"0 8px 24px rgba(252,18,10,.35)":"0 8px 24px rgba(0,151,243,.30)", display:"flex", alignItems:"center", justifyContent:"center", gap:8, transition:"transform 150ms ease" }}
                onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
                onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
                  {t.cta}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Newsletter V2 ──────────────────────────────────── */
function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); if(!email.trim()) return; setSent(true); setTimeout(()=>{setSent(false);setEmail("")},2400); };
  return (
    <section id="newsletter" style={{ background:"linear-gradient(135deg,var(--color-primary-darker) 0%,#082544 50%,#0A0F1C 100%)", padding:"88px 0", position:"relative", overflow:"hidden" }}>
      <div aria-hidden="true" style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(0,151,243,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(0,151,243,.07) 1px,transparent 1px)", backgroundSize:"40px 40px", pointerEvents:"none" }} />
      <div className="container" style={{ position:"relative" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.1fr", gap:60, alignItems:"center" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
              <span style={{ color:"var(--color-primary-light)", fontSize:18 }}>✉</span>
              <span style={{ fontFamily:"var(--font-mono)", fontWeight:700, fontSize:12, letterSpacing:".18em", color:"var(--color-primary-light)", textTransform:"uppercase" }}>Newsletter</span>
            </div>
            <h2 style={{ fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(22px,2.6vw,36px)", lineHeight:1.2, letterSpacing:"-.02em", color:"#fff", margin:0 }}>
              Receba notícias, dicas e as <span style={{ color:"var(--color-warm)" }}>últimas promoções!</span>
            </h2>
          </div>
          <form onSubmit={submit} style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Seu melhor email..." required style={{ flex:"1 1 260px", background:"rgba(255,255,255,.08)", color:"#fff", border:"1px solid rgba(255,255,255,.20)", outline:"none", fontFamily:"var(--font-body)", fontSize:16, padding:"18px 24px", borderRadius:999, minWidth:0, transition:"border-color 150ms ease" }}
            onFocus={e=>e.currentTarget.style.borderColor="var(--color-primary)"}
            onBlur={e=>e.currentTarget.style.borderColor="rgba(255,255,255,.20)"} />
            <button type="submit" style={{ background:sent?"var(--color-warm-dark)":"var(--color-warm)", color:"#0F1117", border:"none", cursor:"pointer", fontFamily:"var(--font-heading)", fontWeight:800, fontSize:16, padding:"0 38px", height:60, borderRadius:999, boxShadow:"0 8px 24px rgba(254,187,3,.35)", transition:"transform 150ms ease" }}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
              {sent?"✓ Inscrito!":"Receber!"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ V2 ──────────────────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState(0);
  const items = [
    { q:"O Método VF funciona para quem trabalha durante o dia?", a:"Sim — foi exatamente para isso que o método foi criado. Gabriela desenvolveu o Método VF quando ela própria trabalhava e estudava. O foco é máximo aproveitamento em poucas horas por dia, não em quantidade de horas. A maioria dos aprovados estuda entre 2 e 4 horas por dia." },
    { q:"Quanto tempo até a aprovação?", a:"A média histórica é de 8 a 11 meses entre o início do método e a aprovação. Não prometemos prazo fixo — prometemos um caminho claro. Quem aplica de forma consistente, passa." },
    { q:"Preciso ter estudado antes para entrar?", a:"Não. O Método VF começa do diagnóstico — entendemos seu nível atual e construímos o cronograma a partir daí. Tanto quem nunca estudou para concurso quanto veteranos emperrados encontram lugar." },
    { q:"Como funciona a mentoria com a Gabriela?", a:"Sessões 1:1 semanais via Zoom (50 min), suporte via Telegram entre as sessões e acompanhamento do cronograma. Você não fica sozinho — alguém te puxa quando você desanda." },
    { q:"Se eu não passar no prazo, o que acontece?", a:"A mentoria continua até a aprovação para alunos comprometidos que cumpriram o método. Não vendemos garantia mágica — vendemos compromisso real de caminho." },
  ];
  return (
    <section id="faq" style={{ background:"#F1F4F9", padding:"96px 0" }} data-theme="light">
      <div className="container">
        <Reveal className="section-head section-head-center">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <h2>Perguntas e respostas.</h2>
          <p className="lead">As dúvidas mais comuns antes de começar o Método VF.</p>
        </Reveal>
        <div style={{ maxWidth:760, margin:"0 auto", display:"flex", flexDirection:"column", gap:12 }}>
          {items.map((it,i)=>{
            const isOpen=open===i;
            return (
              <Reveal key={i} delay={i*50}>
                <div style={{ background:"#fff", borderRadius:14, overflow:"hidden", border:isOpen?"1px solid var(--color-primary)":"1px solid var(--color-border)", boxShadow:isOpen?"0 0 0 4px rgba(0,151,243,.08)":"none", transition:"border-color 200ms ease,box-shadow 200ms ease" }}>
                  <button onClick={()=>setOpen(isOpen?-1:i)} style={{ width:"100%", textAlign:"left", padding:"20px 28px", background:"none", border:"none", fontFamily:"var(--font-heading)", fontWeight:700, fontSize:15, color:"var(--color-text-heading)", display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, cursor:"pointer" }}>
                    {it.q}
                    <span style={{ color:"var(--color-primary)", flexShrink:0, transition:"transform 300ms ease", transform:isOpen?"rotate(180deg)":"rotate(0)" }}><Icon name="chevron-down" size={20} /></span>
                  </button>
                  <div style={{ overflow:"hidden", maxHeight:isOpen?260:0, transition:"max-height 350ms cubic-bezier(0,0,.2,1)" }}>
                    <div style={{ padding:"0 28px 22px", fontFamily:"var(--font-body)", fontSize:14, color:"var(--color-text-body)", lineHeight:1.75 }}>{it.a}</div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA V2 ──────────────────────────────────────────── */
function CTA({ onCta }) {
  return (
    <section style={{ background:"linear-gradient(160deg,#060C1A 0%,#0A1428 55%,#071020 100%)", position:"relative", overflow:"hidden", padding:"128px 0", textAlign:"center" }}>
      <div aria-hidden="true" style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(0,151,243,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,151,243,.06) 1px,transparent 1px)", backgroundSize:"60px 60px", pointerEvents:"none" }} />
      <div aria-hidden="true" style={{ position:"absolute", top:"-45%", left:"50%", transform:"translateX(-50%)", width:900, height:900, borderRadius:"50%", background:"radial-gradient(var(--color-primary),transparent 70%)", opacity:.14, pointerEvents:"none" }} />
      <div aria-hidden="true" style={{ position:"absolute", bottom:"-30%", right:"-10%", width:600, height:600, borderRadius:"50%", background:"radial-gradient(var(--color-accent),transparent 70%)", opacity:.08, pointerEvents:"none" }} />
      <div className="container" style={{ position:"relative", zIndex:1 }}>
        <Reveal>
          <div style={{ display:"inline-flex", alignItems:"center", gap:10, background:"rgba(0,151,243,.14)", border:"1px solid rgba(0,151,243,.35)", borderRadius:999, padding:"9px 22px", marginBottom:32 }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background:"var(--color-primary)", boxShadow:"0 0 10px var(--color-primary)", display:"inline-block" }} />
            <span style={{ fontFamily:"var(--font-mono)", fontSize:12, fontWeight:600, letterSpacing:".12em", textTransform:"uppercase", color:"var(--color-primary-light)" }}>Próximo passo</span>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h2 style={{ color:"#fff", fontFamily:"var(--font-heading)", fontWeight:900, fontSize:"clamp(36px,5.5vw,72px)", lineHeight:1.0, letterSpacing:"-.03em", marginBottom:24, maxWidth:740, marginLeft:"auto", marginRight:"auto" }}>
            Você não vai tentar.<br /><span style={{ color:"var(--color-warm)" }}>Você vai passar.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p style={{ fontFamily:"var(--font-body)", fontSize:18, color:"rgba(255,255,255,.60)", maxWidth:480, margin:"0 auto 52px", lineHeight:1.75 }}>Entre para a próxima turma da mentoria ou comece pelo método online — você escolhe o ritmo.</p>
        </Reveal>
        <Reveal delay={300}>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <button onClick={onCta} style={{ background:"var(--color-accent)", color:"#fff", border:"none", cursor:"pointer", fontFamily:"var(--font-heading)", fontWeight:800, fontSize:17, padding:"20px 52px", borderRadius:999, boxShadow:"0 14px 40px rgba(252,18,10,.45)", display:"flex", alignItems:"center", gap:10, transition:"transform 150ms ease,box-shadow 150ms ease" }}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 20px 52px rgba(252,18,10,.58)"}}
            onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 14px 40px rgba(252,18,10,.45)"}}>
              Quero entrar na próxima turma
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" style={{ background:"transparent", color:"#fff", border:"2px solid rgba(255,255,255,.28)", cursor:"pointer", fontFamily:"var(--font-heading)", fontWeight:700, fontSize:17, padding:"20px 52px", borderRadius:999, display:"inline-flex", alignItems:"center", gap:10, textDecoration:"none", transition:"border-color 150ms ease,background 150ms ease" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,.70)";e.currentTarget.style.background="rgba(255,255,255,.05)"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,.28)";e.currentTarget.style.background="transparent"}}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.821 11.821 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              Falar no WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

Object.assign(window, { Hero, Features, Steps, Testimonials, Pricing, FAQ, Newsletter, CTA, FloatingWhatsApp, Countdown });
