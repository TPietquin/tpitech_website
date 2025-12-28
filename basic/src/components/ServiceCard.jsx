export function ServiceCard({ title, description, duration, price }) {
  return (
    <article className="card service-card">
      <div className="service-card__header">
        <h3>{title}</h3>
        <span className="service-card__price">{price}</span>
      </div>
      <p className="service-card__description">{description}</p>
      <div className="service-card__meta">
        <span>{duration}</span>
      </div>
    </article>
  );
}
