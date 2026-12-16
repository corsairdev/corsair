import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { FactorialContext } from '../index';
import { asRecord, maskOutput } from '../privacy';
import { FACTORIAL_EVENT_TYPES } from './event-types';

const eventType = z.enum(FACTORIAL_EVENT_TYPES);
const payload = z.looseObject({});
const keySchema = z.tuple([z.string().min(1), z.string().min(1)]);

function readObject(body: unknown) {
	if (typeof body !== 'string') return asRecord(body);
	try {
		return asRecord(JSON.parse(body));
	} catch {
		return {};
	}
}

function companyId(body: Record<string, unknown>): string | undefined {
	const id = body.company_id;
	if (typeof id === 'number' && Number.isSafeInteger(id) && id > 0)
		return String(id);
	return typeof id === 'string' && /^\d+$/.test(id) ? id : undefined;
}

function challengeHeader(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-factorial-wh-challenge',
	)?.[1];
	return typeof value === 'string' && value ? value : undefined;
}

function acceptedChallenge(
	key: string,
	request: {
		headers: RawWebhookRequest['headers'];
		query?: RawWebhookRequest['query'];
	},
	bodyCompanyId: string | undefined,
) {
	if (!key) return false;
	const stored = keySchema.safeParse(JSON.parse(key));
	const challenge = challengeHeader(request.headers);
	if (!stored.success || !challenge) return false;
	if (
		bodyCompanyId
			? bodyCompanyId !== stored.data[0]
			: typeof request.query?.tenantId !== 'string'
	)
		return false;
	const received = Buffer.from(challenge, 'utf8');
	const expected = Buffer.from(stored.data[1], 'utf8');
	return (
		received.length === expected.length && timingSafeEqual(received, expected)
	);
}

export function factorialWebhookAuthorized(
	key: string,
	request: Pick<
		Parameters<CorsairWebhook<FactorialContext, unknown>['handler']>[1],
		'headers' | 'query' | 'payload' | 'hubVerified'
	>,
) {
	return (
		request.hubVerified === true ||
		acceptedChallenge(key, request, companyId(readObject(request.payload)))
	);
}

function matches(request: RawWebhookRequest) {
	return eventType.safeParse(request.query?.event).success;
}

const received: CorsairWebhook<FactorialContext, unknown> = {
	match: matches,
	handler: async (ctx, request) => {
		const body = readObject(request.payload);
		if (!factorialWebhookAuthorized(ctx.key, request)) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Factorial webhook challenge',
			};
		}
		const event = eventType.safeParse(request.query?.event);
		const record = payload.safeParse(maskOutput(body, true));
		if (!event.success || !record.success || Object.keys(body).length === 0) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Factorial webhook payload',
			};
		}
		return {
			success: true,
			data: { subscriptionType: event.data, record: record.data },
		};
	},
};

export const factorialWebhooks = { notifications: { received } };
export const factorialWebhookSchemas = {
	'notifications.received': {
		description:
			'A Factorial resource notification. Set event in the callback query to its subscription type. Delivery verifies the challenge before dispatch.',
		payload,
	},
};
export const matchFactorial = (request: RawWebhookRequest) =>
	Boolean(challengeHeader(request.headers)) && matches(request);

export function matchFactorialCompany(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const externalId = companyId(readObject(request.body));
	return externalId ? { linkType: 'company_id', externalId } : null;
}
