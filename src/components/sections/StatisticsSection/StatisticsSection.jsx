import SectionHeader from "../../ui/SectionHeader/SectionHeader";
import "./statisticsSection.css";

export default function StatisticsSection({
  supportingText,
  title,
  subtitle,
  src,
  alt,
  width,
  height,
  statsTitle,
  statistics = [],
}) {
  return (
    <section className="statistics-section">
      <SectionHeader
        supportingText={supportingText}
        title={title}
        subtitle={subtitle}
      />

      <div className="statistics-section-content">
        <div className="statistics-section-image-wrapper">
          <img src={src} alt={alt} width={width} height={height} />
        </div>
        <div className="statistics-section-stats-wrapper">
          <p className="statistics-section-stats-title">{statsTitle}</p>
          {statistics.length === 0 ? (
            <p>No statistics available</p>
          ) : (
            <ul className="statistics-section-stats">
              {statistics.map((statistic) => (
                <li
                  key={statistic.id}
                  className="statistics-section-stats-card"
                >
                  <p className="statistics-section-stats-card-number">
                    {statistic.value}
                  </p>
                  <p>{statistic.metric}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
