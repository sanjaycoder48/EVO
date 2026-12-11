export interface Task {
  id: string;
  title: string;
  done: boolean;
}
export interface Activity {
  text: string;
  at: string;
}
export interface Workspace {
  name: string;
  level: string;
  goal: string;
  subjects: string;
  language: string;
  pace: string;
  style: string;
  tasks: Task[];
  updates: Activity[];
}
export const initial: Workspace = {
  name: "",
  level: "",
  goal: "",
  subjects: "", language: "", pace: "", style: "",
  tasks: [],
  updates: [],
};
const record = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null;
const task = (v: unknown): v is Task =>
  record(v) &&
  typeof v.id === "string" &&
  typeof v.title === "string" &&
  typeof v.done === "boolean";
const activity = (v: unknown): v is Activity =>
  record(v) &&
  typeof v.text === "string" &&
  typeof v.at === "string" &&
  Number.isFinite(Date.parse(v.at));
export function decode(v: unknown): Workspace {
  if (
    !record(v) ||
    typeof v.name !== "string" ||
    typeof v.level !== "string" ||
    typeof v.goal !== "string" ||
    !Array.isArray(v.tasks) ||
    !v.tasks.every(task)
  )
    return initial;
  return {
    name: v.name,
    level: v.level,
    goal: v.goal,
    subjects: typeof v.subjects === 'string' ? v.subjects : '',
    language: typeof v.language === 'string' ? v.language : '',
    pace: typeof v.pace === 'string' ? v.pace : '',
    style: typeof v.style === 'string' ? v.style : '',
    tasks: v.tasks,
    updates: Array.isArray(v.updates)
      ? v.updates.filter(activity).slice(0, 30)
      : [],
  };
}
export function transition(
  old: Workspace,
  next: Workspace,
  at: string,
): Workspace {
  if (next === initial) return initial;
  const changes: string[] = [];
  if (old.goal !== next.goal) changes.push("Learning goal updated");
  if (old.name !== next.name || old.level !== next.level)
    changes.push("Learner profile updated");
  if (old.tasks.length !== next.tasks.length)
    changes.push(
      next.tasks.length > old.tasks.length ? "Task added" : "Task removed",
    );
  if (
    old.tasks.filter((t) => t.done).length !==
    next.tasks.filter((t) => t.done).length
  )
    changes.push("Task progress updated");
  return {
    ...next,
    updates: [...changes.map((text) => ({ text, at })), ...old.updates].slice(
      0,
      30,
    ),
  };
}
