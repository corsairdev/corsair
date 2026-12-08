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
	crustdataEndpointSchemas,
	crustdataEndpointsNested,
	crustdataEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CrustdataEndpointInputs,
	CrustdataEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CrustdataSchema } from './schema';
import {
	crustdataWebhookSchemas,
	crustdataWebhooksNested,
	matchCrustdataTenant,
	matchCrustdataWebhook,
} from './webhooks';

export type CrustdataPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Generate an API key in your Crustdata dashboard. */
	key?: string;
	hooks?: InternalCrustdataPlugin['hooks'];
	webhookHooks?: InternalCrustdataPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof crustdataEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const crustdataAuthConfig = {
	api_key: { account: ['crustdata_watch_id'] as const },
} as const satisfies PluginAuthConfig;

export type CrustdataContext = CorsairPluginContext<
	typeof CrustdataSchema,
	CrustdataPluginOptions,
	undefined,
	typeof crustdataAuthConfig
>;

export type CrustdataKeyBuilderContext = KeyBuilderContext<
	CrustdataPluginOptions,
	typeof crustdataAuthConfig
>;

export type CrustdataBoundEndpoints = BindEndpoints<
	typeof crustdataEndpointsNested
>;

export type CrustdataEndpoints = {
	[Id in keyof CrustdataEndpointOutputs]: CorsairEndpoint<
		CrustdataContext,
		CrustdataEndpointInputs[Id],
		CrustdataEndpointOutputs[Id]
	>;
};

export { crustdataEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const crustdataEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof crustdataEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCrustdataPlugin<T extends CrustdataPluginOptions> =
	CorsairPlugin<
		'crustdata',
		typeof CrustdataSchema,
		typeof crustdataEndpointsNested,
		typeof crustdataWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof crustdataAuthConfig
	>;

export type InternalCrustdataPlugin =
	BaseCrustdataPlugin<CrustdataPluginOptions>;

export type ExternalCrustdataPlugin<T extends CrustdataPluginOptions> =
	BaseCrustdataPlugin<T>;

export function crustdata<const T extends CrustdataPluginOptions>(
	// Safe: every CrustdataPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CrustdataPluginOptions & T = {} as CrustdataPluginOptions &
		T,
): ExternalCrustdataPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'crustdata',
		schema: CrustdataSchema,
		options: options,
		hooks: options.hooks,
		endpoints: crustdataEndpointsNested,
		webhooks: crustdataWebhooksNested,
		webhookSchemas: crustdataWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: crustdataAuthConfig,
		endpointMeta: crustdataEndpointMeta,
		endpointSchemas: crustdataEndpointSchemas,
		pluginWebhookMatcher: matchCrustdataWebhook,
		pluginTenantWebhookMatcher: matchCrustdataTenant,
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
		keyBuilder: async (ctx: CrustdataKeyBuilderContext, source) => {
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey && source === 'webhook') return '';
			if (!storedKey) throw new AuthMissingError('crustdata', 'api_key');
			return storedKey;
		},
	} satisfies InternalCrustdataPlugin;
}

export {
	CRUSTDATA_OPERATION_IDS,
	createCrustdataOperation,
	getCrustdataInputSchema,
	getCrustdataOutputSchema,
} from './endpoints';
export type {
	CrustdataEndpointInputs,
	CrustdataEndpointOutputs,
	CrustdataJsonValue,
	CrustdataOperationId,
} from './endpoints/types';
export {
	CrustdataEndpointInputSchemas,
	CrustdataEndpointOutputSchemas,
} from './endpoints/types';
