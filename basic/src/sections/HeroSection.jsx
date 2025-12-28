import { Button } from "../components/Button";

export function HeroSection({ data, brand }) {
  const features = data.features || [];

  return (
    <section id="hero" className="hero">
      {data.image?.src && (
            <div className="hero__image-wrapper">
              <img
                src={data.image.src}
                alt={data.image.alt}
                className="hero__image"
              />
            </div>
          )}
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__eyebrow">{data.eyebrow}</span>

          <h1 className="hero__title">{data.title}</h1>

          <p className="hero__subtitle">{data.subtitle}</p>

          <div className="hero__actions">
            <Button href={data.primaryCtaHref} variant="primary">
              {data.primaryCtaLabel}
            </Button>

            <Button href={data.secondaryCtaHref} variant="ghost">
              {data.secondaryCtaLabel}
            </Button>
          </div>

          <div className="hero__highlight">
            <span className="hero__highlight-dot" aria-hidden="true" />
            <span>{data.highlightText}</span>
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__card">
            <p className="hero__card-eyebrow">{brand.job}</p>
            <h3 className="hero__card-title">{brand.city}</h3>

            {features.length > 0 && (
              <ul className="hero__list">
                {features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            <div className="hero__card-footer">
              <span className="hero__tag">{brand.baseline}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
