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
import type { GleanBoundKeySnapshot } from './client';
import { gleanBoundKeyMatches, tryGetStoredKey } from './client';
import {
	gleanEndpointMeta as generatedEndpointMeta,
	gleanEndpointSchemas,
	gleanEndpointsNested,
} from './endpoints/catalog';
import type {
	GleanEndpointInputs,
	GleanEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GleanSchema } from './schema';
import {
	gleanWebhookSchemas,
	gleanWebhooks,
	guardGleanHooks,
	matchGleanTenant,
	matchGleanWebhook,
} from './webhooks';

export type GleanPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Glean-issued API token or OAuth access token. */
	key?: string;
	/**
	 * Glean backend origin for the default tenant.
	 */
	serverUrl?: string;
	hooks?: InternalGleanPlugin['hooks'];
	webhookHooks?: InternalGleanPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gleanEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const gleanAuthConfig = {
	api_key: {
		account: ['server_url', 'auth_issuer', 'act_as', 'trigger_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type GleanContext = CorsairPluginContext<
	typeof GleanSchema,
	GleanPluginOptions,
	undefined,
	typeof gleanAuthConfig
> &
	GleanBoundKeySnapshot;

export type GleanKeyBuilderContext = KeyBuilderContext<
	GleanPluginOptions,
	typeof gleanAuthConfig
>;

export type GleanBoundEndpoints = BindEndpoints<typeof gleanEndpointsNested>;

export type GleanEndpoints = {
	[Id in keyof GleanEndpointOutputs]: CorsairEndpoint<
		GleanContext,
		GleanEndpointInputs[Id],
		GleanEndpointOutputs[Id]
	>;
};

export { gleanEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const gleanEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof gleanEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseGleanPlugin<T extends GleanPluginOptions> = CorsairPlugin<
	'glean',
	typeof GleanSchema,
	typeof gleanEndpointsNested,
	typeof gleanWebhooks,
	T,
	typeof defaultAuthType,
	typeof gleanAuthConfig
>;

export type InternalGleanPlugin = BaseGleanPlugin<GleanPluginOptions>;

export type ExternalGleanPlugin<T extends GleanPluginOptions> =
	BaseGleanPlugin<T>;

export function glean<const T extends GleanPluginOptions>(
	// Safe: every GleanPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GleanPluginOptions & T = {} as GleanPluginOptions & T,
): ExternalGleanPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'glean',
		schema: GleanSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks && guardGleanHooks(options.webhookHooks),
		endpoints: gleanEndpointsNested,
		webhooks: gleanWebhooks,
		webhookSchemas: gleanWebhookSchemas,
		pluginTenantWebhookMatcher: matchGleanTenant,
		authConfig: gleanAuthConfig,
		endpointMeta: gleanEndpointMeta,
		endpointSchemas: gleanEndpointSchemas,
		pluginWebhookMatcher: matchGleanWebhook,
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
		keyBuilder: async (ctx: GleanKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const triggerId = await tryGetStoredKey(() =>
					ctx.keys.get_trigger_id(),
				);
				const secret = await tryGetStoredKey(() =>
					ctx.keys.get_webhook_signature(),
				);
				return triggerId && secret ? JSON.stringify({ triggerId, secret }) : '';
			}
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const selectedKey =
				storedKey ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!selectedKey) throw new AuthMissingError('glean', 'api_key');
			Object.assign(ctx, {
				[gleanBoundKeyMatches]: (current: string | undefined) =>
					current === selectedKey,
			});
			return selectedKey;
		},
	} satisfies InternalGleanPlugin;
}

export {
	createGleanOperation,
	GLEAN_OPERATION_IDS,
	getGleanInputSchema,
	getGleanOutputSchema,
} from './endpoints';
export type {
	GleanEndpointInputs,
	GleanEndpointOutputs,
	GleanJsonValue,
	GleanOperationId,
} from './endpoints/types';
export {
	GleanEndpointInputSchemas,
	GleanEndpointOutputSchemas,
} from './endpoints/types';
