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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import type { TremendousEnvironment } from './client';
import {
	tremendousEnvironment,
	tremendousOauthHost,
	tryGetStoredKey,
} from './client';
import {
	tremendousEndpointMeta as generatedEndpointMeta,
	tremendousEndpointSchemas,
	tremendousEndpointsNested,
} from './endpoints/catalog';
import type {
	TremendousEndpointInputs,
	TremendousEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TremendousSchema } from './schema';
import {
	tremendousWebhookMatcher,
	tremendousWebhookSchemas,
	tremendousWebhooks,
} from './webhooks';

export type TremendousPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Tremendous sandbox or production bearer API key. */
	key?: string;
	/** Environment that issued the API key or OAuth app. */
	environment?: TremendousEnvironment;
	/** Signing key for the default organisation. */
	webhookSecret?: string;
	webhookHooks?: InternalTremendousPlugin['webhookHooks'];
	hooks?: InternalTremendousPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tremendousEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const tremendousAuthConfig = {
	api_key: { account: ['environment'] },
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type TremendousContext = CorsairPluginContext<
	typeof TremendousSchema,
	TremendousPluginOptions,
	undefined,
	typeof tremendousAuthConfig
>;

export type TremendousKeyBuilderContext = KeyBuilderContext<
	TremendousPluginOptions,
	typeof tremendousAuthConfig
>;

export type TremendousBoundEndpoints = BindEndpoints<
	typeof tremendousEndpointsNested
>;

export type TremendousEndpoints = {
	[Id in keyof TremendousEndpointOutputs]: CorsairEndpoint<
		TremendousContext,
		TremendousEndpointInputs[Id],
		TremendousEndpointOutputs[Id]
	>;
};

export { tremendousEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const tremendousEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof tremendousEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTremendousPlugin<T extends TremendousPluginOptions> =
	CorsairPlugin<
		'tremendous',
		typeof TremendousSchema,
		typeof tremendousEndpointsNested,
		typeof tremendousWebhooks,
		T,
		typeof defaultAuthType,
		typeof tremendousAuthConfig
	>;

export type InternalTremendousPlugin =
	BaseTremendousPlugin<TremendousPluginOptions>;

export type ExternalTremendousPlugin<T extends TremendousPluginOptions> =
	BaseTremendousPlugin<T>;

export function tremendous<const T extends TremendousPluginOptions>(
	// Safe: every TremendousPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TremendousPluginOptions & T = {} as TremendousPluginOptions &
		T,
): ExternalTremendousPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const oauthHost = tremendousOauthHost(
		tremendousEnvironment(options.environment),
	);
	return {
		id: 'tremendous',
		schema: TremendousSchema,
		options: options,
		hooks: options.hooks,
		endpoints: tremendousEndpointsNested,
		webhooks: tremendousWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: tremendousWebhookSchemas,
		authConfig: tremendousAuthConfig,
		endpointMeta: tremendousEndpointMeta,
		endpointSchemas: tremendousEndpointSchemas,
		pluginWebhookMatcher: tremendousWebhookMatcher,
		oauthConfig: {
			providerName: 'Tremendous',
			authUrl: `${oauthHost}/oauth/authorize`,
			tokenUrl: `${oauthHost}/oauth/token`,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: ['default', 'team_management', 'fraud_prevention'],
		},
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
		keyBuilder: async (ctx: TremendousKeyBuilderContext, source) => {
			const useOptions = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				return secret || (useOptions ? options.webhookSecret : undefined) || '';
			}
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('tremendous', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'tremendous',
					tokenUrl: `${oauthHost}/oauth/token`,
					tokenAuthMethod: 'body',
				});
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = stored || (useOptions ? options.key : undefined);
			if (!key) throw new AuthMissingError('tremendous', 'api_key');
			return key;
		},
	} satisfies InternalTremendousPlugin;
}

export {
	createTremendousOperation,
	getTremendousInputSchema,
	getTremendousOutputSchema,
	TREMENDOUS_OPERATION_IDS,
} from './endpoints';
export type {
	TremendousEndpointInputs,
	TremendousEndpointOutputs,
	TremendousJsonValue,
	TremendousOperationId,
} from './endpoints/types';
export {
	TremendousEndpointInputSchemas,
	TremendousEndpointOutputSchemas,
} from './endpoints/types';
