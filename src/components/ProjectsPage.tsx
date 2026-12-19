"use client";
import { useEffect, useRef, useState } from "react";
import { PROFILE, PROJECTS, type Project } from "@/lib/data";
import Icon from "./Icons";
import PageHeading from "./PageHeading";
function Thumb({ p, index }: { p: Project; index: number }) {
  if (["rush-power","creatine-company","euphoria","promolecules","viralforge-ai","period-tracker","destroy-ship-game","location-tracker","voting-app","admin-panel"].includes(p.id)) return (
    <div className="project-thumb" style={{padding:0,aspectRatio:"3 / 2"}} aria-hidden="true">
      <img src={`/projects/${p.id}.png`} alt="" width={1200} height={800} loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover"}} />
    </div>
  );
  return (
    <div className={`project-thumb thumb-${index + 1}`} aria-hidden="true">
      <div className="preview-window">
        <div className="preview-top">
          <i />
          <i />
          <i />
          <span>
            {p.id === "testing"
              ? "Quality review"
              : p.id === "content"
                ? "Editorial workspace"
                : p.title}
          </span>
        </div>
        {p.visual === "commerce" || p.visual === "landing" ? (
          <div className="mini-website">
            <div className="mini-nav">
              <strong>{p.title.split(" ")[0].toUpperCase()}</strong>
              <span>HOME &nbsp; ABOUT &nbsp; SHOP</span>
            </div>
            <div className="mini-hero">
              <div>
                <span>PRODUCT EXPERIENCE</span>
                <strong>
                  {p.id === "rush-power"
                    ? "ENERGY. REDEFINED."
                    : p.id === "creatine-company"
                      ? "BUILT FOR STRENGTH."
                      : "A NEW PERSPECTIVE."}
                </strong>
                <i>EXPLORE →</i>
              </div>
              <div className="mini-package">
                <b>
                  {p.id === "rush-power"
                    ? "RUSH"
                    : p.id === "creatine-company"
                      ? "CREATINE"
                      : "EUPHORIA"}
                </b>
                <span>PRODUCT</span>
              </div>
            </div>
            <div className="mini-panels">
              <i />
              <i />
              <i />
            </div>
          </div>
        ) : p.visual === "data" ? (
          <div className="mini-code">
            <p>product-data.json</p>
            <pre>
              {
                '{\n  "products": [\n    {\n      "title": "Product",\n      "details": { ... },\n      "category": "..."\n    }\n  ]\n}'
              }
            </pre>
          </div>
        ) : p.visual === "app" ? (
          <div className="mini-app">
            <div className="mini-app-sidebar"><i/><i/><i/><i/></div>
            <div className="mini-app-body"><p>{p.title}</p><div className="mini-app-tiles"><i/><i/></div><div className="mini-app-chart"><i/><i/><i/><i/><i/><i/><i/></div></div>
          </div>
        ) : p.visual === "audit" ? (
          <div className="mini-audit">
            <strong>Website quality check</strong>
            {[
              "Responsive layout",
              "UI consistency",
              "Functional testing",
              "Content review",
            ].map((s, i) => (
              <div key={s}>
                <span>{s}</span>
                <i className={i % 2 === 0 ? "checked" : ""} />
              </div>
            ))}
          </div>
        ) : (
          <div className="mini-editorial">
            <p>CONTENT STUDIO</p>
            <strong>
              Research.
              <br />
              Write. Refine.
            </strong>
            <span />
            <span />
            <span />
            <span />
          </div>
        )}
      </div>
      <span className="preview-caption">ILLUSTRATED PROJECT PREVIEW</span>
    </div>
  );
}
export default function ProjectsPage(){
  const [project,setProject]=useState<Project|null>(null);
  const [filter,setFilter]=useState<"All"|"Professional"|"Personal">("All");
  const modalRef=useRef<HTMLDialogElement>(null);
  useEffect(()=>{ if(project) modalRef.current?.showModal(); else modalRef.current?.close(); },[project]);
  return (<>
        <section id="work" className="section-shell section-space inner-page projects-page">
          <PageHeading title="My Projects" subtitle="Professional work and personal applications." />
          <div className="project-filters" aria-label="Project categories">
            {(["All","Professional","Personal"] as const).map(category => (
              <button key={category} className={filter===category?"selected":""} aria-pressed={filter===category} onClick={()=>setFilter(category)}>{category}</button>
            ))}
          </div>
          <div className="work-grid">
            {PROJECTS.filter(p=>filter==="All" || (p.category||"Professional")===filter).map((p) => (
              <button
                className="project-card"
                key={p.id}
                onClick={() => setProject(p)}
              >
                <Thumb p={p} index={PROJECTS.indexOf(p)} />
                <div className="project-info">
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.kicker}</p>
                  </div>
                  <span className="project-open">
                    <Icon name="external" size={18} />
                  </span>
                </div>
              </button>
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <a
              href={PROFILE.github}
              className="outline-button more-button"
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <Icon name="arrow" size={21} />
            </a>
          </div>
        </section>
      <dialog
        ref={modalRef}
        className="project-modal"
        onClose={() => setProject(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setProject(null);
        }}
      >
        {project && (
          <div className="modal-content">
            <button
              className="modal-close icon-button"
              aria-label="Close project details"
              onClick={() => setProject(null)}
            >
              <Icon name="close" size={22} />
            </button>
            <Thumb p={project} index={PROJECTS.indexOf(project)} />
            <div className="p-6">
              <span className="modal-kicker">{project.kicker}</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="feature-list">
                {project.features.map((f) => (
                  <span key={f}>
                    <Icon name="check" size={17} />
                    {f}
                  </span>
                ))}
              </div>
              {project.tech.length > 0 && (
                <div className="tech-list">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
              <a
                href={PROFILE.github}
                target="_blank"
                className="outline-button mt-5"
                rel="noreferrer"
              >
                Visit my GitHub <Icon name="external" size={17} />
              </a>
            </div>
          </div>
        )}
      </dialog>

</>);
}
