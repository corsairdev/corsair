import { createHash, timingSafeEqual } from 'node:crypto';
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
	Digistore24Context,
	Digistore24Plugin,
	Digistore24PluginOptions,
} from '../index';

/** Vendor event name to its place in this plugin's webhook tree. */
const events = {
	on_payment: 'order.paid',
	on_refund: 'order.refunded',
	on_chargeback: 'order.chargeback',
	on_payment_missed: 'order.paymentMissed',
	payment_denial: 'order.paymentDenied',
	on_rebill_cancelled: 'rebilling.stopped',
	on_rebill_resumed: 'rebilling.resumed',
	last_paid_day: 'rebilling.accessEnded',
	on_affiliation: 'affiliate.joined',
	eticket: 'eticket.changed',
	custom_form: 'customForm.submitted',
} as const;
type Event = keyof typeof events;
const descriptions: Record<Event, string> = {
	on_payment: 'A buyer paid.',
	on_refund: 'A payment was refunded.',
	on_chargeback: 'The buyer disputed a payment with their bank.',
	on_payment_missed:
		'A recurring payment failed. Digistore24 tries again, so pause access rather than end it.',
	payment_denial: 'A payment was rejected after the last attempt.',
	on_rebill_cancelled:
		'Recurring payments were stopped. Access lasts until rebilling.accessEnded.',
	on_rebill_resumed: 'Recurring payments started again.',
	last_paid_day: 'The paid period is over. End access now.',
	on_affiliation: 'An affiliate was accepted for a product.',
	eticket: 'An e-ticket was created, updated, used or revoked.',
	custom_form: 'A buyer filled in a custom form.',
};

const id = z.union([z.string(), z.number()]);
const text = z.string().nullish();

/** The posted form, from its raw text or from a body a server already parsed. Zod checks it, whatever it is. */
function fields(body: unknown): Record<string, string> | undefined {
	try {
		const form =
			typeof body !== 'string'
				? body
				: body.trimStart().startsWith('{')
					? JSON.parse(body)
					: Object.fromEntries(new URLSearchParams(body));
		return z.record(z.string(), z.coerce.string()).safeParse(form).data;
	} catch {
		return undefined;
	}
}
// What the vendor sends, as far as this plugin reads it.
const incoming = z.looseObject({
	event: z.string(),
	sha_sign: z.string(),
	api_mode: text,
	order_id: text,
	transaction_id: text,
	payment_id: text,
	product_id: text,
	buyer_id: text,
	eticket_id: text,
	ipn_config_id: text,
});
// What a hook receives: IDs to look the record up with, and no personal data.
const delivery = z.object({
	event: z.enum(Object.keys(events) as Event[]),
	/** `test` for a test order. */
	mode: text,
	orderId: text,
	transactionId: text,
	paymentId: text,
	paymentNumber: text,
	productId: text,
	buyerId: text,
	affiliateId: text,
	billingStatus: text,
	upgradedOrderId: text,
	eticketId: text,
	eticketAction: text,
	connectionId: text,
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
		const form = fields(body);
		// The reference writes this event's name with a space.
		const event = form?.event?.replaceAll(' ', '_');
		if (!form || !event || !Object.hasOwn(events, event)) return undefined;
		return delivery.parse({
			event,
			mode: form.api_mode,
			orderId: form.order_id,
			transactionId: form.transaction_id,
			paymentId: form.payment_id,
			paymentNumber: form.pay_sequence_no,
			productId: form.product_id,
			buyerId: form.buyer_id,
			affiliateId: form.affiliate_id,
			billingStatus: form.billing_status ?? form.order_billing_status,
			upgradedOrderId: form.upgraded_order_id,
			eticketId: form.eticket_id,
			eticketAction: form.action,
			connectionId: form.ipn_config_id,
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
	const form = fields(request.rawBody);
	const sent = form?.sha_sign;
	if (!form || !sent || !secret?.trim()) return false;
	// Every value that isn't empty, sorted by name, each followed by the password.
	const signed = Object.keys(form)
		.filter((name) => name !== 'sha_sign' && form[name] !== '')
		.sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)))
		.map((name) => `${name}=${form[name]}${secret}`)
		.join('');
	const expected = createHash('sha512')
		.update(signed)
		.digest('hex')
		.toUpperCase();
	return sameText(sent.toUpperCase(), expected);
}

export function match(request: RawWebhookRequest) {
	return Boolean(
		fields(request.body)?.sha_sign && parse(request.body, request.headers),
	);
}

// Remembers what a before hook changed, so the handler doesn't parse the original again.
const changed = new WeakMap<WebhookRequest, Delivery>();

function receive(
	event: (typeof events)[Event],
): CorsairWebhook<Digistore24Context, Incoming, Delivery> {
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
					error: 'The Digistore24 signature is missing or wrong',
				};
			const data = changed.has(request)
				? delivery.safeParse(changed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || events[data.event] !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'The body is not this Digistore24 event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	order: {
		paid: receive('order.paid'),
		refunded: receive('order.refunded'),
		chargeback: receive('order.chargeback'),
		paymentMissed: receive('order.paymentMissed'),
		paymentDenied: receive('order.paymentDenied'),
	},
	rebilling: {
		stopped: receive('rebilling.stopped'),
		resumed: receive('rebilling.resumed'),
		accessEnded: receive('rebilling.accessEnded'),
	},
	affiliate: { joined: receive('affiliate.joined') },
	eticket: { changed: receive('eticket.changed') },
	customForm: { submitted: receive('customForm.submitted') },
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

// Digistore24 keeps one connection per domain ID, so the ID names its address.
const domainId = (target: string) =>
	`corsair-${createHash('sha256').update(target).digest('hex').slice(0, 24)}`;

async function needsFullAccess<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'full access');
		throw error;
	}
}

async function remove(key: string, id: string) {
	try {
		await send(key, 'webhooks.delete', { domain_id: id });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody, request.headers);
		return data ? events[data.event] : null;
	},
	handshake(request, secret) {
		if (fields(request.rawBody)?.event !== 'connection_test') return null;
		return verify(request, secret)
			? { status: 200, body: 'OK', headers: { 'content-type': 'text/plain' } }
			: { status: 401, body: 'The signature is wrong' };
	},
	async subscribe({ key }: { key: string }, { target, secret, current }) {
		return needsFullAccess(async () => {
			const vendorId = domainId(target);
			// Digistore24 takes a password of 63 characters at most.
			const signing =
				secret.length <= 63
					? secret
					: createHash('sha256').update(secret).digest('hex').slice(0, 60);
			// The same domain ID replaces our own connection and touches no other.
			const connection = {
				ipn_url: target,
				name: 'Corsair',
				product_ids: 'all',
				domain_id: vendorId,
				categories: 'orders,affiliations,e-tickets,custom forms',
				transactions:
					'payment,refund,chargeback,payment_missed,rebill_cancelled,rebill_resumed,last_paid_day',
				sha_passphrase: signing,
			};
			try {
				await send(key, 'webhooks.create', {
					...connection,
					transactions: `${connection.transactions},payment_denial`,
				});
			} catch (error) {
				// The reference names this event, but not among the values allowed here.
				if (!(error instanceof ApiError && error.status === 400)) throw error;
				await send(key, 'webhooks.create', connection);
			}
			if (current?.vendorId && current.vendorId !== vendorId)
				await remove(key, current.vendorId);
			return signing === secret ? { vendorId } : { vendorId, secret: signing };
		});
	},
	async unsubscribe({ key }: { key: string }, { vendorId }) {
		// Only connections this plugin made carry the prefix.
		if (!vendorId.startsWith('corsair-')) return;
		await needsFullAccess(() => remove(key, vendorId));
	},
};

type Before = BeforeHookResult<Digistore24Context, WebhookRequest<Delivery>>;
type SafeHook = {
	before?: (
		ctx: Digistore24Context,
		request: WebhookRequest<Delivery>,
	) => Before | Promise<Before>;
	after?: (
		ctx: Digistore24Context,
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
): Digistore24Plugin<Digistore24PluginOptions>['webhookHooks'] {
	if (!hooks) return hooks;
	const guard = (path: string, hook: SafeHook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: Digistore24Context, request: WebhookRequest<Incoming>) {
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
	) as Digistore24Plugin<Digistore24PluginOptions>['webhookHooks'];
}
