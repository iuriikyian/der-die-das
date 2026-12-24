import { Link, useRouteError } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import classes from "./ErrorPage.module.css";
import { useI18n } from "../i18n";
import { useSettings } from "../storage/settings";

export default function ErrorPage() {
  const error = useRouteError();
  const [settings] = useSettings();
  const { texts } = useI18n(settings.language);
  return (
    <>
      <AppHeader></AppHeader>
      <main className={classes.page}>
        <header>
          <h2>{texts.error.ups}</h2>
        </header>
        <div>
          {error && error.message && (
            <>
              <h4>{texts.error.error}</h4>
              <p className={classes.error}>{error.message}</p>
            </>
          )}
          {error && error.error && error.error.message && (
            <>
              <h4>{texts.error.error}</h4>
              <p className="error">{error.error.message}</p>
            </>
          )}
        </div>
        <div className={classes.commands}>
          <Link to="/">{texts.error.goHome}</Link>
        </div>
      </main>
    </>
  );
}
