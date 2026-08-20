# Liam Daxböck — Webdesign

Eigene Verkaufs-Website. React + Vite.

## Lokal starten
```
npm install
npm run dev
```

## Für Netlify bauen
```
npm run build
```
Build command: `npm run build` · Publish directory: `dist`

## Vor dem Livegang anpassen
- `src/App.jsx`: E-Mail-Adresse im Kontaktbereich, Netlify-URLs der Portfolio-Projekte
- `src/LegalPages.jsx`: alle {{Platzhalter}} mit echten Gewerbedaten füllen
- Kontaktformular an einen Dienst anbinden (Netlify Forms oder Formspree)
