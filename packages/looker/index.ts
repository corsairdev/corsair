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
import type { LookerAuthOptions } from './auth';
import { createLookerKeyBuilder, lookerAccountFields } from './auth';
import {
	lookerEndpointMeta as generatedEndpointMeta,
	lookerEndpointSchemas,
	lookerEndpointsNested,
} from './endpoints/catalog';
import type {
	LookerEndpointInputs,
	LookerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LookerSchema } from './schema';

export type LookerPluginOptions = LookerAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** The Looker API client ID and secret separated by a colon. */
	key?: string;
	hooks?: InternalLookerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lookerEndpointsNested>;
};

/**
 * One API key per connected account. Set the management HTTPS origin of the Looker instance. so the account stores it
 * beside the key (auth.ts reads it).
 */
export const lookerAuthConfig = {
	api_key: {
		account: lookerAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type LookerContext = CorsairPluginContext<
	typeof LookerSchema,
	LookerPluginOptions,
	undefined,
	typeof lookerAuthConfig
>;

export type LookerKeyBuilderContext = KeyBuilderContext<
	LookerPluginOptions,
	typeof lookerAuthConfig
>;

export type LookerBoundEndpoints = BindEndpoints<typeof lookerEndpointsNested>;

export type LookerEndpoints = {
	[Id in keyof LookerEndpointOutputs]: CorsairEndpoint<
		LookerContext,
		LookerEndpointInputs[Id],
		LookerEndpointOutputs[Id]
	>;
};

export { lookerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const lookerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof lookerEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLookerPlugin<T extends LookerPluginOptions> = CorsairPlugin<
	'looker',
	typeof LookerSchema,
	typeof lookerEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof lookerAuthConfig
>;

export type InternalLookerPlugin = BaseLookerPlugin<LookerPluginOptions>;

export type ExternalLookerPlugin<T extends LookerPluginOptions> =
	BaseLookerPlugin<T>;

export function looker<const T extends LookerPluginOptions>(
	// Safe: every LookerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LookerPluginOptions & T = {} as LookerPluginOptions & T,
): ExternalLookerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const bindKey = createLookerKeyBuilder();
	return {
		id: 'looker',
		schema: LookerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: lookerEndpointsNested,
		webhooks: {},
		authConfig: lookerAuthConfig,
		endpointMeta: lookerEndpointMeta,
		endpointSchemas: lookerEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: LookerKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			return bindKey(ctx.tenantId, options, ctx.keys);
		},
	} satisfies InternalLookerPlugin;
}

export {
	createLookerOperation,
	getLookerInputSchema,
	getLookerOutputSchema,
	LOOKER_OPERATION_IDS,
} from './endpoints';
export type {
	LookerEndpointInputs,
	LookerEndpointOutputs,
	LookerJsonValue,
	LookerOperationId,
} from './endpoints/types';
export {
	LookerEndpointInputSchemas,
	LookerEndpointOutputSchemas,
} from './endpoints/types';
