import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { EmploymentheroContext } from '../index';
import { asRecord, maskOutput } from '../privacy';

const envelope = z.looseObject({
	event: z.string().regex(/^[a-z][a-z0-9_]+$/),
	data: z.looseObject({}),
});
const credentials = z.tuple([z.string().nullable(), z.string().min(1)]);
const base64 = /^[A-Za-z0-9+/]+={0,2}$/;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' && value ? value : undefined;
}

function bodyRecord(body: unknown) {
	if (typeof body !== 'string') return asRecord(body);
	try {
		return asRecord(JSON.parse(body));
	} catch {
		return {};
	}
}

function validSignature(
	raw: string,
	timestamp: string,
	signature: string,
	secret: string,
) {
	if (!base64.test(signature) || !base64.test(secret)) return false;
	const key = Buffer.from(secret, 'base64');
	const received = Buffer.from(signature, 'base64');
	const expected = createHmac('sha256', key)
		.update(`${timestamp}.${raw}`)
		.digest();
	return (
		key.length > 0 &&
		received.length === expected.length &&
		timingSafeEqual(expected, received)
	);
}

const received: CorsairWebhook<EmploymentheroContext, unknown> = {
	match: (request) => typeof bodyRecord(request.body).event === 'string',
	handler: async (ctx, request) => {
		const body = bodyRecord(request.payload);
		if (!request.hubVerified) {
			const stored = ctx.key
				? credentials.safeParse(JSON.parse(ctx.key))
				: undefined;
			const [organisation, secret] = stored?.data ?? [];
			const tenant = request.query?.tenantId;
			const data = asRecord(body.data);
			const eventOrg = data.organisation_id ?? data.organisation_uuid;
			const signature = header(request.headers, 'x-employmenthero-signature');
			const timestamp = header(request.headers, 'x-employmenthero-timestamp');
			if (
				typeof tenant !== 'string' ||
				tenant !== ctx.tenantId ||
				(organisation && eventOrg && organisation !== eventOrg) ||
				!signature ||
				!timestamp ||
				!secret ||
				!request.rawBody ||
				!validSignature(request.rawBody, timestamp, signature, secret)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Employment Hero webhook signature or tenant',
				};
		}
		const parsed = envelope.safeParse(maskOutput(body, true));
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Employment Hero webhook payload',
			};
		return { success: true, data: parsed.data };
	},
};

export const employmentheroWebhooks = { events: { received } };
export const employmentheroWebhookSchemas = {
	'events.received': {
		description:
			'A signed Employment Hero event from the configured organisation, including employee, leave, onboarding, goal or timesheet changes.',
		payload: envelope,
	},
};
export const matchEmploymenthero = (request: RawWebhookRequest) =>
	header(request.headers, 'x-employmenthero-signature') !== undefined;
