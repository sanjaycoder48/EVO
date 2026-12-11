import {useState} from "react";
import {Orbit,ArrowUp} from "lucide-react";
import type {Workspace} from "./model";
type Destination="Profile"|"Path"|"Tasks"|"Learn";
export function Agent({state,busy,onNavigate,onTask}:{state:Workspace;busy:boolean;onNavigate:(p:Destination)=>void;onTask:(title:string)=>Promise<boolean>}){
 const [topic,setTopic]=useState("");const [notice,setNotice]=useState("");
 return <section className="agent-chat"><div className="agent-welcome"><Orbit size={42} strokeWidth={1.2}/><h2>{state.name?"How can I help, "+state.name+"?":"What are we learning today?"}</h2><form className="agent-composer" onSubmit={async e=>{e.preventDefault();if(!topic.trim())return;const ok=await onTask(("Study "+topic.trim()).slice(0,180));if(ok){setTopic("");setNotice("Study task added.")}}}><textarea aria-label="Study topic" placeholder="Enter a topic to study" rows={2} maxLength={170} value={topic} onChange={e=>setTopic(e.target.value)}/><div className="composer-footer"><small>Planning mode · AI offline</small><button className="primary" aria-label="Create study task" title="Create study task" disabled={busy||!topic.trim()}><ArrowUp size={20}/></button></div></form><div className="agent-shortcuts"><button className="secondary" onClick={()=>onNavigate("Learn")}>Study</button><button className="secondary" onClick={()=>onNavigate("Path")}>Plan</button><button className="secondary" onClick={()=>onNavigate("Tasks")}>Tasks</button></div>{notice&&<p role="status">{notice}</p>}</div></section>
}
