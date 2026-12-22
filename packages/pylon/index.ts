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
import { pylonRegionOf, tryGetStoredKey } from './client';
import {
	pylonEndpointMeta as generatedEndpointMeta,
	pylonEndpointSchemas,
	pylonEndpointsNested,
} from './endpoints/catalog';
import type {
	PylonEndpointInputs,
	PylonEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PylonSchema } from './schema';
import {
	matchPylonWebhook,
	pylonWebhookSchemas,
	pylonWebhooksNested,
} from './webhooks';

export type PylonPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * A Pylon API token (Settings > Integrations & dev > API, admins only),
	 * sent as a Bearer token. Default tenant only.
	 */
	key?: string;
	/**
	 * `us` or `eu`: the region of a token made before Pylon added region
	 * prefixes. A prefixed token (`pylon_api_eu_`, `pylon_api_`) always goes to
	 * its own region. Default tenant only; a stored `region` wins.
	 */
	region?: 'us' | 'eu';
	/**
	 * The secrets Pylon showed when the webhooks were created, separated by
	 * spaces, commas or new lines (each webhook has its own). Default tenant
	 * only; left out, the plugin reads the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalPylonPlugin['hooks'];
	webhookHooks?: InternalPylonPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pylonEndpointsNested>;
};

/**
 * One API token per connected account, sent as a Bearer token, and for a
 * token made before Pylon added region prefixes, its `region` (`us` or `eu`).
 */
export const pylonAuthConfig = {
	api_key: {
		account: ['region'] as const,
	},
} as const satisfies PluginAuthConfig;

export type PylonContext = CorsairPluginContext<
	typeof PylonSchema,
	PylonPluginOptions,
	undefined,
	typeof pylonAuthConfig
>;

export type PylonKeyBuilderContext = KeyBuilderContext<
	PylonPluginOptions,
	typeof pylonAuthConfig
>;

export type PylonBoundEndpoints = BindEndpoints<typeof pylonEndpointsNested>;

export type PylonEndpoints = {
	[Id in keyof PylonEndpointOutputs]: CorsairEndpoint<
		PylonContext,
		PylonEndpointInputs[Id],
		PylonEndpointOutputs[Id]
	>;
};

export { pylonEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pylonEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pylonEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePylonPlugin<T extends PylonPluginOptions> = CorsairPlugin<
	'pylon',
	typeof PylonSchema,
	typeof pylonEndpointsNested,
	typeof pylonWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof pylonAuthConfig
>;

export type InternalPylonPlugin = BasePylonPlugin<PylonPluginOptions>;

export type ExternalPylonPlugin<T extends PylonPluginOptions> =
	BasePylonPlugin<T>;

export function pylon<const T extends PylonPluginOptions>(
	// Safe: every PylonPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PylonPluginOptions & T = {} as PylonPluginOptions & T,
): ExternalPylonPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pylon',
		schema: PylonSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pylonEndpointsNested,
		webhooks: pylonWebhooksNested,
		webhookSchemas: pylonWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: pylonAuthConfig,
		endpointMeta: pylonEndpointMeta,
		endpointSchemas: pylonEndpointSchemas,
		pluginWebhookMatcher: matchPylonWebhook,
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
		keyBuilder: async (ctx: PylonKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			const key =
				local?.key ?? (await tryGetStoredKey(() => ctx.keys?.get_api_key()));
			// No key: AuthMissingError makes core ask the tenant to connect.
			if (!key) throw new AuthMissingError('pylon', 'api_key');
			const storedRegion = await tryGetStoredKey(() =>
				ctx.keys?.get_region?.(),
			);
			// The token and its region travel together as one value, so the
			// transport never pairs a token with another tenant's region.
			return JSON.stringify({
				key,
				region: pylonRegionOf(key, storedRegion ?? local?.region),
			});
		},
	} satisfies InternalPylonPlugin;
}

export {
	PYLON_API_BASES,
	type PylonRegion,
	pylonRegion,
	pylonRegionOf,
} from './client';
export {
	createPylonOperation,
	getPylonInputSchema,
	getPylonOutputSchema,
	PYLON_OPERATION_IDS,
} from './endpoints';
export type {
	PylonEndpointInputs,
	PylonEndpointOutputs,
	PylonJsonValue,
	PylonOperationId,
} from './endpoints/types';
export {
	PylonEndpointInputSchemas,
	PylonEndpointOutputSchemas,
} from './endpoints/types';
export {
	pylonWebhookSecrets,
	verifyPylonSignature,
} from './webhooks';
