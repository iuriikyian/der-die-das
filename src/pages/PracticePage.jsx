import { useNavigate, useParams } from "react-router-dom";
import Practice from "../components/Practice";
import { initialWordSets } from "../storage";
import { useLocalStorage } from "../useLocalStorage";
import { articlesOf } from "../articles.js";
import { DEFAULT_SETTINGS, SETTINGS_KEY } from "../settings.js";
import { textsFor } from "../i18n/index.js";
import AppHeader from "../components/AppHeader.jsx";
import { isLearned } from "../model/learning.js";

import classes from "./PracticePage.module.css";

export default function PracticePage() {
  const { setId } = useParams();
  const navigate = useNavigate();

  const [storedSettings] = useLocalStorage(SETTINGS_KEY, DEFAULT_SETTINGS);
  // Stored settings may predate newer options; fill those from the defaults.
  const settings = { ...DEFAULT_SETTINGS, ...storedSettings };
  const texts = textsFor(settings.language);
  const [wordSets, setWordSets] = useLocalStorage("de-artikel.sets", () =>
    initialWordSets(texts),
  );

  // Fall back to the first set if the stored one no longer exists.
  const activeWordSet = wordSets.find((s) => s.id === setId) ?? wordSets[0];

  function updateSet(id, changes) {
    setWordSets(wordSets.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  }

  const total = activeWordSet?.words.length ?? 0;
  const learned =
    activeWordSet?.words.filter((w) => isLearned(w, settings.requiredStreak))
      .length ?? 0;
  const percent = total === 0 ? 0 : Math.round((learned / total) * 100);

  return (
    <>
      <AppHeader
        onBack={() => navigate("..")}
        onEdit={() => navigate("edit")}
      />
      <div
        className={classes.progress}
        title={texts.header.progress(learned, total)}
      >
        <div className={classes.progressBar}>
          <div
            className={classes.progressFill}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className={classes.progressLabel}>{percent}%</span>
      </div>
      <Practice
        key={activeWordSet.id}
        words={activeWordSet.words}
        articles={articlesOf(activeWordSet)}
        requiredStreak={settings.requiredStreak}
        onChange={(words) => updateSet(activeWordSet.id, { words })}
      />
    </>
  );
}
