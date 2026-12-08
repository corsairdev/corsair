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
	scrapingbeeEndpointMeta as generatedEndpointMeta,
	scrapingbeeEndpointSchemas,
	scrapingbeeEndpointsNested,
} from './endpoints/catalog';
import type {
	ScrapingbeeEndpointInputs,
	ScrapingbeeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ScrapingbeeSchema } from './schema';

export type ScrapingbeePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy the API key from the ScrapingBee dashboard (app.scrapingbee.com). */
	key?: string;
	hooks?: InternalScrapingbeePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof scrapingbeeEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const scrapingbeeAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ScrapingbeeContext = CorsairPluginContext<
	typeof ScrapingbeeSchema,
	ScrapingbeePluginOptions,
	undefined,
	typeof scrapingbeeAuthConfig
>;

export type ScrapingbeeKeyBuilderContext = KeyBuilderContext<
	ScrapingbeePluginOptions,
	typeof scrapingbeeAuthConfig
>;

export type ScrapingbeeBoundEndpoints = BindEndpoints<
	typeof scrapingbeeEndpointsNested
>;

export type ScrapingbeeEndpoints = {
	[Id in keyof ScrapingbeeEndpointOutputs]: CorsairEndpoint<
		ScrapingbeeContext,
		ScrapingbeeEndpointInputs[Id],
		ScrapingbeeEndpointOutputs[Id]
	>;
};

export { scrapingbeeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const scrapingbeeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof scrapingbeeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseScrapingbeePlugin<T extends ScrapingbeePluginOptions> =
	CorsairPlugin<
		'scrapingbee',
		typeof ScrapingbeeSchema,
		typeof scrapingbeeEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof scrapingbeeAuthConfig
	>;

export type InternalScrapingbeePlugin =
	BaseScrapingbeePlugin<ScrapingbeePluginOptions>;

export type ExternalScrapingbeePlugin<T extends ScrapingbeePluginOptions> =
	BaseScrapingbeePlugin<T>;

export function scrapingbee<const T extends ScrapingbeePluginOptions>(
	// Safe: every ScrapingbeePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ScrapingbeePluginOptions &
		T = {} as ScrapingbeePluginOptions & T,
): ExternalScrapingbeePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'scrapingbee',
		schema: ScrapingbeeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: scrapingbeeEndpointsNested,
		webhooks: {},
		authConfig: scrapingbeeAuthConfig,
		endpointMeta: scrapingbeeEndpointMeta,
		endpointSchemas: scrapingbeeEndpointSchemas,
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
		keyBuilder: async (ctx: ScrapingbeeKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('scrapingbee', 'api_key');
			return storedKey;
		},
	} satisfies InternalScrapingbeePlugin;
}

export {
	createScrapingbeeOperation,
	getScrapingbeeInputSchema,
	getScrapingbeeOutputSchema,
	SCRAPINGBEE_OPERATION_IDS,
} from './endpoints';
export type {
	ScrapingbeeEndpointInputs,
	ScrapingbeeEndpointOutputs,
	ScrapingbeeJsonValue,
	ScrapingbeeOperationId,
} from './endpoints/types';
export {
	ScrapingbeeEndpointInputSchemas,
	ScrapingbeeEndpointOutputSchemas,
} from './endpoints/types';
