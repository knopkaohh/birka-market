import { getIdentity } from "../../../../cursor/identity";
import { sql } from "@/lib/db";

export async function GET(request: Request) {
  const identity = await getIdentity(request);
  if (!identity.verified) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get("id");
  if (!id || !/^\d+$/.test(id)) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const rows = await sql<{ file_name: string; file_bytes: Uint8Array | null }>(
    "select file_name, file_bytes from leads where id = $1",
    [Number(id)],
  );
  const file = rows[0];
  if (!file?.file_bytes) {
    return Response.json({ ok: false }, { status: 404 });
  }

  const name = (file.file_name || "maket").replace(/[^\w.\-]+/g, "_");
  return new Response(Buffer.from(file.file_bytes), {
    headers: {
      "content-type": "application/octet-stream",
      "content-disposition": `attachment; filename="${name}"`,
      "cache-control": "private, no-store",
    },
  });
}
