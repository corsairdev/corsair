import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { DetrackContext } from '../index';

const accountHeader = 'x-corsair-detrack-account';
const tokenHeader = 'x-corsair-detrack-token';
const accountId = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const payload = z.object({
	id: z.string().min(1),
	type: z.enum(['Delivery', 'Collection']),
	do_number: z.string().optional(),
	date: z.string().optional(),
	status: z.string().optional(),
	primary_job_status: z.string().optional(),
});

function header(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (matches.length !== 1) return undefined;
	const value = matches[0]?.[1];
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

// The receiving host can give us raw JSON or an already decoded request body.
function parse(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchDetrackTenant(request: RawWebhookRequest) {
	const account = accountId.safeParse(header(request.headers, accountHeader));
	return account.success
		? { linkType: 'webhook_account_id', externalId: account.data }
		: null;
}

export function matchDetrackWebhook(request: RawWebhookRequest) {
	return Boolean(
		matchDetrackTenant(request) && header(request.headers, tokenHeader),
	);
}

function matchesSecret(given: string | undefined, secret: string) {
	if (!given || !secret || given.length > 2048 || secret.length > 2048)
		return false;
	const sent = Buffer.from(given);
	const expected = Buffer.from(secret);
	return sent.length === expected.length && timingSafeEqual(sent, expected);
}

// The generic input is unknown because the provider payload still needs validation.
const updated: CorsairWebhook<
	DetrackContext,
	unknown,
	z.infer<typeof payload>
> = {
	match: ({ headers }) =>
		accountId.safeParse(header(headers, accountHeader)).success,
	handler: async (ctx, request) => {
		const account = header(request.headers, accountHeader);
		const local =
			(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
		const storedAccount = await storedKey(() =>
			ctx.keys?.get_webhook_account_id(),
		);
		if (!account || account !== (storedAccount ?? local?.webhookAccountId))
			return {
				success: false,
				statusCode: 401,
				error: 'Detrack account is not linked',
			};
		if (
			request.hubVerified !== true &&
			!matchesSecret(header(request.headers, tokenHeader), ctx.key)
		)
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Detrack webhook credential',
			};
		const event = payload.safeParse(parse(request.rawBody ?? request.payload));
		if (!event.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Detrack job event',
			};
		return { success: true, data: event.data };
	},
};

export const detrackWebhooks = { jobs: { updated } };
export const detrackWebhookSchemas = {
	'jobs.updated': {
		payload,
		description:
			'Receive a Detrack job status or driver assignment update using authenticated custom headers.',
	},
};
