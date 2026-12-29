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
	aviatoEndpointSchemas,
	aviatoEndpointsNested,
	aviatoEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AviatoEndpointInputs,
	AviatoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AviatoSchema } from './schema';

export type AviatoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Aviato Data Engine team API key. */
	key?: string;
	hooks?: InternalAviatoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof aviatoEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const aviatoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AviatoContext = CorsairPluginContext<
	typeof AviatoSchema,
	AviatoPluginOptions,
	undefined,
	typeof aviatoAuthConfig
>;

export type AviatoKeyBuilderContext = KeyBuilderContext<
	AviatoPluginOptions,
	typeof aviatoAuthConfig
>;

export type AviatoBoundEndpoints = BindEndpoints<typeof aviatoEndpointsNested>;

export type AviatoEndpoints = {
	[Id in keyof AviatoEndpointOutputs]: CorsairEndpoint<
		AviatoContext,
		AviatoEndpointInputs[Id],
		AviatoEndpointOutputs[Id]
	>;
};

export { aviatoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const aviatoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof aviatoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAviatoPlugin<T extends AviatoPluginOptions> = CorsairPlugin<
	'aviato',
	typeof AviatoSchema,
	typeof aviatoEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof aviatoAuthConfig
>;

export type InternalAviatoPlugin = BaseAviatoPlugin<AviatoPluginOptions>;

export type ExternalAviatoPlugin<T extends AviatoPluginOptions> =
	BaseAviatoPlugin<T>;

export function aviato(): ExternalAviatoPlugin<AviatoPluginOptions>;
export function aviato<const T extends AviatoPluginOptions>(
	incomingOptions: AviatoPluginOptions & T,
): ExternalAviatoPlugin<T>;
export function aviato(
	incomingOptions: AviatoPluginOptions = {},
): ExternalAviatoPlugin<AviatoPluginOptions> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'aviato',
		schema: AviatoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: aviatoEndpointsNested,
		webhooks: {},
		authConfig: aviatoAuthConfig,
		endpointMeta: aviatoEndpointMeta,
		endpointSchemas: aviatoEndpointSchemas,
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
		keyBuilder: async (ctx: AviatoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (storedKey) return storedKey;
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;
			throw new AuthMissingError('aviato', 'api_key');
		},
	} satisfies InternalAviatoPlugin;
}

export {
	AVIATO_OPERATION_IDS,
	createAviatoOperation,
	getAviatoInputSchema,
	getAviatoOutputSchema,
} from './endpoints';
export type {
	AviatoEndpointInputs,
	AviatoEndpointOutputs,
	AviatoJsonValue,
	AviatoOperationId,
} from './endpoints/types';
export {
	AviatoEndpointInputSchemas,
	AviatoEndpointOutputSchemas,
} from './endpoints/types';
