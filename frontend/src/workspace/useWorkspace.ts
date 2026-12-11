import { useState, useEffect, useCallback, type SetStateAction } from "react";
import { decode, initial, transition, type Workspace } from "./model";
export { initial };
const key = "evo.workspace.v1";
function load(): Workspace {
  try {
    return decode(JSON.parse(localStorage.getItem(key) || "null") as unknown);
  } catch {
    return initial;
  }
}
export function useWorkspace() {
  const [state, write] = useState(load);
  const [error, setError] = useState("");
  const setState = useCallback((action: SetStateAction<Workspace>) => {
    const at = new Date().toISOString();
    write((old) =>
      transition(old, typeof action === "function" ? action(old) : action, at),
    );
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      setError("");
    } catch {
      setError(
        "Browser storage unavailable. Changes will last only for this session.",
      );
    }
  }, [state]);
  return { state, setState, error };
}
