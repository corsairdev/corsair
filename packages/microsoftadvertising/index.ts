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
import { tryGetStoredKey } from './client';
import {
	microsoftadvertisingEndpointMeta as generatedEndpointMeta,
	microsoftadvertisingEndpointSchemas,
	microsoftadvertisingEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftAdvertisingEndpointInputs,
	MicrosoftAdvertisingEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftAdvertisingSchema } from './schema';

export type MicrosoftAdvertisingPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Override the requested Microsoft Advertising OAuth scopes. */
	scopes?: string[];
	/** A Microsoft Advertising OAuth access token (scope `https://ads.microsoft.com/msads.manage`) for manual authentication. */
	key?: string;
	/**
	 * A proxy in front of every service: each route goes to `<baseUrl><route>`
	 * instead of its service host (campaign, adinsight, bulk, clientcenter or
	 * reporting `.api.bingads.microsoft.com`). Default tenant only.
	 */
	baseUrl?: string;
	/**
	 * Your developer token (Settings > Developer settings in the Microsoft
	 * Advertising web app), sent as `DeveloperToken` on every call. The default
	 * tenant prefers it over a stored `developer_token`; a named tenant's stored
	 * token wins. A tenant in the sandbox falls back to Microsoft's universal
	 * sandbox token.
	 */
	developerToken?: string;
	/**
	 * The default tenant's manager account (customer) id, sent as `CustomerId`
	 * when a call passes no `customerId`. Named tenants use their stored
	 * `customer_id`. `customerManagement.getUser` lists the user's customers.
	 */
	customerId?: string;
	/**
	 * The default tenant's ad account id, sent as `CustomerAccountId` when a
	 * call passes no `customerAccountId`. Named tenants use their stored
	 * `account_id`.
	 */
	accountId?: string;
	/**
	 * Send the default tenant's calls to Microsoft's sandbox
	 * (`*.api.sandbox.bingads.microsoft.com`), which needs a sandbox account and
	 * a token signed in with it. Unset, the default tenant reads its stored
	 * `environment` like a named tenant; named tenants always do (`sandbox` or
	 * `production`, the default).
	 */
	sandbox?: boolean;
	hooks?: InternalMicrosoftAdvertisingPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof microsoftadvertisingEndpointsNested
	>;
};

/**
 * The manager account (customer) and ad account a tenant acts on by default,
 * sent as `CustomerId` and `CustomerAccountId`, and its `environment`:
 * `sandbox` or `production` (the default).
 */
export const MICROSOFTADVERTISING_ACCOUNT_FIELDS = [
	'customer_id',
	'account_id',
	'environment',
] as const;

/**
 * OAuth authorization code with your own Entra app (`oauth_2`), or an access
 * token you got yourself (`api_key`). Every call also needs a developer token:
 * it identifies the app, so `oauth_2` stores it on the integration; an
 * `api_key` account stores its own.
 */
export const microsoftadvertisingAuthConfig = {
	api_key: {
		account: ['developer_token', ...MICROSOFTADVERTISING_ACCOUNT_FIELDS],
	},
	oauth_2: {
		integration: ['developer_token'],
		account: MICROSOFTADVERTISING_ACCOUNT_FIELDS,
	},
} as const satisfies PluginAuthConfig;

export type MicrosoftAdvertisingContext = CorsairPluginContext<
	typeof MicrosoftAdvertisingSchema,
	MicrosoftAdvertisingPluginOptions,
	undefined,
	typeof microsoftadvertisingAuthConfig
>;

export type MicrosoftAdvertisingKeyBuilderContext = KeyBuilderContext<
	MicrosoftAdvertisingPluginOptions,
	typeof microsoftadvertisingAuthConfig
>;

export type MicrosoftAdvertisingBoundEndpoints = BindEndpoints<
	typeof microsoftadvertisingEndpointsNested
>;

export type MicrosoftAdvertisingEndpoints = {
	[Id in keyof MicrosoftAdvertisingEndpointOutputs]: CorsairEndpoint<
		MicrosoftAdvertisingContext,
		MicrosoftAdvertisingEndpointInputs[Id],
		MicrosoftAdvertisingEndpointOutputs[Id]
	>;
};

export { microsoftadvertisingEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsoftadvertisingEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftadvertisingEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';
/** The Bing Ads API scope plus `offline_access` for a refresh token, as Microsoft's token examples request them. */
export const MICROSOFTADVERTISING_DEFAULT_SCOPES = [
	'https://ads.microsoft.com/msads.manage',
	'offline_access',
] as const;
const defaultScopes = MICROSOFTADVERTISING_DEFAULT_SCOPES;

export type BaseMicrosoftAdvertisingPlugin<
	T extends MicrosoftAdvertisingPluginOptions,
> = CorsairPlugin<
	'microsoftadvertising',
	typeof MicrosoftAdvertisingSchema,
	typeof microsoftadvertisingEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof microsoftadvertisingAuthConfig
>;

export type InternalMicrosoftAdvertisingPlugin =
	BaseMicrosoftAdvertisingPlugin<MicrosoftAdvertisingPluginOptions>;

export type ExternalMicrosoftAdvertisingPlugin<
	T extends MicrosoftAdvertisingPluginOptions,
> = BaseMicrosoftAdvertisingPlugin<T>;

/**
 * The auth type a `key` option picks: `api_key` for a non-empty key, the
 * default for an empty one, and either for a key typed only as `string` or
 * one that may be left out (unless it can only be empty).
 */
type MicrosoftAdvertisingKeyAuthType<T> = T extends { key: infer Key }
	? Key extends ''
		? typeof defaultAuthType
		: string extends Key
			? 'api_key' | typeof defaultAuthType
			: Key extends string
				? 'api_key'
				: typeof defaultAuthType
	: 'key' extends keyof T
		? [NonNullable<T[Extract<'key', keyof T>]>] extends ['']
			? typeof defaultAuthType
			: 'api_key' | typeof defaultAuthType
		: typeof defaultAuthType;

/**
 * The auth type the factory picks: the one passed, `api_key` when a non-empty
 * `key` is passed, otherwise {@link defaultAuthType}. An `authType` that may be
 * left out keeps every outcome (options typed as the plugin's options type
 * keep them all); an explicit `undefined` counts as unset.
 */
export type MicrosoftAdvertisingAuthTypeFor<
	T extends MicrosoftAdvertisingPluginOptions,
> = T extends {
	authType: infer Chosen extends NonNullable<
		MicrosoftAdvertisingPluginOptions['authType']
	>;
}
	? Chosen
	: 'authType' extends keyof T
		? NonNullable<T['authType']> | MicrosoftAdvertisingKeyAuthType<T>
		: MicrosoftAdvertisingKeyAuthType<T>;

export function microsoftadvertising<
	// No options passed: nothing to infer, so nothing is picked but the default.
	const T extends MicrosoftAdvertisingPluginOptions = Record<never, never>,
>(
	// Safe: every MicrosoftAdvertisingPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: T = {} as T,
): ExternalMicrosoftAdvertisingPlugin<
	Omit<T, 'authType'> & { authType: MicrosoftAdvertisingAuthTypeFor<T> }
> {
	// The runtime choice below is the one MicrosoftAdvertisingAuthTypeFor<T> names; the
	// picked type replaces the passed `authType` rather than intersecting it.
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	} as MicrosoftAdvertisingPluginOptions &
		T & { authType: MicrosoftAdvertisingAuthTypeFor<T> };
	return {
		id: 'microsoftadvertising',
		schema: MicrosoftAdvertisingSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftadvertisingEndpointsNested,
		webhooks: {},
		authConfig: microsoftadvertisingAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			scopes: [...(options.scopes ?? defaultScopes)],
		},
		endpointMeta: microsoftadvertisingEndpointMeta,
		endpointSchemas: microsoftadvertisingEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: MicrosoftAdvertisingKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'microsoftadvertising',
					tokenUrl,
					tokenAuthMethod: 'body',
					// Microsoft's refresh request lists `scope` as required: "equivalent to
					// or a subset of the scopes included when you requested user consent".
					extraParams: {
						scope: [...(options.scopes ?? defaultScopes)].join(' '),
					},
				});
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey)
				throw new AuthMissingError('microsoftadvertising', 'api_key');
			return storedKey;
		},
	} satisfies InternalMicrosoftAdvertisingPlugin;
}

export {
	MICROSOFTADVERTISING_SANDBOX_DEVELOPER_TOKEN,
	microsoftAdvertisingAccountHeaders,
	microsoftAdvertisingSandbox,
} from './account';
export { serviceBaseUrl } from './client';
export {
	createMicrosoftAdvertisingOperation,
	getMicrosoftAdvertisingInputSchema,
	getMicrosoftAdvertisingOutputSchema,
	MICROSOFTADVERTISING_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftAdvertisingEndpointInputs,
	MicrosoftAdvertisingEndpointOutputs,
	MicrosoftAdvertisingJsonValue,
	MicrosoftAdvertisingOperationId,
} from './endpoints/types';
export {
	MicrosoftAdvertisingEndpointInputSchemas,
	MicrosoftAdvertisingEndpointOutputSchemas,
} from './endpoints/types';
