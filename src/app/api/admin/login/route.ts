import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { adminCookie, createSessionToken, credentialsMatch } from "@/lib/admin-auth";
import { allowAttempt, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!(await allowAttempt(`login:${ip}`, 8, 15 * 60))) {
    return NextResponse.json({ ok: false, message: "Слишком много попыток. Подождите 15 минут." }, { status: 429 });
  }
  const body = (await request.json().catch(() => null)) as { login?: string; password?: string } | null;
  const login = String(body?.login ?? "").trim();
  const password = String(body?.password ?? "");
  if (!credentialsMatch(login, password)) {
    return NextResponse.json({ ok: false, message: "Неверный логин или пароль." }, { status: 401 });
  }
  const token = await createSessionToken();
  const cookie = adminCookie();
  const jar = await cookies();
  jar.set(cookie.name, token, cookie.options);
  return NextResponse.json({ ok: true });
}
