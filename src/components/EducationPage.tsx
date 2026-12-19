import { EDUCATION } from "@/lib/data";
import Icon from "./Icons";
import PageHeading from "./PageHeading";

export default function EducationPage() {
  const entries = [EDUCATION[2], EDUCATION[1], EDUCATION[0]];

  return (
    <section className="section-shell inner-page career-page education-page">
      <PageHeading
        title="Education"
        subtitle="My academic journey and technical training"
      />

      <div className="career-timeline">
        {entries.map((entry, index) => {
          const current = entry.year.includes("Pursuing");

          return (
            <article
              className="timeline-entry reveal"
              key={entry.title}
              style={{ "--delay": `${index * 90}ms` } as React.CSSProperties}
            >
              <div className="timeline-marker" aria-hidden="true">
                <Icon name="graduation" size={25} />
              </div>

              <div className="timeline-card">
                <header className="timeline-card-header">
                  <div className="timeline-role">
                    <h2>{entry.title}</h2>
                    <p>{entry.place}</p>
                  </div>
                  <span className={`timeline-period ${current ? "current" : ""}`}>
                    {current && <i />}
                    {entry.year}
                  </span>
                </header>

                <div className="timeline-description">
                  <p>{entry.detail}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
