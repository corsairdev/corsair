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
import { tryGetStoredKey } from './client';
import {
	botpenguinEndpointSchemas,
	botpenguinEndpointsNested,
	botpenguinEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BotpenguinEndpointInputs,
	BotpenguinEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BotpenguinSchema } from './schema';

export type BotpenguinPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Inbox account bearer token. */
	key?: string;
	/** Support-issued token for the chat listing route. */
	botToken?: string;
	/** Support-issued token for the lead profile route. */
	leadToken?: string;
	/** API key from the WhatsApp bot settings. */
	whatsappKey?: string;
	hooks?: InternalBotpenguinPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof botpenguinEndpointsNested>;
};

/** Credentials are isolated per connected account. */
export const botpenguinAuthConfig = {
	api_key: {
		account: ['bot_token', 'lead_token', 'whatsapp_api_key'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BotpenguinContext = CorsairPluginContext<
	typeof BotpenguinSchema,
	BotpenguinPluginOptions,
	undefined,
	typeof botpenguinAuthConfig
>;

export type BotpenguinKeyBuilderContext = KeyBuilderContext<
	BotpenguinPluginOptions,
	typeof botpenguinAuthConfig
>;

export type BotpenguinBoundEndpoints = BindEndpoints<
	typeof botpenguinEndpointsNested
>;

export type BotpenguinEndpoints = {
	[Id in keyof BotpenguinEndpointOutputs]: CorsairEndpoint<
		BotpenguinContext,
		BotpenguinEndpointInputs[Id],
		BotpenguinEndpointOutputs[Id]
	>;
};

export { botpenguinEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const botpenguinEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof botpenguinEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBotpenguinPlugin<T extends BotpenguinPluginOptions> =
	CorsairPlugin<
		'botpenguin',
		typeof BotpenguinSchema,
		typeof botpenguinEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof botpenguinAuthConfig
	>;

export type InternalBotpenguinPlugin =
	BaseBotpenguinPlugin<BotpenguinPluginOptions>;

export type ExternalBotpenguinPlugin<T extends BotpenguinPluginOptions> =
	BaseBotpenguinPlugin<T>;

export function botpenguin<const T extends BotpenguinPluginOptions>(
	// Safe: every BotpenguinPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BotpenguinPluginOptions & T = {} as BotpenguinPluginOptions &
		T,
): ExternalBotpenguinPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'botpenguin',
		schema: BotpenguinSchema,
		options: options,
		hooks: options.hooks,
		endpoints: botpenguinEndpointsNested,
		webhooks: {},
		authConfig: botpenguinAuthConfig,
		endpointMeta: botpenguinEndpointMeta,
		endpointSchemas: botpenguinEndpointSchemas,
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
		keyBuilder: async (ctx: BotpenguinKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const [key, botToken, leadToken, whatsappKey] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_bot_token?.()),
				tryGetStoredKey(() => ctx.keys?.get_lead_token?.()),
				tryGetStoredKey(() => ctx.keys?.get_whatsapp_api_key?.()),
			]);
			// Core builds ctx.keys whenever a database is configured, so the
			// options must still apply when the default tenant has nothing
			// stored. A partly stored account never borrows option keys.
			const hasStored = [key, botToken, leadToken, whatsappKey].some(Boolean);
			const fallback =
				(ctx.tenantId ?? 'default') === 'default' && !hasStored
					? options
					: undefined;
			return JSON.stringify({
				key: key ?? fallback?.key,
				botToken: botToken ?? fallback?.botToken,
				leadToken: leadToken ?? fallback?.leadToken,
				whatsappKey: whatsappKey ?? fallback?.whatsappKey,
			});
		},
	} satisfies InternalBotpenguinPlugin;
}

export {
	BOTPENGUIN_OPERATION_IDS,
	createBotpenguinOperation,
	getBotpenguinInputSchema,
	getBotpenguinOutputSchema,
} from './endpoints';
export type {
	BotpenguinEndpointInputs,
	BotpenguinEndpointOutputs,
	BotpenguinJsonValue,
	BotpenguinOperationId,
} from './endpoints/types';
export {
	BotpenguinEndpointInputSchemas,
	BotpenguinEndpointOutputSchemas,
} from './endpoints/types';
