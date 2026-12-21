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
import type {
	FlagsmithContext,
	FlagsmithPlugin,
	FlagsmithPluginOptions,
} from '../index';
import { subscribe, unsubscribe } from './subscribe';
export const events = {
	FEATURE: 'audit.feature',
	FEATURE_STATE: 'audit.featureState',
	SEGMENT: 'audit.segment',
	ENVIRONMENT: 'audit.environment',
	CHANGE_REQUEST: 'audit.changeRequest',
	EDGE_IDENTITY: 'audit.edgeIdentity',
	IMPORT_REQUEST: 'audit.importRequest',
	EF_VERSION: 'audit.version',
	FEATURE_HEALTH: 'audit.featureHealth',
	RELEASE_PIPELINE: 'audit.pipeline',
	EVALUATED: 'identities.evaluated',
} as const;
type Event = keyof typeof events;
// https://docs.flagsmith.com/administration-and-security/governance-and-compliance/audit-logs
// https://docs.flagsmith.com/third-party-integrations/webhook
// Keep opaque references and counts. Discard author, log text, traits and identities.
const ref = z.union([
	z.number().int(),
	z.string().regex(/^[A-Za-z0-9_-]{1,100}$/),
]);
const audit = z.object({
	related_object_type: z.enum([
		'FEATURE',
		'FEATURE_STATE',
		'SEGMENT',
		'ENVIRONMENT',
		'CHANGE_REQUEST',
		'EDGE_IDENTITY',
		'IMPORT_REQUEST',
		'EF_VERSION',
		'FEATURE_HEALTH',
		'RELEASE_PIPELINE',
	]),
	created_date: z.string().min(1),
	related_object_id: ref.nullish(),
	related_object_uuid: ref.nullish(),
	project: z.object({ id: ref }).nullish(),
});
const identity = z.object({
	identity: z.string(),
	flags: z.array(z.object({ enabled: z.boolean() })),
	// The webhook can include arbitrary project-defined trait values and segment rules.
	traits: z.array(z.unknown()),
	segments: z.array(z.unknown()),
});
const auditPayload = audit
	.omit({ related_object_type: true })
	.extend({ kind: audit.shape.related_object_type });
const counts = z.object({
	kind: z.literal('EVALUATED'),
	flagCount: z.int().nonnegative(),
	enabledCount: z.int().nonnegative(),
});
const envelope = z.object({
	event_type: z.literal('AUDIT_LOG_CREATED'),
	data: audit,
});
const eventSchema = z.union([
	audit.transform(({ related_object_type: kind, ...data }) => ({
		kind,
		...data,
	})),
	identity.transform(({ flags }) => ({
		kind: 'EVALUATED' as const,
		flagCount: flags.length,
		enabledCount: flags.filter((f) => f.enabled).length,
	})),
]);

// Webhook bodies are untrusted until the event parser has checked their shape.
function parse(body: unknown) {
	try {
		const value = typeof body === 'string' ? JSON.parse(body) : body;
		// Older audit deliveries and identity integrations send the data directly.
		// An envelope must name the audit event before we accept its contents.
		const parsed = eventSchema.safeParse(
			value && typeof value === 'object' && Object.hasOwn(value, 'event_type')
				? envelope.parse(value).data
				: value,
		);
		return parsed.success ? parsed.data : undefined;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const val = matches[0]?.[1];
	return matches.length === 1 && typeof val === 'string' ? val : undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-flagsmith-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'x-flagsmith-signature');
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
	const digest = /^([a-f0-9]{64})$/i.exec(supplied)?.[1];
	if (!digest) return false;
	return timingSafeEqual(
		Buffer.from(digest, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.kind] : null;
	},
	subscribe,
	unsubscribe,
};
type Payload = z.output<typeof eventSchema>;
type Incoming = z.input<typeof eventSchema> | z.input<typeof envelope>;
const normalized = z.union([auditPayload, counts]);
// Only a verified hook may replace the normalized payload. Keep the signed
// request intact for verification and never accept counts as a wire event.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<FlagsmithContext, Incoming, Payload> {
	return {
		match: (request) => parse(request.body)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Flagsmith signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload);
			transformed.delete(request);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Flagsmith event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	audit: {
		feature: receive('FEATURE'),
		featureState: receive('FEATURE_STATE'),
		segment: receive('SEGMENT'),
		environment: receive('ENVIRONMENT'),
		changeRequest: receive('CHANGE_REQUEST'),
		edgeIdentity: receive('EDGE_IDENTITY'),
		importRequest: receive('IMPORT_REQUEST'),
		version: receive('EF_VERSION'),
		featureHealth: receive('FEATURE_HEALTH'),
		pipeline: receive('RELEASE_PIPELINE'),
	},
	identities: { evaluated: receive('EVALUATED') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => {
		const schema =
			event === 'EVALUATED'
				? counts
				: auditPayload.extend({ kind: z.literal(event) });
		return [
			path,
			{
				payload: schema,
				response: schema,
				description:
					'Flagsmith ' + event + ' notification with sensitive fields omitted.',
			},
		];
	}),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Result = BeforeHookResult<FlagsmithContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: FlagsmithContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: FlagsmithContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = FlagsmithPlugin<FlagsmithPluginOptions>['webhookHooks'];
export function protectHooks(hooks: SafeHooks | undefined): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(
								ctx: FlagsmithContext,
								request: WebhookRequest<Incoming>,
							) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.kind] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: { ...request.headers },
											query: request.query,
											payload,
										});
										const args = { ...request };
										transformed.set(args, next.args.payload);
										return { ...next, args };
									}
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
