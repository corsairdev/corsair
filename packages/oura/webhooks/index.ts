import type {
	CorsairWebhook,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { z } from 'zod';
import type { OuraContext } from '../index';
import type { OuraDataType, OuraWebhookOutputs } from './types';
import {
	names,
	parseEvent,
	payloadSchema,
	verifyOuraWebhookSignature,
} from './types';

export type OuraWebhooks = {
	[K in keyof OuraWebhookOutputs]: CorsairWebhook<
		OuraContext,
		OuraWebhookOutputs[K],
		OuraWebhookOutputs[K]
	>;
};

function delivery(
	type: OuraDataType,
): CorsairWebhook<
	OuraContext,
	OuraWebhookOutputs[keyof OuraWebhookOutputs],
	OuraWebhookOutputs[keyof OuraWebhookOutputs]
> {
	return {
		match: (request) => parseEvent(request.body)?.data_type === type,
		handler: async (ctx, request) => {
			if (!verifyOuraWebhookSignature(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Oura signature',
				};
			// Only the signed bytes are authoritative, even when a caller also supplies a parsed payload.
			const event = parseEvent(request.rawBody);
			if (!event || event.data_type !== type)
				return {
					success: false,
					statusCode: 400,
					error: 'Unexpected Oura event',
				};
			return { success: true, data: event };
		},
	};
}
const types = Object.keys(names) as OuraDataType[];
// Every webhook uses the same envelope and narrows data_type to its own resource.
export const SummaryWebhooks = Object.fromEntries(
	types.map((type) => [names[type], delivery(type)]),
) as OuraWebhooks;
// Object.fromEntries loses the association between each event name and its literal schema.
export const ouraWebhookSchemas = Object.fromEntries(
	types.map((type) => {
		const schema = payloadSchema.extend({ data_type: z.literal(type) });
		return [
			'summary.' + names[type],
			{
				description: 'Oura ' + type.replaceAll('_', ' ') + ' changes',
				payload: schema,
				response: schema,
			},
		];
	}),
) as unknown as RequiredPluginWebhookSchemas<{ summary: OuraWebhooks }>;
export * from './types';
