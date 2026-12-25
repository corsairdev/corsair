import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from './client';
import { send, sendAuthorized } from './client';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import type { ContentstudioContext, ContentstudioPluginOptions } from './index';

type Headers = RawWebhookRequest['headers'];
type Delivery = { headers: Headers; rawBody?: string; url?: string };

// A header given twice is ambiguous, so it counts as missing.
function header(headers: Headers, name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}
// The body is untrusted until the signature is checked.
function json(body: Unchecked): Unchecked {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

const events = {
	'posts.scheduled': 'post.scheduled',
	'posts.published': 'post.published',
	'posts.failed': 'post.failed',
	'posts.inReview': 'post.inreview',
	'posts.approved': 'post.approved',
	'posts.rejected': 'post.rejected',
	'posts.commented': 'post.comment',
	'inbox.messageReceived': 'inbox.message.received',
	'inbox.commentReceived': 'inbox.comment.received',
	'inbox.reviewReceived': 'inbox.review.received',
	'inbox.assigned': 'inbox.assigned',
	'inbox.completed': 'inbox.completed',
	'inbox.archived': 'inbox.archived',
	'inbox.noteCreated': 'inbox.note.created',
	'automations.bulkCompleted': 'automation.bulk.completed',
	'videos.completed': 'video.completed',
	'videos.failed': 'video.failed',
} as const;
const about: Record<Event, string> = {
	'posts.scheduled': 'A post got a time to go out.',
	'posts.published':
		'ContentStudio finished publishing a post. The status can also be failed or partially_failed, so look at it.',
	'posts.failed': 'A post could not be published.',
	'posts.inReview': 'A post waits for approval.',
	'posts.approved': 'Someone approved a post.',
	'posts.rejected': 'Someone rejected a post.',
	'posts.commented':
		'Someone on the team commented on a post in ContentStudio.',
	'inbox.messageReceived': 'A direct message arrived.',
	'inbox.commentReceived': 'Someone commented on a published post.',
	'inbox.reviewReceived': 'Someone left a review.',
	'inbox.assigned': 'An inbox item was given to a member of the team.',
	'inbox.completed': 'An inbox item was marked as done.',
	'inbox.archived': 'An inbox item was archived.',
	'inbox.noteCreated': 'Someone on the team wrote an internal note.',
	'automations.bulkCompleted':
		'A file with many posts was read. Its posts still have to be approved.',
	'videos.completed': 'An AI video is ready.',
	'videos.failed': 'An AI video could not be made.',
};
const describe = (event: Event) => about[event];
const record = z.looseObject({
	id: z.string().nullish(),
	status: z.string().nullish(),
});
const details = z.looseObject({
	workspace_id: z.string().nullish(),
	event_status: z.string().nullish(),
	post: record.nullish(),
	comment: record.nullish(),
	conversation: record.nullish(),
	message: record.nullish(),
	review: record.nullish(),
	item: z
		.looseObject({ id: z.string().nullish(), type: z.string().nullish() })
		.nullish(),
	account: z
		.looseObject({ id: z.string().nullish(), platform: z.string().nullish() })
		.nullish(),
	bulk: z.looseObject({ csv_id: z.string().nullish() }).nullish(),
	job_id: z.string().nullish(),
});
// The API reference puts the name in type and the record in data. The help center
// shows event, with the record beside it.
const payload = details.extend({
	id: z.string(),
	type: z.string().optional(),
	event: z.string().optional(),
	timestamp: z.string().nullish(),
	data: details.nullish(),
});
const response = z.object({
	event: z.string(),
	id: z.string().describe('The same when ContentStudio sends an event again.'),
	at: z.string().optional(),
	workspaceId: z.string().optional(),
	postId: z
		.string()
		.optional()
		.describe(
			'For posts.get. For a comment from the inbox, the post on the network.',
		),
	status: z
		.string()
		.optional()
		.describe(
			'What happened to the post, such as published or partially_failed.',
		),
	commentId: z.string().optional(),
	conversationId: z.string().optional().describe('For inbox.listMessages.'),
	messageId: z.string().optional(),
	reviewId: z.string().optional(),
	itemId: z.string().optional(),
	platform: z.string().optional(),
	accountId: z.string().optional(),
	jobId: z.string().optional().describe('For ai.getJob.'),
	bulkId: z.string().optional(),
});
const typeOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	return found?.type ?? found?.event;
};
const dataOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	if (!found) return;
	const data = found.data ?? found;
	return {
		event: found.type ?? found.event,
		id: found.id,
		at: found.timestamp ?? undefined,
		workspaceId: data.workspace_id ?? undefined,
		postId: data.post?.id ?? undefined,
		status: data.event_status ?? data.post?.status ?? undefined,
		commentId: data.comment?.id ?? undefined,
		conversationId: data.conversation?.id ?? undefined,
		messageId: data.message?.id ?? undefined,
		reviewId: data.review?.id ?? undefined,
		itemId: data.item?.id ?? undefined,
		platform: data.account?.platform ?? undefined,
		accountId: data.account?.id ?? undefined,
		jobId: data.job_id ?? undefined,
		bulkId: data.bulk?.csv_id ?? undefined,
	};
};
const SIGNATURE = 'x-contentstudio-signature';
const fromVendor = (headers: Headers) =>
	header(headers, SIGNATURE) !== undefined;

const same = (a: Buffer, b: Buffer) =>
	a.length === b.length && timingSafeEqual(a, b);
const encode = (secret: string) =>
	secret.startsWith('whsec_')
		? secret
		: 'whsec_' + Buffer.from(secret).toString('base64');

// ContentStudio describes two schemes. The API reference has the one of Standard
// Webhooks: v1, and base64 of the ID, the time and the body, with the decoded secret.
// The help center has the hex digest of the body alone, with the secret as it is shown.
function verify({ headers, rawBody }: Delivery, secret: string) {
	const given = header(headers, SIGNATURE)?.trim();
	if (!secret || rawBody === undefined || !given) return false;
	const shown = encode(secret);
	if (/^[0-9a-f]{64}$/.test(given))
		return same(
			Buffer.from(given, 'hex'),
			createHmac('sha256', shown).update(rawBody).digest(),
		);
	const id = header(headers, 'webhook-id');
	const time = header(headers, 'webhook-timestamp') ?? '';
	if (
		!id ||
		!/^\d+$/.test(time) ||
		Math.abs(Date.now() / 1000 - Number(time)) > 300
	)
		return false;
	const wanted = createHmac('sha256', Buffer.from(shown.slice(6), 'base64'))
		.update(id + '.' + time + '.' + rawBody)
		.digest();
	// While a secret is being replaced there are two of them.
	return given
		.split(' ')
		.some(
			(v) =>
				v.startsWith('v1,') && same(Buffer.from(v.slice(3), 'base64'), wanted),
		);
}

type Account = Parameters<typeof sendAuthorized>[0];
const markOf = (target: string) =>
	createHash('sha256').update(target).digest('hex').slice(0, 16);
const hookRow = z.looseObject({ id: z.string(), url: z.string() });

// The operation hides the addresses. Here they tell our own webhook from others.
async function hooksIn(ctx: Account, workspace_id: string) {
	const {
		hide: _,
		maskUrls: __,
		...route
	}: Route = routes['webhookEndpoints.list'];
	const { data } = z
		.looseObject({ data: z.array(hookRow) })
		.parse(
			await send(ctx.key, 'webhookEndpoints.list', { workspace_id }, route),
		);
	return data;
}
const workspacePage = z.looseObject({
	data: z.array(z.looseObject({ id: z.string() })),
	last_page: z.coerce.number().int().nullish(),
});
// Webhooks belong to the owner of the key, but every request names a workspace. One
// that is locked, or that this key can't use, is passed over.
async function ownHooks(ctx: Account) {
	let refused: ApiError | undefined;
	for (let page = 1, last = 1; page <= last; page++) {
		const { data, last_page } = workspacePage.parse(
			await sendAuthorized(ctx, 'workspaces.list', { page, per_page: 100 }),
		);
		last = last_page ?? 1;
		for (const { id } of data)
			try {
				return { workspace_id: id, all: await hooksIn(ctx, id) };
			} catch (error) {
				if (!(error instanceof ApiError && error.status === 403)) throw error;
				refused = error;
			}
	}
	if (refused) throw refused;
	throw new WebhookSubscribeError(
		'not_supported',
		undefined,
		'ContentStudio needs a workspace before it can send events.',
	);
}
const remove = (ctx: Account, workspace_id: string, webhook_id: string) =>
	sendAuthorized(ctx, 'webhookEndpoints.delete', {
		workspace_id,
		webhook_id,
	}).catch((error) => {
		// Someone else removed it already.
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	});
const ROTATE: Route = {
	method: 'POST',
	path: '/api/v1/workspaces/{workspace_id}/webhooks/{webhook_id}/rotate-secret',
	query: [],
	riskLevel: 'write',
	description: 'Give our own webhook a new signing secret.',
};

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: Unchecked): Event | undefined {
	const type = typeOf(headers, json(body));
	// Object.keys widens the names of our own constant to string.
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
	// ContentStudio sends a signed test before it saves a webhook, and wants a 2xx.
	handshake(request, secret) {
		if (typeOf(request.headers, json(request.rawBody)) !== 'webhook.ping')
			return null;
		return { status: verify(request, secret) ? 200 : 401 };
	},
	// The address belongs to this connection, so every webhook on it is ours. One that is
	// there stays: it gets the events and a new secret, and never stops working for that.
	async subscribe(ctx: Account, { target, secret }) {
		const { workspace_id, all } = await ownHooks(ctx);
		const [own, ...others] = all.filter((h) => h.url === target);
		const { data: known } = z
			.looseObject({ data: z.array(z.looseObject({ value: z.string() })) })
			.parse(
				await sendAuthorized(ctx, 'webhookEndpoints.listEventTypes', {
					workspace_id,
				}),
			);
		const event_types = Object.values<string>(events).filter((type) =>
			known.some(({ value }) => value === type),
		);
		if (!event_types.length)
			throw new WebhookSubscribeError(
				'not_supported',
				undefined,
				'ContentStudio offers none of the events this plugin knows.',
			);
		if (own) {
			await sendAuthorized(ctx, 'webhookEndpoints.update', {
				workspace_id,
				webhook_id: own.id,
				body: { event_types, status: 'enabled' },
			});
			const { data } = z
				.looseObject({ data: z.looseObject({ secret: z.string().min(1) }) })
				.parse(
					await send(
						ctx.key,
						'webhookEndpoints.rotateSecret',
						{ workspace_id, webhook_id: own.id },
						ROTATE,
					),
				);
			// This one works by now. A second one that stays does not undo that, but
			// unsubscribe has to know it.
			const kept = [own.id];
			for (const { id } of others)
				await remove(ctx, workspace_id, id).catch(() => kept.push(id));
			return {
				vendorId: kept.join(',') + '@' + markOf(target),
				secret: data.secret,
			};
		}
		if (all.length >= 5)
			throw new WebhookSubscribeError(
				'limit',
				undefined,
				'ContentStudio allows 5 webhooks for each person, and all are used.',
			);
		const { data } = z
			.looseObject({ data: z.looseObject({ id: z.string() }) })
			.parse(
				await sendAuthorized(ctx, 'webhookEndpoints.create', {
					workspace_id,
					body: {
						name: 'Corsair',
						url: target,
						event_types,
						secret: encode(secret),
					},
				}),
			);
		return { vendorId: data.id + '@' + markOf(target) };
	},
	async unsubscribe(ctx: Account, { vendorId }) {
		const [ids = '', mark] = vendorId.split('@');
		const ours = ids.split(',');
		const { workspace_id, all } = await ownHooks(ctx);
		// Only these webhooks, and only while they are on our address: a newer one can be
		// there by now, or the key can belong to another account.
		for (const { id, url } of all)
			if (ours.includes(id) && markOf(url) === mark)
				await remove(ctx, workspace_id, id);
	},
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<ContentstudioContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid ContentStudio signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid ContentStudio event',
				};
			return { success: true, data: data.data };
		},
	};
}

// Built from the names in events, so each one is there. fromEntries only knows strings.
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{ payload, response, description: describe(event) },
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;

export const webhooks = {
	posts: {
		scheduled: hook('posts.scheduled'),
		published: hook('posts.published'),
		failed: hook('posts.failed'),
		inReview: hook('posts.inReview'),
		approved: hook('posts.approved'),
		rejected: hook('posts.rejected'),
		commented: hook('posts.commented'),
	},
	inbox: {
		messageReceived: hook('inbox.messageReceived'),
		commentReceived: hook('inbox.commentReceived'),
		reviewReceived: hook('inbox.reviewReceived'),
		assigned: hook('inbox.assigned'),
		completed: hook('inbox.completed'),
		archived: hook('inbox.archived'),
		noteCreated: hook('inbox.noteCreated'),
	},
	automations: { bulkCompleted: hook('automations.bulkCompleted') },
	videos: {
		completed: hook('videos.completed'),
		failed: hook('videos.failed'),
	},
};

type Hooks = ContentstudioPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['posts']>['scheduled']
>;

// A `before` hook would otherwise run on a delivery nobody has checked yet.
function guard(hook: EventHook): EventHook {
	const { before } = hook;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, request) =>
			request.hubVerified || verify(request, ctx.key)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const tree: Tree = {};
	for (const [group, entries] of Object.entries(hooks)) {
		tree[group] = {};
		// Every event shares one hook type. Object.entries loses which one it was.
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
