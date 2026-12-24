import { useState } from "react";
import { REQUIRED_STREAK_RANGE, useSettings } from "../storage/settings.js";
import { useI18n } from "../i18n/index.js";
import { version, author, license } from "../../package.json";

import classes from "./SettingsPage.module.css";
import AppHeader from "../components/AppHeader.jsx";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useSettings();
  const { texts, languages, selectLanguage } = useI18n(settings.language);
  const [language, setLanguage] = useState(settings.language);
  const [requiredStreak, setRequiredStreak] = useState(
    String(settings.requiredStreak),
  );

  const { min, max } = REQUIRED_STREAK_RANGE;
  const value = Number(requiredStreak);
  const valid = Number.isInteger(value) && value >= min && value <= max;

  function onSetLanguage(languageCode) {
    setLanguage(languageCode);
    selectLanguage(languageCode);
  }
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
            onChange={(e) => onSetLanguage(e.target.value)}
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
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
