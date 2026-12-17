import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { LEAD_GOAL, MAX_FILE_BYTES, validateLeadInput } from "@/lib/lead";
import { getProduct } from "@/lib/site";

function clip(value: FormDataEntryValue | null, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

export async function POST(request: Request) {
  const form = await request.formData();
  const phone = clip(form.get("phone"), 40);
  const name = clip(form.get("name"), 120);
  const quantity = Number(form.get("quantity") ?? 0);
  const productSlug = clip(form.get("product"), 80) || "unknown";
  const product = getProduct(productSlug);
  const minQty = product?.minQty ?? 1;
  const quick = form.get("quick") === "1";

  const check = validateLeadInput({ phone, quantity, minQty, name, quick });
  if (!check.ok) {
    return NextResponse.json({ ok: false, message: check.message }, { status: 400 });
  }

  const file = form.get("file");
  let fileName = "";
  let fileBytes: Buffer | null = null;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ ok: false, message: "Файл больше 15 МБ." }, { status: 400 });
    }
    const safe = file.name.replace(/[^\w.\-]+/g, "_").replace(/^\.+/, "").slice(0, 120);
    fileName = safe || "maket";
    fileBytes = Buffer.from(await file.arrayBuffer());
  }

  const rows = await sql<{ id: string | number; created_at: string | Date }>(
    `insert into leads (
      product, product_name, quantity, name, phone, contact, comment,
      variant, size, colors, sample, page, file_name, file_bytes
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
    returning id, created_at`,
    [
      productSlug,
      product?.name ?? "Нужна помощь с выбором",
      quick ? 0 : quantity,
      name,
      phone,
      clip(form.get("contact"), 40) || "phone",
      clip(form.get("comment"), 4000),
      clip(form.get("variant"), 200),
      clip(form.get("size"), 200),
      clip(form.get("colors"), 200),
      Boolean(form.get("sample")),
      clip(form.get("page"), 300),
      fileName,
      fileBytes,
    ],
  );
  const saved = rows[0];
  const createdAt = saved?.created_at instanceof Date ? saved.created_at.toISOString() : String(saved?.created_at ?? "");

  return NextResponse.json({ ok: true, id: createdAt, goal: LEAD_GOAL });
}
