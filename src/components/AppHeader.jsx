import { useTexts } from "../i18n/index.js";
import {
  BackIcon,
  EditIcon,
  PlusIcon,
  SaveIcon,
  SettingsIcon,
} from "./Icons.jsx";

import classes from "./AppHeader.module.css";

export default function AppHeader({
  onBack,
  onSave,
  onEdit,
  onSettings,
  onCreate,
}) {
  const texts = useTexts();
  return (
    <header className={classes.appHeader}>
      {onBack && (
        <button onClick={onBack}>
          <BackIcon />
        </button>
      )}
      {onCreate && (
        <button onClick={onCreate}>
          <PlusIcon />
        </button>
      )}
      <h1 className="title">{texts.app.title}</h1>
      {onEdit && (
        <button onClick={onEdit}>
          <EditIcon />
        </button>
      )}
      {onSave && (
        <button onClick={onSave}>
          <SaveIcon />
        </button>
      )}
      {onSettings && (
        <button onClick={onSettings}>
          <SettingsIcon />
        </button>
      )}
    </header>
  );
}
