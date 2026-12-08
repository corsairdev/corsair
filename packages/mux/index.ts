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
	muxEndpointMeta as generatedEndpointMeta,
	muxEndpointSchemas,
	muxEndpointsNested,
} from './endpoints/catalog';
import type { MuxEndpointInputs, MuxEndpointOutputs } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MuxSchema } from './schema';
import {
	matchesMuxWebhook,
	matchMuxTenantWebhook,
	muxWebhookSchemas,
	muxWebhooks,
} from './webhooks';

export type MuxPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Callback signing secret configured in Mux. */
	webhookSecret?: string;
	webhookHooks?: InternalMuxPlugin['webhookHooks'];
	/** A Mux Access Token ID and secret joined by a colon. The client encodes them as HTTP Basic credentials. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.mux.com.
	 */
	baseUrl?: string;
	hooks?: InternalMuxPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof muxEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const muxAuthConfig = {
	api_key: { account: ['environment_id'] },
} as const satisfies PluginAuthConfig;

export type MuxContext = CorsairPluginContext<
	typeof MuxSchema,
	MuxPluginOptions,
	undefined,
	typeof muxAuthConfig
>;

export type MuxKeyBuilderContext = KeyBuilderContext<
	MuxPluginOptions,
	typeof muxAuthConfig
>;

export type MuxBoundEndpoints = BindEndpoints<typeof muxEndpointsNested>;

export type MuxEndpoints = {
	[Id in keyof MuxEndpointOutputs]: CorsairEndpoint<
		MuxContext,
		MuxEndpointInputs[Id],
		MuxEndpointOutputs[Id]
	>;
};

export { muxEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const muxEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof muxEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMuxPlugin<T extends MuxPluginOptions> = CorsairPlugin<
	'mux',
	typeof MuxSchema,
	typeof muxEndpointsNested,
	typeof muxWebhooks,
	T,
	typeof defaultAuthType,
	typeof muxAuthConfig
>;

export type InternalMuxPlugin = BaseMuxPlugin<MuxPluginOptions>;

export type ExternalMuxPlugin<T extends MuxPluginOptions> = BaseMuxPlugin<T>;

export function mux<const T extends MuxPluginOptions>(
	// Safe: every MuxPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MuxPluginOptions & T = {} as MuxPluginOptions & T,
): ExternalMuxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mux',
		schema: MuxSchema,
		options: options,
		hooks: options.hooks,
		endpoints: muxEndpointsNested,
		webhooks: muxWebhooks,
		webhookSchemas: muxWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: muxAuthConfig,
		endpointMeta: muxEndpointMeta,
		endpointSchemas: muxEndpointSchemas,
		pluginWebhookMatcher: matchesMuxWebhook,
		pluginTenantWebhookMatcher: matchMuxTenantWebhook,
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
		keyBuilder: async (ctx: MuxKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					ctx.tenantId === 'default' && options.webhookSecret
						? options.webhookSecret
						: await tryGetStoredKey(() => ctx.keys.get_webhook_signature());
				if (!secret) throw new AuthMissingError('mux', 'webhook_signature');
				return secret;
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('mux', 'api_key');
			return storedKey;
		},
	} satisfies InternalMuxPlugin;
}

export {
	createMuxOperation,
	getMuxInputSchema,
	getMuxOutputSchema,
	MUX_OPERATION_IDS,
} from './endpoints';
export type {
	MuxEndpointInputs,
	MuxEndpointOutputs,
	MuxJsonValue,
	MuxOperationId,
} from './endpoints/types';
export {
	MuxEndpointInputSchemas,
	MuxEndpointOutputSchemas,
} from './endpoints/types';
