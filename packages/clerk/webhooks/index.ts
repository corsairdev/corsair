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
import type { ClerkContext, ClerkPluginOptions } from '../index';

const identifier = z.string().min(1);
const organization = z.object({ id: identifier });
const deleted = organization.extend({ deleted: z.literal(true) });
const membership = z.object({
	id: identifier,
	organization,
	role: z.string().min(1),
	public_user_data: z.object({ user_id: identifier }),
});

function event<T extends string, D extends z.ZodType>(type: T, data: D) {
	return z.object({
		object: z.literal('event'),
		type: z.literal(type),
		timestamp: z.int().nonnegative(),
		instance_id: identifier,
		data,
	});
}

function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const clerkWebhookSchemas = {
	'organization.created': metadata(
		event('organization.created', organization),
		'An organization was created.',
	),
	'organization.updated': metadata(
		event('organization.updated', organization),
		'An organization was updated.',
	),
	'organization.deleted': metadata(
		event('organization.deleted', deleted),
		'An organization was deleted.',
	),
	'organizationMembership.created': metadata(
		event('organizationMembership.created', membership),
		'An organization membership was created.',
	),
	'organizationMembership.updated': metadata(
		event('organizationMembership.updated', membership),
		'An organization membership was updated.',
	),
	'organizationMembership.deleted': metadata(
		event('organizationMembership.deleted', membership),
		'An organization membership was deleted.',
	),
};
type Action = keyof typeof clerkWebhookSchemas;

// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function actionOf(body: unknown): Action | null {
	const event = parseBody(body);
	if (!event || typeof event !== 'object' || !('type' in event)) return null;
	switch (event.type) {
		case 'organization.created':
			return 'organization.created';
		case 'organization.updated':
			return 'organization.updated';
		case 'organization.deleted':
			return 'organization.deleted';
		case 'organizationMembership.created':
			return 'organizationMembership.created';
		case 'organizationMembership.updated':
			return 'organizationMembership.updated';
		case 'organizationMembership.deleted':
			return 'organizationMembership.deleted';
		default:
			return null;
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

// https://docs.svix.com/receiving/verifying-payloads/how-manual
function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const id = header(request.headers, 'svix-id');
	const timestamp = header(request.headers, 'svix-timestamp');
	const signatures = header(request.headers, 'svix-signature');
	if (
		!request.rawBody ||
		!id ||
		!signatures ||
		!timestamp ||
		!/^\d{1,12}$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300
	)
		return false;
	if (!secret || !/^whsec_[A-Za-z0-9+/]+={0,2}$/.test(secret)) return false;
	const encoded = secret.slice(6);
	const key = Buffer.from(encoded, 'base64');
	if (
		!key.length ||
		key.toString('base64').replace(/=+$/, '') !== encoded.replace(/=+$/, '')
	)
		return false;
	const expected = createHmac('sha256', key)
		.update(id + '.' + timestamp + '.')
		.update(request.rawBody)
		.digest('base64');
	// Svix sends space-separated versioned signatures during secret rotation.
	return signatures
		.split(' ')
		.some(
			(part) =>
				/^v1,[A-Za-z0-9+/]{43}=$/.test(part) &&
				timingSafeEqual(Buffer.from(part.slice(3)), Buffer.from(expected)),
		);
}

export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'svix-signature') &&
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
): CorsairWebhook<ClerkContext, T, T> {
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

export const clerkWebhooks = {
	organization: {
		created: receiver(
			'organization.created',
			clerkWebhookSchemas['organization.created'].payload,
		),
		updated: receiver(
			'organization.updated',
			clerkWebhookSchemas['organization.updated'].payload,
		),
		deleted: receiver(
			'organization.deleted',
			clerkWebhookSchemas['organization.deleted'].payload,
		),
	},
	organizationMembership: {
		created: receiver(
			'organizationMembership.created',
			clerkWebhookSchemas['organizationMembership.created'].payload,
		),
		updated: receiver(
			'organizationMembership.updated',
			clerkWebhookSchemas['organizationMembership.updated'].payload,
		),
		deleted: receiver(
			'organizationMembership.deleted',
			clerkWebhookSchemas['organizationMembership.deleted'].payload,
		),
	},
};

type DeliveryResult<T> = BeforeHookResult<ClerkContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<ClerkContext, T, T>,
	hooks?: {
		before?: (
			ctx: ClerkContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: ClerkContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: ClerkContext, args: WebhookRequest<T>) {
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
	hooks: ClerkPluginOptions['webhookHooks'],
): ClerkPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		organization: {
			created: guard(
				clerkWebhooks.organization.created,
				hooks.organization?.created,
			),
			updated: guard(
				clerkWebhooks.organization.updated,
				hooks.organization?.updated,
			),
			deleted: guard(
				clerkWebhooks.organization.deleted,
				hooks.organization?.deleted,
			),
		},
		organizationMembership: {
			created: guard(
				clerkWebhooks.organizationMembership.created,
				hooks.organizationMembership?.created,
			),
			updated: guard(
				clerkWebhooks.organizationMembership.updated,
				hooks.organizationMembership?.updated,
			),
			deleted: guard(
				clerkWebhooks.organizationMembership.deleted,
				hooks.organizationMembership?.deleted,
			),
		},
	};
}
