import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { sendAgentMailRequest } from '../client';
import { agentMailEvents } from '../endpoints/generated/events';

type SubscribeContext = { key: string };

/**
 * Spam, blocked and unauthenticated mail have events of their own that a key
 * may not be allowed to hear, and that nobody asked for by connecting. Someone
 * who wants them adds a webhook with webhooks.create.
 */
const EVENTS: string[] = agentMailEvents
	.map(([type]) => type)
	.filter((type) => !type.startsWith('message.received.'));

/** What a key limited to email can hear. */
const MAIL_EVENTS = EVENTS.filter(
	(type) => type.startsWith('message.') && !type.includes('.security.'),
);

const Webhook = z.object({
	webhook_id: z.string().min(1),
	url: z.string(),
	enabled: z.boolean().optional(),
	event_types: z.array(z.string()).optional(),
	secret: z.string().min(1),
});
type Webhook = z.infer<typeof Webhook>;

// The other webhooks are the person's own: only the address and id are read.
const WebhookList = z.object({
	webhooks: z.array(z.object({ webhook_id: z.string(), url: z.string() })),
	next_page_token: z.string().nullish(),
});

/** Refused when it isn't what is expected, without quoting it: it can hold a secret. */
// `unknown`: AgentMail's answer before the schema has checked it.
function read<T>(schema: z.ZodType<T>, answer: unknown, what: string): T {
	const parsed = schema.safeParse(answer);
	if (!parsed.success) throw new Error(`AgentMail did not return ${what}`);
	return parsed.data;
}

const hasStatus = (error: unknown, status: number) =>
	error instanceof ApiError && error.status === status;

function call(
	ctx: SubscribeContext,
	method: ApiRequestOptions['method'],
	path: string,
	extra: Pick<ApiRequestOptions, 'body' | 'query'> = {},
): Promise<unknown> {
	return sendAgentMailRequest<unknown>(ctx.key, {
		method,
		url: path,
		...extra,
		...(extra.body ? { mediaType: 'application/json' } : {}),
	});
}

const one = (id: string) => `/webhooks/${encodeURIComponent(id)}`;

async function get(ctx: SubscribeContext, id: string): Promise<Webhook> {
	return read(Webhook, await call(ctx, 'GET', one(id)), 'the webhook');
}

async function findByUrl(
	ctx: SubscribeContext,
	url: string,
): Promise<Webhook | undefined> {
	let page_token: string | undefined;
	do {
		const list = read(
			WebhookList,
			await call(ctx, 'GET', '/webhooks', {
				query: { limit: 100, page_token },
			}),
			'its list of webhooks',
		);
		const found = list.webhooks.find((webhook) => webhook.url === url);
		if (found) return get(ctx, found.webhook_id);
		page_token = list.next_page_token ?? undefined;
	} while (page_token);
	return undefined;
}

/** Asks for every event, and for email events alone when the key can't hear the rest. */
async function withEvents(
	send: (event_types: string[]) => Promise<unknown>,
): Promise<Webhook> {
	let answer: unknown;
	try {
		answer = await send(EVENTS);
	} catch (error) {
		if (!hasStatus(error, 403)) throw error;
		answer = await send(MAIL_EVENTS);
	}
	return read(Webhook, answer, 'the webhook');
}

const hears = (webhook: Webhook, types: string[]) =>
	types.every((type) => webhook.event_types?.includes(type));

async function arm(
	ctx: SubscribeContext,
	{ target, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	let have: Webhook | undefined;
	if (current) {
		try {
			have = await get(ctx, current.vendorId);
		} catch (error) {
			if (!hasStatus(error, 404)) throw error;
		}
	}
	have ??= await findByUrl(ctx, target);
	if (!have) {
		have = await withEvents((event_types) =>
			call(ctx, 'POST', '/webhooks', {
				body: { url: target, event_types, description: 'Corsair' },
			}),
		);
	} else if (
		have.url !== target ||
		have.enabled === false ||
		!hears(have, MAIL_EVENTS)
	) {
		const id = have.webhook_id;
		await withEvents((event_types) =>
			call(ctx, 'PATCH', one(id), {
				body: { url: target, event_types, enabled: true },
			}),
		);
		have = await get(ctx, id);
	} else if (!hears(have, EVENTS)) {
		// Made with a limited key: the person may have connected a wider one. The
		// webhook works as it is, so a refusal here changes nothing.
		try {
			await call(ctx, 'PATCH', one(have.webhook_id), {
				body: { event_types: EVENTS },
			});
		} catch (error) {
			if (!hasStatus(error, 403)) throw error;
		}
	}
	return { vendorId: have.webhook_id, secret: have.secret };
}

const PERMISSION_FOR: Partial<Record<ApiRequestOptions['method'], string>> = {
	GET: 'webhook_read',
	POST: 'webhook_create',
	PATCH: 'webhook_update',
};

/**
 * The permission a key lacks: the one AgentMail names, else the one the call
 * needs. Any other refusal (a revoked key, a suspended account) has none, and
 * keeps its own words.
 */
// `unknown`: a catch can hold anything; only an ApiError is read.
function missingPermission(error: unknown): string | undefined {
	if (!(error instanceof ApiError) || error.status !== 403) return undefined;
	if (error.body?.error?.code !== 'missing_permission') return undefined;
	return (
		/'(\w+)' permission/.exec(error.message)?.[1] ??
		PERMISSION_FOR[error.request.method]
	);
}

export async function subscribeAgentMail(
	ctx: SubscribeContext,
	request: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	try {
		return await arm(ctx, request);
	} catch (error) {
		const permission = missingPermission(error);
		if (permission)
			throw new WebhookSubscribeError('missing_scope', permission);
		throw error;
	}
}

export async function unsubscribeAgentMail(
	ctx: SubscribeContext,
	{ vendorId }: { vendorId: string; resource: string },
): Promise<void> {
	try {
		await call(ctx, 'DELETE', one(vendorId));
	} catch (error) {
		if (!hasStatus(error, 404)) throw error;
	}
}
