import {useEffect,useState} from 'react';
import {api} from './api.js';
const STATUSES=['Applied','OA','Interview','Offer','Rejected','Withdrawn'];
const empty={company:'',role:'',location:'',status:'Applied',appliedDate:new Date().toISOString().slice(0,10),ctc:'',notes:'',link:''};
export default function App(){
  const [apps,setApps]=useState([]); const [stats,setStats]=useState(null);
  const [form,setForm]=useState(empty); const [editing,setEditing]=useState(null);
  const [search,setSearch]=useState(''); const [filter,setFilter]=useState('');
  const [error,setError]=useState(''); const [loading,setLoading]=useState(false);
  async function load(){setLoading(true);try{const [a,s]=await Promise.all([api.list(search,filter),api.stats()]);setApps(a);setStats(s);setError('');}catch(e){setError(e.message);}finally{setLoading(false);}}
  useEffect(()=>{load();},[search,filter]);
  async function submit(e){e.preventDefault();try{
    if(editing) await api.update(editing,form); else await api.create(form);
    setForm(empty);setEditing(null);load();
  }catch(err){setError(err.message);}}
  async function del(id){if(!confirm('Delete this application?'))return;try{await api.remove(id);load();}catch(e){setError(e.message);}}
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  return (<main>
    <h1>Placement Application Tracker</h1>
    <p>Track companies, roles, rounds and offers in one place.</p>
    {error&&<div className="error">{error}</div>}
    {stats&&<section className="stats">
      <div><strong>{stats.total}</strong><span>Total</span></div>
      <div><strong>{stats.interviews}</strong><span>Interviews</span></div>
      <div><strong>{stats.offers}</strong><span>Offers</span></div>
      <div><strong>{stats.successRate}%</strong><span>Success rate</span></div>
    </section>}
    <form onSubmit={submit} className="card">
      <h2>{editing?'Edit':'Add'} Application</h2>
      <input required placeholder="Company *" value={form.company} onChange={e=>set('company',e.target.value)}/>
      <input required placeholder="Role *" value={form.role} onChange={e=>set('role',e.target.value)}/>
      <input placeholder="Location" value={form.location} onChange={e=>set('location',e.target.value)}/>
      <select value={form.status} onChange={e=>set('status',e.target.value)}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select>
      <input type="date" value={form.appliedDate} onChange={e=>set('appliedDate',e.target.value)}/>
      <input type="number" min="0" step="0.1" placeholder="CTC (LPA)" value={form.ctc} onChange={e=>set('ctc',e.target.value)}/>
      <input placeholder="Job link (https://...)" value={form.link} onChange={e=>set('link',e.target.value)}/>
      <textarea placeholder="Notes" value={form.notes} onChange={e=>set('notes',e.target.value)}/>
      <button>{editing?'Update':'Add'} Application</button>
      {editing&&<button type="button" onClick={()=>{setEditing(null);setForm(empty);}}>Cancel</button>}
    </form>
    <section className="toolbar">
      <input placeholder="Search company, role, location..." value={search} onChange={e=>setSearch(e.target.value)}/>
      <select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All statuses</option>{STATUSES.map(s=><option key={s}>{s}</option>)}</select>
    </section>
    {loading?<p>Loading...</p>:apps.length===0?<p>No applications yet. Add your first one above.</p>:
    <section className="grid">{apps.map(a=>(<article className="card" key={a.id}>
      <h3>{a.company}</h3><p>{a.role} {a.location&&`· ${a.location}`}</p>
      <span className="badge">{a.status}</span>
      <p>{a.appliedDate?new Date(a.appliedDate).toLocaleDateString():''} {a.ctc?`· ₹${a.ctc} LPA`:''}</p>
      {a.notes&&<p>{a.notes}</p>}{a.link&&<a href={a.link} target="_blank" rel="noreferrer">Job link</a>}
      <div><button onClick={()=>{setEditing(a.id);setForm({...empty,...a,ctc:a.ctc??'',appliedDate:(a.appliedDate||'').slice(0,10)});}}>Edit</button>
      <button onClick={()=>del(a.id)}>Delete</button></div>
    </article>))}</section>}
  </main>);
}
