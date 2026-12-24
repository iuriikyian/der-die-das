import { useNavigate, useParams } from "react-router-dom";
import Practice from "../components/Practice";
import { useSettings } from "../storage/settings.js";
import { useI18n } from "../i18n/index.js";
import AppHeader from "../components/AppHeader.jsx";

import classes from "./PracticePage.module.css";
import { useWordSets } from "../storage/wordSetStorage.js";

export default function PracticePage() {
  const { setId } = useParams();
  const navigate = useNavigate();
  const [settings] = useSettings();

  const { texts } = useI18n(settings.language);
  const [wordSets, setWordSets] = useWordSets();

  // Fall back to the first set if the stored one no longer exists.
  const activeWordSet = wordSets.find((s) => s.id === setId) ?? wordSets[0];

  function updateSet(id, words) {
    setWordSets((wordSets) =>
      wordSets.map((ws) => (ws.id === id ? ws.clone(words) : ws)),
    );
  }

  const total = activeWordSet?.words.length ?? 0;
  const learned =
    activeWordSet?.words.filter((w) => w.isLearned(settings.requiredStreak))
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
        title={texts.practice.progress(learned, total)}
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
        articles={activeWordSet.getArticles()}
        requiredStreak={settings.requiredStreak}
        onChange={(words) => updateSet(activeWordSet.id, words)}
      />
    </>
  );
}
