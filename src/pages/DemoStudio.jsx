import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Layers3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { demos } from '../demoData';
import { DemoCard } from '../components/DemoArtwork';
import { SectionMeta } from '../components/Chrome';

const filters=['ALL DEMOS','HOSPITALITY','COMMERCE','WELLNESS','CULTURE','PROPERTY','TRAVEL','TECHNOLOGY','CREATIVE'];
export default function DemoStudio(){
 const [active,setActive]=useState('ALL DEMOS');const visible=useMemo(()=>active==='ALL DEMOS'?demos:demos.filter(d=>d.industry.toUpperCase()===active),[active]);
 return <main className="page demo-studio-page"><header className="inner-hero designer-inner-hero demo-index-hero"><div className="page-eyebrow"><span>06 / CLIENT DEMO STUDIO</span><span>10 CONCEPT DIRECTIONS · 10 INDUSTRIES</span></div><div className="page-heading-row"><h1>Choose a<br/><i>direction.</i></h1><p>A collection of polished website concepts to make creative conversations easier. Pick a world, explore the live demo, and imagine what we could make for your brand.</p></div><div className="inner-hero-foot"><span>ALL DESIGNS ARE ORIGINAL CONCEPT DEMOS</span><span>SCROLL TO EXPLORE <ArrowDownRight size={13}/></span></div></header>
 <section className="demo-studio-intro section-shell"><SectionMeta left="A HAND-CRAFTED STARTING POINT" right="NOT A ONE-SIZE-FITS-ALL TEMPLATE"/><div className="demo-studio-intro-row"><div><Layers3/><h2>Ten ideas.<br/><i>Room for yours.</i></h2></div><p>Each demo has a different mood, layout, and audience in mind—from warm hospitality to focused SaaS. These are independent concepts, ready to be tailored to your real goals and content.</p></div><div className="demo-filter-row"><span>FILTER BY INDUSTRY</span>{filters.map(f=><button key={f} className={active===f?'active':''} onClick={()=>setActive(f)}>{f}</button>)}</div><motion.div layout className="demo-grid">{visible.map(demo=><motion.div layout key={demo.slug} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:12}} transition={{duration:.35}}><DemoCard demo={demo} index={demos.findIndex(d=>d.slug===demo.slug)}/></motion.div>)}</motion.div></section>
 <section className="demo-studio-foot section-shell"><span>HAVE A PARTICULAR INDUSTRY IN MIND?</span><Link to="/contact">LET’S TALK THROUGH IT <ArrowUpRight size={14}/></Link></section>
 </main>
}
