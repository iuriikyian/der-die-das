import { Outlet } from "react-router-dom";
import { useLocalStorage } from "../useLocalStorage";
import { DEFAULT_SETTINGS, SETTINGS_KEY } from "../settings";
import { textsFor, TextsContext } from "../i18n";

export default function MainLayout() {
  const [storedSettings] = useLocalStorage(SETTINGS_KEY, DEFAULT_SETTINGS);
  // Stored settings may predate newer options; fill those from the defaults.
  const settings = { ...DEFAULT_SETTINGS, ...storedSettings };
  const texts = textsFor(settings.language);

  return (
    <TextsContext.Provider value={texts}>
      <Outlet></Outlet>
    </TextsContext.Provider>
  );
}
