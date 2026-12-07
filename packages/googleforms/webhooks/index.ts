import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { z } from 'zod';
import type { GoogleFormsContext } from '../index';
import { verifyPubSub } from './pubsub-auth';

export type { PubSubOptions } from './pubsub-auth';

function readPayload(request: RawWebhookRequest): unknown {
	if (typeof request.body !== 'string') return request.body;
	try {
		return JSON.parse(request.body);
	} catch {
		return undefined;
	}
}

function payloadSchema<const Type extends 'SCHEMA' | 'RESPONSES'>(type: Type) {
	return z.object({
		message: z.object({
			attributes: z.object({
				eventType: z.literal(type),
				formId: z.string().min(1),
				watchId: z.string().min(1),
			}),
			messageId: z.string().min(1),
			publishTime: z.string(),
		}),
		subscription: z.string().min(1),
	});
}

const schemaPush = payloadSchema('SCHEMA');
const responsesPush = payloadSchema('RESPONSES');

const outputSchema = z.object({
	eventType: z.enum(['SCHEMA', 'RESPONSES']),
	formId: z.string(),
	watchId: z.string(),
	messageId: z.string(),
	publishTime: z.string(),
});

function createWebhook<T extends typeof schemaPush | typeof responsesPush>(
	schema: T,
): CorsairWebhook<
	GoogleFormsContext,
	z.infer<T>,
	z.infer<typeof outputSchema>
> {
	return {
		match: (request) => schema.safeParse(readPayload(request)).success,
		handler: async (ctx, request) => {
			const event = schema.safeParse(request.payload);
			const expected = ctx.options.pubsub;
			if (
				!event.success ||
				!expected ||
				event.data.subscription !== expected.subscription
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Google Forms webhook delivery',
				};
			}
			if (!(await verifyPubSub(request.headers, expected))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Pub/Sub identity',
				};
			}
			const { attributes, messageId, publishTime } = event.data.message;
			return { success: true, data: { ...attributes, messageId, publishTime } };
		},
	};
}

export const webhooks = {
	forms: {
		schemaChanged: createWebhook(schemaPush),
		responsesChanged: createWebhook(responsesPush),
	},
} as const;

export const webhookSchemas = {
	'forms.schemaChanged': { payload: schemaPush, response: outputSchema },
	'forms.responsesChanged': { payload: responsesPush, response: outputSchema },
} satisfies RequiredPluginWebhookSchemas<typeof webhooks>;

export function pluginWebhookMatcher(request: RawWebhookRequest) {
	return (
		webhooks.forms.schemaChanged.match(request) ||
		webhooks.forms.responsesChanged.match(request)
	);
}

export function pluginTenantWebhookMatcher(request: RawWebhookRequest) {
	const payload = z
		.union([schemaPush, responsesPush])
		.safeParse(readPayload(request));
	return payload.success
		? { linkType: 'tenant_external_id', externalId: payload.data.subscription }
		: null;
}
