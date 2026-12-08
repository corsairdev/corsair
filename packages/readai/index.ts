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
import type { ReadaiRegion } from './client';
import { READAI_OAUTH_SERVERS, regionOf, tryGetStoredKey } from './client';
import {
	readaiEndpointMeta as generatedEndpointMeta,
	readaiEndpointSchemas,
	readaiEndpointsNested,
} from './endpoints/catalog';
import type {
	ReadaiEndpointInputs,
	ReadaiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ReadaiSchema } from './schema';
import {
	matchReadaiWebhook,
	readaiWebhookSchemas,
	readaiWebhooksNested,
} from './webhooks';

export type ReadaiPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/**
	 * A Read AI OAuth access token, used as is for the default tenant (it lasts
	 * 10 minutes). Leave it out to use the connected account's token, which the
	 * plugin refreshes.
	 */
	key?: string;
	/**
	 * `us` (default): api.read.ai and authn.read.ai. `eu`: prod-eu-api.read.ai
	 * and authn-eu.read.ai, for EU accounts. It sets the API host and the
	 * sign-in server for every tenant: each region registers its own OAuth
	 * client, and core builds the sign-in link and the code exchange from the
	 * plugin's oauthConfig and one client per integration, so a per-tenant
	 * region could not sign in. One plugin instance serves one region; run one
	 * Corsair instance per region, each with its own database (the integration
	 * row holds the region's OAuth client).
	 */
	region?: ReadaiRegion;
	/**
	 * The default tenant's webhook signing keys, one per Read AI webhook: a list,
	 * or one string with the keys separated by commas or spaces. Another tenant
	 * uses the `webhook_signature` its account stores.
	 */
	webhookSecret?: string | readonly string[];
	hooks?: InternalReadaiPlugin['hooks'];
	webhookHooks?: InternalReadaiPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof readaiEndpointsNested>;
};

/**
 * One OAuth 2.1 connection per account, through a client registered with
 * Read AI's dynamic client registration; calls send
 * `Authorization: Bearer <access token>`.
 */
export const readaiAuthConfig = {
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type ReadaiContext = CorsairPluginContext<
	typeof ReadaiSchema,
	ReadaiPluginOptions,
	undefined,
	typeof readaiAuthConfig
>;

export type ReadaiKeyBuilderContext = KeyBuilderContext<
	ReadaiPluginOptions,
	typeof readaiAuthConfig
>;

export type ReadaiBoundEndpoints = BindEndpoints<typeof readaiEndpointsNested>;

export type ReadaiEndpoints = {
	[Id in keyof ReadaiEndpointOutputs]: CorsairEndpoint<
		ReadaiContext,
		ReadaiEndpointInputs[Id],
		ReadaiEndpointOutputs[Id]
	>;
};

export { readaiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const readaiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof readaiEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseReadaiPlugin<T extends ReadaiPluginOptions> = CorsairPlugin<
	'readai',
	typeof ReadaiSchema,
	typeof readaiEndpointsNested,
	typeof readaiWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof readaiAuthConfig
>;

export type InternalReadaiPlugin = BaseReadaiPlugin<ReadaiPluginOptions>;

export type ExternalReadaiPlugin<T extends ReadaiPluginOptions> =
	BaseReadaiPlugin<T>;

export function readai<const T extends ReadaiPluginOptions>(
	// Safe: every ReadaiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ReadaiPluginOptions & T = {} as ReadaiPluginOptions & T,
): ExternalReadaiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// Checked here, so a wrong region fails when the plugin is made.
	const oauthServer = READAI_OAUTH_SERVERS[regionOf(options.region)];
	return {
		id: 'readai',
		schema: ReadaiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: readaiEndpointsNested,
		webhooks: readaiWebhooksNested,
		webhookSchemas: readaiWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: readaiAuthConfig,
		oauthConfig: {
			providerName: 'Read AI',
			authUrl: oauthServer.authUrl,
			tokenUrl: oauthServer.tokenUrl,
			// `meeting:read` for the API, `offline_access` for a refresh token.
			scopes: ['meeting:read', 'offline_access'],
			// The client registers with `client_secret_basic` (the docs' default).
			tokenAuthMethod: 'basic',
			// The redirect URI must be one the client registered.
			requiresRegisteredRedirect: true,
			// Read AI's own sign-in flow sends a PKCE verifier (S256 supported).
			pkce: true,
		},
		endpointMeta: readaiEndpointMeta,
		endpointSchemas: readaiEndpointSchemas,
		pluginWebhookMatcher: matchReadaiWebhook,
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
		keyBuilder: async (ctx: ReadaiKeyBuilderContext, source) => {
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
			// No connection: AuthMissingError makes core ask the tenant to connect.
			if (!ctx.keys || ctx.authType !== 'oauth_2') {
				throw new AuthMissingError('readai', 'oauth_2');
			}
			// Each refresh returns a new refresh token; core stores the pair.
			return getOAuthAccessToken(ctx, {
				plugin: 'readai',
				tokenUrl: oauthServer.tokenUrl,
				tokenAuthMethod: 'basic',
			});
		},
	} satisfies InternalReadaiPlugin;
}

export {
	READAI_API_BASE,
	READAI_EU_API_BASE,
	READAI_OAUTH_SERVERS,
	type ReadaiRegion,
} from './client';
export {
	createReadaiOperation,
	getReadaiInputSchema,
	getReadaiOutputSchema,
	READAI_OPERATION_IDS,
} from './endpoints';
export type {
	ReadaiEndpointInputs,
	ReadaiEndpointOutputs,
	ReadaiJsonValue,
	ReadaiOperationId,
} from './endpoints/types';
export {
	ReadaiEndpointInputSchemas,
	ReadaiEndpointOutputSchemas,
} from './endpoints/types';
export {
	matchReadaiWebhook,
	ReadaiMeetingEndedSchema,
	ReadaiMeetingStartedSchema,
	readaiWebhookEvents,
	readaiWebhookSchemas,
	readaiWebhooksNested,
	verifyReadaiSignature,
} from './webhooks';
