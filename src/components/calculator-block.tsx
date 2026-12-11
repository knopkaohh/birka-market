"use client";

import { Fragment, useEffect, useState } from "react";
import { Check } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { CalcResponder } from "@/components/calc-responder";
import { quoteComment, quoteQuantity, type QuotePrefill } from "@/lib/landings/types";

type FormSeed = {
  product?: string;
  comment?: string;
  quantity?: string;
  variant?: string;
};

function leadNote(lead: string) {
  if (lead.startsWith("Можно не знать точных параметров.")) {
    return {
      title: "Можно не знать точных параметров.",
      rest: "Оставьте телефон — менеджер уточнит задачу и подготовит расчёт.",
    };
  }
  const cut = lead.indexOf(". ");
  if (cut === -1) return { title: lead, rest: "" };
  return { title: lead.slice(0, cut + 1), rest: lead.slice(cut + 2) };
}

function withQuery(base: FormSeed): FormSeed {
  const params = new URLSearchParams(window.location.search);
  if (![...params.keys()].length) return base;
  const quote: QuotePrefill = {
    qty: params.get("qty") ?? undefined,
    size: params.get("size") ?? undefined,
    spec: params.get("spec") ?? undefined,
    time: params.get("time") ?? undefined,
    price: params.get("price") ?? undefined,
  };
  const extra = [params.get("comment"), quoteComment(quote)].filter(Boolean).join(". ");
  return {
    product: params.get("product") || base.product,
    comment: [base.comment, extra].filter(Boolean).join(". "),
    quantity: quote.qty ? quoteQuantity(quote.qty) : base.quantity,
    variant: params.get("variant") || base.variant,
  };
}

export function CalculatorBlock({
  defaultProduct,
  defaultComment,
  title = "Расскажите\nо вашей задаче",
  titleAccent,
  lead = "Можно не знать точных параметров. Оставьте телефон — менеджер свяжется в течение 10 минут, уточнит задачу и подготовит расчёт.",
  heading = "h2",
  surface = "material",
  bullets = ["Быстрый расчёт", "Своё производство", "Бесплатный макет от 5 000 шт."],
  band = true,
  defaultQuantity,
  variants,
  defaultVariant,
}: {
  defaultProduct?: string;
  defaultComment?: string;
  defaultQuantity?: string;
  title?: string;
  titleAccent?: string;
  lead?: string;
  heading?: "h1" | "h2";
  surface?: "dark" | "material";
  bullets?: string[];
  band?: boolean;
  variants?: { id: string; name: string }[];
  defaultVariant?: string;
}) {
  const lines = title.split("\n");
  const Heading = heading;
  const note = leadNote(lead);
  const likeMaterial = surface === "material";
  const [filled, setFilled] = useState<FormSeed>({
    product: defaultProduct,
    comment: defaultComment,
    quantity: defaultQuantity,
    variant: defaultVariant,
  });
  useEffect(() => {
    setFilled(withQuery({ product: defaultProduct, comment: defaultComment, quantity: defaultQuantity, variant: defaultVariant }));
  }, [defaultProduct, defaultComment, defaultQuantity, defaultVariant]);
  return (
    <section className={`${likeMaterial ? "jq-calc" : "calculator-section"}${band ? " is-band" : ""}`} id="calc">
      <div className={likeMaterial ? "jq-calc-intro" : "calculator-intro"}>
        {band ? (
          <div className="jq-calc-head">
            <span className={likeMaterial ? "section-number" : "section-number light"}>РАСЧЁТ ЗАКАЗА</span>
            <Heading>
              {lines.map((line, index) => (
                <Fragment key={line}>
                  <span className={index === 0 ? "jq-calc-word" : undefined}>
                    {line}
                    {index === 0 ? (
                      <img className="jq-calc-mark" src="/images/brand/tag-logo.png" alt="" width={64} height={59} />
                    ) : null}
                  </span>
                  {(index < lines.length - 1 || titleAccent) && <br />}
                </Fragment>
              ))}
              {titleAccent ? <em>{titleAccent}</em> : null}
            </Heading>
          </div>
        ) : (
          <>
            <span className={likeMaterial ? "section-number" : "section-number light"}>РАСЧЁТ ЗАКАЗА</span>
            <Heading>
              {lines.map((line, index) => (
                <span key={line}>
                  {line}
                  {(index < lines.length - 1 || titleAccent) && <> <br /></>}
                </span>
              ))}
              {titleAccent ? <em>{titleAccent}</em> : null}
            </Heading>
          </>
        )}
        {band ? (
          <div className="jq-calc-copy">
            <p>
              <strong>{note.title}</strong>
              {note.rest ? <span>{note.rest}</span> : null}
            </p>
            <CalcResponder light={likeMaterial} />
          </div>
        ) : (
          <>
            <p>{lead}</p>
            <CalcResponder light={likeMaterial} />
          </>
        )}
        {likeMaterial && bullets?.length ? (
          <ul>
            {bullets.map((item) => (
              <li key={item}>
                <Check size={16} /> {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <LeadForm
        key={`${filled.product ?? "unknown"}-${filled.comment ?? ""}-${filled.variant ?? ""}-${filled.quantity ?? ""}`}
        defaultProduct={filled.product}
        defaultComment={filled.comment}
        defaultQuantity={filled.quantity}
        variants={variants}
        defaultVariant={filled.variant}
      />
    </section>
  );
}
