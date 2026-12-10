import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { firstString, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { InternalLovablePlugin, LovableContext } from '../index';

const EVENT_TYPES = [
	'project.created.v1',
	'project.deleted.v1',
	'project.published.v1',
	'project.workspace_transferred.v1',
] as const;

const MAX_SKEW_SECONDS = 300;

export function lovableSignatureMac(
	key: Uint8Array,
	id: string,
	timestamp: string,
	rawBody: string | Uint8Array,
): Buffer {
	return createHmac('sha256', key)
		.update(`${id}.${timestamp}.`)
		.update(rawBody)
		.digest();
}

/**
 * Standard Webhooks. The signed id is the `webhook-id` header, which is the
 * delivery id. The JSON `id` is the event id and is not the same value.
 * https://docs.lovable.dev/api-reference/events-and-hooks
 */
export function verifyLovableSignature(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
): boolean {
	const id = firstString([request.headers['webhook-id']]);
	const timestamp = firstString([request.headers['webhook-timestamp']]);
	const signatures = firstString([request.headers['webhook-signature']]);
	const encoded = secret.match(/^whsec_([A-Za-z0-9+/]+={0,2})$/)?.[1];
	if (
		!id ||
		!timestamp ||
		!/^\d{1,12}$/.test(timestamp) ||
		!signatures ||
		!encoded ||
		request.rawBody === undefined ||
		typeof request.payload !== 'object' ||
		request.payload === null
	) {
		return false;
	}
	if (Math.abs(Math.floor(now / 1000) - Number(timestamp)) > MAX_SKEW_SECONDS) {
		return false;
	}
	const key = Buffer.from(encoded, 'base64');
	if (key.length === 0) return false;
	const expected = lovableSignatureMac(key, id, timestamp, request.rawBody);
	return signatures.split(/\s+/).some((entry) => {
		const signature = entry.match(/^v1,([A-Za-z0-9+/]{43}=)$/)?.[1];
		return Boolean(
			signature && timingSafeEqual(Buffer.from(signature, 'base64'), expected),
		);
	});
}

const envelope = z.looseObject({
	type: z.string(),
	id: z.string(),
	occurred_at: z.string(),
	workspace_id: z.string(),
	project_id: z.string(),
});

function defineEvent<T extends string, D extends z.ZodType>(type: T, data: D) {
	const payload = envelope.extend({ type: z.literal(type), data });
	const webhook: CorsairWebhook<
		LovableContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: (request) => readBodyRecord(request)?.type === type,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verifyLovableSignature(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Lovable signature',
				};
			}
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Lovable event',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
	return { payload, webhook };
}

const created = defineEvent(
	'project.created.v1',
	z.looseObject({ created_at: z.string() }),
);
const deleted = defineEvent(
	'project.deleted.v1',
	z.looseObject({ deleted_at: z.string() }),
);
const published = defineEvent(
	'project.published.v1',
	z.looseObject({ published_at: z.string() }),
);
const transferred = defineEvent(
	'project.workspace_transferred.v1',
	z.looseObject({
		transferred_at: z.string(),
		source_workspace_id: z.string(),
		destination_workspace_id: z.string(),
	}),
);

export const lovableWebhooksNested = {
	projects: {
		created: created.webhook,
		deleted: deleted.webhook,
		published: published.webhook,
		transferred: transferred.webhook,
	},
};

export const lovableWebhookSchemas = {
	'projects.created': {
		description: 'A project was created in the workspace.',
		payload: created.payload,
	},
	'projects.deleted': {
		description: 'A project was deleted.',
		payload: deleted.payload,
	},
	'projects.published': {
		description: 'A project deployment finished and the app is published.',
		payload: published.payload,
	},
	'projects.transferred': {
		description: 'A project moved from one workspace to another.',
		payload: transferred.payload,
	},
};

export function matchLovableWebhook(request: RawWebhookRequest): boolean {
	const type = readBodyRecord(request)?.type;
	return (
		Boolean(firstString([request.headers['webhook-signature']])) &&
		typeof type === 'string' &&
		EVENT_TYPES.some((event) => event === type)
	);
}

type Hooks = InternalLovablePlugin['webhookHooks'];
type Before = (
	ctx: LovableContext,
	request: WebhookRequest,
) =>
	| BeforeHookResult<LovableContext, WebhookRequest>
	| Promise<BeforeHookResult<LovableContext, WebhookRequest>>;

function guardHook<T extends { before?: Before }>(hook: T | undefined) {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before(ctx: LovableContext, request: WebhookRequest) {
			if (request.hubVerified || verifyLovableSignature(request, ctx.key)) {
				return before(ctx, request);
			}
			return { ctx, args: request, continue: true as const };
		},
	};
}

export function protectLovableWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks?.projects) return hooks;
	return {
		projects: {
			created: guardHook(hooks.projects.created),
			deleted: guardHook(hooks.projects.deleted),
			published: guardHook(hooks.projects.published),
			transferred: guardHook(hooks.projects.transferred),
		},
	};
}
