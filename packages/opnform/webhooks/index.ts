import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { OPNFORM_API_BASE } from '../client';
import { apiOrigin } from '../connection';
import type { OpnFormContext } from '../index';

function parse(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

const payload = z.object({
	form_id: z.number().int().positive(),
	submission_id: z.number().int().positive(),
});

function signature(headers: RawWebhookRequest['headers']): string | undefined {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-webhook-signature',
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	if (typeof value === 'string') return value;
	return value?.length === 1 ? value[0] : undefined;
}

export function matchOpnFormTenant(request: RawWebhookRequest) {
	const event = payload.safeParse(parse(request.body));
	return event.success
		? { linkType: 'webhook_form_id', externalId: String(event.data.form_id) }
		: null;
}

export function matchOpnFormWebhook(request: RawWebhookRequest) {
	return Boolean(signature(request.headers) && matchOpnFormTenant(request));
}

const submissionCreated: CorsairWebhook<
	OpnFormContext,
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
				error: 'Invalid OpnForm submission event',
			};

		if (request.hubVerified !== true) {
			if (
				!request.query?.tenantId &&
				(await apiOrigin(ctx)) !== OPNFORM_API_BASE
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Self-hosted OpnForm callbacks require tenantId.',
				};
			}
			const signed = signature(request.headers);
			const supplied = signed && /^sha256=([a-f0-9]{64})$/i.exec(signed)?.[1];
			const secret = ctx.key ? parse(ctx.key) : undefined;
			const candidate =
				secret && typeof secret === 'object'
					? (secret as Record<string, unknown>)[String(event.data.form_id)]
					: undefined;
			if (!supplied || typeof candidate !== 'string' || !request.rawBody) {
				return {
					success: false,
					statusCode: 401,
					error: 'Missing OpnForm signature or signing configuration',
				};
			}
			const expected = createHmac('sha256', candidate)
				.update(request.rawBody)
				.digest();
			if (!timingSafeEqual(expected, Buffer.from(supplied, 'hex'))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid OpnForm signature',
				};
			}
		}

		return { success: true, data: event.data };
	},
};

export const opnformWebhooks = { events: { submissionCreated } };
export const opnformWebhookSchemas = {
	'events.submissionCreated': {
		payload,
		description:
			'A new completed form submission, identified by form and submission ID.',
	},
};
