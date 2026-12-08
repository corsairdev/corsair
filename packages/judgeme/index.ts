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
import type { JudgeMeAuthOptions } from './auth';
import {
	checkJudgeMeStoredPairing,
	judgemeAccountFields,
	resolveJudgeMeTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	judgemeEndpointMeta as generatedEndpointMeta,
	judgemeEndpointSchemas,
	judgemeEndpointsNested,
} from './endpoints/catalog';
import type {
	JudgeMeEndpointInputs,
	JudgeMeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JudgeMeSchema } from './schema';
import {
	judgemeWebhookSchemas,
	judgemeWebhooks,
	matchJudgeMeTenantWebhook,
	matchJudgeMeWebhook,
	protectJudgeMeWebhookHooks,
} from './webhooks';

export type JudgeMePluginOptions = JudgeMeAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Private Judge.me store token. */
	key?: string;
	hooks?: InternalJudgeMePlugin['hooks'];
	webhookHooks?: InternalJudgeMePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof judgemeEndpointsNested>;
};

/**
 * One API key per connected account. The shop domain identifies the store associated with the token, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const judgemeAuthConfig = {
	api_key: {
		account: judgemeAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type JudgeMeContext = CorsairPluginContext<
	typeof JudgeMeSchema,
	JudgeMePluginOptions,
	undefined,
	typeof judgemeAuthConfig
>;

export type JudgeMeKeyBuilderContext = KeyBuilderContext<
	JudgeMePluginOptions,
	typeof judgemeAuthConfig
>;

export type JudgeMeBoundEndpoints = BindEndpoints<
	typeof judgemeEndpointsNested
>;

export type JudgeMeEndpoints = {
	[Id in keyof JudgeMeEndpointOutputs]: CorsairEndpoint<
		JudgeMeContext,
		JudgeMeEndpointInputs[Id],
		JudgeMeEndpointOutputs[Id]
	>;
};

export { judgemeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const judgemeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof judgemeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseJudgeMePlugin<T extends JudgeMePluginOptions> = CorsairPlugin<
	'judgeme',
	typeof JudgeMeSchema,
	typeof judgemeEndpointsNested,
	typeof judgemeWebhooks,
	T,
	typeof defaultAuthType,
	typeof judgemeAuthConfig
>;

export type InternalJudgeMePlugin = BaseJudgeMePlugin<JudgeMePluginOptions>;

export type ExternalJudgeMePlugin<T extends JudgeMePluginOptions> =
	BaseJudgeMePlugin<T>;

export function judgeme<const T extends JudgeMePluginOptions>(
	// Safe: every JudgeMePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JudgeMePluginOptions & T = {} as JudgeMePluginOptions & T,
): ExternalJudgeMePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'judgeme',
		schema: JudgeMeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: judgemeEndpointsNested,
		webhooks: judgemeWebhooks,
		webhookSchemas: judgemeWebhookSchemas,
		webhookHooks: protectJudgeMeWebhookHooks(options.webhookHooks),
		authConfig: judgemeAuthConfig,
		endpointMeta: judgemeEndpointMeta,
		endpointSchemas: judgemeEndpointSchemas,
		pluginWebhookMatcher: matchJudgeMeWebhook,
		pluginTenantWebhookMatcher: matchJudgeMeTenantWebhook,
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
		keyBuilder: async (ctx: JudgeMeKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			const localOptions = isDefaultTenant ? options : {};
			if (source === 'webhook') {
				const signingKey =
					(!ctx.tenantId || ctx.tenantId === 'default'
						? options.key || undefined
						: undefined) ??
					(await tryGetStoredKey(() => ctx.keys?.get_api_key()));
				if (!signingKey)
					throw new AuthMissingError('judgeme', 'webhook_signature');
				return signingKey;
			}
			if (isDefaultTenant && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveJudgeMeTarget({
					key: options.key,
					options,
					keys: ctx.keys,
				});
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('judgeme', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkJudgeMeStoredPairing(localOptions, ctx.keys);
			await resolveJudgeMeTarget({ key: storedKey, options, keys: ctx.keys });
			return storedKey;
		},
	} satisfies InternalJudgeMePlugin;
}

export {
	createJudgeMeOperation,
	getJudgeMeInputSchema,
	getJudgeMeOutputSchema,
	JUDGEME_OPERATION_IDS,
} from './endpoints';
export type {
	JudgeMeEndpointInputs,
	JudgeMeEndpointOutputs,
	JudgeMeJsonValue,
	JudgeMeOperationId,
} from './endpoints/types';
export {
	JudgeMeEndpointInputSchemas,
	JudgeMeEndpointOutputSchemas,
} from './endpoints/types';
