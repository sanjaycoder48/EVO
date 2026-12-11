import {useState, type FormEvent} from "react";
import {signIn,readCloud,request} from "./cloud";
import type {Workspace} from "./model";
export function CloudAccount({state}:{state:Workspace}){
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [token,setToken]=useState("");
 const [remote,setRemote]=useState<Workspace|null>(null);
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 async function run(fn:()=>Promise<void>){setBusy(true);setMessage("");try{await fn()}catch(e){setMessage(e instanceof Error?e.message:"Request failed")}finally{setBusy(false)}}
 function login(e:FormEvent){e.preventDefault();void run(async()=>{try{const t=await signIn(email,password);const w=await readCloud(t);setToken(t);setRemote(w);setMessage("Connected to cloud account.")}finally{setPassword("")}})}
 return <section className="panel profile"><h2>Cloud account</h2>
 {!token?<form onSubmit={login}><label>Email<input type="email" required autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="primary" disabled={busy}>Sign in</button><p>Use an existing EVO test account. Local data is not uploaded automatically.</p></form>:<>
 <p>Cloud goal: {remote?.goal||"Not set"}</p><p>Cloud tasks: {remote?.tasks.length??0}</p>
 <button className="secondary" disabled={busy} onClick={()=>void run(async()=>{setRemote(await readCloud(token));setMessage("Cloud data refreshed.")})}>Refresh cloud data</button>
 <button className="secondary" disabled={busy} onClick={()=>void run(async()=>{if(!window.confirm("Replace your cloud profile and goal with the local profile? Tasks will not be uploaded."))return;await request(token,"/students/me","PUT",{name:state.name,level:state.level,goal:state.goal});setRemote(await readCloud(token));setMessage("Cloud profile saved.")})}>Save local profile to cloud</button>
 <button className="secondary" disabled={busy} onClick={()=>{setToken("");setRemote(null);setEmail("");setMessage("Signed out locally.")}}>Sign out</button></>}
 {message&&<p role="status">{message}</p>}</section>
}
