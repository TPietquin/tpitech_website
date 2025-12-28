import { SectionBlock } from "../components/SectionBlock";
import { FaqItem } from "../components/FaqItem";

export function FaqSection({ data }) {
  return (
    <SectionBlock id="faq" eyebrow="FAQ" title={data.title}>
      <div className="faq-list" aria-label="Questions fréquentes">
        {data.items.map((item) => (
          <FaqItem key={item.question} {...item} />
        ))}
      </div>
    </SectionBlock>
  );
}
