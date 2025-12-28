import { SectionBlock } from "../components/SectionBlock";

export function GallerySection({ data }) {
  return (
    <SectionBlock
      id="gallery"
      eyebrow="Galerie"
      title={data.title}
      intro={data.intro}
    >
      <div className="grid gallery-grid">
        {data.images.map((image) => (
          <figure key={image.src} className="gallery-item">
            <img src={image.src} alt={image.alt} loading="lazy" />
          </figure>
        ))}
      </div>
    </SectionBlock>
  );
}
