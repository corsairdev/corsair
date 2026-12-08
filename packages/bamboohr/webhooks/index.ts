import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { BambooHRContext } from '../index';

const actions = z.enum(['Created', 'Updated', 'Deleted']);
const timestamp = z.iso
	.datetime({ offset: true })
	.or(z.string().regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?[+-]\d{4}$/));

const fieldEvent = z.looseObject({
	employees: z.array(
		z.looseObject({ action: actions, timestamp: timestamp.nullish() }),
	),
});
const eventMetadata = z.looseObject({
	timestamp: timestamp.nullish(),
	data: z.record(z.string(), z.unknown()).nullish(),
});

function header(headers: RawWebhookRequest['headers'], name: string) {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() === name && typeof value === 'string') return value;
	}
}

function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function signedHeaders(headers: RawWebhookRequest['headers']) {
	const signature = header(headers, 'x-bamboohr-signature');
	const timestamp = header(headers, 'x-bamboohr-timestamp');
	return signature && /^[0-9a-f]{64}$/i.test(signature) && timestamp
		? { signature, timestamp }
		: undefined;
}

export function verifyBambooHRSignature(
	request: WebhookRequest,
	secret: string,
) {
	const headers = signedHeaders(request.headers);
	if (!headers || !secret || request.rawBody === undefined) return false;
	// BambooHR documents retries with delays of up to 80 minutes each and jitter.
	const maxAgeSeconds = 3 * 60 * 60;
	const futureSkewSeconds = 5 * 60;
	if (!/^\d+$/.test(headers.timestamp)) return false;
	const ageSeconds = Math.floor(Date.now() / 1000) - Number(headers.timestamp);
	if (
		!Number.isFinite(ageSeconds) ||
		ageSeconds > maxAgeSeconds ||
		ageSeconds < -futureSkewSeconds
	)
		return false;
	const digest = createHmac('sha256', secret)
		.update(request.rawBody)
		.update(headers.timestamp)
		.digest();
	return timingSafeEqual(digest, Buffer.from(headers.signature, 'hex'));
}

function webhook<T extends z.ZodType>(
	schema: T,
): CorsairWebhook<BambooHRContext, unknown, z.output<T>> {
	return {
		// Routes on the body: Hub retries and replays drop signature headers.
		match: (request) => schema.safeParse(parseBody(request.body)).success,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyBambooHRSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid BambooHR signature',
				};
			}
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid BambooHR webhook',
				};
			return { success: true, data: parsed.data };
		},
	};
}

const created = eventMetadata.extend({ type: z.literal('employee.created') });
const updated = eventMetadata.extend({ type: z.literal('employee.updated') });
const deleted = eventMetadata.extend({ type: z.literal('employee.deleted') });

export const bamboohrWebhooksNested = {
	employees: {
		created: webhook(created),
		updated: webhook(updated),
		deleted: webhook(deleted),
		fieldsChanged: webhook(fieldEvent),
	},
};

export function matchBambooHRWebhook(request: RawWebhookRequest) {
	return (
		Boolean(signedHeaders(request.headers)) &&
		Object.values(bamboohrWebhooksNested.employees).some((event) =>
			event.match(request),
		)
	);
}

export const bamboohrWebhookSchemas = {
	'employees.created': {
		description: 'BambooHR created an employee record.',
		payload: created,
	},
	'employees.updated': {
		description: 'BambooHR updated an employee record.',
		payload: updated,
	},
	'employees.deleted': {
		description: 'BambooHR deleted an employee record.',
		payload: deleted,
	},
	'employees.fieldsChanged': {
		description: 'BambooHR delivered a batch of field-based employee changes.',
		payload: fieldEvent,
	},
};
