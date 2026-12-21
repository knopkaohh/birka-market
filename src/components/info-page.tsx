import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CalculatorBlock } from "@/components/calculator-block";
import { YandexReviews } from "@/components/yandex-reviews";

export function InfoPage({
  crumb,
  parent,
  eyebrow,
  title,
  titleEm,
  lead,
  children,
}: {
  crumb: string;
  parent?: { href: string; label: string };
  eyebrow: string;
  title: string;
  titleEm: string;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <>
      <div className="inner-page">
        <div className="inner-hero">
          <Breadcrumbs items={parent ? [parent, { label: crumb }] : [{ label: crumb }]} />
          <span className="section-number">{eyebrow}</span>
          <h1>
            {title} <br />
            <em>{titleEm}</em>
          </h1>
          <p>{lead}</p>
        </div>
        {children}
        <YandexReviews />
      </div>
      <CalculatorBlock />
    </>
  );
}
