import { decode, type Workspace } from "./model";
const auth = "https://hxyqdamzhuenzpzgjoza.supabase.co/auth/v1";
const api = "https://evo-bbm9.onrender.com/api/v1";
const key = "sb_publishable_3WXxc6WeMF7IsBhdv_1SNA__ruriRLo";
export async function signIn(email: string, password: string): Promise<string> {
  const r = await fetch(auth + "/token?grant_type=password", {signal:AbortSignal.timeout(15000),method:"POST", headers:{"apikey":key,"Content-Type":"application/json"},body:JSON.stringify({email,password})});
  if (!r.ok) throw new Error("Sign-in failed. Check your account and credentials.");
  const data = await r.json();
  if (typeof data.access_token !== "string") throw new Error("Invalid session");
  return data.access_token;
}
export async function request(token:string,path:string,method="GET",body?:unknown):Promise<unknown>{
  const r=await fetch(api+path,{signal:AbortSignal.timeout(90000),method,headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json"},...(body===undefined?{}:{body:JSON.stringify(body)})});
  if(!r.ok) throw new Error("Cloud request failed ("+r.status+"). Sign in again if your session expired.");
  return r.status===204?null:r.json();
}
export async function readCloud(token:string):Promise<Workspace>{
  const data=await request(token,"/overview") as {profile:object;tasks:unknown};
  return decode({...data.profile,tasks:data.tasks,updates:[]});
}

export async function signOut(token:string){if(!token)return;const r=await fetch(auth+"/logout",{method:"POST",headers:{"apikey":key,"Authorization":"Bearer "+token}});if(!r.ok)throw new Error("Local session ended; remote sign-out could not be confirmed.")}

export async function register(email:string,password:string):Promise<void>{const r=await fetch(auth+"/signup",{method:"POST",signal:AbortSignal.timeout(15000),headers:{apikey:key,"Content-Type":"application/json"},body:JSON.stringify({email,password})});if(!r.ok)throw new Error("Registration could not be completed. Check your details or try signing in.");}

export function googleSignIn(){const redirect=window.location.origin+window.location.pathname;window.location.assign(auth+"/authorize?"+new URLSearchParams({provider:"google",redirect_to:redirect}).toString())}
export function takeOAuthToken(){const params=new URLSearchParams(window.location.hash.slice(1));const token=params.get("access_token");if(token||params.has("error"))window.history.replaceState(null,"",window.location.pathname+window.location.search);return token||""}

export function signInGoogle(){const redirect=window.location.origin+window.location.pathname;window.location.assign(auth+"/authorize?provider=google&redirect_to="+encodeURIComponent(redirect))}
export function consumeOAuthToken():string{const params=new URLSearchParams(window.location.hash.slice(1));const token=params.get("access_token")||"";if(token||params.has("error"))window.history.replaceState(null,"",window.location.pathname+window.location.search);return token}

export function signInMicrosoft(){const redirect=window.location.origin+window.location.pathname;window.location.assign(auth+"/authorize?provider=azure&scopes=email&redirect_to="+encodeURIComponent(redirect))}
