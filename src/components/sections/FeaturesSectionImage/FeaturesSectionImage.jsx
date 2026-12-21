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
    <section className={`features-section features-section-image-${side}`}>
      <SectionHeader
        supportingText={supportingText}
        title={title}
        subtitle={subtitle}
        titleClassName={side === "left" ? "section-header-title-left" : ""}
        subtitleClassName={
          side === "left" ? "section-header-subtitle-left" : ""
        }
      />

      <div className="features-section-content">
        <ul className="features-section-features">
          {features.map((feature) => (
            <li key={feature.id} className="features-section-feature">
              <div className="features-section-feature-icon">
                {feature.icon}
              </div>
              <div className="features-section-feature-content">
                <h3 className="features-section-feature-content-title">
                  {feature.title}
                </h3>
                <p className="features-section-feature-content-text">
                  {feature.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="features-section-image-wrapper">
          <img src={image} alt={alt} width={width} height={height} />
        </div>
      </div>
    </section>
  );
}
