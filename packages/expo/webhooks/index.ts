import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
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
	id: z.string().min(1),
	platform: z.enum(['android', 'ios']),
	status: z.enum(['errored', 'finished', 'canceled']),
});
const eventSchema = normalized
	.omit({ kind: true })
	.extend({
		buildDetailsPageUrl: z.string().optional(),
		submissionDetailsPageUrl: z.string().optional(),
	})
	.refine(
		(v) =>
			Boolean(v.buildDetailsPageUrl) !== Boolean(v.submissionDetailsPageUrl),
	)
	.transform((v) =>
		normalized.parse({
			...v,
			kind: v.buildDetailsPageUrl ? 'build' : 'submit',
		}),
	);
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
			payload: eventSchema,
			response: normalized,
			description: 'Signed Expo ' + path + ' event.',
		},
	]),
);
