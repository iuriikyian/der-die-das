import { useNavigate, useParams } from "react-router-dom";
import { useLocalStorage } from "../storage/useLocalStorage";
import { useI18n } from "../i18n";
import AppHeader from "../components/AppHeader";
import { useState } from "react";
import RichText from "../components/RichText";
import { WordSet } from "../model/WordSet";

import classes from "./EditorPage.module.css";
import { useSettings } from "../storage/settings";
import { useWordSets } from "../storage/wordSetStorage";

export default function EditorPage() {
  const { setId } = useParams();
  const navigate = useNavigate();
  const [settings] = useSettings();
  const { texts } = useI18n(settings.language);
  const [importValue, setImportValue] = useLocalStorage("ddd-import");
  const [wordSets, setWordSets] = useWordSets();
  const [error, setError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  let wordSet;
  if (setId) {
    wordSet = wordSets.find((ws) => ws.id === setId);
    if (!wordSet) {
      if (!isDeleting) {
        throw new Error(texts.app.notFound(setId));
      }
    }
  } else if (importValue) {
    wordSet = WordSet.fromJSON(importValue);
  }

  const initialText = wordSet ? wordSet.toText() : "";
  const [text, setText] = useState(initialText);

  const title = wordSet
    ? texts.editor.editTitle(wordSet.id)
    : texts.editor.newTitle;

  const existingWordSetNames = wordSets
    .filter((s) => s !== wordSet)
    .map((s) => s.id);

  function onDelete() {
    if (confirm(texts.editor.deleteQuestion)) {
      setIsDeleting(true);
      setWordSets((wordSets) => wordSets.filter((ws) => ws.id !== setId));
      navigate(wordSet ? "../.." : "..");
    }
  }
  function onSave() {
    try {
      let newWordSet = WordSet.fromText(text, texts.parser);
      if (newWordSet.words.length === 0) {
        throw new Error(texts.editor.noWords);
      }
      if (existingWordSetNames.includes(newWordSet.id)) {
        throw new Error(texts.editor.duplicateName(newWordSet.id));
      }
      if (importValue) {
        setWordSets((wordSets) => [
          ...wordSets.map((ws) => ws.clone()),
          newWordSet,
        ]);
        setImportValue(null);
      } else {
        if (wordSet) {
          setWordSets((prevWordSets) =>
            prevWordSets.map((wordSet) =>
              wordSet.id === newWordSet.id ? newWordSet : wordSet,
            ),
          );
        } else {
          setWordSets([...wordSets.map((ws) => ws.clone()), newWordSet]);
        }
      }
      navigate("..");
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <AppHeader onBack={() => navigate("..")} onSave={onSave} />
      <section className={classes.page}>
        <h2>{title}</h2>
        <p className={classes.hint}>
          <RichText text={texts.editor.hint} />
        </p>

        <textarea
          className={classes.wordsetText}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError(null);
          }}
          placeholder={texts.editor.placeholder}
          spellCheck={false}
          autoFocus
        />
        {error && <p className={classes.error}>{error}</p>}
        <div className={classes.commands}>
          <button className={classes.deleteBtn} onClick={onDelete}>
            {texts.editor.delete}
          </button>
        </div>
      </section>
    </>
  );
}
