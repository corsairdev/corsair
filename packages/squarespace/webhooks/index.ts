import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { InternalSquarespacePlugin, SquarespaceContext } from '../index';

const contact = z.looseObject({
	id: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	primaryEmail: z.string().nullish(),
	createdOn: z.string().nullish(),
	locale: z.string().nullish(),
	defaultShippingAddress: z.looseObject({}).nullish(),
});
const addresses = z.looseObject({
	contactId: z.string().nullish(),
	addressBookEntries: z.array(z.looseObject({})).nullish(),
	createdOn: z.string().nullish(),
	updatedOn: z.string().nullish(),
});
const dataSchemas = {
	'order.create': z.looseObject({ orderId: z.string().nullish() }),
	'order.update': z.looseObject({
		orderId: z.string().nullish(),
		update: z.string().nullish(),
	}),
	'contact.create': contact,
	'contact.update': contact,
	'contact.delete': z.looseObject({
		id: z.string().nullish(),
		deletedOn: z.string().nullish(),
	}),
	'address.create': addresses,
	'address.update': addresses,
	'address.delete': z.looseObject({
		contactId: z.string().nullish(),
		addressBookEntryIds: z.array(z.string()).nullish(),
		deletedOn: z.string().nullish(),
	}),
	'extension.uninstall': z.looseObject({ clientId: z.string().nullish() }),
} as const;
type Topic = keyof typeof dataSchemas;
const topics = Object.keys(dataSchemas) as Topic[];

function schemaFor<T extends Topic>(name: T) {
	return z
		.looseObject({
			topic: z.literal(name),
			id: z.string(),
			websiteId: z.string(),
			createdOn: z.string(),
			subscriptionId: z.string().optional(),
			subscriptionsId: z.string().optional(),
			data: dataSchemas[name].nullish(),
		})
		.refine(
			(payload) => Boolean(payload.subscriptionId ?? payload.subscriptionsId),
			'Missing subscription id',
		);
}

function signatureHeader(
	request: RawWebhookRequest | WebhookRequest,
): string | undefined {
	const value = Object.entries(request.headers).find(
		([key]) => key.toLowerCase() === 'squarespace-signature',
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function eventTopic(request: RawWebhookRequest): Topic | undefined {
	if (!signatureHeader(request)) return undefined;
	return topicFromBody(request);
}

// Per-event routing reads the body only: Hub retries and replays drop signature headers.
function topicFromBody(request: RawWebhookRequest): Topic | undefined {
	const body = parseBody(request.body);
	if (
		typeof body !== 'object' ||
		body === null ||
		!('topic' in body) ||
		typeof body.topic !== 'string'
	)
		return undefined;
	return Object.hasOwn(dataSchemas, body.topic)
		? (body.topic as Topic)
		: undefined;
}

export function matchSquarespaceTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!eventTopic(request)) return null;
	const body = parseBody(request.body);
	if (typeof body !== 'object' || body === null) return null;
	const id =
		'subscriptionId' in body
			? body.subscriptionId
			: 'subscriptionsId' in body
				? body.subscriptionsId
				: undefined;
	return typeof id === 'string' && id
		? { linkType: 'subscription_id', externalId: id }
		: null;
}

export function matchSquarespaceWebhook(request: RawWebhookRequest): boolean {
	return eventTopic(request) !== undefined;
}

export function verifySquarespaceSignature(
	request: WebhookRequest,
	secret: string,
): boolean {
	const signature = signatureHeader(request);
	if (
		!request.rawBody ||
		!signature ||
		!/^[\da-f]{64}$/i.test(signature) ||
		!/^(?:[\da-f]{2})+$/i.test(secret)
	)
		return false;
	const digest = createHmac('sha256', Buffer.from(secret, 'hex'))
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'hex'));
}

function webhookFor<T extends Topic>(
	topic: T,
): CorsairWebhook<
	SquarespaceContext,
	z.infer<ReturnType<typeof schemaFor<T>>>,
	z.infer<ReturnType<typeof schemaFor<T>>>
> {
	const schema = schemaFor(topic);
	return {
		match: (request) => topicFromBody(request) === topic,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifySquarespaceSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Squarespace webhook signature',
				};
			}
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			return parsed.success
				? { success: true, data: parsed.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Squarespace notification',
					};
		},
	};
}

export const squarespaceWebhooks = {
	order: {
		create: webhookFor('order.create'),
		update: webhookFor('order.update'),
	},
	contact: {
		create: webhookFor('contact.create'),
		update: webhookFor('contact.update'),
		delete: webhookFor('contact.delete'),
	},
	address: {
		create: webhookFor('address.create'),
		update: webhookFor('address.update'),
		delete: webhookFor('address.delete'),
	},
	extension: { uninstall: webhookFor('extension.uninstall') },
};

export const squarespaceWebhookSchemas = Object.fromEntries(
	topics.map((topic) => [
		topic,
		{
			description: `Squarespace ${topic} notification.`,
			payload: schemaFor(topic),
			response: schemaFor(topic),
		},
	]),
);

type Hook<Payload> = {
	before?: (
		ctx: SquarespaceContext,
		request: WebhookRequest<Payload>,
	) =>
		| BeforeHookResult<SquarespaceContext, WebhookRequest<Payload>>
		| Promise<BeforeHookResult<SquarespaceContext, WebhookRequest<Payload>>>;
	after?: (
		ctx: SquarespaceContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};

function authenticateBefore<Payload>(
	hook: Hook<Payload> | undefined,
): Hook<Payload> | undefined {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before(ctx, request) {
			if (
				request.hubVerified === true ||
				verifySquarespaceSignature(request, ctx.key)
			) {
				return before(ctx, request);
			}
			// Let the handler return its normal rejection without calling the user hook.
			return { ctx, args: request, continue: true };
		},
	};
}

type Hooks = InternalSquarespacePlugin['webhookHooks'];

export function protectSquarespaceWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return undefined;
	return {
		order: {
			create: authenticateBefore(hooks.order?.create),
			update: authenticateBefore(hooks.order?.update),
		},
		contact: {
			create: authenticateBefore(hooks.contact?.create),
			update: authenticateBefore(hooks.contact?.update),
			delete: authenticateBefore(hooks.contact?.delete),
		},
		address: {
			create: authenticateBefore(hooks.address?.create),
			update: authenticateBefore(hooks.address?.update),
			delete: authenticateBefore(hooks.address?.delete),
		},
		extension: { uninstall: authenticateBefore(hooks.extension?.uninstall) },
	};
}
