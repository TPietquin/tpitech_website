import { SectionBlock } from "../components/SectionBlock";
import { IconCheck } from "../components/Icons";

export function AboutSection({ data }) {
  return (
    <SectionBlock id="about" eyebrow="À propos" title={data.title}>
      <div className="about__grid">
        <div className="about__text">
          {data.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {data.callout ? (
          <div className="about__callout card">
            <h3>{data.callout.title}</h3>
            <ul>
              {data.callout.items.map((item) => (
                <li key={item} className="about__item">
                  <IconCheck className="about__icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </SectionBlock>
  );
}
