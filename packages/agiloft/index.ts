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
import { createTokenResolver } from './auth';
import { hostSchema, knowledgebaseSchema, storedKey } from './client';
import {
	agiloftEndpointSchemas,
	agiloftEndpointsNested,
	agiloftEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AgiloftEndpointInputs,
	AgiloftEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AgiloftSchema } from './schema';
import {
	agiloftWebhookSchemas,
	agiloftWebhooks,
	matchAgiloftWebhook,
} from './webhooks';
export type AgiloftPluginOptions = {
	authType?: PickAuth<'api_key'>;
	clientId?: string;
	clientSecret?: string;
	host?: string;
	knowledgebase?: string;
	/** Webhook bearer secret for the default tenant. */
	webhookSecret?: string;
	webhookHooks?: InternalAgiloftPlugin['webhookHooks'];
	hooks?: InternalAgiloftPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof agiloftEndpointsNested>;
};

export const agiloftAuthConfig = {
	api_key: {
		account: ['client_id', 'client_secret', 'host', 'knowledgebase'] as const,
	},
} as const satisfies PluginAuthConfig;

export type AgiloftContext = CorsairPluginContext<
	typeof AgiloftSchema,
	AgiloftPluginOptions,
	undefined,
	typeof agiloftAuthConfig
>;

export type AgiloftKeyBuilderContext = KeyBuilderContext<
	AgiloftPluginOptions,
	typeof agiloftAuthConfig
>;

export type AgiloftBoundEndpoints = BindEndpoints<
	typeof agiloftEndpointsNested
>;

export type AgiloftEndpoints = {
	[Id in keyof AgiloftEndpointOutputs]: CorsairEndpoint<
		AgiloftContext,
		AgiloftEndpointInputs[Id],
		AgiloftEndpointOutputs[Id]
	>;
};

export { agiloftEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const agiloftEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof agiloftEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAgiloftPlugin<T extends AgiloftPluginOptions> = CorsairPlugin<
	'agiloft',
	typeof AgiloftSchema,
	typeof agiloftEndpointsNested,
	typeof agiloftWebhooks,
	T,
	typeof defaultAuthType,
	typeof agiloftAuthConfig
>;

export type InternalAgiloftPlugin = BaseAgiloftPlugin<AgiloftPluginOptions>;

export type ExternalAgiloftPlugin<T extends AgiloftPluginOptions> =
	BaseAgiloftPlugin<T>;

export function agiloft<const T extends AgiloftPluginOptions>(
	// Safe: every AgiloftPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AgiloftPluginOptions & T = {} as AgiloftPluginOptions & T,
): ExternalAgiloftPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createTokenResolver();
	return {
		id: 'agiloft',
		schema: AgiloftSchema,
		options: options,
		hooks: options.hooks,
		endpoints: agiloftEndpointsNested,
		webhooks: agiloftWebhooks,
		webhookSchemas: agiloftWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: agiloftAuthConfig,
		endpointMeta: agiloftEndpointMeta,
		endpointSchemas: agiloftEndpointSchemas,
		pluginWebhookMatcher: matchAgiloftWebhook,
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
		keyBuilder: async (ctx: AgiloftKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				);
			}
			const [savedClientId, savedSecret, savedHost, savedKnowledgebase] =
				await Promise.all([
					storedKey(() => ctx.keys?.get_client_id()),
					storedKey(() => ctx.keys?.get_client_secret()),
					storedKey(() => ctx.keys?.get_host()),
					storedKey(() => ctx.keys?.get_knowledgebase()),
				]);
			const clientId = savedClientId ?? local?.clientId;
			const clientSecret = savedSecret ?? local?.clientSecret;
			if (!clientId?.trim() || !clientSecret?.trim()) {
				throw new AuthMissingError('agiloft', 'api_key');
			}
			const host = hostSchema.safeParse(savedHost ?? local?.host);
			if (!host.success)
				throw new Error('Set the Agiloft-hosted DNS name on this connection');
			const knowledgebase = knowledgebaseSchema.safeParse(
				savedKnowledgebase ?? local?.knowledgebase,
			);
			if (!knowledgebase.success)
				throw new Error('Set an Agiloft knowledgebase on this connection');
			const tenant = ctx.tenantId ?? 'default';
			const credential = {
				clientId,
				clientSecret,
				host: host.data,
				knowledgebase: knowledgebase.data,
			};
			const token = await resolveToken(tenant, credential);
			const bind = (accessToken: string) =>
				JSON.stringify([host.data, knowledgebase.data, accessToken]);
			const mutable = ctx as AgiloftKeyBuilderContext & {
				_refreshAuth?: () => Promise<string>;
			};
			mutable._refreshAuth = async () =>
				bind(await resolveToken(tenant, credential, token));
			return bind(token);
		},
	} satisfies InternalAgiloftPlugin;
}

export {
	AGILOFT_OPERATION_IDS,
	createAgiloftOperation,
	getAgiloftInputSchema,
	getAgiloftOutputSchema,
} from './endpoints';
export type {
	AgiloftEndpointInputs,
	AgiloftEndpointOutputs,
	AgiloftJsonValue,
	AgiloftOperationId,
} from './endpoints/types';
export {
	AgiloftEndpointInputSchemas,
	AgiloftEndpointOutputSchemas,
} from './endpoints/types';
export { agiloftWebhookChallenge } from './webhooks';
