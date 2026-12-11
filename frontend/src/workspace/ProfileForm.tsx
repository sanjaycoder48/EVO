import {useState,type FormEvent} from "react";
import type {Workspace} from "./model";
export function ProfileForm({state,busy,save}:{state:Workspace;busy:boolean;save:(name:string,level:string)=>Promise<boolean>}){
 const [name,setName]=useState(state.name);const [level,setLevel]=useState(state.level);
 function submit(e:FormEvent){e.preventDefault();void save(name.trim(),level)}
 return <form className="panel profile" onSubmit={submit}><h2>Learner profile</h2><label>Display name<input maxLength={60} value={name} onChange={e=>setName(e.target.value)} disabled={busy}/></label><label>Learning level<select value={level} onChange={e=>setLevel(e.target.value)} disabled={busy}><option value="">Select level</option>{["School","College","Independent learner","Exam preparation"].map(l=><option key={l}>{l}</option>)}</select></label><button className="primary" disabled={busy||(name===state.name&&level===state.level)}>Save profile</button><p>Use a nickname if preferred. Avoid sensitive personal details.</p></form>
}
