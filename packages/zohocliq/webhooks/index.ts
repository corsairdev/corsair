import { createPublicKey, verify } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { asRecord, getHeader } from 'corsair/core';
import { z } from 'zod';
import { zohocliqRegionFromApiDomain } from '../auth';
import type { ZohoCliqContext } from '../index';

const signatureHeader = 'X-Cliq-Signature';
const schema = z.looseObject({
	response_url: z.string(),
	type: z.string().nullish(),
	timestamp: z.number().nullish(),
});
type Event = z.infer<typeof schema>;

function parse(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchZohoCliqTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const callback = asRecord(parse(request.body))?.response_url;
	if (typeof callback !== 'string') return null;
	try {
		const url = new URL(callback);
		if (
			url.protocol !== 'https:' ||
			url.username ||
			url.password ||
			!/^cliq\.(zoho\.|zohocloud\.ca$)/.test(url.hostname) ||
			!zohocliqRegionFromApiDomain(url.origin)
		)
			return null;
		const match = /^\/v2\/extensions\/([0-9]+)\/responses\/[0-9]+$/.exec(
			url.pathname,
		);
		return match?.[1]
			? { linkType: 'extension_id', externalId: match[1] }
			: null;
	} catch {
		return null;
	}
}

export function matchZohoCliqWebhook(request: RawWebhookRequest): boolean {
	return (
		getHeader(request.headers, signatureHeader) !== undefined &&
		matchZohoCliqTenantWebhook(request) !== null
	);
}

export function verifyZohoCliqSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	publicKey: string | undefined,
): boolean {
	const signature = getHeader(request.headers, signatureHeader);
	if (
		!signature ||
		signature.length > 2750 ||
		!/^[A-Za-z0-9+/]+={0,2}$/.test(signature) ||
		request.rawBody === undefined ||
		!publicKey?.trim()
	)
		return false;
	try {
		const key = publicKey.startsWith('-----BEGIN PUBLIC KEY-----')
			? createPublicKey(publicKey)
			: createPublicKey({
					key: Buffer.from(publicKey, 'base64'),
					format: 'der',
					type: 'spki',
				});
		return (
			key.asymmetricKeyType === 'rsa' &&
			verify(
				'sha256',
				Buffer.from(request.rawBody, 'utf8'),
				key,
				Buffer.from(signature, 'base64'),
			)
		);
	} catch {
		return false;
	}
}

const invoked: CorsairWebhook<ZohoCliqContext, Event, Event> = {
	match: (request) => matchZohoCliqTenantWebhook(request) !== null,
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyZohoCliqSignature(request, ctx.key)
		)
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Zoho Cliq signature',
			};
		const body = parse(request.rawBody ?? request.payload);
		const event = schema.safeParse(body);
		if (
			!event.success ||
			!matchZohoCliqTenantWebhook({ headers: request.headers, body })
		)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Zoho Cliq extension payload',
			};
		return { success: true, data: event.data };
	},
};
export const zohocliqWebhooks = { extensions: { invoked } };
export const zohocliqWebhookSchemas = {
	'extensions.invoked': { payload: schema, response: schema },
} satisfies RequiredPluginWebhookSchemas<typeof zohocliqWebhooks>;
