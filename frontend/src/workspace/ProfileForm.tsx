import {useState,type FormEvent} from "react";
import {UserRound} from "lucide-react";
import type {Workspace} from "./model";
type Preferences=Pick<Workspace,"name"|"level"|"subjects"|"language"|"pace"|"style">;
export function ProfileForm({state,busy,save}:{state:Workspace;busy:boolean;save:(p:Preferences)=>Promise<boolean>}){
 const [draft,setDraft]=useState<Preferences>({name:state.name,level:state.level,subjects:state.subjects,language:state.language,pace:state.pace,style:state.style});
 const [saved,setSaved]=useState(false);
 function change(key:keyof Preferences,value:string){setDraft(p=>({...p,[key]:value}));setSaved(false)}
 async function submit(e:FormEvent){e.preventDefault();setSaved(await save({...draft,name:draft.name.trim(),subjects:draft.subjects.trim()}))}
 return <form className="panel profile" onSubmit={submit}><div className="learner-heading"><UserRound size={32}/><div><h2>{state.name||"Your profile"}</h2><p>{state.level||"Set your learning level"}</p></div></div><h3>Identity</h3><label>Display name<input maxLength={60} value={draft.name} onChange={e=>change("name",e.target.value)} disabled={busy}/></label><label>Subjects and interests<input maxLength={240} value={draft.subjects} onChange={e=>change("subjects",e.target.value)} disabled={busy}/></label><h3>Learning preferences</h3>{([{key:"level",label:"Education level",options:["School","College","Independent learner","Exam preparation"]},{key:"language",label:"Language",options:["English","Tamil","Hindi","Other"]},{key:"pace",label:"Pace",options:["Step by step","Balanced","Fast review"]},{key:"style",label:"Explanation",options:["Examples","Concepts first","Practice first"]}] as const).map(f=><label key={f.key}>{f.label}<select value={draft[f.key]} onChange={e=>change(f.key,e.target.value)} disabled={busy}><option value="">No preference</option>{f.options.map(o=><option key={o}>{o}</option>)}</select></label>)}<button className="primary" disabled={busy}>Save profile</button>{saved&&<p role="status">Profile saved.</p>}<small>Use a nickname if preferred. Preferences can be changed at any time.</small></form>
}
