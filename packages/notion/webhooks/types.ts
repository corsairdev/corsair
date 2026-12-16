import type {
	CorsairWebhookMatcher,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import crypto from 'crypto';
import { z } from 'zod';

// ─────────────────────────────────────────────────────────────────────────────
// Zod Schemas
// ─────────────────────────────────────────────────────────────────────────────

const NotionUserReferenceSchema = z.object({
	id: z.string(),
	type: z.string().optional(),
});

// https://developers.notion.com/reference/webhooks-events-delivery
export const PAGE_EVENT_TYPES = [
	'page.created',
	'page.content_updated',
	'page.properties_updated',
	'page.deleted',
	'page.moved',
	'page.undeleted',
] as const;

// https://developers.notion.com/reference/webhooks-events-delivery
export const NotionWebhookPayloadSchema = z.object({
	id: z.string(),
	timestamp: z.string(),
	workspace_id: z.string(),
	workspace_name: z.string().optional(),
	subscription_id: z.string().optional(),
	integration_id: z.string().optional(),
	api_version: z.string().optional(),
	type: z.string(),
	authors: z.array(NotionUserReferenceSchema).optional(),
	accessible_by: z.array(NotionUserReferenceSchema).optional(),
	attempt_number: z.number().optional(),
	entity: z.object({ id: z.string(), type: z.string() }).loose(),
	data: z.record(z.string(), z.unknown()).optional(),
});

export const NotionVerificationPayloadSchema = z.object({
	verification_token: z.string(),
});

export const VerificationEventSchema = z.object({
	type: z.literal('url_verification'),
	verification_token: z.string(),
});

export const PageEventSchema = NotionWebhookPayloadSchema.extend({
	type: z.enum(PAGE_EVENT_TYPES),
});

// ─────────────────────────────────────────────────────────────────────────────
// TypeScript Interfaces
// ─────────────────────────────────────────────────────────────────────────────

export interface NotionWebhookPayload {
	id: string;
	timestamp: string;
	workspace_id: string;
	workspace_name?: string;
	subscription_id?: string;
	integration_id?: string;
	api_version?: string;
	type: string;
	authors?: Array<{ id: string; type?: string }>;
	accessible_by?: Array<{ id: string; type?: string }>;
	attempt_number?: number;
	entity: { id: string; type: string; [key: string]: unknown };
	// Event-specific (parent, updated_properties, ...); see the events reference.
	data?: { [key: string]: unknown };
}

export type VerificationEvent = {
	type: 'url_verification';
	verification_token: string;
};

export type PageEventType = (typeof PAGE_EVENT_TYPES)[number];

export interface PageEvent<T extends PageEventType = PageEventType>
	extends NotionWebhookPayload {
	type: T;
}

export type NotionWebhookOutputs = {
	verification: VerificationEvent;
	pageCreated: PageEvent<'page.created'>;
	pageContentUpdated: PageEvent<'page.content_updated'>;
	pagePropertiesUpdated: PageEvent<'page.properties_updated'>;
	pageDeleted: PageEvent<'page.deleted'>;
	pageMoved: PageEvent<'page.moved'>;
	pageUndeleted: PageEvent<'page.undeleted'>;
};

function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return null;
	}
}

export function createNotionMatch(eventType: string): CorsairWebhookMatcher {
	return (request: RawWebhookRequest) => {
		if (eventType === 'url_verification') {
			// Asserting as VerificationEvent because parseBody returns unknown and the
			// verification token check is the sole purpose of this matcher path.
			const parsedBody = parseBody(request.body) as VerificationEvent;
			return !!parsedBody.verification_token;
		}
		// Asserting as NotionWebhookPayload because parseBody returns unknown and we
		// only need to read the top-level `type` field for routing purposes here.
		const parsedBody = parseBody(request.body) as NotionWebhookPayload;
		return parsedBody.type === eventType;
	};
}

export function verifyNotionWebhookSignature(
	request: WebhookRequest<unknown>,
	secret: string,
): { valid: boolean; error?: string } {
	if (request.hubVerified === true) {
		return { valid: true };
	}
	if (!secret) {
		return { valid: false, error: 'Missing webhook secret' };
	}

	const rawBody = request.rawBody;
	if (!rawBody) {
		return {
			valid: false,
			error: 'Missing raw body for signature verification',
		};
	}

	const headers = request.headers;
	const signature = Array.isArray(headers['x-notion-signature'])
		? headers['x-notion-signature'][0]
		: headers['x-notion-signature'];

	if (!signature) {
		return {
			valid: false,
			error: 'Missing x-notion-signature header',
		};
	}

	let bodyString: string;
	try {
		bodyString =
			typeof rawBody === 'string' ? rawBody : JSON.stringify(rawBody);
	} catch (error) {
		return {
			valid: false,
			error: `Failed to parse body: ${error instanceof Error ? error.message : 'unknown error'}`,
		};
	}

	const calculatedSignature = `sha256=${crypto
		.createHmac('sha256', secret)
		.update(bodyString)
		.digest('hex')}`;

	try {
		const isValid = crypto.timingSafeEqual(
			Buffer.from(calculatedSignature),
			Buffer.from(signature),
		);

		return {
			valid: isValid,
			error: isValid ? undefined : 'Invalid signature',
		};
	} catch (error) {
		return {
			valid: false,
			error: `Signature verification failed: ${error instanceof Error ? error.message : 'unknown error'}`,
		};
	}
}
