import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedValue } from '../client';
import type { FavroContext } from '../index';

const id = z.string().min(1).max(256);
const payloadId = z.string().regex(/^[A-Za-z0-9+/]{8,128}={0,2}$/);
const base = z.object({ payloadId });
const ping = base.extend({
	action: z.literal('ping'),
	hookId: id,
	hook: z.object({ url: z.url({ protocol: /^https$/ }) }),
});
const cardRef = z.object({
	cardId: id,
	organizationId: id,
	widgetCommonId: id.optional(),
	columnId: id.optional(),
});
const commentRef = z.object({ commentId: id, organizationId: id });
const cardPayload = base.extend({
	action: z.enum(['created', 'committed', 'moved', 'updated', 'deleted']),
	card: cardRef,
	comment: z.never().optional(),
});
const commentPayload = base.extend({
	action: z.enum(['created', 'updated', 'deleted']),
	card: cardRef,
	comment: commentRef,
});
const payload = z.union([ping, commentPayload, cardPayload]);

function parse(value: unknown) {
	if (typeof value === 'string') {
		try {
			return payload.safeParse(JSON.parse(value));
		} catch {
			return payload.safeParse(undefined);
		}
	}
	return payload.safeParse(value);
}

function signature(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'x-favro-webhook',
	);
	return entries.length === 1 && typeof entries[0]?.[1] === 'string'
		? entries[0][1]
		: undefined;
}

export function verifiesFavro(
	id: string,
	url: string,
	given: string,
	key: string,
) {
	if (!key || !/^[A-Za-z0-9+/]{27}=$/.test(given)) return false;
	const received = Buffer.from(given, 'base64');
	const expected = createHmac('sha1', key)
		.update(id + url, 'utf8')
		.digest();
	return (
		received.length === expected.length && timingSafeEqual(received, expected)
	);
}

export function matchFavroWebhook(request: RawWebhookRequest) {
	return Boolean(signature(request.headers)) && parse(request.body).success;
}

export function matchFavroTenant(request: RawWebhookRequest) {
	const parsed = parse(request.body);
	if (!parsed.success) return null;
	const event = parsed.data;
	return event.action === 'ping'
		? { linkType: 'callback_url', externalId: event.hook.url }
		: { linkType: 'organization_id', externalId: event.card.organizationId };
}

type Event = z.infer<typeof payload>;
type Kind = 'ping' | 'card' | 'comment';

function matches(event: Event, kind: Kind, action: Event['action']) {
	return (
		event.action === action &&
		(kind === 'ping' ||
			(kind === 'comment'
				? 'comment' in event && !!event.comment
				: !('comment' in event)))
	);
}

function handler(
	kind: Kind,
	action: Event['action'],
): CorsairWebhook<FavroContext, unknown, Event> {
	return {
		match: (request) => {
			const event = parse(request.body);
			return event.success && matches(event.data, kind, action);
		},
		handler: async (ctx, request) => {
			const parsed = parse(request.rawBody ?? request.payload);
			if (!parsed.success || !matches(parsed.data, kind, action)) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Favro webhook event',
				};
			}
			const event = parsed.data;
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
			const url =
				(await storedValue(() => ctx.keys?.get_callback_url?.())) ||
				local?.callbackUrl;
			const signed = signature(request.headers);
			const organization =
				event.action === 'ping'
					? undefined
					: (await storedValue(() => ctx.keys?.get_organization_id?.())) ||
						local?.organizationId;
			const validAccount =
				event.action === 'ping'
					? event.hook.url === url
					: !!organization &&
						event.card.organizationId === organization &&
						(!('comment' in event) ||
							!event.comment ||
							event.comment.organizationId === organization);
			if (
				!validAccount ||
				!url ||
				!signed ||
				!verifiesFavro(event.payloadId, url, signed, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Favro webhook signature or account',
				};
			const data =
				event.action === 'ping'
					? { ...event, hook: { url: '[REDACTED]' } }
					: event;
			return { success: true, statusCode: 200, data };
		},
	};
}

export const favroWebhooks = {
	subscriptions: { ping: handler('ping', 'ping') },
	cards: {
		created: handler('card', 'created'),
		committed: handler('card', 'committed'),
		moved: handler('card', 'moved'),
		updated: handler('card', 'updated'),
		deleted: handler('card', 'deleted'),
	},
	comments: {
		created: handler('comment', 'created'),
		updated: handler('comment', 'updated'),
		deleted: handler('comment', 'deleted'),
	},
};

const pingResult = ping.extend({ hook: z.object({ url: z.string() }) });
export const favroWebhookSchemas = {
	'subscriptions.ping': {
		payload: pingResult,
		description:
			'A callback verification ping sent when registering a webhook.',
	},
	'cards.created': {
		payload: cardPayload.extend({ action: z.literal('created') }),
		description: 'Identifiers for a newly created card.',
	},
	'cards.committed': {
		payload: cardPayload.extend({ action: z.literal('committed') }),
		description: 'Identifiers for a card committed to a board.',
	},
	'cards.moved': {
		payload: cardPayload.extend({ action: z.literal('moved') }),
		description: 'Identifiers for a card moved within the workspace.',
	},
	'cards.updated': {
		payload: cardPayload.extend({ action: z.literal('updated') }),
		description: 'Identifiers for a card changed in the workspace.',
	},
	'cards.deleted': {
		payload: cardPayload.extend({ action: z.literal('deleted') }),
		description: 'Identifiers for a deleted card.',
	},
	'comments.created': {
		payload: commentPayload.extend({ action: z.literal('created') }),
		description: 'Identifiers for a new card comment.',
	},
	'comments.updated': {
		payload: commentPayload.extend({ action: z.literal('updated') }),
		description: 'Identifiers for a revised card comment.',
	},
	'comments.deleted': {
		payload: commentPayload.extend({ action: z.literal('deleted') }),
		description: 'Identifiers for a deleted card comment.',
	},
};
