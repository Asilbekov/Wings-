import * as Sentry from "@sentry/nextjs";

Sentry.init({
	dsn: process.env.SENTRY_DSN || undefined,
	tracesSampleRate: 0.1,
	beforeSend(event) {
		// Scrub potential PII
		if (event.request) {
			delete (event.request as any).headers;
		}
		return event;
	}
});