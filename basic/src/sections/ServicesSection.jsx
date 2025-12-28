import { SectionBlock } from "../components/SectionBlock";
import { ServiceCard } from "../components/ServiceCard";

export function ServicesSection({ data }) {
  return (
    <SectionBlock
      id="services"
      eyebrow="Soins"
      title={data.title}
      intro={data.intro}
    >
      <div className="grid services-grid">
        {data.items.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </SectionBlock>
  );
}
