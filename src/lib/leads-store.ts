import type { LeadKind, LeadRecord, LeadStatus, TelegramState } from "@/lib/lead";
import { sql } from "@/lib/db";

type LeadRow = {
  id: string;
  created_at: string | Date;
  kind: LeadKind | null;
  status: LeadStatus | null;
  telegram: TelegramState | null;
  product: string;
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

let queue: Promise<unknown> = Promise.resolve();

function locked<T>(task: () => Promise<T>) {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function when(value: string | Date) {
  return value instanceof Date ? value.toISOString() : value;
}

function toLead(row: LeadRow): LeadRecord {
  return {
    id: row.id,
    createdAt: when(row.created_at),
    kind: row.kind ?? undefined,
    status: row.status ?? "new",
    telegram: row.telegram ?? undefined,
    product: row.product,
    productName: row.product_name,
    quantity: row.quantity,
    name: row.name,
    phone: row.phone,
    contact: row.contact,
    comment: row.comment,
    variant: row.variant,
    size: row.size,
    colors: row.colors,
    sample: row.sample,
    page: row.page,
    fileName: row.file_name,
  };
}

export function leadId(lead: LeadRecord) {
  return lead.id || lead.createdAt;
}

export function inferKind(lead: LeadRecord): LeadKind {
  if (lead.kind) return lead.kind;
  if (lead.product === "job") return "job";
  if (lead.product === "sozdanie-sajtov") return "website";
  if (lead.productName.startsWith("Консультация")) return "call";
  if (!lead.quantity) return "quick";
  return "order";
}

const leadColumns = `id, created_at, kind, status, telegram, product, product_name, quantity, name, phone,
  contact, comment, variant, size, colors, sample, page, file_name`;

export async function appendLead(lead: LeadRecord & { fileBytes?: Buffer | null }) {
  return locked(async () => {
    await sql(
      `insert into leads (
        id, created_at, kind, status, telegram, product, product_name, quantity, name, phone,
        contact, comment, variant, size, colors, sample, page, file_name, file_bytes
      ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)`,
      [
        leadId(lead),
        lead.createdAt,
        lead.kind ?? null,
        lead.status ?? "new",
        lead.telegram ?? null,
        lead.product,
        lead.productName,
        lead.quantity,
        lead.name,
        lead.phone,
        lead.contact,
        lead.comment,
        lead.variant,
        lead.size,
        lead.colors,
        lead.sample,
        lead.page,
        lead.fileName,
        lead.fileBytes ?? null,
      ],
    );
    return lead;
  });
}

export async function listLeads() {
  const rows = await sql<LeadRow>(
    `select ${leadColumns} from leads order by created_at desc`,
  );
  return rows.map((row) => {
    const lead = toLead(row);
    return { ...lead, id: leadId(lead), kind: inferKind(lead), status: lead.status ?? "new" };
  });
}

export async function updateLead(
  id: string,
  patch: Partial<Pick<LeadRecord, "status" | "telegram">>,
) {
  return locked(async () => {
    const rows = await sql<LeadRow>(
      `update leads set
        status = coalesce($2, status),
        telegram = coalesce($3, telegram)
      where id = $1
      returning ${leadColumns}`,
      [id, patch.status ?? null, patch.telegram ?? null],
    );
    const row = rows[0];
    return row ? toLead(row) : null;
  });
}

export async function readUpload(name: string) {
  const rows = await sql<{ file_bytes: Uint8Array | null }>(
    "select file_bytes from leads where file_name = $1 and file_bytes is not null order by created_at desc limit 1",
    [name],
  );
  const bytes = rows[0]?.file_bytes;
  return bytes ? Buffer.from(bytes) : null;
}

export function isLeadStatus(value: string): value is LeadStatus {
  return value === "new" || value === "seen";
}

export function isTelegramState(value: string): value is TelegramState {
  return value === "sent" || value === "skipped" || value === "failed";
}
