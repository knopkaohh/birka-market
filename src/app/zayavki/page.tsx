import type { Metadata } from "next";
import { headers } from "next/headers";
import { getIdentity } from "../../../cursor/identity";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Заявки",
  robots: { index: false, follow: false },
};

type LeadRow = {
  id: string | number;
  created_at: string | Date;
  product_name: string;
  quantity: number;
  name: string;
  phone: string;
  contact: string;
  comment: string;
  variant: string;
  size: string;
  colors: string;
  sample: boolean;
  page: string;
  file_name: string;
};

function when(value: string | Date) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Moscow",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export default async function LeadsPage() {
  const identity = await getIdentity(await headers());
  if (!identity.verified) {
    return (
      <div className="inner-page prose-page">
        <h1>Заявки</h1>
        <p>Список заявок открывается только владельцу, когда сайт опубликован как частный.</p>
      </div>
    );
  }

  const leads = await sql<LeadRow>(
    `select id, created_at, product_name, quantity, name, phone, contact, comment,
            variant, size, colors, sample, page, file_name
     from leads
     order by created_at desc
     limit 200`,
  );

  return (
    <div className="inner-page prose-page">
      <h1>Заявки</h1>
      {leads.length === 0 ? (
        <p>Пока пусто. Новые заявки с форм появятся здесь.</p>
      ) : (
        <ul>
          {leads.map((lead) => (
            <li key={String(lead.id)}>
              <strong>{when(lead.created_at)}</strong> — {lead.name}, {lead.phone}
              <br />
              {lead.product_name}
              {lead.quantity ? `, тираж ${lead.quantity}` : ""}
              {lead.variant ? `, ${lead.variant}` : ""}
              {lead.size ? `, ${lead.size}` : ""}
              {lead.colors ? `, цвета: ${lead.colors}` : ""}
              {lead.sample ? ", нужен образец" : ""}
              {lead.comment ? <><br />{lead.comment}</> : null}
              {lead.page ? <><br />{lead.page}</> : null}
              {lead.file_name ? (
                <>
                  <br />
                  <a href={`/api/lead-file?id=${lead.id}`}>{lead.file_name}</a>
                </>
              ) : null}
              <br />
              Связь: {lead.contact}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
