import { useState } from "react";
import { en } from "./en.js";
import { de } from "./de.js";

// UI languages: code -> name shown in its own language, texts.
const LANGUAGES = {
  en: { name: "English", texts: en },
  de: { name: "Deutsch", texts: de },
};

const LANGUAGES_LIST = Object.entries(LANGUAGES).map(([k, v]) => {
  return { name: v.name, code: k };
});

export const DEFAULT_LANGUAGE = "en";

function isKnownLanguageCode(languageCode) {
  return Object.hasOwn(LANGUAGES, languageCode);
}

// internalitazion hook.
export function useI18n(languageCode = DEFAULT_LANGUAGE) {
  const [langCode, setLangCode] = useState(
    isKnownLanguageCode(languageCode) ? languageCode : DEFAULT_LANGUAGE,
  );
  const languageData = LANGUAGES[langCode];
  return {
    languages: LANGUAGES_LIST,
    texts: languageData.texts,
    languageName: languageData.name,
    language: langCode,
    selectLanguage: (languageCode) => {
      const newLanguageCode = isKnownLanguageCode(languageCode)
        ? languageCode
        : DEFAULT_LANGUAGE;
      setLangCode(newLanguageCode);
    },
  };
}
