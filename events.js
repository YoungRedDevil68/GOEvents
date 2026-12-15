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
    datum: "2026-12-22",
    uhrzeit: "09:00 – 13:00 Uhr",
    titel: "Weihnachtsfest",
    ort: "Schulgebäude & Aula",
    beschreibung: "Glühpunsch, Waffeln und selbstgemachte Geschenke."
  },
  {
    datum: "2026-12-21",
    uhrzeit: "12:00 – 15:00 Uhr",
    titel: "Volleyball-Turnier",
    ort: "Sporthalle",
    beschreibung: "Volleyball-Spaß mit Schülern und Lehrern."
  },
  {
    datum: "2027-01-15",
    uhrzeit: "08:00 – 15:30 Uhr",
    titel: "Model United Nations",
    ort: "Aula",
    beschreibung: "In einer simulierten UN-Sitzung wird weltpolitische Themen debattiert. Zuschauer sind erwünscht!"
  }
];
