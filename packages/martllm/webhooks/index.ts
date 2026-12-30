import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { job } from '../endpoints';
import type { MartLLMContext } from '../index';

// https://martllm.com/docs/media#callbacks
// When a job with a callback_url has ended for good and its bill is final,
// MartLLM POSTs the same JSON that reading the job returns, with
//   MartLLM-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<raw body>">
//   MartLLM-Event:     job.<status>
//   MartLLM-Event-Id:  <job id>:<status> (the same on every retry)
// signed with the account's webhook secret (Dashboard > Keys > For developers).
// A non-2xx answer is retried after 30 s, 2 min, 10 min, 30 min and 2 h; each
// try is signed again, so its t is fresh.

/** How old a signature's t may be, either way. */
export const TOLERANCE_SECONDS = 300;

type Headers = RawWebhookRequest['headers'];
function header(headers: Headers, name: string) {
	const fields = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = fields.length === 1 ? fields[0]?.[1] : undefined;
	return typeof value === 'string' && value.length <= 2048 ? value : '';
}

type Ended = 'succeeded' | 'failed' | 'canceled' | 'expired';
const payloads = {
	succeeded: job.extend({ status: z.literal('succeeded') }),
	failed: job.extend({ status: z.literal('failed') }),
	canceled: job.extend({ status: z.literal('canceled') }),
	expired: job.extend({ status: z.literal('expired') }),
};
const event = z.discriminatedUnion('status', [
	payloads.succeeded,
	payloads.failed,
	payloads.canceled,
	payloads.expired,
]);
type Event = z.infer<typeof event>;

// unknown: adapters may hand over raw text or parsed JSON. Only the schema sets its shape.
function parse(body: unknown): Event | undefined {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

/** The event the delivery carries, when the header and the body agree. unknown: see parse. */
function name(headers: Headers, raw: unknown): Ended | null {
	const data = parse(raw);
	if (!data) return null;
	const said = header(headers, 'martllm-event');
	if (said && said !== `job.${data.status}`) return null;
	return data.status;
}

export function verify(
	headers: Headers,
	raw: string | undefined,
	secret: string,
	now = Date.now(),
) {
	const signature = header(headers, 'martllm-signature');
	if (!secret.trim() || raw === undefined || !signature) return false;
	let t = '';
	const sigs: string[] = [];
	for (const part of signature.split(',')) {
		const [k, v = ''] = part.trim().split('=', 2);
		if (k === 't') t = v;
		else if (k === 'v1' && /^[a-f0-9]{64}$/.test(v)) sigs.push(v);
	}
	if (!/^\d{1,12}$/.test(t) || sigs.length === 0) return false;
	if (Math.abs(now / 1000 - Number(t)) > TOLERANCE_SECONDS) return false;
	const expected = createHmac('sha256', secret).update(`${t}.${raw}`).digest();
	return sigs.some((sig) => timingSafeEqual(expected, Buffer.from(sig, 'hex')));
}

export const webhookContract: PluginWebhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ headers, rawBody }) => {
		const status = name(headers, rawBody);
		return status ? `jobs.${status}` : null;
	},
};

export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(
		header(headers, 'martllm-signature') && name(headers, body) !== null,
	);
}

// unknown: the body of a delivery, which parse() narrows.
function receive(
	status: Ended,
): CorsairWebhook<MartLLMContext, unknown, Event> {
	return {
		match: ({ headers, body }) => name(headers, body) === status,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verify(request.headers, request.rawBody, ctx.key ?? '')
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid MartLLM signature',
				};
			const raw = request.rawBody ?? request.payload;
			const data = parse(raw);
			if (data?.status !== status || name(request.headers, raw) !== status)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid MartLLM job event',
				};
			return { success: true, statusCode: 200, data };
		},
	};
}

export const webhooks = {
	jobs: {
		succeeded: receive('succeeded'),
		failed: receive('failed'),
		canceled: receive('canceled'),
		expired: receive('expired'),
	},
};

export const webhookSchemas = {
	'jobs.succeeded': {
		payload: payloads.succeeded,
		description:
			'A job finished and was billed: results[].url holds the files and usage.cost_usd the final cost.',
	},
	'jobs.failed': {
		payload: payloads.failed,
		description: 'A job failed; nothing was charged. error.message says why.',
	},
	'jobs.canceled': {
		payload: payloads.canceled,
		description: 'A job was stopped on request; nothing was charged.',
	},
	'jobs.expired': {
		payload: payloads.expired,
		description: 'A job did not finish in time; nothing was charged.',
	},
};
