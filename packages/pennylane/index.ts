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
	pennylaneEndpointMeta as generatedEndpointMeta,
	pennylaneEndpointSchemas,
	pennylaneEndpointsNested,
} from './endpoints/catalog';
import type {
	PennylaneEndpointInputs,
	PennylaneEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PennylaneSchema } from './schema';
import {
	pennylaneTenantMatch,
	pennylaneWebhookSchemas,
	pennylaneWebhooks,
} from './webhooks';

export type PennylanePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Pennylane developer or OAuth bearer token. */
	key?: string;
	/** Signing secret for an OAuth application-wide subscription. */
	webhookSecret?: string;
	hooks?: InternalPennylanePlugin['hooks'];
	webhookHooks?: InternalPennylanePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pennylaneEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const pennylaneAuthConfig = {
	api_key: { account: ['webhook_company_id'] },
	oauth_2: { account: ['webhook_company_id'], integration: ['webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type PennylaneContext = CorsairPluginContext<
	typeof PennylaneSchema,
	PennylanePluginOptions,
	undefined,
	typeof pennylaneAuthConfig
>;

export type PennylaneKeyBuilderContext = KeyBuilderContext<
	PennylanePluginOptions,
	typeof pennylaneAuthConfig
>;

export type PennylaneBoundEndpoints = BindEndpoints<
	typeof pennylaneEndpointsNested
>;

export type PennylaneEndpoints = {
	[Id in keyof PennylaneEndpointOutputs]: CorsairEndpoint<
		PennylaneContext,
		PennylaneEndpointInputs[Id],
		PennylaneEndpointOutputs[Id]
	>;
};

export { pennylaneEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pennylaneEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pennylaneEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePennylanePlugin<T extends PennylanePluginOptions> =
	CorsairPlugin<
		'pennylane',
		typeof PennylaneSchema,
		typeof pennylaneEndpointsNested,
		typeof pennylaneWebhooks,
		T,
		typeof defaultAuthType,
		typeof pennylaneAuthConfig
	>;

export type InternalPennylanePlugin =
	BasePennylanePlugin<PennylanePluginOptions>;

export type ExternalPennylanePlugin<T extends PennylanePluginOptions> =
	BasePennylanePlugin<T>;

export function pennylane<const T extends PennylanePluginOptions>(
	// Safe: every PennylanePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PennylanePluginOptions & T = {} as PennylanePluginOptions &
		T,
): ExternalPennylanePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pennylane',
		schema: PennylaneSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: pennylaneEndpointsNested,
		webhooks: pennylaneWebhooks,
		webhookSchemas: pennylaneWebhookSchemas,
		authConfig: pennylaneAuthConfig,
		oauthConfig: {
			providerName: 'Pennylane',
			authUrl: 'https://app.pennylane.com/oauth/authorize',
			tokenUrl: 'https://app.pennylane.com/oauth/token',
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: [
				'bank_accounts:all customer_invoices:all customers:all journals:all ledger_accounts:all ledger_entries:all products:all quotes:all supplier_invoices:all suppliers:all transactions:all companies:webhook_subscriptions:all dms_files:readonly',
			],
		},
		endpointMeta: pennylaneEndpointMeta,
		endpointSchemas: pennylaneEndpointSchemas,
		pluginWebhookMatcher: (request) => pennylaneTenantMatch(request) !== null,
		pluginTenantWebhookMatcher: pennylaneTenantMatch,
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
		keyBuilder: async (ctx: PennylaneKeyBuilderContext, source) => {
			const useOptions = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				const integration = await tryGetStoredKey(async () =>
					ctx.keys && 'get_integration_credentials' in ctx.keys
						? (await ctx.keys.get_integration_credentials()).webhook_secret
						: undefined,
				);
				const secrets = [stored, integration].filter(Boolean);
				if (secrets.length === 0 && useOptions && options.webhookSecret)
					secrets.push(options.webhookSecret);
				return JSON.stringify(secrets);
			}
			if (ctx.authType === 'oauth_2') {
				const storedToken = await tryGetStoredKey(() =>
					ctx.keys?.get_access_token?.(),
				);
				const refreshToken = await tryGetStoredKey(() =>
					ctx.keys?.get_refresh_token?.(),
				);
				if (refreshToken) {
					return getOAuthAccessToken(ctx, {
						plugin: 'pennylane',
						tokenUrl: 'https://app.pennylane.com/oauth/token',
						tokenAuthMethod: 'body',
					});
				}
				if (storedToken) {
					const expiresAt = await tryGetStoredKey(() =>
						ctx.keys?.get_expires_at?.(),
					);
					if (!expiresAt || Number(expiresAt) > Date.now() / 1000)
						return storedToken;
					throw new AuthMissingError('pennylane', 'oauth_2');
				}
				const key = useOptions ? options.key : undefined;
				if (key) return key;
				throw new AuthMissingError('pennylane', 'oauth_2');
			}
			const storedKey = await tryGetStoredKey(async () =>
				ctx.keys && 'get_api_key' in ctx.keys
					? ctx.keys.get_api_key()
					: undefined,
			);
			const key = storedKey || (useOptions ? options.key : undefined);
			if (!key) throw new AuthMissingError('pennylane', 'api_key');
			return key;
		},
	} satisfies InternalPennylanePlugin;
}

export {
	createPennylaneOperation,
	getPennylaneInputSchema,
	getPennylaneOutputSchema,
	PENNYLANE_OPERATION_IDS,
} from './endpoints';
export type {
	PennylaneEndpointInputs,
	PennylaneEndpointOutputs,
	PennylaneJsonValue,
	PennylaneOperationId,
} from './endpoints/types';
export {
	PennylaneEndpointInputSchemas,
	PennylaneEndpointOutputSchemas,
} from './endpoints/types';
