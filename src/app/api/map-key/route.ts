export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    key: process.env.YANDEX_MAPS_API_KEY?.trim() ?? "",
  });
}
