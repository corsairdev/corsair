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
import type {
	MauticContext,
	MauticPlugin,
	MauticPluginOptions,
} from '../index';

/** Vendor event name to its place in this plugin's webhook tree. */
const events = {
	'mautic.lead_post_save_new': 'contact.identified',
	'mautic.lead_post_save_update': 'contact.updated',
	'mautic.lead_points_change': 'contact.pointsChanged',
	'mautic.lead_post_delete': 'contact.deleted',
	'mautic.lead_channel_subscription_changed': 'contact.subscriptionChanged',
	'mautic.lead_company_change': 'contact.companyChanged',
	'mautic.lead_list_change': 'contact.segmentChanged',
	'mautic.company_post_save': 'company.saved',
	'mautic.company_soft_delete': 'company.markedForDeletion',
	'mautic.company_post_delete': 'company.deleted',
	'mautic.email_on_send': 'email.sent',
	'mautic.email_on_open': 'email.opened',
	'mautic.form_on_submit': 'form.submitted',
	'mautic.page_on_hit': 'page.visited',
	'mautic.sms_on_send': 'sms.sent',
} as const;
type Event = keyof typeof events;
const descriptions: Record<Event, string> = {
	'mautic.lead_post_save_new': 'A visitor became a known contact.',
	'mautic.lead_post_save_update': 'A contact changed.',
	'mautic.lead_points_change': "A contact's points changed.",
	'mautic.lead_post_delete': 'A contact was deleted.',
	'mautic.lead_channel_subscription_changed':
		'A contact opted in or out of a channel, such as email.',
	'mautic.lead_company_change': 'A contact joined or left a company.',
	'mautic.lead_list_change': 'A contact joined or left a segment.',
	'mautic.company_post_save': 'A company was created or changed.',
	'mautic.company_soft_delete': 'A company was marked for deletion.',
	'mautic.company_post_delete': 'A company was deleted.',
	'mautic.email_on_send': 'An email went out to a contact.',
	'mautic.email_on_open':
		'An email was opened. Mail programs can trigger this by themselves.',
	'mautic.form_on_submit': 'Someone submitted a form.',
	'mautic.page_on_hit': 'Someone viewed a page.',
	'mautic.sms_on_send': 'A text message went out to a contact.',
};

const id = z.union([z.string(), z.number()]);
const numeric = z.union([z.number(), z.string()]);
const record = z.object({ id: id.nullish() }).nullish();
const row = z.object({
	id: id.nullish(),
	contact: record,
	company: record,
	segment: record,
	email: record,
	smsId: id.nullish(),
	stat: z.object({ email: record, lead: record }).nullish(),
	submission: z
		.object({ id: id.nullish(), form: record, lead: record })
		.nullish(),
	hit: z.object({ id: id.nullish(), lead: record, page: record }).nullish(),
	points: z
		.object({ old_points: numeric.nullish(), new_points: numeric.nullish() })
		.nullish(),
	channel: z.string().nullish(),
	old_status: z.string().nullish(),
	new_status: z.string().nullish(),
	action: z.string().nullish(),
	added: z.boolean().nullish(),
	timestamp: z.string().nullish(),
});
// What the vendor sends, as far as this plugin reads it.
const incoming = z.record(z.string(), z.array(row));
// What a hook receives: IDs to look the record up with, and no personal data.
const delivery = z.object({
	/** The first event of the message. With queued delivery others can follow in items. */
	event: z.enum(Object.keys(events) as Event[]),
	items: z.array(
		z.object({
			event: z.string(),
			contactId: id.nullish(),
			companyId: id.nullish(),
			segmentId: id.nullish(),
			emailId: id.nullish(),
			smsId: id.nullish(),
			formId: id.nullish(),
			submissionId: id.nullish(),
			pageId: id.nullish(),
			visitId: id.nullish(),
			oldPoints: numeric.nullish(),
			newPoints: numeric.nullish(),
			channel: z.string().nullish(),
			oldStatus: z.string().nullish(),
			newStatus: z.string().nullish(),
			/** Whether the contact joined (added) or left (removed). */
			change: z.string().nullish(),
			timestamp: z.string().nullish(),
		}),
	),
});
type Incoming = z.input<typeof incoming>;
type Delivery = z.output<typeof delivery>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}

// A direct delivery supplies the raw text, while Hub can supply a parsed body.
// The body is whatever was sent. The schemas read it field by field.
function parse(body: unknown, headers: RawWebhookRequest['headers']) {
	try {
		const message = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const known = Object.entries(message).filter(([name]) =>
			Object.hasOwn(events, name),
		);
		if (!known.length) return undefined;
		return delivery.parse({
			event: known[0]?.[0],
			items: known.flatMap(([event, rows]) =>
				rows.map((v) => ({
					event,
					contactId:
						v.contact?.id ??
						v.submission?.lead?.id ??
						v.hit?.lead?.id ??
						v.stat?.lead?.id ??
						(event === 'mautic.lead_post_delete' ? v.id : undefined),
					companyId:
						v.company?.id ??
						(event.startsWith('mautic.company_') ? v.id : undefined),
					segmentId: v.segment?.id,
					emailId: v.email?.id ?? v.stat?.email?.id,
					smsId: v.smsId,
					formId: v.submission?.form?.id,
					submissionId: v.submission?.id,
					pageId: v.hit?.page?.id,
					visitId: v.hit?.id,
					oldPoints: v.points?.old_points,
					newPoints: v.points?.new_points,
					channel: v.channel,
					oldStatus: v.old_status,
					newStatus: v.new_status,
					change:
						v.action ??
						(v.added == null ? undefined : v.added ? 'added' : 'removed'),
					timestamp: v.timestamp,
				})),
			),
		});
	} catch {
		return undefined;
	}
}

/** Compares bytes, since an odd character can make equal texts differ in length. */
function sameText(sent: string, expected: string) {
	const [a, b] = [Buffer.from(sent), Buffer.from(expected)];
	return a.length === b.length && timingSafeEqual(a, b);
}

function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const sent = header(request.headers, 'webhook-signature');
	if (!secret?.trim() || !request.rawBody || !sent) return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest('base64');
	return sameText(sent, expected);
}

export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'webhook-signature') &&
			parse(request.body, request.headers),
	);
}

// Remembers what a before hook changed, so the handler doesn't parse the original again.
const changed = new WeakMap<WebhookRequest, Delivery>();

function receive(
	event: (typeof events)[Event],
): CorsairWebhook<MauticContext, Incoming, Delivery> {
	return {
		match: (request) => {
			const kind =
				match(request) && parse(request.body, request.headers)?.event;
			return Boolean(kind) && events[kind as Event] === event;
		},
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'The Mautic signature is missing or wrong',
				};
			const data = changed.has(request)
				? delivery.safeParse(changed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || events[data.event] !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'The body is not this Mautic event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	contact: {
		identified: receive('contact.identified'),
		updated: receive('contact.updated'),
		pointsChanged: receive('contact.pointsChanged'),
		deleted: receive('contact.deleted'),
		subscriptionChanged: receive('contact.subscriptionChanged'),
		companyChanged: receive('contact.companyChanged'),
		segmentChanged: receive('contact.segmentChanged'),
	},
	company: {
		saved: receive('company.saved'),
		markedForDeletion: receive('company.markedForDeletion'),
		deleted: receive('company.deleted'),
	},
	email: { sent: receive('email.sent'), opened: receive('email.opened') },
	form: { submitted: receive('form.submitted') },
	page: { visited: receive('page.visited') },
	sms: { sent: receive('sms.sent') },
};

export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, path]) => [
		path,
		{
			// What the hooks receive. The vendor's own shape is `incoming`.
			payload: delivery.extend({ event: z.literal(name) }),
			response: delivery.extend({ event: z.literal(name) }),
			description: descriptions[name as Event],
		},
	]),
);

// A page visit fires for every view of a site, so it is only sent when chosen by hand.
// Soft deletion is documented, but Mautic's code offers no such trigger.
const triggers = Object.keys(events).filter(
	(name) =>
		!['mautic.page_on_hit', 'mautic.company_soft_delete'].includes(name),
);

const hook = z.object({ id, name: z.string().nullish() });
const hookList = z.object({
	total: numeric.nullish(),
	hooks: z.union([z.array(hook), z.record(z.string(), hook)]),
});

// Our webhooks carry this mark in their name, so nobody else's is ever touched.
const markOf = (target: string) =>
	`Corsair ${createHash('sha256').update(target).digest('hex').slice(0, 24)}`;

async function allWebhooks(key: string) {
	const found: z.output<typeof hook>[] = [];
	for (let start = 0; ; start += 100) {
		const reply = hookList.parse(
			await send(key, 'webhooks.list', { start, limit: 100 }),
		);
		const rows = Object.values(reply.hooks);
		found.push(...rows);
		if (rows.length < 100) return found;
	}
}

// IDs are small numbers, so after a change of server the same one can be somebody else's webhook.
const serverOf = (key: string) =>
	createHash('sha256')
		.update(String(JSON.parse(key).server))
		.digest('hex')
		.slice(0, 12);

/** The ID of our webhook, if this is the server it was made on. A new name doesn't matter. */
function idOn(key: string, vendorId: string | undefined) {
	const [id, server] = vendorId?.split('@') ?? [];
	return server === serverOf(key) ? id : undefined;
}

async function remove(key: string, vendorId: string | number) {
	try {
		await send(key, 'webhooks.delete', { id: vendorId });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

async function needsAccess<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'webhooks');
		throw error;
	}
}

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody, request.headers);
		return data ? events[data.event] : null;
	},
	async subscribe({ key }: { key: string }, { target, secret, current }) {
		return needsAccess(async () => {
			const mark = markOf(target);
			const all = await allWebhooks(key);
			const same = all.filter((row) => row.name === mark);
			// The webhook Hub knows moves to a new address in place, so nothing queued is lost.
			const known = idOn(key, current?.vendorId);
			const have = all.find((row) => String(row.id) === known) ?? same[0];
			const settings = {
				name: mark,
				webhookUrl: target,
				secret,
				triggers,
				isPublished: true,
			};
			// Saving again also repairs a changed secret or a webhook that was switched off.
			const saved = z
				.object({ hook })
				.parse(
					have
						? await send(key, 'webhooks.update', { id: have.id, ...settings })
						: await send(key, 'webhooks.create', settings),
				);
			const savedId = String(saved.hook.id);
			for (const row of same)
				if (String(row.id) !== savedId) await remove(key, row.id);
			return { vendorId: `${savedId}@${serverOf(key)}` };
		});
	},
	async unsubscribe({ key }: { key: string }, { vendorId }) {
		const known = idOn(key, vendorId);
		// Another server's webhook is out of reach with these credentials.
		if (known) await needsAccess(() => remove(key, known));
	},
};

type Before = BeforeHookResult<MauticContext, WebhookRequest<Delivery>>;
type SafeHook = {
	before?: (
		ctx: MauticContext,
		request: WebhookRequest<Delivery>,
	) => Before | Promise<Before>;
	after?: (
		ctx: MauticContext,
		response: WebhookResponse<Delivery>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};

/** Runs a before hook only after the delivery has proved where it came from. */
export function protectHooks(
	hooks: SafeHooks | undefined,
): MauticPlugin<MauticPluginOptions>['webhookHooks'] {
	if (!hooks) return hooks;
	const guard = (path: string, hook: SafeHook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: MauticContext, request: WebhookRequest<Incoming>) {
				const proven = request.hubVerified === true || verify(request, ctx.key);
				const payload = proven
					? parse(request.rawBody ?? request.payload, request.headers)
					: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, next.args.payload);
				return { ...next, args };
			},
		};
	};
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => [
					action,
					guard(`${group}.${action}`, hook),
				]),
			),
		]),
		// The guarded hooks keep the shape the caller passed in.
	) as MauticPlugin<MauticPluginOptions>['webhookHooks'];
}
