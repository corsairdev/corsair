import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { asRecord } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { ChiliPiperContext, ChiliPiperPluginOptions } from '../index';
import { maskChiliPiper } from '../privacy';

const types = ['Created', 'Updated', 'Deleted'] as const;
const envelope = z.looseObject({
	type: z.enum(types),
	meetingIdChili: z.string().min(1),
	workspaceIdChili: z.string().min(1),
	meetingTitle: z.string().nullish(),
	meetingStartTime: z.iso.datetime({ offset: true }).nullish(),
	meetingEndTime: z.iso.datetime({ offset: true }).nullish(),
});
type Event = z.infer<typeof envelope>;
const settingsSchema = z.object({
	workspace: z.string().min(1),
	secret: z.string().min(1),
});
type StoredWebhook = {
	get_workspace_id: () => Promise<string | null>;
	get_webhook_secret: () => Promise<string | null>;
};
export async function webhookSettings(
	ctx: { tenantId?: string; keys?: StoredWebhook },
	options: Pick<
		ChiliPiperPluginOptions,
		'webhookWorkspaceId' | 'webhookSecret'
	>,
) {
	const [workspace, secret] = await Promise.all([
		tryGetStoredKey(() => ctx.keys?.get_workspace_id?.()),
		tryGetStoredKey(() => ctx.keys?.get_webhook_secret?.()),
	]);
	const fallback =
		(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
	return {
		workspace: workspace || fallback?.webhookWorkspaceId,
		secret: secret || fallback?.webhookSecret,
	};
}
export function matchChiliPiper(request: RawWebhookRequest) {
	return envelope.safeParse(request.body).success;
}
export function matchChiliPiperTenant(request: RawWebhookRequest) {
	const body = envelope.safeParse(request.body);
	return body.success
		? { linkType: 'workspace_id', externalId: body.data.workspaceIdChili }
		: null;
}
function signed(
	secret: string,
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
) {
	const timestamp = request.headers['x-chili-timestamp'];
	const signature = request.headers['x-chili-signature'];
	if (
		typeof timestamp !== 'string' ||
		!/^\d{1,12}$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300 ||
		typeof signature !== 'string' ||
		!/^[a-f\d]{64}$/i.test(signature) ||
		typeof request.rawBody !== 'string'
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.${request.rawBody}`)
		.digest();
	return timingSafeEqual(Buffer.from(signature, 'hex'), expected);
}
function event(
	type: Event['type'],
): CorsairWebhook<ChiliPiperContext, Event, Event> {
	return {
		match: (request) =>
			asRecord(request.body)?.type === type &&
			envelope.safeParse(request.body).success,
		handler: async (ctx, request) => {
			const payload = envelope.safeParse(maskChiliPiper(request.payload, true));
			if (!payload.success || payload.data.type !== type)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Chili Piper meeting event',
				};
			if (!request.hubVerified) {
				const settings = settingsSchema.safeParse(
					ctx.key ? JSON.parse(ctx.key) : {},
				);
				if (
					!settings.success ||
					settings.data.workspace !== payload.data.workspaceIdChili ||
					!signed(settings.data.secret, request)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Chili Piper webhook signature or workspace',
					};
			}
			return { success: true, statusCode: 200, data: payload.data };
		},
	};
}
export const chilipiperWebhooks = {
	meetings: {
		created: event('Created'),
		updated: event('Updated'),
		deleted: event('Deleted'),
	},
};
export const chilipiperWebhookSchemas = {
	'meetings.created': {
		response: envelope.extend({ type: z.literal('Created') }),
	},
	'meetings.updated': {
		response: envelope.extend({ type: z.literal('Updated') }),
	},
	'meetings.deleted': {
		response: envelope.extend({ type: z.literal('Deleted') }),
	},
};
