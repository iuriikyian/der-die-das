import { useNavigate } from "react-router-dom";
import { initialWordSets } from "../storage";
import { useLocalStorage } from "../useLocalStorage";
import { useSettings } from "../settings";
import { useI18n } from "../i18n";
import AppHeader from "../components/AppHeader";

import classes from "./WordSetsListPage.module.css";

export default function WordSetsListPage() {
  const navigate = useNavigate();
  const { settings } = useSettings();
  const { texts } = useI18n(settings.language);
  const [wordSets] = useLocalStorage("de-artikel.sets", () =>
    initialWordSets(texts),
  );

  return (
    <>
      <AppHeader
        onCreate={() => navigate("new")}
        onSettings={() => navigate("settings")}
      />
      <main className={classes.content}>
        <ul>
          {wordSets.map((wordsSet) => {
            return (
              <li key={wordsSet.id}>
                <button onClick={() => navigate(wordsSet.id)}>
                  {wordsSet.name}
                </button>
              </li>
            );
          })}
        </ul>
      </main>
    </>
  );
}
