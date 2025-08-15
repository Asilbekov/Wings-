export const runtime = "edge";

export async function GET(_: Request, { params }: { params: { sessionId: string } }) {
	const encoder = new TextEncoder();
	const stream = new ReadableStream({
		start(controller) {
			let progress = 0;
			const timer = setInterval(() => {
				progress = Math.min(100, progress + 10);
				controller.enqueue(encoder.encode(`data: ${JSON.stringify({ progress })}\n\n`));
				if (progress === 100) {
					clearInterval(timer);
					controller.close();
				}
			}, 500);
		}
	});
	return new Response(stream, {
		headers: {
			"Content-Type": "text/event-stream",
			"Cache-Control": "no-cache",
			Connection: "keep-alive",
		},
	});
}