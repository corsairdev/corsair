import type {
	BeforeHookResult,
	CorsairWebhook,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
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

type EventName = keyof OuraWebhookOutputs;
type HookResult<T> = BeforeHookResult<OuraContext, WebhookRequest<T>>;
type DeliveryHooks<T> = {
	before?: (
		ctx: OuraContext,
		request: WebhookRequest<T>,
	) => HookResult<T> | Promise<HookResult<T>>;
	after?: (
		ctx: OuraContext,
		response: WebhookResponse<T>,
		passToAfter?: string,
	) => void | Promise<void>;
};

function delivery<K extends EventName>(
	name: K,
): CorsairWebhook<OuraContext, OuraWebhookOutputs[K], OuraWebhookOutputs[K]> {
	return {
		match: (request) => {
			const event = parseEvent(request.body);
			return !!event && names[event.data_type] === name;
		},
		handler: async (ctx, request) => {
			if (!verifyOuraWebhookSignature(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Oura signature',
				};
			const parsed = parseEvent(request.rawBody);
			if (!parsed || names[parsed.data_type] !== name)
				return {
					success: false,
					statusCode: 400,
					error: 'Unexpected Oura event',
				};

			// The app secret is shared across tenants. A routing hint alone cannot select an account.
			if (ctx.keys || ctx.options?.authType === 'oauth_2') {
				const user = await ctx.keys?.get_user_id?.();
				if (user !== parsed.user_id)
					return {
						success: false,
						statusCode: 403,
						error: 'Oura account does not match the delivery',
					};
			}

			// Core's before hook runs before the handler. Run Oura hooks here so even
			// an intentional skip requires a verified signature, payload and account.
			const event = parsed as OuraWebhookOutputs[K];
			// The checked event name selects the matching leaf of the recursive hook map.
			const hooks = ctx.options?.webhookHooks?.summary?.[name] as
				| DeliveryHooks<OuraWebhookOutputs[K]>
				| undefined;
			const before = await hooks?.before?.(ctx, {
				...request,
				payload: { ...event },
			});
			if (before?.continue === false) return { success: true };
			if (
				ctx.options?.authType === 'api_key' &&
				ctx.database &&
				(name === 'dailyActivity' ||
					name === 'dailyReadiness' ||
					name === 'dailySleep')
			) {
				await logEventFromContext(
					ctx,
					'oura.webhook.' + name,
					{ ...event },
					'completed',
				);
			}
			const response = { success: true, data: event };
			await hooks?.after?.(before?.ctx ?? ctx, response, before?.passToAfter);
			return response;
		},
	};
}
const types = Object.keys(names) as OuraDataType[];
export const SummaryWebhooks = Object.fromEntries(
	types.map((type) => [names[type], delivery(names[type])]),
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
