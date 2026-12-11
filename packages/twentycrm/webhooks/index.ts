import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { TwentyCrmContext } from '../index';
import { maskTwentyCrmOutput } from '../privacy';

const payloadSchema = z.looseObject({
	eventName: z.string(),
	workspaceId: z.uuid(),
	webhookId: z.uuid(),
	eventId: z.uuid().optional(),
	eventDate: z.iso.datetime({ offset: true }),
	objectMetadata: z.looseObject({ id: z.uuid(), nameSingular: z.string() }),
	record: z.looseObject({ id: z.uuid() }),
	updatedFields: z.array(z.string()).optional(),
});
type EventPayload = z.infer<typeof payloadSchema>;

function header(
	headers: RawWebhookRequest['headers'],
	wanted: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([name]) => name.toLowerCase() === wanted,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function matchTwentyCrm(request: RawWebhookRequest): boolean {
	return Boolean(header(request.headers, 'x-twenty-webhook-signature'));
}

export function matchTwentyCrmTenant(request: RawWebhookRequest) {
	const id = z.uuid().safeParse(readBodyRecord(request)?.workspaceId);
	return id.success ? { linkType: 'workspace_id', externalId: id.data } : null;
}

// The sender signs timestamp + colon + the actual JSON, see call-webhook.job.ts.
function verified(request: WebhookRequest, secret: string) {
	const signature = header(request.headers, 'x-twenty-webhook-signature');
	const timestamp = header(request.headers, 'x-twenty-webhook-timestamp');
	if (
		!signature ||
		!/^[a-f0-9]{64}$/i.test(signature) ||
		!timestamp ||
		!/^\d{13}$/.test(timestamp)
	)
		return false;
	if (Math.abs(Date.now() - Number(timestamp)) > 300_000) return false;
	const raw = request.rawBody ?? JSON.stringify(request.payload);
	const expected = createHmac('sha256', secret)
		.update(timestamp + ':' + raw)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

function parseStoredJson(value: string): unknown {
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

const signingConfig = z.object({ workspace: z.uuid(), secrets: z.string() });
const secretMap = z.record(z.uuid(), z.string().min(1));

function event(
	action: 'created' | 'updated' | 'deleted',
): CorsairWebhook<TwentyCrmContext, EventPayload, EventPayload> {
	return {
		match: (request) => {
			const body = readBodyRecord(request);
			return (
				typeof body?.eventName === 'string' &&
				body.eventName.endsWith('.' + action)
			);
		},
		handler: async (ctx, request) => {
			const payload = payloadSchema.safeParse(request.payload);
			if (!payload.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Twenty webhook payload',
				};
			if (!request.hubVerified) {
				const config = signingConfig.safeParse(
					parseStoredJson(ctx.key || '{}'),
				);
				if (
					!config.success ||
					config.data.workspace !== payload.data.workspaceId
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Unlinked Twenty workspace',
					};
				const secrets = secretMap.safeParse(
					parseStoredJson(config.data.secrets),
				);
				const secret = secrets.success
					? secrets.data[payload.data.webhookId]
					: undefined;
				if (!secret || !verified(request, secret))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Twenty webhook signature',
					};
			}
			return {
				success: true,
				data: payloadSchema.parse(maskTwentyCrmOutput(payload.data)),
			};
		},
	};
}

export const twentyCrmWebhooks = {
	records: {
		created: event('created'),
		updated: event('updated'),
		deleted: event('deleted'),
	},
};
export const twentyCrmWebhookSchemas = {
	'records.created': { response: payloadSchema },
	'records.updated': { response: payloadSchema },
	'records.deleted': { response: payloadSchema },
};
