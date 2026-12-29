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
import type { AvomaAuthOptions } from './auth';
import { avomaAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	avomaEndpointSchemas,
	avomaEndpointsNested,
	avomaEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AvomaEndpointInputs,
	AvomaEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AvomaSchema } from './schema';
import {
	avomaWebhookSchemas,
	avomaWebhooksNested,
	matchAvomaTenant,
	matchAvomaWebhook,
} from './webhooks';

export type AvomaPluginOptions = AvomaAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** The complete scoped Avoma API key in client-key:client-secret format. */
	key?: string;
	hooks?: InternalAvomaPlugin['hooks'];
	webhookHooks?: InternalAvomaPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof avomaEndpointsNested>;
};

export const avomaAuthConfig = {
	api_key: {
		account: avomaAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type AvomaContext = CorsairPluginContext<
	typeof AvomaSchema,
	AvomaPluginOptions,
	undefined,
	typeof avomaAuthConfig
>;

export type AvomaKeyBuilderContext = KeyBuilderContext<
	AvomaPluginOptions,
	typeof avomaAuthConfig
>;

export type AvomaBoundEndpoints = BindEndpoints<typeof avomaEndpointsNested>;

export type AvomaEndpoints = {
	[Id in keyof AvomaEndpointOutputs]: CorsairEndpoint<
		AvomaContext,
		AvomaEndpointInputs[Id],
		AvomaEndpointOutputs[Id]
	>;
};

export { avomaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const avomaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof avomaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAvomaPlugin<T extends AvomaPluginOptions> = CorsairPlugin<
	'avoma',
	typeof AvomaSchema,
	typeof avomaEndpointsNested,
	typeof avomaWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof avomaAuthConfig
>;

export type InternalAvomaPlugin = BaseAvomaPlugin<AvomaPluginOptions>;

export type ExternalAvomaPlugin<T extends AvomaPluginOptions> =
	BaseAvomaPlugin<T>;

export function avoma<const T extends AvomaPluginOptions>(
	// Safe: every AvomaPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AvomaPluginOptions & T = {} as AvomaPluginOptions & T,
): ExternalAvomaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'avoma',
		schema: AvomaSchema,
		options: options,
		hooks: options.hooks,
		endpoints: avomaEndpointsNested,
		webhooks: avomaWebhooksNested,
		webhookSchemas: avomaWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: avomaAuthConfig,
		endpointMeta: avomaEndpointMeta,
		endpointSchemas: avomaEndpointSchemas,
		pluginWebhookMatcher: matchAvomaWebhook,
		pluginTenantWebhookMatcher: matchAvomaTenant,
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
						([name]) => !(name in callerHandlers),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: AvomaKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('avoma', 'api_key');
			return storedKey;
		},
	} satisfies InternalAvomaPlugin;
}

export {
	AVOMA_OPERATION_IDS,
	createAvomaOperation,
	getAvomaInputSchema,
	getAvomaOutputSchema,
} from './endpoints';
export type {
	AvomaEndpointInputs,
	AvomaEndpointOutputs,
	AvomaJsonValue,
	AvomaOperationId,
} from './endpoints/types';
export {
	AvomaEndpointInputSchemas,
	AvomaEndpointOutputSchemas,
} from './endpoints/types';
