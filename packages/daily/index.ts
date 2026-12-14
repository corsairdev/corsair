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
import type { DailyAuthOptions } from './auth';
import { dailyAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	dailyEndpointSchemas,
	dailyEndpointsNested,
	dailyEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DailyEndpointInputs,
	DailyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DailySchema } from './schema';
import {
	dailyWebhookSchemas,
	dailyWebhooksNested,
	matchDailyTenant,
	matchDailyWebhook,
} from './webhooks';

export type DailyPluginOptions = DailyAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Daily domain API key. */
	key?: string;
	hooks?: InternalDailyPlugin['hooks'];
	webhookHooks?: InternalDailyPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dailyEndpointsNested>;
};

export const dailyAuthConfig = {
	api_key: {
		account: dailyAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type DailyContext = CorsairPluginContext<
	typeof DailySchema,
	DailyPluginOptions,
	undefined,
	typeof dailyAuthConfig
>;

export type DailyKeyBuilderContext = KeyBuilderContext<
	DailyPluginOptions,
	typeof dailyAuthConfig
>;

export type DailyBoundEndpoints = BindEndpoints<typeof dailyEndpointsNested>;

export type DailyEndpoints = {
	[Id in keyof DailyEndpointOutputs]: CorsairEndpoint<
		DailyContext,
		DailyEndpointInputs[Id],
		DailyEndpointOutputs[Id]
	>;
};

export { dailyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const dailyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof dailyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDailyPlugin<T extends DailyPluginOptions> = CorsairPlugin<
	'daily',
	typeof DailySchema,
	typeof dailyEndpointsNested,
	typeof dailyWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof dailyAuthConfig
>;

export type InternalDailyPlugin = BaseDailyPlugin<DailyPluginOptions>;

export type ExternalDailyPlugin<T extends DailyPluginOptions> =
	BaseDailyPlugin<T>;

export function daily<const T extends DailyPluginOptions>(
	// Safe: every DailyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DailyPluginOptions & T = {} as DailyPluginOptions & T,
): ExternalDailyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'daily',
		schema: DailySchema,
		options: options,
		hooks: options.hooks,
		endpoints: dailyEndpointsNested,
		webhooks: dailyWebhooksNested,
		webhookSchemas: dailyWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: dailyAuthConfig,
		endpointMeta: dailyEndpointMeta,
		endpointSchemas: dailyEndpointSchemas,
		pluginWebhookMatcher: matchDailyWebhook,
		pluginTenantWebhookMatcher: matchDailyTenant,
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
						([name]) => !(name in callerHandlers),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: DailyKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('daily', 'api_key');
			return storedKey;
		},
	} satisfies InternalDailyPlugin;
}

export {
	createDailyOperation,
	DAILY_OPERATION_IDS,
	getDailyInputSchema,
	getDailyOutputSchema,
} from './endpoints';
export type {
	DailyEndpointInputs,
	DailyEndpointOutputs,
	DailyJsonValue,
	DailyOperationId,
} from './endpoints/types';
export {
	DailyEndpointInputSchemas,
	DailyEndpointOutputSchemas,
} from './endpoints/types';
