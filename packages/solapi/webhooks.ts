import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { Unchecked } from './client';
import type { SolapiContext, SolapiPluginOptions } from './index';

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
	'messages.reported': 'SINGLE-REPORT',
	'groups.reported': 'GROUP-REPORT',
	'faxes.received': 'FAX-RECEIVE',
} as const;
const about: Record<Event, string> = {
	'messages.reported':
		'The final result of messages: delivered, failed or replaced. 4000 is delivered.',
	'groups.reported': 'All messages of a group have been processed.',
	'faxes.received': 'A fax arrived.',
};
const describe = (event: Event) =>
	about[event] + ' Read the record with its ID for the details.';
// A delivery holds one list. Its rows are results, groups or faxes.
const row = z.looseObject({
	messageId: z.string().nullish(),
	groupId: z.string().nullish(),
	fileId: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	statusCode: z.string().nullish(),
	networkCode: z.string().nullish(),
	pageCount: z.number().nullish(),
	dateReported: z.string().nullish(),
	dateReceived: z.string().nullish(),
	dateCompleted: z.string().nullish(),
	count: z
		.looseObject({
			total: z.number().nullish(),
			sentSuccess: z.number().nullish(),
			sentFailed: z.number().nullish(),
		})
		.nullish(),
});
const payload = z.array(row).min(1);
const response = z.object({
	reports: z.array(
		z.object({
			messageId: z.string().optional(),
			groupId: z.string().optional(),
			fileId: z.string().optional(),
			messageType: z.string().optional(),
			status: z.string().optional(),
			statusCode: z.string().optional(),
			networkCode: z.string().optional(),
			pageCount: z.number().optional(),
			reportedAt: z.string().optional(),
			receivedAt: z.string().optional(),
			completedAt: z.string().optional(),
			total: z.number().optional(),
			delivered: z.number().optional(),
			failed: z.number().optional(),
		}),
	),
});
const EVENT = 'x-solapi-event-name';
// SOLAPI doesn't sign the name of the event, so the signed rows have to fit it.
const kindOf = (r: z.infer<typeof row>) =>
	r.messageId
		? 'SINGLE-REPORT'
		: r.fileId
			? 'FAX-RECEIVE'
			: r.groupId
				? 'GROUP-REPORT'
				: undefined;
const typeOf = (headers: Headers, body: Unchecked) => {
	const type = header(headers, EVENT);
	const rows = payload.safeParse(body).data;
	return rows?.every((r) => kindOf(r) === type) ? type : undefined;
};
const dataOf = (_: Headers, body: Unchecked) => {
	const rows = payload.safeParse(body).data;
	return (
		rows && {
			reports: rows.map((r) => ({
				messageId: r.messageId ?? undefined,
				groupId: r.groupId ?? undefined,
				fileId: r.fileId ?? undefined,
				messageType: r.type ?? undefined,
				status: r.status ?? undefined,
				statusCode: r.statusCode ?? undefined,
				networkCode: r.networkCode ?? undefined,
				pageCount: r.pageCount ?? undefined,
				reportedAt: r.dateReported ?? undefined,
				receivedAt: r.dateReceived ?? undefined,
				completedAt: r.dateCompleted ?? undefined,
				total: r.count?.total ?? undefined,
				delivered: r.count?.sentSuccess ?? undefined,
				failed: r.count?.sentFailed ?? undefined,
			})),
		}
	);
};
const fromVendor = (headers: Headers) => header(headers, EVENT) !== undefined;

const TOLERANCE = 300;
// t=<seconds>,v1=<hex>. The key is the SHA-1 of the secret, in hex, and what is
// signed is the time, a dot and the raw body.
function verify({ headers, rawBody }: Delivery, secret: string) {
	const given = header(headers, 'x-solapi-signature');
	if (!secret || !rawBody || !given) return false;
	const time = /(?:^|,)\s*t=(\d+)\s*(?:,|$)/.exec(given)?.[1];
	const sign = /(?:^|,)\s*v1=([0-9a-f]{64})\s*(?:,|$)/i.exec(given)?.[1];
	if (!time || !sign || Math.abs(Date.now() / 1000 - Number(time)) > TOLERANCE)
		return false;
	// SOLAPI's rule, not a choice made here. The signature itself is SHA-256.
	const key = createHash('sha1').update(secret).digest('hex');
	const expected = createHmac('sha256', key)
		.update(time + '.' + rawBody)
		.digest();
	return timingSafeEqual(Buffer.from(sign, 'hex'), expected);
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
): CorsairWebhook<SolapiContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid SOLAPI signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid SOLAPI event',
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
	messages: { reported: hook('messages.reported') },
	groups: { reported: hook('groups.reported') },
	faxes: { received: hook('faxes.received') },
};

type Hooks = SolapiPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['messages']>['reported']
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
