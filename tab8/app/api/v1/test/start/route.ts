import { NextRequest } from "next/server";

export const runtime = "nodejs";

export async function POST(_req: NextRequest) {
	const sessionId = crypto.randomUUID();
	const expiresAt = new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString();
	return new Response(JSON.stringify({ sessionId, expiresAt }), {
		status: 201,
		headers: { "content-type": "application/json" },
	});
}