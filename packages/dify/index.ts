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
	difyEndpointSchemas,
	difyEndpointsNested,
	difyEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DifyEndpointInputs,
	DifyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DifySchema } from './schema';

export type DifyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Dify API key, sent as a Bearer token. App endpoints take that app's API key (the app's API Access page); classic knowledge base endpoints take a knowledge base API key (Knowledge > Service API); an Agent Knowledge Base (Beta) takes its own key. A tenant holds one key, so give each key its own tenant when you need more than one. */
	key?: string;
	/**
	 * Dify API base URL for the default tenant: a self-hosted Dify server
	 * (`https://dify.acme-support.dev/v1`). Other accounts use the `base_url`
	 * stored with their key, else Dify Cloud.
	 */
	baseUrl?: string;
	hooks?: InternalDifyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof difyEndpointsNested>;
};

/**
 * One API key per connected account, sent in the `Authorization` header.
 * Declaring `account: ['base_url']` generates `ctx.keys.get_base_url()`: an
 * account on a self-hosted Dify stores its API base there (for example
 * `https://dify.acme-support.dev/v1`); left empty, calls go to Dify Cloud.
 */
export const difyAuthConfig = {
	api_key: {
		account: ['base_url'] as const,
	},
} as const satisfies PluginAuthConfig;

export type DifyContext = CorsairPluginContext<
	typeof DifySchema,
	DifyPluginOptions,
	undefined,
	typeof difyAuthConfig
>;

export type DifyKeyBuilderContext = KeyBuilderContext<
	DifyPluginOptions,
	typeof difyAuthConfig
>;

export type DifyBoundEndpoints = BindEndpoints<typeof difyEndpointsNested>;

export type DifyEndpoints = {
	[Id in keyof DifyEndpointOutputs]: CorsairEndpoint<
		DifyContext,
		DifyEndpointInputs[Id],
		DifyEndpointOutputs[Id]
	>;
};

export { difyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const difyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof difyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDifyPlugin<T extends DifyPluginOptions> = CorsairPlugin<
	'dify',
	typeof DifySchema,
	typeof difyEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof difyAuthConfig
>;

export type InternalDifyPlugin = BaseDifyPlugin<DifyPluginOptions>;

export type ExternalDifyPlugin<T extends DifyPluginOptions> = BaseDifyPlugin<T>;

export function dify<const T extends DifyPluginOptions>(
	// Safe: every DifyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DifyPluginOptions & T = {} as DifyPluginOptions & T,
): ExternalDifyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'dify',
		schema: DifySchema,
		options: options,
		hooks: options.hooks,
		endpoints: difyEndpointsNested,
		webhooks: {},
		authConfig: difyAuthConfig,
		endpointMeta: difyEndpointMeta,
		endpointSchemas: difyEndpointSchemas,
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
		keyBuilder: async (ctx: DifyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('dify', 'api_key');
			return storedKey;
		},
	} satisfies InternalDifyPlugin;
}

export {
	createDifyOperation,
	DIFY_OPERATION_IDS,
	getDifyInputSchema,
	getDifyOutputSchema,
} from './endpoints';
export type {
	DifyEndpointInputs,
	DifyEndpointOutputs,
	DifyJsonValue,
	DifyOperationId,
} from './endpoints/types';
export {
	DifyEndpointInputSchemas,
	DifyEndpointOutputSchemas,
} from './endpoints/types';
