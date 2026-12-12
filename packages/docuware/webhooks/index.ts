import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedValue } from '../client';
import type { DocuWareContext } from '../index';

const base = z.object({
	organizationId: z.uuid(),
	documentId: z.union([z.int().positive(), z.string().regex(/^\d+$/)]),
	fileCabinetId: z.uuid().optional(),
});
const stored = base.extend({ event: z.literal('documentStored') });
const changed = base.extend({ event: z.literal('indexChanged') });
const event = z.discriminatedUnion('event', [stored, changed]);

// Requests may arrive decoded or as JSON text. Only the event schema can narrow either form.
function parse(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function signatureOf(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-docuware-signature',
	);
	const signature = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof signature === 'string' ? signature : undefined;
}

// The signature covers the entire untrusted body, including fields the event schema drops.
export function verifiesDocuWare(
	body: unknown,
	signature: string,
	passphrase: string,
) {
	let received: Buffer;
	if (/^[a-f0-9]{128}$/i.test(signature))
		received = Buffer.from(signature, 'hex');
	else if (/^[A-Za-z0-9+/]{86}==$/.test(signature))
		received = Buffer.from(signature, 'base64');
	else return false;
	// DocuWare KBA-37955 signs the minimized JSON body with HMAC-SHA512.
	const text = JSON.stringify(parse(body));
	if (!text || received.length !== 64) return false;
	const expected = createHmac('sha512', passphrase)
		.update(text, 'utf8')
		.digest();
	return timingSafeEqual(expected, received);
}

export function matchDocuWareTenant(request: RawWebhookRequest) {
	const result = event.safeParse(parse(request.body));
	return result.success
		? {
				linkType: 'webhook_org_id',
				externalId: result.data.organizationId.toLowerCase(),
			}
		: null;
}

export function matchDocuWareWebhook(request: RawWebhookRequest) {
	return !!signatureOf(request.headers) && !!matchDocuWareTenant(request);
}

// The SDK passes an unvalidated request. Only the validated event may reach after hooks.
function handler<Event extends z.infer<typeof event>['event']>(
	kind: Event,
): CorsairWebhook<DocuWareContext, unknown, z.infer<typeof event>> {
	return {
		match: (request) => {
			const result = event.safeParse(parse(request.body));
			return result.success && result.data.event === kind;
		},
		handler: async (ctx, request) => {
			const input = request.rawBody ?? request.payload;
			const result = event.safeParse(parse(input));
			if (!result.success || result.data.event !== kind)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid DocuWare event',
				};
			if (!request.hubVerified) {
				const config = await storedValue(() =>
					ctx.keys?.get_webhook_org_id?.(),
				);
				const org =
					config ||
					((ctx.tenantId ?? 'default') === 'default'
						? ctx.options.webhookOrganizationId
						: undefined);
				const signature = signatureOf(request.headers);
				if (
					!org ||
					org.toLowerCase() !== result.data.organizationId.toLowerCase() ||
					!signature ||
					!ctx.key ||
					!verifiesDocuWare(input, signature, ctx.key)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid DocuWare signature or organization',
					};
				}
			}
			const payload = result.data;
			// Replacing a matching identifier would change the referenced document.
			// Reject the event before the SDK can dispatch a successful after hook.
			const secret = ctx.key;
			if (
				secret &&
				Object.values(payload).some(
					(value) =>
						String(value) === secret ||
						(secret.length >= 6 && String(value).includes(secret)),
				)
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid DocuWare event',
				};
			}
			return { success: true, statusCode: 202, data: payload };
		},
	};
}

export const docuwareWebhooks = {
	documents: {
		stored: handler('documentStored'),
		indexChanged: handler('indexChanged'),
	},
};
export const docuwareWebhookSchemas = {
	'documents.stored': {
		payload: stored,
		description: 'A file cabinet notification when DocuWare stores a document.',
	},
	'documents.indexChanged': {
		payload: changed,
		description:
			'A file cabinet notification when DocuWare changes document index values.',
	},
};
