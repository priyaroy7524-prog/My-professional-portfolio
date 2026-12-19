export const PROFILE = {
  name: 'Priya Roy', role: 'Full MERN Stack Developer', currentRole: 'Junior Full-Stack Developer',
  company: 'Earthmaa Foods', email: 'p1901439@gmail.com', phone: '+91 9310075905', phoneHref: '+919310075905',
  github: 'https://github.com/priyaroy7524-prog', githubHandle: 'priyaroy7524-prog',
  linkedin: 'https://www.linkedin.com/in/priya-roy-2b320231b/',
  resume: '/Priya-Resume.pdf',
  resumeSummary: 'Passionate Full Stack Developer with hands-on experience in building responsive, scalable, and visually engaging web applications. Proficient in React.js, Next.js, TypeScript, JavaScript, Node.js, MongoDB, and Tailwind CSS. Skilled in developing interactive user interfaces, integrating APIs, and building efficient backend solutions. Focused on writing clean, maintainable code and delivering seamless user experiences through creative design and smooth animations',
  intro: 'Hi, I am Priya. I am a junior full-stack developer at Earthmaa. I build responsive websites, interactive interfaces, and backend functionality.'
} as const;
export const NAV = [
  {href:'/',label:'Home'},
  {href:'/experience',label:'Experience'},
  {href:'/education',label:'Education'},
  {href:'/projects',label:'Projects'},
  {href:'/certificates',label:'Certificates'},
  {href:'/contact',label:'Contact Me'}
] as const;
export type Skill = {symbol:string; name:string; group:string; logo?:string; detail:string; projects?:string[]};
export const SKILLS: Skill[] = [
  {symbol:'Ht',name:'HTML',group:'Frontend',logo:'html5',detail:'Responsive web markup'},
  {symbol:'Cs',name:'CSS',group:'Frontend',logo:'css3',detail:'Visual styling and responsive layouts'},
  {symbol:'Tw',name:'Tailwind CSS',group:'Frontend',logo:'tailwindcss',detail:'Utility-first responsive design'},
  {symbol:'Re',name:'React.js',group:'Frontend',logo:'react',detail:'Interactive user interfaces'},
  {symbol:'Nx',name:'Next.js',group:'Frontend',logo:'nextjs',detail:'Responsive, interactive websites',projects:['The Creatine Company','Rush Power']},
  {symbol:'Js',name:'JavaScript',group:'Languages',logo:'javascript',detail:'Web application logic'},
  {symbol:'Ts',name:'TypeScript',group:'Languages',logo:'typescript',detail:'Maintainable application code'},
  {symbol:'Nd',name:'Node.js',group:'Backend',logo:'nodejs',detail:'Backend functionality'},
  {symbol:'Ex',name:'Express.js',group:'Backend',logo:'express',detail:'RESTful API development'},
  {symbol:'Mg',name:'MongoDB',group:'Databases',logo:'mongodb',detail:'Database management'},
  {symbol:'Ap',name:'REST APIs',group:'Backend',detail:'API development and integration'},
  {symbol:'Sw',name:'Script writing',group:'Creative',detail:'Content research and writing'}
];
export const SKILL_GROUPS = ['All','Languages','Frontend','Backend','Databases','Creative'];
export type Project = {id:string;title:string;kicker:string;description:string;features:string[];tech:string[];visual:'commerce'|'landing'|'data'|'audit'|'writing'|'app';category?:'Professional'|'Personal'};
export const PROJECTS: Project[] = [
 {id:'rush-power',title:'Rush Power',kicker:'Website development',description:'Designed and developed a responsive, interactive website using Next.js.',features:['Responsive website','Interactive UI'],tech:['Next.js'],visual:'commerce'},
 {id:'creatine-company',title:'The Creatine Company',kicker:'Website UI',description:'Developed responsive website UI using Next.js and updated website content.',features:['Responsive UI','Content updates'],tech:['Next.js'],visual:'commerce'},
 {id:'euphoria',title:'Euphoria',kicker:'Earthmaa · Product landing page',description:'Designed and developed the Euphoria product landing page.',features:['Product landing page','UI design and development'],tech:[],visual:'landing'},
 {id:'promolecules',title:'Promolecules',kicker:'Structured product data',description:'Prepared structured JSON files containing product details for website integration.',features:['Product information','JSON integration'],tech:['JSON'],visual:'data'},
 {id:'testing',title:'Website Testing & Debugging',kicker:'Quality assurance',description:'Identified and reported functional bugs and UI issues across Cost2Cost Supplements, Promolecules, Earthmaa, Emoro, and BarCraft.',features:['Functional bug identification','UI issue reporting'],tech:[],visual:'audit'},
 {id:'content',title:'Content Research & Writing',kicker:'Editorial research',description:'Researched and wrote blogs on pre-workout supplements, ingredients, and product benefits.',features:['Ingredient research','Blog writing'],tech:[],visual:'writing'},
 {id:'viralforge-ai',title:'ViralForge AI',kicker:'Personal · AI content studio',description:'An AI content studio project for creating and organizing content.',features:['Content creation workspace','AI-focused application'],tech:['Next.js'],visual:'app',category:'Personal'},
 {id:'period-tracker',title:'Period Tracker',kicker:'Personal · Tracking application',description:'A personal application for tracking menstrual cycles.',features:['Cycle tracking'],tech:[],visual:'app',category:'Personal'},
 {id:'destroy-ship-game',title:'Destroy Ship Game',kicker:'Personal · Real-time game',description:'A multiplayer game project exploring real-time interactions.',features:['Real-time game interactions'],tech:['Node.js','Socket.IO'],visual:'app',category:'Personal'},
 {id:'location-tracker',title:'Real-Time Location Tracker',kicker:'Personal · Location application',description:'A project focused on real-time location tracking.',features:['Location tracking'],tech:[],visual:'app',category:'Personal'},
 {id:'voting-app',title:'Voting App',kicker:'Personal · Full-stack application',description:'A web application for voting.',features:['Voting interface','Application data'],tech:['React','Node.js','MongoDB'],visual:'app',category:'Personal'},
 {id:'admin-panel',title:'Admin Panel',kicker:'Personal · Dashboard',description:'An admin panel project focused on dashboard interfaces.',features:['Dashboard UI'],tech:['Next.js'],visual:'app',category:'Personal'}
];
export const EDUCATION = [
 {year:'2021–2024',title:'B.A. (Hons) Political Science',place:'Delhi University',detail:'Conducted in-depth studies and research in political systems and economic principles.'},
 {year:'2023',title:'MERN Full Stack Development',place:'APTRON Academic',detail:'Built responsive web applications using MongoDB, Express.js, React.js, Next.js and Node.js, with hands-on experience in RESTful API development and databases.'},
 {year:'2026 · Pursuing',title:'PGDCA',place:'IGNOU University',detail:'Developing practical knowledge of programming, database management, software development, and computer applications.'}
];
export type ExperienceEntry = {year:string;title:string;place:string;detail:string;responsibilities:string[];current?:boolean;skills:string[]};
export const EXPERIENCE: ExperienceEntry[] = [
 {year:'2024',title:'Internship',place:'Robovolt Software Technologies',detail:'Developed responsive and interactive user interfaces for Siyaavar, DPauls, Tangerine Luxury, and The Host.',responsibilities:['Worked on responsive UI across Siyaavar, DPauls, Tangerine Luxury and The Host.','Built and refined interactive front-end layouts for different website projects.'],skills:['HTML','CSS','JavaScript','Responsive UI']},
 {year:'2026 · Present',title:'Junior Full Stack Developer',place:'Earthmaa Foods',detail:'Joined after successfully completing a 3-month internship. Currently developing and maintaining website UI, creating responsive landing pages, fixing bugs, and improving website performance and user experience.',current:true,responsibilities:['Designed and developed responsive Next.js interfaces for Rush Power and The Creatine Company.','Developed the Euphoria product landing page for Earthmaa.','Prepared structured product JSON files for Promolecules website integration.','Identified and reported functional bugs and UI issues across Cost2Cost, Promolecules, Earthmaa, Emoro and BarCraft.','Researched and wrote product-related content and blogs.'],skills:['Next.js','React.js','JavaScript','REST APIs','Responsive UI']}
];
export const TIMELINE = [EDUCATION[0],EDUCATION[1],EXPERIENCE[0],EDUCATION[2],EXPERIENCE[1]];
