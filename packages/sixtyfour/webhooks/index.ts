import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { firstString, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import { sanitizeResponse } from '../client';
import { asErrorRecord } from '../error-detail';
import type { InternalSixtyfourPlugin, SixtyfourContext } from '../index';

export function verifySixtyfourSignature(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
) {
	const header = firstString([request.headers['sixtyfour-signature']]);
	if (!header || !secret || request.rawBody === undefined) return false;
	const parts = header.split(',').map((part) => part.trim());
	const timestamp = parts.find((part) => /^t=\d{1,12}$/.test(part))?.slice(2);
	if (!timestamp || Math.abs(Math.floor(now / 1000) - Number(timestamp)) > 300)
		return false;
	const digest = createHmac('sha256', secret)
		.update(timestamp)
		.update('.')
		.update(request.rawBody)
		.digest();
	return parts.some(
		(part) =>
			/^v1=[0-9a-f]{64}$/i.test(part) &&
			timingSafeEqual(Buffer.from(part.slice(3), 'hex'), digest),
	);
}

export function matchSixtyfourTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = readBodyRecord(request);
	const externalId = firstString([body?.organization_id]);
	return externalId ? { linkType: 'webhook_routing_id', externalId } : null;
}

function event<Schema extends z.ZodType>(
	payload: Schema,
	match: (body: Record<string, unknown>) => boolean,
) {
	return {
		match: (request) => match(readBodyRecord(request) ?? {}),
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verifySixtyfourSignature(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Sixtyfour signature',
				};
			}
			const result = payload.safeParse(
				sanitizeResponse(
					request.payload,
					asErrorRecord(request.payload).event === 'outgoing_webhook.completed',
				),
			);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Sixtyfour webhook payload',
				};
			return { success: true, data: result.data };
		},
	} satisfies CorsairWebhook<SixtyfourContext, unknown, z.output<Schema>>;
}

const job = z.looseObject({
	job_id: z.string().min(1),
	result: z.looseObject({}).nullish(),
});
const jobSucceeded = job.extend({ status: z.literal('succeeded') });
const jobFailed = job.extend({ status: z.literal('failed') });
const jobCanceled = job.extend({ status: z.literal('canceled') });
const workflowCompleted = z.looseObject({
	event: z.literal('outgoing_webhook.completed'),
	event_id: z.string().uuid(),
	run_id: z.string().min(1),
	organization_id: z.string().min(1),
	results: z.array(z.looseObject({})).nullish(),
});
const monitor = z.looseObject({ monitor_id: z.string().min(1) });
const fieldChanged = monitor.extend({
	type: z.literal('monitor.field.changed'),
	row_id: z.string().min(1),
	event_group_id: z.string().min(1),
});
const executionCompleted = monitor.extend({
	type: z.literal('monitor.execution.completed'),
	row_id: z.string().min(1),
	event_group_id: z.string().min(1),
});
const executionFailed = monitor.extend({
	type: z.literal('monitor.execution.failed'),
	row_id: z.string().min(1),
	event_group_id: z.string().min(1),
});
const runCompleted = monitor.extend({
	type: z.literal('monitor.run.completed'),
	run_id: z.string().min(1),
});

export const sixtyfourWebhooksNested = {
	jobs: {
		succeeded: event(
			jobSucceeded,
			(body) => typeof body.job_id === 'string' && body.status === 'succeeded',
		),
		failed: event(
			jobFailed,
			(body) => typeof body.job_id === 'string' && body.status === 'failed',
		),
		canceled: event(
			jobCanceled,
			(body) => typeof body.job_id === 'string' && body.status === 'canceled',
		),
	},
	workflows: {
		completed: event(
			workflowCompleted,
			(body) => body.event === 'outgoing_webhook.completed',
		),
	},
	monitors: {
		fieldChanged: event(
			fieldChanged,
			(body) => body.type === 'monitor.field.changed',
		),
		executionCompleted: event(
			executionCompleted,
			(body) => body.type === 'monitor.execution.completed',
		),
		executionFailed: event(
			executionFailed,
			(body) => body.type === 'monitor.execution.failed',
		),
		runCompleted: event(
			runCompleted,
			(body) => body.type === 'monitor.run.completed',
		),
	},
};
export const sixtyfourWebhookSchemas = {
	'jobs.succeeded': {
		description:
			'A Sixtyfour search or verification job finished successfully.',
		payload: jobSucceeded,
	},
	'jobs.failed': {
		description: 'A Sixtyfour search job failed.',
		payload: jobFailed,
	},
	'jobs.canceled': {
		description: 'A Sixtyfour search job was canceled.',
		payload: jobCanceled,
	},
	'workflows.completed': {
		description:
			'A Sixtyfour workflow or enrichment job sent a result delivery.',
		payload: workflowCompleted,
	},
	'monitors.fieldChanged': {
		description: 'One or more fields changed in a monitored row.',
		payload: fieldChanged,
	},
	'monitors.executionCompleted': {
		description: 'Sixtyfour finished checking one monitored row.',
		payload: executionCompleted,
	},
	'monitors.executionFailed': {
		description: 'Sixtyfour could not check one monitored row.',
		payload: executionFailed,
	},
	'monitors.runCompleted': {
		description: 'Sixtyfour finished a whole monitor run.',
		payload: runCompleted,
	},
};
export function matchSixtyfourWebhook(request: RawWebhookRequest) {
	return (
		Boolean(firstString([request.headers['sixtyfour-signature']])) &&
		Object.values(sixtyfourWebhooksNested).some((group) =>
			Object.values(group).some((webhook) => webhook.match(request)),
		)
	);
}

type Hooks = InternalSixtyfourPlugin['webhookHooks'];
type Before = (
	ctx: SixtyfourContext,
	request: WebhookRequest,
) =>
	| BeforeHookResult<SixtyfourContext, WebhookRequest>
	| Promise<BeforeHookResult<SixtyfourContext, WebhookRequest>>;

function guardHook<T extends { before?: Before }>(hook: T | undefined) {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before(ctx: SixtyfourContext, request: WebhookRequest) {
			if (request.hubVerified || verifySixtyfourSignature(request, ctx.key))
				return before(ctx, request);
			return { ctx, args: request, continue: true as const };
		},
	};
}

export function protectSixtyfourWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return {
		jobs: {
			succeeded: guardHook(hooks.jobs?.succeeded),
			failed: guardHook(hooks.jobs?.failed),
			canceled: guardHook(hooks.jobs?.canceled),
		},
		workflows: { completed: guardHook(hooks.workflows?.completed) },
		monitors: {
			fieldChanged: guardHook(hooks.monitors?.fieldChanged),
			executionCompleted: guardHook(hooks.monitors?.executionCompleted),
			executionFailed: guardHook(hooks.monitors?.executionFailed),
			runCompleted: guardHook(hooks.monitors?.runCompleted),
		},
	};
}
