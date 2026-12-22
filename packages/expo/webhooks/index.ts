import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { ExpoContext } from '../index';
export const events = {
	build: 'build.completed',
	submit: 'submission.completed',
} as const;
type Event = keyof typeof events;
const normalized = z.object({
	kind: z.enum(['build', 'submit']),
	appId: z.string().optional().catch(undefined),
	parentBuildId: z.string().optional().catch(undefined),
	parentSubmissionId: z.string().optional().catch(undefined),
	turtleBuildId: z.string().optional().catch(undefined),
	buildProfile: z.string().nullish(),
	appVersion: z.string().nullish(),
	error: z
		.object({
			errorCode: z.string().optional(),
			message: z.string().optional(),
		})
		.nullish(),
	id: z.string().min(1),
	platform: z.enum(['android', 'ios']),
	status: z.enum(['errored', 'finished', 'canceled']),
});
const wireSchema = normalized
	.omit({ kind: true, buildProfile: true, appVersion: true, error: true })
	.extend({
		metadata: z
			.object({
				buildProfile: z.string().optional().catch(undefined),
				appVersion: z.string().optional().catch(undefined),
			})
			.optional()
			.catch(undefined),
		error: normalized.shape.error.catch(undefined),
		submissionInfo: z
			.object({ error: normalized.shape.error.catch(undefined) })
			.optional()
			.catch(undefined),
		buildDetailsPageUrl: z.string().optional(),
		submissionDetailsPageUrl: z.string().optional(),
	})
	.refine(
		(v) =>
			Boolean(v.buildDetailsPageUrl) !== Boolean(v.submissionDetailsPageUrl),
	);
const eventSchema = wireSchema.transform((v) =>
	normalized.parse({
		...v,
		buildProfile: v.metadata?.buildProfile,
		appVersion: v.metadata?.appVersion,
		error: v.submissionInfo?.error ?? v.error,
		kind: v.buildDetailsPageUrl ? 'build' : 'submit',
	}),
);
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
		header(request.headers, 'expo-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'expo-signature');
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
	const digest = /^sha1=([a-f0-9]{40})$/i.exec(supplied)?.[1];
	if (!digest) return false;
	return timingSafeEqual(
		Buffer.from(digest, 'hex'),
		createHmac('sha1', secret).update(rawBody).digest(),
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
	ExpoContext,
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
					error: 'Invalid Expo signature',
				};
			const data = parse(req.rawBody ?? req.payload);
			if (!data || data.kind !== event)
				return { success: false, statusCode: 400, error: 'Invalid Expo event' };
			return { success: true, data };
		},
	};
}
export const webhooks = {
	build: { completed: receive('build') },
	submission: { completed: receive('submit') },
};
export const webhookSchemas = Object.fromEntries(
	Object.values(events).map((path) => [
		path,
		{
			payload: wireSchema,
			response: normalized,
			description: 'Signed Expo ' + path + ' event.',
		},
	]),
);

import type { ExpoPluginOptions } from '../index';

type Hooks = ExpoPluginOptions['webhookHooks'];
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
								ctx: ExpoContext,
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
