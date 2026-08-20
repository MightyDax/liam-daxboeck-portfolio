import { useState } from "react"
import { Impressum, Datenschutz } from "./LegalPages.jsx"

const pakete = [
  {
    tag: "Basic",
    price: "ab € 190",
    items: ["1 Seite", "Template-basiert, angepasst", "Mobile-optimiert", "Kontaktformular"],
  },
  {
    tag: "Standard",
    price: "ab € 390",
    featured: true,
    items: ["3–5 Seiten", "Individuelleres Design", "Google My Business Setup", "Basis-SEO"],
  },
  {
    tag: "Premium",
    price: "ab € 690",
    items: ["Beliebig viele Seiten", "Buchung, Katalog, Mehrsprachigkeit", "Automatisierung möglich", "Individuelles Design"],
  },
]

const portfolio = [
  {
    name: "Tischlerei Baumgartner",
    desc: "One-Pager für einen Handwerksbetrieb — Massivholzmöbel, Ablauf, Referenzen.",
    url: "https://tischlerei-baumgartner-demo.netlify.app",
    img: "/portfolio/tischlerei.jpg",
    from: "#3a2718",
    to: "#1c130c",
  },
  {
    name: "Wirtshaus Steiner",
    desc: "Website für ein Gasthaus — Speisekarte, Öffnungszeiten, Reservierung.",
    url: "https://gastro-steiner-demo.netlify.app",
    img: "/portfolio/gastro.jpg",
    from: "#5c1a21",
    to: "#3b0f14",
  },
]

const ablauf = [
  { n: "01", title: "Erste Anfrage", text: "Du schreibst mir kurz, was du brauchst — per Formular oder E-Mail. Auf Wunsch danach auch telefonisch." },
  { n: "02", title: "Konzept & Angebot", text: "Fixpreis-Angebot basierend auf dem gewünschten Paket, keine versteckten Kosten." },
  { n: "03", title: "Umsetzung", text: "Ich baue die Seite, du bekommst zwischendurch eine Vorschau zum Freigeben." },
  { n: "04", title: "Übergabe & Wartung", text: "Seite geht live, optional mit laufendem Wartungs-Abo für Updates und Änderungen." },
]

export default function App() {
  const [page, setPage] = useState("home")
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError("")
    const data = new FormData(e.target)
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      })
      if (!res.ok) throw new Error()
      setSent(true)
    } catch {
      setError("Senden fehlgeschlagen. Bitte schreib mir direkt an liam.daxboeck@gmail.com")
    } finally {
      setSending(false)
    }
  }

  if (page === "impressum") return <Impressum onBack={() => setPage("home")} />
  if (page === "datenschutz") return <Datenschutz onBack={() => setPage("home")} />

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="logo">Liam <span className="brk">/</span> Daxböck</div>
          <nav className="main-nav">
            <a href="#leistungen">leistungen</a>
            <a href="#portfolio">portfolio</a>
            <a href="#ueber-mich">über-mich</a>
            <a href="#kontakt">kontakt</a>
          </nav>
          <a href="#kontakt" className="btn btn-primary">Anfrage stellen</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div className="eyebrow"><span className="dot" />verfügbar für neue projekte</div>
          <h1>Websites für kleine Betriebe, <span className="accent">ohne Agentur-Aufpreis.</span></h1>
          <p className="lead">
            Ich baue schnelle, klare Websites für Handwerker, Gastro und kleine Unternehmen —
            von der ersten Idee bis zum laufenden Betrieb. HTL-Informatik-Hintergrund,
            direkter Kontakt, faire Preise.
          </p>
          <div className="hero-ctas">
            <a href="#kontakt" className="btn btn-lime">Projekt anfragen</a>
            <a href="#portfolio" className="btn btn-outline">Arbeiten ansehen</a>
          </div>
        </div>
      </section>

      <section className="leistungen" id="leistungen">
        <div className="wrap">
          <div className="leistungen-head">
            <div className="section-label"><span className="idx">01</span> Leistungen</div>
            <h2 className="section-title">Feste Pakete, klare Preise.</h2>
            <p>Kein Stundensatz-Rätselraten — du weißt vorher, was deine Website kostet.</p>
          </div>
          <div className="pricing-grid">
            {pakete.map((p) => (
              <div className={`price-card${p.featured ? " featured" : ""}`} key={p.tag}>
                <div className="tag">{p.tag}</div>
                <h3>{p.tag}-Paket</h3>
                <div className="price">{p.price}</div>
                <ul>
                  {p.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="wartung-note">
            + Wartungs-Abo ab € 15/Monat für laufende Updates, Änderungen und Hosting-Betreuung.
          </p>
        </div>
      </section>

      <section className="portfolio" id="portfolio">
        <div className="wrap">
          <div className="section-label"><span className="idx">02</span> Portfolio</div>
          <h2 className="section-title">Zwei Beispielprojekte.</h2>
          <div className="portfolio-grid">
            {portfolio.map((p) => (
              <a className="portfolio-card" key={p.name} href={p.url} target="_blank" rel="noreferrer">
                <div className="preview" style={{ background: `linear-gradient(150deg, ${p.from}, ${p.to})` }}>
                  {p.img ? (
                    <img
                      src={p.img}
                      alt={`Screenshot der Website ${p.name}`}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.style.display = "none" }}
                    />
                  ) : (
                    <span className="swatch">{p.name}</span>
                  )}
                </div>
                <div className="meta">
                  <h4>{p.name}</h4>
                  <p>{p.desc}</p>
                  <span className="visit">→ live ansehen</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="ablauf">
        <div className="wrap">
          <div className="section-label"><span className="idx">03</span> Ablauf</div>
          <h2 className="section-title">So läuft ein Projekt ab.</h2>
          <div className="ablauf-list">
            {ablauf.map((a) => (
              <div className="ablauf-step" key={a.n}>
                <span className="num">{a.n}</span>
                <h4>{a.title}</h4>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ueber" id="ueber-mich">
        <div className="wrap ueber-inner">
          <div>
            <div className="section-label"><span className="idx">04</span> Über mich</div>
            <h2 className="section-title">Liam Daxböck</h2>
          </div>
          <div className="ueber-body">
            <p>
              Ich bin im letzten Jahr der HTL Informatik und baue nebenbei Websites für
              kleine Betriebe in der Region — angefangen hat das aus Interesse an
              Webentwicklung, mittlerweile ist daraus ein kleines, ernsthaftes Angebot
              geworden.
            </p>
            <p>
              Ich übernehme jedes Projekt selbst, von der Planung bis zum Deployment —
              kein Callcenter, keine Zwischenstationen, direkter Kontakt mit mir.
            </p>
            <div className="ueber-tags">
              <span>React</span>
              <span>Angular</span>
              <span>TypeScript</span>
              <span>HTML/CSS/JS</span>
              <span>Node.js</span>
              <span>WordPress</span>
              <span>Git</span>
              <span>REST-APIs</span>
              <span>Automatisierung</span>
              <span>HTL Informatik</span>
            </div>
          </div>
        </div>
      </section>

      <section className="kontakt" id="kontakt">
        <div className="wrap kontakt-inner">
          <div className="kontakt-info">
            <div className="section-label"><span className="idx">05</span> Kontakt</div>
            <h2 className="section-title">Projekt anfragen.</h2>
            <p>Kurze Beschreibung reicht — ich melde mich innerhalb von 1–2 Tagen zurück.</p>
            <div className="kontakt-detail">
              liam.daxboeck@gmail.com<br />
              Wien
            </div>
          </div>
          {sent ? (
            <div className="form-success">
              <p>Danke, deine Anfrage ist angekommen.</p>
              <p>Ich melde mich innerhalb von 1–2 Tagen zurück.</p>
            </div>
          ) : (
            <form
              className="kontakt-form"
              name="anfrage"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="form-name" value="anfrage" />
              <p hidden><input name="bot-field" /></p>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" name="name" required />
              </div>
              <div className="field">
                <label htmlFor="email">E-Mail</label>
                <input id="email" type="email" name="email" required />
              </div>
              <div className="field">
                <label htmlFor="art">Art der Anfrage</label>
                <select id="art" name="art" defaultValue="" required>
                  <option value="" disabled>Bitte wählen</option>
                  <option>Neue Website</option>
                  <option>Redesign / Überarbeitung</option>
                  <option>Wartung bestehender Seite</option>
                  <option>Sonstiges</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="nachricht">Nachricht</label>
                <textarea id="nachricht" name="nachricht" required />
              </div>
              {error && <p className="form-error">{error}</p>}
              <button
                type="submit"
                className="btn btn-lime"
                disabled={sending}
                style={{ marginTop: "10px", alignSelf: "flex-start" }}
              >
                {sending ? "Wird gesendet…" : "Anfrage senden"}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer>
        <div className="wrap footer-inner">
          <div>Liam Daxböck</div>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <button onClick={() => setPage("impressum")} className="footer-link">impressum</button>
            <button onClick={() => setPage("datenschutz")} className="footer-link">datenschutz</button>
            <span>© 2026</span>
          </div>
        </div>
      </footer>
    </>
  )
}
