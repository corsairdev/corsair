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
import { createSpendeskTokenCache } from './auth';
import type { SpendeskEnvironment } from './client';
import { spendeskEnvironment, spendeskHost, tryGetStoredKey } from './client';
import {
	spendeskEndpointMeta as generatedEndpointMeta,
	spendeskEndpointSchemas,
	spendeskEndpointsNested,
} from './endpoints/catalog';
import type {
	SpendeskEndpointInputs,
	SpendeskEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SpendeskSchema } from './schema';
import {
	spendeskTenantMatch,
	spendeskWebhookSchemas,
	spendeskWebhooks,
} from './webhooks';

export type SpendeskPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Extra scopes approved for the partner app by Spendesk. */
	experimentalScopes?: readonly string[];
	/** Spendesk Public API client ID and secret joined with a colon. */
	key?: string;
	/** The environment that issued the API credentials or partner OAuth app. */
	environment?: SpendeskEnvironment;
	/** Company to target when using an organisation-level credential. */
	companyId?: string;
	/** Signs and verifies the default company's subscription. */
	webhookSecret?: string;
	webhookHooks?: InternalSpendeskPlugin['webhookHooks'];
	hooks?: InternalSpendeskPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof spendeskEndpointsNested>;
};

/** A Spendesk credential pair or partner OAuth grant per connected account. */
export const spendeskAuthConfig = {
	api_key: {
		account: [
			'environment',
			'company_id',
			'webhook_company_id',
			'webhook_secrets',
		],
	},
	oauth_2: { account: ['company_id', 'webhook_company_id', 'webhook_secrets'] },
} as const satisfies PluginAuthConfig;

export type SpendeskContext = CorsairPluginContext<
	typeof SpendeskSchema,
	SpendeskPluginOptions,
	undefined,
	typeof spendeskAuthConfig
> & { _spendeskEnvironment?: SpendeskEnvironment };

export type SpendeskKeyBuilderContext = KeyBuilderContext<
	SpendeskPluginOptions,
	typeof spendeskAuthConfig
>;

export type SpendeskBoundEndpoints = BindEndpoints<
	typeof spendeskEndpointsNested
>;

export type SpendeskEndpoints = {
	[Id in keyof SpendeskEndpointOutputs]: CorsairEndpoint<
		SpendeskContext,
		SpendeskEndpointInputs[Id],
		SpendeskEndpointOutputs[Id]
	>;
};

export { spendeskEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const spendeskEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof spendeskEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSpendeskPlugin<T extends SpendeskPluginOptions> = CorsairPlugin<
	'spendesk',
	typeof SpendeskSchema,
	typeof spendeskEndpointsNested,
	typeof spendeskWebhooks,
	T,
	typeof defaultAuthType,
	typeof spendeskAuthConfig
>;

export type InternalSpendeskPlugin = BaseSpendeskPlugin<SpendeskPluginOptions>;

export type ExternalSpendeskPlugin<T extends SpendeskPluginOptions> =
	BaseSpendeskPlugin<T>;

export function spendesk<const T extends SpendeskPluginOptions>(
	// Safe: every SpendeskPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SpendeskPluginOptions & T = {} as SpendeskPluginOptions & T,
): ExternalSpendeskPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const tokens = createSpendeskTokenCache();
	const oauthHost = spendeskHost(spendeskEnvironment(options.environment));
	return {
		id: 'spendesk',
		schema: SpendeskSchema,
		options: options,
		hooks: options.hooks,
		endpoints: spendeskEndpointsNested,
		webhooks: spendeskWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: spendeskWebhookSchemas,
		authConfig: spendeskAuthConfig,
		endpointMeta: spendeskEndpointMeta,
		endpointSchemas: spendeskEndpointSchemas,
		pluginWebhookMatcher: (request) => spendeskTenantMatch(request) !== null,
		pluginTenantWebhookMatcher: spendeskTenantMatch,
		oauthConfig: {
			providerName: 'Spendesk',
			authUrl: `${oauthHost}/v1/oauth2/authorize`,
			tokenUrl: `${oauthHost}/v1/oauth2/token/create`,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: true,
			scopes: [
				'analytical-field:read',
				'bank-fee:read',
				'cost-center:manage',
				'cost-center:read',
				'expense-category:read',
				'payable-attachment:read',
				'payable:read',
				'settlement:read',
				'supplier:read',
				'user:read',
				'wallet-load:read',
				'wallet-summary:read',
				...(options.experimentalScopes ?? []),
			],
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
		keyBuilder: async (ctx: SpendeskKeyBuilderContext, source) => {
			const tenant = ctx.tenantId ?? 'default';
			const defaultTenant = tenant === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				const others = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_secrets?.(),
				);
				const defaultSecret =
					stored || (defaultTenant ? options.webhookSecret : undefined);
				return JSON.stringify({ primary: defaultSecret, others });
			}
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('spendesk', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'spendesk',
					tokenUrl: `${oauthHost}/v1/oauth2/token/create`,
					tokenAuthMethod: 'body',
				});
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const credential = storedKey || (defaultTenant ? options.key : undefined);
			if (!credential) throw new AuthMissingError('spendesk', 'api_key');
			const storedEnvironment = await tryGetStoredKey(() =>
				ctx.keys?.get_environment?.(),
			);
			const environment = spendeskEnvironment(
				storedEnvironment || (defaultTenant ? options.environment : undefined),
			);
			Object.assign(ctx, {
				_spendeskEnvironment: environment,
				_refreshAuth: () => tokens(tenant, environment, credential, true),
			});
			return tokens(tenant, environment, credential);
		},
	} satisfies InternalSpendeskPlugin;
}

export {
	createSpendeskOperation,
	getSpendeskInputSchema,
	getSpendeskOutputSchema,
	SPENDESK_OPERATION_IDS,
} from './endpoints';
export type {
	SpendeskEndpointInputs,
	SpendeskEndpointOutputs,
	SpendeskJsonValue,
	SpendeskOperationId,
} from './endpoints/types';
export {
	SpendeskEndpointInputSchemas,
	SpendeskEndpointOutputSchemas,
} from './endpoints/types';
