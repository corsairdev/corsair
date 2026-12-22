import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { VoiceflowContext } from '../index';

/**
 * Events Voiceflow sends to a project's Monitoring webhook and to the
 * organization webhook (https://www.voiceflow.com/docs/api-reference/webhooks/overview).
 * Both are delivered by Svix: `svix-id`, `svix-timestamp` and
 * `svix-signature` headers over the raw body, signed with the endpoint's
 * `whsec_` secret.
 */
const events = [
	'runtime.session.start',
	'runtime.session.end',
	'runtime.call.start',
	'runtime.call.end',
	'transcript.evaluated',
	'transcript.evaluation.completed',
	'transcript.evaluation.batch.completed',
	'monitoring.traces',
	'organization.project.created',
	'organization.project.deleted',
	'organization.project.environment.created',
	'organization.project.environment.published',
	'organization.project.environment.merged',
	'organization.project.environment.deleted',
] as const;
type EventName = (typeof events)[number];

/** Every event shares this envelope; `data` is the event's own payload, kept whole. */
const envelope = z.looseObject({
	type: z.enum(events),
	data: z.looseObject({}),
	/** Dispatch time in Unix milliseconds. */
	time: z.number().nullish(),
	/** `project-{projectID}` or `organization-{organizationID}`. */
	resource: z.string().regex(/^(project|organization)-[A-Za-z0-9_-]+$/),
});
export type VoiceflowWebhookPayload = z.infer<typeof envelope>;

function parse(body: unknown): VoiceflowWebhookPayload | undefined {
	try {
		const result = envelope.safeParse(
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

function signatureHeaders(headers: RawWebhookRequest['headers']) {
	for (const prefix of ['svix', 'webhook']) {
		const id = header(headers, `${prefix}-id`);
		const timestamp = header(headers, `${prefix}-timestamp`);
		const signature = header(headers, `${prefix}-signature`);
		if (id && timestamp && signature) return { id, timestamp, signature };
	}
	return undefined;
}

/**
 * Svix verification as Voiceflow documents it: HMAC-SHA256 of
 * `{id}.{timestamp}.{raw body}` with the base64 key after `whsec_`, compared
 * with each `v1,<base64>` entry of the signature header, and a timestamp
 * within five minutes of now.
 */
export function verifyVoiceflowSignature(
	request: WebhookRequest<unknown>,
	secret: string,
	now = Date.now(),
): boolean {
	const signed = signatureHeaders(request.headers);
	if (!signed || !request.rawBody || !secret.startsWith('whsec_')) return false;
	if (
		!/^\d{1,12}$/.test(signed.timestamp) ||
		Math.abs(now - Number(signed.timestamp) * 1000) > 300_000
	) {
		return false;
	}
	const encoded = secret.slice(6);
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return false;
	const key = Buffer.from(encoded, 'base64');
	if (key.length === 0) return false;
	const expected = createHmac('sha256', key)
		.update(`${signed.id}.${signed.timestamp}.${request.rawBody}`)
		.digest();
	return signed.signature.split(/\s+/).some((value) => {
		const match = /^v1,([A-Za-z0-9+/]+={0,2})$/.exec(value);
		if (!match?.[1]) return false;
		const received = Buffer.from(match[1], 'base64');
		return (
			received.length === expected.length && timingSafeEqual(received, expected)
		);
	});
}

/**
 * Matches on the body alone: Hub stores retries without the Svix signature
 * header, so a retried delivery still has to route.
 */
export function matchVoiceflowWebhook(request: RawWebhookRequest): boolean {
	return Boolean(parse(request.body));
}

/**
 * Project events (sessions, calls, evaluations, traces) route by the project
 * that sent them; organization events by the organization.
 */
export function matchVoiceflowTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const event = parse(request.body);
	if (!event) return null;
	const [scope, ...rest] = event.resource.split('-');
	const externalId = rest.join('-');
	if (!externalId) return null;
	return scope === 'organization'
		? { linkType: 'organization_id', externalId }
		: { linkType: 'project_id', externalId };
}

/**
 * The signing secret of the webhook that sent this event. A project's
 * Monitoring webhook and the organization webhook each have their own secret:
 * project events check the account's `webhook_signature` (`webhookSecret` for
 * the default tenant), organization events its `organization_webhook_secret`
 * (`organizationWebhookSecret`). Core already picked the account by the
 * payload's project or organization id.
 */
export async function voiceflowWebhookSecret(
	ctx: VoiceflowContext,
	event: VoiceflowWebhookPayload,
): Promise<string | undefined> {
	if (!event.resource.startsWith('organization-')) return ctx.key || undefined;
	const configured = ctx.options.organizationWebhookSecret?.trim();
	if ((ctx.tenantId ?? 'default') === 'default' && configured)
		return configured;
	const getter = ctx.keys?.get_organization_webhook_secret;
	const stored = getter ? await tryGetStoredKey(() => getter()) : undefined;
	return stored?.trim() || undefined;
}

function webhook(
	name: EventName,
): CorsairWebhook<
	VoiceflowContext,
	VoiceflowWebhookPayload,
	VoiceflowWebhookPayload
> {
	return {
		match: (request) => parse(request.body)?.type === name,
		handler: async (ctx, request) => {
			const event = parse(request.rawBody ?? request.payload);
			if (!event || event.type !== name) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Voiceflow event',
				};
			}
			if (request.hubVerified !== true) {
				const secret = await voiceflowWebhookSecret(ctx, event);
				if (!secret || !verifyVoiceflowSignature(request, secret)) {
					return {
						success: false,
						statusCode: 401,
						error: secret
							? 'Invalid Voiceflow signature'
							: `No Voiceflow webhook secret stored for this ${event.resource.startsWith('organization-') ? 'organization' : 'project'}`,
					};
				}
			}
			return { success: true, data: event };
		},
	};
}

export const voiceflowWebhooksNested = {
	sessions: {
		started: webhook('runtime.session.start'),
		ended: webhook('runtime.session.end'),
	},
	calls: {
		started: webhook('runtime.call.start'),
		ended: webhook('runtime.call.end'),
	},
	evaluations: {
		transcriptEvaluated: webhook('transcript.evaluated'),
		completed: webhook('transcript.evaluation.completed'),
		batchCompleted: webhook('transcript.evaluation.batch.completed'),
	},
	monitoring: {
		traces: webhook('monitoring.traces'),
	},
	projects: {
		created: webhook('organization.project.created'),
		deleted: webhook('organization.project.deleted'),
	},
	environments: {
		created: webhook('organization.project.environment.created'),
		published: webhook('organization.project.environment.published'),
		merged: webhook('organization.project.environment.merged'),
		deleted: webhook('organization.project.environment.deleted'),
	},
};

function webhookSchema(name: EventName, description: string) {
	const shape = envelope.extend({ type: z.literal(name) });
	return { description, payload: shape, response: shape };
}

export const voiceflowWebhookSchemas = {
	'sessions.started': webhookSchema(
		'runtime.session.start',
		'A conversation session started',
	),
	'sessions.ended': webhookSchema(
		'runtime.session.end',
		'A conversation session ended (expired or timed out)',
	),
	'calls.started': webhookSchema(
		'runtime.call.start',
		'A voice call connected to the agent',
	),
	'calls.ended': webhookSchema(
		'runtime.call.end',
		'A voice call was torn down',
	),
	'evaluations.transcriptEvaluated': webhookSchema(
		'transcript.evaluated',
		'Every evaluation of a transcript finished (succeeded, retrying or failed)',
	),
	'evaluations.completed': webhookSchema(
		'transcript.evaluation.completed',
		'One evaluation of a transcript finished',
	),
	'evaluations.batchCompleted': webhookSchema(
		'transcript.evaluation.batch.completed',
		'A queued batch of evaluation runs finished',
	),
	'monitoring.traces': webhookSchema(
		'monitoring.traces',
		'OTLP spans for an agent turn, its model calls and tool calls',
	),
	'projects.created': webhookSchema(
		'organization.project.created',
		'A project was created in the organization',
	),
	'projects.deleted': webhookSchema(
		'organization.project.deleted',
		'A project was deleted from the organization',
	),
	'environments.created': webhookSchema(
		'organization.project.environment.created',
		'A project environment was created',
	),
	'environments.published': webhookSchema(
		'organization.project.environment.published',
		'A project environment was published',
	),
	'environments.merged': webhookSchema(
		'organization.project.environment.merged',
		'One project environment was merged into another',
	),
	'environments.deleted': webhookSchema(
		'organization.project.environment.deleted',
		'A project environment was deleted',
	),
};
