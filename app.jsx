/* app.jsx — orchestrator: Navbar, all sections, signup modal, tweaks panel.
   Loaded last; uses everything stashed on window. */

const { useState, useEffect, useRef } = React;

/* ─── Signup modal ───────────────────────────────────── */
function SignupModal({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    contest: "Receita Federal · AFRFB",
    routine: "Trabalho CLT + estudo nas horas vagas",
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  useEffect(() => { if (!open) setStep(0); }, [open]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape" && open) onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div className={`scrim${open ? " open" : ""}`}
         onClick={(e) => { if (e.target.classList.contains("scrim")) onClose(); }}>
      <div className="signup-modal" role="dialog" aria-modal="true">
        {step === 0 ? (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <Eyebrow>Próxima turma · maio 2026</Eyebrow>
              <button onClick={onClose} aria-label="Fechar"
                      style={{ background: "none", border: "none", padding: 4, cursor: "pointer", color: "var(--color-text-muted)" }}>
                <Icon name="x" size={18} />
              </button>
            </div>
            <h3 style={{ marginTop: 4, marginBottom: 8, fontSize: 22, lineHeight: 1.2 }}>Vamos conversar.</h3>
            <p style={{ fontSize: 14, color: "var(--color-text-body)", lineHeight: 1.6, marginBottom: 20 }}>
              A Gabriela ou alguém do time entra em contato pelo WhatsApp em até 24h. Sem disparo automático, sem robô.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label>Seu nome</label>
                <input value={form.name} onChange={set("name")} placeholder="Como te chamamos?" />
              </div>
              <div>
                <label>WhatsApp</label>
                <input value={form.whatsapp} onChange={set("whatsapp")} placeholder="(11) 9 0000-0000" />
              </div>
              <div>
                <label>Concurso-alvo</label>
                <select value={form.contest} onChange={set("contest")}>
                  <option>Receita Federal · AFRFB</option>
                  <option>INSS · técnico</option>
                  <option>TRT · analista judiciário</option>
                  <option>Polícia Federal</option>
                  <option>TJ / TRF / Tribunais</option>
                  <option>Banco do Brasil / Caixa</option>
                  <option>Ainda decidindo</option>
                </select>
              </div>
              <div>
                <label>Sua rotina hoje</label>
                <select value={form.routine} onChange={set("routine")}>
                  <option>Trabalho CLT + estudo nas horas vagas</option>
                  <option>Funcionalismo + transição para outro concurso</option>
                  <option>Estudo em tempo integral</option>
                  <option>Mãe / pai + estudo em casa</option>
                  <option>Outra</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <Button variant="ghost" onClick={onClose}>Cancelar</Button>
                <Button variant="primary" iconRight="arrow-right" onClick={() => setStep(1)} style={{ flex: 1 }}>
                  Confirmar inscrição
                </Button>
              </div>
              <small style={{ color: "var(--color-text-muted)", fontSize: 11, textAlign: "center", marginTop: 4 }}>
                Ao confirmar, você concorda em receber contato pelo WhatsApp.
              </small>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "12px 0" }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: "var(--color-primary-10)",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              marginBottom: 20, animation: "bounceIn 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}>
              <Icon name="check-circle" size={36} color="var(--color-primary)" strokeWidth={2.5} />
            </div>
            <Eyebrow>Confirmado</Eyebrow>
            <h3 style={{ marginTop: 8, marginBottom: 12, fontSize: 22 }}>
              Te chamamos em até 24h{form.name ? `, ${form.name.split(" ")[0]}` : ""}.
            </h3>
            <p style={{ fontSize: 14, color: "var(--color-text-body)", lineHeight: 1.7, marginBottom: 24 }}>
              A gente conversa sobre o <strong>{form.contest}</strong>, entende sua rotina e mostra como o Método VF cabe na sua semana.
            </p>
            <Button variant="primary" onClick={onClose} style={{ width: "100%" }}>Voltar pra página</Button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Theme override (driven by Tweaks) ─────────────── */
const PRIMARY_PALETTES = {
  azul:     { primary: "#0097F3", primaryLight: "#5EBEFD", primaryDark: "#1B4D8F", glow: "rgba(0,151,243,.40)" },
  vermelho: { primary: "#FC120A", primaryLight: "#FF5C55", primaryDark: "#9A0805", glow: "rgba(252,18,10,.40)" },
  amarelo:  { primary: "#FEBB03", primaryLight: "#FFD24D", primaryDark: "#A87800", glow: "rgba(254,187,3,.42)" },
};

function ThemeStyles({ palette, density, fontScale }) {
  const p = PRIMARY_PALETTES[palette] || PRIMARY_PALETTES.azul;
  const cssVars = `
    :root, [data-theme="dark"] {
      --color-primary: ${p.primary} !important;
      --color-primary-light: ${p.primaryLight} !important;
      --color-primary-dark: ${p.primaryDark} !important;
      --shadow-glow-primary: 0 8px 24px ${p.glow} !important;
      --section-padding-y: ${density}px !important;
    }
    html { font-size: ${fontScale}%; }
  `;
  return <style>{cssVars}</style>;
}

/* ─── App ────────────────────────────────────────────── */
const DEFAULT_TWEAKS = /*EDITMODE-BEGIN*/{
  "palette": "azul",
  "showAbout": true,
  "showPricing": true,
  "density": 96,
  "fontScale": 100,
  "heroBadge": "★ Próxima turma · Maio 2026 · 8 vagas"
}/*EDITMODE-END*/;

function App() {
  const [active, setActive] = useState("metodo");
  const [modal, setModal] = useState(false);
  const [t, setTweak] = useTweaks(DEFAULT_TWEAKS);

  const goTo = (id) => {
    setActive(id);
    if (id === "hero") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 64, behavior: "smooth" });
  };

  const openCta = () => setModal(true);

  // expose hero badge through global so Hero reads tweak
  useEffect(() => {
    window.__vfHeroBadge = t.heroBadge;
    window.dispatchEvent(new CustomEvent("vf-hero-badge-change"));
  }, [t.heroBadge]);

  return (
    <>
      <ThemeStyles palette={t.palette} density={t.density} fontScale={t.fontScale} />
      <Navbar active={active} onNav={goTo} onCta={openCta} showAbout={t.showAbout} />
      <Hero onCta={openCta} badge={t.heroBadge} />
      <Ticker />
      <Features />
      <Steps />
      {t.showAbout ? <Team /> : null}
      {t.showAbout ? <About /> : null}
      <Newsletter />
      <Footer />
      <SignupModal open={modal} onClose={() => setModal(false)} />
      <FloatingWhatsApp href="https://wa.me/" />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Cor de destaque">
          <TweakColor label="Paleta primária"
                      value={t.palette}
                      options={[
                        ["azul", "#0097F3"],
                        ["vermelho", "#FC120A"],
                        ["amarelo", "#FEBB03"],
                      ].map(([n, c]) => n)}
                      onChange={(v) => setTweak("palette", v)} />
          <p style={{ fontSize: 11, color: "var(--twk-muted, #9A9DA5)", margin: "-4px 0 8px", lineHeight: 1.5 }}>
            Troca a cor primary (links, botões, glows). Azul é o padrão de marca.
          </p>
        </TweakSection>

        <TweakSection label="Conteúdo">
          <TweakText label="Badge do hero" value={t.heroBadge}
                     onChange={(v) => setTweak("heroBadge", v)} />
          <TweakToggle label="Mostrar 'Sobre a Gabriela'"
                       value={t.showAbout}
                       onChange={(v) => setTweak("showAbout", v)} />
          <TweakToggle label="Mostrar Planos / Pricing"
                       value={t.showPricing}
                       onChange={(v) => setTweak("showPricing", v)} />
        </TweakSection>

        <TweakSection label="Layout">
          <TweakSlider label="Espaço entre seções" value={t.density}
                       min={48} max={160} step={8} unit="px"
                       onChange={(v) => setTweak("density", v)} />
          <TweakSlider label="Escala de fonte" value={t.fontScale}
                       min={85} max={120} step={1} unit="%"
                       onChange={(v) => setTweak("fontScale", v)} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);
