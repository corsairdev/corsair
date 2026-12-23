import type { KeyObject } from 'node:crypto';
import {
	constants,
	createHmac,
	createPublicKey,
	timingSafeEqual,
	verify,
} from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { ContentstackRegion } from '../config';
import { connectionSchema, regions } from '../config';
import type { ContentstackContext } from '../index';
import { cleanContentstackOutput } from '../privacy';

const certificateHeader = 'x-contentstack-request-signature';
const hmacHeader = 'x-contentstack-hmac-signature';
const envelope = z.looseObject({
	api_key: z.string().min(1),
	module: z.string(),
	event: z.string(),
	triggered_at: z.string().optional(),
	data: z.record(z.string(), z.unknown()),
});
const payloadFor = <M extends string, E extends string>(module: M, event: E) =>
	envelope
		.omit({ api_key: true })
		.extend({ module: z.literal(module), event: z.literal(event) });

function body(value: unknown) {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value) as unknown;
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function matchContentstack(request: RawWebhookRequest): boolean {
	return (
		Boolean(
			header(request.headers, certificateHeader) ||
				header(request.headers, hmacHeader),
		) && envelope.safeParse(body(request.body)).success
	);
}

export function matchStack(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const event = envelope.safeParse(body(request.body));
	return event.success
		? { linkType: 'stack_key', externalId: event.data.api_key }
		: null;
}

const publicKeys = new Map<
	ContentstackRegion,
	{ until: number; key: KeyObject }
>();

async function signingKey(region: ContentstackRegion) {
	const cached = publicKeys.get(region);
	if (cached && cached.until > Date.now()) return cached.key;
	const response = await fetch(
		regions[region][1] + '/.well-known/public-keys.json',
		{
			signal: AbortSignal.timeout(5000),
			redirect: 'error',
		},
	);
	if (!response.ok)
		throw new Error('Contentstack signing keys are unavailable.');
	const parsed = z
		.object({ 'signing-key': z.string() })
		.parse(await response.json());
	const key = createPublicKey({
		key: parsed['signing-key'],
		format: 'pem',
		type: 'pkcs1',
	});
	publicKeys.set(region, { until: Date.now() + 5 * 60_000, key });
	return key;
}

function validTime(time: number) {
	const age = Date.now() - time;
	return Number.isFinite(time) && age >= -5 * 60_000 && age <= 60 * 60_000;
}

function verifyHmac(signature: string, raw: string, secret: string) {
	const parts = signature.split(',').map((part) => part.trim());
	const times = parts.filter((part) => /^t=\d+$/.test(part));
	if (times.length !== 1 || !times[0]) return false;
	const stamp = times[0].slice(2);
	if (!validTime(Number(stamp) * 1000)) return false;
	const expected = createHmac('sha256', secret)
		.update(`${stamp}.${raw}`)
		.digest();
	return parts
		.filter((part) => /^v1=[\da-f]{64}$/i.test(part))
		.some((part) =>
			timingSafeEqual(Buffer.from(part.slice(3), 'hex'), expected),
		);
}

const unauthorized = {
	success: false,
	statusCode: 401,
	error: 'Invalid Contentstack webhook signature.',
} as const;
function event<M extends string, E extends string>(module: M, eventName: E) {
	const schema = payloadFor(module, eventName);
	const webhook: CorsairWebhook<
		ContentstackContext,
		unknown,
		z.infer<typeof schema>
	> = {
		match: (request) => {
			const parsed = envelope.safeParse(body(request.body));
			return (
				parsed.success &&
				parsed.data.module === module &&
				parsed.data.event === eventName
			);
		},
		handler: async (ctx, request) => {
			const payload = envelope.safeParse(
				request.rawBody === undefined ? request.payload : body(request.rawBody),
			);
			if (!payload.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Contentstack event body.',
				};
			const settings = ctx.key
				? connectionSchema.safeParse(JSON.parse(ctx.key))
				: undefined;
			if (settings?.success && settings.data.stackKey !== payload.data.api_key)
				return {
					success: false,
					statusCode: 200,
					error: 'Contentstack stack is not linked to this tenant.',
				};
			if (!request.hubVerified) {
				if (!settings?.success)
					return {
						success: false,
						statusCode: 200,
						error: 'Contentstack stack is not linked to this tenant.',
					};
				const raw = request.rawBody;
				if (raw === undefined) return unauthorized;
				const hmac = header(request.headers, hmacHeader);
				if (hmac) {
					if (
						!settings.data.webhookSecret ||
						!verifyHmac(hmac, raw, settings.data.webhookSecret)
					)
						return unauthorized;
				} else {
					const certificate = header(request.headers, certificateHeader);
					const signatures =
						certificate
							?.split(',')
							.map((part) => part.trim())
							.filter((part) => /^v1=[\w+/]+=*$/.test(part)) ?? [];
					if (
						!signatures.length ||
						!validTime(Date.parse(payload.data.triggered_at ?? ''))
					)
						return unauthorized;
					try {
						const key = await signingKey(settings.data.region);
						const valid = signatures.some((part) =>
							verify(
								'sha256',
								Buffer.from(raw),
								{
									key,
									padding: constants.RSA_PKCS1_PSS_PADDING,
									saltLength: 32,
								},
								Buffer.from(part.slice(3), 'base64'),
							),
						);
						if (!valid) return unauthorized;
					} catch {
						return {
							success: false,
							statusCode: 503,
							error: 'Contentstack signing keys are unavailable.',
						};
					}
				}
			}
			const data = schema.safeParse(
				cleanContentstackOutput(
					payload.data,
					[payload.data.api_key],
					payload.data.api_key,
				),
			);
			return data.success
				? { success: true, data: data.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Contentstack event.',
					};
		},
	};
	return { webhook, schema };
}

const entry = {
	created: event('entry', 'create'),
	updated: event('entry', 'update'),
	deleted: event('entry', 'delete'),
	published: event('entry', 'publish'),
	unpublished: event('entry', 'unpublish'),
};
const asset = {
	created: event('asset', 'create'),
	updated: event('asset', 'update'),
	deleted: event('asset', 'delete'),
	published: event('asset', 'publish'),
	unpublished: event('asset', 'unpublish'),
};

export const webhooks = {
	entry: {
		created: entry.created.webhook,
		updated: entry.updated.webhook,
		deleted: entry.deleted.webhook,
		published: entry.published.webhook,
		unpublished: entry.unpublished.webhook,
	},
	asset: {
		created: asset.created.webhook,
		updated: asset.updated.webhook,
		deleted: asset.deleted.webhook,
		published: asset.published.webhook,
		unpublished: asset.unpublished.webhook,
	},
};

export const webhookSchemas = {
	'entry.created': { payload: entry.created.schema },
	'entry.updated': { payload: entry.updated.schema },
	'entry.deleted': { payload: entry.deleted.schema },
	'entry.published': { payload: entry.published.schema },
	'entry.unpublished': { payload: entry.unpublished.schema },
	'asset.created': { payload: asset.created.schema },
	'asset.updated': { payload: asset.updated.schema },
	'asset.deleted': { payload: asset.deleted.schema },
	'asset.published': { payload: asset.published.schema },
	'asset.unpublished': { payload: asset.unpublished.schema },
};
