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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';

import {
	openalexEndpointMeta,
	openalexEndpointSchemas,
	openalexEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OpenAlexSchema } from './schema';

const managedCache = createManagedPricingCredentialCache();

export const openalexAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OpenAlexPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's OpenAlex key, in Corsair Cloud. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	key?: string;
	hooks?: OpenAlexPlugin<OpenAlexPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof openalexEndpoints>;
};

export type OpenAlexContext = CorsairPluginContext<
	typeof OpenAlexSchema,
	OpenAlexPluginOptions,
	undefined,
	typeof openalexAuthConfig
>;
export type OpenAlexBoundEndpoints = BindEndpoints<typeof openalexEndpoints>;

export type OpenAlexPlugin<T extends OpenAlexPluginOptions> = CorsairPlugin<
	'openalex',
	typeof OpenAlexSchema,
	typeof openalexEndpoints,
	{},
	T,
	'api_key',
	typeof openalexAuthConfig
>;

export { openalexEndpointSchemas };

export function openalex<const T extends OpenAlexPluginOptions>(
	incoming: OpenAlexPluginOptions & T = {} as OpenAlexPluginOptions & T,
): OpenAlexPlugin<T> {
	const options = { ...incoming, authType: incoming.authType ?? 'api_key' };
	// managed_pricing runs on Corsair's OpenAlex key, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently.
	if (options.authType === 'managed_pricing' && options.key)
		throw new Error(
			"openalex: `key` can't be used with authType 'managed_pricing', which runs on Corsair's OpenAlex key. Drop `key`, or use authType 'api_key' to call it with your own key.",
		);
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openalex',
		authConfig: openalexAuthConfig,
		schema: OpenAlexSchema,
		options,
		hooks: options.hooks,
		endpoints: openalexEndpoints,
		webhooks: {},
		endpointMeta: openalexEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof openalexEndpoints
		>,
		endpointSchemas: openalexEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
			ctx: KeyBuilderContext<OpenAlexPluginOptions, typeof openalexAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed_pricing')
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'openalex',
					cache: managedCache,
					operation: ctx.meteredOperationId,
				});
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('openalex', 'api_key');
			return key;
		},
	};
}

export {
	openalexEndpointInputSchemas,
	openalexEndpointOutputSchemas,
} from './endpoints/types';
