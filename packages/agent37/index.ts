import type {
	AuthTypes,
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
	agent37EndpointSchemas,
	agent37EndpointsNested,
	agent37EndpointMeta as generatedAgent37EndpointMeta,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { Agent37Schema } from './schema';

export const agent37EndpointMeta =
	generatedAgent37EndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof agent37EndpointsNested
	>;

export type Agent37PluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Agent37 API key. Normally stored per account instead. */
	key?: string;
	hooks?: InternalAgent37Plugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof agent37EndpointsNested>;
};

export type Agent37Context = CorsairPluginContext<
	typeof Agent37Schema,
	Agent37PluginOptions,
	undefined,
	typeof agent37AuthConfig
>;

export type Agent37KeyBuilderContext = KeyBuilderContext<
	Agent37PluginOptions,
	typeof agent37AuthConfig
>;

export type Agent37BoundEndpoints = BindEndpoints<
	typeof agent37EndpointsNested
>;

export type Agent37Endpoints = typeof agent37EndpointsNested;

const defaultAuthType: AuthTypes = 'api_key' as const;

/** An account stores one API key; the key belongs to one workspace. */
export const agent37AuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseAgent37Plugin<T extends Agent37PluginOptions> = CorsairPlugin<
	'agent37',
	typeof Agent37Schema,
	typeof agent37EndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof agent37AuthConfig
>;

export type InternalAgent37Plugin = BaseAgent37Plugin<Agent37PluginOptions>;

export type ExternalAgent37Plugin<T extends Agent37PluginOptions> =
	BaseAgent37Plugin<T>;

export function agent37<const T extends Agent37PluginOptions>(
	// The empty object keeps plugin setup ergonomic while preserving selected auth options.
	incomingOptions: Agent37PluginOptions & T = {} as Agent37PluginOptions & T,
): ExternalAgent37Plugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'agent37',
		schema: Agent37Schema,
		options: options,
		authConfig: agent37AuthConfig,
		hooks: options.hooks,
		endpoints: agent37EndpointsNested,
		webhooks: {},
		endpointMeta: agent37EndpointMeta,
		endpointSchemas: agent37EndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...(({ DEFAULT: _defaultHandler, ...rest }) => rest)(errorHandlers),
			...(({ DEFAULT: _customDefault, ...rest }) => rest)(
				options.errorHandlers ?? {},
			),
			DEFAULT: options.errorHandlers?.DEFAULT ?? errorHandlers.DEFAULT,
		},
		keyBuilder: async (ctx: Agent37KeyBuilderContext, source) => {
			// The option is for the default account only. A named account never
			// borrows it.
			const isDefault =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'endpoint' && options.key && isDefault) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (!res) {
					throw new AuthMissingError('agent37', 'api_key');
				}
				return res;
			}

			throw new AuthMissingError('agent37', ctx.authType);
		},
	} satisfies InternalAgent37Plugin;
}

export type {
	Agent37EndpointInputs,
	Agent37EndpointOutputs,
} from './endpoints/types';
export { agent37EndpointSchemas, agent37EndpointsNested };
