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
	airparserEndpointSchemas,
	airparserEndpointsNested,
	airparserEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AirparserEndpointInputs,
	AirparserEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AirparserSchema } from './schema';
import {
	airparserWebhookSchemas,
	airparserWebhooks,
	matchAirparserWebhook,
} from './webhooks';

export type AirparserPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the Airparser API key from Settings → API. */
	key?: string;

	webhookSecret?: string;
	webhookHooks?: InternalAirparserPlugin['webhookHooks'];
	hooks?: InternalAirparserPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof airparserEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const airparserAuthConfig = {
	api_key: { account: ['webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type AirparserContext = CorsairPluginContext<
	typeof AirparserSchema,
	AirparserPluginOptions,
	undefined,
	typeof airparserAuthConfig
>;

export type AirparserKeyBuilderContext = KeyBuilderContext<
	AirparserPluginOptions,
	typeof airparserAuthConfig
>;

export type AirparserBoundEndpoints = BindEndpoints<
	typeof airparserEndpointsNested
>;

export type AirparserEndpoints = {
	[Id in keyof AirparserEndpointOutputs]: CorsairEndpoint<
		AirparserContext,
		AirparserEndpointInputs[Id],
		AirparserEndpointOutputs[Id]
	>;
};

export { airparserEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const airparserEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof airparserEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAirparserPlugin<T extends AirparserPluginOptions> =
	CorsairPlugin<
		'airparser',
		typeof AirparserSchema,
		typeof airparserEndpointsNested,
		typeof airparserWebhooks,
		T,
		typeof defaultAuthType,
		typeof airparserAuthConfig
	>;

export type InternalAirparserPlugin =
	BaseAirparserPlugin<AirparserPluginOptions>;

export type ExternalAirparserPlugin<T extends AirparserPluginOptions> =
	BaseAirparserPlugin<T>;

export function airparser<const T extends AirparserPluginOptions>(
	// Safe: every AirparserPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AirparserPluginOptions & T = {} as AirparserPluginOptions &
		T,
): ExternalAirparserPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'airparser',
		schema: AirparserSchema,
		options: options,
		hooks: options.hooks,
		endpoints: airparserEndpointsNested,
		webhooks: airparserWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: airparserWebhookSchemas,
		authConfig: airparserAuthConfig,
		endpointMeta: airparserEndpointMeta,
		endpointSchemas: airparserEndpointSchemas,
		pluginWebhookMatcher: matchAirparserWebhook,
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
		keyBuilder: async (ctx: AirparserKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_secret(),
				);
				return (
					stored ||
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ||
					''
				);
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const storedKey =
				stored || (ctx.tenantId === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('airparser', 'api_key');
			return storedKey;
		},
	} satisfies InternalAirparserPlugin;
}

export {
	AIRPARSER_OPERATION_IDS,
	createAirparserOperation,
	getAirparserInputSchema,
	getAirparserOutputSchema,
} from './endpoints';
export type {
	AirparserEndpointInputs,
	AirparserEndpointOutputs,
	AirparserJsonValue,
	AirparserOperationId,
} from './endpoints/types';
export {
	AirparserEndpointInputSchemas,
	AirparserEndpointOutputSchemas,
} from './endpoints/types';
