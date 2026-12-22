import { WordSet } from "./model/WordSet.js";
import { articlesOf } from "./articles.js";
import { en } from "./i18n/en.js";

const LEGACY_WORDS_KEY = "de-artikel.words";

// Initial word sets: the bundled sample, plus the old flat word list (if any) as "Default" in the UI language.
export function initialWordSets(texts = en) {
  const sets = [setFromWordSet(WordSet.loadSample())];

  let legacyWords = [];
  try {
    legacyWords = JSON.parse(localStorage.getItem(LEGACY_WORDS_KEY)) ?? [];
  } catch {
    // ignore unreadable legacy data
  }
  if (legacyWords.length > 0) {
    const articles = [...new Set(legacyWords.map((w) => w.article))];
    sets.push(
      createWordSet(
        texts.app.defaultSetName,
        articles,
        legacyWords.map((w) => ({ learned: false, ...w })),
      ),
    );
  }
  return sets;
}

/**
 * Stored set from a parsed WordSet; the set is named after its "meta:id:".
 * When `previous` is given (editing an existing set), the set keeps its id and
 * words that are still present keep their progress.
 */
export function setFromWordSet(wordSet, previousWordSet) {
  const previousWords = new Map(
    previousWordSet?.words.map((word) => [
      `${word.article} ${word.noun}`,
      word,
    ]),
  );
  const words = wordSet.words.map((word) => {
    const old = previousWords.get(`${word.article} ${word.noun}`);
    return old ? { ...word, ...old } : { ...word, id: crypto.randomUUID() };
  });
  return previousWordSet
    ? {
        ...previousWordSet,
        name: wordSet.id,
        articles: wordSet.articles,
        words,
      }
    : createWordSet(wordSet.id, wordSet.articles, words);
}

// Plain-text form of a stored set, in the same format WordSet.parse reads.
export function wordSetToText(wordSet) {
  return [
    `meta:id:${wordSet.name}`,
    `meta:a:${articlesOf(wordSet).join(" ")}`,
    ...wordSet.words.map((word) => `${word.article} ${word.noun}`),
  ].join("\n");
}

function createWordSet(name, articles, words = []) {
  return { id: crypto.randomUUID(), name, articles, words };
}
