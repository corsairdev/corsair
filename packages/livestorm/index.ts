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
	livestormEndpointMeta as generatedEndpointMeta,
	livestormEndpointSchemas,
	livestormEndpointsNested,
} from './endpoints/catalog';
import type {
	LivestormEndpointInputs,
	LivestormEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LivestormSchema } from './schema';
import {
	livestormWebhookSchemas,
	livestormWebhooks,
	matchLivestormTenant,
	matchLivestormWebhook,
} from './webhooks';

export type LivestormPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a private API token in the Public API panel after support enables API access. */
	key?: string;
	/** Livestorm workspace's organization ID. */
	webhookOrganizationId?: string;
	/** Secret issued when Livestorm enables webhook signing. */
	webhookSecret?: string;
	hooks?: InternalLivestormPlugin['hooks'];
	webhookHooks?: InternalLivestormPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof livestormEndpointsNested>;
};

/** One API key per connected account, sent in the Authorization header. */
export const livestormAuthConfig = {
	api_key: {
		account: ['webhook_organization_id', 'webhook_signing_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type LivestormContext = CorsairPluginContext<
	typeof LivestormSchema,
	LivestormPluginOptions,
	undefined,
	typeof livestormAuthConfig
>;

export type LivestormKeyBuilderContext = KeyBuilderContext<
	LivestormPluginOptions,
	typeof livestormAuthConfig
>;

export type LivestormBoundEndpoints = BindEndpoints<
	typeof livestormEndpointsNested
>;

export type LivestormEndpoints = {
	[Id in keyof LivestormEndpointOutputs]: CorsairEndpoint<
		LivestormContext,
		LivestormEndpointInputs[Id],
		LivestormEndpointOutputs[Id]
	>;
};

export { livestormEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const livestormEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof livestormEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLivestormPlugin<T extends LivestormPluginOptions> =
	CorsairPlugin<
		'livestorm',
		typeof LivestormSchema,
		typeof livestormEndpointsNested,
		typeof livestormWebhooks,
		T,
		typeof defaultAuthType,
		typeof livestormAuthConfig
	>;

export type InternalLivestormPlugin =
	BaseLivestormPlugin<LivestormPluginOptions>;

export type ExternalLivestormPlugin<T extends LivestormPluginOptions> =
	BaseLivestormPlugin<T>;

export function livestorm<const T extends LivestormPluginOptions>(
	// Safe: every LivestormPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LivestormPluginOptions & T = {} as LivestormPluginOptions &
		T,
): ExternalLivestormPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'livestorm',
		schema: LivestormSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: livestormEndpointsNested,
		webhooks: livestormWebhooks,
		webhookSchemas: livestormWebhookSchemas,
		authConfig: livestormAuthConfig,
		endpointMeta: livestormEndpointMeta,
		endpointSchemas: livestormEndpointSchemas,
		pluginWebhookMatcher: matchLivestormWebhook,
		pluginTenantWebhookMatcher: matchLivestormTenant,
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
		keyBuilder: async (ctx: LivestormKeyBuilderContext, source) => {
			const fallback =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				const [organizationId, secret] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_webhook_organization_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_signing_secret?.()),
				]);
				return JSON.stringify({
					organizationId: organizationId ?? fallback?.webhookOrganizationId,
					secret: secret ?? fallback?.webhookSecret,
				});
			}
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ??
				fallback?.key;
			if (!key?.trim()) throw new AuthMissingError('livestorm', 'api_key');
			return key;
		},
	} satisfies InternalLivestormPlugin;
}

export {
	createLivestormOperation,
	getLivestormInputSchema,
	getLivestormOutputSchema,
	LIVESTORM_OPERATION_IDS,
} from './endpoints';
export type {
	LivestormEndpointInputs,
	LivestormEndpointOutputs,
	LivestormJsonValue,
	LivestormOperationId,
} from './endpoints/types';
export {
	LivestormEndpointInputSchemas,
	LivestormEndpointOutputSchemas,
} from './endpoints/types';
