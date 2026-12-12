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
	channel3EndpointSchemas,
	channel3EndpointsNested,
	channel3EndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	Channel3EndpointInputs,
	Channel3EndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { Channel3Schema } from './schema';
import {
	channel3WebhookMatcher,
	channel3WebhookSchemas,
	channel3Webhooks,
} from './webhooks';
import { guardChannel3Hooks } from './webhooks/guard-hooks';

export type Channel3PluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key belonging to your Channel3 dashboard account. */
	key?: string;
	/** Signing secret for the default tenant’s Channel3 webhook endpoint. */
	webhookSecret?: string;
	webhookHooks?: InternalChannel3Plugin['webhookHooks'];
	hooks?: InternalChannel3Plugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof channel3EndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const channel3AuthConfig = {
	api_key: { account: ['webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type Channel3Context = CorsairPluginContext<
	typeof Channel3Schema,
	Channel3PluginOptions,
	undefined,
	typeof channel3AuthConfig
>;

export type Channel3KeyBuilderContext = KeyBuilderContext<
	Channel3PluginOptions,
	typeof channel3AuthConfig
>;

export type Channel3BoundEndpoints = BindEndpoints<
	typeof channel3EndpointsNested
>;

export type Channel3Endpoints = {
	[Id in keyof Channel3EndpointOutputs]: CorsairEndpoint<
		Channel3Context,
		Channel3EndpointInputs[Id],
		Channel3EndpointOutputs[Id]
	>;
};

export { channel3EndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const channel3EndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof channel3EndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseChannel3Plugin<T extends Channel3PluginOptions> = CorsairPlugin<
	'channel3',
	typeof Channel3Schema,
	typeof channel3EndpointsNested,
	typeof channel3Webhooks,
	T,
	typeof defaultAuthType,
	typeof channel3AuthConfig
>;

export type InternalChannel3Plugin = BaseChannel3Plugin<Channel3PluginOptions>;

export type ExternalChannel3Plugin<T extends Channel3PluginOptions> =
	BaseChannel3Plugin<T>;

export function channel3<const T extends Channel3PluginOptions>(
	// Safe: every Channel3PluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: Channel3PluginOptions & T = {} as Channel3PluginOptions & T,
): ExternalChannel3Plugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'channel3',
		schema: Channel3Schema,
		options: options,
		hooks: options.hooks,
		endpoints: channel3EndpointsNested,
		webhooks: channel3Webhooks,
		webhookSchemas: channel3WebhookSchemas,
		webhookHooks: guardChannel3Hooks(options.webhookHooks),
		authConfig: channel3AuthConfig,
		endpointMeta: channel3EndpointMeta,
		endpointSchemas: channel3EndpointSchemas,
		pluginWebhookMatcher: channel3WebhookMatcher,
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
		keyBuilder: async (ctx: Channel3KeyBuilderContext, source) => {
			const isDefault = ctx.tenantId === 'default';
			if (source === 'webhook') {
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_secret?.())) ||
					(isDefault ? options.webhookSecret : undefined) ||
					''
				);
			}
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ||
				(isDefault ? options.key : undefined);
			if (!key) throw new AuthMissingError('channel3', 'api_key');
			return key;
		},
	} satisfies InternalChannel3Plugin;
}

export {
	CHANNEL3_OPERATION_IDS,
	createChannel3Operation,
	getChannel3InputSchema,
	getChannel3OutputSchema,
} from './endpoints';
export type {
	Channel3EndpointInputs,
	Channel3EndpointOutputs,
	Channel3JsonValue,
	Channel3OperationId,
} from './endpoints/types';
export {
	Channel3EndpointInputSchemas,
	Channel3EndpointOutputSchemas,
} from './endpoints/types';
