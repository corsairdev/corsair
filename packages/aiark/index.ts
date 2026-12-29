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
	aiarkEndpointSchemas,
	aiarkEndpointsNested,
	aiarkEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AiarkEndpointInputs,
	AiarkEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AiarkSchema } from './schema';

export type AiarkPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a key in the AI Ark API Management Dashboard. */
	key?: string;
	hooks?: InternalAiarkPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof aiarkEndpointsNested>;
};

/** One API key per connected account, sent in the `X-TOKEN` header. */
export const aiarkAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AiarkContext = CorsairPluginContext<
	typeof AiarkSchema,
	AiarkPluginOptions,
	undefined,
	typeof aiarkAuthConfig
>;

export type AiarkKeyBuilderContext = KeyBuilderContext<
	AiarkPluginOptions,
	typeof aiarkAuthConfig
>;

export type AiarkBoundEndpoints = BindEndpoints<typeof aiarkEndpointsNested>;

export type AiarkEndpoints = {
	[Id in keyof AiarkEndpointOutputs]: CorsairEndpoint<
		AiarkContext,
		AiarkEndpointInputs[Id],
		AiarkEndpointOutputs[Id]
	>;
};

export { aiarkEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const aiarkEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof aiarkEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAiarkPlugin<T extends AiarkPluginOptions> = CorsairPlugin<
	'aiark',
	typeof AiarkSchema,
	typeof aiarkEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof aiarkAuthConfig
>;

export type InternalAiarkPlugin = BaseAiarkPlugin<AiarkPluginOptions>;

export type ExternalAiarkPlugin<T extends AiarkPluginOptions> =
	BaseAiarkPlugin<T>;

export function aiark<const T extends AiarkPluginOptions>(
	// Safe: every AiarkPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AiarkPluginOptions & T = {} as AiarkPluginOptions & T,
): ExternalAiarkPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'aiark',
		schema: AiarkSchema,
		options: options,
		hooks: options.hooks,
		endpoints: aiarkEndpointsNested,
		webhooks: {},
		authConfig: aiarkAuthConfig,
		endpointMeta: aiarkEndpointMeta,
		endpointSchemas: aiarkEndpointSchemas,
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
		keyBuilder: async (ctx: AiarkKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Older SDKs cannot distinguish an unscoped client from a selected account.
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined;
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = stored || fallback;
			if (!key?.trim()) throw new AuthMissingError('aiark', 'api_key');
			return key;
		},
	} satisfies InternalAiarkPlugin;
}

export {
	AIARK_OPERATION_IDS,
	createAiarkOperation,
	getAiarkInputSchema,
	getAiarkOutputSchema,
} from './endpoints';
export type {
	AiarkEndpointInputs,
	AiarkEndpointOutputs,
	AiarkJsonValue,
	AiarkOperationId,
} from './endpoints/types';
export {
	AiarkEndpointInputSchemas,
	AiarkEndpointOutputSchemas,
} from './endpoints/types';
