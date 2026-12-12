import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { FeatheryContext } from '../index';

export const FEATHERY_SECRET_HEADER = 'x-corsair-feathery-secret';
const payload = z.object({
	feathery_form_id: z.string().min(1),
	feathery_user_id: z.string().min(1),
	feathery_step_id: z.string().optional(),
});

function parse(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function credential(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === FEATHERY_SECRET_HEADER,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

export function matchFeatheryTenant(request: RawWebhookRequest) {
	const event = payload.safeParse(parse(request.body));
	return event.success
		? { linkType: 'webhook_form_id', externalId: event.data.feathery_form_id }
		: null;
}

export function matchFeatheryWebhook(request: RawWebhookRequest) {
	return Boolean(credential(request.headers) && matchFeatheryTenant(request));
}

const submissionReceived: CorsairWebhook<
	FeatheryContext,
	unknown,
	z.output<typeof payload>
> = {
	match: (request) => payload.safeParse(parse(request.body)).success,
	handler: async (ctx, request) => {
		const event = payload.safeParse(parse(request.rawBody ?? request.payload));
		if (!event.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Feathery payload',
			};
		if (request.hubVerified !== true) {
			const actual = credential(request.headers);
			const saved = parse(ctx.key);
			const expected =
				saved &&
				typeof saved === 'object' &&
				Object.hasOwn(saved, event.data.feathery_form_id)
					? (saved as Record<string, unknown>)[event.data.feathery_form_id]
					: undefined;
			if (
				!actual ||
				typeof expected !== 'string' ||
				Buffer.byteLength(actual) !== Buffer.byteLength(expected) ||
				!timingSafeEqual(Buffer.from(actual), Buffer.from(expected))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Feathery webhook credential',
				};
			}
		}
		return { success: true, data: event.data };
	},
};

export const featheryWebhooks = { events: { submissionReceived } };
export const featheryWebhookSchemas = {
	'events.submissionReceived': {
		payload,
		description:
			'Provides the form and user IDs, and the step ID when available, for a Feathery data or completion event.',
	},
};
