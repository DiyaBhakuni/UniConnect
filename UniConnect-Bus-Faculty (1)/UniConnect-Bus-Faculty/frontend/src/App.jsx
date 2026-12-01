import React,{useEffect,useState} from 'react';
import axios from 'axios';
const api=axios.create({baseURL:'http://localhost:8081/api',auth:{username:'admin',password:'change-me-before-deploying'}});
const days=['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY'];
const err=e=>e.response?.data?.message||e.message;
function BusModule(){
 const [buses,setBuses]=useState([]),[destination,setDestination]=useState(''),[selected,setSelected]=useState(null),[stops,setStops]=useState([]);
 const [arriveBy,setArriveBy]=useState('10:00'),[suitable,setSuitable]=useState([]),[error,setError]=useState('');
 const [routes,setRoutes]=useState([]);
 const [showRouteForm,setShowRouteForm]=useState(false);
 const [newRoute,setNewRoute]=useState({routeCode:'',source:'',destination:''});
 const [showBusForm,setShowBusForm]=useState(false);
 const [newBus,setNewBus]=useState({busNumber:'',routeId:''});
 const [showStopForm,setShowStopForm]=useState(false);
 const [newStop,setNewStop]=useState({stopName:'',stopOrder:'',arrivalTime:'08:00',departureTime:'08:05'});
 const [formError,setFormError]=useState('');

 const load=async()=>{try{setError('');setBuses((await api.get('/buses',{params:{destination}})).data)}catch(e){setError(err(e))}};
 const loadRoutes=async()=>{try{setRoutes((await api.get('/buses/routes')).data)}catch(e){}};
 useEffect(()=>{load();loadRoutes();},[]);

 const show=async b=>{setSelected(b);setShowStopForm(false);try{setError('');setStops((await api.get(`/buses/${b.id}/schedule`)).data)}catch(e){setError(err(e))}};
 const searchSuitable=async()=>{try{setError('');setSuitable((await api.get('/buses/suitable',{params:{destination,arriveBy}})).data)}catch(e){setError(err(e))}};

 const submitRoute=async(e)=>{
  e.preventDefault();setFormError('');
  try{await api.post('/buses/routes',newRoute);setShowRouteForm(false);setNewRoute({routeCode:'',source:'',destination:''});loadRoutes();}
  catch(e){setFormError(err(e));}
 };
 const submitBus=async(e)=>{
  e.preventDefault();setFormError('');
  if(!newBus.routeId){setFormError('Please select a route');return;}
  try{await api.post('/buses',{busNumber:newBus.busNumber,route:{id:parseInt(newBus.routeId)}});setShowBusForm(false);setNewBus({busNumber:'',routeId:''});load();}
  catch(e){setFormError(err(e));}
 };
 const submitStop=async(e)=>{
  e.preventDefault();setFormError('');
  try{await api.post(`/buses/${selected.id}/schedule`,{stopName:newStop.stopName,stopOrder:parseInt(newStop.stopOrder),arrivalTime:newStop.arrivalTime,departureTime:newStop.departureTime});
   setShowStopForm(false);setNewStop({stopName:'',stopOrder:'',arrivalTime:'08:00',departureTime:'08:05'});show(selected);}
  catch(e){setFormError(err(e));}
 };

 return <section><h2>🚌 Smart Campus Bus Scheduler</h2><p>Stored schedule information only (not live GPS tracking).</p>
  <div className="controls">
   <input placeholder="Destination or stop (e.g. ISBT)" value={destination} onChange={e=>setDestination(e.target.value)}/>
   <button onClick={load}>Search buses</button>
   <label>Arrive by <input type="time" value={arriveBy} onChange={e=>setArriveBy(e.target.value)}/></label>
   <button onClick={searchSuitable} disabled={!destination.trim()}>Find suitable buses</button>
   <button onClick={()=>{setShowRouteForm(!showRouteForm);setShowBusForm(false);setFormError('');}}>➕ Add Route</button>
   <button onClick={()=>{setShowBusForm(!showBusForm);setShowRouteForm(false);setFormError('');}} disabled={routes.length===0}>➕ Add Bus</button>
  </div>

  {showRouteForm&&<div className="panel"><h3>Add New Route</h3>
   <form onSubmit={submitRoute} style={{display:'flex',flexDirection:'column',gap:'8px',maxWidth:'400px'}}>
    <input required placeholder="Route Code * (e.g. R-01)" value={newRoute.routeCode} onChange={e=>setNewRoute({...newRoute,routeCode:e.target.value})}/>
    <input required placeholder="Source * (e.g. University Gate)" value={newRoute.source} onChange={e=>setNewRoute({...newRoute,source:e.target.value})}/>
    <input required placeholder="Destination * (e.g. ISBT)" value={newRoute.destination} onChange={e=>setNewRoute({...newRoute,destination:e.target.value})}/>
    {formError&&<p className="error">{formError}</p>}
    <div><button type="submit">Save Route</button> <button type="button" onClick={()=>setShowRouteForm(false)}>Cancel</button></div>
   </form>
  </div>}

  {showBusForm&&<div className="panel"><h3>Add New Bus</h3>
   <form onSubmit={submitBus} style={{display:'flex',flexDirection:'column',gap:'8px',maxWidth:'400px'}}>
    <input required placeholder="Bus Number * (e.g. DL-01-AB-1234)" value={newBus.busNumber} onChange={e=>setNewBus({...newBus,busNumber:e.target.value})}/>
    <select required value={newBus.routeId} onChange={e=>setNewBus({...newBus,routeId:e.target.value})}>
     <option value="">-- Select Route *--</option>
     {routes.map(r=><option key={r.id} value={r.id}>{r.routeCode} — {r.source} → {r.destination}</option>)}
    </select>
    {formError&&<p className="error">{formError}</p>}
    <div><button type="submit">Save Bus</button> <button type="button" onClick={()=>setShowBusForm(false)}>Cancel</button></div>
   </form>
  </div>}

  {error&&<p className="error">{error}</p>}
  <h3>Available buses</h3>
  <div className="cards">{buses.map(b=><article key={b.id}><b>{b.busNumber}</b><div>Route: {b.route.routeCode}</div><div>{b.route.source} → {b.route.destination}</div><button onClick={()=>show(b)}>View route & stops</button></article>)}{buses.length===0&&<p>No buses found.</p>}</div>

  {selected&&<div className="panel"><h3>{selected.busNumber} — Route details</h3>
   <table><thead><tr><th>Order</th><th>Stop</th><th>Arrival</th><th>Departure</th></tr></thead>
   <tbody>{stops.map(s=><tr key={s.id}><td>{s.stopOrder}</td><td>{s.stopName}</td><td>{s.arrivalTime}</td><td>{s.departureTime}</td></tr>)}</tbody></table>
   {stops.length===0&&<p>No stops added yet.</p>}
   <button onClick={()=>{setShowStopForm(!showStopForm);setFormError('');}}>➕ Add Stop</button>
   {showStopForm&&<form onSubmit={submitStop} style={{display:'flex',flexWrap:'wrap',gap:'8px',marginTop:'10px'}}>
    <input required placeholder="Stop Name * (e.g. ISBT)" value={newStop.stopName} onChange={e=>setNewStop({...newStop,stopName:e.target.value})}/>
    <input required type="number" placeholder="Stop Order * (1,2,3...)" value={newStop.stopOrder} onChange={e=>setNewStop({...newStop,stopOrder:e.target.value})}/>
    <label>Arrival <input type="time" value={newStop.arrivalTime} onChange={e=>setNewStop({...newStop,arrivalTime:e.target.value})}/></label>
    <label>Departure <input type="time" value={newStop.departureTime} onChange={e=>setNewStop({...newStop,departureTime:e.target.value})}/></label>
    {formError&&<p className="error" style={{width:'100%'}}>{formError}</p>}
    <button type="submit">Add Stop</button>
    <button type="button" onClick={()=>setShowStopForm(false)}>Cancel</button>
   </form>}
  </div>}

  {suitable.length>0&&<div className="panel"><h3>Suitable schedules</h3>{suitable.map((r,i)=><p key={i}>{r.bus.busNumber} — {r.stop} — arrives {r.arrivalTime}</p>)}</div>}
  {suitable.length===0&&<small>Suitable buses are shown after using "Find suitable buses". Search includes stops matching the destination and arriving by the selected time.</small>}
 </section>
}
function FacultyModule(){
 const [name,setName]=useState(''),[department,setDepartment]=useState(''),[people,setPeople]=useState([]),[selected,setSelected]=useState(null),[classes,setClasses]=useState([]);
 const [day,setDay]=useState('MONDAY'),[time,setTime]=useState('10:30'),[availability,setAvailability]=useState(null),[error,setError]=useState('');
 const [showAddForm,setShowAddForm]=useState(false);
 const [newFaculty,setNewFaculty]=useState({name:'',department:'',designation:'',subjects:'',officialEmail:''});
 const [showClassForm,setShowClassForm]=useState(false);
 const [newClass,setNewClass]=useState({day:'MONDAY',subject:'',classroom:'',startTime:'09:00',endTime:'10:00'});
 const [formError,setFormError]=useState('');

 const load=async()=>{try{setError('');setPeople((await api.get('/faculty',{params:{name,department}})).data)}catch(e){setError(err(e))}};
 useEffect(()=>{load()},[]);
 const show=async f=>{setSelected(f);setAvailability(null);setShowClassForm(false);try{setError('');setClasses((await api.get(`/faculty/${f.id}/timetable`)).data)}catch(e){setError(err(e))}};
 const check=async()=>{if(!selected)return;try{setError('');setAvailability((await api.get(`/faculty/${selected.id}/availability`,{params:{day,time}})).data)}catch(e){setError(err(e))}};

 const submitFaculty=async(e)=>{
  e.preventDefault();setFormError('');
  try{await api.post('/faculty',newFaculty);setShowAddForm(false);setNewFaculty({name:'',department:'',designation:'',subjects:'',officialEmail:''});load();}
  catch(e){setFormError(err(e));}
 };
 const submitClass=async(e)=>{
  e.preventDefault();setFormError('');
  try{await api.post(`/faculty/${selected.id}/timetable`,newClass);setShowClassForm(false);setNewClass({day:'MONDAY',subject:'',classroom:'',startTime:'09:00',endTime:'10:00'});show(selected);}
  catch(e){setFormError(err(e));}
 };

 return <section><h2>👩‍🏫 Faculty Availability & Information</h2><p>Availability is estimated from scheduled classes, not physical location.</p>
  <div className="controls">
   <input placeholder="Search faculty name" value={name} onChange={e=>setName(e.target.value)}/>
   <input placeholder="Department" value={department} onChange={e=>setDepartment(e.target.value)}/>
   <button onClick={load}>Search faculty</button>
   <button onClick={()=>{setShowAddForm(!showAddForm);setFormError('');}}>➕ Add Faculty</button>
  </div>

  {showAddForm&&<div className="panel"><h3>Add New Faculty</h3>
   <form onSubmit={submitFaculty} style={{display:'flex',flexDirection:'column',gap:'8px',maxWidth:'400px'}}>
    <input required placeholder="Full Name *" value={newFaculty.name} onChange={e=>setNewFaculty({...newFaculty,name:e.target.value})}/>
    <input required placeholder="Department *" value={newFaculty.department} onChange={e=>setNewFaculty({...newFaculty,department:e.target.value})}/>
    <input required placeholder="Designation * (e.g. Assistant Professor)" value={newFaculty.designation} onChange={e=>setNewFaculty({...newFaculty,designation:e.target.value})}/>
    <input placeholder="Subjects (e.g. Java, DBMS)" value={newFaculty.subjects} onChange={e=>setNewFaculty({...newFaculty,subjects:e.target.value})}/>
    <input type="email" placeholder="Official Email" value={newFaculty.officialEmail} onChange={e=>setNewFaculty({...newFaculty,officialEmail:e.target.value})}/>
    {formError&&<p className="error">{formError}</p>}
    <div><button type="submit">Save Faculty</button> <button type="button" onClick={()=>setShowAddForm(false)}>Cancel</button></div>
   </form>
  </div>}

  {error&&<p className="error">{error}</p>}
  <div className="cards">{people.map(f=><article key={f.id}><b>{f.name}</b><p>{f.designation}, {f.department}</p><p>Subjects: {f.subjects||'Not listed'}</p>{f.officialEmail&&<p>✉ {f.officialEmail}</p>}<button onClick={()=>show(f)}>View timetable</button></article>)}{people.length===0&&<p>No faculty found.</p>}</div>

  {selected&&<div className="panel"><h3>{selected.name} — Timetable</h3>
   <table><thead><tr><th>Day</th><th>Subject</th><th>Classroom</th><th>Start</th><th>End</th></tr></thead>
   <tbody>{classes.map(c=><tr key={c.id}><td>{c.day}</td><td>{c.subject}</td><td>{c.classroom}</td><td>{c.startTime}</td><td>{c.endTime}</td></tr>)}</tbody></table>
   {classes.length===0&&<p>No classes scheduled yet.</p>}
   <button onClick={()=>{setShowClassForm(!showClassForm);setFormError('');}}>➕ Add Class to Timetable</button>
   {showClassForm&&<form onSubmit={submitClass} style={{display:'flex',flexWrap:'wrap',gap:'8px',marginTop:'10px'}}>
    <select value={newClass.day} onChange={e=>setNewClass({...newClass,day:e.target.value})}>{days.map(d=><option key={d}>{d}</option>)}</select>
    <input required placeholder="Subject *" value={newClass.subject} onChange={e=>setNewClass({...newClass,subject:e.target.value})}/>
    <input required placeholder="Classroom *" value={newClass.classroom} onChange={e=>setNewClass({...newClass,classroom:e.target.value})}/>
    <label>Start <input type="time" value={newClass.startTime} onChange={e=>setNewClass({...newClass,startTime:e.target.value})}/></label>
    <label>End <input type="time" value={newClass.endTime} onChange={e=>setNewClass({...newClass,endTime:e.target.value})}/></label>
    {formError&&<p className="error" style={{width:'100%'}}>{formError}</p>}
    <button type="submit">Add Class</button>
    <button type="button" onClick={()=>setShowClassForm(false)}>Cancel</button>
   </form>}
   <div className="controls" style={{marginTop:'12px'}}><label>Day <select value={day} onChange={e=>setDay(e.target.value)}>{days.map(d=><option key={d}>{d}</option>)}</select></label><label>Time <input type="time" value={time} onChange={e=>setTime(e.target.value)}/></label><button onClick={check}>Check availability</button></div>
   {availability&&<p className="status"><strong>{availability.status}</strong>{availability.scheduledClass&&` — ${availability.scheduledClass.subject}, ${availability.scheduledClass.classroom}`}</p>}
  </div>}
 </section>
}
export default function App(){
 const initialTab=new URLSearchParams(window.location.search).get('tab')||'bus';
 const [tab,setTab]=useState(initialTab);
 return <main><header><h1>UniConnect</h1><p>Integrated Campus Information System • Modules 3 & 4</p><nav><button className={tab==='bus'?'active':''} onClick={()=>setTab('bus')}>Bus Scheduler</button><button className={tab==='faculty'?'active':''} onClick={()=>setTab('faculty')}>Faculty Information</button></nav></header>{tab==='bus'?<BusModule/>:<FacultyModule/>}<footer>Demonstration data only. Replace with authorized university records before actual use.</footer></main>}
