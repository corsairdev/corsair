import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { TheirstackContext } from '../index';

const base = z.looseObject({
	id: z.number().int(),
	version: z.string().optional(),
});
const schemas = {
	'job.new': base.extend({
		type: z.literal('job.new'),
		payload: z.looseObject({ id: z.number().int().nullish() }),
	}),
	'job.closed': base.extend({
		type: z.literal('job.closed'),
		payload: z.looseObject({
			id: z.number().int(),
			closed_at: z.string(),
		}),
	}),
	'company.new': base.extend({
		type: z.literal('company.new'),
		payload: z.looseObject({ domain: z.string().nullish() }),
	}),
};
const envelope = z.discriminatedUnion('type', [
	schemas['job.new'],
	schemas['job.closed'],
	schemas['company.new'],
]);
export type TheirstackWebhookPayload = z.infer<typeof envelope>;

function header(headers: RawWebhookRequest['headers']): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-theirstack-signature-256',
	)?.[1];
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function parse(body: unknown): TheirstackWebhookPayload | undefined {
	try {
		return envelope.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		).data;
	} catch {
		return undefined;
	}
}

export function matchTheirstackWebhook(request: RawWebhookRequest): boolean {
	return Boolean(header(request.headers) && parse(request.body));
}

export function matchTheirstackTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = request.query?.webhook_id;
	return typeof id === 'string' &&
		/^\d+$/.test(id) &&
		matchTheirstackWebhook(request)
		? { linkType: 'webhook_id', externalId: id }
		: null;
}

function webhook(
	type: TheirstackWebhookPayload['type'],
): CorsairWebhook<
	TheirstackContext,
	TheirstackWebhookPayload,
	TheirstackWebhookPayload
> {
	return {
		match: (request) => parse(request.body)?.type === type,
		handler: async (ctx, request) => {
			const body = request.rawBody;
			const signature = /^sha256=([0-9a-f]{64})$/i.exec(
				header(request.headers) ?? '',
			)?.[1];
			if (
				request.hubVerified !== true &&
				(!body ||
					!signature ||
					!ctx.key ||
					!timingSafeEqual(
						createHmac('sha256', ctx.key).update(body).digest(),
						Buffer.from(signature, 'hex'),
					))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid TheirStack signature',
				};
			}
			const parsed = parse(body ?? request.payload);
			if (!parsed || parsed.type !== type) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid TheirStack event',
				};
			}
			return { success: true, data: parsed };
		},
	};
}

export const theirstackWebhooksNested = {
	job: { created: webhook('job.new'), closed: webhook('job.closed') },
	company: { created: webhook('company.new') },
};

export const theirstackWebhookSchemas = {
	'job.created': {
		description: 'A job matches a saved search',
		payload: schemas['job.new'],
		response: schemas['job.new'],
	},
	'job.closed': {
		description: 'A matching job closed',
		payload: schemas['job.closed'],
		response: schemas['job.closed'],
	},
	'company.created': {
		description: 'A company matches a saved search',
		payload: schemas['company.new'],
		response: schemas['company.new'],
	},
};
