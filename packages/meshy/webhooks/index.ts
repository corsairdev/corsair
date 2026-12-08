import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { MeshyContext } from '../index';

/**
 * Meshy POSTs a task update to each active webhook of the Meshy user the task
 * ran as: one while the task is `IN_PROGRESS` and one when it reaches a final
 * status (https://docs.meshy.ai/api/v2/webhooks). Webhooks are set up on
 * Meshy's Webhooks page (https://www.meshy.ai/developers/webhooks), not
 * through the API. A webhook on payload version v2 sends the v2 task object,
 * as tasks.get returns it, for every task type.
 */
export const MESHY_WEBHOOK_HEADERS = {
	/** The webhook's secret, sent as is with every delivery. */
	secret: 'x-meshy-api-webhook-secret-key',
	/** The ID of the Meshy user who owns the webhook. */
	userId: 'x-meshy-api-webhook-user-id',
	/** `v2` when the body is the v2 task object, `v1` for the v1 body. */
	version: 'meshy-webhook-version',
	/** `true` on a delivery sent with Send test on the Webhooks page. */
	test: 'meshy-webhook-test',
} as const;

const statuses = ['IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'CANCELED'] as const;
type DeliveredStatus = (typeof statuses)[number];

/**
 * The v2 task object. `progress` is 50 in an `IN_PROGRESS` delivery, 100 when
 * the task succeeded and 0 when it failed or was canceled. `output` holds the
 * results, shaped by `type` (see tasks.get); fields Meshy adds are kept.
 */
const task = z.looseObject({
	id: z.string().min(1),
	type: z.string().min(1),
	status: z.enum(statuses),
	progress: z.number().nullish(),
	created_at: z.number().nullish(),
	started_at: z.number().nullish(),
	finished_at: z.number().nullish(),
	/**
	 * When the download URLs in `output` stop working, in Unix milliseconds:
	 * 3 days after `finished_at`. Always `null` for the three Text to 3D task
	 * types and on Enterprise plans, which keep files.
	 */
	expires_at: z.number().nullish(),
	preceding_tasks: z.number().nullish(),
	consumed_credits: z.number().nullish(),
	/** Why the task failed; `null` unless `status` is `FAILED`. */
	task_error: z
		.looseObject({
			type: z.string().nullish(),
			code: z.string().nullish(),
			message: z.string().nullish(),
			doc_url: z.string().nullish(),
		})
		.nullish(),
	/** The request that created the task. */
	input: z.looseObject({}).nullable(),
	/** The results once the task succeeded, else `null`. */
	output: z.looseObject({}).nullable(),
});

const delivery = task.extend({
	/**
	 * Set by Corsair: `true` when Meshy's `Meshy-Webhook-Test` header says the
	 * delivery came from Send test on the Webhooks page. Skip paid follow-up
	 * work, such as a Retexture, for a test.
	 */
	webhook_test: z.boolean(),
});
/** What Meshy POSTs: the v2 task object. */
export type MeshyTaskWebhookBody = z.infer<typeof task>;
/** What the handler returns: Meshy's body plus `webhook_test`. */
export type MeshyTaskWebhookPayload = z.infer<typeof delivery>;

function parse(
	// unknown: the body arrives as text or as an object parsed by the framework.
	body: unknown,
): z.infer<typeof task> | undefined {
	try {
		const result = task.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return result.success ? result.data : undefined;
	} catch {
		return undefined;
	}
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

/**
 * A v2 delivery: the body is a v2 task object and the version header, when
 * Meshy sent it, is not `v1`. Creative Lab tasks and webhooks left on payload
 * version v1 send v1 bodies, which no event here accepts.
 */
function v2Task(
	request: Pick<RawWebhookRequest, 'headers' | 'body'>,
): z.infer<typeof task> | undefined {
	const version = header(request.headers, MESHY_WEBHOOK_HEADERS.version);
	if (version !== undefined && version.trim().toLowerCase() !== 'v2') {
		return undefined;
	}
	return parse(request.body);
}

/**
 * Meshy deliveries come from `MeshyAPIWebhook/<version>` and carry the owner's
 * user ID and the payload version. Hub-routed retries skip this matcher (Hub
 * names the plugin), so it may read headers.
 */
export function matchMeshyWebhook(request: RawWebhookRequest): boolean {
	const agent = header(request.headers, 'user-agent') ?? '';
	const fromMeshy =
		agent.startsWith('MeshyAPIWebhook/') ||
		header(request.headers, MESHY_WEBHOOK_HEADERS.userId) !== undefined;
	return fromMeshy && v2Task(request) !== undefined;
}

/**
 * Every delivery names the Meshy user who owns the webhook. Stored on the
 * account with `keys.set_tenant_external_id`, it routes a delivery whose URL
 * names no tenant to the tenant that user belongs to. Hub keeps this header
 * when it stores a delivery for a retry.
 */
export function matchMeshyTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const userId = header(request.headers, MESHY_WEBHOOK_HEADERS.userId)?.trim();
	return userId ? { linkType: 'tenant_external_id', externalId: userId } : null;
}

const digest = (value: string) => createHash('sha256').update(value).digest();

/**
 * Meshy sends the webhook's secret itself in `X-MESHY-API-WEBHOOK-SECRET-KEY`
 * and signs nothing, so the check is a constant-time comparison with the
 * secret shown when the webhook was created. Both sides are hashed first so
 * their lengths don't show.
 */
export function verifyMeshyWebhookSecret(
	request: Pick<WebhookRequest<unknown>, 'headers' | 'hubVerified'>,
	secret: string | undefined,
): { valid: boolean; error?: string } {
	// Hub checked the delivery before forwarding it.
	if (request.hubVerified === true) return { valid: true };
	const expected = secret?.trim();
	if (!expected) {
		return {
			valid: false,
			error:
				'No Meshy webhook secret is set: pass `webhookSecret` or store it with keys.set_webhook_signature',
		};
	}
	const sent = header(request.headers, MESHY_WEBHOOK_HEADERS.secret);
	if (!sent) {
		return {
			valid: false,
			error: 'Missing X-MESHY-API-WEBHOOK-SECRET-KEY header',
		};
	}
	return timingSafeEqual(digest(sent), digest(expected))
		? { valid: true }
		: { valid: false, error: 'Invalid Meshy webhook secret' };
}

function webhook(
	status: DeliveredStatus,
): CorsairWebhook<MeshyContext, MeshyTaskWebhookBody, MeshyTaskWebhookPayload> {
	return {
		match: (request) => v2Task(request)?.status === status,
		handler: async (ctx, request) => {
			const verification = verifyMeshyWebhookSecret(request, ctx.key);
			if (!verification.valid) {
				return {
					success: false,
					statusCode: 401,
					error: verification.error ?? 'Invalid Meshy webhook secret',
				};
			}
			const event = v2Task({
				headers: request.headers,
				body: request.rawBody ?? request.payload,
			});
			if (!event || event.status !== status) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Meshy task webhook',
				};
			}
			const test =
				header(request.headers, MESHY_WEBHOOK_HEADERS.test)
					?.trim()
					.toLowerCase() === 'true';
			return { success: true, data: { ...event, webhook_test: test } };
		},
	};
}

export const meshyWebhooksNested = {
	tasks: {
		inProgress: webhook('IN_PROGRESS'),
		succeeded: webhook('SUCCEEDED'),
		failed: webhook('FAILED'),
		canceled: webhook('CANCELED'),
	},
};

// `payload` is the body Meshy sends, which `before` hooks receive as is;
// `response` adds `webhook_test`, which the handler sets.
function webhookSchema(status: DeliveredStatus, description: string) {
	return {
		description,
		payload: task.extend({ status: z.literal(status) }),
		response: delivery.extend({ status: z.literal(status) }),
	};
}

const handling =
	'The body is the v2 task object, as tasks.get returns it. Meshy can send the same update twice and out of order: handle each `id` and `status` pair once, and never let an `IN_PROGRESS` update replace a final status. Set the webhook to payload version v2; v1 bodies (and Creative Lab tasks, which stay v1) are not accepted.';

export const meshyWebhookSchemas = {
	'tasks.inProgress': webhookSchema(
		'IN_PROGRESS',
		`A task started running (\`progress\` is 50; read tasks.get for the live value). A task can finish without this update. ${handling}`,
	),
	'tasks.succeeded': webhookSchema(
		'SUCCEEDED',
		`A task finished; its results are in \`output\`. The download URLs stop working at \`expires_at\`, 3 days after the task finished; \`expires_at\` is \`null\` for the three Text to 3D task types and on Enterprise plans, whose files are kept. ${handling}`,
	),
	'tasks.failed': webhookSchema(
		'FAILED',
		`A task failed; \`task_error\` says why, and its credits are refunded. ${handling}`,
	),
	'tasks.canceled': webhookSchema(
		'CANCELED',
		`A task was canceled, with no result. ${handling}`,
	),
};
