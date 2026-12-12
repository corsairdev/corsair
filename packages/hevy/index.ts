import type {
	BindEndpoints,
	CorsairEndpoint,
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
import { tryGetStoredKey } from './client';
import {
	hevyEndpointMeta as generatedEndpointMeta,
	hevyEndpointSchemas,
	hevyEndpointsNested,
} from './endpoints/catalog';
import type {
	HevyEndpointInputs,
	HevyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HevySchema } from './schema';
import { hevyWebhookSchemas, hevyWebhooks, matchHevyWebhook } from './webhooks';

export type HevyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Generate a personal key on the Hevy Developers API key page with Hevy Pro. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: InternalHevyPlugin['webhookHooks'];
	/**
	 * Override the Hevy API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalHevyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hevyEndpointsNested>;
};

/** One API key per connected account, sent in the `api-key` header. */
export const hevyAuthConfig = {
	api_key: { account: ['api_origin', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type HevyContext = CorsairPluginContext<
	typeof HevySchema,
	HevyPluginOptions,
	undefined,
	typeof hevyAuthConfig
>;

export type HevyKeyBuilderContext = KeyBuilderContext<
	HevyPluginOptions,
	typeof hevyAuthConfig
>;

export type HevyBoundEndpoints = BindEndpoints<typeof hevyEndpointsNested>;

export type HevyEndpoints = {
	[Id in keyof HevyEndpointOutputs]: CorsairEndpoint<
		HevyContext,
		HevyEndpointInputs[Id],
		HevyEndpointOutputs[Id]
	>;
};

export { hevyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const hevyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof hevyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHevyPlugin<T extends HevyPluginOptions> = CorsairPlugin<
	'hevy',
	typeof HevySchema,
	typeof hevyEndpointsNested,
	typeof hevyWebhooks,
	T,
	typeof defaultAuthType,
	typeof hevyAuthConfig
>;

export type InternalHevyPlugin = BaseHevyPlugin<HevyPluginOptions>;

export type ExternalHevyPlugin<T extends HevyPluginOptions> = BaseHevyPlugin<T>;

export function hevy<const T extends HevyPluginOptions>(
	// Safe: every HevyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HevyPluginOptions & T = {} as HevyPluginOptions & T,
): ExternalHevyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'hevy',
		schema: HevySchema,
		options: options,
		hooks: options.hooks,
		endpoints: hevyEndpointsNested,
		webhooks: hevyWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: hevyWebhookSchemas,
		authConfig: hevyAuthConfig,
		endpointMeta: hevyEndpointMeta,
		endpointSchemas: hevyEndpointSchemas,
		pluginWebhookMatcher: matchHevyWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: HevyKeyBuilderContext, source) => {
			const defaultScope = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_secret?.(),
				);
				return (
					stored || (defaultScope ? options.webhookSecret : undefined) || ''
				);
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored?.trim() || (defaultScope ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('hevy', 'api_key');
			return key;
		},
	} satisfies InternalHevyPlugin;
}

export {
	createHevyOperation,
	getHevyInputSchema,
	getHevyOutputSchema,
	HEVY_OPERATION_IDS,
} from './endpoints';
export type {
	HevyEndpointInputs,
	HevyEndpointOutputs,
	HevyJsonValue,
	HevyOperationId,
} from './endpoints/types';
export {
	HevyEndpointInputSchemas,
	HevyEndpointOutputSchemas,
} from './endpoints/types';
