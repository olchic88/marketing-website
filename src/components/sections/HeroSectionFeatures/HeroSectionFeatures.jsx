import "./heroSectionFeatures.css";
import Button from "../../ui/Button/Button";
import { CheckCircleIcon } from "../../icons";

export default function HeroSectionFeatures({
  title,
  bullets,
  src,
  alt,
  width,
  height,
  primaryButtonText,
  primaryButtonTo,
  secondaryButtonText,
  secondaryButtonTo,
}) {
  return (
    <section className="hero-section-features">
      <div className="hero-features-content">
        <h1 className="hero-features-title">{title}</h1>
        <ul className="hero-features-bullets">
          {bullets.map((bullet) => (
            <li key={bullet.id}>
              <CheckCircleIcon />
              {bullet.text}
            </li>
          ))}
        </ul>
        <div className="hero-features-actions">
          <div className="hero-features-actions-btn">
            <Button
              variant="secondary"
              size="xl"
              as="link"
              to={secondaryButtonTo}
            >
              {secondaryButtonText}
            </Button>
          </div>
          <div className="hero-features-actions-btn">
            <Button variant="primary" size="xl" as="link" to={primaryButtonTo}>
              {primaryButtonText}
            </Button>
          </div>
        </div>
      </div>
      <img
        src={src}
        className="hero-features-banner"
        alt={alt}
        width={width}
        height={height}
      />
    </section>
  );
}
