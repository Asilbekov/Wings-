import { NextRequest } from "next/server";

export const runtime = "edge";
export const revalidate = 3600;

export async function GET(
	_request: NextRequest,
	{ params }: { params: { module: string } }
) {
	const { module } = params;
	const data = [
		{ id: 1, module, text: "Пример вопроса", type: "MULTIPLE_CHOICE", options: { a: "Да", b: "Нет" } },
	];
	return new Response(JSON.stringify(data), {
		status: 200,
		headers: {
			"content-type": "application/json",
			"cache-control": "public, s-maxage=3600, stale-while-revalidate=600",
		},
	});
}