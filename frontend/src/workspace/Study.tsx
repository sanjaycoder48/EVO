import {useState} from "react";
import type {Workspace} from "./model";
export function Study({state,onTask}:{state:Workspace;onTask:(title:string)=>void}){
 const [topic,setTopic]=useState("");const [notes,setNotes]=useState("");const [reflection,setReflection]=useState("");
 return <section className="panel profile"><h2>Learning studio</h2><p>Choose a topic, recall what you know, then identify what to practise next. Notes are temporary and stay on this screen.</p><label>Topic<input maxLength={120} value={topic} onChange={e=>setTopic(e.target.value)} placeholder={state.goal||"Topic to study"}/></label><label>Explain the topic in your own words<textarea rows={5} maxLength={4000} value={notes} onChange={e=>setNotes(e.target.value)}/></label><label>What is still unclear?<textarea rows={3} maxLength={1000} value={reflection} onChange={e=>setReflection(e.target.value)}/></label><button className="primary" disabled={!topic.trim()} onClick={()=>onTask(("Practise "+topic.trim()).slice(0,180))}>Add practice task</button><p>Self-reflection, not an AI assessment.</p></section>
}
export function nextMove(state:Workspace){if(!state.level)return "Choose your learning level";if(!state.goal)return "Set a learning goal";return state.tasks.find(t=>!t.done)?.title||"Create a manageable practice task";}
