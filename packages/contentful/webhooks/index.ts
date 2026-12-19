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
import type { ContentfulContext, ContentfulPluginOptions } from '../index';

type Headers = RawWebhookRequest['headers'];

const ref = z.object({ sys: z.object({ id: z.string().min(1) }) });
const event = z.object({
	sys: z.object({
		id: z.string().min(1),
		type: z.string(),
		space: ref,
		environment: ref.optional(),
		version: z.number().optional(),
	}),
});
function identify(headers: Headers, data: z.infer<typeof event>) {
	const topic = header(headers, 'x-contentful-topic');
	if (!topic) return;
	const [, kind, action] = topic.split('.');
	if (
		data.sys.type === kind ||
		((action === 'delete' ||
			(action === 'unpublish' && (kind === 'Entry' || kind === 'Asset'))) &&
			data.sys.type === 'Deleted' + kind)
	)
		return topic;
}

type Event = z.infer<typeof event>;
const paths = {
	'ContentManagement.Entry.create': 'entries.created',
	'ContentManagement.Entry.save': 'entries.saved',
	'ContentManagement.Entry.publish': 'entries.published',
	'ContentManagement.Entry.unpublish': 'entries.unpublished',
	'ContentManagement.Entry.delete': 'entries.deleted',
	'ContentManagement.Entry.auto_save': 'entries.autoSaved',
	'ContentManagement.Entry.archive': 'entries.archived',
	'ContentManagement.Entry.unarchive': 'entries.unarchived',
	'ContentManagement.Asset.create': 'assets.created',
	'ContentManagement.Asset.save': 'assets.saved',
	'ContentManagement.Asset.publish': 'assets.published',
	'ContentManagement.Asset.unpublish': 'assets.unpublished',
	'ContentManagement.Asset.delete': 'assets.deleted',
	'ContentManagement.Asset.auto_save': 'assets.autoSaved',
	'ContentManagement.Asset.archive': 'assets.archived',
	'ContentManagement.Asset.unarchive': 'assets.unarchived',
	'ContentManagement.ContentType.create': 'contentTypes.created',
	'ContentManagement.ContentType.save': 'contentTypes.saved',
	'ContentManagement.ContentType.publish': 'contentTypes.published',
	'ContentManagement.ContentType.unpublish': 'contentTypes.unpublished',
	'ContentManagement.ContentType.delete': 'contentTypes.deleted',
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
	const signature = header(headers, 'x-contentful-signature');
	if (!secret?.trim() || !raw || !signature || !trigger(headers, parse(raw)))
		return false;

	if (
		!url ||
		!URL.canParse(url) ||
		!/^[0-9a-zA-Z+/=_-]{64}$/.test(secret) ||
		!/^[a-f0-9]{64}$/i.test(signature)
	)
		return false;
	const target = new URL(url);
	if (
		target.protocol !== 'https:' ||
		target.username ||
		target.password ||
		target.hash
	)
		return false;
	const stamp = header(headers, 'x-contentful-timestamp');
	if (
		!stamp ||
		!/^\d+$/.test(stamp) ||
		Math.abs(Date.now() - Number(stamp)) > 60000
	)
		return false;
	const names = header(headers, 'x-contentful-signed-headers')
		?.toLowerCase()
		.split(',')
		.map((name) => name.trim());
	if (
		!names ||
		names.length > 128 ||
		new Set(names).size !== names.length ||
		![
			'x-contentful-timestamp',
			'x-contentful-topic',
			'x-contentful-signed-headers',
		].every((name) => names.includes(name))
	)
		return false;
	const values: string[] = [];
	for (const name of names) {
		const value = header(headers, name);
		if (
			!/^[a-z0-9-]+$/.test(name) ||
			value === undefined ||
			/[\r\n]/.test(value)
		)
			return false;
		values.push(name + ':' + value.trim());
	}
	const path = encodeURI(
		target.pathname +
			(target.search ? '?' + encodeURIComponent(target.search.slice(1)) : ''),
	);
	const canonical = ['POST', path, values.join(';'), raw].join('\n');
	return timingSafeEqual(
		createHmac('sha256', secret).update(canonical).digest(),
		Buffer.from(signature, 'hex'),
	);
}
export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(
		header(headers, 'x-contentful-signature') && trigger(headers, parse(body)),
	);
}
export const contentfulWebhookContract = {
	verify: (request, secret) => verify(request, secret, request.url),
	eventName: ({ headers, rawBody }) => {
		const name = trigger(headers, parse(rawBody));
		return name ? paths[name] : null;
	},
} satisfies PluginWebhookContract;
const verified = new WeakSet<WebhookRequest>();
type Receiver = CorsairWebhook<ContentfulContext, Event, Event>;
function receiverUrl(ctx: ContentfulContext) {
	const url = ctx.options.webhookUrl;
	// Resolve against the tenant whose stored signing secret core selected.
	// Never build a verification target from request headers or query values.
	return typeof url === 'function' ? url(ctx.tenantId ?? 'default') : url;
}
function receiver(name: Trigger): Receiver {
	return {
		match: ({ headers, body }) => trigger(headers, parse(body)) === name,
		handler: async (ctx, request) => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key, receiverUrl(ctx))
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Contentful signature',
				};
			const data = parse(
				fromHook ? request.payload : (request.rawBody ?? request.payload),
			);
			if (!data || trigger(request.headers, data) !== name)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Contentful event',
				};
			return { success: true, data, statusCode: 200 };
		},
	};
}

export const webhooks = {
	entries: {
		created: receiver('ContentManagement.Entry.create'),
		saved: receiver('ContentManagement.Entry.save'),
		published: receiver('ContentManagement.Entry.publish'),
		unpublished: receiver('ContentManagement.Entry.unpublish'),
		deleted: receiver('ContentManagement.Entry.delete'),
		autoSaved: receiver('ContentManagement.Entry.auto_save'),
		archived: receiver('ContentManagement.Entry.archive'),
		unarchived: receiver('ContentManagement.Entry.unarchive'),
	},
	assets: {
		created: receiver('ContentManagement.Asset.create'),
		saved: receiver('ContentManagement.Asset.save'),
		published: receiver('ContentManagement.Asset.publish'),
		unpublished: receiver('ContentManagement.Asset.unpublish'),
		deleted: receiver('ContentManagement.Asset.delete'),
		autoSaved: receiver('ContentManagement.Asset.auto_save'),
		archived: receiver('ContentManagement.Asset.archive'),
		unarchived: receiver('ContentManagement.Asset.unarchive'),
	},
	contentTypes: {
		created: receiver('ContentManagement.ContentType.create'),
		saved: receiver('ContentManagement.ContentType.save'),
		published: receiver('ContentManagement.ContentType.publish'),
		unpublished: receiver('ContentManagement.ContentType.unpublish'),
		deleted: receiver('ContentManagement.ContentType.delete'),
	},
};
function schema(description: string) {
	return { payload: event, response: event, description };
}
export const schemas = {
	'entries.created': schema(
		'Receive a signed ContentManagement.Entry.create event with resource identifiers.',
	),
	'entries.saved': schema(
		'Receive a signed ContentManagement.Entry.save event with resource identifiers.',
	),
	'entries.published': schema(
		'Receive a signed ContentManagement.Entry.publish event with resource identifiers.',
	),
	'entries.unpublished': schema(
		'Receive a signed ContentManagement.Entry.unpublish event with resource identifiers.',
	),
	'entries.deleted': schema(
		'Receive a signed ContentManagement.Entry.delete event with resource identifiers.',
	),
	'entries.autoSaved': schema(
		'Receive a signed ContentManagement.Entry.auto_save event with resource identifiers.',
	),
	'entries.archived': schema(
		'Receive a signed ContentManagement.Entry.archive event with resource identifiers.',
	),
	'entries.unarchived': schema(
		'Receive a signed ContentManagement.Entry.unarchive event with resource identifiers.',
	),
	'assets.created': schema(
		'Receive a signed ContentManagement.Asset.create event with resource identifiers.',
	),
	'assets.saved': schema(
		'Receive a signed ContentManagement.Asset.save event with resource identifiers.',
	),
	'assets.published': schema(
		'Receive a signed ContentManagement.Asset.publish event with resource identifiers.',
	),
	'assets.unpublished': schema(
		'Receive a signed ContentManagement.Asset.unpublish event with resource identifiers.',
	),
	'assets.deleted': schema(
		'Receive a signed ContentManagement.Asset.delete event with resource identifiers.',
	),
	'assets.autoSaved': schema(
		'Receive a signed ContentManagement.Asset.auto_save event with resource identifiers.',
	),
	'assets.archived': schema(
		'Receive a signed ContentManagement.Asset.archive event with resource identifiers.',
	),
	'assets.unarchived': schema(
		'Receive a signed ContentManagement.Asset.unarchive event with resource identifiers.',
	),
	'contentTypes.created': schema(
		'Receive a signed ContentManagement.ContentType.create event with resource identifiers.',
	),
	'contentTypes.saved': schema(
		'Receive a signed ContentManagement.ContentType.save event with resource identifiers.',
	),
	'contentTypes.published': schema(
		'Receive a signed ContentManagement.ContentType.publish event with resource identifiers.',
	),
	'contentTypes.unpublished': schema(
		'Receive a signed ContentManagement.ContentType.unpublish event with resource identifiers.',
	),
	'contentTypes.deleted': schema(
		'Receive a signed ContentManagement.ContentType.delete event with resource identifiers.',
	),
};
type DeliveryResult<T> = BeforeHookResult<ContentfulContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<ContentfulContext, T, T>,
	hooks?: {
		before?: (
			ctx: ContentfulContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: ContentfulContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: ContentfulContext, args: WebhookRequest<T>) {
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
	hooks: ContentfulPluginOptions['webhookHooks'],
): ContentfulPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		entries: {
			created: guard(webhooks.entries.created, hooks.entries?.created),
			saved: guard(webhooks.entries.saved, hooks.entries?.saved),
			published: guard(webhooks.entries.published, hooks.entries?.published),
			unpublished: guard(
				webhooks.entries.unpublished,
				hooks.entries?.unpublished,
			),
			deleted: guard(webhooks.entries.deleted, hooks.entries?.deleted),
			autoSaved: guard(webhooks.entries.autoSaved, hooks.entries?.autoSaved),
			archived: guard(webhooks.entries.archived, hooks.entries?.archived),
			unarchived: guard(webhooks.entries.unarchived, hooks.entries?.unarchived),
		},
		assets: {
			created: guard(webhooks.assets.created, hooks.assets?.created),
			saved: guard(webhooks.assets.saved, hooks.assets?.saved),
			published: guard(webhooks.assets.published, hooks.assets?.published),
			unpublished: guard(
				webhooks.assets.unpublished,
				hooks.assets?.unpublished,
			),
			deleted: guard(webhooks.assets.deleted, hooks.assets?.deleted),
			autoSaved: guard(webhooks.assets.autoSaved, hooks.assets?.autoSaved),
			archived: guard(webhooks.assets.archived, hooks.assets?.archived),
			unarchived: guard(webhooks.assets.unarchived, hooks.assets?.unarchived),
		},
		contentTypes: {
			created: guard(
				webhooks.contentTypes.created,
				hooks.contentTypes?.created,
			),
			saved: guard(webhooks.contentTypes.saved, hooks.contentTypes?.saved),
			published: guard(
				webhooks.contentTypes.published,
				hooks.contentTypes?.published,
			),
			unpublished: guard(
				webhooks.contentTypes.unpublished,
				hooks.contentTypes?.unpublished,
			),
			deleted: guard(
				webhooks.contentTypes.deleted,
				hooks.contentTypes?.deleted,
			),
		},
	};
}
