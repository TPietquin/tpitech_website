export function SectionBlock({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="section">
      <div className="container section__inner">
        <div className="section__header">
          {eyebrow ? <p className="section__eyebrow">{eyebrow}</p> : null}
          <h2 className="section__title">{title}</h2>
          {intro ? <p className="section__intro">{intro}</p> : null}
        </div>
        <div className="section__content">{children}</div>
      </div>
    </section>
  );
}
