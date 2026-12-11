import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { stored } from '../auth';
import type { NinjaOneContext } from '../index';

const accountHeader = 'x-corsair-ninjaone-account';
// The Activity webhook's other fields can include contact or credential data.
// https://app.ninjarmm.com/apidocs-beta/core-resources/articles/webhooks/overview
const payload = z.object({
	id: z.number().int().optional(),
	activityTime: z.number().optional(),
	deviceId: z.number().int().optional(),
	severity: z.string().optional(),
	priority: z.string().optional(),
	activityType: z.string().min(1),
	statusCode: z.string().optional(),
	activityResult: z.string().optional(),
});

export type NinjaOneActivity = z.infer<typeof payload>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchNinjaOneWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(header(request.headers, accountHeader)) &&
		payload.safeParse(decode(request.body)).success
	);
}

export function matchNinjaOneTenant(request: RawWebhookRequest) {
	const account = header(request.headers, accountHeader);
	return account ? { linkType: 'webhook_account', externalId: account } : null;
}

function authenticate(
	headers: RawWebhookRequest['headers'],
	key: string,
): boolean {
	if (!key) return false;
	const actual = Buffer.from(header(headers, 'authorization') ?? '');
	const expected = Buffer.from(`Bearer ${key}`);
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}

const received: CorsairWebhook<NinjaOneContext, unknown, NinjaOneActivity> = {
	match: matchNinjaOneWebhook,
	handler: async (ctx, request) => {
		if (!authenticate(request.headers, ctx.key))
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid NinjaOne webhook credential',
			};
		const account = await stored(ctx.keys.get_webhook_account);
		if (!account || account !== header(request.headers, accountHeader))
			return {
				success: false,
				statusCode: 401,
				error: 'NinjaOne webhook is not linked to this account',
			};
		const parsed = payload.safeParse(
			decode(request.rawBody ?? request.payload),
		);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid NinjaOne activity event',
			};
		return { success: true, statusCode: 200, data: parsed.data };
	},
};

export const ninjaoneWebhooks = { activities: { received } };
export const ninjaoneWebhookSchemas = {
	'activities.received': {
		payload,
		description: 'NinjaOne recorded a managed device or system activity.',
	},
};
