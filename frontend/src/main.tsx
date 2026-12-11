import { useState, useEffect, type FormEvent } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutGrid,
  Sparkles,
  BookOpen,
  Route,
  ListTodo,
  Brain,
  UserRound,
  ArrowUpRight,
  Plus,
  Trash2,
  CircleCheck,
  Orbit,
  ArrowRight,
} from "lucide-react";
import "./styles.css";
import { Agent } from "./workspace/Agent";
import { ProfileForm } from "./workspace/ProfileForm";
import { Study, nextMove } from "./workspace/Study";
import { CloudAccount } from "./workspace/CloudAccount";
import { useWorkspace, initial } from "./workspace/useWorkspace";
const nav = [
  { name: "Overview", icon: LayoutGrid },
  { name: "Learn", icon: BookOpen },
  { name: "Path", icon: Route },
  { name: "Tasks", icon: ListTodo },
  { name: "Memory", icon: Brain },
  { name: "Profile", icon: UserRound },
] as const;
type Page = (typeof nav)[number]["name"] | "Agent";
const primaryNav = [{name:"Overview",icon:LayoutGrid},{name:"Agent",icon:Sparkles},{name:"Profile",icon:UserRound}] as const;
function App() {
  const { state, setState, error, busy, connected, login, logout, refresh } = useWorkspace();
  const [page, setPage] = useState<Page>("Agent");
  const [draft, setDraft] = useState("");
  const [goal, setGoal] = useState(state.goal);
  useEffect(() => setGoal(state.goal), [state.goal, connected]);
  const completed = state.tasks.filter((t) => t.done).length;
  const next = state.tasks.find((t) => !t.done);
  async function add(e: FormEvent) {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    const saved = await setState((s) => ({
      ...s,
      tasks: [...s.tasks, { id: crypto.randomUUID(), title, done: false }],
    }));
    if (saved) setDraft("");
  }
  function saveGoal(e: FormEvent) {
    e.preventDefault();
    setState((s) => ({ ...s, goal: goal.trim() }));
  }
  const [filter, setFilter] = useState<"all"|"pending"|"done">("all");
  const visibleTasks = state.tasks.filter(t=>filter==="all" || (filter==="done" ? t.done : !t.done));
  const taskList = (
    <>
      <form className="inputrow" onSubmit={add}>
        <input
          aria-label="New task"
          placeholder="Add a learning task"
          maxLength={180}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button className="primary" type="submit" disabled={busy || !draft.trim()}>
          <Plus size={17} /> Add
        </button>
      </form>
      <div className="filterbar" aria-label="Filter tasks">{(["all","pending","done"] as const).map(f=><button key={f} className="secondary" aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f==="all"?"All":f==="pending"?"Pending":"Completed"}</button>)}</div>
      {visibleTasks.length === 0 ? (
        <p className="empty">No tasks in this view.</p>
      ) : (
        <ul className="tasks">
          {visibleTasks.map((t) => (
            <li key={t.id}>
              <label>
                <input
                  type="checkbox"
                  checked={t.done}
                  disabled={busy}
                  onChange={() =>
                    setState((s) => ({
                      ...s,
                      tasks: s.tasks.map((x) =>
                        x.id === t.id ? { ...x, done: !x.done } : x,
                      ),
                    }))
                  }
                />
                <span className={t.done ? "finished" : ""}>{t.title}</span>
              </label>
              <button
                className="icon"
                aria-label={"Delete " + t.title}
                disabled={busy}
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    tasks: s.tasks.filter((x) => x.id !== t.id),
                  }))
                }
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
  return (
    <div className={`shell ${page==="Agent"?"agent-shell":""}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <aside className="rail">
        <nav aria-label="Workspace">
          {primaryNav.map(({ name, icon: Icon }) => (
            <button
              key={name}
              title={name==="Overview"?"Workspace":name}
              aria-label={name==="Overview"?"Workspace":name}
              aria-current={(page === name || (name==="Overview" && ["Learn","Path","Tasks"].includes(page)) || (name==="Profile" && page==="Memory")) ? "page" : undefined}
              className={(page === name || (name==="Overview" && ["Learn","Path","Tasks"].includes(page)) || (name==="Profile" && page==="Memory")) ? "selected" : ""}
              onClick={() => setPage(name)}
            >
              <Icon size={19} />
              <span>{name==="Overview"?"Workspace":name}</span>
            </button>
          ))}
        </nav>
        <div className="railfoot">
          <span className="statusdot" /> {connected ? "Cloud workspace" : "Local workspace"}
        </div>
      </aside>
      <div className="body">
        <header>
          <span className="topbrand">
            <Orbit size={27} /> EVO <span className="muted">/ OS</span>
            <small>LEARNING WORKSPACE</small>
          </span>
          <button
            className="avatar"
            aria-label="Open profile"
            onClick={() => setPage("Profile")}
          >
            <UserRound size={19} />
          </button>
        </header>
        <main id="main" aria-busy={busy}>
          {page !== "Agent" && <><div className="workspace-meta"><div className="eyebrow">EVO / {page.toUpperCase()}</div><span className="mode-label">{connected?"Cloud workspace":"Local workspace"}</span></div>
          <h1>
            {page === "Overview"
              ? state.name
                ? "Welcome, " + state.name
                : "Your learning workspace"
              : page}
          </h1>
          <p className="subtitle">
            {page === "Overview"
              ? "A clearer direction for every step forward."
              : "Build your learning journey at your own pace."}
          </p>
          </>}
          {page === "Agent" && <Agent state={state} busy={busy} onNavigate={setPage} onTask={title=>setState(s=>({...s,tasks:[...s.tasks,{id:crypto.randomUUID(),title,done:false}]}))}/>}
          {page === "Overview" && (
            <>
              <div className="hubgrid">
                {(
                  [
                    {
                      label: "Learning",
                      value: "Open studio",
                      page: "Learn",
                      icon: BookOpen,
                    },
                    {
                      label: "Roadmap",
                      value: state.goal ? "Goal set" : "Set a goal",
                      page: "Path",
                      icon: Route,
                    },
                    {
                      label: "Tasks",
                      value: state.tasks.length - completed + " pending",
                      page: "Tasks",
                      icon: ListTodo,
                    },
                    {
                      label: "Memory",
                      value: connected ? "Cloud context" : "Local context",
                      page: "Memory",
                      icon: Brain,
                    },
                    {
                      label: "Learner",
                      value: state.level || "Set level",
                      page: "Profile",
                      icon: UserRound,
                    },
                    {
                      label: "Progress",
                      value: completed + " completed",
                      page: "Tasks",
                      icon: CircleCheck,
                    },
                  ] as const
                ).map(({ label, value, page: target, icon: Icon }) => (
                  <button
                    className="hubtile"
                    key={label}
                    onClick={() => setPage(target)}
                  >
                    <Icon size={19} />
                    <span>{label}</span>
                    <strong>{value}</strong>
                    <ArrowUpRight className="hubarrow" size={14} />
                  </button>
                ))}
              </div>
              <section className="hero">
                <div className="heroart" aria-hidden="true">
                  <Orbit size={160} strokeWidth={0.65} />
                </div>
                <div className="eyebrow">01 / YOUR DIRECTION</div>
                <h2>What will you become next?</h2>
                <p>Set a goal. Make the next step meaningful.</p>
                <form className="inputrow" onSubmit={saveGoal}>
                  <input
                    aria-label="Learning goal"
                    placeholder="What do you want to learn?"
                    maxLength={240}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  />
                  <button className="primary" type="submit" disabled={busy}>
                    Save goal <ArrowUpRight size={16} />
                  </button>
                </form>
                {state.goal && (
                  <p className="saved">Current goal: {state.goal}</p>
                )}
              </section>
              <div className="cards">
                <section className="panel">
                  <div className="eyebrow">02 / NEXT MOVE</div>
                  <h2>
                    {next
                      ? next.title
                      : state.goal
                        ? "Break your goal into steps"
                        : "Choose your direction"}
                  </h2>
                  <p>
                    {next
                      ? "Your first unfinished task, based on your own action queue."
                      : state.goal
                        ? "Add a small action you can complete."
                        : "Start by saving a learning goal above."}
                  </p>
                  <button
                    className="secondary"
                    onClick={() => setPage("Tasks")}
                  >
                    Open tasks <ArrowRight size={16} />
                  </button>
                </section>
                <section className="panel">
                  <div className="eyebrow">03 / PROGRESS</div>
                  <div className="metric">
                    {completed}
                    <span> / {state.tasks.length}</span>
                  </div>
                  <p>Tasks completed</p>
                  <progress
                    aria-label="Task completion"
                    value={completed}
                    max={state.tasks.length || 1}
                  />
                  <small>Task completion is not a measure of mastery.</small>
                </section>
              </div>
              <section className="panel">
                <div className="eyebrow">04 / ACTION QUEUE</div>
                <h2>Your next steps</h2>
                {taskList}
              </section>
              <div className="hubdetails">
                <section className="panel">
                  <div className="eyebrow">05 / RECENT UPDATES</div>
                  <h2>Workspace activity</h2>
                  {(state.updates || []).length ? (
                    <ul className="hubfeed">
                      {(state.updates || []).slice(0, 5).map((u, i) => (
                        <li key={i}>
                          <CircleCheck size={16} />
                          <span>{u.text}</span>
                          <small>{new Date(u.at).toLocaleDateString()}</small>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>
                      No updates yet. Changes to your workspace will appear
                      here.
                    </p>
                  )}
                </section>
                <section className="panel">
                  <div className="eyebrow">06 / ATTENTION CENTRE</div>
                  <h2>Needs your attention</h2>
                  {!state.level && (
                    <button
                      className="secondary"
                      onClick={() => setPage("Profile")}
                    >
                      Complete profile <ArrowRight size={14} />
                    </button>
                  )}
                  {!state.goal && (
                    <button
                      className="secondary"
                      onClick={() => setPage("Path")}
                    >
                      Set learning goal <ArrowRight size={14} />
                    </button>
                  )}
                  {!next && (
                    <button
                      className="secondary"
                      onClick={() => setPage("Tasks")}
                    >
                      Plan next action <ArrowRight size={14} />
                    </button>
                  )}
                  {state.level && state.goal && next && (
                    <p>Continue your next task: {next.title}</p>
                  )}
                  <p>
                    Next recommended action: {nextMove(state)}
                  </p>
                </section>
              </div>
            </>
          )}
          {page === "Tasks" && (
            <section className="panel">
              <h2>Action queue</h2>
              {taskList}
            </section>
          )}
          {page === "Path" && (
            <section className="panel">
              <h2>Learning direction</h2>
              <p>{state.goal || "No goal set yet."}</p>
              <form className="inputrow" onSubmit={saveGoal}>
                <input
                  aria-label="Learning goal"
                  value={goal}
                  maxLength={240}
                  onChange={(e) => setGoal(e.target.value)}
                />
                <button className="primary" disabled={busy}>Save goal</button>
              </form>
              <p>
                Adaptive roadmaps are not connected yet. Use your action queue
                to plan milestones.
              </p>
              <button className="secondary" onClick={() => setPage("Tasks")}>
                Manage steps <ArrowRight size={16} />
              </button>
            </section>
          )}
          {page === "Learn" && (
            <Study state={state} onTask={(title)=>setState(s=>({...s,tasks:[...s.tasks,{id:crypto.randomUUID(),title,done:false}]}))}/>
          )}
          {page === "Profile" && (
            <ProfileForm key={`${connected}:${state.name}:${state.level}:${state.subjects}:${state.language}:${state.pace}:${state.style}`} state={state} busy={busy} save={profile=>setState(s=>({...s,...profile}))}/>
          )}
          {page === "Profile" && <button className="secondary" onClick={()=>setPage("Memory")}>Memory & privacy</button>}
          {page === "Profile" && <CloudAccount {...{connected,busy,login,logout,refresh}} />}
          {page === "Memory" && (
            <section className="panel">
              <h2>Workspace context</h2>
              <p>
                {connected ? "Your profile, goal and tasks are stored in your cloud account." : "Your profile, goal and tasks are stored on this device."} AI memory is not enabled.
              </p>
              <button
                className="secondary"
                disabled={busy}
                onClick={() => {
                  if (
                    window.confirm(
                      "Clear the current workspace profile, goal and tasks?",
                    )
                  ) {
                    setState(initial);
                    setGoal("");
                    setDraft("");
                  }
                }}
              >
                Clear current workspace
              </button>
            </section>
          )}
          {error && <p className="notice" role="alert">{error}</p>}
          {busy && <p role="status">Saving or loading workspace…</p>}
        </main>
      </div>
      {page !== "Agent" && <aside className="context">
        <section className="contextcard">
          <div className="eyebrow">INTELLIGENCE / CORE</div>
          <h2>Next recommended action</h2>
          <div className="offline">
            <span className="statusdot" /> Rule-based guidance
          </div>
          <p>{nextMove(state)}</p>
        </section>
        
        <section className="contextcard">
          <div className="eyebrow">YOUR CONTROL</div>
          <p>
            <CircleCheck size={15} /> {connected ? "Authenticated cloud actions" : "Local actions only"}
          </p>
          <p>No autonomous execution is enabled.</p>
          <button className="secondary" onClick={() => setPage("Memory")}>
            Manage context
          </button>
        </section>
      </aside>}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
