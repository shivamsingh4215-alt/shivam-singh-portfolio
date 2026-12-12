import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor(){
 const [enabled,setEnabled]=useState(false);const [hover,setHover]=useState(false);const mx=useMotionValue(-50);const my=useMotionValue(-50);const x=useSpring(mx,{stiffness:350,damping:32,mass:.35});const y=useSpring(my,{stiffness:350,damping:32,mass:.35});
 useEffect(()=>{const media=matchMedia('(pointer:fine)');setEnabled(media.matches);const move=e=>{mx.set(e.clientX);my.set(e.clientY);setHover(Boolean(e.target.closest('a,button,input,textarea')))};window.addEventListener('pointermove',move);const change=()=>setEnabled(media.matches);media.addEventListener?.('change',change);return()=>{window.removeEventListener('pointermove',move);media.removeEventListener?.('change',change)}},[mx,my]);
 if(!enabled)return null;return <motion.div className={hover?'custom-cursor cursor-hover':'custom-cursor'} style={{x,y}} aria-hidden="true"><span/></motion.div>
}
