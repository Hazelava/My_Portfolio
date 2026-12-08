import {useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {projects,hacks,doors,skillMap,writing,LINKS} from './data.js';
const A=({href,children,...r})=><a href={href} target="_blank" rel="noreferrer" {...r}>{children}</a>;
const pname=s=>projects.find(p=>p.slug===s);
export const Dl=({o})=><a className={'btn'+(o?'':' solid')} href="/resume.pdf" download="A_Lavanya_Resume.pdf">Download resume ↓</a>;
const H=({k,h,sub})=><header className="ph"><span className="kick">{k}</span><h1>{h}</h1>{sub&&<p className="lede">{sub}</p>}</header>;
const Chips=({l})=><ul className="chips">{l.map(s=><li key={s}>{s}</li>)}</ul>;

export function Home(){const live=projects.filter(p=>p.live);const [src,setSrc]=useState('/hero.png');
return <><section className="hero"><div className="txt"><span className="kick">Hello, I’m Lavanya</span>
<h1 className="nm">A. Lavanya</h1><p className="roleline">I build AI products, and I write about technology so people understand it.</p>
<p className="lede">Final-year (8th semester) B.E. Computer Science Engineering at MVJ College of Engineering, Bangalore. Eight hackathons, two second-place finishes, an internship in AI automation, and a freelance writing practice.</p>
<div className="btns"><Link className="btn solid" to="/projects">View my work</Link><Dl o/><Link className="btn" to="/contact">Get in touch</Link></div></div>
<div className="arch"><img src={src} onError={()=>setSrc('/photo.jpg')} alt="A. Lavanya"/></div></section>
<div className="stats"><div><b>{projects.length}</b>projects</div><div><b>{hacks.length}</b>hackathons</div><div><b>2</b>second places</div><div><b>9.02</b>CGPA</div></div>
<section className="blk"><div className="bh"><h2>Live projects</h2><Link to="/projects">All projects →</Link></div><div className="grid">{live.map(p=><article className="card" key={p.slug}><span className="tag">{p.ach||p.kind||'Project'}</span><h3>{p.name}</h3><p className="mut">{p.tag}</p><div className="btns"><A className="btn solid" href={p.live}>Live demo →</A><Link className="btn" to={'/projects/'+p.slug}>Details</Link></div></article>)}</div></section>
<section className="blk band"><h2>Two lanes, one curiosity.</h2><div className="two"><div><h3>Engineering</h3><p>AI, healthcare, vision, blockchain and web apps, built for real users and shipped live.</p><Link to="/skills">See skills →</Link></div><div><h3>Writing and content</h3><p>Startup stories, technical articles and brand content for LinkedIn and Medium.</p><Link to="/writing">See writing →</Link></div></div></section></>}

export function About(){return <><H k="About" h="A student who ships." sub="Final-year B.E. Computer Science Engineering at MVJ College of Engineering, Bangalore (2023 to 2027), CGPA 9.02. I speak English, Telugu, Kannada, Hindi and Tamil."/>
<section className="blk"><h2>Experience and education</h2><div className="rows">{doors.map(d=><div className="row" key={d.t}><div><b>{d.t}</b><div className="mut">{d.w}</div>{d.y&&<span className="tag">{d.y}</span>}</div><p className="desc">{d.d}</p></div>)}</div></section>
<section className="blk"><h2>Education</h2><div className="rows">{[['B.E. Computer Science Engineering','MVJ College of Engineering','2023 to 2027','CGPA 9.02'],['Pre-University (Class XII)','Narayana PU College','','94.83%'],['CBSE (Class X)','Holy Cross School','','81.50%']].map(([t,w,y,sc])=><div className="row" key={t}><div><b>{t}</b><div className="mut">{w}</div>{y&&<span className="tag">{y}</span>}</div><span>{sc}</span></div>)}</div></section></>}

export function Projects(){return <><H k="Projects" h="Selected work" sub={projects.length+' projects. Live demos open directly.'}/>
<div className="idx">{projects.map((p,i)=><div className="irow" key={p.slug}><span className="no">{String(i+1).padStart(2,'0')}</span><div className="body"><Link to={'/projects/'+p.slug}><h3>{p.name}</h3></Link><p className="mut">{p.tag}</p>{p.stack.length>0&&<Chips l={p.stack.slice(0,5)}/>}</div><div className="end">{(p.ach||p.kind)&&<span className="tag">{p.ach||p.kind}</span>}{p.live&&<A className="btn solid" href={p.live}>Live demo</A>}<Link className="btn" to={'/projects/'+p.slug}>Details</Link></div></div>)}</div></>}

export function Project(){const {slug}=useParams();const p=pname(slug);
if(!p)return <><H k="Projects" h="Not found"/><Link className="btn" to="/projects">All projects</Link></>;
return <><Link className="back" to="/projects">← All projects</Link><H k={p.kind||'Project'} h={p.name} sub={p.tag}/>
{p.ach&&<span className="tag">{p.ach}{p.hack&&' at '+p.hack}</span>}
<div className="btns top">{p.live&&<A className="btn solid" href={p.live}>Live demo →</A>}{p.gh&&<A className="btn" href={p.gh}>GitHub</A>}</div>
{p.what&&<section className="blk"><h2>What it does</h2><p>{p.what}</p></section>}{p.feat.length>0&&<section className="blk"><h2>Key features</h2><Chips l={p.feat}/></section>}
{p.stack.length>0&&<section className="blk"><h2>Built with</h2><Chips l={p.stack}/></section>}{p.team&&<p className="mut">Team: {p.team}</p>}{!p.ach&&p.hack&&<p className="mut">Built for {p.hack}</p>}</>}

export function Hackathons(){return <><H k="Hackathons" h="Built under pressure." sub={hacks.length+' hackathons. Each one links to the project I built.'}/>
<div className="rows">{hacks.map(h=><div className="row" key={h.n}><div><b>{h.n}</b><div className="mut">{[h.y,h.v].filter(Boolean).join(', ')}</div>{h.d&&<p className="desc">{h.d}</p>}</div><div className="end">{h.r&&<span className="tag">{h.r}</span>}{h.p&&(h.s?<Link className="btn" to={'/projects/'+h.s}>{h.p}</Link>:<span>{h.p}</span>)}</div></div>)}</div></>}

const kit=[['AI and ML','Python, Machine Learning, Deep Learning, OpenCV, Federated Learning, Explainable AI, Generative AI and LLMs'],['Web and data','React.js (learning), JavaScript, HTML5, CSS3, Node.js (basics), FastAPI, Streamlit, SQL, MySQL, PostgreSQL (Supabase)'],['Analytics and tools','Power BI, Tableau, Excel, Git, GitHub, Postman, Zoho CRM, Notion, Libromi WhatsApp API'],['Content and creative','Technical writing, blog writing, copywriting, LinkedIn content, content research, Canva, basic video editing']];
export function Skills(){return <><H k="Skills" h="Tools I work with." sub="And where I have actually used them."/>
<section className="blk"><div className="kit">{kit.map(([k,v])=><div className="card" key={k}><h3>{k}</h3><Chips l={v.split(', ')}/></div>)}</div></section>
<section className="blk"><h2>Where I used them</h2><div className="rows">{skillMap.map(([s,u])=><div className="row" key={s}><b>{s}</b><div className="end">{u.length?u.map(x=>pname(x)?<Link className="btn" key={x} to={'/projects/'+x}>{pname(x).name}</Link>:<span className="tag" key={x}>{x}</span>):<span className="mut">Coursework so far</span>}</div></div>)}</div></section></>}

export function Writing(){return <><H k="Writing" h="Words that explain." sub="Technical writing, brand communication and social content."/>
<div className="grid">{writing.map(w=><article className="card" key={w.t}><span className="tag">{w.r}</span><h3>{w.t}</h3><p className="mut">{w.d}</p>{w.u&&<div className="btns"><A className="btn" href={w.u}>View →</A></div>}</article>)}</div>
<p className="mut">More on <A className="inl" href={LINKS.medium}>my Medium page</A>.</p></>}

export function Resume(){return <><H k="Resume" h="My resume." sub="One PDF with everything: education, projects, experience and skills."/>
<div className="btns top"><Dl/></div><iframe className="pdf" title="Resume preview" src="/resume.pdf"/></>}

export function Contact(){const L=[['Email',LINKS.email,'mailto:'+LINKS.email],['LinkedIn','Connect',LINKS.linkedin],['GitHub','Hazelava',LINKS.github],['Medium','Articles',LINKS.medium],['Instagram quote page','@hazel_ava_nya',LINKS.quotes],['Instagram','@lav_ava_anya_',LINKS.instagram],['Twitter / X','',LINKS.twitter]].filter(x=>x[2]);
return <><H k="Contact" h="Let’s talk." sub="Open to internships in AI, data and software, and content roles. Email is the fastest way."/><div className="rows">{L.map(([n,v,u])=><A key={n} className="row lk" href={u}><b>{n}</b><span className="mut">{v} ↗</span></A>)}</div></>}
