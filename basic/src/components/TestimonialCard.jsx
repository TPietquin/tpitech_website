export function TestimonialCard({ name, text, tag }) {
  return (
    <article className="card testimonial-card">
      <p className="testimonial-card__text">“{text}”</p>
      <div className="testimonial-card__footer">
        <span className="testimonial-card__name">{name}</span>
        <span className="testimonial-card__tag">{tag}</span>
      </div>
    </article>
  );
}
