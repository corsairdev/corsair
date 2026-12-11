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
	cloud66EndpointSchemas,
	cloud66EndpointsNested,
	cloud66EndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	Cloud66EndpointInputs,
	Cloud66EndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { Cloud66Schema } from './schema';

export type Cloud66PluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Cloud 66 personal access token with access to the relevant stacks. */
	key?: string;
	hooks?: InternalCloud66Plugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cloud66EndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const cloud66AuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type Cloud66Context = CorsairPluginContext<
	typeof Cloud66Schema,
	Cloud66PluginOptions,
	undefined,
	typeof cloud66AuthConfig
>;

export type Cloud66KeyBuilderContext = KeyBuilderContext<
	Cloud66PluginOptions,
	typeof cloud66AuthConfig
>;

export type Cloud66BoundEndpoints = BindEndpoints<
	typeof cloud66EndpointsNested
>;

export type Cloud66Endpoints = {
	[Id in keyof Cloud66EndpointOutputs]: CorsairEndpoint<
		Cloud66Context,
		Cloud66EndpointInputs[Id],
		Cloud66EndpointOutputs[Id]
	>;
};

export { cloud66EndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const cloud66EndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof cloud66EndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCloud66Plugin<T extends Cloud66PluginOptions> = CorsairPlugin<
	'cloud66',
	typeof Cloud66Schema,
	typeof cloud66EndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof cloud66AuthConfig
>;

export type InternalCloud66Plugin = BaseCloud66Plugin<Cloud66PluginOptions>;

export type ExternalCloud66Plugin<T extends Cloud66PluginOptions> =
	BaseCloud66Plugin<T>;

export function cloud66<const T extends Cloud66PluginOptions>(
	// Safe: every Cloud66PluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: Cloud66PluginOptions & T = {} as Cloud66PluginOptions & T,
): ExternalCloud66Plugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'cloud66',
		schema: Cloud66Schema,
		options: options,
		hooks: options.hooks,
		endpoints: cloud66EndpointsNested,
		webhooks: {},
		authConfig: cloud66AuthConfig,
		endpointMeta: cloud66EndpointMeta,
		endpointSchemas: cloud66EndpointSchemas,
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
		keyBuilder: async (ctx: Cloud66KeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const storedKey =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('cloud66', 'api_key');
			return storedKey;
		},
	} satisfies InternalCloud66Plugin;
}

export {
	CLOUD66_OPERATION_IDS,
	createCloud66Operation,
	getCloud66InputSchema,
	getCloud66OutputSchema,
} from './endpoints';
export type {
	Cloud66EndpointInputs,
	Cloud66EndpointOutputs,
	Cloud66JsonValue,
	Cloud66OperationId,
} from './endpoints/types';
export {
	Cloud66EndpointInputSchemas,
	Cloud66EndpointOutputSchemas,
} from './endpoints/types';
