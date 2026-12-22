import { useNavigate } from "react-router-dom";
import { initialWordSets } from "../storage";
import { useLocalStorage } from "../useLocalStorage";
import { DEFAULT_SETTINGS, SETTINGS_KEY } from "../settings";
import { textsFor } from "../i18n";
import AppHeader from "../components/AppHeader";

import classes from "./WordSetsListPage.module.css";

export default function WordSetsListPage() {
  const navigate = useNavigate();
  const [storedSettings] = useLocalStorage(SETTINGS_KEY, DEFAULT_SETTINGS);
  // Stored settings may predate newer options; fill those from the defaults.
  const settings = { ...DEFAULT_SETTINGS, ...storedSettings };
  const texts = textsFor(settings.language);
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
