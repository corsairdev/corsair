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
import type { HousecallProContext, HousecallProPluginOptions } from '../index';

type Headers = RawWebhookRequest['headers'];

const ref = z.object({ id: z.string().min(1) }).optional();
const event = z.object({
	company_id: z.string().min(1),
	event: z.string(),
	event_occurred_at: z.string().min(1),
	customer: ref,
	job: ref,
	estimate: ref,
	lead: ref,
	invoice: ref,
});
function identify(_headers: Headers, data: z.infer<typeof event>) {
	const kind = data.event.split('.')[0];
	if (
		kind !== 'customer' &&
		kind !== 'job' &&
		kind !== 'estimate' &&
		kind !== 'lead' &&
		kind !== 'invoice'
	)
		return;
	return data[kind] ? data.event : undefined;
}

type Event = z.infer<typeof event>;
const paths = {
	'job.created': 'jobs.created',
	'job.updated': 'jobs.updated',
	'job.canceled': 'jobs.canceled',
	'job.completed': 'jobs.completed',
	'job.deleted': 'jobs.deleted',
	'job.on_my_way': 'jobs.onMyWay',
	'job.paid': 'jobs.paid',
	'job.scheduled': 'jobs.scheduled',
	'job.started': 'jobs.started',
	'customer.created': 'customers.created',
	'customer.updated': 'customers.updated',
	'customer.deleted': 'customers.deleted',
	'estimate.created': 'estimates.created',
	'estimate.updated': 'estimates.updated',
	'estimate.scheduled': 'estimates.scheduled',
	'estimate.on_my_way': 'estimates.onMyWay',
	'estimate.copy_to_job': 'estimates.copyToJob',
	'estimate.sent': 'estimates.sent',
	'estimate.completed': 'estimates.completed',
	'lead.created': 'leads.created',
	'lead.deleted': 'leads.deleted',
	'lead.converted': 'leads.converted',
	'lead.lost': 'leads.lost',
	'lead.updated': 'leads.updated',
	'invoice.created': 'invoices.created',
	'invoice.paid': 'invoices.paid',
	'invoice.sent': 'invoices.sent',
	'invoice.canceled': 'invoices.canceled',
	'invoice.voided': 'invoices.voided',
	'invoice.amount_updated': 'invoices.amountUpdated',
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
	const signature = header(headers, 'api-signature');
	if (!secret?.trim() || !raw || !signature || !trigger(headers, parse(raw)))
		return false;

	const timestamp = header(headers, 'api-timestamp');
	if (
		!timestamp ||
		!/^\d+$/.test(timestamp) ||
		Math.abs(Date.now() - Number(timestamp) * 1000) > 300000
	)
		return false;
	const digest = createHmac('sha256', secret)
		.update(timestamp + '.' + raw)
		.digest();
	const bytes = /^[a-f\d]{64}$/i.test(signature)
		? Buffer.from(signature, 'hex')
		: /^[a-zA-Z\d+/]{43}=$/.test(signature)
			? Buffer.from(signature, 'base64')
			: undefined;
	return (
		!!bytes && bytes.length === digest.length && timingSafeEqual(digest, bytes)
	);
}
export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(
		header(headers, 'api-signature') && trigger(headers, parse(body)),
	);
}
export const housecallproWebhookContract = {
	verify: (request, secret) => verify(request, secret, request.url),
	eventName: ({ headers, rawBody }) => {
		const name = trigger(headers, parse(rawBody));
		return name ? paths[name] : null;
	},
} satisfies PluginWebhookContract;
const verified = new WeakSet<WebhookRequest>();
type Receiver = CorsairWebhook<HousecallProContext, Event, Event>;
function receiver(name: Trigger): Receiver {
	return {
		match: ({ headers, body }) => trigger(headers, parse(body)) === name,
		handler: async (ctx, request) => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid HousecallPro signature',
				};
			const data = parse(
				fromHook ? request.payload : (request.rawBody ?? request.payload),
			);
			if (!data || trigger(request.headers, data) !== name)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid HousecallPro event',
				};
			// A partner may share a signing key across companies. Resolve the expected
			// company using the selected account's tenant, never the incoming payload.
			if (request.hubVerified !== true) {
				const binding = ctx.options.webhookCompanyId;
				const tenant = ctx.tenantId ?? 'default';
				const expected =
					typeof binding === 'function' ? binding(tenant) : binding;
				if (
					(tenant !== 'default' && typeof binding !== 'function') ||
					(binding !== undefined && expected !== data.company_id)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'HousecallPro company mismatch',
					};
			}
			return { success: true, data, statusCode: 200 };
		},
	};
}

export const webhooks = {
	jobs: {
		created: receiver('job.created'),
		updated: receiver('job.updated'),
		canceled: receiver('job.canceled'),
		completed: receiver('job.completed'),
		deleted: receiver('job.deleted'),
		onMyWay: receiver('job.on_my_way'),
		paid: receiver('job.paid'),
		scheduled: receiver('job.scheduled'),
		started: receiver('job.started'),
	},
	customers: {
		created: receiver('customer.created'),
		updated: receiver('customer.updated'),
		deleted: receiver('customer.deleted'),
	},
	estimates: {
		created: receiver('estimate.created'),
		updated: receiver('estimate.updated'),
		scheduled: receiver('estimate.scheduled'),
		onMyWay: receiver('estimate.on_my_way'),
		copyToJob: receiver('estimate.copy_to_job'),
		sent: receiver('estimate.sent'),
		completed: receiver('estimate.completed'),
	},
	leads: {
		created: receiver('lead.created'),
		deleted: receiver('lead.deleted'),
		converted: receiver('lead.converted'),
		lost: receiver('lead.lost'),
		updated: receiver('lead.updated'),
	},
	invoices: {
		created: receiver('invoice.created'),
		paid: receiver('invoice.paid'),
		sent: receiver('invoice.sent'),
		canceled: receiver('invoice.canceled'),
		voided: receiver('invoice.voided'),
		amountUpdated: receiver('invoice.amount_updated'),
	},
};
function schema(description: string) {
	return { payload: event, response: event, description };
}
export const schemas = {
	'jobs.created': schema(
		'Receive a signed job.created event with resource identifiers.',
	),
	'jobs.updated': schema(
		'Receive a signed job.updated event with resource identifiers.',
	),
	'jobs.canceled': schema(
		'Receive a signed job.canceled event with resource identifiers.',
	),
	'jobs.completed': schema(
		'Receive a signed job.completed event with resource identifiers.',
	),
	'jobs.deleted': schema(
		'Receive a signed job.deleted event with resource identifiers.',
	),
	'jobs.onMyWay': schema(
		'Receive a signed job.on_my_way event with resource identifiers.',
	),
	'jobs.paid': schema(
		'Receive a signed job.paid event with resource identifiers.',
	),
	'jobs.scheduled': schema(
		'Receive a signed job.scheduled event with resource identifiers.',
	),
	'jobs.started': schema(
		'Receive a signed job.started event with resource identifiers.',
	),
	'customers.created': schema(
		'Receive a signed customer.created event with resource identifiers.',
	),
	'customers.updated': schema(
		'Receive a signed customer.updated event with resource identifiers.',
	),
	'customers.deleted': schema(
		'Receive a signed customer.deleted event with resource identifiers.',
	),
	'estimates.created': schema(
		'Receive a signed estimate.created event with resource identifiers.',
	),
	'estimates.updated': schema(
		'Receive a signed estimate.updated event with resource identifiers.',
	),
	'estimates.scheduled': schema(
		'Receive a signed estimate.scheduled event with resource identifiers.',
	),
	'estimates.onMyWay': schema(
		'Receive a signed estimate.on_my_way event with resource identifiers.',
	),
	'estimates.copyToJob': schema(
		'Receive a signed estimate.copy_to_job event with resource identifiers.',
	),
	'estimates.sent': schema(
		'Receive a signed estimate.sent event with resource identifiers.',
	),
	'estimates.completed': schema(
		'Receive a signed estimate.completed event with resource identifiers.',
	),
	'leads.created': schema(
		'Receive a signed lead.created event with resource identifiers.',
	),
	'leads.deleted': schema(
		'Receive a signed lead.deleted event with resource identifiers.',
	),
	'leads.converted': schema(
		'Receive a signed lead.converted event with resource identifiers.',
	),
	'leads.lost': schema(
		'Receive a signed lead.lost event with resource identifiers.',
	),
	'leads.updated': schema(
		'Receive a signed lead.updated event with resource identifiers.',
	),
	'invoices.created': schema(
		'Receive a signed invoice.created event with resource identifiers.',
	),
	'invoices.paid': schema(
		'Receive a signed invoice.paid event with resource identifiers.',
	),
	'invoices.sent': schema(
		'Receive a signed invoice.sent event with resource identifiers.',
	),
	'invoices.canceled': schema(
		'Receive a signed invoice.canceled event with resource identifiers.',
	),
	'invoices.voided': schema(
		'Receive a signed invoice.voided event with resource identifiers.',
	),
	'invoices.amountUpdated': schema(
		'Receive a signed invoice.amount_updated event with resource identifiers.',
	),
};
type DeliveryResult<T> = BeforeHookResult<
	HousecallProContext,
	WebhookRequest<T>
>;

function guard<T>(
	receiver: CorsairWebhook<HousecallProContext, T, T>,
	hooks?: {
		before?: (
			ctx: HousecallProContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: HousecallProContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: HousecallProContext, args: WebhookRequest<T>) {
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
	hooks: HousecallProPluginOptions['webhookHooks'],
): HousecallProPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		jobs: {
			created: guard(webhooks.jobs.created, hooks.jobs?.created),
			updated: guard(webhooks.jobs.updated, hooks.jobs?.updated),
			canceled: guard(webhooks.jobs.canceled, hooks.jobs?.canceled),
			completed: guard(webhooks.jobs.completed, hooks.jobs?.completed),
			deleted: guard(webhooks.jobs.deleted, hooks.jobs?.deleted),
			onMyWay: guard(webhooks.jobs.onMyWay, hooks.jobs?.onMyWay),
			paid: guard(webhooks.jobs.paid, hooks.jobs?.paid),
			scheduled: guard(webhooks.jobs.scheduled, hooks.jobs?.scheduled),
			started: guard(webhooks.jobs.started, hooks.jobs?.started),
		},
		customers: {
			created: guard(webhooks.customers.created, hooks.customers?.created),
			updated: guard(webhooks.customers.updated, hooks.customers?.updated),
			deleted: guard(webhooks.customers.deleted, hooks.customers?.deleted),
		},
		estimates: {
			created: guard(webhooks.estimates.created, hooks.estimates?.created),
			updated: guard(webhooks.estimates.updated, hooks.estimates?.updated),
			scheduled: guard(
				webhooks.estimates.scheduled,
				hooks.estimates?.scheduled,
			),
			onMyWay: guard(webhooks.estimates.onMyWay, hooks.estimates?.onMyWay),
			copyToJob: guard(
				webhooks.estimates.copyToJob,
				hooks.estimates?.copyToJob,
			),
			sent: guard(webhooks.estimates.sent, hooks.estimates?.sent),
			completed: guard(
				webhooks.estimates.completed,
				hooks.estimates?.completed,
			),
		},
		leads: {
			created: guard(webhooks.leads.created, hooks.leads?.created),
			deleted: guard(webhooks.leads.deleted, hooks.leads?.deleted),
			converted: guard(webhooks.leads.converted, hooks.leads?.converted),
			lost: guard(webhooks.leads.lost, hooks.leads?.lost),
			updated: guard(webhooks.leads.updated, hooks.leads?.updated),
		},
		invoices: {
			created: guard(webhooks.invoices.created, hooks.invoices?.created),
			paid: guard(webhooks.invoices.paid, hooks.invoices?.paid),
			sent: guard(webhooks.invoices.sent, hooks.invoices?.sent),
			canceled: guard(webhooks.invoices.canceled, hooks.invoices?.canceled),
			voided: guard(webhooks.invoices.voided, hooks.invoices?.voided),
			amountUpdated: guard(
				webhooks.invoices.amountUpdated,
				hooks.invoices?.amountUpdated,
			),
		},
	};
}
