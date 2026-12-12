import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';

const navItems=[['WORK','/work'],['DEMOS','/demos'],['ABOUT','/about'],['TOOLKIT','/lab']];
export function Header(){
  const [open,setOpen]=useState(false);
  return <header className="header"><Link to="/" className="logo" aria-label="Shivam Singh, home"><span className="logo-symbol">S<span>/</span></span><span>SHIVAM SINGH<small>UI/UX · CREATIVE FRONTEND</small></span></Link><nav className={open?'nav nav-open':'nav'}>{navItems.map(([name,path],i)=><NavLink key={path} to={path} onClick={()=>setOpen(false)}><small>0{i+1}</small>{name}</NavLink>)}<NavLink className="nav-pill" to="/contact" onClick={()=>setOpen(false)}>LET’S TALK <ArrowUpRight size={13}/></NavLink></nav><button className="menu-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button></header>;
}

export function Footer(){return <footer className="footer"><Link to="/" className="logo"><span className="logo-symbol">S<span>/</span></span><span>SHIVAM SINGH<small>DESIGNED WITH INTENTION</small></span></Link><div className="social-links"><a href="https://github.com/shivamsingh4215-alt" target="_blank" rel="noreferrer"><Github size={14}/> GITHUB <ArrowUpRight size={12}/></a><a href="https://www.linkedin.com/in/shivam-singh002/" target="_blank" rel="noreferrer"><Linkedin size={14}/> LINKEDIN <ArrowUpRight size={12}/></a></div><Link to="/contact" className="footer-contact">HAVE AN IDEA? <ArrowDownRight size={13}/></Link><span className="footer-date">© {new Date().getFullYear()} SHIVAM SINGH</span></footer>}

export function SectionMeta({left,right}){return <div className="section-meta"><span>{left}</span><span>{right}</span></div>}

export function BigPageHeading({eyebrow,title,accent,description,number}){return <div className="big-page-heading"><div className="page-eyebrow"><span>{eyebrow}</span><span>{number} / 04</span></div><div className="page-heading-row"><h1>{title}<br/><i>{accent}</i></h1>{description&&<p>{description}</p>}</div></div>}
