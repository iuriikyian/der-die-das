import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./router.jsx";
import { useLocalStorage } from "./useLocalStorage.js";
import { DEFAULT_SETTINGS, SETTINGS_KEY } from "./settings.js";
import { textsFor } from "./i18n/index.js";

export default function App() {
  const [storedSettings] = useLocalStorage(SETTINGS_KEY, DEFAULT_SETTINGS);
  // Stored settings may predate newer options; fill those from the defaults.
  const settings = { ...DEFAULT_SETTINGS, ...storedSettings };
  const texts = textsFor(settings.language);

  useEffect(() => {
    document.title = texts.app.title;
    document.documentElement.lang = settings.language;
  }, [texts, settings.language]);

  return <RouterProvider router={router}></RouterProvider>;
}
