import { useScrollToContact } from "../hooks/useScrollToContact";

import PageMeta from "../components/PageMeta/PageMeta";

import HeroSectionFeatures from "../components/sections/HeroSectionFeatures/HeroSectionFeatures";
import prismFeatureBullets from "../components/sections/HeroSectionFeatures/prismFeatureBullets.webp";

import FeaturesSectionGrid from "../components/sections/FeaturesSectionGrid/FeaturesSectionGrid";
import { featuresSectionGridData } from "../components/sections/FeaturesSectionGrid/featuresSectionGridData";

import FeaturesSectionImage from "../components/sections/FeaturesSectionImage/FeaturesSectionImage";
import { featuresSectionImageData } from "../components/sections/FeaturesSectionImage/featuresSectionImageData";

import TestimonialsSection from "../components/sections/TestimonialsSection/TestimonialsSection";
import { testimonials } from "../components/sections/TestimonialsSection/testimonialsSectionData";

import FAQSection from "../components/sections/FAQSection/FAQSection";
import { faqs } from "../components/sections/FAQSection/faqData";

import ContactSectionAPIPage from "../components/sections/ContactSection/ContactSectionAPIPage";

export default function FeaturesPage() {
  const { nameInputRef, scrollToContact } = useScrollToContact();

  return (
    <>
      <PageMeta
        title="Abstractly | Features"
        description="Explore Abstractly features, including 5K image resolution, multiple formats, and Retina display support for your creative projects."
        url="https://YOUR-DOMAIN.com/features"
      />

      <HeroSectionFeatures
        title="Premium abstract images"
        bullets={[
          { id: 1, text: "Minimum 5K image resolution" },
          { id: 2, text: "Various format variants available" },
          { id: 3, text: "Retina display support" },
        ]}
        src={prismFeatureBullets}
        alt="Colorful abstract geometric shapes"
        width={1392}
        height={1052}
        primaryButtonText="See pricing"
        primaryButtonTo="/pricing"
        secondaryButtonText="Learn more"
        secondaryButtonTo="/about"
      />

      <FeaturesSectionGrid {...featuresSectionGridData} />

      <FeaturesSectionImage side="right" {...featuresSectionImageData.right} />
      <FeaturesSectionImage side="left" {...featuresSectionImageData.left} />

      <TestimonialsSection testimonials={testimonials} />

      <FAQSection faqs={faqs} onContactClick={scrollToContact} />

      <ContactSectionAPIPage nameInputRef={nameInputRef} />
    </>
  );
}
