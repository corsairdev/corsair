import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { maskResponse, tryGetStoredKey } from '../client';
import type { KoboToolboxContext } from '../index';

const assetHeader = 'x-kobo-asset';

const payload = z.object({
	submission: z.looseObject({
		_uuid: z.uuid(),
		_id: z.number().int().positive().optional(),
	}),
});

type SubmissionEvent = z.infer<typeof payload>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const fields = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = fields.length === 1 ? fields[0]?.[1] : undefined;
	return typeof value === 'string' && value.length > 0 && value.length <= 1024
		? value
		: undefined;
}

function parse(body: unknown) {
	if (typeof body === 'string') {
		try {
			return payload.safeParse(JSON.parse(body));
		} catch {
			return payload.safeParse(undefined);
		}
	}
	return payload.safeParse(body);
}

function verified(
	request: RawWebhookRequest['headers'],
	secret: string,
): boolean {
	const provided = Buffer.from(header(request, 'authorization') ?? '');
	const expected = Buffer.from(`Bearer ${secret}`);
	return (
		Boolean(secret) &&
		provided.length === expected.length &&
		timingSafeEqual(provided, expected)
	);
}

export function matchKoboToolboxWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(header(request.headers, assetHeader)) && parse(request.body).success
	);
}

export function matchKoboToolboxTenant(request: RawWebhookRequest) {
	const asset = header(request.headers, assetHeader);
	return asset ? { linkType: 'webhook_asset', externalId: asset } : null;
}

type KoboWebhook = CorsairWebhook<KoboToolboxContext, unknown, SubmissionEvent>;

export async function verifyKoboToolboxWebhook(
	ctx: KoboToolboxContext,
	request: Parameters<KoboWebhook['handler']>[1],
): Promise<boolean> {
	if (request.hubVerified) return true;
	const asset = await tryGetStoredKey(() => ctx.keys?.get_webhook_asset?.());
	return (
		Boolean(asset) &&
		verified(request.headers, ctx.key) &&
		header(request.headers, assetHeader) === asset
	);
}

const created: CorsairWebhook<KoboToolboxContext, unknown, SubmissionEvent> = {
	match: (request) => parse(request.body).success,
	handler: async (ctx, request) => {
		if (!(await verifyKoboToolboxWebhook(ctx, request))) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid KoboToolbox webhook credentials',
			};
		}
		const event = parse(request.rawBody ?? request.payload);
		if (!event.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid KoboToolbox submission event',
			};
		}
		const masked = payload.safeParse(maskResponse(event.data, ctx.key));
		if (!masked.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid KoboToolbox submission event',
			};
		}
		return { success: true, statusCode: 200, data: masked.data };
	},
};

export const kobotoolboxWebhooks = { submissions: { created } };
export const kobotoolboxWebhookSchemas = {
	'submissions.created': {
		payload,
		description:
			'A new KoboToolbox submission was delivered by a configured REST Service.',
	},
};
