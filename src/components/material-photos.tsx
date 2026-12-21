"use client";

import { useEffect, useState } from "react";
import FlexCarousel from "@/components/fx/FlexCarousel";

export type MaterialPhoto = {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
};

function usePhoneLayout() {
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const sync = () => setPhone(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return phone;
}

/** Ряд фото работ: на широком экране лента, на телефоне крупные кадры с прокруткой. */
export function MaterialPhotos({ items }: { items: MaterialPhoto[] }) {
  const phone = usePhoneLayout();
  if (!items.length) return null;

  return (
    <>
      {phone ? null : (
        <div className="material-photos">
          <FlexCarousel
            items={items}
            preset="liquid"
            intro="rise"
            cardHeight={0.58}
            gap={28}
            squeeze={0.16}
            focusOnClick
            captions
            fit="natural"
            radius={0}
            lensWidth={0.86}
            lensHeight={1.04}
            tilt={48}
            roundness={1}
            bend={0.16}
            reach={0.2}
            curl="twist"
            dispersion={0.04}
            liquid={0}
            followCursor={false}
            autoplay
            interval={7}
            captureWheel
          />
        </div>
      )}
      <div className="material-photos-phone">
        {items.map((item) => (
          <figure key={item.src}>
            <img src={item.src} alt={item.alt} />
          </figure>
        ))}
      </div>
    </>
  );
}
