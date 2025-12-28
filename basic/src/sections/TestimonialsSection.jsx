import { SectionBlock } from "../components/SectionBlock";
import { TestimonialCard } from "../components/TestimonialCard";

export function TestimonialsSection({ data }) {
  const rating = data.rating;
  const ratingScore =
    rating && rating.average !== undefined && rating.average !== null
      ? String(rating.average).replace(".", ",")
      : "";

  return (
    <SectionBlock id="testimonials" eyebrow="Avis" title={data.title}>
      {rating ? (
        <a
          href={rating.url}
          target="_blank"
          rel="noopener noreferrer"
          className="reviews-badge"
        >
          <span className="reviews-badge__stars" aria-hidden="true" />
          <span className="reviews-badge__text">
            <span className="reviews-badge__score">
              {ratingScore} / 5
            </span>
            <span className="reviews-badge__source">
              Basé sur {rating.count} avis {rating.source}
            </span>
          </span>
        </a>
      ) : null}
      <div className="grid testimonials-grid">
        {data.items.map((testimonial) => (
          <TestimonialCard key={testimonial.name} {...testimonial} />
        ))}
      </div>
    </SectionBlock>
  );
}
