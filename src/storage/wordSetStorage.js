import { WordSet } from "../model/WordSet";
import { useLocalStorage } from "./useLocalStorage";

export function useWordSets(storageKey = "ddd-sets") {
  const [storageValue, setStorageValue] = useLocalStorage(storageKey, []);

  let sets = [];
  try {
    sets = storageValue.map((item) => WordSet.fromObject(item));
  } catch (ex) {
    // ignore
  }

  function setStorageValueWrapper(setsList) {
    if (typeof setsList === "function") {
      setStorageValue((prevValue) => {
        const sets = prevValue.map((item) => WordSet.fromObject(item));
        return setsList(sets).map((item) => item.toObject());
      });
    } else {
      setStorageValue(setsList.map((s) => s.toObject()));
    }
  }

  return [sets, setStorageValueWrapper];
}
