import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SonarQubeContext } from '../index';
export const events = { analysis: 'analysis.completed' } as const;
type Event = keyof typeof events;
const normalized = z.object({
	kind: z.literal('analysis'),
	revision: z.string().optional(),
	analysedAt: z.string().optional(),
	analysisId: z.string().optional().catch(undefined),
	project: z.object({ key: z.string().optional() }).optional().catch(undefined),
	branch: z
		.object({ type: z.string().optional(), name: z.string().optional() })
		.optional()
		.catch(undefined),
	taskId: z.string().min(1),
	status: z.enum(['SUCCESS', 'FAILED', 'CANCELED', 'PENDING', 'IN_PROGRESS']),
	qualityGate: z.object({ status: z.string() }).nullish(),
});
const wireSchema = normalized.omit({ kind: true });
const eventSchema = wireSchema.transform((data) => ({
	...data,
	kind: 'analysis' as const,
}));
// Webhooks arrive as JSON text or an unvalidated object. Both need wire validation.
function parse(body: unknown) {
	try {
		return eventSchema.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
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
		header(request.headers, 'x-sonar-webhook-hmac-sha256') &&
			parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'x-sonar-webhook-hmac-sha256');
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
};
function receive(
	event: Event,
): CorsairWebhook<
	SonarQubeContext,
	z.input<typeof eventSchema>,
	z.output<typeof eventSchema>
> {
	return {
		match: (req) => parse(req.body)?.kind === event,
		handler: async (ctx, req) => {
			if (req.hubVerified !== true && !verify(req, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid SonarQube signature',
				};
			const data = parse(req.rawBody ?? req.payload);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid SonarQube event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = { analysis: { completed: receive('analysis') } };
export const webhookSchemas = Object.fromEntries(
	Object.values(events).map((path) => [
		path,
		{
			payload: wireSchema,
			response: normalized,
			description: 'Signed SonarQube ' + path + ' event.',
		},
	]),
);

import type { SonarQubePluginOptions } from '../index';

type Hooks = SonarQubePluginOptions['webhookHooks'];
// A caller-supplied before hook runs before the standard handler. Verify
// the exact bytes first, including when the hook elects to skip delivery.
export function guardHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([name, hook]) => {
					const before = hook?.before;
					if (!before) return [name, hook];
					return [
						name,
						{
							...hook,
							before(
								ctx: SonarQubeContext,
								req: WebhookRequest<z.input<typeof eventSchema>>,
							) {
								if (req.hubVerified !== true && !verify(req, ctx.key))
									return { ctx, args: req, continue: true };
								const data = parse(req.rawBody ?? req.payload);
								if (!data || events[data.kind] !== group + '.' + name)
									return { ctx, args: req, continue: true };
								return before(ctx, req);
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
