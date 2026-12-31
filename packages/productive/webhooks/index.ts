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
import { send, sendRaw } from '../client';

import type {
	ProductiveContext,
	ProductivePlugin,
	ProductivePluginOptions,
} from '../index';

const events = {
	tasks: 'task.changed',
	projects: 'project.changed',
	deals: 'deal.changed',
	budgets: 'budget.changed',
	invoices: 'invoice.changed',
	payments: 'payment.changed',
	time_entries: 'timeEntry.changed',
	bookings: 'booking.changed',
	expenses: 'expense.changed',
	people: 'person.changed',
	companies: 'company.changed',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	tasks:
		'A task was added, changed, or deleted. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	projects:
		'A project was added, changed, or deleted. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	deals:
		'A deal was added, changed, or deleted. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	budgets:
		'A budget was added, changed, or deleted. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	invoices:
		'An invoice was added, changed, or deleted. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	payments:
		'A payment was added, changed, or deleted. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	time_entries:
		'A time entry was added, changed, or deleted. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	bookings:
		'A booking was added, changed, or deleted. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	expenses:
		'An expense was added, changed, or deleted. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	people:
		'A person was added, changed, archived. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
	companies:
		'A company was added, changed, archived. deletedAt or archivedAt is set when it is gone. The delivery does not name the event.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

// Productive does not document the body. Two public integrations read the record from object.data:
// https://github.com/PipedreamHQ/pipedream/blob/master/components/productive_io/sources/common/webhook.mjs
const entry = z.looseObject({
	id: ref,
	type: z.string(),
	attributes: z
		.looseObject({
			budget: z.boolean().nullish().catch(undefined),
			created_at: maybeId,
			updated_at: maybeId,
			deleted_at: maybeId,
			archived_at: maybeId,
		})
		.nullish(),
});
const incoming = z.looseObject({ object: z.looseObject({ data: entry }) });
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	id: z.string(),
	createdAt: optionalId,
	updatedAt: optionalId,
	deletedAt: optionalId,
	archivedAt: optionalId,
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const record = v.object.data,
			at = record.attributes;
		// A budget is a deal with this flag.
		const type =
			record.type === 'deals' && at?.budget ? 'budgets' : record.type;
		if (!Object.hasOwn(events, type)) return;
		const kind = type as Event;
		return normalized.parse({
			kind,
			id: String(record.id),
			createdAt: at?.created_at,
			updatedAt: at?.updated_at,
			deletedAt: at?.deleted_at,
			archivedAt: at?.archived_at,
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

	// Retries come up to 48 hours later, and Productive does not say whether they get a new time. So the age is not checked.
	const given = /^t=(\d+)[,\s]+s=([a-f0-9]{64})$/i.exec(
		header(headers, 'productive-signature')?.trim() ?? '',
	);
	if (!rawBody || !given || !secret?.trim()) return false;
	// Each webhook has its own secret, so a connection holds several.
	return secret
		.trim()
		.split(/\s+/)
		.some((key) =>
			timingSafeEqual(
				Buffer.from(given[2]!, 'hex'),
				createHmac('sha256', key)
					.update(given[1] + '.' + rawBody)
					.digest(),
			),
		);
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'productive-signature') && parse(req.body),
	);
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<ProductiveContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body)?.kind === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!transformed.has(request) &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Productive signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Productive event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	task: { changed: receive('tasks') },
	project: { changed: receive('projects') },
	deal: { changed: receive('deals') },
	budget: { changed: receive('budgets') },
	invoice: { changed: receive('invoices') },
	payment: { changed: receive('payments') },
	timeEntry: { changed: receive('time_entries') },
	booking: { changed: receive('bookings') },
	expense: { changed: receive('expenses') },
	person: { changed: receive('people') },
	company: { changed: receive('companies') },
};
// A before hook gets this flat record, never the delivery itself.
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: normalized.extend({ kind: z.literal(event as Event) }),
			response: normalized,
			description: about[event as Event],
		},
	]),
);
// Productive has one webhook for each event. The numbers are not in its reference either, and come from
// https://github.com/emplio-app/emplio/blob/main/backend/src/integrations/own/productive/triggers.ts
const eventIds = [
	1, 24, 25, 2, 14, 15, 3, 12, 13, 4, 16, 20, 5, 10, 11, 7, 8, 9, 17, 18, 19,
	21, 22, 23, 26, 27, 28, 29, 30, 31, 32, 33, 34,
];
const saved = z.object({
	id: ref,
	attributes: z.looseObject({
		name: z.string().nullish(),
		event_id: ref,
		target_url: z.string(),
		signature_token: z.string().nullish(),
		deactivated_at: z.string().nullish(),
	}),
});
type Saved = z.output<typeof saved>;
// The saved ID says which organization and address the webhooks were made for. After a reconnect to another company the same numbers mean something else.
const mark = (organizationId: string, target: string) =>
	organizationId +
	':' +
	createHash('sha256').update(target).digest('hex').slice(0, 16) +
	':';
const idsFor = (key: string, vendorId: string) =>
	vendorId.startsWith(
		(JSON.parse(key) as { organizationId: string }).organizationId + ':',
	)
		? vendorId.split(':')[2]!.split(',').filter(Boolean)
		: [];
// Anything can be thrown, so it is unknown until it is checked.
const gone = (e: unknown) => {
	if (e instanceof ApiError && e.status === 404) return null;
	throw e;
};
async function owned(key: string, wanted: (hook: Saved) => boolean) {
	const found: Saved[] = [];
	// Each operation has its own arguments, checked by its schema before this. Here only names matter.
	let args: Record<string, unknown> = { pageSize: 200, after: '' };
	for (let page = 0; page < 20; page++) {
		const list = z
			.looseObject({
				data: z.array(saved),
				links: z.looseObject({ next: z.string().nullish() }).nullish(),
			})
			.parse(await sendRaw(key, 'webhooks.list', args));
		found.push(...list.data.filter(wanted));
		if (!list.links?.next) break;
		args = { nextLink: list.links.next };
	}
	return found;
}
// Only owners and people with that permission can manage webhooks, and only on the Ultimate plan.
async function allowed<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (e) {
		if (e instanceof ApiError && e.status === 403)
			throw new WebhookSubscribeError(
				'needs_admin',
				undefined,
				'Productive did not allow this. Webhooks need the Ultimate plan and a user who may manage them.',
			);
		throw e;
	}
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},
	async subscribe(ctx: { key: string }, { target }) {
		return allowed(async () => {
			const have = await owned(
				ctx.key,
				(h) => h.attributes.target_url === target,
			);
			const kept = eventIds.map((event) =>
				have.find(
					(h) =>
						String(h.attributes.event_id) === String(event) &&
						h.attributes.signature_token,
				),
			);
			// Productive turns a webhook off after 12 failed deliveries.
			for (const hook of kept)
				if (hook?.attributes.deactivated_at)
					await send(ctx.key, 'webhooks.activate', { id: hook.id });
			const all: Saved[] = kept.filter((hook) => hook !== undefined);
			const made: Saved[] = [];
			try {
				for (const [i, event_id] of eventIds.entries()) {
					if (kept[i]) continue;
					const hook = z.looseObject({ data: saved }).parse(
						await sendRaw(ctx.key, 'webhooks.create', {
							body: {
								name: 'Corsair',
								event_id,
								target_url: target,
								type_id: 1,
							},
						}),
					).data;
					made.push(hook);
					if (!hook.attributes.signature_token)
						throw new Error('Productive did not return a signing secret.');
				}
			} catch (e) {
				// Working webhooks stay. Only the ones from this try go.
				await Promise.allSettled(
					made.map((hook) => send(ctx.key, 'webhooks.remove', { id: hook.id })),
				);
				throw e;
			}
			// Leftovers of an earlier setup: doubles, and ones whose secret nobody knows any more. Only our own, by name and event.
			// The new set stands already, so one that can't be removed now waits for the next setup.
			const ours = have.filter(
				(hook) =>
					!kept.includes(hook) &&
					hook.attributes.name === 'Corsair' &&
					eventIds.some(
						(event) => String(event) === String(hook.attributes.event_id),
					),
			);
			await Promise.allSettled(
				ours.map((hook) => send(ctx.key, 'webhooks.remove', { id: hook.id })),
			);
			all.push(...made);
			const keys = all.map((hook) => hook.attributes.signature_token);
			return {
				vendorId:
					mark(
						(JSON.parse(ctx.key) as { organizationId: string }).organizationId,
						target,
					) + all.map((hook) => hook.id).join(','),
				secret: keys.join(' '),
			};
		});
	},
	async unsubscribe(ctx: { key: string }, { vendorId }) {
		await allowed(async () => {
			for (const id of idsFor(ctx.key, vendorId)) {
				const found = await sendRaw(ctx.key, 'webhooks.get', { id }).catch(
					gone,
				);
				// Someone may have pointed it at another tool since. Only an address that is still ours goes.
				const address =
					found === null
						? undefined
						: z.looseObject({ data: saved }).parse(found).data.attributes
								.target_url;
				if (
					address &&
					vendorId.startsWith(mark(vendorId.split(':')[0]!, address))
				)
					await send(ctx.key, 'webhooks.remove', { id }).catch(gone);
			}
		});
	},
};
type Result = BeforeHookResult<ProductiveContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: ProductiveContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: ProductiveContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = ProductivePlugin<ProductivePluginOptions>['webhookHooks'];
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
								ctx: ProductiveContext,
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
											headers: {},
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
