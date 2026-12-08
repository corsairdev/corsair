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
import type { EgnyteAuthOptions } from './auth';
import {
	checkEgnyteStoredPairing,
	domainFor,
	egnyteAccountFields,
	egnyteOrigin,
	resolveEgnyteTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	egnyteEndpointSchemas,
	egnyteEndpointsNested,
	egnyteEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EgnyteEndpointInputs,
	EgnyteEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EgnyteSchema } from './schema';
import {
	egnyteWebhookSchemas,
	egnyteWebhooks,
	matchEgnyteWebhook,
} from './webhooks';

const defaultScopes = [
	'Egnyte.filesystem',
	'Egnyte.link',
	'Egnyte.user',
	'Egnyte.group',
	'Egnyte.audit',
	'Egnyte.webhooks',
	'Egnyte.sign',
	'Egnyte.integrations',
	'Egnyte.controlleddocs',
	'Egnyte.documentportal',
	'Egnyte.etmf',
	'Egnyte.ai',
	'Egnyte.permission',
	'Egnyte.projectfolders',
	'Egnyte.bookmark',
	'Egnyte.salesforce',
	'Egnyte.uploadrequests',
];

export type EgnytePluginOptions = EgnyteAuthOptions & {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	webhookHooks?: InternalEgnytePlugin['webhookHooks'];
	/** Override the scopes enabled on your OAuth application. */
	oauthScopes?: string[];
	/** Egnyte access token for the specified domain. */
	key?: string;
	hooks?: InternalEgnytePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof egnyteEndpointsNested>;
};

/**
 * One API key per connected account. Use the Egnyte domain associated with the credential so the account stores it
 * beside the key (auth.ts reads it).
 */
export const egnyteAuthConfig = {
	api_key: { account: egnyteAccountFields },
	oauth_2: { account: egnyteAccountFields },
} as const satisfies PluginAuthConfig;

export type EgnyteContext = CorsairPluginContext<
	typeof EgnyteSchema,
	EgnytePluginOptions,
	undefined,
	typeof egnyteAuthConfig
>;

export type EgnyteKeyBuilderContext = KeyBuilderContext<
	EgnytePluginOptions,
	typeof egnyteAuthConfig
>;

export type EgnyteBoundEndpoints = BindEndpoints<typeof egnyteEndpointsNested>;

export type EgnyteEndpoints = {
	[Id in keyof EgnyteEndpointOutputs]: CorsairEndpoint<
		EgnyteContext,
		EgnyteEndpointInputs[Id],
		EgnyteEndpointOutputs[Id]
	>;
};

export { egnyteEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const egnyteEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof egnyteEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseEgnytePlugin<T extends EgnytePluginOptions> = CorsairPlugin<
	'egnyte',
	typeof EgnyteSchema,
	typeof egnyteEndpointsNested,
	typeof egnyteWebhooks,
	T,
	typeof defaultAuthType,
	typeof egnyteAuthConfig
>;

export type InternalEgnytePlugin = BaseEgnytePlugin<EgnytePluginOptions>;

export type ExternalEgnytePlugin<T extends EgnytePluginOptions> =
	BaseEgnytePlugin<T>;

export function egnyte<const T extends EgnytePluginOptions>(
	// Safe: every EgnytePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EgnytePluginOptions & T = {} as EgnytePluginOptions & T,
): ExternalEgnytePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'egnyte',
		schema: EgnyteSchema,
		options: options,
		hooks: options.hooks,
		endpoints: egnyteEndpointsNested,
		webhooks: egnyteWebhooks,
		webhookSchemas: egnyteWebhookSchemas,
		webhookHooks: options.webhookHooks,
		oauthConfig: options.domain
			? {
					providerName: 'Egnyte',
					authUrl: `${egnyteOrigin(options.domain)}/puboauth/token`,
					tokenUrl: `${egnyteOrigin(options.domain)}/puboauth/token`,
					requiresRegisteredRedirect: true,
					scopes: options.oauthScopes ?? defaultScopes,
				}
			: undefined,
		authConfig: egnyteAuthConfig,
		endpointMeta: egnyteEndpointMeta,
		endpointSchemas: egnyteEndpointSchemas,
		pluginWebhookMatcher: (request) => matchEgnyteWebhook(request) !== null,
		pluginTenantWebhookMatcher: matchEgnyteWebhook,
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
		keyBuilder: async (ctx: EgnyteKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					options.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			if (options.key) {
				await resolveEgnyteTarget({ key: options.key, options });
				return options.key;
			}
			await checkEgnyteStoredPairing(options, ctx.keys);
			const domain = await domainFor(options, ctx.keys);
			if (!domain) throw new AuthMissingError('egnyte', ctx.authType);
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'egnyte',
					tokenUrl: `${egnyteOrigin(domain)}/puboauth/token`,
					tokenAuthMethod: 'body',
				});
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('egnyte', 'api_key');
			return storedKey;
		},
	} satisfies InternalEgnytePlugin;
}

export {
	createEgnyteOperation,
	EGNYTE_OPERATION_IDS,
	getEgnyteInputSchema,
	getEgnyteOutputSchema,
} from './endpoints';
export type {
	EgnyteEndpointInputs,
	EgnyteEndpointOutputs,
	EgnyteJsonValue,
	EgnyteOperationId,
} from './endpoints/types';
export {
	EgnyteEndpointInputSchemas,
	EgnyteEndpointOutputSchemas,
} from './endpoints/types';
