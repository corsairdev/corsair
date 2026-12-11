import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { MaximizerContext, MaximizerPluginOptions } from '../index';
import { maskMaximizerOutput } from '../privacy';

export const SIGNING_HEADER = 'x-maximizer-webhook-secret';

type StoredKeys = {
	get_workspace_id: () => Promise<string | null>;
	get_webhook_secret: () => Promise<string | null>;
};
export async function readWebhookSettings(
	ctx: { tenantId?: string; keys?: StoredKeys },
	options: Pick<MaximizerPluginOptions, 'webhookWorkspaceId' | 'webhookSecret'>,
) {
	const isDefault = (ctx.tenantId ?? 'default') === 'default';
	const workspace = await tryGetStoredKey(async () =>
		ctx.keys?.get_workspace_id(),
	);
	const secret = await tryGetStoredKey(async () =>
		ctx.keys?.get_webhook_secret(),
	);
	return {
		workspace: (
			workspace ?? (isDefault ? options.webhookWorkspaceId : undefined)
		)?.toLowerCase(),
		secret: secret ?? (isDefault ? options.webhookSecret : undefined),
	};
}

const config = z.object({ workspace: z.uuid(), secret: z.string().min(1) });
const eventPayload = z.looseObject({
	id: z.uuid(),
	workspaceid: z.uuid(),
	timestamp: z.iso.datetime({ offset: true }),
	entity: z.string().min(1),
	data: z.looseObject({
		op: z.string().min(1),
		version: z.string().min(1),
		original: z.looseObject({}).nullish(),
		new: z.looseObject({}).nullish(),
	}),
});
type EventPayload = z.infer<typeof eventPayload>;

function credential(headers: RawWebhookRequest['headers']) {
	const values = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === SIGNING_HEADER,
	);
	const value = values.length === 1 ? values[0]?.[1] : undefined;
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

export function matchMaximizer(request: RawWebhookRequest) {
	return (
		Boolean(credential(request.headers)) &&
		eventPayload.safeParse(readBodyRecord(request)).success
	);
}
export function matchMaximizerTenant(request: RawWebhookRequest) {
	const workspace = z.uuid().safeParse(readBodyRecord(request)?.workspaceid);
	return workspace.success
		? { linkType: 'workspace_id', externalId: workspace.data.toLowerCase() }
		: null;
}

function digest(value: string) {
	return createHash('sha256').update(value).digest();
}
function parseConfig(value: string | undefined) {
	try {
		return config.parse(JSON.parse(value ?? '{}'));
	} catch {
		return undefined;
	}
}
function events(
	entity: string,
	operations: string[],
): CorsairWebhook<MaximizerContext, EventPayload, EventPayload> {
	const supports = (data: EventPayload) =>
		data.entity.toLowerCase() === entity &&
		operations.includes(data.data.op.toLowerCase());
	return {
		match: (request) => {
			const parsed = eventPayload.safeParse(readBodyRecord(request));
			return parsed.success && supports(parsed.data);
		},
		handler: async (ctx, request) => {
			const parsed = eventPayload.safeParse(request.payload);
			if (!parsed.success || !supports(parsed.data))
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Maximizer event',
				};
			if (!request.hubVerified) {
				const settings = parseConfig(ctx.key);
				const actual = credential(request.headers);
				if (
					!settings ||
					settings.workspace !== parsed.data.workspaceid.toLowerCase() ||
					!actual ||
					!timingSafeEqual(digest(settings.secret), digest(actual))
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Maximizer workspace or webhook secret',
					};
			}
			return {
				success: true,
				statusCode: 200,
				data: eventPayload.parse(maskMaximizerOutput(parsed.data)),
			};
		},
	};
}
const writes = ['create', 'update', 'delete'];
export const maximizerWebhooks = {
	leads: { changed: events('lead', writes) },
	opportunities: { changed: events('opportunity', writes) },
	addressBook: {
		changed: events('abentry', writes),
		exported: events('export', ['read']),
	},
};
export const maximizerWebhookSchemas = {
	'leads.changed': { response: eventPayload },
	'opportunities.changed': { response: eventPayload },
	'addressBook.changed': { response: eventPayload },
	'addressBook.exported': { response: eventPayload },
};
