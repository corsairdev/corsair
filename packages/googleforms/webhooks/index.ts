import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { z } from 'zod';
import type { GoogleFormsContext } from '../index';
import { verifyPubSub } from './pubsub-auth';

export type { PubSubResolver } from './pubsub-auth';

function readPayload(request: RawWebhookRequest): unknown {
	if (typeof request.body !== 'string') return request.body;
	try {
		return JSON.parse(request.body);
	} catch {
		return undefined;
	}
}

function payloadSchema<const Type extends 'SCHEMA' | 'RESPONSES'>(type: Type) {
	return z.looseObject({
		message: z.looseObject({
			attributes: z.looseObject({
				eventType: z.literal(type),
				formId: z.string().min(1),
				watchId: z.string().min(1),
			}),
			messageId: z.string().min(1),
			publishTime: z.string().nullish(),
		}),
		subscription: z.string().min(1),
	});
}

const schemaPush = payloadSchema('SCHEMA');
const responsesPush = payloadSchema('RESPONSES');

const push = z.union([schemaPush, responsesPush]);

function createWebhook<Type extends 'SCHEMA' | 'RESPONSES'>(
	schema: ReturnType<typeof payloadSchema<Type>>,
): CorsairWebhook<
	GoogleFormsContext,
	z.infer<typeof schema>,
	z.infer<typeof schema>
> {
	return {
		match: (request) => schema.safeParse(readPayload(request)).success,
		handler: async (ctx, request) => {
			const event = schema.safeParse(request.payload);
			if (!event.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Google Forms webhook delivery',
				};
			}
			if (!request.hubVerified) {
				const expected = await ctx.options.pubsub?.(
					ctx.tenantId,
					event.data.subscription,
				);
				if (!expected || event.data.subscription !== expected.subscription) {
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
			}
			return { success: true, statusCode: 200, data: event.data };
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
	'forms.schemaChanged': { payload: schemaPush, response: schemaPush },
	'forms.responsesChanged': { payload: responsesPush, response: responsesPush },
} satisfies RequiredPluginWebhookSchemas<typeof webhooks>;

export function pluginWebhookMatcher(request: RawWebhookRequest) {
	return (
		webhooks.forms.schemaChanged.match(request) ||
		webhooks.forms.responsesChanged.match(request)
	);
}

export function pluginTenantWebhookMatcher(request: RawWebhookRequest) {
	const payload = push.safeParse(readPayload(request));
	return payload.success
		? { linkType: 'pubsub_subscription', externalId: payload.data.subscription }
		: null;
}
