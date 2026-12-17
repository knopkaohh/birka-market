import { sql } from "@/lib/db";

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  return forwarded.slice(0, 80) || "local";
}

export async function allowAttempt(bucket: string, limit: number, windowSeconds: number) {
  const resetAt = new Date(Date.now() + windowSeconds * 1000).toISOString();
  const rows = await sql<{ hits: number }>(
    `insert into request_limits (bucket, hits, reset_at)
     values ($1, 1, $2)
     on conflict (bucket) do update set
       hits = case when request_limits.reset_at < now() then 1 else request_limits.hits + 1 end,
       reset_at = case when request_limits.reset_at < now() then $2 else request_limits.reset_at end
     returning hits`,
    [bucket, resetAt],
  );
  return (rows[0]?.hits ?? 1) <= limit;
}
