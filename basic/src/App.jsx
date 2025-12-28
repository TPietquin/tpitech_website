import { siteConfig } from "./content/siteConfig";
import { Layout } from "./components/Layout";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { ServicesSection } from "./sections/ServicesSection";
import { GallerySection } from "./sections/GallerySection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { FaqSection } from "./sections/FaqSection";
import { ContactSection } from "./sections/ContactSection";
import { SeoHead } from "./seo/SeoHead";
import { FloatingCta } from "./components/FloatingCta";

export default function App() {
  const enabledNavItems = siteConfig.navigation.filter((item) => {
    const id = item.href?.replace("#", "");
    if (!id) return true;
    const config = siteConfig.sections?.[id];
    if (config && config.enabled === false) return false;
    return true;
  });

  return (
    <>
      <SeoHead
        brand={siteConfig.brand}
        business={siteConfig.business}
        seo={siteConfig.seo}
      />
      <Layout
        navigation={enabledNavItems}
        brand={siteConfig.brand}
        business={siteConfig.business}
        social={siteConfig.social}
      >
        {siteConfig.sections?.hero?.enabled && (
          <HeroSection data={siteConfig.hero} brand={siteConfig.brand} />
        )}
        {siteConfig.sections?.about?.enabled && (
          <AboutSection data={siteConfig.about} />
        )}
        {siteConfig.sections?.services?.enabled && (
          <ServicesSection data={siteConfig.services} />
        )}
        {siteConfig.sections?.gallery?.enabled && (
          <GallerySection data={siteConfig.gallery} />
        )}
        {siteConfig.sections?.testimonials?.enabled && (
          <TestimonialsSection data={siteConfig.testimonials} />
        )}
        {siteConfig.sections?.faq?.enabled && (
          <FaqSection data={siteConfig.faq} />
        )}
        {siteConfig.sections?.contact?.enabled && (
          <ContactSection data={siteConfig.contact} />
        )}
      </Layout>
      <FloatingCta
        label={siteConfig.hero?.primaryCtaLabel || "Prendre rendez-vous"}
        href={siteConfig.hero?.primaryCtaHref || "#contact"}
        phone={siteConfig.contact?.phone}
      />
    </>
  );
}
