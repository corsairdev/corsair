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
	sumbleEndpointMeta as generatedEndpointMeta,
	sumbleEndpointSchemas,
	sumbleEndpointsNested,
} from './endpoints/catalog';
import type {
	SumbleEndpointInputs,
	SumbleEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SumbleSchema } from './schema';
import {
	matchSumbleTenantWebhook,
	matchSumbleWebhook,
	protectSumbleWebhookHooks,
	sumbleWebhookSchemas,
	sumbleWebhooksNested,
} from './webhooks';

export type SumblePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Sumble API key from Account → API Keys. */
	key?: string;
	hooks?: InternalSumblePlugin['hooks'];
	webhookHooks?: InternalSumblePlugin['webhookHooks'];
	/** Webhook configuration's signing secret for the default tenant. */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sumbleEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const sumbleAuthConfig = {
	api_key: { account: ['webhook_routing_id'] },
} as const satisfies PluginAuthConfig;

export type SumbleContext = CorsairPluginContext<
	typeof SumbleSchema,
	SumblePluginOptions,
	undefined,
	typeof sumbleAuthConfig
>;

export type SumbleKeyBuilderContext = KeyBuilderContext<
	SumblePluginOptions,
	typeof sumbleAuthConfig
>;

export type SumbleBoundEndpoints = BindEndpoints<typeof sumbleEndpointsNested>;

export type SumbleEndpoints = {
	[Id in keyof SumbleEndpointOutputs]: CorsairEndpoint<
		SumbleContext,
		SumbleEndpointInputs[Id],
		SumbleEndpointOutputs[Id]
	>;
};

export { sumbleEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sumbleEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sumbleEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSumblePlugin<T extends SumblePluginOptions> = CorsairPlugin<
	'sumble',
	typeof SumbleSchema,
	typeof sumbleEndpointsNested,
	typeof sumbleWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof sumbleAuthConfig
>;

export type InternalSumblePlugin = BaseSumblePlugin<SumblePluginOptions>;

export type ExternalSumblePlugin<T extends SumblePluginOptions> =
	BaseSumblePlugin<T>;

export function sumble<const T extends SumblePluginOptions>(
	// Safe: every SumblePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SumblePluginOptions & T = {} as SumblePluginOptions & T,
): ExternalSumblePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sumble',
		schema: SumbleSchema,
		options: options,
		hooks: options.hooks,
		endpoints: sumbleEndpointsNested,
		webhooks: sumbleWebhooksNested,
		webhookHooks: protectSumbleWebhookHooks(options.webhookHooks),
		webhookSchemas: sumbleWebhookSchemas,
		authConfig: sumbleAuthConfig,
		endpointMeta: sumbleEndpointMeta,
		endpointSchemas: sumbleEndpointSchemas,
		pluginWebhookMatcher: matchSumbleWebhook,
		pluginTenantWebhookMatcher: matchSumbleTenantWebhook,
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
		keyBuilder: async (ctx: SumbleKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				);
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (storedKey) return storedKey;
			if (local?.key) return local.key;
			throw new AuthMissingError('sumble', 'api_key');
		},
	} satisfies InternalSumblePlugin;
}

export {
	createSumbleOperation,
	getSumbleInputSchema,
	getSumbleOutputSchema,
	SUMBLE_OPERATION_IDS,
} from './endpoints';
export type {
	SumbleEndpointInputs,
	SumbleEndpointOutputs,
	SumbleJsonValue,
	SumbleOperationId,
} from './endpoints/types';
export {
	SumbleEndpointInputSchemas,
	SumbleEndpointOutputSchemas,
} from './endpoints/types';
