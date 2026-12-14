// ============================================================
//  EVENTS – hier trägst du neue Events ein
// ============================================================
//  So fügst du ein Event hinzu:
//  1. Kopiere einen kompletten Block von { bis },
//  2. Füge ihn unten vor dem ] ein (hinter dem Komma des letzten Blocks).
//  3. Ändere die Texte zwischen den Anführungszeichen "...".
//
//  datum:  Format JJJJ-MM-TT, zum Beispiel "2027-03-20"
//  uhrzeit: zum Beispiel "15:00 – 18:00 Uhr"
//
//  Die Reihenfolge ist egal, die Seite sortiert automatisch.
//  Vergangene Events werden grau mit "Vergangen" markiert.
//  Wenn du sie ganz ausblenden willst, ändere auf: false
// ============================================================
const SHOW_PAST_EVENTS = true;

const EVENTS = [
  {
    datum: "2026-12-19",
    uhrzeit: "14:00 – 18:00 Uhr",
    titel: "Winterbasar",
    ort: "Aula & Pausenhof, GBG",
    beschreibung: "Glühpunsch, Waffeln und selbstgemachte Geschenke. Alle Einnahmen unterstützen Schulprojekte."
  },
  {
    datum: "2027-02-12",
    uhrzeit: "17:00 – 21:00 Uhr",
    titel: "Faschingsparty",
    ort: "Mensa, GBG",
    beschreibung: "Kostüme, Musik und Spiele für die Klassen 5 bis 8. Das beste Kostüm gewinnt einen Preis."
  },
  {
    datum: "2027-03-20",
    uhrzeit: "10:00 – 15:00 Uhr",
    titel: "Sport- und Spieletag",
    ort: "Sporthalle, GBG",
    beschreibung: "Turniere, Mitmachstationen und Verpflegung. Meldet eure Teams bei uns an."
  }
];
