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
import type { IncidentIOAuthOptions } from './auth';
import {
	checkIncidentIOStoredPairing,
	incidentioAccountFields,
	resolveIncidentIOTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	incidentioEndpointMeta as generatedEndpointMeta,
	incidentioEndpointSchemas,
	incidentioEndpointsNested,
} from './endpoints/catalog';
import type {
	IncidentIOEndpointInputs,
	IncidentIOEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { IncidentIOSchema } from './schema';
import {
	incidentioWebhookSchemas,
	incidentioWebhooks,
	matchIncidentIOWebhook,
} from './webhooks';

export type IncidentIOPluginOptions = IncidentIOAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** incident.io API key with permissions for the requested operation. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalIncidentIOPlugin['hooks'];
	webhookHooks?: InternalIncidentIOPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof incidentioEndpointsNested>;
};

/**
 * One API key per connected account. The API uses api.incident.io so the account stores it
 * beside the key (auth.ts reads it).
 */
export const incidentioAuthConfig = {
	api_key: {
		account: incidentioAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type IncidentIOContext = CorsairPluginContext<
	typeof IncidentIOSchema,
	IncidentIOPluginOptions,
	undefined,
	typeof incidentioAuthConfig
>;

export type IncidentIOKeyBuilderContext = KeyBuilderContext<
	IncidentIOPluginOptions,
	typeof incidentioAuthConfig
>;

export type IncidentIOBoundEndpoints = BindEndpoints<
	typeof incidentioEndpointsNested
>;

export type IncidentIOEndpoints = {
	[Id in keyof IncidentIOEndpointOutputs]: CorsairEndpoint<
		IncidentIOContext,
		IncidentIOEndpointInputs[Id],
		IncidentIOEndpointOutputs[Id]
	>;
};

export { incidentioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const incidentioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof incidentioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseIncidentIOPlugin<T extends IncidentIOPluginOptions> =
	CorsairPlugin<
		'incidentio',
		typeof IncidentIOSchema,
		typeof incidentioEndpointsNested,
		typeof incidentioWebhooks,
		T,
		typeof defaultAuthType,
		typeof incidentioAuthConfig
	>;

export type InternalIncidentIOPlugin =
	BaseIncidentIOPlugin<IncidentIOPluginOptions>;

export type ExternalIncidentIOPlugin<T extends IncidentIOPluginOptions> =
	BaseIncidentIOPlugin<T>;

export function incidentio<const T extends IncidentIOPluginOptions>(
	// Safe: every IncidentIOPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: IncidentIOPluginOptions & T = {} as IncidentIOPluginOptions &
		T,
): ExternalIncidentIOPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'incidentio',
		schema: IncidentIOSchema,
		options: options,
		hooks: options.hooks,
		endpoints: incidentioEndpointsNested,
		webhooks: incidentioWebhooks,
		webhookSchemas: incidentioWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: incidentioAuthConfig,
		endpointMeta: incidentioEndpointMeta,
		endpointSchemas: incidentioEndpointSchemas,
		pluginWebhookMatcher: matchIncidentIOWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: IncidentIOKeyBuilderContext, source) => {
			const tenantOptions: IncidentIOPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('incidentio', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveIncidentIOTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('incidentio', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkIncidentIOStoredPairing(tenantOptions, ctx.keys);
			await resolveIncidentIOTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalIncidentIOPlugin;
}

export {
	createIncidentIOOperation,
	getIncidentIOInputSchema,
	getIncidentIOOutputSchema,
	INCIDENTIO_OPERATION_IDS,
} from './endpoints';
export type {
	IncidentIOEndpointInputs,
	IncidentIOEndpointOutputs,
	IncidentIOJsonValue,
	IncidentIOOperationId,
} from './endpoints/types';
export {
	IncidentIOEndpointInputSchemas,
	IncidentIOEndpointOutputSchemas,
} from './endpoints/types';
