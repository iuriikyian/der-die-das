import { useNavigate, useParams } from "react-router-dom";
import { initialWordSets, setFromWordSet, wordSetToText } from "../storage";
import { useLocalStorage } from "../useLocalStorage";
import { useI18n } from "../i18n";
import AppHeader from "../components/AppHeader";
import { useState } from "react";
import RichText from "../components/RichText";
import { WordSet } from "../model/WordSet";

import classes from "./EditorPage.module.css";
import { useSettings } from "../settings";

export default function EditorPage() {
  const { setId } = useParams();
  const navigate = useNavigate();
  const { settings } = useSettings();
  const { texts } = useI18n(settings.language);
  const [wordSets, setWordSets] = useLocalStorage("de-artikel.sets", () =>
    initialWordSets(texts),
  );
  const [error, setError] = useState(null);

  const wordSet = wordSets.find((ws) => ws.id === setId);

  const initialText = wordSet ? wordSetToText(wordSet) : "";
  const [text, setText] = useState(initialText);

  const title = wordSet
    ? texts.editor.editTitle(wordSet.name)
    : texts.editor.newTitle;

  const existingWordSetNames = wordSets
    .filter((s) => s !== wordSet)
    .map((s) => s.name);

  function onDelete() {
    if (confirm("Delete the words set?")) {
      setWordSets((wordSets) => wordSets.filter((ws) => ws.id !== setId));
      navigate(wordSet ? "../.." : "..");
    }
  }
  function onSave() {
    try {
      let newWordSet = WordSet.parse(text, texts.parser);
      if (newWordSet.words.length === 0) {
        throw new Error(texts.editor.noWords);
      }
      if (existingWordSetNames.includes(newWordSet.id)) {
        throw new Error(texts.editor.duplicateName(newWordSet.id));
      }
      if (wordSet) {
        newWordSet = setFromWordSet(newWordSet, wordSet);
        setWordSets((prevWordSets) =>
          prevWordSets.map((wordSet) =>
            wordSet.id === newWordSet.id ? newWordSet : wordSet,
          ),
        );
      } else {
        const set = setFromWordSet(newWordSet);
        setWordSets([...wordSets, set]);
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
        <div class={classes.commands}>
          <button className={classes.deleteBtn} onClick={onDelete}>
            {texts.editor.delete}
          </button>
        </div>
      </section>
    </>
  );
}
