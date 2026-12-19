export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-title reveal">
      <h2>{children}</h2>
      <span className="heading-underline" />
    </div>
  );
}
