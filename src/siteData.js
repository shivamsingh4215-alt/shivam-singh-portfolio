export const designSkills = ['UI / UX Design','User Research','Wireframing','Prototyping','Design Systems','Responsive Design','Accessibility','Interaction Design'];
export const developmentSkills = ['HTML','CSS','JavaScript','TypeScript','React.js','Next.js','Tailwind CSS','Node.js','Express','MongoDB','Python','Git / GitHub'];
export const tools = ['Figma','VS Code','GitHub','Framer'];
export const contactEmail = 'YOUR_EMAIL_HERE';
export const instagramUrl = 'YOUR_INSTAGRAM_URL_HERE';

export const projects = [
  { slug:'localmarketstore', number:'01', title:'LocalMarket', kind:'market', category:'E-COMMERCE EXPERIENCE', subtitle:'Helping neighborhood commerce feel closer.', description:'A concept for helping local vendors become easier to discover, trust, and shop from.', role:'Product design · UI/UX · Frontend concept', tools:['Figma','React','Tailwind CSS'], tags:['CONCEPT PROJECT','COMMERCE'], duration:'Independent concept' },
  { slug:'goodfood', number:'02', title:'QuickBite', kind:'food', category:'FOOD DISCOVERY', subtitle:'A calmer way to decide what to eat.', description:'A food discovery and ordering concept that makes browsing menus feel simple and lively.', role:'Product design · UI/UX · Interaction', tools:['Figma','React','JavaScript'], tags:['CONCEPT PROJECT','FOOD'], duration:'Independent concept' },
  { slug:'foodflow', number:'03', title:'FoodFlow', kind:'meal', category:'MESS & KITCHEN MANAGEMENT', subtitle:'Cook what gets eaten. Not a plate more.', description:'An operating system for Indian mess kitchens that plans menus, forecasts meals, guides purchasing, and tracks every plate.', role:'Product design · UX flows · Prototyping', tools:['Figma','Design systems'], tags:['LIVE PROJECT','DASHBOARD'], duration:'Live project', externalUrl:'https://mess-kitchen-management.vercel.app/' },
];

const makeDetail=(eyebrow,lead,intro,sections,next)=>({eyebrow,lead,intro,sections,next});
export const projectDetails = {
 localmarketstore:makeDetail('E-COMMERCE EXPERIENCE / CONCEPT PROJECT','Can shopping online feel closer to home?','LocalMarket is a conceptual e-commerce experience for local vendors. It explores how digital discovery can make neighborhood shops feel visible, familiar, and easy to support.',[
  {label:'DISCOVER',title:'Start with the neighborhood.',body:'The concept begins with a simple idea: people may want to find the good things already around them. The experience gives local identity a place alongside product discovery.',art:'question'},
  {label:'DEFINE',title:'Make discovery feel personal.',body:'A clear starting point, recognizable categories, and a sense of proximity can turn a broad catalogue into a more human browsing experience.',art:'discovery'},
  {label:'DESIGN',title:'Build trust into each detail.',body:'Vendor information, product context, and legible next steps help someone understand who they are buying from and what happens after choosing an item.',art:'trust'},
 ],'The next concept iteration could explore seller profiles, responsive product pages, and a complete checkout prototype.'),
 goodfood:makeDetail('FOOD DISCOVERY / CONCEPT PROJECT','A good ordering flow gets out of the way.','QuickBite is a food discovery and ordering concept focused on helping someone move from “what sounds good?” to a confident choice.',[
  {label:'DISCOVER',title:'The menu is part of the experience.',body:'Food discovery can feel tiring when menus are dense or options are hard to compare. This concept makes browsing feel inviting while keeping useful details close.',art:'menu'},
  {label:'DEFINE',title:'Keep decisions light.',body:'The experience separates discovery, choosing, and reviewing an order into understandable moments instead of crowding every action onto one screen.',art:'flow'},
  {label:'DESIGN',title:'Bring warmth to the details.',body:'Typography, spacing, ingredient context, and responsive feedback give the ordering flow a little personality without getting in the way of the task.',art:'detail'},
 ],'The next step is a clickable menu-to-checkout prototype with order progress and accessibility checks.'),
 foodflow:makeDetail('MESS & KITCHEN MANAGEMENT / LIVE PROJECT','Cook what gets eaten. Not a plate more.','FoodFlow is the operating system for Indian mess kitchens. It plans menus, forecasts each meal, helps teams know what to buy, and tracks every plate to reduce avoidable waste and cost.',[
  {label:'PLAN',title:'Start with a smarter menu.',body:'FoodFlow brings meal planning into the daily kitchen workflow, with menu choices for veg, non-veg, and Jain meals.',art:'schedule'},
  {label:'FORECAST',title:'Prepare for the plates ahead.',body:'Served-versus-forecast views help teams understand demand, plan quantities, and see how each service is tracking.',art:'hierarchy'},
  {label:'OPTIMIZE',title:'Less waste. Clearer costs.',body:'Cost-per-plate, waste tracking, stock alerts, and operational suggestions help make kitchen decisions easier to act on.',art:'dashboard'},
 ],'Explore the live FoodFlow experience for the full product interface and workflow.'),
};
