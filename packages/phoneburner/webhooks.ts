import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { Unchecked } from './client';
import type { PhoneburnerContext, PhoneburnerPluginOptions } from './index';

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
	'calls.ended': 'call.ended',
	'calls.transcribed': 'transcript.available',
	'contacts.displayed': 'contact.displayed',
	'contacts.optedOut': 'contact.opted_out',
	'contacts.activity': 'contact.activity',
	'messages.received': 'sms.received',
	'messages.sent': 'sms.sent',
	'messages.delivered': 'sms.delivered',
	'messages.failed': 'sms.failed',
} as const;
const about: Record<Event, string> = {
	'calls.ended':
		'A member chose a result for a call. A changed result comes again with a new deliveryId: the latest at counts. If the account sends skipped contacts too, their disposition starts with Skipped and nobody was called.',
	'calls.transcribed':
		'The transcript and summary of a call are ready. Read them with calls.getTranscript.',
	'contacts.displayed':
		'The dialer shows a contact to the member, before it calls.',
	'contacts.optedOut':
		'A contact unsubscribed from email, or texted a stop word. PhoneBurner sends the same record for both, so read the contact to see which. Nothing in it tells a repeated delivery from a new one.',
	'contacts.activity':
		'Something you chose happened with a contact, such as an opened email. Nothing in it marks a repeated delivery except the time and the contact.',
	'messages.received': 'Someone sent a text message to the account.',
	'messages.sent': 'A member sent a text message.',
	'messages.delivered': 'A text message arrived.',
	'messages.failed': 'A text message could not be delivered.',
};
const describe = (event: Event) => about[event];
const id = z.union([z.number(), z.string()]);
const contact = z.looseObject({
	user_id: id.nullish(),
	id: id.nullish(),
	test: z.boolean().nullish(),
});
const record = z.looseObject({
	event: z
		.union([
			z.string(),
			z.looseObject({
				activity_code: z.string(),
				timestamp: z.string().nullish(),
			}),
		])
		.nullish(),
	event_id: z.string().nullish(),
	timestamp: z.string().nullish(),
	delivery_id: z.string().nullish(),
	dispositioned_at: z.string().nullish(),
	status: z.string().nullish(),
	test: z.boolean().nullish(),
	call_id: id.nullish(),
	ds_id: id.nullish(),
	transcript_id: z.string().nullish(),
	contact_user_id: id.nullish(),
	contact: contact.nullish(),
	contacts: z.array(contact).nullish(),
	contact_number: z.string().nullish(),
	message: z
		.looseObject({
			id: id.nullish(),
			thread_id: id.nullish(),
			text: z.string().nullish(),
			media_count: z.number().nullish(),
		})
		.nullish(),
});
// An opt-out is a list that holds the one contact.
const payload = z.union([z.array(contact).min(1), record]);
const response = z.object({
	event: z.string(),
	deliveryId: z
		.string()
		.optional()
		.describe(
			'The same when PhoneBurner sends an event again. Calls and texts have one.',
		),
	at: z.string().optional(),
	callId: z.string().optional(),
	dialSessionId: z.string().optional(),
	transcriptId: z.string().optional(),
	contactIds: z.array(z.string()).describe('Contacts, for contacts.get.'),
	disposition: z.string().optional().describe('The result of the call.'),
	activity: z
		.string()
		.optional()
		.describe('The kind of activity, such as dial.'),
	message: z
		.object({
			id: z.string().optional(),
			threadId: z.string().optional(),
			from: z.string().optional(),
			text: z.string().optional(),
			mediaCount: z.number().optional(),
		})
		.optional()
		.describe('Only for a text message that came in.'),
});
const typeOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	if (!found) return;
	// Send Example Payload in PhoneBurner. It can name a real contact.
	if (Array.isArray(found) ? found.some((c) => c.test) : found.test) return;
	if (Array.isArray(found))
		return found.some((c) => c.user_id != null)
			? 'contact.opted_out'
			: undefined;
	if (typeof found.event === 'string') return found.event;
	if (found.event) return 'contact.activity';
	if (found.delivery_id && found.call_id != null) return 'call.ended';
	return found.contact_user_id != null && found.call_id == null
		? 'contact.displayed'
		: undefined;
};
const text = (value?: string | number | null) =>
	value === null || value === undefined ? undefined : String(value);
const dataOf = (headers: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	const event = typeOf(headers, body);
	if (!found || !event) return;
	const ids = (
		list: { user_id?: string | number | null; id?: string | number | null }[],
	) => list.flatMap((c) => text(c.user_id ?? c.id) ?? []);
	if (Array.isArray(found)) return { event, contactIds: ids(found) };
	const activity = typeof found.event === 'object' ? found.event : undefined;
	return {
		event,
		deliveryId: found.delivery_id ?? found.event_id ?? undefined,
		at:
			found.dispositioned_at ??
			found.timestamp ??
			activity?.timestamp ??
			undefined,
		callId: text(found.call_id),
		dialSessionId: text(found.ds_id),
		transcriptId: found.transcript_id ?? undefined,
		contactIds: ids([
			...(found.contact ? [found.contact] : []),
			...(found.contacts ?? []),
			{ user_id: found.contact_user_id },
		]),
		disposition:
			event === 'call.ended' ? (found.status ?? undefined) : undefined,
		activity: activity?.activity_code,
		// Nobody could answer a message without its text and its sender.
		message:
			event === 'sms.received'
				? {
						id: text(found.message?.id),
						threadId: text(found.message?.thread_id),
						from: found.contact_number ?? undefined,
						text: found.message?.text ?? undefined,
						mediaCount: found.message?.media_count ?? undefined,
					}
				: undefined,
	};
};
const fromVendor = (headers: Headers) =>
	header(headers, 'x-pb-signature') !== undefined;

function verify({ headers, rawBody }: Delivery, secret: string) {
	const signature = /^sha256=([0-9a-f]{64})$/i.exec(
		header(headers, 'x-pb-signature')?.trim() ?? '',
	)?.[1];
	if (!secret || rawBody === undefined || !signature) return false;
	return timingSafeEqual(
		Buffer.from(signature, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}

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
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<PhoneburnerContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid PhoneBurner signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid PhoneBurner event',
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
	calls: { ended: hook('calls.ended'), transcribed: hook('calls.transcribed') },
	contacts: {
		displayed: hook('contacts.displayed'),
		optedOut: hook('contacts.optedOut'),
		activity: hook('contacts.activity'),
	},
	messages: {
		received: hook('messages.received'),
		sent: hook('messages.sent'),
		delivered: hook('messages.delivered'),
		failed: hook('messages.failed'),
	},
};

type Hooks = PhoneburnerPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<NonNullable<NonNullable<Hooks>['calls']>['ended']>;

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
