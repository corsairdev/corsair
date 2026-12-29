import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';
import type { PlaneContext, PlanePlugin, PlanePluginOptions } from '../index';

const events = {
	'project.created': 'project.created',
	'project.updated': 'project.updated',
	'project.archived': 'project.archived',
	'project.deleted': 'project.deleted',
	'cycle.created': 'cycle.created',
	'cycle.updated': 'cycle.updated',
	'cycle.archived': 'cycle.archived',
	'cycle.deleted': 'cycle.deleted',
	'module.created': 'module.created',
	'module.updated': 'module.updated',
	'module.archived': 'module.archived',
	'module.deleted': 'module.deleted',
	'milestone.created': 'milestone.created',
	'milestone.updated': 'milestone.updated',
	'milestone.deleted': 'milestone.deleted',
	'page.created': 'page.created',
	'page.updated': 'page.updated',
	'page.archived': 'page.archived',
	'page.deleted': 'page.deleted',
	'page.comment.created': 'pageComment.created',
	'page.comment.updated': 'pageComment.updated',
	'page.comment.deleted': 'pageComment.deleted',
	'workitem.created': 'workItem.created',
	'workitem.updated': 'workItem.updated',
	'workitem.archived': 'workItem.archived',
	'workitem.deleted': 'workItem.deleted',
	'workitem.comment.created': 'workItemComment.created',
	'workitem.comment.updated': 'workItemComment.updated',
	'workitem.comment.deleted': 'workItemComment.deleted',
	'workitem.link.created': 'workItemLink.created',
	'workitem.link.updated': 'workItemLink.updated',
	'workitem.link.deleted': 'workItemLink.deleted',
	'workitem.vote.created': 'workItemVote.created',
	'workitem.vote.deleted': 'workItemVote.deleted',
	'workitem.attachment.created': 'workItemAttachment.created',
	'workitem.attachment.updated': 'workItemAttachment.updated',
	'workitem.attachment.deleted': 'workItemAttachment.deleted',
	'workitem.relation.created': 'workItemRelation.created',
	'workitem.relation.deleted': 'workItemRelation.deleted',
	'workitem.dependency.created': 'workItemDependency.created',
	'workitem.dependency.deleted': 'workItemDependency.deleted',
	'workitem.page_link.created': 'workItemPageLink.created',
	'workitem.page_link.deleted': 'workItemPageLink.deleted',
} as const;
type Event = keyof typeof events;
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

const incoming = z.object({
	event: z.string(),
	version: z.string(),
	workspace_id: maybeId,
	webhook_id: maybeId,
	delivery_id: maybeId,
	event_id: maybeId,
	entity_id: maybeId,
	previous_attributes: z.object({ project_id: maybeId }).nullish(),
	data: z
		.object({
			id: maybeId,
			project_id: maybeId,
			work_item_id: maybeId,
			issue_id: maybeId,
			comment: z.object({ id: maybeId }).nullish(),
		})
		.nullish(),
});
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	workspaceId: maybeId,
	webhookId: maybeId,
	deliveryId: maybeId,
	eventId: maybeId,
	entityId: maybeId,
	projectId: maybeId,
	workItemId: maybeId,
	commentId: maybeId,
});
type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// The selected operation validates this dynamic value at runtime.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const name = Object.hasOwn(events, v.event)
			? v.event
			: v.event
					.replace(/^WebhookScope\.ScopeChoices\./, '')
					.toLowerCase()
					.replace('work_item', 'workitem')
					.replaceAll('_', '.')
					.replace('.page.link.', '.page_link.');
		if (v.version !== 'v2' || !Object.hasOwn(events, name)) return;
		return normalized.parse({
			kind: name as Event,
			workspaceId: v.workspace_id,
			webhookId: v.webhook_id,
			deliveryId: v.delivery_id,
			eventId: v.event_id,
			entityId: v.entity_id ?? v.data?.id,
			projectId: v.data?.project_id ?? v.previous_attributes?.project_id,
			commentId: v.data?.comment?.id,
			workItemId: v.data?.work_item_id ?? v.data?.issue_id,
		});
	} catch {
		return;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([n]) => n.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { headers, rawBody } = request;
	const digest = header(headers, 'x-plane-signature');
	if (!digest || !rawBody || !secret?.trim() || !/^[0-9a-f]{64}$/i.test(digest))
		return false;
	return (
		timingSafeEqual(
			Buffer.from(digest, 'hex'),
			createHmac('sha256', secret).update(rawBody).digest(),
		) && !!parse(rawBody)
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req.headers, 'x-plane-signature') && parse(req.body));
}
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<PlaneContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Plane signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Plane event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	project: {
		created: receive('project.created'),
		updated: receive('project.updated'),
		archived: receive('project.archived'),
		deleted: receive('project.deleted'),
	},
	cycle: {
		created: receive('cycle.created'),
		updated: receive('cycle.updated'),
		archived: receive('cycle.archived'),
		deleted: receive('cycle.deleted'),
	},
	module: {
		created: receive('module.created'),
		updated: receive('module.updated'),
		archived: receive('module.archived'),
		deleted: receive('module.deleted'),
	},
	milestone: {
		created: receive('milestone.created'),
		updated: receive('milestone.updated'),
		deleted: receive('milestone.deleted'),
	},
	page: {
		created: receive('page.created'),
		updated: receive('page.updated'),
		archived: receive('page.archived'),
		deleted: receive('page.deleted'),
	},
	pageComment: {
		created: receive('page.comment.created'),
		updated: receive('page.comment.updated'),
		deleted: receive('page.comment.deleted'),
	},
	workItem: {
		created: receive('workitem.created'),
		updated: receive('workitem.updated'),
		archived: receive('workitem.archived'),
		deleted: receive('workitem.deleted'),
	},
	workItemComment: {
		created: receive('workitem.comment.created'),
		updated: receive('workitem.comment.updated'),
		deleted: receive('workitem.comment.deleted'),
	},
	workItemLink: {
		created: receive('workitem.link.created'),
		updated: receive('workitem.link.updated'),
		deleted: receive('workitem.link.deleted'),
	},
	workItemVote: {
		created: receive('workitem.vote.created'),
		deleted: receive('workitem.vote.deleted'),
	},
	workItemAttachment: {
		created: receive('workitem.attachment.created'),
		updated: receive('workitem.attachment.updated'),
		deleted: receive('workitem.attachment.deleted'),
	},
	workItemRelation: {
		created: receive('workitem.relation.created'),
		deleted: receive('workitem.relation.deleted'),
	},
	workItemDependency: {
		created: receive('workitem.dependency.created'),
		deleted: receive('workitem.dependency.deleted'),
	},
	workItemPageLink: {
		created: receive('workitem.page_link.created'),
		deleted: receive('workitem.page_link.deleted'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: incoming.extend({ event: z.literal(event) }),
			response: normalized,
			description:
				'Signed Plane ' + event.replaceAll('_', ' ') + ' notification.',
		},
	]),
);

const hook = z.object({
	id: ref,
	name: z.string().nullish(),
	url: z.string(),
	version: z.string().optional(),
	scopes: z.array(z.string()),
	is_active: z.boolean(),
	content_type: z.string().nullish(),
	rich_filters: z.record(z.string(), z.json()).nullish(),
	pql_filters: z.record(z.string(), z.json()).nullish(),
});
const scopes = Object.keys(events);
function marker(url: string) {
	return (
		'Corsair ' + createHash('sha256').update(url).digest('hex').slice(0, 24)
	);
}
async function owned(key: string, slug: string) {
	if (!slug) throw new WebhookSubscribeError('not_supported');
	const found: z.output<typeof hook>[] = [];
	let offset = 0;
	for (;;) {
		const result = z
			.object({ data: z.array(hook), next: z.number().nullish() })
			.parse(await send(key, 'webhooks.list', { slug, offset }));
		found.push(...result.data.filter((h) => h.name === marker(h.url)));
		if (result.next == null) return found;
		if (result.next <= offset) throw new Error('Invalid Plane webhook page');
		offset = result.next;
	}
}
async function admin<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (e) {
		if (e instanceof ApiError && e.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'webhooks:write');
		throw e;
	}
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},

	async subscribe(ctx: { key: string }, { target, current, resource: slug }) {
		return admin(async () => {
			const records = await owned(ctx.key, slug);
			const same = records.find((h) => h.url === target);
			const body = {
				name: marker(target),
				url: target,
				scopes,
				version: 'v2',
				is_active: true,
				content_type: 'application/json',
			};
			const known = same && current?.vendorId === String(same.id);
			let result: { vendorId: string; secret?: string };
			if (same) {
				const filtered =
					Object.keys(same.rich_filters ?? {}).length > 0 ||
					Boolean(same.pql_filters?.stripped);
				if (
					same.version !== 'v2' ||
					same.content_type !== 'application/json' ||
					!same.is_active ||
					filtered ||
					same.scopes.length !== scopes.length ||
					scopes.some((k) => !same.scopes.includes(k))
				) {
					await send(ctx.key, 'webhooks.update', {
						slug,
						pk: same.id,
						body: { ...body, rich_filters: {}, pql_filters: { stripped: '' } },
					});
				}
				result = { vendorId: String(same.id) };
				if (!known) {
					const renewed = z.object({ secret_key: z.string().min(1) }).parse(
						await send(ctx.key, 'webhooks.regenerateSecret', {
							slug,
							pk: same.id,
						}),
					);
					result.secret = renewed.secret_key;
				}
			} else {
				const made = z
					.object({ id: ref, secret_key: z.string().min(1) })
					.parse(await send(ctx.key, 'webhooks.create', { slug, body }));
				result = { vendorId: String(made.id), secret: made.secret_key };
			}
			const old = records.find(
				(h) =>
					String(h.id) === current?.vendorId &&
					String(h.id) !== result.vendorId,
			);
			if (old) {
				try {
					await send(ctx.key, 'webhooks.delete', { slug, pk: old.id });
				} catch (e) {
					if (!(e instanceof ApiError && e.status === 404)) throw e;
				}
			}
			return result;
		});
	},
	async unsubscribe(ctx: { key: string }, { vendorId, resource: slug }) {
		return admin(async () => {
			try {
				if ((await owned(ctx.key, slug)).some((h) => String(h.id) === vendorId))
					await send(ctx.key, 'webhooks.delete', { slug, pk: vendorId });
			} catch (e) {
				if (!(e instanceof ApiError && e.status === 404)) throw e;
			}
		});
	},
};
type Result = BeforeHookResult<PlaneContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: PlaneContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: PlaneContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = PlanePlugin<PlanePluginOptions>['webhookHooks'];
export function protectHooks(hooks: SafeHooks | undefined): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(
								ctx: PlaneContext,
								request: WebhookRequest<Incoming>,
							) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(
										request.rawBody ?? request.payload,
										request.headers,
									);
									if (
										payload &&
										events[payload.kind] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: { ...request.headers },
											query: request.query,
											payload,
										});
										const args = { ...request };
										transformed.set(args, next.args.payload);
										return { ...next, args };
									}
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
