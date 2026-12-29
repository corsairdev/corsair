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
import type { HelloassoContext } from '../index';
import { subscribe, unsubscribe } from './subscribe';

/** The name the plugin gives each event, by the name HelloAsso sends. */
const events = {
	Order: 'order.created',
	Payment: 'payment.updated',
	Form: 'form.created',
	Organization: 'organization.renamed',
	'Organization.IsCashinCompliant': 'organization.complianceChanged',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'order.created': 'An order was placed.',
	'payment.updated':
		'A payment was authorized, refused, refunded, contested or canceled. state says which.',
	'form.created': 'A campaign was created.',
	'organization.renamed':
		'An association changed its name, and its organizationSlug with it.',
	'organization.complianceChanged':
		'An association may take payments now, or no longer.',
};

const id = z.union([z.string().min(1), z.number()]).transform(String);
// A part of the record that is missing or odd is left out. It never drops the event.
const maybe = id
	.nullish()
	.transform((value) => value ?? undefined)
	.catch(undefined);
const flag = z.boolean().optional().catch(undefined);
const order = z.looseObject({
	id: maybe,
	formSlug: maybe,
	formType: maybe,
	organizationSlug: maybe,
});
const incoming = z.looseObject({
	eventType: z.enum(Object.keys(events) as [Event, ...Event[]]),
	data: z.looseObject({
		id: maybe,
		state: maybe,
		order: order.optional().catch(undefined),
		formSlug: maybe,
		formType: maybe,
		organizationSlug: maybe,
		organization_slug: maybe,
		old_slug_organization: maybe,
		new_slug_organization: maybe,
		is_cashin_compliant: flag,
	}),
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The order or payment. The same id comes again when its state changes. */
	id: z.string().optional(),
	/** Of a payment, such as Authorized, Refused, Refunded or Contested. */
	state: z.string().optional(),
	/** Of a payment: the order it belongs to. */
	orderId: z.string().optional(),
	organizationSlug: z.string().optional(),
	/** The name before, when an association was renamed. */
	oldOrganizationSlug: z.string().optional(),
	formType: z.string().optional(),
	formSlug: z.string().optional(),
	/** Whether the association may take payments. */
	compliant: z.boolean().optional(),
});

const read = ({ eventType, data }: z.output<typeof incoming>): Payload =>
	normalized.parse({
		event: eventType,
		id: data.id,
		state: data.state,
		orderId: data.order?.id,
		organizationSlug:
			data.organizationSlug ??
			data.order?.organizationSlug ??
			data.new_slug_organization ??
			data.organization_slug,
		oldOrganizationSlug: data.old_slug_organization,
		formType: data.formType ?? data.order?.formType,
		formSlug: data.formSlug ?? data.order?.formSlug,
		compliant: data.is_cashin_compliant,
	});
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
function parse(
	headers: RawWebhookRequest['headers'],
	body: unknown,
): Payload | undefined {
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

const marked = (headers: RawWebhookRequest['headers']) =>
	/^[a-f0-9]{64}$/i.test(header(headers, 'x-ha-signature') ?? '');

/** HelloAsso signs the raw body: https://dev.helloasso.com/docs/secure-webhook. It sends no time, so tell repeats by id and state. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const signature = header(headers, 'x-ha-signature') ?? '';
	return Boolean(
		rawBody &&
			secret.trim() &&
			/^[a-f0-9]{64}$/i.test(signature) &&
			timingSafeEqual(
				Buffer.from(signature, 'hex'),
				createHmac('sha256', secret).update(rawBody).digest(),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.headers, request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<HelloassoContext, Incoming, Payload> {
	return {
		match: (request) =>
			match(request) && parse(request.headers, request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid HelloAsso signature',
				};
			const data =
				changed.get(request) ??
				parse(request.headers, request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid HelloAsso event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	order: { created: receive('Order') },
	payment: { updated: receive('Payment') },
	form: { created: receive('Form') },
	organization: {
		renamed: receive('Organization'),
		complianceChanged: receive('Organization.IsCashinCompliant'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what HelloAsso sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.headers, request.rawBody);
		return data ? events[data.event] : null;
	},
	subscribe,
	unsubscribe,
};

type Result = BeforeHookResult<HelloassoContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: HelloassoContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: HelloassoContext,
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
			async before(ctx: HelloassoContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.headers, request.rawBody ?? request.payload)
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
