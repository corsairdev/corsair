import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { DocuPipeContext } from '../index';

// https://docs.docupipe.ai/reference/webhooks
const fields = { jobId: z.string().min(1), documentId: z.string().min(1) };
const success = z.object({
	...fields,
	eventType: z.literal('document.processed.success'),
});
const failure = z.object({
	...fields,
	eventType: z.literal('document.processed.error'),
	errorMessage: z.string().nullish(),
});
const EVENTS = {
	'document.processed.success': success,
	'document.processed.error': failure,
} as const;
type EventName = keyof typeof EVENTS;

function isEventName(name: string): name is EventName {
	return Object.hasOwn(EVENTS, name);
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

// `unknown` because the body is untrusted until a schema parses it.
function bodyOf(request: RawWebhookRequest): unknown {
	if (typeof request.body !== 'string') return request.body;
	try {
		return JSON.parse(request.body);
	} catch {
		return undefined;
	}
}

/** The event a Svix-signed request carries, when it is one DocuPipe sends. */
export function docupipeEventName(
	request: RawWebhookRequest,
): EventName | undefined {
	if (!header(request.headers, 'svix-signature')) return undefined;
	const body = bodyOf(request);
	const name =
		typeof body === 'object' && body !== null && 'eventType' in body
			? body.eventType
			: undefined;
	return typeof name === 'string' && isEventName(name) ? name : undefined;
}

export function matchDocuPipeWebhook(request: RawWebhookRequest): boolean {
	return docupipeEventName(request) !== undefined;
}

/**
 * Svix's scheme: HMAC-SHA256 of `${svix-id}.${svix-timestamp}.${raw body}`
 * with the base64 key after `whsec_`, compared with every `v1,<base64>` entry
 * of `svix-signature`. Timestamps more than five minutes off are refused.
 */
export function verifyDocuPipeSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
	now: number = Date.now(),
): boolean {
	const id = header(request.headers, 'svix-id');
	const timestamp = header(request.headers, 'svix-timestamp');
	const signatures = header(request.headers, 'svix-signature');
	if (!id || !timestamp || !signatures || !request.rawBody) return false;
	if (!secret?.startsWith('whsec_')) return false;
	if (!/^\d+$/.test(timestamp)) return false;
	if (Math.abs(now - Number(timestamp) * 1000) > 300_000) return false;
	const encoded = secret.slice(6);
	if (!encoded || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return false;
	const key = Buffer.from(encoded, 'base64');
	if (key.length === 0) return false;
	const expected = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return signatures.split(/\s+/).some((entry) => {
		if (!/^v1,[A-Za-z0-9+/]{43}=$/.test(entry)) return false;
		const [version, signature] = entry.split(',');
		if (version !== 'v1' || !signature) return false;
		const candidate = Buffer.from(signature, 'base64');
		return (
			candidate.length === expected.length &&
			timingSafeEqual(candidate, expected)
		);
	});
}

type DocumentEvent<Name extends EventName> = z.infer<(typeof EVENTS)[Name]>;
type DocumentWebhook<Name extends EventName> = CorsairWebhook<
	DocuPipeContext,
	DocumentEvent<Name>,
	DocumentEvent<Name>
>;

function webhookFor<Payload extends { eventType: EventName }>(
	schema: z.ZodType<Payload>,
	name: Payload['eventType'],
) {
	return {
		match: (request: RawWebhookRequest) => docupipeEventName(request) === name,
		handler: async (
			ctx: Pick<DocuPipeContext, 'key'>,
			request: WebhookRequest,
		): Promise<WebhookResponse<Payload>> => {
			if (
				request.hubVerified !== true &&
				!verifyDocuPipeSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			}
			// Parse the verified bytes, not a separately parsed payload.
			try {
				const verified =
					request.rawBody !== undefined
						? JSON.parse(request.rawBody)
						: request.hubVerified === true
							? request.payload
							: undefined;
				return {
					success: true,
					data: schema.parse(verified),
				};
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			}
		},
	};
}

export const documentHandlers = {
	processed: webhookFor(success, 'document.processed.success'),
	failed: webhookFor(failure, 'document.processed.error'),
};

// Keep the public payload types specific while accepting untrusted input at the boundary.
export const docupipeWebhooks: {
	documents: {
		processed: DocumentWebhook<'document.processed.success'>;
		failed: DocumentWebhook<'document.processed.error'>;
	};
} = { documents: documentHandlers };
export const docupipeWebhookSchemas = {
	'documents.processed': {
		description: 'Document processing succeeded.',
		payload: success,
		response: success,
	},
	'documents.failed': {
		description: 'Document processing failed.',
		payload: failure,
		response: failure,
	},
} as const;
