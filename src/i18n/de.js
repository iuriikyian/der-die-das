/** German UI texts; same keys as en.js. */
export const de = {
  app: {
    title: "Der-Die-Das",
    noSets:
      "Keine Wortsets. Klicke auf „Wortsets bearbeiten“, um eines anzulegen.",
    defaultSetName: "Standard",
    notFound: (setId) => `Wortliste nicht gefunden: ${setId}`,
  },

  practice: {
    noWords:
      "Dieses Set enthält keine Wörter. Klicke auf „Wortsets bearbeiten“, um welche hinzuzufügen.",
    allLearnedIcon: "🎉",
    allLearned: "Alle Wörter in diesem Set sind gelernt.",
    startOver: "Von vorn beginnen",
    wrongAnswer: (answer, article, noun) =>
      `Nicht „${answer}“ – richtig ist **${article}** ${noun}.`,
    next: "Weiter",
    streak: (value, required) => `${value} von ${required} richtig in Folge`,
    progress: (learned, total) => `${learned} von ${total} gelernt`,
  },

  editor: {
    newTitle: "Neues Wortset",
    editTitle: (name) => `„${name}“ bearbeiten`,
    hint: "Füge ein Wortset ein: eine Zeile `id:` mit dem Namen des Sets, dann pro Zeile `Artikel Nomen`. Zeilen, die mit `#` beginnen, sind Kommentare.",
    placeholder: "id:mein-wortset\ndas Mädchen\nder Junge\ndie Butter",
    noWords: "Das Wortset enthält keine Wörter",
    duplicateName: (name) =>
      `Ein Wortset „${name}“ gibt es bereits – ändere die Zeile „meta:id:“`,
    delete: "Löschen",
    deleteQuestion: "Wortliste löschen?",
  },

  parser: {
    badLine: (lineNumber, line) =>
      `Zeile ${lineNumber}: „<Artikel> <Nomen>“ erwartet, gefunden: „${line}“`,
    unknownArticle: (lineNumber, article, articles) =>
      `Zeile ${lineNumber}: unbekannter Artikel „${article}“, erwartet: ${articles.join(", ")}`,
  },

  settings: {
    title: "Einstellungen",
    language: "Sprache",
    requiredStreak: "Richtige Antworten in Folge, um ein Wort zu lernen",
    requiredStreakInvalid: (min, max) =>
      `Gib eine ganze Zahl von ${min} bis ${max} ein.`,
    about: "Über",
    version: "Version",
    author: "Autor",
    license: "Lizenz",
  },
  import: {
    message: "Verfügbare Wortlisten",
    buttonLabel: (name, count) =>
      `${name} (${count} ${count === 1 ? "Wort" : "Wörter"})`,
  },
  lists: {
    createNew: "Neu erstellen",
    import: "Vorhandene importieren",
    title: "Wortlisten",
    noSetsMessage1: "Es sind keine Wortlisten vorhanden.",
    noSetsMessage2: "Importiere oder erstelle Wortlisten.",
  },
  error: {
    ups: "Ups! Etwas ist schiefgelaufen ...",
    error: "Fehler:",
    goHome: "Zur Startseite",
  },
};
