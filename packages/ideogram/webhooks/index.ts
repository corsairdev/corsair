import type { KeyObject } from 'node:crypto';
import {
	verify as checkSignature,
	createHash,
	createPublicKey,
} from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { IdeogramContext, IdeogramPluginOptions } from '../index';

const event = z.object({
	generation_id: z.string().regex(/^[\w-]{1,256}$/),
	created: z.iso.datetime({ offset: true }),
});
type Event = z.output<typeof event>;
type Delivery = Pick<WebhookRequest, 'rawBody' | 'headers'>;
function header(req: Pick<Delivery, 'headers'>, key: string) {
	const entries = Object.entries(req.headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const value = entries[0]?.[1];
	return entries.length === 1 && typeof value === 'string' ? value : undefined;
}
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}
export function match(req: RawWebhookRequest) {
	return !!header(req, 'x-ideogram-webhook-signature') && !!parse(req.body);
}

const jwks = z.object({
	keys: z
		.array(
			z.object({
				kty: z.literal('OKP'),
				crv: z.literal('Ed25519'),
				x: z.string().regex(/^[\w-]{43}$/),
			}),
		)
		.min(1)
		.max(32),
});
let cached: { keys: KeyObject[]; expires: number } | undefined;
let loading: Promise<KeyObject[]> | undefined;
async function loadKeys() {
	const response = await fetch(
		'https://api.ideogram.ai/v1/.well-known/jwks.json',
		{
			credentials: 'omit',
			redirect: 'error',
			signal: AbortSignal.timeout(5000),
		},
	);
	if (!response.ok) throw new Error('Unable to fetch Ideogram public keys');
	const keys = jwks
		.parse(await response.json())
		.keys.map((key) => createPublicKey({ key, format: 'jwk' }));
	cached = { keys, expires: Date.now() + 3600000 };
	return keys;
}
function refresh() {
	loading ??= loadKeys().finally(() => {
		loading = undefined;
	});
	return loading;
}
async function verify(req: Delivery, account: string) {
	const id = header(req, 'x-ideogram-webhook-generation-id'),
		user = header(req, 'x-ideogram-webhook-user-id'),
		ts = header(req, 'x-ideogram-webhook-timestamp'),
		digest = header(req, 'x-ideogram-webhook-signature');
	if (
		!req.rawBody ||
		!user ||
		user !== account ||
		!id ||
		id !== parse(req.rawBody)?.generation_id ||
		!ts ||
		!/^\d{1,12}$/.test(ts) ||
		Math.abs(Date.now() - Number(ts) * 1000) > 300000 ||
		!digest ||
		!/^[0-9a-f]{128}$/.test(digest)
	)
		return false;
	const hash = createHash('sha256').update(req.rawBody).digest('hex');
	const message = Buffer.from([id, user, ts, hash].join('\n'));
	const valid = (key: KeyObject) =>
		checkSignature(null, message, key, Buffer.from(digest, 'hex'));
	try {
		if (cached && cached.expires > Date.now() && cached.keys.some(valid))
			return true;
		return (await refresh()).some(valid);
	} catch {
		throw new Error('Ideogram verification keys unavailable');
	}
}
export const webhookContract = {
	verify,
	eventName: (req: Delivery) => (parse(req.rawBody) ? 'events.receive' : null),
};
// Core calls the handler after before. A refused preflight must stay refused
// even if the timestamp or the key service changes before that second call.
const refused = new WeakMap<
	WebhookRequest,
	Pick<WebhookResponse, 'success' | 'statusCode' | 'error'>
>();
const verified = new WeakSet<WebhookRequest>();
const receive: CorsairWebhook<IdeogramContext, Event, Event> = {
	match: (req) => !!parse(req.body),
	handler: async (ctx, req) => {
		const failure = refused.get(req);
		if (failure) {
			refused.delete(req);
			return failure;
		}
		const fromHook = verified.delete(req);
		if (!fromHook && req.hubVerified !== true) {
			try {
				if (!(await verify(req, ctx.key)))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid webhook signature',
					};
			} catch {
				return {
					success: false,
					statusCode: 503,
					error: 'Ideogram verification keys unavailable',
				};
			}
		}
		const data = parse(fromHook ? req.payload : (req.rawBody ?? req.payload));
		if (!data)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid webhook payload',
			};
		return { success: true, data };
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = {
	'events.receive': {
		description:
			'A signed generation completed. Only the generation ID and creation time are returned.',
		payload: event,
		response: event,
	},
};
export function authenticatedHooks(
	hooks: IdeogramPluginOptions['webhookHooks'],
): IdeogramPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return { events: { receive: guard(receive, hooks.events?.receive) } };
}
type DeliveryResult<T> = BeforeHookResult<IdeogramContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<IdeogramContext, T, T>,
	hooks?: {
		before?: (
			ctx: IdeogramContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: IdeogramContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: IdeogramContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) {
				const request = { ...args };
				refused.set(request, {
					success: false,
					statusCode: result.statusCode,
					error: result.error,
				});
				return { ctx, args: request };
			}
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
