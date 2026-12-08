import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { CrustdataContext } from '../index';

const watch = z.looseObject({
	metadata: z.looseObject({
		watch_id: z.number().int().positive(),
		run_id: z.number().int().positive(),
		kind: z.enum(['entity', 'discovery']),
		dataset: z.string().min(1),
	}),
	results: z.union([z.looseObject({}), z.array(z.looseObject({}))]).nullish(),
});
type Notification = z.infer<typeof watch>;

function notification(body: unknown): Notification | undefined {
	try {
		return watch.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

export function matchCrustdataWebhook(request: RawWebhookRequest) {
	return Boolean(notification(request.body));
}

export function matchCrustdataTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const parsed = notification(request.body);
	return parsed
		? {
				linkType: 'crustdata_watch_id',
				externalId: String(parsed.metadata.watch_id),
			}
		: null;
}

function validSignature(
	header: string | undefined,
	raw: string | undefined,
	key: string | undefined,
) {
	if (!header || raw === undefined || !key) return false;
	const parts = /^t=(\d+),\s*v1=([a-f0-9]{64})$/.exec(header);
	if (!parts || Math.abs(Date.now() / 1000 - Number(parts[1])) > 300)
		return false;
	const signature = Buffer.from(parts[2] ?? '', 'hex');
	const expected = createHmac('sha256', key)
		.update(`${parts[1]}.`)
		.update(raw)
		.digest();
	return timingSafeEqual(expected, signature);
}

function receiver(
	kind: Notification['metadata']['kind'],
): CorsairWebhook<CrustdataContext, Notification, Notification> {
	return {
		match: (request) => notification(request.body)?.metadata.kind === kind,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const headers = Object.entries(request.headers).filter(
					([name]) => name.toLowerCase() === 'x-crustdata-signature',
				);
				const raw = headers.length === 1 ? headers[0]?.[1] : undefined;
				const signature =
					typeof raw === 'string'
						? raw
						: raw?.length === 1
							? raw[0]
							: undefined;
				if (!validSignature(signature, request.rawBody, ctx.key)) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Crustdata watch signature',
					};
				}
			}
			const parsed = notification(request.payload);
			if (!parsed || parsed.metadata.kind !== kind)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Crustdata watch event',
				};
			const getWatchId = ctx.keys?.get_crustdata_watch_id;
			const stored = getWatchId ? await tryGetStoredKey(getWatchId) : undefined;
			if (stored && stored !== String(parsed.metadata.watch_id))
				return {
					success: false,
					statusCode: 403,
					error: 'Unexpected Crustdata watch',
				};
			return { success: true, statusCode: 200, data: parsed };
		},
	};
}

export const crustdataWebhooksNested = {
	watches: {
		entityUpdated: receiver('entity'),
		discoveryUpdated: receiver('discovery'),
	},
};
export const crustdataWebhookSchemas = {
	'watches.entityUpdated': {
		description: 'Receives Crustdata entity-watch changes.',
		payload: watch,
		response: watch,
	},
	'watches.discoveryUpdated': {
		description: 'Receives new records from a Crustdata discovery watch.',
		payload: watch,
		response: watch,
	},
};
