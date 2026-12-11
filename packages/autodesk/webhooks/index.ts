import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { AutodeskContext } from '../index';

const eventType = z.enum(['dm.folder.added', 'dm.version.modified']);
const envelope = z.object({
	version: z.string(),
	resourceUrn: z.string().min(1),
	hook: z.object({
		system: z.literal('data'),
		event: eventType,
		hookId: z.uuid(),
		hookAttribute: z.object({ corsairAccount: z.string().min(1) }),
	}),
	payload: z.object({
		name: z.string().optional(),
		modifiedTime: z.string().optional(),
		parentFolderUrn: z.string().optional(),
		lineageUrn: z.string().optional(),
		version: z.string().optional(),
		sizeInBytes: z.number().optional(),
		hidden: z.boolean().optional(),
	}),
});

type Event = z.infer<typeof eventType>;
type Payload = z.infer<typeof envelope>;
type Hook = {
	after?: (
		ctx: AutodeskContext,
		response: WebhookResponse<Payload>,
	) => void | Promise<void>;
};
export type AutodeskWebhookHooks = {
	data?: { folderAdded?: Hook; versionModified?: Hook };
};

function decode(value: unknown) {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function signature(headers: RawWebhookRequest['headers']) {
	const matching = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-adsk-signature',
	);
	const value = matching.length === 1 ? matching[0]?.[1] : undefined;
	return typeof value === 'string'
		? /^sha1hash=([0-9a-f]{40})$/i.exec(value)?.[1]
		: undefined;
}

function verify(
	headers: RawWebhookRequest['headers'],
	body: string | undefined,
	token: string,
): boolean {
	const provided = signature(headers);
	if (!token || body === undefined || !provided) return false;
	const expected = createHmac('sha1', token).update(body, 'utf8').digest();
	return timingSafeEqual(expected, Buffer.from(provided, 'hex'));
}

export function matchAutodeskWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(signature(request.headers)) &&
		envelope.safeParse(decode(request.body)).success
	);
}

export function matchAutodeskTenant(request: RawWebhookRequest) {
	const parsed = envelope.safeParse(decode(request.body));
	return parsed.success
		? {
				linkType: 'webhook_account',
				externalId: parsed.data.hook.hookAttribute.corsairAccount,
			}
		: null;
}

function handle(
	event: Event,
): CorsairWebhook<AutodeskContext, unknown, Payload> {
	return {
		match: (request) => {
			const parsed = envelope.safeParse(decode(request.body));
			return parsed.success && parsed.data.hook.event === event;
		},
		handler: async (ctx, request) => {
			if (!verify(request.headers, request.rawBody, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Autodesk webhook signature',
				};
			const parsed = envelope.safeParse(decode(request.rawBody));
			if (!parsed.success || parsed.data.hook.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Autodesk Data Management event',
				};
			const account = await ctx.keys.get_webhook_account();
			if (!account || account !== parsed.data.hook.hookAttribute.corsairAccount)
				return {
					success: false,
					statusCode: 401,
					error: 'Autodesk webhook is not linked to this account',
				};
			return { success: true, statusCode: 200, data: parsed.data };
		},
	};
}

export const autodeskWebhooks = {
	data: {
		folderAdded: handle('dm.folder.added'),
		versionModified: handle('dm.version.modified'),
	},
};

export const autodeskWebhookSchemas = {
	'data.folderAdded': {
		payload: envelope,
		description: 'A folder was added in Autodesk Data Management.',
	},
	'data.versionModified': {
		payload: envelope,
		description: 'A file version was modified in Autodesk Data Management.',
	},
};
