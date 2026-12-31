import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	OAuthConfig,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	typefullyEndpointMeta as generatedEndpointMeta,
	typefullyEndpointSchemas,
	typefullyEndpointsNested,
} from './endpoints/catalog';
import type {
	TypefullyEndpointInputs,
	TypefullyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TypefullySchema } from './schema';
import { isSignedIn, signInToken } from './signin';
import {
	matchTypefullyWebhook,
	protectTypefullyWebhookHooks,
	typefullyWebhookSchemas,
	typefullyWebhooks,
} from './webhooks';

export type TypefullyPluginOptions = {
	/**
	 * `api_key`: a Typefully API key. `managed`: sign in with Typefully through
	 * Corsair.
	 */
	authType?: PickAuth<'api_key' | 'managed'>;
	/** A Typefully API key (Settings > API > Create API key). It has the permissions of the user who created it. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.typefully.com. A
	 * sign-in ignores it: its token only goes to Typefully.
	 */
	baseUrl?: string;
	hooks?: InternalTypefullyPlugin['hooks'];
	webhookHooks?: InternalTypefullyPlugin['webhookHooks'];
	/**
	 * The default tenant's webhook signing secret(s): the secret of each
	 * endpoint added in Typefully's Settings > API, separated by spaces. Other
	 * tenants store theirs as the account's `webhook_signature`.
	 */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof typefullyEndpointsNested>;
};

/** One API key or sign-in per connected account, sent in the `Authorization` header. */
export const typefullyAuthConfig = {
	api_key: {},
	managed: {},
} as const satisfies PluginAuthConfig;

/**
 * Typefully's sign-in (OAuth 2.1, PKCE). The endpoints, the scope and
 * `resource` are what the API host publishes about itself at
 * https://api.typefully.com/.well-known/oauth-protected-resource.
 */
const TYPEFULLY_OAUTH = {
	providerName: 'Typefully',
	authUrl: 'https://api.typefully.com/oauth2/authorize',
	tokenUrl: 'https://api.typefully.com/oauth2/token',
	scopes: ['full_access'],
	authParams: { resource: 'https://api.typefully.com' },
	requiresRegisteredRedirect: true,
	pkce: true,
} satisfies OAuthConfig;

export type TypefullyContext = CorsairPluginContext<
	typeof TypefullySchema,
	TypefullyPluginOptions,
	undefined,
	typeof typefullyAuthConfig
>;

export type TypefullyKeyBuilderContext = KeyBuilderContext<
	TypefullyPluginOptions,
	typeof typefullyAuthConfig
>;

export type TypefullyBoundEndpoints = BindEndpoints<
	typeof typefullyEndpointsNested
>;

export type TypefullyEndpoints = {
	[Id in keyof TypefullyEndpointOutputs]: CorsairEndpoint<
		TypefullyContext,
		TypefullyEndpointInputs[Id],
		TypefullyEndpointOutputs[Id]
	>;
};

export { typefullyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const typefullyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof typefullyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTypefullyPlugin<T extends TypefullyPluginOptions> =
	CorsairPlugin<
		'typefully',
		typeof TypefullySchema,
		typeof typefullyEndpointsNested,
		typeof typefullyWebhooks,
		T,
		typeof defaultAuthType,
		typeof typefullyAuthConfig
	>;

export type InternalTypefullyPlugin =
	BaseTypefullyPlugin<TypefullyPluginOptions>;

export type ExternalTypefullyPlugin<T extends TypefullyPluginOptions> =
	BaseTypefullyPlugin<T>;

export function typefully<const T extends TypefullyPluginOptions>(
	// Safe: every TypefullyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TypefullyPluginOptions & T = {} as TypefullyPluginOptions &
		T,
): ExternalTypefullyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'typefully',
		schema: TypefullySchema,
		options: options,
		hooks: options.hooks,
		endpoints: typefullyEndpointsNested,
		webhooks: typefullyWebhooks,
		webhookSchemas: typefullyWebhookSchemas,
		webhookHooks: protectTypefullyWebhookHooks(options.webhookHooks),
		authConfig: typefullyAuthConfig,
		oauthConfig: TYPEFULLY_OAUTH,
		endpointMeta: typefullyEndpointMeta,
		endpointSchemas: typefullyEndpointSchemas,
		// No tenant matcher: a delivery names only the social set, which several
		// users of a team share; each tenant's endpoint URL names its tenant.
		pluginWebhookMatcher: matchTypefullyWebhook,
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
		keyBuilder: async (ctx: TypefullyKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The signing secrets of the endpoints the user added in Settings > API.
				if (isDefaultTenant && options.webhookSecret) {
					return options.webhookSecret;
				}
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ?? ''
				);
			}
			if (source !== 'endpoint') return '';
			// A sign-in never falls back to a key from the options.
			if (ctx.authType === 'managed') {
				return signInToken('managed', () =>
					resolveManagedAccessToken(ctx, 'typefully'),
				);
			}
			// Core leaves out ctx.authType without a database, so the options decide.
			if (isDefaultTenant && options.key && !isSignedIn(options))
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('typefully', options.authType);
			return storedKey;
		},
	} satisfies InternalTypefullyPlugin;
}

export {
	createTypefullyOperation,
	getTypefullyInputSchema,
	getTypefullyOutputSchema,
	TYPEFULLY_OPERATION_IDS,
} from './endpoints';
export type {
	TypefullyEndpointInputs,
	TypefullyEndpointOutputs,
	TypefullyJsonValue,
	TypefullyOperationId,
} from './endpoints/types';
export {
	TypefullyEndpointInputSchemas,
	TypefullyEndpointOutputSchemas,
} from './endpoints/types';
