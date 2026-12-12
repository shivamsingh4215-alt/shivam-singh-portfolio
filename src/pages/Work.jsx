import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Layers3, Lightbulb, ScanSearch, Workflow, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../siteData';
import { ProjectCard } from '../components/ProjectCard';
import { SectionMeta } from '../components/Chrome';

export default function Work(){
 return <div className="page inner-page work-page designer-work-page"><header className="inner-hero designer-inner-hero"><div className="page-eyebrow"><span>01 / SELECTED PROJECTS</span><span>THOUGHT THROUGH · MADE WITH INTENT</span></div><div className="page-heading-row"><h1>Selected<br/><i>concepts.</i></h1><p>Three independent concepts exploring everyday problems through user experience, interface design, and playful frontend craft.</p></div><div className="inner-hero-foot"><span>03 CONCEPT PROJECTS</span><span>SCROLL FOR THE STORIES <ArrowDownRight size={13}/></span></div></header>
   <section className="work-index section-shell"><SectionMeta left="PROJECT INDEX" right="CONCEPTS, CLEARLY LABELED"/><motion.div layout className="work-grid">{projects.map((item,index)=><ProjectCard item={item} index={index} key={item.slug}/>)}</motion.div><p className="work-index-note">Independent portfolio concepts for learning and exploration. They are not presented as client work or measured product results.</p></section>
   <section className="process-section section-shell"><SectionMeta left="02 — THE DESIGN PROCESS" right="FLEXIBLE BY NATURE, THOUGHTFUL BY DEFAULT"/><div className="process-head"><h2>From the first<br/>question to the <i>last detail.</i></h2><p>Understand the person, make the challenge clear, then keep refining until the experience feels right.</p></div><div className="process-grid designer-process-grid">{[[ScanSearch,'01 — DISCOVER','Understand the problem, audience, and user needs.'],[Layers3,'02 — DEFINE','Identify pain points and establish a clear design direction.'],[Lightbulb,'03 — DESIGN','Create wireframes, visual systems, and interactive prototypes.'],[Wrench,'04 — DEVELOP','Translate the design into a responsive, functional interface.'],[Workflow,'05 — REFINE','Test, improve, and polish the experience.']].map(([Icon,label,text])=><article key={label}><Icon/><span>{label}</span><h3>{label.split(' — ')[1]}</h3><p>{text}</p></article>)}</div></section>
   <section className="work-next section-shell"><div><span>THE NEXT BUILD IS ALWAYS STARTING</span><h2>Know a problem<br/>worth <i>solving?</i></h2><Link to="/contact" className="button button-orange">TELL ME ABOUT IT <ArrowUpRight size={15}/></Link></div></section>
 </div>;
}
