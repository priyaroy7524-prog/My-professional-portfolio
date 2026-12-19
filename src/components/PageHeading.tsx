export default function PageHeading({title,subtitle}:{title:string;subtitle?:string}) {
  return (
    <header className="page-heading">
      <h1>{title}</h1>
      <span className="heading-underline" />
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}
