import { createHash, createPublicKey, verify } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { ebayOAuth, resolveEbayTarget } from '../auth';
import type { EbayContext } from '../index';

const bodySchema = z.looseObject({
	metadata: z.looseObject({ topic: z.string() }),
	notification: z.looseObject({
		notificationId: z.string(),
		data: z.looseObject({
			userId: z.string().nullish(),
			sellerId: z.string().nullish(),
		}),
	}),
});
const signatureSchema = z.object({
	kid: z.string().regex(/^[a-zA-Z0-9_-]{1,120}$/),
	alg: z.string().regex(/^ecdsa$/i),
	digest: z.string().regex(/^sha256$/i),
	signature: z
		.string()
		.regex(/^[A-Za-z0-9+/]+={0,2}$/)
		.max(256),
});
const challengeSchema = z.looseObject({
	challengeCode: z.string().min(1).max(512),
});
type Notice = z.infer<typeof bodySchema>;
type Challenge = z.infer<typeof challengeSchema>;

function parseJson(text: unknown): unknown {
	if (typeof text !== 'string') return text;
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

function readSignature(headers: RawWebhookRequest['headers']) {
	const header = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-ebay-signature',
	)?.[1];
	if (
		typeof header !== 'string' ||
		header.length > 2048 ||
		!/^[A-Za-z0-9+/]+={0,2}$/.test(header)
	)
		return undefined;
	return signatureSchema.safeParse(
		parseJson(Buffer.from(header, 'base64').toString('utf8')),
	).data;
}

function challenge(query: RawWebhookRequest['query']) {
	return challengeSchema.safeParse(query).data;
}

export function matchEbayTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (readSignature(request.headers)) {
		const parsed = bodySchema.safeParse(parseJson(request.body));
		const id =
			parsed.data?.notification.data.userId ??
			parsed.data?.notification.data.sellerId;
		return id ? { linkType: 'ebay_user_id', externalId: id } : null;
	}
	const destination = request.query?.ebay_destination_id;
	return challenge(request.query) &&
		typeof destination === 'string' &&
		destination
		? { linkType: 'ebay_destination_id', externalId: destination }
		: null;
}

export function matchEbayWebhook(request: RawWebhookRequest) {
	return matchEbayTenantWebhook(request) !== null;
}

const publicKeys = new Map<string, { value: string; expires: number }>();

async function fetchVerificationKey(
	ctx: EbayContext,
	keyId: string,
): Promise<string> {
	const { base } = resolveEbayTarget({ key: '', options: ctx.options });
	const cacheKey = `${base}/${keyId}`;
	const cached = publicKeys.get(cacheKey);
	if (cached && cached.expires > Date.now()) return cached.value;
	const provided =
		ctx.options.notificationClientId && ctx.options.notificationClientSecret;
	const credentials = provided
		? {
				client_id: ctx.options.notificationClientId,
				client_secret: ctx.options.notificationClientSecret,
			}
		: ctx.keys && 'get_integration_credentials' in ctx.keys
			? await ctx.keys.get_integration_credentials()
			: {};
	if (!credentials.client_id || !credentials.client_secret) {
		throw new Error(
			'Configure eBay application credentials for notification verification',
		);
	}
	const options = {
		redirect: 'error',
		signal: AbortSignal.timeout(10_000),
	} as const;
	const oauth = await fetch(ebayOAuth(ctx.options).tokenUrl, {
		...options,
		method: 'POST',
		headers: {
			Authorization: `Basic ${Buffer.from(`${credentials.client_id}:${credentials.client_secret}`).toString('base64')}`,
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			scope: 'https://api.ebay.com/oauth/api_scope',
		}),
	});
	if (!oauth.ok)
		throw new Error(
			`eBay notification authentication failed (${oauth.status})`,
		);
	const token = z
		.object({ access_token: z.string().min(1) })
		.parse(await oauth.json()).access_token;
	const response = await fetch(
		`${base}/commerce/notification/v1/public_key/${encodeURIComponent(keyId)}`,
		{
			...options,
			headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
		},
	);
	if (!response.ok)
		throw new Error(`eBay notification key lookup failed (${response.status})`);
	const { key } = z
		.object({ key: z.string().min(1) })
		.parse(await response.json());
	const value = key.startsWith('-----BEGIN PUBLIC KEY-----')
		? key
		: `-----BEGIN PUBLIC KEY-----\n${key}\n-----END PUBLIC KEY-----`;
	if (publicKeys.size >= 128) {
		const oldest = publicKeys.keys().next().value;
		if (oldest) publicKeys.delete(oldest);
	}
	publicKeys.set(cacheKey, { value, expires: Date.now() + 3_600_000 });
	return value;
}

const receive: CorsairWebhook<EbayContext, Notice, Notice> = {
	match: (request) =>
		Boolean(readSignature(request.headers)) && matchEbayWebhook(request),
	handler: async (ctx, request) => {
		const signature = readSignature(request.headers);
		if (request.hubVerified !== true) {
			if (!signature || !request.rawBody)
				return {
					success: false,
					statusCode: 412,
					error: 'Missing eBay notification signature',
				};
			const key = createPublicKey(
				await fetchVerificationKey(ctx, signature.kid),
			);
			if (
				key.asymmetricKeyType !== 'ec' ||
				!verify(
					'sha256',
					Buffer.from(request.rawBody),
					key,
					Buffer.from(signature.signature, 'base64'),
				)
			) {
				return {
					success: false,
					statusCode: 412,
					error: 'Invalid eBay notification signature',
				};
			}
		}
		const body = bodySchema.safeParse(
			parseJson(request.rawBody ?? request.payload),
		);
		return body.success
			? { success: true, statusCode: 204, data: body.data }
			: { success: false, statusCode: 400, error: 'Invalid eBay notification' };
	},
};

const verifyEndpoint: CorsairWebhook<
	EbayContext,
	Challenge,
	{ challengeResponse: string }
> = {
	match: (request) =>
		!readSignature(request.headers) && matchEbayWebhook(request),
	handler: async (ctx, request) => {
		const value = challenge(request.query)?.challengeCode;
		const endpoint = ctx.options.notificationEndpoint;
		if (!value || !endpoint || !ctx.key) {
			return {
				success: false,
				statusCode: 400,
				error: 'Missing eBay destination verification data',
			};
		}
		const challengeResponse = createHash('sha256')
			.update(value)
			.update(ctx.key)
			.update(endpoint)
			.digest('hex');
		return {
			success: true,
			data: { challengeResponse },
			returnToSender: { challengeResponse },
		};
	},
};

export const ebayWebhooks = { notifications: { receive, verifyEndpoint } };
export const ebayWebhookSchemas = {
	'notifications.receive': {
		description: 'Signed eBay event carrying the seller or user identifier.',
		payload: bodySchema,
		response: bodySchema,
	},
	'notifications.verifyEndpoint': {
		description: 'Verify an eBay notification destination.',
		payload: challengeSchema,
		response: z.object({ challengeResponse: z.string() }),
	},
};
