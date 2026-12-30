# Malte und Papa

Point-and-Click-Adventure für Browser und Handy, auf Deutsch (Standard) und Englisch. Reines HTML, CSS und JavaScript, ohne Build-Schritt.

**Welt 1: Urlaub auf Mallorca.** Zehn Kapitel vom Kofferpacken bis zum Rückflug.

## Demo und Spielversion

| Zweig | Bedeutung |
|---|---|
| `demo` | Demoversion. Hier landen alle Änderungen zuerst. |
| `main` | Spielversion. Wird nur aktualisiert, wenn der Besitzer die Live-Schaltung freigibt. |

Live schalten heißt: `demo` in `main` übernehmen. GitHub Pages liefert `main` aus. Die Versionsnummer steht in `start.js` (`NUMMER`).

## Aufbau

- `geschichte.js`: Grundlagen, Liste der Welten (`STORYS`), Helfer, Standardantworten
- `mallorca1.js`, `mallorca2.js`: Welt 1, Kapitel 1 bis 5 und 6 bis 10 (Räume, Rätsel, Dialoge, Tipps)
- `gegenstaende.js`: Gegenstände für das Inventar
- `figuren.js`: Figuren und ihre Kleidung
- `kulissen.js`: Schauplätze
- `sprache.js`: englische Fassung, der deutsche Satz ist der Schlüssel
- `zeichnung.js`: Zeichnung der Köpfe und Körper
- `engine.js`: Bedienung, Kamera, Speichern, Ton, Vollbild
- `start.js`: Titelbild und Versionsnummer (`NUMMER`)

Eine neue Welt braucht einen Eintrag in `STORYS`, eigene `K(...)`-Zeilen und eine eigene Datei nach dem Muster von `mallorca1.js`.

## Lokal starten und testen

```
npx http-server -p 8123
node tests/durchspielen.cjs desktop de     # oder: hoch | quer, de | en, optional Kapitel 1-10
node tests/affe.cjs 30                     # klickt wild herum und sucht Fehler
```

Die Tests brauchen `playwright`. Schriften: siehe Lizenzen in `schrift/`.
