import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { AppwriteContext, AppwritePluginOptions } from '../index';

function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

const text = z.string().min(1);

export const appwriteWebhookSchemas = {
	'rows.changed': metadata(
		z.object({ $id: text, $tableId: text, $databaseId: text }),
		'Receive a signed Appwrite resource event for rows.',
	),
	'files.changed': metadata(
		z.object({ $id: text, bucketId: text, mimeType: z.string() }),
		'Receive a signed Appwrite resource event for files.',
	),
	'memberships.changed': metadata(
		z.object({ $id: text, teamId: text, userId: text, confirm: z.boolean() }),
		'Receive a signed Appwrite resource event for memberships.',
	),
	'users.changed': metadata(
		z.object({
			$id: text,
			registration: z.string(),
			status: z.boolean(),
			emailVerification: z.boolean(),
		}),
		'Receive a signed Appwrite resource event for users.',
	),
	'teams.changed': metadata(
		z.object({ $id: text, total: z.int(), prefs: z.object({}) }),
		'Receive a signed Appwrite resource event for teams.',
	),
	'executions.changed': metadata(
		z.object({
			$id: text,
			resourceId: text,
			deploymentId: z.string(),
			trigger: z.string(),
			status: z.string(),
		}),
		'Receive a signed Appwrite resource event for executions.',
	),
	'functions.changed': metadata(
		z.object({
			$id: text,
			runtime: text,
			enabled: z.boolean(),
			live: z.boolean(),
		}),
		'Receive a signed Appwrite resource event for functions.',
	),
	'buckets.changed': metadata(
		z.object({
			$id: text,
			fileSecurity: z.boolean(),
			maximumFileSize: z.int(),
		}),
		'Receive a signed Appwrite resource event for buckets.',
	),
	'tables.changed': metadata(
		z.object({ $id: text, databaseId: text, rowSecurity: z.boolean() }),
		'Receive a signed Appwrite resource event for tables.',
	),
};
type Action = keyof typeof appwriteWebhookSchemas;

// Only the raw body, timestamp and delivery ID are signed. An event header
// can be changed in transit, so it cannot authorize a create/delete decision.
// Rows can have arbitrary user columns. Their Appwrite system keys take priority.
// Both raw and pre-parsed deliveries arrive here. Narrow the untrusted
// body with a schema before selecting a route.
function actionOf(body: unknown): Action | null {
	const value = parseBody(body);
	if (!value || typeof value !== 'object') return null;
	if ('$tableId' in value || '$databaseId' in value) {
		return appwriteWebhookSchemas['rows.changed'].payload.safeParse(value)
			.success
			? 'rows.changed'
			: null;
	}
	const actions = [
		'files.changed',
		'memberships.changed',
		'users.changed',
		'teams.changed',
		'executions.changed',
		'functions.changed',
		'buckets.changed',
		'tables.changed',
	] as const;
	const matches = actions.filter(
		(action) => appwriteWebhookSchemas[action].payload.safeParse(value).success,
	);
	return matches.length === 1 ? (matches[0] ?? null) : null;
}
function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const sig = header(request.headers, 'x-appwrite-webhook-signature-256');
	const timestamp = header(request.headers, 'x-appwrite-webhook-timestamp');
	const delivery = header(request.headers, 'x-appwrite-webhook-delivery-id');
	if (
		!secret?.trim() ||
		!request.rawBody ||
		!sig ||
		!/^sha256=[0-9a-fA-F]{64}$/.test(sig) ||
		!timestamp ||
		!/^\d{10}$/.test(timestamp) ||
		!delivery?.trim() ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(delivery + '.' + timestamp + '.' + request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(sig.slice(7), 'hex'));
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-appwrite-webhook-signature-256') &&
		actionOf(request.body) !== null
	);
}
export const webhookContract = {
	verify,
	eventName(request) {
		return actionOf(request.rawBody);
	},
} as const satisfies PluginWebhookContract;
// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<AppwriteContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const parsed = schema.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const appwriteWebhooks = {
	rows: {
		changed: receiver(
			'rows.changed',
			appwriteWebhookSchemas['rows.changed'].payload,
		),
	},
	files: {
		changed: receiver(
			'files.changed',
			appwriteWebhookSchemas['files.changed'].payload,
		),
	},
	memberships: {
		changed: receiver(
			'memberships.changed',
			appwriteWebhookSchemas['memberships.changed'].payload,
		),
	},
	users: {
		changed: receiver(
			'users.changed',
			appwriteWebhookSchemas['users.changed'].payload,
		),
	},
	teams: {
		changed: receiver(
			'teams.changed',
			appwriteWebhookSchemas['teams.changed'].payload,
		),
	},
	executions: {
		changed: receiver(
			'executions.changed',
			appwriteWebhookSchemas['executions.changed'].payload,
		),
	},
	functions: {
		changed: receiver(
			'functions.changed',
			appwriteWebhookSchemas['functions.changed'].payload,
		),
	},
	buckets: {
		changed: receiver(
			'buckets.changed',
			appwriteWebhookSchemas['buckets.changed'].payload,
		),
	},
	tables: {
		changed: receiver(
			'tables.changed',
			appwriteWebhookSchemas['tables.changed'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<AppwriteContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<AppwriteContext, T, T>,
	hooks?: {
		before?: (
			ctx: AppwriteContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: AppwriteContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: AppwriteContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const signingKey = ctx.key;
			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// Hub authentication does not depend on the provider signing key.
			if (args.hubVerified === true || next.ctx.key === signingKey)
				verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: AppwritePluginOptions['webhookHooks'],
): AppwritePluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		rows: {
			changed: guard(appwriteWebhooks.rows.changed, hooks.rows?.changed),
		},
		files: {
			changed: guard(appwriteWebhooks.files.changed, hooks.files?.changed),
		},
		memberships: {
			changed: guard(
				appwriteWebhooks.memberships.changed,
				hooks.memberships?.changed,
			),
		},
		users: {
			changed: guard(appwriteWebhooks.users.changed, hooks.users?.changed),
		},
		teams: {
			changed: guard(appwriteWebhooks.teams.changed, hooks.teams?.changed),
		},
		executions: {
			changed: guard(
				appwriteWebhooks.executions.changed,
				hooks.executions?.changed,
			),
		},
		functions: {
			changed: guard(
				appwriteWebhooks.functions.changed,
				hooks.functions?.changed,
			),
		},
		buckets: {
			changed: guard(appwriteWebhooks.buckets.changed, hooks.buckets?.changed),
		},
		tables: {
			changed: guard(appwriteWebhooks.tables.changed, hooks.tables?.changed),
		},
	};
}
