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
	OpenProjectContext,
	OpenProjectPlugin,
	OpenProjectPluginOptions,
} from '../index';

const events = {
	'work_package:created': 'workPackage.created',
	'work_package:updated': 'workPackage.updated',
	'work_package_comment:comment': 'workPackageComment.comment',
	'work_package_comment:internal_comment': 'workPackageComment.internalComment',
	'time_entry:created': 'timeEntry.created',
	'project:created': 'project.created',
	'project:updated': 'project.updated',
	'attachment:created': 'attachment.created',
} as const;
type Event = keyof typeof events;
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

const record = z
	.object({
		id: maybeId,
		_links: z
			.object({
				workPackage: z.object({ href: z.string().nullish() }).nullish(),
				container: z.object({ href: z.string().nullish() }).nullish(),
			})
			.nullish(),
		lockVersion: maybeId,
		updatedAt: z.string().nullish(),
	})
	.nullish();
const incoming = z.object({
	action: z.string(),
	work_package: record,
	activity: record,
	project: record,
	attachment: record,
	time_entry: record,
	actor: record,
});
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	id: maybeId,
	lockVersion: maybeId,
	updatedAt: z.string().nullish(),
	actorId: maybeId,
	workPackageId: maybeId,
});
type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// The selected operation validates this dynamic value at runtime.
export function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.action)) return;
		// An event can carry its parent record too, such as an attachment and its
		// work package. The action names the record the event is about.
		const subject = v.action.split(':')[0];
		const item =
			(subject === 'attachment' ? v.attachment : undefined) ??
			(subject === 'time_entry' ? v.time_entry : undefined) ??
			(subject === 'project' ? v.project : undefined) ??
			v.work_package ??
			v.activity ??
			v.project ??
			v.attachment ??
			v.time_entry;
		if (!item) return;
		return normalized.parse({
			kind: v.action as Event,
			id: item.id,
			lockVersion: item.lockVersion,
			updatedAt: item.updatedAt,
			actorId: v.actor?.id,
			workPackageId: (
				item._links?.workPackage?.href ?? item._links?.container?.href
			)?.match(/\/work_packages\/([^/?#]+)/)?.[1],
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

	const digest = /^sha1=([0-9a-f]{40})$/.exec(
		header(headers, 'x-op-signature') ?? '',
	)?.[1];
	if (!digest || !rawBody || !secret?.trim()) return false;
	return (
		timingSafeEqual(
			Buffer.from(digest, 'hex'),
			createHmac('sha1', secret).update(rawBody).digest(),
		) && !!parse(rawBody)
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req.headers, 'x-op-signature') && parse(req.body));
}
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<OpenProjectContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid OpenProject signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid OpenProject event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	workPackage: {
		created: receive('work_package:created'),
		updated: receive('work_package:updated'),
	},
	workPackageComment: {
		comment: receive('work_package_comment:comment'),
		internalComment: receive('work_package_comment:internal_comment'),
	},
	timeEntry: { created: receive('time_entry:created') },
	project: {
		created: receive('project:created'),
		updated: receive('project:updated'),
	},
	attachment: { created: receive('attachment:created') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: incoming.extend({ action: z.literal(event) }),
			response: normalized,
			description:
				'Signed OpenProject ' + event.replaceAll('_', ' ') + ' notification.',
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},
};
type Result = BeforeHookResult<OpenProjectContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: OpenProjectContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: OpenProjectContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = OpenProjectPlugin<OpenProjectPluginOptions>['webhookHooks'];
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
								ctx: OpenProjectContext,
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
