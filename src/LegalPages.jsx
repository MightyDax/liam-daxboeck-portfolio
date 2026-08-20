// Platzhalter-Vorlage für Impressum & Datenschutz.
// Vor Übergabe an den Kunden alle {{...}}-Platzhalter mit echten Daten ersetzen.

const business = {
  name: "Liam Daxböck",
  form: "{{Rechtsform, z.B. e.U.}}",
  address: "{{Straße Hausnummer, PLZ Ort}}",
  phone: "{{Telefonnummer}}",
  email: "{{E-Mail-Adresse}}",
  gewerbe: "{{Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik}}",
  behoerde: "{{Bezirkshauptmannschaft / Magistrat}}",
  wko: "{{Zuständige Landeskammer, z.B. WKO Niederösterreich}}",
  uid: "{{UID-Nummer, falls vorhanden}}",
}

function LegalShell({ title, children, onBack }) {
  return (
    <div style={{ background: "#f3f4f1", minHeight: "100vh", padding: "60px 32px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "#4a515c",
            fontFamily: "JetBrains Mono",
            fontSize: "0.85rem",
            cursor: "pointer",
            marginBottom: 32,
            padding: 0,
          }}
        >
          ← Zurück zur Startseite
        </button>
        <h1 style={{ fontFamily: "Space Grotesk", fontWeight: 600, fontSize: "2.2rem", marginBottom: 28 }}>
          {title}
        </h1>
        <div style={{ fontSize: "0.98rem", lineHeight: 1.7, color: "#262c35" }}>{children}</div>
      </div>
    </div>
  )
}

export function Impressum({ onBack }) {
  return (
    <LegalShell title="Impressum" onBack={onBack}>
      <p>Angaben gemäß § 5 ECG, § 25 Mediengesetz:</p>
      <p>
        {business.name} ({business.form})<br />
        {business.address}
      </p>
      <p>
        Telefon: {business.phone}<br />
        E-Mail: {business.email}
      </p>
      <p>
        Gewerbe: {business.gewerbe}<br />
        Gewerbebehörde: {business.behoerde}<br />
        Mitglied der: {business.wko}
      </p>
      <p>UID-Nummer: {business.uid}</p>
      <p>
        <strong>Streitschlichtung:</strong> Die Europäische Kommission stellt eine Plattform zur
        Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/. Wir sind nicht
        verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </LegalShell>
  )
}

export function Datenschutz({ onBack }) {
  return (
    <LegalShell title="Datenschutzerklärung" onBack={onBack}>
      <h3 style={{ fontFamily: "Space Grotesk", fontSize: "1.2rem" }}>Verantwortlicher</h3>
      <p>
        {business.name}, {business.address}, {business.email}
      </p>

      <h3 style={{ fontFamily: "Space Grotesk", fontSize: "1.2rem" }}>Kontaktformular</h3>
      <p>
        Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben
        (Name, E-Mail-Adresse, Nachrichteninhalt) zur Bearbeitung der Anfrage und für den Fall
        von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre
        Einwilligung weiter. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.
      </p>

      <h3 style={{ fontFamily: "Space Grotesk", fontSize: "1.2rem" }}>Speicherdauer</h3>
      <p>
        Die im Kontaktformular erhobenen Daten verbleiben bei uns, bis Sie uns zur Löschung
        auffordern, Ihre Einwilligung widerrufen oder der Zweck für die Datenspeicherung
        entfällt. Zwingende gesetzliche Aufbewahrungsfristen bleiben unberührt.
      </p>

      <h3 style={{ fontFamily: "Space Grotesk", fontSize: "1.2rem" }}>Ihre Rechte</h3>
      <p>
        Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung
        der Verarbeitung Ihrer gespeicherten Daten sowie ein Beschwerderecht bei der
        österreichischen Datenschutzbehörde.
      </p>

      <h3 style={{ fontFamily: "Space Grotesk", fontSize: "1.2rem" }}>Hosting</h3>
      <p>
        {"{{Hosting-Anbieter, z.B. Netlify Inc.}}"} — Details zum jeweiligen
        Auftragsverarbeitungsvertrag auf Anfrage.
      </p>
    </LegalShell>
  )
}
