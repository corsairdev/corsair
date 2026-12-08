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
import type { ElasticEmailAuthOptions } from './auth';
import { elasticemailAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	elasticemailEndpointSchemas,
	elasticemailEndpointsNested,
	elasticemailEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ElasticEmailEndpointInputs,
	ElasticEmailEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ElasticEmailSchema } from './schema';
import {
	elasticemailWebhookSchemas,
	elasticemailWebhooksNested,
	matchElasticEmailTenant,
	matchElasticEmailWebhook,
} from './webhooks';

export type ElasticEmailPluginOptions = ElasticEmailAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** An Elastic Email API key with the access levels required by the operations. */
	key?: string;
	hooks?: InternalElasticEmailPlugin['hooks'];
	webhookHooks?: InternalElasticEmailPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof elasticemailEndpointsNested>;
};

export const elasticemailAuthConfig = {
	api_key: {
		account: elasticemailAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type ElasticEmailContext = CorsairPluginContext<
	typeof ElasticEmailSchema,
	ElasticEmailPluginOptions,
	undefined,
	typeof elasticemailAuthConfig
>;

export type ElasticEmailKeyBuilderContext = KeyBuilderContext<
	ElasticEmailPluginOptions,
	typeof elasticemailAuthConfig
>;

export type ElasticEmailBoundEndpoints = BindEndpoints<
	typeof elasticemailEndpointsNested
>;

export type ElasticEmailEndpoints = {
	[Id in keyof ElasticEmailEndpointOutputs]: CorsairEndpoint<
		ElasticEmailContext,
		ElasticEmailEndpointInputs[Id],
		ElasticEmailEndpointOutputs[Id]
	>;
};

export { elasticemailEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const elasticemailEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof elasticemailEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseElasticEmailPlugin<T extends ElasticEmailPluginOptions> =
	CorsairPlugin<
		'elasticemail',
		typeof ElasticEmailSchema,
		typeof elasticemailEndpointsNested,
		typeof elasticemailWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof elasticemailAuthConfig
	>;

export type InternalElasticEmailPlugin =
	BaseElasticEmailPlugin<ElasticEmailPluginOptions>;

export type ExternalElasticEmailPlugin<T extends ElasticEmailPluginOptions> =
	BaseElasticEmailPlugin<T>;

export function elasticemail<const T extends ElasticEmailPluginOptions>(
	// Safe: every ElasticEmailPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ElasticEmailPluginOptions &
		T = {} as ElasticEmailPluginOptions & T,
): ExternalElasticEmailPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'elasticemail',
		schema: ElasticEmailSchema,
		options: options,
		hooks: options.hooks,
		endpoints: elasticemailEndpointsNested,
		webhooks: elasticemailWebhooksNested,
		webhookSchemas: elasticemailWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: elasticemailAuthConfig,
		endpointMeta: elasticemailEndpointMeta,
		endpointSchemas: elasticemailEndpointSchemas,
		pluginWebhookMatcher: matchElasticEmailWebhook,
		pluginTenantWebhookMatcher: matchElasticEmailTenant,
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
		keyBuilder: async (ctx: ElasticEmailKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('elasticemail', 'api_key');
			return storedKey;
		},
	} satisfies InternalElasticEmailPlugin;
}

export {
	createElasticEmailOperation,
	ELASTICEMAIL_OPERATION_IDS,
	getElasticEmailInputSchema,
	getElasticEmailOutputSchema,
} from './endpoints';
export type {
	ElasticEmailEndpointInputs,
	ElasticEmailEndpointOutputs,
	ElasticEmailJsonValue,
	ElasticEmailOperationId,
} from './endpoints/types';
export {
	ElasticEmailEndpointInputSchemas,
	ElasticEmailEndpointOutputSchemas,
} from './endpoints/types';
