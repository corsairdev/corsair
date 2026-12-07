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
	boxdEndpointSchemas,
	boxdEndpointsNested,
	boxdEndpointMeta as generatedBoxdEndpointMeta,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BoxdSchema } from './schema';

export const boxdEndpointMeta =
	generatedBoxdEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof boxdEndpointsNested
	>;

export type BoxdPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** boxd API key. Normally stored per account instead. */
	key?: string;
	/** Org name or id for every call; an operation's `org` input wins. Defaults to the API key's org. */
	org?: string;
	/** Region for every call ("fra", "nyc", ...); an operation's `region` input wins. */
	region?: string;
	/** API endpoint, for a boxd cluster other than production (https://boxd.sh:9443). */
	baseUrl?: string;
	hooks?: InternalBoxdPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof boxdEndpointsNested>;
};

export type BoxdContext = CorsairPluginContext<
	typeof BoxdSchema,
	BoxdPluginOptions,
	undefined,
	typeof boxdAuthConfig
>;

export type BoxdKeyBuilderContext = KeyBuilderContext<
	BoxdPluginOptions,
	typeof boxdAuthConfig
>;

export type BoxdBoundEndpoints = BindEndpoints<typeof boxdEndpointsNested>;

export type BoxdEndpoints = typeof boxdEndpointsNested;

const defaultAuthType: AuthTypes = 'api_key' as const;

/** A boxd account stores one API key; the key belongs to one org. */
export const boxdAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseBoxdPlugin<T extends BoxdPluginOptions> = CorsairPlugin<
	'boxd',
	typeof BoxdSchema,
	typeof boxdEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof boxdAuthConfig
>;

export type InternalBoxdPlugin = BaseBoxdPlugin<BoxdPluginOptions>;

export type ExternalBoxdPlugin<T extends BoxdPluginOptions> = BaseBoxdPlugin<T>;

export function boxd<const T extends BoxdPluginOptions>(
	// The empty object keeps plugin setup ergonomic while preserving selected auth options.
	incomingOptions: BoxdPluginOptions & T = {} as BoxdPluginOptions & T,
): ExternalBoxdPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'boxd',
		schema: BoxdSchema,
		options: options,
		authConfig: boxdAuthConfig,
		hooks: options.hooks,
		endpoints: boxdEndpointsNested,
		webhooks: {},
		endpointMeta: boxdEndpointMeta,
		endpointSchemas: boxdEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...(({ DEFAULT: _defaultHandler, ...rest }) => rest)(errorHandlers),
			...(({ DEFAULT: _customDefault, ...rest }) => rest)(
				options.errorHandlers ?? {},
			),
			DEFAULT: options.errorHandlers?.DEFAULT ?? errorHandlers.DEFAULT,
		},
		keyBuilder: async (ctx: BoxdKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (!res) {
					throw new AuthMissingError('boxd', 'api_key');
				}
				return res;
			}

			throw new AuthMissingError('boxd', ctx.authType);
		},
	} satisfies InternalBoxdPlugin;
}

export type {
	BoxdEndpointInput,
	BoxdEndpointInputs,
	BoxdEndpointOutput,
	BoxdEndpointOutputs,
	BoxdOperationKey,
} from './endpoints/types';
export { boxdEndpointSchemas, boxdEndpointsNested };
