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
	attentiveEndpointSchemas,
	attentiveEndpointsNested,
	attentiveEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AttentiveEndpointInputs,
	AttentiveEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AttentiveSchema } from './schema';

export type AttentivePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * The default tenant's Attentive API key (Marketplace > Create app; the
	 * key shows once), with the scopes the operations need. Other tenants
	 * store their own `api_key`.
	 */
	key?: string;
	hooks?: InternalAttentivePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof attentiveEndpointsNested>;
};

/** One Attentive API key per account (`api_key`), sent as a Bearer token. */
export const attentiveAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AttentiveContext = CorsairPluginContext<
	typeof AttentiveSchema,
	AttentivePluginOptions,
	undefined,
	typeof attentiveAuthConfig
>;

export type AttentiveKeyBuilderContext = KeyBuilderContext<
	AttentivePluginOptions,
	typeof attentiveAuthConfig
>;

export type AttentiveBoundEndpoints = BindEndpoints<
	typeof attentiveEndpointsNested
>;

export type AttentiveEndpoints = {
	[Id in keyof AttentiveEndpointOutputs]: CorsairEndpoint<
		AttentiveContext,
		AttentiveEndpointInputs[Id],
		AttentiveEndpointOutputs[Id]
	>;
};

export { attentiveEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const attentiveEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof attentiveEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAttentivePlugin<T extends AttentivePluginOptions> =
	CorsairPlugin<
		'attentive',
		typeof AttentiveSchema,
		typeof attentiveEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof attentiveAuthConfig
	>;

export type InternalAttentivePlugin =
	BaseAttentivePlugin<AttentivePluginOptions>;

export type ExternalAttentivePlugin<T extends AttentivePluginOptions> =
	BaseAttentivePlugin<T>;

export function attentive<const T extends AttentivePluginOptions>(
	// Safe: every AttentivePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AttentivePluginOptions & T = {} as AttentivePluginOptions &
		T,
): ExternalAttentivePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'attentive',
		schema: AttentiveSchema,
		options: options,
		hooks: options.hooks,
		endpoints: attentiveEndpointsNested,
		webhooks: {},
		authConfig: attentiveAuthConfig,
		endpointMeta: attentiveEndpointMeta,
		endpointSchemas: attentiveEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: AttentiveKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The `key` option serves the default tenant only (X54).
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('attentive', 'api_key');
			return storedKey;
		},
	} satisfies InternalAttentivePlugin;
}

export {
	ATTENTIVE_OPERATION_IDS,
	createAttentiveOperation,
	getAttentiveInputSchema,
	getAttentiveOutputSchema,
	getAttentiveResultSchema,
} from './endpoints';
export type {
	AttentiveEndpointInputs,
	AttentiveEndpointOutputs,
	AttentiveJsonValue,
	AttentiveOperationId,
} from './endpoints/types';
export {
	AttentiveEndpointInputSchemas,
	AttentiveEndpointOutputSchemas,
} from './endpoints/types';
export { ATTENTIVE_API_BASE } from './target';
