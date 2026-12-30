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
import { resolveManagedAccessToken } from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	pinterestEndpointMeta as generatedEndpointMeta,
	pinterestEndpointSchemas,
	pinterestEndpointsNested,
} from './endpoints/catalog';
import type {
	PinterestEndpointInputs,
	PinterestEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PinterestSchema } from './schema';

export type PinterestPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Override the scopes for your own Pinterest app. */
	scopes?: string[];
	/** A Pinterest OAuth access token for manual authentication. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.pinterest.com/v5.
	 */
	baseUrl?: string;
	hooks?: InternalPinterestPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pinterestEndpointsNested>;
};

/** Sign in with Corsair’s app or your own, or supply a Pinterest access token locally. */
export const pinterestAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type PinterestContext = CorsairPluginContext<
	typeof PinterestSchema,
	PinterestPluginOptions,
	undefined,
	typeof pinterestAuthConfig
>;

export type PinterestKeyBuilderContext = KeyBuilderContext<
	PinterestPluginOptions,
	typeof pinterestAuthConfig
>;

export type PinterestBoundEndpoints = BindEndpoints<
	typeof pinterestEndpointsNested
>;

export type PinterestEndpoints = {
	[Id in keyof PinterestEndpointOutputs]: CorsairEndpoint<
		PinterestContext,
		PinterestEndpointInputs[Id],
		PinterestEndpointOutputs[Id]
	>;
};

export { pinterestEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pinterestEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pinterestEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://api.pinterest.com/v5/oauth/token';
/** Pinterest v5 scopes that cover every operation in this plugin (msot:write is left out with the measurement-partner route). */
export const PINTEREST_DEFAULT_SCOPES = [
	'ads:read',
	'ads:write',
	'billing:read',
	'billing:write',
	'biz_access:read',
	'biz_access:write',
	'boards:read',
	'boards:read_secret',
	'boards:write',
	'boards:write_secret',
	'catalogs:read',
	'catalogs:write',
	'pins:read',
	'pins:read_secret',
	'pins:write',
	'pins:write_secret',
	'user_accounts:read',
	'user_accounts:write',
] as const;
// Hub registers this subset for publishing, reporting, campaigns and catalogs.
const managedScopes = [
	'ads:read',
	'ads:write',
	'boards:read',
	'boards:write',
	'catalogs:read',
	'catalogs:write',
	'pins:read',
	'pins:write',
	'user_accounts:read',
] as const;
// Pinterest reads one comma-separated `scope` value; core joins list entries with spaces,
// so the list goes out as a single entry.

export type BasePinterestPlugin<T extends PinterestPluginOptions> =
	CorsairPlugin<
		'pinterest',
		typeof PinterestSchema,
		typeof pinterestEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof pinterestAuthConfig
	>;

export type InternalPinterestPlugin =
	BasePinterestPlugin<PinterestPluginOptions>;

export type ExternalPinterestPlugin<T extends PinterestPluginOptions> =
	BasePinterestPlugin<T>;

/**
 * The auth type a `key` option picks: `api_key` for a non-empty key, the
 * default for an empty one, and either for a key typed only as `string` or
 * one that may be left out (unless it can only be empty).
 */
type PinterestKeyAuthType<T> = T extends { key: infer Key }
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
export type PinterestAuthTypeFor<T extends PinterestPluginOptions> = T extends {
	authType: infer Chosen extends NonNullable<
		PinterestPluginOptions['authType']
	>;
}
	? Chosen
	: 'authType' extends keyof T
		? NonNullable<T['authType']> | PinterestKeyAuthType<T>
		: PinterestKeyAuthType<T>;

export function pinterest<
	// No options passed: nothing to infer, so nothing is picked but the default.
	const T extends PinterestPluginOptions = Record<never, never>,
>(
	// Safe: every PinterestPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: T = {} as T,
): ExternalPinterestPlugin<
	Omit<T, 'authType'> & { authType: PinterestAuthTypeFor<T> }
> {
	// The runtime choice below is the one PinterestAuthTypeFor<T> names; the
	// picked type replaces the passed `authType` rather than intersecting it.
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	} as PinterestPluginOptions & T & { authType: PinterestAuthTypeFor<T> };
	const scopes =
		options.authType === 'managed'
			? managedScopes
			: (options.scopes ?? PINTEREST_DEFAULT_SCOPES);
	return {
		id: 'pinterest',
		schema: PinterestSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pinterestEndpointsNested,
		webhooks: {},
		authConfig: pinterestAuthConfig,
		oauthConfig: {
			providerName: 'Pinterest',
			authUrl: 'https://www.pinterest.com/oauth/',
			tokenUrl,
			tokenAuthMethod: 'basic',
			scopes: [scopes.join(',')],
		},
		endpointMeta: pinterestEndpointMeta,
		endpointSchemas: pinterestEndpointSchemas,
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
		keyBuilder: async (ctx: PinterestKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.keys) throw new AuthMissingError('pinterest', 'managed');
				if (isDefaultTenant && options.baseUrl?.trim()) {
					throw new Error(
						'Managed Pinterest sign-in requires the production API.',
					);
				}
				return resolveManagedAccessToken(ctx, 'pinterest');
			}
			// Core can omit authType when there is no database.
			if (options.authType === 'managed') {
				throw new AuthMissingError('pinterest', 'managed');
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'pinterest',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('pinterest', 'api_key');
			return storedKey;
		},
	} satisfies InternalPinterestPlugin;
}

export {
	createPinterestOperation,
	getPinterestInputSchema,
	getPinterestOutputSchema,
	PINTEREST_OPERATION_IDS,
} from './endpoints';
export type {
	PinterestEndpointInputs,
	PinterestEndpointOutputs,
	PinterestJsonValue,
	PinterestOperationId,
} from './endpoints/types';
export {
	PinterestEndpointInputSchemas,
	PinterestEndpointOutputSchemas,
} from './endpoints/types';
