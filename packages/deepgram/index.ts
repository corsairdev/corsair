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
	deepgramEndpointSchemas,
	deepgramEndpointsNested,
	deepgramEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DeepgramEndpointInputs,
	DeepgramEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DeepgramSchema } from './schema';
import {
	deepgramCallback,
	deepgramCallbackSchema,
	matchDeepgramTenantWebhook,
	matchesDeepgramWebhook,
} from './webhooks';

const deepgramWebhooks = { events: { transcription: deepgramCallback } };

export type DeepgramPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The username and password from the Deepgram callback URL, joined with a colon. */
	webhookSecret?: string;
	webhookHooks?: InternalDeepgramPlugin['webhookHooks'];
	/** A Deepgram API key with permissions for the routes and project you use. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.deepgram.com.
	 */
	baseUrl?: string;
	hooks?: InternalDeepgramPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof deepgramEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const deepgramAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DeepgramContext = CorsairPluginContext<
	typeof DeepgramSchema,
	DeepgramPluginOptions,
	undefined,
	typeof deepgramAuthConfig
>;

export type DeepgramKeyBuilderContext = KeyBuilderContext<
	DeepgramPluginOptions,
	typeof deepgramAuthConfig
>;

export type DeepgramBoundEndpoints = BindEndpoints<
	typeof deepgramEndpointsNested
>;

export type DeepgramEndpoints = {
	[Id in keyof DeepgramEndpointOutputs]: CorsairEndpoint<
		DeepgramContext,
		DeepgramEndpointInputs[Id],
		DeepgramEndpointOutputs[Id]
	>;
};

export { deepgramEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const deepgramEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof deepgramEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDeepgramPlugin<T extends DeepgramPluginOptions> = CorsairPlugin<
	'deepgram',
	typeof DeepgramSchema,
	typeof deepgramEndpointsNested,
	typeof deepgramWebhooks,
	T,
	typeof defaultAuthType,
	typeof deepgramAuthConfig
>;

export type InternalDeepgramPlugin = BaseDeepgramPlugin<DeepgramPluginOptions>;

export type ExternalDeepgramPlugin<T extends DeepgramPluginOptions> =
	BaseDeepgramPlugin<T>;

export function deepgram<const T extends DeepgramPluginOptions>(
	// Safe: every DeepgramPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DeepgramPluginOptions & T = {} as DeepgramPluginOptions & T,
): ExternalDeepgramPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'deepgram',
		schema: DeepgramSchema,
		options: options,
		hooks: options.hooks,
		endpoints: deepgramEndpointsNested,
		webhooks: deepgramWebhooks,
		webhookSchemas: {
			'events.transcription': { payload: deepgramCallbackSchema },
		},
		webhookHooks: options.webhookHooks,
		authConfig: deepgramAuthConfig,
		endpointMeta: deepgramEndpointMeta,
		endpointSchemas: deepgramEndpointSchemas,
		pluginWebhookMatcher: matchesDeepgramWebhook,
		pluginTenantWebhookMatcher: matchDeepgramTenantWebhook,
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
		keyBuilder: async (ctx: DeepgramKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const configured = isDefaultTenant ? options.webhookSecret : undefined;
				const secret = configured?.trim()
					? configured
					: await tryGetStoredKey(() => ctx.keys.get_webhook_signature());
				if (!secret)
					throw new AuthMissingError('deepgram', 'webhook_signature');
				return secret;
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('deepgram', 'api_key');
			return storedKey;
		},
	} satisfies InternalDeepgramPlugin;
}

export {
	createDeepgramOperation,
	DEEPGRAM_OPERATION_IDS,
	getDeepgramInputSchema,
	getDeepgramOutputSchema,
} from './endpoints';
export type {
	DeepgramEndpointInputs,
	DeepgramEndpointOutputs,
	DeepgramJsonValue,
	DeepgramOperationId,
} from './endpoints/types';
export {
	DeepgramEndpointInputSchemas,
	DeepgramEndpointOutputSchemas,
} from './endpoints/types';
