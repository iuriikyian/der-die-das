import { useLoaderData, useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";

import classes from "./WordSetsImportPage.module.css";
import { useLocalStorage } from "../storage/useLocalStorage";
import { WordSet } from "../model/WordSet";
import { useI18n } from "../i18n";
import { useSettings } from "../storage/settings";

// const SERVER_URL = "http://localhost:5173/word-sets";
const SERVER_URL =
  "https://raw.githubusercontent.com/iuriikyian/der-die-das/main/public/word-sets/";

export async function loader() {
  const url = `${SERVER_URL}/index.json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Fail to fetch list of word sets from: ${url}`);
  }
  return await response.json();
}

async function fetchWordSet(fileName) {
  const url = `${SERVER_URL}/${fileName}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Fail to fetch word set from : ${url}`);
  }
  return await response.text();
}

export default function WordSetsImportPage() {
  const navigate = useNavigate();
  const [settings] = useSettings();
  const { texts } = useI18n(settings.language);
  const wordSets = useLoaderData();
  const [importValue, setImportValue] = useLocalStorage("ddd-import");

  async function onLoadWordsSet(fileName) {
    console.log(fileName);
    const data = await fetchWordSet(fileName);
    const ws = WordSet.fromText(data);
    setImportValue(ws.toJSON());
    navigate("../new");
  }

  return (
    <>
      <AppHeader onBack={() => navigate("..")} />
      <main className={classes.content}>
        <div className={classes.message}>{texts.import.message}</div>
        <ul>
          {wordSets.map((ws) => (
            <li key={ws.file}>
              <button onClick={() => onLoadWordsSet(`${ws.file}`)}>
                {texts.import.buttonLabel(ws.name, ws.size)}
              </button>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
