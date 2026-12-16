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
	maxioEndpointMeta as generatedEndpointMeta,
	maxioEndpointSchemas,
	maxioEndpointsNested,
} from './endpoints/catalog';
import type {
	MaxioEndpointInputs,
	MaxioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MaxioSchema } from './schema';
import {
	maxioTenantMatch,
	maxioWebhookMatcher,
	maxioWebhookSchemas,
	maxioWebhooks,
} from './webhooks';

export type MaxioPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Maxio Advanced Billing site API key. */
	key?: string;
	/** The Advanced Billing site subdomain. */
	site?: string;
	/** The site's data region, US by default. */
	region?: 'us' | 'eu';
	/** The default site's webhook signing key. */
	webhookSecret?: string;
	webhookHooks?: InternalMaxioPlugin['webhookHooks'];
	hooks?: InternalMaxioPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof maxioEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const maxioAuthConfig = {
	api_key: { account: ['site', 'region'] },
} as const satisfies PluginAuthConfig;

export type MaxioContext = CorsairPluginContext<
	typeof MaxioSchema,
	MaxioPluginOptions,
	undefined,
	typeof maxioAuthConfig
>;

export type MaxioKeyBuilderContext = KeyBuilderContext<
	MaxioPluginOptions,
	typeof maxioAuthConfig
>;

export type MaxioBoundEndpoints = BindEndpoints<typeof maxioEndpointsNested>;

export type MaxioEndpoints = {
	[Id in keyof MaxioEndpointOutputs]: CorsairEndpoint<
		MaxioContext,
		MaxioEndpointInputs[Id],
		MaxioEndpointOutputs[Id]
	>;
};

export { maxioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const maxioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof maxioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMaxioPlugin<T extends MaxioPluginOptions> = CorsairPlugin<
	'maxio',
	typeof MaxioSchema,
	typeof maxioEndpointsNested,
	typeof maxioWebhooks,
	T,
	typeof defaultAuthType,
	typeof maxioAuthConfig
>;

export type InternalMaxioPlugin = BaseMaxioPlugin<MaxioPluginOptions>;

export type ExternalMaxioPlugin<T extends MaxioPluginOptions> =
	BaseMaxioPlugin<T>;

export function maxio<const T extends MaxioPluginOptions>(
	// Safe: every MaxioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MaxioPluginOptions & T = {} as MaxioPluginOptions & T,
): ExternalMaxioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'maxio',
		schema: MaxioSchema,
		options: options,
		hooks: options.hooks,
		endpoints: maxioEndpointsNested,
		webhooks: maxioWebhooks,
		webhookSchemas: maxioWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: maxioAuthConfig,
		endpointMeta: maxioEndpointMeta,
		endpointSchemas: maxioEndpointSchemas,
		pluginWebhookMatcher: maxioWebhookMatcher,
		pluginTenantWebhookMatcher: maxioTenantMatch,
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
		keyBuilder: async (ctx: MaxioKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				return (
					secret ||
					((ctx.tenantId ?? 'default') === 'default'
						? options.webhookSecret
						: undefined) ||
					''
				);
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('maxio', 'api_key');
			return key;
		},
	} satisfies InternalMaxioPlugin;
}

export {
	createMaxioOperation,
	getMaxioInputSchema,
	getMaxioOutputSchema,
	MAXIO_OPERATION_IDS,
} from './endpoints';
export type {
	MaxioEndpointInputs,
	MaxioEndpointOutputs,
	MaxioJsonValue,
	MaxioOperationId,
} from './endpoints/types';
export {
	MaxioEndpointInputSchemas,
	MaxioEndpointOutputSchemas,
} from './endpoints/types';
