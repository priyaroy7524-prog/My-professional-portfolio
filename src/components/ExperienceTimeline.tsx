import { EXPERIENCE } from "@/lib/data";
import Icon from "./Icons";
import PageHeading from "./PageHeading";

export default function ExperienceTimeline(){
  const entries=[...EXPERIENCE].reverse();
  return (
    <section className="section-shell inner-page career-page">
      <PageHeading title="Experience" subtitle="My career journey" />
      <div className="career-timeline">
        {entries.map((entry,index)=>(
          <article key={entry.place} className="timeline-entry reveal" style={{"--delay":`${index*90}ms`} as React.CSSProperties}>
            <div className="timeline-marker" aria-hidden="true"><Icon name="briefcase" size={25}/></div>
            <div className="timeline-card">
              <header className="timeline-card-header">
                <div className="timeline-role">
                  <h2>{entry.title}</h2>
                  <p>{entry.place}</p>
                </div>
                <span className={`timeline-period ${entry.current?"current":""}`}>{entry.current&&<i/>}{entry.year}</span>
              </header>
              <div className="timeline-description">
                <p>{entry.detail}</p>
                <h3>Key responsibilities</h3>
                <ul>{entry.responsibilities.map(detail=><li key={detail}>{detail}</li>)}</ul>
              </div>
              <div className="timeline-tags">
                {entry.skills.map(skill=><span key={skill}>{skill}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
