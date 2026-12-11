import Link from "next/link";
import Image from "next/image";

function PhotoPair({ sources }: { sources: readonly [string, string] }) {
  return (
    <div className="home-sites-photos" aria-hidden="true">
      {sources.map((src) => (
        <div className="home-sites-photo" key={src}>
          <Image src={src} alt="" fill sizes="(max-width: 980px) 46vw, 18vw" />
        </div>
      ))}
    </div>
  );
}

export function WebsiteBand() {
  return (
    <section className="home-sites" aria-labelledby="home-sites-title">
      <PhotoPair sources={["/images/websites/site-02.jpg", "/images/websites/site-05.jpg"]} />
      <div className="home-sites-copy">
        <span className="section-number">ДОПОЛНИТЕЛЬНО</span>
        <h2 id="home-sites-title">
          Создание сайтов <em>и редизайн</em>
        </h2>
        <p>
          Если маркировка уже собрана, можем собрать сайт бренда: структура, стиль и понятный первый экран. Это
          дополнение к производству.
        </p>
        <Link className="home-sites-cta" href="/sozdanie-sajtov">
          Смотреть услугу
        </Link>
      </div>
      <PhotoPair sources={["/images/websites/site-01.jpg", "/images/websites/site-03.jpg"]} />
    </section>
  );
}
