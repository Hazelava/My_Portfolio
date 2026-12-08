import {useEffect,useState} from 'react';
import {Routes,Route,NavLink,Link,useLocation} from 'react-router-dom';
import {Home,About,Projects,Project,Hackathons,Skills,Writing,Resume,Contact,Dl} from './pages.jsx';
import {LINKS} from './data.js';
const nav=[['/','Home'],['/about','About'],['/projects','Projects'],['/hackathons','Hackathons'],['/skills','Skills'],['/writing','Writing'],['/resume','Resume'],['/contact','Contact']];
export default function App(){const {pathname}=useLocation();const [src,setSrc]=useState('/hero.png');const [open,setOpen]=useState(false);
useEffect(()=>{window.scrollTo(0,0);setOpen(false)},[pathname]);
return <div className="shell"><aside className="side"><Link to="/" className="who"><img src={src} onError={()=>setSrc('/photo.jpg')} alt="A. Lavanya"/><div><b>A. Lavanya</b><span>CSE student · AI · Content</span></div></Link>
<button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
<nav className={open?'open':''}>{nav.map(([p,l])=><NavLink key={p} to={p} end={p==='/'}>{l}</NavLink>)}</nav>
<div className={'sidefoot'+(open?' open':'')}><Dl/><div className="soc"><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={LINKS.medium} target="_blank" rel="noreferrer">Medium</a></div></div></aside>
<div className="main"><div key={pathname} className="fade"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:slug" element={<Project/>}/>
<Route path="/hackathons" element={<Hackathons/>}/><Route path="/skills" element={<Skills/>}/><Route path="/writing" element={<Writing/>}/><Route path="/resume" element={<Resume/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></div></div></div>}
