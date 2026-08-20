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
    desc: "Handwerksbetrieb auf einer Seite: Leistungen, Ablauf, Referenzen, Kontaktformular.",
    url: "https://tischlerei-baumgartner-demo.netlify.app",
    img: "/portfolio/tischlerei.jpg",
    from: "#3a2718",
    to: "#1c130c",
  },
  {
    name: "Wirtshaus Steiner",
    desc: "Gasthaus mit Speisekarte, Öffnungszeiten und Formular für Tischreservierungen.",
    url: "https://gastro-steiner-demo.netlify.app",
    img: "/portfolio/gastro.jpg",
    from: "#5c1a21",
    to: "#3b0f14",
  },
]

const ablauf = [
  { n: "01", title: "Sie schreiben mir", text: "Über das Formular oder direkt per E-Mail. Ein paar Sätze reichen. Wenn Sie lieber telefonieren, machen wir das danach aus." },
  { n: "02", title: "Angebot", text: "Ich melde mich mit einem Fixpreis für das, was Sie brauchen. Was nicht im Angebot steht, wird auch nicht verrechnet." },
  { n: "03", title: "Ich baue die Seite", text: "Zwischendurch bekommen Sie einen Link zur Vorschau. Änderungswünsche sind da noch problemlos möglich." },
  { n: "04", title: "Online stellen", text: "Ich richte Domain und Hosting ein und stelle die Seite live. Auf Wunsch übernehme ich danach die Wartung." },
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
          <a href="#kontakt" className="btn btn-primary">Kontakt</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div className="eyebrow"><span className="dot" />ich nehme gerade neue projekte an</div>
          <h1>Websites für kleine Betriebe <span className="accent">in Wien und Umgebung.</span></h1>
          <p className="lead">
            Ich bin Liam, im letzten Jahr der HTL für Informatik, und baue Websites für
            Handwerksbetriebe, Lokale und kleine Dienstleister. Sie reden dabei direkt mit
            dem, der die Seite auch tatsächlich baut. Keine Agentur, keine Zwischenstellen.
          </p>
          <div className="hero-ctas">
            <a href="#kontakt" className="btn btn-lime">Anfrage schicken</a>
            <a href="#portfolio" className="btn btn-outline">Beispiele ansehen</a>
          </div>
        </div>
      </section>

      <section className="leistungen" id="leistungen">
        <div className="wrap">
          <div className="leistungen-head">
            <div className="section-label"><span className="idx">01</span> Leistungen</div>
            <h2 className="section-title">Was eine Website bei mir kostet</h2>
            <p>Ich arbeite mit Fixpreisen. Sie wissen vor dem Start, was am Ende auf der Rechnung steht.</p>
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
            Dazu buchbar: Wartung ab € 15 im Monat. Damit kümmere ich mich um Updates,
            kleine Textänderungen und darum, dass die Seite erreichbar bleibt.
          </p>
        </div>
      </section>

      <section className="portfolio" id="portfolio">
        <div className="wrap">
          <div className="section-label"><span className="idx">02</span> Portfolio</div>
          <h2 className="section-title">Zwei Beispiele, wie so eine Seite aussehen kann</h2>
          <p className="portfolio-note">
            Beides sind Demoprojekte für erfundene Betriebe. Ich habe sie gebaut, um zu
            zeigen, wie ich arbeite, bevor ich die ersten echten Kunden habe.
          </p>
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
                  <span className="visit">→ Seite öffnen</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="ablauf">
        <div className="wrap">
          <div className="section-label"><span className="idx">03</span> Ablauf</div>
          <h2 className="section-title">So läuft das ab</h2>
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
              Ich bin 18, im letzten Jahrgang der HTL für Informatik, und programmiere seit
              ein paar Jahren. Irgendwann ist mir aufgefallen, wie viele Betriebe in meiner
              Umgebung entweder gar keine Website haben oder eine, die seit zehn Jahren
              niemand mehr angegriffen hat. Daraus ist das hier entstanden.
            </p>
            <p>
              Ich mache jedes Projekt selbst, vom ersten Entwurf bis zum Livegang. Das heißt
              für Sie: eine Ansprechperson, kurze Wege, und jemand, der auch in einem Jahr
              noch weiß, wie die Seite aufgebaut ist.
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
            <h2 className="section-title">Schreiben Sie mir</h2>
            <p>
              Ein paar Sätze zu Ihrem Betrieb und dem, was Sie brauchen, genügen fürs Erste.
              Ich antworte normalerweise innerhalb von ein bis zwei Tagen.
            </p>
            <div className="kontakt-detail">
              liam.daxboeck@gmail.com<br />
              Wien
            </div>
          </div>
          {sent ? (
            <div className="form-success">
              <p>Danke, Ihre Nachricht ist angekommen.</p>
              <p>Ich melde mich in den nächsten ein bis zwei Tagen bei Ihnen.</p>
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
                <label htmlFor="art">Worum geht es?</label>
                <select id="art" name="art" defaultValue="" required>
                  <option value="" disabled>Bitte auswählen</option>
                  <option>Neue Website</option>
                  <option>Bestehende Seite überarbeiten</option>
                  <option>Wartung einer bestehenden Seite</option>
                  <option>Etwas anderes</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="nachricht">Ihre Nachricht</label>
                <textarea id="nachricht" name="nachricht" required />
              </div>
              {error && <p className="form-error">{error}</p>}
              <button
                type="submit"
                className="btn btn-lime"
                disabled={sending}
                style={{ marginTop: "10px", alignSelf: "flex-start" }}
              >
                {sending ? "Wird gesendet…" : "Nachricht senden"}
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
