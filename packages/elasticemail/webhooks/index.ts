import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { ElasticEmailContext } from '../index';

const eventTypes = {
	sent: 'Sent',
	opened: 'Opened',
	clicked: 'Clicked',
	bounced: 'Error',
	abuseReported: 'AbuseReport',
	unsubscribed: 'Unsubscribed',
} as const;

type Events = typeof eventTypes;
type Status = Events[keyof Events];

const statuses = new Set<string>(Object.values(eventTypes));
const fields = z.looseObject({
	status: z.string().nullish(),
	transaction: z.string().nullish(),
	messageid: z.string().nullish(),
	to: z.string().nullish(),
	from: z.string().nullish(),
	account: z.string().nullish(),
	date: z.string().nullish(),
	subject: z.string().nullish(),
	channel: z.string().nullish(),
	category: z.string().nullish(),
	ip: z.string().nullish(),
	country: z.string().nullish(),
	target: z.string().nullish(),
});

function header(headers: RawWebhookRequest['headers'], key: string) {
	for (const [name, value] of Object.entries(headers)) {
		if (name.toLowerCase() === key && typeof value === 'string') return value;
	}
}

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

function isRegistration(body: unknown) {
	const { data } = fields.safeParse(decode(body));
	return Boolean(
		data &&
			(!data.status ||
				data.messageid === 'abc1234' ||
				data.to === 'test@test.com'),
	);
}

export function matchElasticEmailWebhook(request: RawWebhookRequest) {
	const id = header(request.headers, 'x-elasticemail-webhook-id');
	const signature = header(request.headers, 'x-elasticemail-signature');
	const data = fields.safeParse(decode(request.body)).data;
	return Boolean(
		id &&
			signature &&
			data &&
			(isRegistration(data) || statuses.has(data.status ?? '')),
	);
}

export function matchElasticEmailTenant(request: RawWebhookRequest) {
	const id = header(request.headers, 'x-elasticemail-webhook-id');
	return id && matchElasticEmailWebhook(request)
		? { linkType: 'webhook_id', externalId: id }
		: null;
}

/** Framework adapters can pass their unmodified request target and raw body here. */
export function verifyElasticEmailSignature(
	headers: RawWebhookRequest['headers'],
	method: 'GET' | 'POST',
	target: string,
	body: string,
	secret: string,
	now = Date.now(),
) {
	const timestamp = header(headers, 'x-elasticemail-timestamp');
	const signature = header(headers, 'x-elasticemail-signature');
	if (
		!timestamp ||
		!/^\d+$/.test(timestamp) ||
		Math.abs(now / 1000 - Number(timestamp)) > 300 ||
		!signature ||
		!secret ||
		!target.startsWith('/') ||
		target.startsWith('//') ||
		/[\r\n]/.test(target) ||
		(method === 'GET' && body !== '')
	)
		return false;
	const digest = createHmac('sha256', secret)
		.update(`${timestamp}\n${method}\n${target}\n${body}`)
		.digest();
	return signature.split(',').some((entry) => {
		const match = /^v1=([0-9a-f]{64})$/.exec(entry.trim());
		return match
			? timingSafeEqual(Buffer.from(match[1] ?? '', 'hex'), digest)
			: false;
	});
}

async function verified(ctx: ElasticEmailContext, request: WebhookRequest) {
	if (request.hubVerified === true) return true;
	const target =
		(ctx.tenantId === 'default'
			? ctx.options.webhookRequestTarget
			: undefined) ??
		(await tryGetStoredKey(() => ctx.keys.get_webhook_request_target()));
	return Boolean(
		target &&
			request.rawBody &&
			verifyElasticEmailSignature(
				request.headers,
				'POST',
				target,
				request.rawBody,
				ctx.key,
			),
	);
}

function schemaFor<T extends Status>(status: T) {
	return z.object({
		status: z.literal(status),
		transaction: fields.shape.transaction,
		messageid: fields.shape.messageid,
		date: fields.shape.date,
		channel: fields.shape.channel,
		category: fields.shape.category,
		country: fields.shape.country,
	});
}
type Event<T extends Status> = z.output<ReturnType<typeof schemaFor<T>>>;

function eventFor<T extends Status>(
	status: T,
): CorsairWebhook<ElasticEmailContext, unknown, Event<T>> {
	return {
		match: (request) =>
			!isRegistration(request.body) &&
			fields.safeParse(decode(request.body)).data?.status === status,
		handler: async (ctx, request) => {
			if (!(await verified(ctx, request))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Elastic Email signature',
				};
			}
			const parsed = schemaFor(status).safeParse(
				decode(request.rawBody ?? request.payload),
			);
			if (!parsed.success || isRegistration(parsed.data)) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Elastic Email event',
				};
			}
			return { success: true, statusCode: 200, data: parsed.data };
		},
	};
}

const testDelivery: CorsairWebhook<ElasticEmailContext, unknown, undefined> = {
	match: (request) => isRegistration(request.body),
	handler: async (ctx, request) => {
		if (!(await verified(ctx, request))) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Elastic Email signature',
			};
		}
		if (!isRegistration(request.rawBody ?? request.payload)) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Elastic Email test event',
			};
		}
		return { success: true, statusCode: 200 };
	},
};

export const elasticemailWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(eventTypes).map(([name, status]) => [
			name,
			eventFor(status),
		]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			ElasticEmailContext,
			unknown,
			Event<Events[K]>
		>;
	},
	registration: { testDelivery },
};

const eventSchemas = Object.fromEntries(
	Object.entries(eventTypes).map(([name, status]) => [
		`events.${name}`,
		{
			description: `Handle an Elastic Email ${status} delivery event.`,
			get payload() {
				return schemaFor(status);
			},
		},
	]),
) as unknown as {
	[K in keyof Events as `events.${K}`]: {
		description: string;
		payload: z.ZodType<Event<Events[K]>>;
	};
};

export const elasticemailWebhookSchemas = {
	...eventSchemas,
	'registration.testDelivery': {
		description: 'Acknowledge the signed webhook setup test.',
		get payload() {
			return z.undefined();
		},
	},
};
