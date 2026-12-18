const brands = [
  "СААтекс",
  "by button",
  "Комус",
  "Blatosphera",
  "SPb Company",
  "Viv",
  "WATASHIWA",
  "Алиса",
  "Волар",
  "Pare",
  "CODERED",
  "RE",
  "LAQY",
  "МОСПОШИВ",
  "BF",
  "LeTimi",
  "Iron Mark",
  "MLADA",
  "VOVIA",
  "Аэрофлот",
  "Мегафон",
  "Lamoda",
  "Citydrive",
  "Газпром",
  "АФК Система",
  "àклé",
  "YO.PRIVET",
  "Стильтекс",
  "Ray Sport",
  "Top Collection",
  "Clochard",
  "CASUS",
  "Катерина",
  "Bazanetti",
  "Involt",
  "Melikona",
  "Понталогия",
  "Charm Fashion",
  "Образ мысли",
  "POLINET",
  "LEVIBAND",
  "КУДО",
  "ZNY",
  "JDV",
  "Мэри Джут",
  "ReSo",
  "School Kids",
];

function BrandGroup({ hidden }: { hidden?: boolean }) {
  return (
    <div className="brand-run-group" aria-hidden={hidden || undefined}>
      {brands.map((name) => (
        <span className="brand-run-item" key={name}>
          {name}
          <i aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export function BrandRun() {
  return (
    <section className="brand-run" aria-labelledby="brand-run-title">
      <div className="jq-heading">
        <span className="section-number">БРЕНДЫ</span>
        <h2 id="brand-run-title">
          Крупные марки, <em>с которыми работаем</em>
        </h2>
      </div>
      <div className="brand-run-viewport">
        <div className="brand-run-track">
          <BrandGroup />
          <BrandGroup hidden />
        </div>
      </div>
    </section>
  );
}
