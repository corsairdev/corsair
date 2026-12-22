import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	heyPocketEndpointMeta,
	heyPocketEndpointSchemas,
	heyPocketEndpointsNested,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HeyPocketSchema } from './schema';
import {
	heyPocketWebhookSchemas,
	heyPocketWebhooksNested,
	matchHeyPocketWebhook,
} from './webhooks';

export type HeyPocketPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * A Pocket API key (`pk_...`, Settings > Developers > API Keys). A personal
	 * key reaches your own recordings, tags, folders and search; the
	 * organization and users operations need an organization key.
	 */
	key?: string;
	/**
	 * The signing secret of the Pocket webhook (shown once when the webhook is
	 * created or rotated). Left out, the plugin reads the account's stored
	 * webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalHeyPocketPlugin['hooks'];
	webhookHooks?: InternalHeyPocketPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof heyPocketEndpointsNested>;
};

/** One API key per connected account, sent as `Authorization: Bearer pk_...`. */
export const heyPocketAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HeyPocketContext = CorsairPluginContext<
	typeof HeyPocketSchema,
	HeyPocketPluginOptions,
	undefined,
	typeof heyPocketAuthConfig
>;

export type HeyPocketKeyBuilderContext = KeyBuilderContext<
	HeyPocketPluginOptions,
	typeof heyPocketAuthConfig
>;

export type HeyPocketBoundEndpoints = BindEndpoints<
	typeof heyPocketEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

export type BaseHeyPocketPlugin<T extends HeyPocketPluginOptions> =
	CorsairPlugin<
		'heypocket',
		typeof HeyPocketSchema,
		typeof heyPocketEndpointsNested,
		typeof heyPocketWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof heyPocketAuthConfig
	>;

export type InternalHeyPocketPlugin =
	BaseHeyPocketPlugin<HeyPocketPluginOptions>;

export type ExternalHeyPocketPlugin<T extends HeyPocketPluginOptions> =
	BaseHeyPocketPlugin<T>;

const endpointMeta = heyPocketEndpointMeta satisfies RequiredPluginEndpointMeta<
	typeof heyPocketEndpointsNested
>;
const endpointSchemas =
	heyPocketEndpointSchemas satisfies RequiredPluginEndpointSchemas<
		typeof heyPocketEndpointsNested
	>;

export function heypocket<const T extends HeyPocketPluginOptions>(
	// Safe: every HeyPocketPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HeyPocketPluginOptions & T = {} as HeyPocketPluginOptions &
		T,
): ExternalHeyPocketPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'heypocket',
		schema: HeyPocketSchema,
		options,
		hooks: options.hooks,
		endpoints: heyPocketEndpointsNested,
		webhooks: heyPocketWebhooksNested,
		webhookSchemas: heyPocketWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: heyPocketAuthConfig,
		endpointMeta,
		endpointSchemas,
		pluginWebhookMatcher: matchHeyPocketWebhook,
		errorHandlers: (() => {
			// DEFAULT matches everything, so it always goes last; otherwise it
			// would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: HeyPocketKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('heypocket', 'webhook_signature');
				}
				return secret;
			}
			if (options.key) return options.key;
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('heypocket', 'api_key');
			return storedKey;
		},
	} satisfies InternalHeyPocketPlugin;
}

export type {
	HeyPocketEndpointInputs,
	HeyPocketEndpointOutputs,
	HeyPocketOperationId,
} from './endpoints';
export {
	buildPocketRequest,
	HeyPocketEndpointInputSchemas,
	HeyPocketEndpointOutputSchemas,
	heyPocketEndpointMeta,
	heyPocketEndpointSchemas,
	heyPocketEndpointsNested,
	POCKET_ROUTES,
} from './endpoints';
export type {
	HeyPocketWebhookEvent,
	HeyPocketWebhookEventType,
} from './webhooks';
export {
	heyPocketWebhookSchemas,
	heyPocketWebhooksNested,
	matchHeyPocketWebhook,
	verifyHeyPocketSignature,
} from './webhooks';
