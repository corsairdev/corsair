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
	circlesoEndpointSchemas,
	circlesoEndpointsNested,
	circlesoEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CirclesoEndpointInputs,
	CirclesoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CirclesoSchema } from './schema';

export type CirclesoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Circle Admin v2 API token. */
	key?: string;
	/** Authorization scheme. Defaults to the Admin API quick start's Bearer. */
	tokenScheme?: 'Bearer' | 'Token';
	/**
	 * Override the Circle API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalCirclesoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof circlesoEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const circlesoAuthConfig = {
	api_key: { account: ['token_scheme'] as const },
} as const satisfies PluginAuthConfig;

export type CirclesoContext = CorsairPluginContext<
	typeof CirclesoSchema,
	CirclesoPluginOptions,
	undefined,
	typeof circlesoAuthConfig
>;

export type CirclesoKeyBuilderContext = KeyBuilderContext<
	CirclesoPluginOptions,
	typeof circlesoAuthConfig
>;

export type CirclesoBoundEndpoints = BindEndpoints<
	typeof circlesoEndpointsNested
>;

export type CirclesoEndpoints = {
	[Id in keyof CirclesoEndpointOutputs]: CorsairEndpoint<
		CirclesoContext,
		CirclesoEndpointInputs[Id],
		CirclesoEndpointOutputs[Id]
	>;
};

export { circlesoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const circlesoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof circlesoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCirclesoPlugin<T extends CirclesoPluginOptions> = CorsairPlugin<
	'circleso',
	typeof CirclesoSchema,
	typeof circlesoEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof circlesoAuthConfig
>;

export type InternalCirclesoPlugin = BaseCirclesoPlugin<CirclesoPluginOptions>;

export type ExternalCirclesoPlugin<T extends CirclesoPluginOptions> =
	BaseCirclesoPlugin<T>;

export function circleso<const T extends CirclesoPluginOptions>(
	// Safe: every CirclesoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CirclesoPluginOptions & T = {} as CirclesoPluginOptions & T,
): ExternalCirclesoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'circleso',
		schema: CirclesoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: circlesoEndpointsNested,
		webhooks: {},
		authConfig: circlesoAuthConfig,
		endpointMeta: circlesoEndpointMeta,
		endpointSchemas: circlesoEndpointSchemas,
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
		keyBuilder: async (ctx: CirclesoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			// Older SDKs cannot identify an explicit account selection. Only
			// standalone clients can safely use the configured key in that case.
			const unscoped =
				'hasExplicitAccount' in ctx
					? ctx.hasExplicitAccount === false
					: !ctx.keys && !('database' in ctx && ctx.database);
			const fallback =
				unscoped && (ctx.tenantId ?? 'default') === 'default'
					? options.key
					: undefined;
			const key = stored || fallback;
			if (!key?.trim()) throw new AuthMissingError('circleso', 'api_key');
			return key;
		},
	} satisfies InternalCirclesoPlugin;
}

export {
	CIRCLESO_OPERATION_IDS,
	createCirclesoOperation,
	getCirclesoInputSchema,
	getCirclesoOutputSchema,
} from './endpoints';
export type {
	CirclesoEndpointInputs,
	CirclesoEndpointOutputs,
	CirclesoJsonValue,
	CirclesoOperationId,
} from './endpoints/types';
export {
	CirclesoEndpointInputSchemas,
	CirclesoEndpointOutputSchemas,
} from './endpoints/types';
