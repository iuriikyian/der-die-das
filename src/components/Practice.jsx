import { useEffect, useState } from "react";
import { useI18n } from "../i18n/index.js";
import RichText from "./RichText.jsx";

import classes from "./Practice.module.css";
import { useSettings } from "../storage/settings.js";

// Color class for an article, by its position in the set's article list.
export function articleColor(articles, article) {
  const index = articles.indexOf(article);
  return index < 0 ? "" : `c${index % 4}`;
}

// Random unlearned word, avoiding the previous one when there's another choice.
function pickWord(words, requiredStreak, previousId) {
  const pool = words.filter((w) => !w.isLearned(requiredStreak));
  const others = pool.filter((w) => w.id !== previousId);
  const candidates = others.length > 0 ? others : pool;
  return candidates[Math.floor(Math.random() * candidates.length)]?.id ?? null;
}

export default function Practice({
  words,
  articles,
  requiredStreak,
  onChange,
}) {
  const [settings] = useSettings();
  const { texts } = useI18n(settings.language);
  const [currentId, setCurrentId] = useState(() =>
    pickWord(words, requiredStreak),
  );
  const [answer, setAnswer] = useState(null);

  const current = words.find((w) => w.id === currentId);
  const isCorrect = answer !== null && answer === current?.article;
  console.log("Practice");
  function next() {
    console.log("next");
    setAnswer(null);
    setCurrentId(pickWord(words, requiredStreak, currentId));
  }

  function choose(article) {
    console.log("choose: ", article);
    if (!current || answer) {
      return;
    }
    setAnswer(article);
    onChange(
      words.map((word) =>
        word.id === current.id ? word.applyGuess(article) : word,
      ),
    );
  }

  // Correct answers move on automatically; wrong ones wait for "Next".
  useEffect(() => {
    if (!isCorrect) {
      return;
    }
    const timer = setTimeout(next, 800);
    return () => clearTimeout(timer);
  });

  // Words were added while nothing was left to practice.
  useEffect(() => {
    if (!current && words.some((w) => !w.isLearned(requiredStreak))) {
      setCurrentId(pickWord(words, requiredStreak));
    }
  }, [current, words, requiredStreak]);

  function resetProgress() {
    onChange(words.map((word) => word.clone(true)));
    setAnswer(null);
    setCurrentId(null);
  }

  return (
    <>
      <section className={classes.cardArea}>
        {words.length === 0 ? (
          <div className={classes.card}>
            <p className={classes.empty}>{texts.practice.noWords}</p>
          </div>
        ) : !current ? (
          <div className={classes.card}>
            <p className={classes.cardWord}>{texts.practice.allLearnedIcon}</p>
            <p className={classes.message}>{texts.practice.allLearned}</p>
            <button onClick={resetProgress}>{texts.practice.startOver}</button>
          </div>
        ) : (
          <div
            className={`${classes.card} ${answer ? (isCorrect ? classes.correct : classes.wrong) : ""}`}
          >
            <p className={classes.cardWord}>
              {answer && (
                <span
                  className={`article ${articleColor(articles, current.article)}`}
                >
                  {current.article}{" "}
                </span>
              )}
              {current.noun}
            </p>
            <Streak value={current.streak ?? 0} required={requiredStreak} />
            {answer && !isCorrect && (
              <>
                <p>
                  <RichText
                    text={texts.practice.wrongAnswer(
                      answer,
                      current.article,
                      current.noun,
                    )}
                  />
                </p>
                <button onClick={next}>{texts.practice.next}</button>
              </>
            )}
          </div>
        )}
      </section>

      <footer className={classes.footer}>
        {articles.map((a) => (
          <button
            key={a}
            className={`${classes.articleBtn} ${classes[articleColor(articles, a)]}`}
            onClick={() => choose(a)}
            disabled={!current || answer !== null}
          >
            {a}
          </button>
        ))}
      </footer>
    </>
  );
}

// Dots showing correct guesses in a row towards `required`.
function Streak({ value, required }) {
  const { texts } = useI18n();
  console.log("Streak");
  return (
    <p
      className={classes.streak}
      title={texts.practice.streak(value, required)}
    >
      {Array.from({ length: required }, (_, i) => (
        <span key={i} className={i < value ? classes.filled : ""} />
      ))}
    </p>
  );
}
