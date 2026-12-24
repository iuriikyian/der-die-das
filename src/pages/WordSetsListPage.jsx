import { useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import logoImage from "../assets/logo.png";

import classes from "./WordSetsListPage.module.css";
import { useWordSets } from "../storage/wordSetStorage";
import { useI18n } from "../i18n";
import { useSettings } from "../storage/settings";

export default function WordSetsListPage() {
  const [settings] = useSettings();
  const { texts } = useI18n(settings.language);
  const navigate = useNavigate();
  const [wordSets] = useWordSets();

  return (
    <>
      <AppHeader
        onCreate={() => navigate("new")}
        onSettings={() => navigate("settings")}
      />
      <main className={classes.content}>
        {wordSets.length == 0 && (
          <>
            <img src={logoImage} />
            <div className={classes.message}>
              <div>{texts.lists.noSetsMessage1}</div>
              <div>{texts.lists.noSetsMessage2}</div>
            </div>
            <div className={classes.commands}>
              <button onClick={() => navigate("new")}>
                {texts.lists.createNew}
              </button>
              <button onClick={() => navigate("import")}>
                {texts.lists.import}
              </button>
            </div>
          </>
        )}
        {wordSets.length > 0 && (
          <>
            <div className={classes.message}>{texts.lists.title}</div>
            <ul>
              {wordSets.map((wordsSet) => {
                return (
                  <li key={wordsSet.id}>
                    <button onClick={() => navigate(wordsSet.id)}>
                      {texts.import.buttonLabel(
                        wordsSet.id,
                        wordsSet.words.length,
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className={classes.commands}>
              <button onClick={() => navigate("import")}>
                {texts.lists.import}
              </button>
            </div>
          </>
        )}
      </main>
    </>
  );
}
