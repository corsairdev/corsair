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
import { AppcuesSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const appcuesAuthConfig = {
	api_key: { account: ['api_secret', 'account_id', 'region'] as const },
} as const satisfies PluginAuthConfig;

export type AppcuesPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	apiSecret?: string;
	accountId?: string;
	region?: string;
	webhookSecret?: string;
	hooks?: AppcuesPlugin<AppcuesPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AppcuesContext = CorsairPluginContext<
	typeof AppcuesSchema,
	AppcuesPluginOptions,
	undefined,
	typeof appcuesAuthConfig
>;
export type AppcuesBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AppcuesPlugin<T extends AppcuesPluginOptions> = CorsairPlugin<
	'appcues',
	typeof AppcuesSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof appcuesAuthConfig
>;

export { endpointSchemas as appcuesEndpointSchemas };
export {
	appcuesEndpointInputSchemas,
	appcuesEndpointOutputSchemas,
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

export function appcues<const T extends AppcuesPluginOptions>(
	incoming: AppcuesPluginOptions & T = {} as AppcuesPluginOptions & T,
): AppcuesPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'appcues',
		authConfig: appcuesAuthConfig,
		schema: AppcuesSchema,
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
			ctx: KeyBuilderContext<AppcuesPluginOptions, typeof appcuesAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('appcues', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('appcues', 'api_key');
			const apiSecret =
				(await storedValue(() => ctx.keys?.get_api_secret?.())) ??
				(fallback ? options.apiSecret : undefined);
			if (!apiSecret || /[^!-~]/.test(apiSecret))
				throw new AuthMissingError('appcues', 'api_secret');
			const accountId =
				(await storedValue(() => ctx.keys?.get_account_id?.())) ??
				(fallback ? options.accountId : undefined);
			if (!accountId || /[^!-~]/.test(accountId))
				throw new AuthMissingError('appcues', 'account_id');
			const region =
				(await storedValue(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region : undefined);
			if (region && /[^!-~]/.test(region))
				throw new AuthMissingError('appcues', 'region');
			return JSON.stringify({ key, apiSecret, accountId, region });
		},
	};
}
