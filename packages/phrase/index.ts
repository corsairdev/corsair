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
import type { PhraseAuthOptions } from './auth';
import { phraseAccountFields, resolvePhraseTarget } from './auth';
import { tryGetStoredKey } from './client';
import {
	phraseEndpointMeta as generatedEndpointMeta,
	phraseEndpointSchemas,
	phraseEndpointsNested,
} from './endpoints/catalog';
import type {
	PhraseEndpointInputs,
	PhraseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PhraseSchema } from './schema';
import {
	matchPhraseTenantWebhook,
	matchPhraseWebhook,
	phraseWebhookSchemas,
	phraseWebhooks,
} from './webhooks';

export type PhrasePluginOptions = PhraseAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Phrase Strings access token (Profile settings > Access tokens). */
	key?: string;
	/**
	 * The secret the Phrase webhooks were created with (webhooks.create
	 * `secret`); several, one per webhook, separated by whitespace. Left out,
	 * the plugin reads the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalPhrasePlugin['hooks'];
	webhookHooks?: InternalPhrasePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof phraseEndpointsNested>;
};

/**
 * One access token per connected account. The account can also store its
 * data center (data_center: eu or us; eu when unset), the project its
 * webhook deliveries route by (project_id), and the webhook secret
 * (webhook_signature) its Phrase webhooks were created with.
 */
export const phraseAuthConfig = {
	api_key: {
		account: phraseAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type PhraseContext = CorsairPluginContext<
	typeof PhraseSchema,
	PhrasePluginOptions,
	undefined,
	typeof phraseAuthConfig
>;

export type PhraseKeyBuilderContext = KeyBuilderContext<
	PhrasePluginOptions,
	typeof phraseAuthConfig
>;

export type PhraseBoundEndpoints = BindEndpoints<typeof phraseEndpointsNested>;

export type PhraseEndpoints = {
	[Id in keyof PhraseEndpointOutputs]: CorsairEndpoint<
		PhraseContext,
		PhraseEndpointInputs[Id],
		PhraseEndpointOutputs[Id]
	>;
};

export { phraseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const phraseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof phraseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePhrasePlugin<T extends PhrasePluginOptions> = CorsairPlugin<
	'phrase',
	typeof PhraseSchema,
	typeof phraseEndpointsNested,
	typeof phraseWebhooks,
	T,
	typeof defaultAuthType,
	typeof phraseAuthConfig
>;

export type InternalPhrasePlugin = BasePhrasePlugin<PhrasePluginOptions>;

export type ExternalPhrasePlugin<T extends PhrasePluginOptions> =
	BasePhrasePlugin<T>;

export function phrase<const T extends PhrasePluginOptions>(
	// Safe: every PhrasePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PhrasePluginOptions & T = {} as PhrasePluginOptions & T,
): ExternalPhrasePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'phrase',
		schema: PhraseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: phraseEndpointsNested,
		webhooks: phraseWebhooks,
		webhookSchemas: phraseWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: phraseAuthConfig,
		endpointMeta: phraseEndpointMeta,
		endpointSchemas: phraseEndpointSchemas,
		pluginWebhookMatcher: matchPhraseWebhook,
		pluginTenantWebhookMatcher: matchPhraseTenantWebhook,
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
		keyBuilder: async (ctx: PhraseKeyBuilderContext, source) => {
			const tenantOptions: PhrasePluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('phrase', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the key cannot be used as configured.
				await resolvePhraseTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('phrase', 'api_key');
			await resolvePhraseTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalPhrasePlugin;
}

export { PHRASE_DATA_CENTERS, type PhraseDataCenter } from './auth';
export {
	createPhraseOperation,
	getPhraseInputSchema,
	getPhraseOutputSchema,
	PHRASE_OPERATION_IDS,
} from './endpoints';
export type {
	PhraseEndpointInputs,
	PhraseEndpointOutputs,
	PhraseJsonValue,
	PhraseOperationId,
} from './endpoints/types';
export {
	PhraseEndpointInputSchemas,
	PhraseEndpointOutputSchemas,
} from './endpoints/types';
export {
	phraseEventOf,
	verifyPhraseSignature,
} from './webhooks';
