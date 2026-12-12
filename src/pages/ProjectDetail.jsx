import { motion } from 'motion/react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projectDetails, projects } from '../siteData';
import { ProjectVisual } from '../components/ProjectCard';

export default function ProjectDetail(){
 const {slug}=useParams();const item=projects.find(p=>p.slug===slug);const detail=projectDetails[slug];
 if(!item||!detail)return <Navigate to="/work" replace/>;
 const index=projects.findIndex(p=>p.slug===slug);const next=projects[(index+1)%projects.length];
 return <div className={`page case-page case-${item.kind}`}><header className="case-hero section-shell"><Link to="/work" className="back-link"><ArrowLeft size={14}/> BACK TO ALL WORK</Link><div className="case-heading"><div className="case-meta"><span>{item.number} / {detail.eyebrow}</span><span>{item.duration}</span></div><h1>{item.title}<br/><i>{detail.lead}</i></h1><p>{detail.intro}</p></div><div className="case-scroll">A THOUGHT, EXPLORED <ArrowDown size={13}/></div></header>
  <motion.div className="case-cover" initial={{opacity:0,scale:.98}} animate={{opacity:1,scale:1}} transition={{duration:.7}}><ProjectVisual kind={item.kind}/><span className="case-cover-caption">{item.category} / INDEPENDENT EXPLORATION</span></motion.div>
  <section className="case-overview section-shell"><div className="case-overview-label">AT A GLANCE · {item.tags.includes('LIVE PROJECT')?'LIVE PROJECT':'CONCEPT PROJECT'}</div><div className="case-overview-grid"><div><span>THE IDEA</span><b>{item.subtitle}</b></div><div><span>MY ROLE</span><b>{item.role}</b></div><div><span>TOOLS</span><b>{item.tools.join(' · ')}</b></div><div><span>PROJECT TYPE</span><b>{item.category}{item.tags.includes('LIVE PROJECT')?' · LIVE':' · CONCEPT'}</b></div></div>{item.externalUrl&&<a className="case-live-link" href={item.externalUrl} target="_blank" rel="noreferrer">OPEN THE LIVE FOODFLOW PROJECT <ArrowUpRight size={14}/></a>}</section>
  <section className="case-story section-shell">{detail.sections.map((section,i)=><article className={`case-chapter ${i%2?'chapter-reverse':''}`} key={section.label}><div className="case-chapter-copy"><div className="case-chapter-label"><span>0{i+1}</span>{section.label}</div><h2>{section.title}</h2><p>{section.body}</p><span className="chapter-mark">{item.number} / {String(i+1).padStart(2,'0')}</span></div><div className={`case-chapter-art chapter-art-${section.art}`}><div className="chapter-art-inner"><ProjectVisual kind={item.kind} compact/><span className="chapter-art-note">{section.label} / {item.number}.0{i+1}</span></div><div className="chapter-art-aside">{i===0?'START WITH THE QUESTION':i===1?'MAKE THE FLOW VISIBLE':'FOLLOW THE DETAIL'}<i>✳</i></div></div></article>)}</section>
  <section className="case-reflection section-shell"><div className="reflection-mark">TAKEAWAY / {item.number}</div><div><span>WHERE THE EXPLORATION LEAVES ME</span><h2>Keep the<br/><i>question open.</i></h2><p>{detail.next}</p></div></section>
  <section className="case-next section-shell"><Link to={`/work/${next.slug}`} className="case-next-link"><span>NEXT EXPLORATION</span><strong>{next.title}</strong><ArrowUpRight size={22}/></Link><Link to="/work" className="case-all-link"><ArrowLeft size={13}/> BACK TO THE WORK INDEX</Link></section>
 </div>;
}
