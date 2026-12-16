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
import { storedKey } from './client';
import {
	hackerrankworkEndpointMeta as generatedEndpointMeta,
	hackerrankworkEndpointSchemas,
	hackerrankworkEndpointsNested,
} from './endpoints/catalog';
import type {
	HackerRankWorkEndpointInputs,
	HackerRankWorkEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HackerRankWorkSchema } from './schema';
import {
	hackerrankworkWebhookSchemas,
	hackerrankworkWebhooks,
	matchHackerRankWorkWebhook,
} from './webhooks';
export type HackerRankWorkPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Personal access token for the default tenant. */
	key?: string;
	/** Assessment callback bearer token for the default tenant. */
	webhookSecret?: string;
	webhookHooks?: InternalHackerRankWorkPlugin['webhookHooks'];
	hooks?: InternalHackerRankWorkPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hackerrankworkEndpointsNested>;
};

export const hackerrankworkAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HackerRankWorkContext = CorsairPluginContext<
	typeof HackerRankWorkSchema,
	HackerRankWorkPluginOptions,
	undefined,
	typeof hackerrankworkAuthConfig
>;

export type HackerRankWorkKeyBuilderContext = KeyBuilderContext<
	HackerRankWorkPluginOptions,
	typeof hackerrankworkAuthConfig
>;

export type HackerRankWorkBoundEndpoints = BindEndpoints<
	typeof hackerrankworkEndpointsNested
>;

export type HackerRankWorkEndpoints = {
	[Id in keyof HackerRankWorkEndpointOutputs]: CorsairEndpoint<
		HackerRankWorkContext,
		HackerRankWorkEndpointInputs[Id],
		HackerRankWorkEndpointOutputs[Id]
	>;
};

export { hackerrankworkEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const hackerrankworkEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof hackerrankworkEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHackerRankWorkPlugin<T extends HackerRankWorkPluginOptions> =
	CorsairPlugin<
		'hackerrankwork',
		typeof HackerRankWorkSchema,
		typeof hackerrankworkEndpointsNested,
		typeof hackerrankworkWebhooks,
		T,
		typeof defaultAuthType,
		typeof hackerrankworkAuthConfig
	>;

export type InternalHackerRankWorkPlugin =
	BaseHackerRankWorkPlugin<HackerRankWorkPluginOptions>;

export type ExternalHackerRankWorkPlugin<
	T extends HackerRankWorkPluginOptions,
> = BaseHackerRankWorkPlugin<T>;

export function hackerrankwork<const T extends HackerRankWorkPluginOptions>(
	// Safe: every HackerRankWorkPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HackerRankWorkPluginOptions &
		T = {} as HackerRankWorkPluginOptions & T,
): ExternalHackerRankWorkPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'hackerrankwork',
		schema: HackerRankWorkSchema,
		options: options,
		hooks: options.hooks,
		endpoints: hackerrankworkEndpointsNested,
		webhooks: hackerrankworkWebhooks,
		webhookSchemas: hackerrankworkWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: hackerrankworkAuthConfig,
		endpointMeta: hackerrankworkEndpointMeta,
		endpointSchemas: hackerrankworkEndpointSchemas,
		pluginWebhookMatcher: matchHackerRankWorkWebhook,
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
		keyBuilder: async (ctx: HackerRankWorkKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				);
			}
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim())
				throw new AuthMissingError('hackerrankwork', 'api_key');
			return token.trim();
		},
	} satisfies InternalHackerRankWorkPlugin;
}

export {
	createHackerRankWorkOperation,
	getHackerRankWorkInputSchema,
	getHackerRankWorkOutputSchema,
	HACKERRANKWORK_OPERATION_IDS,
} from './endpoints';
export type {
	HackerRankWorkEndpointInputs,
	HackerRankWorkEndpointOutputs,
	HackerRankWorkJsonValue,
	HackerRankWorkOperationId,
} from './endpoints/types';
export {
	HackerRankWorkEndpointInputSchemas,
	HackerRankWorkEndpointOutputSchemas,
} from './endpoints/types';
