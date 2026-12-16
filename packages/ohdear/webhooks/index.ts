import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { OhDearContext, OhDearPluginOptions } from '../index';

const id = z.int().positive();
const monitor = z.object({ id, team_id: id.nullish() });
const envelope = {
	uuid: z.string().optional(),
	date_time: z.string().regex(/^\d{14}$/),
};
// Raw monitor data can include credentials in URLs and labels. Never expose
// these fields, checker request headers, responses or the result payload.
const run = z.object({
	id,
	check_id: id.nullish(),
	result: z.string().nullish(),
	check: z.object({ id, monitor_id: id.nullish() }).nullish(),
});
function checkEvent<T extends z.ZodType<string>>(type: T) {
	return z
		.object({
			...envelope,
			type,
			monitor: monitor.optional(),
			run: run.optional(),
		})
		.refine((event) => event.monitor !== undefined || event.run !== undefined);
}

function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const ohdearWebhookSchemas = {
	'monitor.added': metadata(
		z.object({
			...envelope,
			type: z.literal('monitorAddedNotification'),
			monitor,
		}),
		'A monitor was added.',
	),
	'uptime.failed': metadata(
		checkEvent(
			z.enum([
				'httpUptimeCheckFailedNotification',
				'pingUptimeCheckFailedNotification',
				'tcpUptimeCheckFailedNotification',
			]),
		),
		'An HTTP, TCP or ping uptime check failed.',
	),
	'uptime.recovered': metadata(
		checkEvent(
			z.enum([
				'httpUptimeCheckRecoveredNotification',
				'pingUptimeCheckRecoveredNotification',
				'tcpUptimeCheckRecoveredNotification',
			]),
		),
		'An uptime check recovered or reported partial connectivity.',
	),
	'performance.exceeded': metadata(
		checkEvent(z.literal('performanceThresholdExceededNotification')),
		'Performance fell below the target.',
	),
	'performance.recovered': metadata(
		checkEvent(z.literal('performanceThresholdRecoveredNotification')),
		'Performance returned to the target.',
	),
	'performance.changed': metadata(
		checkEvent(z.literal('performanceDeltaExceededNotification')),
		'The performance change threshold was crossed.',
	),
	'certificate.unhealthy': metadata(
		checkEvent(z.literal('certificateUnhealthyNotification')),
		'A certificate check failed.',
	),
	'certificate.fixed': metadata(
		checkEvent(z.literal('certificateFixedNotification')),
		'A certificate problem was resolved.',
	),
	'certificate.expiring': metadata(
		checkEvent(z.literal('certificateExpiresSoonNotification')),
		'A certificate is approaching expiry.',
	),
	'application.problem': metadata(
		checkEvent(z.literal('applicationHealthProblemDetectedNotification')),
		'An application health problem was detected.',
	),
	'application.fixed': metadata(
		checkEvent(z.literal('applicationHealthProblemFixedNotification')),
		'An application health problem was resolved.',
	),
	'application.clientError': metadata(
		checkEvent(z.literal('applicationHealthClientErrorNotification')),
		'The application health endpoint returned a client error.',
	),
	'domain.issue': metadata(
		checkEvent(z.literal('domainIssuesFoundNotification')),
		'A domain registration problem was detected.',
	),
	'ai.failed': metadata(
		checkEvent(z.literal('aiCheckFailedNotification')),
		'An AI check failed.',
	),
	'ai.succeeded': metadata(
		checkEvent(z.literal('aiCheckSucceededNotification')),
		'An AI check succeeded.',
	),
};
type Action = keyof typeof ohdearWebhookSchemas;

// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function actionOf(body: unknown): Action | null {
	const event = parseBody(body);
	if (!event || typeof event !== 'object' || !('type' in event)) return null;
	switch (event.type) {
		case 'monitorAddedNotification':
			return 'monitor.added';
		case 'httpUptimeCheckFailedNotification':
		case 'pingUptimeCheckFailedNotification':
		case 'tcpUptimeCheckFailedNotification':
			return 'uptime.failed';
		case 'httpUptimeCheckRecoveredNotification':
		case 'pingUptimeCheckRecoveredNotification':
		case 'tcpUptimeCheckRecoveredNotification':
			return 'uptime.recovered';
		case 'performanceThresholdExceededNotification':
			return 'performance.exceeded';
		case 'performanceThresholdRecoveredNotification':
			return 'performance.recovered';
		case 'performanceDeltaExceededNotification':
			return 'performance.changed';
		case 'certificateUnhealthyNotification':
			return 'certificate.unhealthy';
		case 'certificateFixedNotification':
			return 'certificate.fixed';
		case 'certificateExpiresSoonNotification':
			return 'certificate.expiring';
		case 'applicationHealthProblemDetectedNotification':
			return 'application.problem';
		case 'applicationHealthProblemFixedNotification':
			return 'application.fixed';
		case 'applicationHealthClientErrorNotification':
			return 'application.clientError';
		case 'domainIssuesFoundNotification':
			return 'domain.issue';
		case 'aiCheckFailedNotification':
			return 'ai.failed';
		case 'aiCheckSucceededNotification':
			return 'ai.succeeded';
		default:
			return null;
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const signature = header(request.headers, 'ohdear-signature');
	if (
		!secret?.trim() ||
		!request.rawBody ||
		!signature ||
		!/^[a-fA-F0-9]{64}$/.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'ohdear-signature') &&
		actionOf(request.body) !== null
	);
}
export const webhookContract = {
	verify,
	eventName(request) {
		return actionOf(request.rawBody);
	},
} as const satisfies PluginWebhookContract;

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<OhDearContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const parsed = schema.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const ohdearWebhooks = {
	monitor: {
		added: receiver(
			'monitor.added',
			ohdearWebhookSchemas['monitor.added'].payload,
		),
	},
	uptime: {
		failed: receiver(
			'uptime.failed',
			ohdearWebhookSchemas['uptime.failed'].payload,
		),
		recovered: receiver(
			'uptime.recovered',
			ohdearWebhookSchemas['uptime.recovered'].payload,
		),
	},
	performance: {
		exceeded: receiver(
			'performance.exceeded',
			ohdearWebhookSchemas['performance.exceeded'].payload,
		),
		recovered: receiver(
			'performance.recovered',
			ohdearWebhookSchemas['performance.recovered'].payload,
		),
		changed: receiver(
			'performance.changed',
			ohdearWebhookSchemas['performance.changed'].payload,
		),
	},
	certificate: {
		unhealthy: receiver(
			'certificate.unhealthy',
			ohdearWebhookSchemas['certificate.unhealthy'].payload,
		),
		fixed: receiver(
			'certificate.fixed',
			ohdearWebhookSchemas['certificate.fixed'].payload,
		),
		expiring: receiver(
			'certificate.expiring',
			ohdearWebhookSchemas['certificate.expiring'].payload,
		),
	},
	application: {
		problem: receiver(
			'application.problem',
			ohdearWebhookSchemas['application.problem'].payload,
		),
		fixed: receiver(
			'application.fixed',
			ohdearWebhookSchemas['application.fixed'].payload,
		),
		clientError: receiver(
			'application.clientError',
			ohdearWebhookSchemas['application.clientError'].payload,
		),
	},
	domain: {
		issue: receiver(
			'domain.issue',
			ohdearWebhookSchemas['domain.issue'].payload,
		),
	},
	ai: {
		failed: receiver('ai.failed', ohdearWebhookSchemas['ai.failed'].payload),
		succeeded: receiver(
			'ai.succeeded',
			ohdearWebhookSchemas['ai.succeeded'].payload,
		),
	},
};

type DeliveryResult<T> = BeforeHookResult<OhDearContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<OhDearContext, T, T>,
	hooks?: {
		before?: (
			ctx: OhDearContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: OhDearContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: OhDearContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const signingKey = ctx.key;
			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// Hub authentication does not depend on the provider signing key.
			if (args.hubVerified === true || next.ctx.key === signingKey)
				verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: OhDearPluginOptions['webhookHooks'],
): OhDearPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		monitor: {
			added: guard(ohdearWebhooks.monitor.added, hooks.monitor?.added),
		},
		uptime: {
			failed: guard(ohdearWebhooks.uptime.failed, hooks.uptime?.failed),
			recovered: guard(
				ohdearWebhooks.uptime.recovered,
				hooks.uptime?.recovered,
			),
		},
		performance: {
			exceeded: guard(
				ohdearWebhooks.performance.exceeded,
				hooks.performance?.exceeded,
			),
			recovered: guard(
				ohdearWebhooks.performance.recovered,
				hooks.performance?.recovered,
			),
			changed: guard(
				ohdearWebhooks.performance.changed,
				hooks.performance?.changed,
			),
		},
		certificate: {
			unhealthy: guard(
				ohdearWebhooks.certificate.unhealthy,
				hooks.certificate?.unhealthy,
			),
			fixed: guard(ohdearWebhooks.certificate.fixed, hooks.certificate?.fixed),
			expiring: guard(
				ohdearWebhooks.certificate.expiring,
				hooks.certificate?.expiring,
			),
		},
		application: {
			problem: guard(
				ohdearWebhooks.application.problem,
				hooks.application?.problem,
			),
			fixed: guard(ohdearWebhooks.application.fixed, hooks.application?.fixed),
			clientError: guard(
				ohdearWebhooks.application.clientError,
				hooks.application?.clientError,
			),
		},
		domain: {
			issue: guard(ohdearWebhooks.domain.issue, hooks.domain?.issue),
		},
		ai: {
			failed: guard(ohdearWebhooks.ai.failed, hooks.ai?.failed),
			succeeded: guard(ohdearWebhooks.ai.succeeded, hooks.ai?.succeeded),
		},
	};
}
