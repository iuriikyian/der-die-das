import { useState } from "react";
import {
  DEFAULT_SETTINGS,
  REQUIRED_STREAK_RANGE,
  SETTINGS_KEY,
} from "../settings.js";
import { LANGUAGES, useTexts } from "../i18n/index.js";
import { version, author, license } from "../../package.json";

import classes from "./SettingsPage.module.css";
import { useLocalStorage } from "../useLocalStorage.js";
import AppHeader from "../components/AppHeader.jsx";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const texts = useTexts();
  const navigate = useNavigate();
  const [storedSettings, setSettings] = useLocalStorage(
    SETTINGS_KEY,
    DEFAULT_SETTINGS,
  );
  // Stored settings may predate newer options; fill those from the defaults.
  const settings = { ...DEFAULT_SETTINGS, ...storedSettings };
  const [language, setLanguage] = useState(settings.language);
  const [requiredStreak, setRequiredStreak] = useState(
    String(settings.requiredStreak),
  );

  const { min, max } = REQUIRED_STREAK_RANGE;
  const value = Number(requiredStreak);
  const valid = Number.isInteger(value) && value >= min && value <= max;

  function onSave() {
    if (!valid) {
      return;
    }
    setSettings({ ...settings, language, requiredStreak: value });
    navigate("..");
  }

  return (
    <>
      <AppHeader onBack={() => navigate("..")} onSave={onSave} />
      <main className="page">
        <h2>{texts.settings.title}</h2>

        <label className={classes.setting}>
          <span>{texts.settings.language}</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {Object.entries(LANGUAGES).map(([code, { name }]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </label>

        <label className={classes.setting}>
          <span>{texts.settings.requiredStreak}</span>
          <input
            type="number"
            min={min}
            max={max}
            step={1}
            value={requiredStreak}
            onChange={(e) => setRequiredStreak(e.target.value)}
          />
        </label>
        {!valid && (
          <p className="error">
            {texts.settings.requiredStreakInvalid(min, max)}
          </p>
        )}

        <section className={classes.about}>
          <h3 className="title">{texts.settings.about}</h3>
          <dl className="info">
            <dt>{texts.settings.version}</dt>
            <dd>{version}</dd>
            <dt>{texts.settings.author}</dt>
            <dd>{author.name}</dd>
            <dt>{texts.settings.license}</dt>
            <dd>{license}</dd>
          </dl>
        </section>
      </main>
    </>
  );
}
