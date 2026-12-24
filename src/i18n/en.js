/**
 * English UI texts and labels. Functions build texts that contain values.
 * In texts rendered with <RichText>, `code` and **bold** mark formatting.
 * Other languages must have the same keys.
 */
export const en = {
  app: {
    title: "Der-Die-Das",
    noSets: 'No word sets. Click "Edit sets" to create one.',
    defaultSetName: "Default",
    notFound: (setId) => `Wordset is not found: ${setId}`,
  },

  practice: {
    noWords: 'This set has no words. Click "Edit sets" to add some.',
    allLearnedIcon: "🎉",
    allLearned: "All words in this set are learned.",
    startOver: "Start over",
    wrongAnswer: (answer, article, noun) =>
      `Not "${answer}" — it's **${article}** ${noun}.`,
    next: "Next",
    streak: (value, required) => `${value} of ${required} correct in a row`,
    progress: (learned, total) => `${learned} of ${total} learned`,
  },

  editor: {
    newTitle: "New word set",
    editTitle: (name) => `Edit "${name}"`,
    hint: "Paste a word set: `id:` line with the set name, then one `article noun` per line. Lines starting with `#` are comments.",
    placeholder: "id:my-wordset\ndas Mädchen\nder Junge\ndie Butter",
    noWords: "The word set has no words",
    duplicateName: (name) =>
      `A word set "${name}" already exists — change the "id:" line`,
    delete: "Delete",
    deleteQuestion: "Delete the words set?",
  },

  parser: {
    badLine: (lineNumber, line) =>
      `Line ${lineNumber}: expected "<article> <noun>", got "${line}"`,
    unknownArticle: (lineNumber, article, articles) =>
      `Line ${lineNumber}: unknown article "${article}", expected one of ${articles.join(", ")}`,
  },

  settings: {
    title: "Settings",
    language: "Language",
    requiredStreak: "Correct guesses in a row to learn a word",
    requiredStreakInvalid: (min, max) =>
      `Enter a whole number from ${min} to ${max}.`,
    about: "About",
    version: "Version",
    author: "Author",
    license: "License",
  },
  import: {
    message: "Available word sets",
    buttonLabel: (name, count) =>
      `${name} (${count} ${count === 1 ? "word" : "words"})`,
  },
  lists: {
    createNew: "Create new",
    import: "Import existing",
    title: "Word sets",
    noSetsMessage1: "There are no word sets to use.",
    noSetsMessage2: "Import or create word sets.",
  },
  error: {
    ups: "Ups! Something wrong...",
    error: "Error:",
    goHome: "Go to Home",
  },
};
