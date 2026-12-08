import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { TriggerDevContext } from '../index';

export const triggerdevEvents = {
	runFailed: 'alert.run.failed',
	deploymentSucceeded: 'alert.deployment.success',
	deploymentFailed: 'alert.deployment.failed',
	errorGrouped: 'alert.error',
	raised: 'alert.raised',
} as const;
type Events = typeof triggerdevEvents;
type Type = Events[keyof Events];
const types = new Set<string>(Object.values(triggerdevEvents));
const fields = z.object({
	type: z.string(),
	object: z
		.looseObject({
			project: z.looseObject({ ref: z.string().nullish() }).nullish(),
			environment: z.looseObject({ id: z.string().nullish() }).nullish(),
		})
		.nullish(),
});
function read(body: unknown) {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers']) {
	for (const [name, value] of Object.entries(headers)) {
		if (
			name.toLowerCase() === 'x-trigger-signature-hmacsha256' &&
			typeof value === 'string'
		)
			return value;
	}
}
function verify(request: WebhookRequest, secret: string) {
	const signature = header(request.headers);
	if (
		!signature ||
		!secret ||
		!request.rawBody ||
		!/^[0-9a-f]{64}$/.test(signature)
	)
		return false;
	return timingSafeEqual(
		Buffer.from(signature, 'hex'),
		createHmac('sha256', secret).update(request.rawBody).digest(),
	);
}
export function matchTriggerDevWebhook(request: RawWebhookRequest) {
	const data = fields.safeParse(read(request.body)).data;
	return Boolean(data && types.has(data.type) && header(request.headers));
}
export function matchTriggerDevTenant(request: RawWebhookRequest) {
	if (!matchTriggerDevWebhook(request)) return null;
	const data = fields.safeParse(read(request.body)).data?.object;
	const project = data?.project?.ref;
	return project ? { linkType: 'project_ref', externalId: project } : null;
}

function schemaFor<T extends Type>(type: T) {
	return z.looseObject({
		type: z.literal(type),
		id: z.string().nullish(),
		created: z.string().nullish(),
		webhookVersion: z.string().nullish(),
		object: fields.shape.object,
	});
}
type Event<T extends Type> = z.output<ReturnType<typeof schemaFor<T>>>;
function on<T extends Type>(
	type: T,
): CorsairWebhook<TriggerDevContext, unknown, Event<T>> {
	return {
		match: (request) =>
			fields.safeParse(read(request.body)).data?.type === type,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Trigger.dev signature',
				};
			const parsed = schemaFor(type).safeParse(
				read(request.rawBody ?? request.payload),
			);
			return parsed.success
				? { success: true, statusCode: 200, data: parsed.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Trigger.dev alert',
					};
		},
	};
}
export const triggerdevWebhooksNested = {
	alerts: Object.fromEntries(
		Object.entries(triggerdevEvents).map(([name, type]) => [name, on(type)]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			TriggerDevContext,
			unknown,
			Event<Events[K]>
		>;
	},
};
export const triggerdevWebhookSchemas = Object.fromEntries(
	Object.entries(triggerdevEvents).map(([name, type]) => [
		`alerts.${name}`,
		{
			description: `Receive a signed Trigger.dev ${type} alert.`,
			get payload() {
				return schemaFor(type);
			},
		},
	]),
) as unknown as {
	[K in keyof Events as `alerts.${K}`]: {
		description: string;
		payload: z.ZodType<Event<Events[K]>>;
	};
};
