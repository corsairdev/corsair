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
	leewouEndpointMeta as generatedEndpointMeta,
	leewouEndpointSchemas,
	leewouEndpointsNested,
} from './endpoints/catalog';
import type {
	LeewouEndpointInputs,
	LeewouEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LeewouSchema } from './schema';

export type LeewouPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the workspace API key from Leewou Settings. API Credits are separate from credits for the Leewou app. */
	key?: string;
	/**
	 * Override the Leewou API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalLeewouPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof leewouEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const leewouAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LeewouContext = CorsairPluginContext<
	typeof LeewouSchema,
	LeewouPluginOptions,
	undefined,
	typeof leewouAuthConfig
>;

export type LeewouKeyBuilderContext = KeyBuilderContext<
	LeewouPluginOptions,
	typeof leewouAuthConfig
>;

export type LeewouBoundEndpoints = BindEndpoints<typeof leewouEndpointsNested>;

export type LeewouEndpoints = {
	[Id in keyof LeewouEndpointOutputs]: CorsairEndpoint<
		LeewouContext,
		LeewouEndpointInputs[Id],
		LeewouEndpointOutputs[Id]
	>;
};

export { leewouEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const leewouEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof leewouEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLeewouPlugin<T extends LeewouPluginOptions> = CorsairPlugin<
	'leewou',
	typeof LeewouSchema,
	typeof leewouEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof leewouAuthConfig
>;

export type InternalLeewouPlugin = BaseLeewouPlugin<LeewouPluginOptions>;

export type ExternalLeewouPlugin<T extends LeewouPluginOptions> =
	BaseLeewouPlugin<T>;

export function leewou<const T extends LeewouPluginOptions>(
	// Safe: every LeewouPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LeewouPluginOptions & T = {} as LeewouPluginOptions & T,
): ExternalLeewouPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'leewou',
		schema: LeewouSchema,
		options: options,
		hooks: options.hooks,
		endpoints: leewouEndpointsNested,
		webhooks: {},
		authConfig: leewouAuthConfig,
		endpointMeta: leewouEndpointMeta,
		endpointSchemas: leewouEndpointSchemas,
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
		keyBuilder: async (ctx: LeewouKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.keys?.get_api_key) {
				const storedKey = (
					await tryGetStoredKey(() => ctx.keys.get_api_key())
				)?.trim();
				if (storedKey) return storedKey;
			}
			// Core always creates ctx.keys when a database is configured, so the
			// option key is the fallback for the default tenant either way (G3).
			if ((ctx.tenantId ?? 'default') === 'default' && options.key?.trim()) {
				return options.key.trim();
			}
			throw new AuthMissingError('leewou', 'api_key');
		},
	} satisfies InternalLeewouPlugin;
}

export {
	createLeewouOperation,
	getLeewouInputSchema,
	getLeewouOutputSchema,
	LEEWOU_OPERATION_IDS,
} from './endpoints';
export type {
	LeewouEndpointInputs,
	LeewouEndpointOutputs,
	LeewouJsonValue,
	LeewouOperationId,
} from './endpoints/types';
export {
	LeewouEndpointInputSchemas,
	LeewouEndpointOutputSchemas,
} from './endpoints/types';
