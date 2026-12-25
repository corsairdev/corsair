import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { CallTrackingMetricsSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const calltrackingmetricsAuthConfig = {
	api_key: { account: ['secret_key', 'account_id'] as const },
} as const satisfies PluginAuthConfig;

export type CallTrackingMetricsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	secretKey?: string;
	accountId?: string;
	webhookSecret?: string;
	hooks?: CallTrackingMetricsPlugin<CallTrackingMetricsPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CallTrackingMetricsContext = CorsairPluginContext<
	typeof CallTrackingMetricsSchema,
	CallTrackingMetricsPluginOptions,
	undefined,
	typeof calltrackingmetricsAuthConfig
>;
export type CallTrackingMetricsBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CallTrackingMetricsPlugin<
	T extends CallTrackingMetricsPluginOptions,
> = CorsairPlugin<
	'calltrackingmetrics',
	typeof CallTrackingMetricsSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof calltrackingmetricsAuthConfig
>;

export { endpointSchemas as calltrackingmetricsEndpointSchemas };
export {
	calltrackingmetricsEndpointInputSchemas,
	calltrackingmetricsEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function calltrackingmetrics<
	const T extends CallTrackingMetricsPluginOptions,
>(
	incoming: CallTrackingMetricsPluginOptions &
		T = {} as CallTrackingMetricsPluginOptions & T,
): CallTrackingMetricsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'calltrackingmetrics',
		authConfig: calltrackingmetricsAuthConfig,
		schema: CallTrackingMetricsSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				CallTrackingMetricsPluginOptions,
				typeof calltrackingmetricsAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError(
						'calltrackingmetrics',
						'webhook_signature',
					);
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('calltrackingmetrics', 'api_key');
			const secretKey =
				(await storedValue(() => ctx.keys?.get_secret_key?.())) ??
				(fallback ? options.secretKey : undefined);
			if (!secretKey || /[^!-~]/.test(secretKey))
				throw new AuthMissingError('calltrackingmetrics', 'secret_key');
			const accountId =
				(await storedValue(() => ctx.keys?.get_account_id?.())) ??
				(fallback ? options.accountId : undefined);
			if (!accountId || /[^!-~]/.test(accountId))
				throw new AuthMissingError('calltrackingmetrics', 'account_id');
			return JSON.stringify({ key, secretKey, accountId });
		},
	};
}
