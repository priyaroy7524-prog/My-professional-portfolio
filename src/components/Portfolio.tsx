import { PROFILE, PROJECTS, SKILLS } from "@/lib/data";
import Icon from "./Icons";
import SectionTitle from "./SectionTitle";
const skillGroups = [
  { label: "HTML & CSS", text: "Responsive layouts • Tailwind CSS" },
  { label: "React & Next.js", text: "Interactive user interfaces" },
  { label: "JavaScript & TypeScript", text: "Application logic" },
  { label: "Node.js & Express", text: "Backend • REST APIs" },
  { label: "MongoDB", text: "Database management" },
];

export default function Portfolio(){
 return (<>
        <section id="home" className="hero section-shell">
          <div className="hero-avatar-wrap">
            <img
  className="hero-avatar"
  src="/images/priya-home.png"
  alt="Priya Roy"
/>
            <span className="avatar-dot" />
          </div>
         <h1>
  <span className="gradient-text">I'm Priya,</span> 
  <br className="desktop-break" /> A Full MERN Stack Developer
</h1>

<p className="hero-copy">
  I’m a Junior Full Stack Developer at Earthmaa Foods, and I enjoy working across the modern JavaScript ecosystem with HTML, CSS, JavaScript, Next.js, React.js, Node.js, Express.js, MongoDB. From secure JWT authentication and REST APIs to AI and cloud integrations, I love solving practical problems through clean code and responsive design.
  I'm passionate about creating seamless user experiences and building scalable web applications that make a difference.
  
</p>
          <div className="hero-actions flex justify-center flex-wrap gap-3">
  <a
    href={PROFILE.github}
    target="_blank"
    rel="noopener noreferrer"
    className="gradient-button hero-btn"
  >
    <Icon name="github" size={20} />
    GitHub
  </a>

  <a
    href={PROFILE.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    className="gradient-button hero-btn"
  >
    LinkedIn
    <Icon name="external" size={17} />
  </a>

  <a
    href={PROFILE.resume}
    download="Priya-Resume.pdf"
    className="gradient-button hero-btn"
  >
    Download Resume
    <Icon name="download" size={18} />
  </a>
</div>
          <a
            className="hero-scroll"
            href="#about"
            aria-label="Scroll to About Me"
          >
            <span /> Scroll to discover
          </a>
        </section>
        <section id="about" className="section-shell section-space">
          <SectionTitle>
            About <span>me</span>
          </SectionTitle>
          <div className="about-grid reveal">
            <div className="about-image">
              <img
                src="/images/priya-home.png"
                alt="Illustrated developer avatar"
              />
              <div className="about-image-label">
                <span>PRIYA</span>
                
              </div>
            </div>
            <div className="about-content">
              <h3>
                Turning ideas into{" "}
                <span className="gradient-text">digital experiences.</span>
              </h3>
              <p>{PROFILE.resumeSummary}.</p>
              <p>
                Currently, I work at Earthmaa Foods, developing responsive
                website UI, landing pages and improving website functionality.
                My background includes hands-on frontend development and MERN
                stack training
              </p>
              <div className="skill-lines">
                {skillGroups.map((s) => (
                  <div className="skill-line" key={s.label}>
                    <span>{s.label}</span>
                    <div className="skill-line-content">
                      <div className="skill-bar" />
                      <small>{s.text}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="facts-grid reveal">
            <div>
              <strong className="gradient-text">{PROJECTS.length}</strong>
              <span>PORTFOLIO WORK ENTRIES</span>
            </div>
            <div>
              <strong className="gradient-text">{SKILLS.length}</strong>
              <span>CORE SKILLS LISTED</span>
            </div>
            <div>
              <strong className="gradient-text">MERN</strong>
              <span>FULL-STACK DEVELOPMENT</span>
            </div>
          </div>
        </section>
 </>);
}
