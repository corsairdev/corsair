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
	readwiseEndpointMeta as generatedEndpointMeta,
	readwiseEndpointSchemas,
	readwiseEndpointsNested,
} from './endpoints/catalog';
import type {
	ReadwiseEndpointInputs,
	ReadwiseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ReadwiseSchema } from './schema';
import {
	matchReadwiseWebhook,
	readwiseWebhookSchemas,
	readwiseWebhooksNested,
} from './webhooks';

export type ReadwisePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Readwise access token (readwise.io/access_token), for the default tenant. */
	key?: string;
	/**
	 * The secrets of the default tenant's Readwise webhooks (readwise.io/webhook
	 * shows one per webhook): a list, or one string with the secrets separated
	 * by commas or spaces. Other tenants store theirs as their account's
	 * `webhook_signature`, in the same form.
	 */
	webhookSecret?: string | readonly string[];
	hooks?: InternalReadwisePlugin['hooks'];
	webhookHooks?: InternalReadwisePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof readwiseEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const readwiseAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ReadwiseContext = CorsairPluginContext<
	typeof ReadwiseSchema,
	ReadwisePluginOptions,
	undefined,
	typeof readwiseAuthConfig
>;

export type ReadwiseKeyBuilderContext = KeyBuilderContext<
	ReadwisePluginOptions,
	typeof readwiseAuthConfig
>;

export type ReadwiseBoundEndpoints = BindEndpoints<
	typeof readwiseEndpointsNested
>;

export type ReadwiseEndpoints = {
	[Id in keyof ReadwiseEndpointOutputs]: CorsairEndpoint<
		ReadwiseContext,
		ReadwiseEndpointInputs[Id],
		ReadwiseEndpointOutputs[Id]
	>;
};

export { readwiseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const readwiseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof readwiseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseReadwisePlugin<T extends ReadwisePluginOptions> = CorsairPlugin<
	'readwise',
	typeof ReadwiseSchema,
	typeof readwiseEndpointsNested,
	typeof readwiseWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof readwiseAuthConfig
>;

export type InternalReadwisePlugin = BaseReadwisePlugin<ReadwisePluginOptions>;

export type ExternalReadwisePlugin<T extends ReadwisePluginOptions> =
	BaseReadwisePlugin<T>;

export function readwise<const T extends ReadwisePluginOptions>(
	// Safe: every ReadwisePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ReadwisePluginOptions & T = {} as ReadwisePluginOptions & T,
): ExternalReadwisePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'readwise',
		schema: ReadwiseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: readwiseEndpointsNested,
		webhooks: readwiseWebhooksNested,
		webhookSchemas: readwiseWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: readwiseAuthConfig,
		endpointMeta: readwiseEndpointMeta,
		endpointSchemas: readwiseEndpointSchemas,
		pluginWebhookMatcher: matchReadwiseWebhook,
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
		keyBuilder: async (ctx: ReadwiseKeyBuilderContext, source) => {
			// The key and webhookSecret options are the default tenant's; another
			// tenant uses what its own connection stored.
			const local = ctx.tenantId === 'default' ? options : undefined;
			if (source === 'webhook') {
				const secrets = local?.webhookSecret;
				if (secrets !== undefined) {
					return typeof secrets === 'string' ? secrets : secrets.join(',');
				}
				return (
					(await tryGetStoredKey(() =>
						ctx.keys?.get_webhook_signature
							? ctx.keys.get_webhook_signature()
							: Promise.resolve(undefined),
					)) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('readwise', 'api_key');
			return storedKey;
		},
	} satisfies InternalReadwisePlugin;
}

export { READWISE_API_BASE } from './client';
export {
	createReadwiseOperation,
	getReadwiseInputSchema,
	getReadwiseOutputSchema,
	READWISE_OPERATION_IDS,
} from './endpoints';
export type {
	ReadwiseEndpointInputs,
	ReadwiseEndpointOutputs,
	ReadwiseJsonValue,
	ReadwiseOperationId,
} from './endpoints/types';
export {
	ReadwiseEndpointInputSchemas,
	ReadwiseEndpointOutputSchemas,
} from './endpoints/types';
export {
	matchReadwiseWebhook,
	ReadwiseHighlightCreatedSchema,
	readwiseWebhookEvents,
	readwiseWebhookSchemas,
	readwiseWebhooksNested,
	secretsOf,
	verifyReadwiseSecret,
} from './webhooks';
