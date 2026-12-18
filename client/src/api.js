const base=import.meta.env.VITE_API_URL||'/api';
async function req(path,options={}){
  const res=await fetch(base+path,{headers:{'Content-Type':'application/json'},...options});
  if(res.status===204) return null;
  const data=await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.error||'Request failed');
  return data;
}
export const api={
  list:(search,status)=>req(`/applications?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}`),
  stats:()=>req('/applications/stats'),
  create:data=>req('/applications',{method:'POST',body:JSON.stringify(data)}),
  update:(id,data)=>req(`/applications/${id}`,{method:'PUT',body:JSON.stringify(data)}),
  remove:id=>req(`/applications/${id}`,{method:'DELETE'}),
};
