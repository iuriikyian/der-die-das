import { en } from "../i18n/en.js";
import { Word } from "./Word.js";

/**
 * A word set loaded from a text file:
 *
 *   id:wordset-1
 *   # animals
 *   das Mädchen
 *   der Junge
 *
 * Lines starting with `#` are comments and ignored,
 * every other non-empty line is "<article> <noun>".
 */
export class WordSet {
  constructor({ id, words }) {
    this.id = id;
    this.words = words;
  }
  /** `messages`: parser error texts in the UI language (English by default). */
  static fromText(text, messages = en.parser) {
    let setId;
    const entries = [];

    text.split(/\r?\n/).forEach((raw, index) => {
      const line = raw.trim();
      if (!line || line.startsWith("#")) {
        return;
      }

      if (line.startsWith("id:")) {
        const [key, ...value] = line.split(":");
        setId = value.join(":").trim();
        return;
      }

      const [article, ...nounParts] = line.split(/\s+/);
      const noun = nounParts.join(" ");
      if (!noun) {
        throw new Error(messages.badLine(index + 1, line));
      }
      entries.push({ article, noun, line: index + 1 });
    });

    const words = entries.map(({ article, noun }) => {
      // Same noun can appear with different articles (der/die See), so the id includes both.
      return new Word(article, noun);
    });

    return new WordSet({ id: setId ?? "wordset", words });
  }

  /**
   * Next word in random order. Every word is returned once per round before
   * any repeats; a new shuffled round starts when the previous one runs out.
   */
  next() {
    if (this.words.length === 0) {
      return null;
    }
    if (this.queue.length === 0) {
      this.queue = shuffle(this.words);
    }
    return this.queue.pop();
  }

  toObject() {
    return {
      id: this.id,
      words: this.words.map((w) => w.toObject()),
    };
  }

  toJSON() {
    return JSON.stringify(this.toObject());
  }

  // Plain-text form of a stored set, in the same format WordSet.parse reads.
  toText() {
    return [
      `id:${this.id}`,
      ...this.words.map((word) => `${word.article} ${word.noun}`),
    ].join("\n");
  }
  clone(newWords = null) {
    return new WordSet({
      id: this.id,
      words: newWords ? newWords : this.words.map((w) => w.clone()),
    });
  }
  getArticles() {
    return [...new Set(this.words.map((w) => w.article))];
  }
  static fromJSON(data) {
    const d = JSON.parse(data);
    return WordSet.fromObject(d);
  }
  static fromObject(obj) {
    return new WordSet({
      id: obj.id,
      words: obj.words.map((w) => Word.fromObject(w)),
    });
  }
}

// Fisher–Yates shuffle into a new array.
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
