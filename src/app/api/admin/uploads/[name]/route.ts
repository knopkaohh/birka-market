import { NextResponse } from "next/server";
import { readAdminSession } from "@/lib/admin-auth";
import { readUpload } from "@/lib/leads-store";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ name: string }> }) {
  if (!(await readAdminSession())) return NextResponse.json({ ok: false }, { status: 401 });
  const { name } = await context.params;
  if (!/^[\w.\-]+$/.test(name)) return NextResponse.json({ ok: false }, { status: 400 });
  const file = await readUpload(name);
  if (!file) return NextResponse.json({ ok: false }, { status: 404 });
  return new NextResponse(new Uint8Array(file), {
    headers: {
      "content-type": "application/octet-stream",
      "content-disposition": `attachment; filename="${name}"`,
      "cache-control": "private, no-store",
    },
  });
}
