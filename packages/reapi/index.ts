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
import { storedKey } from './client';
import {
	reapiEndpointMeta as generatedEndpointMeta,
	reapiEndpointSchemas,
	reapiEndpointsNested,
} from './endpoints/catalog';
import type {
	ReapiEndpointInputs,
	ReapiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ReapiSchema } from './schema';
export type ReapiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** reAPI API credential for the default tenant. */
	key?: string;

	hooks?: InternalReapiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof reapiEndpointsNested>;
};

export const reapiAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type ReapiContext = CorsairPluginContext<
	typeof ReapiSchema,
	ReapiPluginOptions,
	undefined,
	typeof reapiAuthConfig
>;

export type ReapiKeyBuilderContext = KeyBuilderContext<
	ReapiPluginOptions,
	typeof reapiAuthConfig
>;

export type ReapiBoundEndpoints = BindEndpoints<typeof reapiEndpointsNested>;

export type ReapiEndpoints = {
	[Id in keyof ReapiEndpointOutputs]: CorsairEndpoint<
		ReapiContext,
		ReapiEndpointInputs[Id],
		ReapiEndpointOutputs[Id]
	>;
};

export { reapiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const reapiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof reapiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseReapiPlugin<T extends ReapiPluginOptions> = CorsairPlugin<
	'reapi',
	typeof ReapiSchema,
	typeof reapiEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof reapiAuthConfig
>;

export type InternalReapiPlugin = BaseReapiPlugin<ReapiPluginOptions>;

export type ExternalReapiPlugin<T extends ReapiPluginOptions> =
	BaseReapiPlugin<T>;

export function reapi<const T extends ReapiPluginOptions>(
	// Safe: every ReapiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ReapiPluginOptions & T = {} as ReapiPluginOptions & T,
): ExternalReapiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'reapi',
		schema: ReapiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: reapiEndpointsNested,
		webhooks: {},
		authConfig: reapiAuthConfig,
		endpointMeta: reapiEndpointMeta,
		endpointSchemas: reapiEndpointSchemas,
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
		keyBuilder: async (ctx: ReapiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('reapi', 'api_key');
			return token.trim();
		},
	} satisfies InternalReapiPlugin;
}

export {
	createReapiOperation,
	getReapiInputSchema,
	getReapiOutputSchema,
	REAPI_OPERATION_IDS,
} from './endpoints';
export type {
	ReapiEndpointInputs,
	ReapiEndpointOutputs,
	ReapiJsonValue,
	ReapiOperationId,
} from './endpoints/types';
export {
	ReapiEndpointInputSchemas,
	ReapiEndpointOutputSchemas,
} from './endpoints/types';
