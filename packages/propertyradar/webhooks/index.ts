import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { PropertyRadarContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name PropertyRadar sends. */
const events = {
	'New Match': 'property.matched',
	Change: 'property.changed',
	'New Record': 'property.recordAdded',
	Export: 'property.exported',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'property.matched':
		'A property now fits a dynamic list, or was added to a static one.',
	'property.changed': 'Something about a property in a list changed.',
	'property.recordAdded':
		'Something new was recorded for a property in a list, such as a sale, loan or notice.',
	'property.exported': 'Someone sent a property to the webhook by hand.',
};

const names = z.enum(Object.keys(events) as [Event, ...Event[]]);
const incoming = z.looseObject({
	RadarID: z.string().min(1),
	TriggerType: z.string(),
	// The record has about 100 more fields: the property, its owners and their contact details.
});
const normalized = z.object({
	event: names,
	/** Read the property with properties.get. */
	radarId: z.string().min(1),
	/** What was recorded, such as a loan. A new listing is not named. */
	recordType: z.string().optional(),
	/** The names of the fields that changed, without their values. */
	changed: z.array(z.string()).optional(),
});

function read(value: z.output<typeof incoming>): Payload {
	const changed = [value.Change1, value.Change2, value.Change3]
		.filter((part) => typeof part === 'string')
		// "Listing Status:Active:Pending" is the name, the old and the new value.
		.map((part) => part.split(':')[0]!.trim())
		// That a property is listed can come from an MLS, which is kept away from AI.
		.filter((name) => name && !/listing|listed/i.test(name));
	return normalized.parse({
		event: value.TriggerType.trim(),
		radarId: value.RadarID,
		...(typeof value.NewRecordType === 'string' &&
			value.NewRecordType &&
			!/listing|listed/i.test(value.NewRecordType) && {
				recordType: value.NewRecordType,
			}),
		...(changed.length && { changed }),
	});
}
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	// A header sent twice could show one value to the check and another to the reader.
	const value = found.length === 1 ? found[0]![1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted until its signature and shape have been checked.
function parse(body: unknown): Payload | undefined {
	try {
		const value = incoming.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? read(value.data) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const BEARER = /^Bearer ([!-~]+)$/;
const marked = (headers: RawWebhookRequest['headers']) =>
	BEARER.test(header(headers, 'authorization') ?? '');
// Digests have the same length, so the time a comparison takes tells nothing about the secret.
const digest = (value: string) => createHash('sha256').update(value).digest();

/** PropertyRadar does not sign: it sends the secret of the webhook as a bearer token. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const sent = BEARER.exec(header(headers, 'authorization') ?? '')?.[1];
	return Boolean(
		rawBody &&
			secret.trim() &&
			sent &&
			timingSafeEqual(digest(sent), digest(secret)),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<PropertyRadarContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid PropertyRadar signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid PropertyRadar event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	property: {
		matched: receive('New Match'),
		changed: receive('Change'),
		recordAdded: receive('New Record'),
		exported: receive('Export'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what PropertyRadar sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody);
		return data ? events[data.event] : null;
	},
	...subscriber,
};

type Result = BeforeHookResult<PropertyRadarContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: PropertyRadarContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: PropertyRadarContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: Hook;
	};
};
type HookMap = Record<string, Record<string, Hook | undefined> | undefined>;

/** Runs a caller's `before` hook only on a delivery whose signature holds, and only with its normalized fields. */
export function protectHooks(hooks: SafeHooks | undefined) {
	const guard = (path: string, hook: Hook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(
				ctx: PropertyRadarContext,
				request: WebhookRequest<Incoming>,
			) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.rawBody ?? request.payload)
						: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, normalized.parse(next.args.payload));
				return { ...next, args };
			},
		};
	};
	return (
		hooks &&
		Object.fromEntries(
			Object.entries(hooks as HookMap).map(([group, actions]) => [
				group,
				Object.fromEntries(
					Object.entries(actions ?? {}).map(([name, hook]) => [
						name,
						guard(`${group}.${name}`, hook),
					]),
				),
			]),
		)
	);
}
