import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { SurfeContext } from '../index';

const events = {
	personCompleted: [
		'person.enrichment.completed',
		'An individual person finished enrichment.',
	],
	peopleBatchCompleted: [
		'person.batch-enrichment.completed',
		'A people enrichment job finished.',
	],
	companyCompleted: [
		'company.enrichment.completed',
		'An individual company finished enrichment.',
	],
} as const;

const envelope = z.object({
	eventType: z.string(),
	data: z.object({ enrichmentID: z.string().min(1) }),
});
type Event = z.infer<typeof envelope>;

function parseJson(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchSurfeWebhook(request: RawWebhookRequest): boolean {
	const data = envelope.safeParse(parseJson(request.body));
	return (
		data.success &&
		Object.values(events).some(([type]) => type === data.data.eventType)
	);
}

function hasValidSignature(
	raw: string,
	signature: string,
	secret: string,
): boolean {
	// Surfe signs the ASCII millisecond timestamp, a period, and the exact request body.
	const pieces = signature.split(',').map((part) => part.trim());
	if (
		pieces.filter((part) => part.startsWith('t=')).length !== 1 ||
		pieces.filter((part) => part.startsWith('v0=')).length !== 1
	)
		return false;
	const timestamp = pieces.find((part) => /^t=\d{1,16}$/.test(part))?.slice(2);
	const hash = pieces.find((part) => /^v0=[0-9a-f]{64}$/i.test(part))?.slice(3);
	if (!timestamp || !hash || Math.abs(Date.now() - Number(timestamp)) > 300_000)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.${raw}`)
		.digest();
	return timingSafeEqual(expected, Buffer.from(hash, 'hex'));
}

function eventFor(name: keyof typeof events) {
	const [eventType, description] = events[name];
	const payload = envelope.extend({ eventType: z.literal(eventType) });
	const webhook: CorsairWebhook<SurfeContext, unknown, Event> = {
		match: (request) => payload.safeParse(parseJson(request.body)).success,
		handler: async (ctx, request) => {
			if (!request.hubVerified) {
				const signature = Object.entries(request.headers).find(
					([name]) => name.toLowerCase() === 'x-surfe-signature',
				)?.[1];
				if (
					!ctx.key?.trim() ||
					typeof signature !== 'string' ||
					typeof request.rawBody !== 'string' ||
					!hasValidSignature(request.rawBody, signature, ctx.key)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Surfe signature',
					};
				}
			}
			const parsed = payload.safeParse(
				parseJson(request.hubVerified ? request.payload : request.rawBody),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Surfe enrichment event',
				};
			}
			// Hook consumers get the job identifier. Full records stay on authenticated reads.
			return { success: true, statusCode: 200, data: parsed.data };
		},
	};
	return { payload, description, webhook };
}

const compiled = (Object.keys(events) as Array<keyof typeof events>).map(
	(name) => [name, eventFor(name)] as const,
);

export const surfeWebhooks = {
	events: Object.fromEntries(
		compiled.map(([name, { webhook }]) => [name, webhook]),
	) as {
		[Name in keyof typeof events]: ReturnType<typeof eventFor>['webhook'];
	},
};

export const surfeWebhookSchemas = Object.fromEntries(
	compiled.map(([name, { payload, description }]) => [
		`events.${name}`,
		{ payload, description },
	]),
);
