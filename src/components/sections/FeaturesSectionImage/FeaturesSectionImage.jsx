import SectionHeader from "../../ui/SectionHeader/SectionHeader";
import "./featuresSectionImage.css";

export default function FeaturesSectionImage({
  side,
  supportingText,
  title,
  subtitle,
  features,
  image,
  alt,
  width,
  height,
}) {
  return (
    <section className={`feature-section feature-section-image-${side}`}>
      <SectionHeader
        supportingText={supportingText}
        title={title}
        subtitle={subtitle}
        titleClassName={side === "left" ? "section-header-title-left" : ""}
        subtitleClassName={
          side === "left" ? "section-header-subtitle-left" : ""
        }
      />

      <div className="feature-section-content">
        <ul className="feature-section-features">
          {features.map((feature) => (
            <li key={feature.id} className="feature-section-feature">
              <div className="feature-section-feature-icon">{feature.icon}</div>
              <div className="feature-section-feature-content">
                <h3 className="feature-section-feature-content-title">
                  {feature.title}
                </h3>
                <p className="feature-section-feature-content-text">
                  {feature.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="feature-section-image-wrapper">
          <img src={image} alt={alt} width={width} height={height} />
        </div>
      </div>
    </section>
  );
}
