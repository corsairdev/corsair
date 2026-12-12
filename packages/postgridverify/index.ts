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
	postgridverifyEndpointMeta as generatedEndpointMeta,
	postgridverifyEndpointSchemas,
	postgridverifyEndpointsNested,
} from './endpoints/catalog';
import type {
	PostGridVerifyEndpointInputs,
	PostGridVerifyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PostGridVerifySchema } from './schema';

export type PostGridVerifyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** PostGrid Address Verification key. Use the separate PostGrid integration for Print & Mail. */
	key?: string;
	hooks?: InternalPostGridVerifyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof postgridverifyEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const postgridverifyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PostGridVerifyContext = CorsairPluginContext<
	typeof PostGridVerifySchema,
	PostGridVerifyPluginOptions,
	undefined,
	typeof postgridverifyAuthConfig
>;

export type PostGridVerifyKeyBuilderContext = KeyBuilderContext<
	PostGridVerifyPluginOptions,
	typeof postgridverifyAuthConfig
>;

export type PostGridVerifyBoundEndpoints = BindEndpoints<
	typeof postgridverifyEndpointsNested
>;

export type PostGridVerifyEndpoints = {
	[Id in keyof PostGridVerifyEndpointOutputs]: CorsairEndpoint<
		PostGridVerifyContext,
		PostGridVerifyEndpointInputs[Id],
		PostGridVerifyEndpointOutputs[Id]
	>;
};

export { postgridverifyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const postgridverifyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof postgridverifyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePostGridVerifyPlugin<T extends PostGridVerifyPluginOptions> =
	CorsairPlugin<
		'postgridverify',
		typeof PostGridVerifySchema,
		typeof postgridverifyEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof postgridverifyAuthConfig
	>;

export type InternalPostGridVerifyPlugin =
	BasePostGridVerifyPlugin<PostGridVerifyPluginOptions>;

export type ExternalPostGridVerifyPlugin<
	T extends PostGridVerifyPluginOptions,
> = BasePostGridVerifyPlugin<T>;

export function postgridverify<const T extends PostGridVerifyPluginOptions>(
	// Safe: every PostGridVerifyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PostGridVerifyPluginOptions &
		T = {} as PostGridVerifyPluginOptions & T,
): ExternalPostGridVerifyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'postgridverify',
		schema: PostGridVerifySchema,
		options: options,
		hooks: options.hooks,
		endpoints: postgridverifyEndpointsNested,
		webhooks: {},
		authConfig: postgridverifyAuthConfig,
		endpointMeta: postgridverifyEndpointMeta,
		endpointSchemas: postgridverifyEndpointSchemas,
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
		keyBuilder: async (ctx: PostGridVerifyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ||
				(ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('postgridverify', 'api_key');
			return key;
		},
	} satisfies InternalPostGridVerifyPlugin;
}

export {
	createPostGridVerifyOperation,
	getPostGridVerifyInputSchema,
	getPostGridVerifyOutputSchema,
	POSTGRIDVERIFY_OPERATION_IDS,
} from './endpoints';
export type {
	PostGridVerifyEndpointInputs,
	PostGridVerifyEndpointOutputs,
	PostGridVerifyJsonValue,
	PostGridVerifyOperationId,
} from './endpoints/types';
export {
	PostGridVerifyEndpointInputSchemas,
	PostGridVerifyEndpointOutputSchemas,
} from './endpoints/types';
