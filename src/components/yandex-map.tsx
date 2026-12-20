import { company } from "@/lib/site";

type YandexMapProps = {
  height?: number;
  compact?: boolean;
};

export function YandexMap({ height = 600, compact = false }: YandexMapProps) {
  return (
    <section className={`map-section ${compact ? "is-compact" : ""}`} aria-label="Офис на карте">
      {!compact && (
        <div className="map-heading">
          <div>
            <span className="section-number light">07 / КАК НАС НАЙТИ</span>
            <h2>
              Офис и склад
              <br />
              <em>в Москве</em>
            </h2>
          </div>
          <div className="map-meta">
            <p>{company.address}</p>
            {company.schedule.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <a href={company.map.route} target="_blank" rel="noreferrer">
              Открыть в Яндекс Картах
            </a>
          </div>
        </div>
      )}
      <div className="map-frame" style={{ height }}>
        <a href={company.map.route} target="_blank" rel="noreferrer">
          <img
            src={company.map.still}
            alt={`${company.map.title}: ${company.map.description}`}
            width={650}
            height={450}
          />
        </a>
      </div>
      <div className="map-award">
        <iframe
          title="Хорошее место — Бирка Маркет в Яндекс Справочнике"
          src={company.map.sprav}
          width="150"
          height="50"
          loading="lazy"
        />
      </div>
      {compact && (
        <div className="map-route">
          <a href={company.map.route} target="_blank" rel="noreferrer">
            Проложить маршрут
          </a>
        </div>
      )}
    </section>
  );
}
