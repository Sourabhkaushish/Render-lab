export default function Section({ id, number, label, title, description, children }) {
  return (
    <section id={id} className="section">
      <div className="section-header">
        <div className="section-eyebrow">
          <span className="n">{number}</span>
          <span>{label}</span>
        </div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {children}
    </section>
  );
}
