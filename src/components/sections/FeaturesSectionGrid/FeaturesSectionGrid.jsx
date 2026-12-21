import SectionHeader from "../../ui/SectionHeader/SectionHeader";
import "./featuresSectionGrid.css";

export default function FeaturesSectionGrid({ features }) {
  return (
    <section className="features-section-grid">
      <SectionHeader
        supportingText="Premium abstract images"
        title="Easy access to top quality images"
        subtitle="In a world where storytelling constantly evolves, we lead with groundbreaking images designed for your presentation excellence."
      />

      <ul className="features-section-grid-features">
        {features.map((feature) => (
          <li className="features-section-grid-feature" key={feature.id}>
            <div className="features-section-grid-feature-icon">
              {feature.icon}
            </div>
            <div className="features-section-grid-feature-content">
              <h3 className="features-section-grid-feature-content-title">
                {feature.title}
              </h3>
              <p className="features-section-grid-feature-content-text">
                {feature.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
