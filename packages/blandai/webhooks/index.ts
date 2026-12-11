import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { BlandaiContext } from '../index';

/**
 * Bland POSTs to the `webhook` URL given to calls.send (or set on an inbound
 * number): the call's data once it ends, the in-call events picked with
 * `webhook_events`, and follow-up results (dispositions, citations, evals)
 * (https://docs.bland.ai/tutorials/post-call-webhooks). Every delivery is
 * signed with the organization's webhook signing secret: the hex HMAC-SHA256
 * of the body in `X-Webhook-Signature`
 * (https://docs.bland.ai/tutorials/webhook-signing). Deliveries name no
 * organization, so Corsair routes them by the `tenantId` on the webhook URL.
 */
export const BLANDAI_SIGNATURE_HEADER = 'x-webhook-signature';

/** The call record Bland posts when a call ends (the shape calls.get returns); fields Bland adds are kept. */
const completedCall = z.looseObject({
	call_id: z.string().min(1),
	c_id: z.string().nullish(),
	completed: z.boolean().nullish(),
	status: z.string().nullish(),
	queue_status: z.string().nullish(),
	to: z.string().nullish(),
	from: z.string().nullish(),
	inbound: z.boolean().nullish(),
	call_length: z.number().nullish(),
	price: z.number().nullish(),
	summary: z.string().nullish(),
	concatenated_transcript: z.string().nullish(),
	transcripts: z.array(z.looseObject({})).nullish(),
	variables: z.looseObject({}).nullish(),
	metadata: z.unknown().optional(),
	recording_url: z.string().nullish(),
	pathway_id: z.string().nullish(),
	batch_id: z.string().nullish(),
	error_message: z.string().nullish(),
	agent_version_id: z.string().nullish(),
	agent_dispositions: z.array(z.looseObject({})).nullish(),
	created_at: z.string().nullish(),
	end_at: z.string().nullish(),
});
export type BlandaiCallCompletedPayload = z.infer<typeof completedCall>;

/** One in-call event (`webhook_events`: queue, call, latency, webhook, tool, dynamic_data). */
const liveEvent = z.looseObject({
	call_id: z.string().min(1),
	category: z.string().min(1),
	message: z.string(),
	log_level: z.string().nullish(),
});
export type BlandaiCallLiveEventPayload = z.infer<typeof liveEvent>;

/** A result Bland sends after the call webhook: `dispositions`, `citations` or `evals`. */
const followUp = z.looseObject({
	call_id: z.string().min(1),
	event_type: z.string().min(1),
	timestamp: z.string().nullish(),
	agent_dispositions: z.array(z.looseObject({})).nullish(),
	citations: z.array(z.looseObject({})).nullish(),
});
export type BlandaiCallFollowUpPayload = z.infer<typeof followUp>;

type Kind = 'completed' | 'liveEvent' | 'followUp';

function bodyOf(body: unknown): Record<string, unknown> | undefined {
	try {
		const value = typeof body === 'string' ? JSON.parse(body) : body;
		return value && typeof value === 'object' && !Array.isArray(value)
			? (value as Record<string, unknown>)
			: undefined;
	} catch {
		return undefined;
	}
}

/** Which delivery this is: a follow-up names `event_type`, an in-call event `category`, the call record neither. */
function kindOf(body: unknown): Kind | undefined {
	const value = bodyOf(body);
	if (!value || typeof value.call_id !== 'string' || !value.call_id) {
		return undefined;
	}
	if (typeof value.event_type === 'string') return 'followUp';
	if (typeof value.category === 'string' && typeof value.message === 'string') {
		return 'liveEvent';
	}
	if (
		'completed' in value ||
		'queue_status' in value ||
		'concatenated_transcript' in value ||
		'status' in value
	) {
		return 'completed';
	}
	return undefined;
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const hits = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (hits.length !== 1) return undefined;
	const value = hits[0]?.[1];
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function sameHex(expected: string, given: string): boolean {
	const a = Buffer.from(expected, 'hex');
	const b = Buffer.from(given, 'hex');
	return a.length === b.length && a.length > 0 && timingSafeEqual(a, b);
}

/**
 * Bland's check: the hex HMAC-SHA256 of the body with the signing secret.
 * Bland's own example hashes `JSON.stringify(req.body)`, so the compact
 * serialization of the received JSON is accepted as well as the raw bytes;
 * both are rebuilt from what arrived and need the secret.
 */
export function verifyBlandaiWebhookSignature(
	// unknown: only the headers and raw body are read, never the parsed payload.
	request: Pick<WebhookRequest<unknown>, 'headers' | 'rawBody' | 'hubVerified'>,
	secret: string | undefined,
): { valid: boolean; error?: string } {
	// Hub checked the signature before forwarding the delivery.
	if (request.hubVerified === true) return { valid: true };
	if (!secret) {
		return {
			valid: false,
			error:
				'No Bland webhook signing secret: set webhookSecret (default tenant) or store webhook_signature',
		};
	}
	const signature = header(request.headers, BLANDAI_SIGNATURE_HEADER)?.trim();
	if (!signature) {
		return { valid: false, error: 'Missing X-Webhook-Signature header' };
	}
	if (!/^[0-9a-f]{64}$/i.test(signature)) {
		return {
			valid: false,
			error: 'Bland webhook signature is not hex SHA-256',
		};
	}
	if (!request.rawBody) {
		return {
			valid: false,
			error: 'Missing raw body for Bland signature verification',
		};
	}
	const candidates = [request.rawBody];
	try {
		const compact = JSON.stringify(JSON.parse(request.rawBody));
		if (compact !== request.rawBody) candidates.push(compact);
	} catch {
		// Not JSON: only the raw bytes can match.
	}
	const valid = candidates.some((body) =>
		sameHex(
			createHmac('sha256', secret).update(body, 'utf8').digest('hex'),
			signature,
		),
	);
	return valid
		? { valid: true }
		: { valid: false, error: 'Invalid Bland webhook signature' };
}

/**
 * Bland deliveries carry `X-Webhook-Signature` and a body with `call_id`.
 * Hub-routed retries skip this matcher (Hub names the plugin), so the header
 * check does not stop them.
 */
export function matchBlandaiWebhook(request: RawWebhookRequest): boolean {
	return (
		header(request.headers, BLANDAI_SIGNATURE_HEADER) !== undefined &&
		kindOf(request.body) !== undefined
	);
}

function webhook<T extends z.ZodType>(
	kind: Kind,
	schema: T,
): CorsairWebhook<BlandaiContext, z.infer<T>, z.infer<T>> {
	return {
		match: (request) => kindOf(request.body) === kind,
		handler: async (ctx, request) => {
			const body = bodyOf(request.rawBody ?? request.payload);
			const parsed =
				body && kindOf(body) === kind ? schema.safeParse(body) : undefined;
			if (!parsed?.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Bland webhook body',
				};
			}
			// `key` is the secret the keyBuilder returns for source 'webhook':
			// the webhookSecret option (default tenant) or the stored one.
			const verification = verifyBlandaiWebhookSignature(request, ctx.key);
			if (!verification.valid) {
				return {
					success: false,
					statusCode: 401,
					error: verification.error ?? 'Invalid Bland webhook signature',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

export const blandaiWebhooksNested = {
	calls: {
		completed: webhook('completed', completedCall),
		liveEvent: webhook('liveEvent', liveEvent),
		followUp: webhook('followUp', followUp),
	},
};

const confirm =
	"Bland may send a webhook more than once: deduplicate on `call_id` (and `event_type` or `message`). The signature shows the organization whose secret signed it sent it; read the call with calls.get to confirm it is this account's.";

export const blandaiWebhookSchemas = {
	'calls.completed': {
		description: `A call ended: its transcript, summary, variables, price and recording link (the shape calls.get returns). ${confirm}`,
		payload: completedCall,
		response: completedCall,
	},
	'calls.liveEvent': {
		description: `An event during a call, for the \`webhook_events\` the call asked for: \`category\` is queue, call, latency, webhook, tool or dynamic_data, \`message\` the log line. ${confirm}`,
		payload: liveEvent,
		response: liveEvent,
	},
	'calls.followUp': {
		description: `A result that arrives after the call webhook: \`event_type\` \`dispositions\` (agent disposition results), \`citations\` (citation extraction) or \`evals\` (workbench scores). ${confirm}`,
		payload: followUp,
		response: followUp,
	},
};
