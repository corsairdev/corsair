import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { PodiumContext } from '../index';
import { maskPodiumOutput } from '../privacy';

const uid = z.uuid();
const object = z.looseObject({});
const location = z.looseObject({ uid });
const routingFields = z.looseObject({
	locationUid: uid.nullish(),
	location: location.nullish(),
	locations: z.array(location).nullish(),
});
const contactState = z.looseObject({ organization: location.nullish() });
const contactChange = z.looseObject({
	before: contactState.nullish(),
	after: contactState.nullish(),
});
const eventEnvelope = z.looseObject({
	data: object,
	metadata: z.looseObject({ event_type: z.string(), version: z.string() }),
});

function header(headers: RawWebhookRequest['headers'], wanted: string) {
	const items = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === wanted,
	);
	return items.length === 1 && typeof items[0]?.[1] === 'string'
		? items[0][1]
		: undefined;
}

export function matchPodium(request: RawWebhookRequest) {
	return Boolean(header(request.headers, 'podium-signature'));
}

function scopeOf(payload: z.infer<typeof eventEnvelope>) {
	if (payload.metadata.event_type.startsWith('contact.')) {
		const result = contactChange.safeParse(payload.data);
		if (!result.success) return undefined;
		const before = result.data.before?.organization?.uid;
		const after = result.data.after?.organization?.uid;
		return before && after && before !== after ? undefined : (after ?? before);
	}
	const result = routingFields.safeParse(payload.data);
	if (!result.success) return undefined;
	const { locationUid, location: locationRef, locations } = result.data;
	const candidates = new Set(
		[
			locationUid,
			locationRef?.uid,
			...(locations ?? []).map((item) => item.uid),
		].filter(Boolean),
	);
	return candidates.size === 1 ? candidates.values().next().value : undefined;
}

export function matchPodiumTenant(request: RawWebhookRequest) {
	const parsed = eventEnvelope.safeParse(readBodyRecord(request));
	const externalId = parsed.success ? scopeOf(parsed.data) : undefined;
	return externalId ? { linkType: 'webhook_scope_uid', externalId } : null;
}

function verified(request: WebhookRequest, secret: string) {
	const signature = header(request.headers, 'podium-signature');
	const timestamp = header(request.headers, 'podium-timestamp');
	if (
		!signature ||
		!/^[a-f0-9]{64}$/i.test(signature) ||
		!timestamp ||
		!/^\d{13}$/.test(timestamp) ||
		Math.abs(Date.now() - Number(timestamp)) > 300_000 ||
		request.rawBody === undefined
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(timestamp + '.' + request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

const signingConfig = z.object({ scope: uid, secret: z.string().min(1) });
function readConfig(key: string | undefined) {
	try {
		return signingConfig.parse(JSON.parse(key ?? '{}'));
	} catch {
		return undefined;
	}
}

function event<const T extends string>(group: T, actions: string[]) {
	const kinds = z.enum(actions.map((action) => group + '.' + action));
	const schema = eventEnvelope.extend({
		metadata: eventEnvelope.shape.metadata.extend({ event_type: kinds }),
	});
	type Event = z.infer<typeof schema>;
	const handler: CorsairWebhook<PodiumContext, Event, Event> = {
		match: (request) => {
			const meta = eventEnvelope.shape.metadata.safeParse(
				readBodyRecord(request)?.metadata,
			);
			return meta.success && kinds.safeParse(meta.data.event_type).success;
		},
		handler: async (ctx, request) => {
			const payload = schema.safeParse(request.payload);
			if (!payload.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Podium webhook payload',
				};
			if (!request.hubVerified) {
				const credentials = readConfig(ctx.key);
				if (
					!credentials ||
					credentials.scope !== scopeOf(payload.data) ||
					!verified(request, credentials.secret)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Podium webhook signature or scope',
					};
			}
			return {
				success: true,
				data: schema.parse(maskPodiumOutput(payload.data)),
			};
		},
	};
	return { handler, schema };
}

const contact = event('contact', [
	'created',
	'deleted',
	'merged',
	'unchanged',
	'updated',
]);
const message = event('message', ['failed', 'received', 'sent']);
const invoice = event('invoice', [
	'created',
	'disabled',
	'marked_as_paid',
	'payment_created',
	'payment_failed',
	'payment_succeeded',
	'refund_created',
	'refund_failed',
]);
const review = event('review', [
	'created',
	'updated',
	'invite_link_created',
	'invite_link_updated',
	'response_created',
	'response_updated',
]);
const call = event('call', [
	'completed',
	'missed',
	'received',
	'voicemail_left',
]);

export const podiumWebhooks = {
	contacts: { changed: contact.handler },
	messages: { delivery: message.handler },
	invoices: { changed: invoice.handler },
	reviews: { changed: review.handler },
	calls: { changed: call.handler },
};
export const podiumWebhookSchemas = {
	'contacts.changed': { response: contact.schema },
	'messages.delivery': { response: message.schema },
	'invoices.changed': { response: invoice.schema },
	'reviews.changed': { response: review.schema },
	'calls.changed': { response: call.schema },
};
