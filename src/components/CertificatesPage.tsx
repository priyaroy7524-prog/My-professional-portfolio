import { CERTIFICATES } from "@/lib/certificates";
import PageHeading from "./PageHeading";
import Icon from "./Icons";
export default function CertificatesPage(){
  return (
    <section className="section-shell inner-page certificates-page">
      <PageHeading title="Certificates" subtitle="Professional training and achievements"/>
      <div className="certificate-grid">
        {CERTIFICATES.map((certificate,index)=>(
          <article key={certificate.id} className="certificate-card reveal" style={{"--delay":`${index*80}ms`} as React.CSSProperties}>
            {certificate.preview ? (
              <div className="certificate-preview"><img src={certificate.preview} alt={certificate.title+" certificate"} loading="lazy"/></div>
            ):(
              <div className="certificate-placeholder"><Icon name="certificate" size={58}/></div>
            )}
            <div className="certificate-body">
              <div className="certificate-meta"><span>{certificate.issuer}</span>{certificate.date&&<span>{certificate.date}</span>}</div>
              <h2>{certificate.title}</h2>
              {certificate.note&&<p>{certificate.note}</p>}
              {certificate.file ? (
                <a className="gradient-button" href={certificate.file} target="_blank" rel="noopener noreferrer">View Certificate <Icon name="external" size={17}/></a>
              ):(
                <button className="outline-button" disabled>View Certificate <Icon name="external" size={17}/></button>
              )}
            </div>
          </article>
        ))}
      </div>
      {CERTIFICATES.length===0&&<p className="empty-state">Certificate documents will be added here.</p>}
    </section>
  );
}
