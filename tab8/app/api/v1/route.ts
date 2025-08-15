export const runtime = "edge";

export async function GET() {
	return Response.json({ name: "TAB-8 API", version: "2.2.0" });
}