import { useEffect, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrowserRouter, Route, Routes, useLocation, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import { Header, Footer } from './components/Chrome';
import Home from './pages/Home';
import Work from './pages/Work';
import About from './pages/About';
import Lab from './pages/Lab';
import Contact from './pages/Contact';
import ProjectDetail from './pages/ProjectDetail';
import DemoStudio from './pages/DemoStudio';
import DemoSite from './pages/DemoSite';

gsap.registerPlugin(ScrollTrigger);

function ScrollProgress(){const {scrollYProgress}=useScroll();return <div className="progress"><motion.span style={{scaleX:scrollYProgress,transformOrigin:'0 50%'}}/></div>}

function RouteContent(){
 const location=useLocation();const reduce=useReducedMotion();const pageRef=useRef(null);
 useEffect(()=>{window.__portfolioLenis?.scrollTo(0,{immediate:true,force:true});document.documentElement.scrollTop=0;document.body.scrollTop=0;window.scrollTo({top:0,left:0,behavior:'instant'});document.title=location.pathname==='/'?'Shivam Singh — UI/UX Designer & Creative Frontend Developer':`${location.pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-',' ')||'Portfolio'} — Shivam Singh`;},[location.pathname]);
 useLayoutEffect(()=>{
   const ctx=gsap.context(()=>{
   gsap.utils.toArray('.scroll-reveal,.reveal-line,.gsap-reveal').forEach(el=>gsap.from(el,{y:35,opacity:0,duration:.82,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
   },pageRef);
   return ()=>ctx.revert();
 },[location.pathname]);
 const routes=<Routes location={location}><Route path="/" element={<Home/>}/><Route path="/work" element={<Work/>}/><Route path="/work/:slug" element={<ProjectDetail/>}/><Route path="/demos" element={<DemoStudio/>}/><Route path="/demos/:slug" element={<DemoSite/>}/><Route path="/about" element={<About/>}/><Route path="/lab" element={<Lab/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes>;
 return <div className="app multi-app"><CustomCursor/><ScrollProgress/><Header/><AnimatePresence mode="wait" initial={false}><motion.div ref={pageRef} className="route-wrap" key={location.pathname} initial={reduce?false:{opacity:0,y:13}} animate={{opacity:1,y:0}} exit={reduce?{}:{opacity:0,y:-9}} transition={{duration:.32,ease:'easeOut'}}>{routes}</motion.div></AnimatePresence><Footer/></div>;
}

function NotFound(){return <main className="not-found section-shell"><span>404 / OFF THE MAP</span><h1>Nothing here<br/><i>yet.</i></h1><Link to="/" className="long-link">BACK TO THE BEGINNING <ArrowRight size={14}/></Link></main>}

export default function App(){
 const reduce=useReducedMotion();
 useEffect(()=>{
   const lenis=new Lenis({duration:1.1,smoothWheel:!reduce,syncTouch:false});window.__portfolioLenis=lenis;
   const update=()=>ScrollTrigger.update();const ticker=time=>lenis.raf(time*1000);lenis.on('scroll',update);gsap.ticker.add(ticker);gsap.ticker.lagSmoothing(0);
   return ()=>{lenis.destroy();delete window.__portfolioLenis;gsap.ticker.remove(ticker)};
 },[reduce]);
 return <BrowserRouter><RouteContent/></BrowserRouter>;
}
