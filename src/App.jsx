import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./router.jsx";
import { useSettings } from "./storage/settings.js";
import { useI18n } from "./i18n/index.js";

export default function App() {
  const [settings] = useSettings();
  const { texts } = useI18n(settings.language);

  useEffect(() => {
    document.title = texts.app.title;
    document.documentElement.lang = settings.language;
  }, [texts, settings.language]);

  return <RouterProvider router={router}></RouterProvider>;
}
