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
      <p className="brand-run-kicker" id="brand-run-title">
        Бренды, с которыми работаем
      </p>
      <div className="brand-run-viewport">
        <div className="brand-run-track">
          <BrandGroup />
          <BrandGroup hidden />
        </div>
      </div>
    </section>
  );
}
