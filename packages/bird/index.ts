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
import type { BirdAuthOptions } from './auth';
import { birdAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	birdEndpointSchemas,
	birdEndpointsNested,
	birdEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BirdEndpointInputs,
	BirdEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BirdSchema } from './schema';
import {
	birdWebhookSchemas,
	birdWebhooksNested,
	matchBirdTenant,
	matchBirdWebhook,
} from './webhooks';

export type BirdPluginOptions = BirdAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A current Bird workspace API key whose prefix selects us1 or eu1. */
	key?: string;
	hooks?: InternalBirdPlugin['hooks'];
	webhookHooks?: InternalBirdPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof birdEndpointsNested>;
};

export const birdAuthConfig = {
	api_key: {
		account: birdAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type BirdContext = CorsairPluginContext<
	typeof BirdSchema,
	BirdPluginOptions,
	undefined,
	typeof birdAuthConfig
>;

export type BirdKeyBuilderContext = KeyBuilderContext<
	BirdPluginOptions,
	typeof birdAuthConfig
>;

export type BirdBoundEndpoints = BindEndpoints<typeof birdEndpointsNested>;

export type BirdEndpoints = {
	[Id in keyof BirdEndpointOutputs]: CorsairEndpoint<
		BirdContext,
		BirdEndpointInputs[Id],
		BirdEndpointOutputs[Id]
	>;
};

export { birdEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const birdEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof birdEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBirdPlugin<T extends BirdPluginOptions> = CorsairPlugin<
	'bird',
	typeof BirdSchema,
	typeof birdEndpointsNested,
	typeof birdWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof birdAuthConfig
>;

export type InternalBirdPlugin = BaseBirdPlugin<BirdPluginOptions>;

export type ExternalBirdPlugin<T extends BirdPluginOptions> = BaseBirdPlugin<T>;

export function bird<const T extends BirdPluginOptions>(
	// Safe: every BirdPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BirdPluginOptions & T = {} as BirdPluginOptions & T,
): ExternalBirdPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'bird',
		schema: BirdSchema,
		options: options,
		hooks: options.hooks,
		endpoints: birdEndpointsNested,
		webhooks: birdWebhooksNested,
		webhookSchemas: birdWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: birdAuthConfig,
		endpointMeta: birdEndpointMeta,
		endpointSchemas: birdEndpointSchemas,
		pluginWebhookMatcher: matchBirdWebhook,
		pluginTenantWebhookMatcher: matchBirdTenant,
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
						([name]) => !(name in callerHandlers),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: BirdKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('bird', 'api_key');
			return storedKey;
		},
	} satisfies InternalBirdPlugin;
}

export {
	BIRD_OPERATION_IDS,
	createBirdOperation,
	getBirdInputSchema,
	getBirdOutputSchema,
} from './endpoints';
export type {
	BirdEndpointInputs,
	BirdEndpointOutputs,
	BirdJsonValue,
	BirdOperationId,
} from './endpoints/types';
export {
	BirdEndpointInputSchemas,
	BirdEndpointOutputSchemas,
} from './endpoints/types';
