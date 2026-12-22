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
import type {
	JiraServiceManagementContext,
	JiraServiceManagementPluginOptions,
} from '../index';

type Headers = RawWebhookRequest['headers'];

const event = z.object({
	webhookEvent: z.string(),
	timestamp: z.number().optional(),
	issue: z.object({
		id: z.string().regex(/^\d+$/),
		key: z.string().regex(/^[A-Za-z0-9_-]+$/),
	}),
});
function identify(_headers: Headers, data: z.infer<typeof event>) {
	return data.webhookEvent;
}

type Event = z.infer<typeof event>;
const paths = {
	'jira:issue_created': 'issues.created',
	'jira:issue_updated': 'issues.updated',
	'jira:issue_deleted': 'issues.deleted',
} as const;
type Trigger = keyof typeof paths;
function header(headers: Headers, name: string) {
	const values = Object.entries(headers).filter(
		([k]) => k.toLowerCase() === name,
	);
	const value = values[0]?.[1];
	return values.length === 1 && typeof value === 'string' ? value : undefined;
}

// Webhook bodies are untrusted until the event parser has checked their shape.
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return;
	}
}

function trigger(headers: Headers, payload?: Event): Trigger | undefined {
	if (!payload) return;
	const name = identify(headers, payload);
	return name && Object.hasOwn(paths, name) ? (name as Trigger) : undefined;
}
function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
	url?: string,
) {
	const { headers, rawBody: raw } = request;
	const signature = header(headers, 'x-hub-signature');
	if (!secret?.trim() || !raw || !signature || !trigger(headers, parse(raw)))
		return false;

	if (!/^sha256=[a-f0-9]{64}$/i.test(signature)) return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(raw).digest(),
		Buffer.from(signature.slice(7), 'hex'),
	);
}
export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(
		header(headers, 'x-hub-signature') && trigger(headers, parse(body)),
	);
}
export const jiraservicemanagementWebhookContract = {
	verify: (request, secret) => verify(request, secret, request.url),
	eventName: ({ headers, rawBody }) => {
		const name = trigger(headers, parse(rawBody));
		return name ? paths[name] : null;
	},
} satisfies PluginWebhookContract;
const verified = new WeakSet<WebhookRequest>();
type Receiver = CorsairWebhook<JiraServiceManagementContext, Event, Event>;
function receiver(name: Trigger): Receiver {
	return {
		match: ({ headers, body }) => trigger(headers, parse(body)) === name,
		handler: async (ctx, request) => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid JiraServiceManagement signature',
				};
			const data = parse(
				fromHook ? request.payload : (request.rawBody ?? request.payload),
			);
			if (!data || trigger(request.headers, data) !== name)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid JiraServiceManagement event',
				};
			return { success: true, data, statusCode: 200 };
		},
	};
}

export const webhooks = {
	issues: {
		created: receiver('jira:issue_created'),
		updated: receiver('jira:issue_updated'),
		deleted: receiver('jira:issue_deleted'),
	},
};
function schema(description: string) {
	return { payload: event, response: event, description };
}
export const schemas = {
	'issues.created': schema(
		'Receive a signed jira:issue_created event with resource identifiers.',
	),
	'issues.updated': schema(
		'Receive a signed jira:issue_updated event with resource identifiers.',
	),
	'issues.deleted': schema(
		'Receive a signed jira:issue_deleted event with resource identifiers.',
	),
};
type DeliveryResult<T> = BeforeHookResult<
	JiraServiceManagementContext,
	WebhookRequest<T>
>;

function guard<T>(
	receiver: CorsairWebhook<JiraServiceManagementContext, T, T>,
	hooks?: {
		before?: (
			ctx: JiraServiceManagementContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: JiraServiceManagementContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: JiraServiceManagementContext, args: WebhookRequest<T>) {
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
	hooks: JiraServiceManagementPluginOptions['webhookHooks'],
): JiraServiceManagementPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		issues: {
			created: guard(webhooks.issues.created, hooks.issues?.created),
			updated: guard(webhooks.issues.updated, hooks.issues?.updated),
			deleted: guard(webhooks.issues.deleted, hooks.issues?.deleted),
		},
	};
}
