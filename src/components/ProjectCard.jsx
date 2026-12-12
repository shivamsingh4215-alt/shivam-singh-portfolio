import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export function ProjectVisual({kind,compact=false}){
  if(kind==='meal') return <div className={`visual-meal ${compact?'visual-compact':''}`}>
    <div className="ff-navbar">
      <div className="ff-brand"><b>F<span>·</span></b><strong>FoodFlow</strong></div>
      <nav><span>Home</span><span>About</span><span>Security</span><span>Help</span><span>Contact</span><span>Pricing</span></nav>
      <div className="ff-nav-actions"><span>☾</span><b>Sign In</b><strong>Start Free　↗</strong></div>
    </div>
    <div className="ff-copy">
      <span className="ff-eyebrow">THE OPERATING SYSTEM FOR INDIAN MESS KITCHENS</span>
      <h2>Cook what<br/>gets <i>eaten.</i><br/>Not a plate more.</h2>
      <p>FoodFlow plans your menu, forecasts every meal, tells you exactly what to buy and tracks every plate — so hostels, colleges and canteens cut waste and cost per plate without the registers.</p>
      <div className="ff-hero-actions"><span>Start Free Trial <b>→</b></span><span>See how it works</span></div>
      <div className="ff-benefits"><span>✓ Veg · Non-veg · Jain</span><span>✓ English + हिन्दी</span><span>✓ Works offline</span><span>✓ GST-ready bills</span></div>
    </div>
    <div className="ff-dashboard">
      <div className="ff-window-bar"><i/><i/><i/><span>app.foodflow.in/dashboard</span></div>
      <div className="ff-dashboard-body">
        <div className="ff-dash-greeting"><span>Thursday · Lunch</span><b>Good afternoon, Meera</b><em>Live Service</em></div>
        <div className="ff-stats">
          <div><small>SERVED / EXPECTED</small><b>386 / 412</b><i>94%</i></div>
          <div><small>COST PER PLATE</small><b>₹42.80</b><i>−₹3.10</i></div>
          <div><small>WASTE TODAY</small><b>4.1%</b><i>−1.6 pts</i></div>
        </div>
        <div className="ff-chart"><div><span>Served vs forecast · 14 days</span><small>● Served　● Forecast</small></div><div className="ff-bars">{[63,72,69,82,79,58,51,73,77,86,83,74,66,49].map((height,i)=><i key={i} style={{'--bar-height':`${height}%`}}/>)}</div></div>
        <div className="ff-alerts"><span>△ Toor dal low · 18 kg left</span><span>✧ AI suggestion · Cut rice waste</span></div>
      </div>
      <div className="ff-float ff-attendance"><b>▦</b><span>Asha R. · Hall B<br/><i>✓ Lunch marked</i></span></div>
      <div className="ff-float ff-prediction"><b>↘</b><span>Tomorrow: 412 plates<br/><i>♧ 91% confidence</i></span></div>
    </div>
    <span className="visual-caption">FOODFLOW / MESS & KITCHEN MANAGEMENT</span>
  </div>;
  if(kind==='portfolio') return <div className={`visual-portfolio ${compact?'visual-compact':''}`}><div className="vp-nav">S/ STUDIO <span>WORK　ABOUT　NOTES　↗</span></div><div className="vp-title">A space<br/>to <i>make.</i></div><div className="vp-shape vp-shape-a"/><div className="vp-shape vp-shape-b"/><div className="vp-side-note">SELECTED WORK<br/>2026—2028</div><span className="visual-caption">A PERSONAL DIGITAL STUDIO / IN PROGRESS</span></div>;
  if(kind==='market') return <div className={`visual-market ${compact?'visual-compact':''}`}><div className="vm-header"><b>nearby<span>®</span></b><span>MARKET　STORES　ABOUT　⌕</span></div><div className="vm-copy"><small>YOUR SIDE OF THE CITY</small><strong>Close by.<br/><i>Made better.</i></strong><button>FIND YOUR MARKET <ArrowRight size={12}/></button></div><div className="vm-fruit fruit-a">✿</div><div className="vm-fruit fruit-b">✦</div><div className="vm-fruit fruit-c">◉</div><div className="vm-loop"/><span className="visual-caption">LOCAL LOOKS GOOD ON YOU</span></div>;
  if(kind==='food') return <div className={`visual-food ${compact?'visual-compact':''}`}><div className="vf-copy"><small>GOOD THINGS ARE COOKING</small><strong>HUNGRY?<br/><i>HAPPILY.</i></strong><button>TAKE A LOOK AT THE MENU ↗</button></div><div className="vf-dish"><div>✳</div><span>FRESH<br/>& EASY</span></div><div className="vf-spark">✳　✳　✳</div><span className="visual-caption">A VERY GOOD IDEA, SERVED WARM</span></div>;
  return <div className={`visual-systems ${compact?'visual-compact':''}`}><div className="vs-copy">AN IDEA,<br/><i>PASSED AROUND.</i></div><div className="vs-nodes"><div>CLIENT<small>01</small></div><div>GATEWAY<small>02</small></div><div>RABBITMQ<small>03</small></div><div>CHAT SERVICE<small>04</small></div><div>DATA<small>05</small></div><svg viewBox="0 0 600 280" preserveAspectRatio="none"><path d="M70 125h125m100 0h85m80 0 65 70m-150-60-60 80"/><circle cx="145" cy="125" r="3"/><circle cx="337" cy="125" r="3"/><circle cx="435" cy="142" r="3"/></svg></div><span className="visual-caption">EVENT BUS / ASYNC / EXPLORING</span></div>;
}

export function ProjectCard({item,index=0}){return <motion.article className={`project-card project-card-${item.kind}`} initial={{opacity:0,y:36}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.65,delay:index*.08,ease:[.2,.7,.2,1]}}><Link to={`/work/${item.slug}`} className="project-card-link"><div className="project-card-art"><ProjectVisual kind={item.kind}/><span className="project-number">{item.number} / {item.category}</span><span className="project-open"><ArrowUpRight size={18}/></span></div><div className="project-card-info"><div><span className="project-kicker">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><small className="project-role">{item.role}</small></div><div className="project-card-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><div className="project-card-tools"><span>{item.tools.join(' · ')}</span><b>VIEW CASE STUDY <ArrowUpRight size={12}/></b></div></Link></motion.article>}
