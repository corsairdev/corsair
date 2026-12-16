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
	liveChatEndpointMeta as generatedEndpointMeta,
	liveChatEndpointSchemas,
	liveChatEndpointsNested,
} from './endpoints/catalog';
import type {
	LiveChatEndpointInputs,
	LiveChatEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LiveChatSchema } from './schema';

export type LiveChatPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * The default tenant's personal access token (Text > Settings > API access >
	 * Personal access tokens), sent with `accountId` as HTTP Basic; or an OAuth
	 * access token (`<region>:<token>`) when `accountId` is left out.
	 */
	key?: string;
	/** The default tenant's Text account ID, the username for its personal access token. */
	accountId?: string;
	hooks?: InternalLiveChatPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof liveChatEndpointsNested>;
};

/**
 * One personal access token per account (`api_key`) and the Text account ID
 * it belongs to (`account_id`), sent as HTTP Basic. An account with no
 * `account_id` sends its `api_key` as an OAuth Bearer token.
 */
export const liveChatAuthConfig = {
	api_key: {
		account: ['account_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type LiveChatContext = CorsairPluginContext<
	typeof LiveChatSchema,
	LiveChatPluginOptions,
	undefined,
	typeof liveChatAuthConfig
>;

export type LiveChatKeyBuilderContext = KeyBuilderContext<
	LiveChatPluginOptions,
	typeof liveChatAuthConfig
>;

export type LiveChatBoundEndpoints = BindEndpoints<
	typeof liveChatEndpointsNested
>;

export type LiveChatEndpoints = {
	[Id in keyof LiveChatEndpointOutputs]: CorsairEndpoint<
		LiveChatContext,
		LiveChatEndpointInputs[Id],
		LiveChatEndpointOutputs[Id]
	>;
};

export { liveChatEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const liveChatEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof liveChatEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLiveChatPlugin<T extends LiveChatPluginOptions> = CorsairPlugin<
	'livechat',
	typeof LiveChatSchema,
	typeof liveChatEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof liveChatAuthConfig
>;

export type InternalLiveChatPlugin = BaseLiveChatPlugin<LiveChatPluginOptions>;

export type ExternalLiveChatPlugin<T extends LiveChatPluginOptions> =
	BaseLiveChatPlugin<T>;

export function livechat<const T extends LiveChatPluginOptions>(
	// Safe: every LiveChatPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LiveChatPluginOptions & T = {} as LiveChatPluginOptions & T,
): ExternalLiveChatPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'livechat',
		schema: LiveChatSchema,
		options: options,
		hooks: options.hooks,
		endpoints: liveChatEndpointsNested,
		webhooks: {},
		authConfig: liveChatAuthConfig,
		endpointMeta: liveChatEndpointMeta,
		endpointSchemas: liveChatEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: LiveChatKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The `key` and `accountId` options serve the default tenant only (X54).
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.accountId
					? `pat:${options.accountId}:${options.key}`
					: options.key;
			}
			const token = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!token) throw new AuthMissingError('livechat', 'api_key');
			const accountId = await tryGetStoredKey(() => ctx.keys?.get_account_id());
			// The target sends `pat:` keys as Basic, anything else as Bearer.
			return accountId ? `pat:${accountId}:${token}` : token;
		},
	} satisfies InternalLiveChatPlugin;
}

export {
	createLiveChatOperation,
	getLiveChatInputSchema,
	getLiveChatOutputSchema,
	getLiveChatResultSchema,
	LIVE_CHAT_OPERATION_IDS,
} from './endpoints';
export type {
	LiveChatEndpointInputs,
	LiveChatEndpointOutputs,
	LiveChatJsonValue,
	LiveChatOperationId,
} from './endpoints/types';
export {
	LiveChatEndpointInputSchemas,
	LiveChatEndpointOutputSchemas,
} from './endpoints/types';
export { LIVE_CHAT_API_BASE } from './target';
