/* FAPAM bilingual website — interactive homepage (vitrine + boutique + commande).
   Inline styles only; composes the design-system components from the bundle. */
const { Logo, Button, Badge, Card, Input, LanguageToggle, StatFigure, ChickMark, Crest } = window.FAPAMDesignSystem_e12436;
const C = window.FAPAM_COPY;
const { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor, TweakToggle } = window;
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroStyle": "video",
  "accent": "#E6A417",
  "showValues": true
}/*EDITMODE-END*/;

const WA = ({ s = 18, color = "currentColor" }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={color} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.02c-.24.68-1.42 1.32-1.95 1.36-.53.05-1.02.24-3.43-.71-2.9-1.14-4.75-4.1-4.9-4.29-.14-.19-1.17-1.56-1.17-2.97 0-1.41.74-2.11 1-2.4.24-.29.53-.36.71-.36l.51.01c.16 0 .38-.06.59.45.24.58.82 2 .89 2.14.07.14.12.31.02.5-.09.19-.14.31-.28.48l-.42.49c-.14.14-.29.29-.12.57.16.29.73 1.2 1.56 1.94 1.07.95 1.97 1.25 2.26 1.4.29.14.45.12.62-.07.17-.19.71-.83.9-1.12.19-.29.38-.24.64-.14.26.09 1.65.78 1.93.92.29.14.48.21.55.33.07.11.07.68-.17 1.36z"/>
  </svg>
);

function TopBar({ t }) {
  return (
    <div style={{ background: "var(--green-950)", color: "var(--text-on-dark-muted)", fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.03em" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "7px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>◦ {t.top}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--gold-300)" }}><WA s={14} /> +228 90 00 00 00</span>
      </div>
    </div>
  );
}

function Header({ t, lang, setLang }) {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "12px 28px", display: "flex", alignItems: "center", gap: 24 }}>
        <Logo size={34} showDescriptor={false} />
        <nav style={{ display: "flex", gap: 26, marginLeft: 20, flex: 1 }}>
          {t.nav.map((n, i) => (
            <a key={i} href="#" style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 15, color: i === 0 ? "var(--green-800)" : "var(--text-body)", textDecoration: "none" }}>{n}</a>
          ))}
        </nav>
        <LanguageToggle value={lang} onChange={setLang} size="sm" />
        <Button variant="accent" size="sm" iconLeft={<WA s={16} />}>{t.wa}</Button>
      </div>
    </header>
  );
}

function Hero({ t, heroStyle }) {
  const showSlot = heroStyle === "video";
  const bg = heroStyle === "clair"
    ? "radial-gradient(120% 95% at 80% 0%, #2f7d54 0%, transparent 62%), linear-gradient(160deg, var(--green-700), var(--green-900))"
    : "radial-gradient(115% 90% at 82% 6%, #24623f 0%, transparent 55%), linear-gradient(158deg, var(--green-900) 12%, var(--green-950))";
  return (
    <section style={{ position: "relative", overflow: "hidden", color: "var(--text-on-dark)", background: bg }}>
      {showSlot && <image-slot id="hero-bg" fit="cover" placeholder="Arrière-plan — déposez le GIF/vidéo : ponte → éclosion" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.92 }}></image-slot>}
      {showSlot && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(6,24,16,0.92) 0%, rgba(6,24,16,0.74) 40%, rgba(6,24,16,0.22) 74%, rgba(6,24,16,0) 100%)" }}></div>}
      <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", padding: "98px 28px 0" }}>
        <div style={{ maxWidth: 640 }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--gold-400)", marginBottom: 18 }}>{t.kicker}</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 58, lineHeight: 1.02, letterSpacing: "-0.025em", margin: 0 }}>
            {t.h1a}<br /><span style={{ color: "var(--gold-400)" }}>{t.h1b}</span>
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.6, color: "var(--text-on-dark-muted)", maxWidth: 520, margin: "22px 0 28px" }}>{t.heroSub}</p>
          <div style={{ display: "flex", gap: 12 }}>
            <Button variant="accent" size="lg">{t.ctaPrimary}</Button>
            <Button variant="inverse" size="lg" style={{ background: "transparent", color: "var(--text-on-dark)", border: "1.5px solid var(--border-inverse)" }}>{t.ctaGhost}</Button>
          </div>
        </div>
      </div>
      <div style={{ position: "relative", maxWidth: 1200, margin: "44px auto 0", padding: "26px 28px", borderTop: "1px solid var(--border-inverse)", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
        {t.stats.map((s, i) => <StatFigure key={i} value={s.v} unit={s.u} label={s.l} tone="light" />)}
      </div>
      <div style={{ height: 26 }} />
    </section>
  );
}

function Values({ t }) {
  return (
    <div style={{ background: "var(--green-700)", color: "var(--text-on-dark)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "14px 28px", display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", alignItems: "center", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, letterSpacing: "0.02em" }}>
        {t.values.map((v, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span style={{ color: "var(--gold-400)", margin: "0 10px" }}>◦</span>}
            <span>{v}</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function Shop({ t, onOrder }) {
  return (
    <section style={{ maxWidth: 1200, margin: "0 auto", padding: "68px 28px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 26 }}>
        <div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 36, letterSpacing: "-0.02em", color: "var(--text-strong)", margin: 0 }}>{t.shopTitle}</h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "var(--text-muted)", margin: "8px 0 0", maxWidth: 460 }}>{t.shopSub}</p>
        </div>
        <Badge variant="primary" size="md">Cobb 500 · Souche parentale</Badge>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
        {t.products.map((p, i) => (
          <Card key={i} variant="elevated" padding="none">
            <div style={{ background: "var(--gold-050)", height: 120, display: "flex", alignItems: "center", justifyContent: "center", borderBottom: "1px solid var(--border-subtle)" }}>
              <ChickMark variant={i === 1 ? "rounded" : "geometric"} size={72} />
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <Badge variant={p.tone} dot>{p.stock}</Badge>
              </div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--text-strong)", margin: "0 0 4px" }}>{p.n}</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-muted)", margin: "0 0 16px", minHeight: 38 }}>{p.d}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--green-800)" }}>{p.price}</span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--text-muted)" }}>{p.unit}</span>
                </div>
                <Button variant="primary" size="sm" onClick={onOrder}>{t.add}</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function OrderSection({ t, onSubmit }) {
  return (
    <section style={{ background: "var(--paper)", borderTop: "1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "68px 28px", display: "grid", gridTemplateColumns: "1.3fr 0.7fr", gap: 32, alignItems: "start" }}>
        <div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 36, letterSpacing: "-0.02em", color: "var(--text-strong)", margin: 0 }}>{t.orderTitle}</h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "var(--text-muted)", margin: "8px 0 24px", maxWidth: 520 }}>{t.orderSub}</p>
          <Card variant="elevated" padding="lg">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Input label={t.f.farm} placeholder="Ferme Kodjo" />
              <Input label={t.f.name} placeholder="Kwadzo A." />
              <Input label={t.f.qty} type="number" placeholder="500" />
              <Input label={t.f.date} type="date" />
              <div style={{ gridColumn: "1 / -1" }}>
                <Input label={t.f.msg} placeholder="…" />
              </div>
              <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
                <Button variant="accent" size="md" onClick={onSubmit}>{t.f.submit}</Button>
              </div>
            </div>
          </Card>
        </div>
        <Card variant="inverse" padding="lg" style={{ position: "sticky", top: 96 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <span style={{ width: 40, height: 40, borderRadius: 10, background: "var(--gold-500)", display: "grid", placeItems: "center", color: "var(--ink-950)" }}><WA s={22} /></span>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--text-on-dark)", margin: 0 }}>{t.waCard}</h3>
          </div>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.55, color: "var(--text-on-dark-muted)", margin: "0 0 18px" }}>{t.waCardSub}</p>
          <Button variant="accent" fullWidth iconLeft={<WA s={18} />}>{t.waBtn}</Button>
          <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--border-inverse)", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-on-dark-muted)", lineHeight: 1.7 }}>
            +228 90 00 00 00<br />contact@fapam.tg<br />Assanhoun · Djegbakondji
          </div>
        </Card>
      </div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer style={{ background: "var(--green-950)", color: "var(--text-on-dark-muted)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "52px 28px 24px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 28 }}>
        <div>
          <Logo size={34} tone="light" />
          <p style={{ fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.6, margin: "16px 0 0", maxWidth: 260 }}>{t.heroSub.split(".")[0]}.</p>
        </div>
        {[[t.footNav, t.nav], [t.footShop, t.products.map(p => p.n)], [t.footContact, ["+228 90 00 00 00", "contact@fapam.tg", "WhatsApp", "Assanhoun, Togo"]]].map((col, i) => (
          <div key={i}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--gold-300)", marginBottom: 14 }}>{col[0]}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {col[1].map((x, j) => <a key={j} href="#" style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-on-dark-muted)", textDecoration: "none" }}>{x}</a>)}
            </div>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "18px 28px", borderTop: "1px solid var(--border-inverse)", display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 12 }}>
        <span>{t.rights}</span>
        <span style={{ color: "var(--gold-300)" }}>Le poussin d'un jour, la fierté d'un pays.</span>
      </div>
    </footer>
  );
}

function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "var(--green-800)", color: "#fff", padding: "13px 22px", borderRadius: 10, boxShadow: "var(--shadow-xl)", fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 15, zIndex: 60, display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ color: "var(--gold-400)" }}>✓</span>{msg}
    </div>
  );
}

function App() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = React.useState("FR");
  const [toast, setToast] = React.useState("");
  const t = C[lang];
  const fire = () => { setToast(t.toast); clearTimeout(window.__tt); window.__tt = setTimeout(() => setToast(""), 2600); };
  return (
    <div style={{ background: "var(--white)", minHeight: "100vh", "--color-accent": tw.accent, "--gold-500": tw.accent }}>
      <TopBar t={t} />
      <Header t={t} lang={lang} setLang={setLang} />
      <Hero t={t} heroStyle={tw.heroStyle} />
      {tw.showValues && <Values t={t} />}
      <Shop t={t} onOrder={fire} />
      <OrderSection t={t} onSubmit={fire} />
      <Footer t={t} />
      <Toast msg={toast} />
      <TweaksPanel>
        <TweakSection label="En-tête" />
        <TweakRadio label="Fond du hero" value={tw.heroStyle} options={["video", "vert", "clair"]} onChange={(v) => setTweak("heroStyle", v)} />
        <TweakToggle label="Bandeau valeurs" value={tw.showValues} onChange={(v) => setTweak("showValues", v)} />
        <TweakSection label="Marque" />
        <TweakColor label="Accent" value={tw.accent} options={["#E6A417", "#F2B93D", "#D98A16", "#C4362E"]} onChange={(v) => setTweak("accent", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
