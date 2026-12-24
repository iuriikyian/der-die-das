export class Word {
  constructor(article, noun) {
    this.id = `${article} ${noun}`;
    this.noun = noun;
    this.article = article;
    this.history = [];
    this.streak = 0;
    this.learned = false;
  }

  toObject() {
    return {
      id: this.id,
      noun: this.noun,
      article: this.article,
      history: this.history.map((item) => {
        return { ...item };
      }),
      streak: this.streak,
      learned: this.learned,
    };
  }

  static fromObject(obj) {
    const newWord = new Word(obj.article, obj.noun);
    newWord.id = obj.id;
    newWord.history = obj.history;
    newWord.streak = obj.streak;
    newWord.learned = obj.learned;
    return newWord;
  }

  // withProgressReset: Word with its learning progress cleared; the guess history is kept.
  clone(withProgressReset = false) {
    const newWord = new Word(this.article, this.noun);
    newWord.history = this.history.map((item) => {
      return { ...item };
    });
    newWord.streak = withProgressReset ? 0 : this.streak;
    newWord.learned = withProgressReset ? false : this.learned;
    return newWord;
  }

  /**
   * Whether `word` is learned: its streak of consecutive correct guesses has
   * reached `requiredStreak`. Derived rather than stored, so changing the
   * setting applies to all words at once. Words learned before streaks were
   * tracked (no `streak`, `learned: true`) stay learned.
   */
  isLearned(requiredStreak) {
    if (this.streak === undefined) {
      return Boolean(this.learned);
    }
    return this.streak >= requiredStreak;
  }

  /**
   * Word after guessing `article`: the guess is added to its history and the
   * streak of consecutive correct guesses grows or resets to 0.
   */
  applyGuess(article) {
    const correct = this.article === article;
    const newWord = this.clone();
    newWord.history = [
      ...(this.history ?? []),
      { guess: article, correct, at: new Date().toISOString() },
    ];
    newWord.streak = correct ? (this.streak ?? 0) + 1 : 0;
    return newWord;
  }
}
