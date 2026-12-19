import { PROFILE, PROJECTS, SKILLS, EXPERIENCE, EDUCATION } from './data';

export const SUGGESTIONS = ['Tell me about Priya','What are your skills?','Show me your projects','Where do you work?','Can I download your résumé?'];

export const PUBLIC_CONTEXT = {
  name: PROFILE.name,
  role: PROFILE.currentRole,
  bio: PROFILE.resumeSummary,
  skills: SKILLS.map(s=>s.name),
  projects: PROJECTS.map(p=>({title:p.title,description:p.description,tech:p.tech})),
  experience: EXPERIENCE,
  education: EDUCATION,
  github: PROFILE.github,
  linkedin: PROFILE.linkedin,
  contact: 'The contact section provides an email address and phone number from the résumé. Download résumé using the button in the hero or the contact section.'
};

function normalize(s:string){return s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim()}
export function answerFromResume(question:string):string {
  const q=normalize(question);
  const has=(...keys:string[])=>keys.some(k=>q.includes(k));
  const project=PROJECTS.find(p=>q.includes(normalize(p.title))||q.includes(p.id.replace(/-/g,' ')));
  if(project) return project.title+' — '+project.description+(project.tech.length?' Technology: '+project.tech.join(', ')+'.':'')+'\nYou can find more details on the Projects page.';
  if(has('resume','resum','cv','download'))return 'Yes! Select “Download Résumé” in the home section to download Priya’s original PDF. You can also download it from the Contact Me page.';
  if(has('linkedin'))return 'Priya’s LinkedIn profile is linked from the Home and Contact Me pages: '+PROFILE.linkedin;
  if(has('certific'))return 'The Certificates page lists training and certificate documents when available. You can contact Priya for more information.';
  if(has('github','repositories','repo','source code'))return 'Priya’s GitHub username is '+PROFILE.githubHandle+'. Her GitHub profile is linked on Home, in the footer, and on Contact Me.';
  if(has('email','phone','contact','reach','hire','interview','connect'))return 'You can contact Priya through the email and phone links in the Contact Me page, or use the contact form to open an email draft. For job opportunities, her résumé is available for download.';
  if(has('skill','stack','technology','technologies','programming','mern','react','node','mongodb','next js','typescript','javascript','css','html','frontend','backend','language'))return 'Priya works with HTML, CSS, Tailwind CSS, JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, MongoDB and REST APIs. Her focus is building responsive interfaces and full-stack web applications.';
  if(has('education','degree','study','studies','qualification','college','university','pgdca','diploma','graduat'))return EDUCATION.map(e=>e.title+' — '+e.place+' ('+e.year+').').join('\n');
  if(has('experience','internship','intern','company','work at','job','current','earthmaa','robovolt','where'))return 'Priya is currently a Junior Full Stack Developer at Earthmaa Foods, after completing a three-month internship. In 2024 she completed an internship at Robovolt Software Technologies, working on responsive interfaces. At Earthmaa, she develops website UI, landing pages, and backend functionality.';
  if(has('project','portfolio','latest work','built','website','work'))return PROJECTS.map(p=>p.title+' — '+p.description).join('\n\n');
  if(has('service','offer','do you do','help'))return 'Priya’s résumé lists responsive web design, frontend development with Next.js and React, backend development, REST API integration, product data preparation, website testing and content research.';
  if(has('certific','award','salary','age','location','available','client','years','achievement','linkedin'))return 'Priya’s provided résumé does not include a verified answer to that question. Please use the contact section to ask her directly.';
  if(has('thank'))return 'You’re welcome! Feel free to ask another question about Priya’s portfolio.';
  if(has('about','who','priya','introduce','hello','hi','hey','yourself','name'))return 'Hi! Priya is a Junior Full Stack Developer at Earthmaa Foods. She creates responsive websites, interactive web interfaces and backend functionality using the MERN stack, React and Next.js. You can ask me about her skills, projects, education or contact details.';
  return 'I can answer questions about Priya’s résumé and portfolio. Try asking about her skills, current role, work experience, projects, education, GitHub or résumé download.';
}
