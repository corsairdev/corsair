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
import { BASIC_OPERATIONS, storedKey, TOKEN_URL } from './client';
import {
	justworksEndpointMeta as generatedEndpointMeta,
	justworksEndpointSchemas,
	justworksEndpointsNested,
} from './endpoints/catalog';
import type {
	JustworksEndpointInputs,
	JustworksEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JustworksSchema } from './schema';
import {
	justworksWebhookSchemas,
	justworksWebhooks,
	matchJustworks,
} from './webhooks';

export type JustworksPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'api_key'>;
	/** A Justworks access token or scoped API key for the default tenant. */
	key?: string;
	environment?: 'production' | 'tour';
	/** OAuth scopes granted to the Justworks partner application. */
	scopes?: readonly string[];
	webhookHooks?: InternalJustworksPlugin['webhookHooks'];
	hooks?: InternalJustworksPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof justworksEndpointsNested>;
};

export const justworksAuthConfig = {
	oauth_2: { account: ['company_id', 'previous_webhook_signature'] as const },
	api_key: {
		account: [
			'company_id',
			'previous_webhook_signature',
			'webhook_client_id',
			'webhook_client_secret',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type JustworksContext = CorsairPluginContext<
	typeof JustworksSchema,
	JustworksPluginOptions,
	undefined,
	typeof justworksAuthConfig
>;

export type JustworksKeyBuilderContext = KeyBuilderContext<
	JustworksPluginOptions,
	typeof justworksAuthConfig
>;

export type JustworksBoundEndpoints = BindEndpoints<
	typeof justworksEndpointsNested
>;

export type JustworksEndpoints = {
	[Id in keyof JustworksEndpointOutputs]: CorsairEndpoint<
		JustworksContext,
		JustworksEndpointInputs[Id],
		JustworksEndpointOutputs[Id]
	>;
};

export { justworksEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const justworksEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof justworksEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseJustworksPlugin<T extends JustworksPluginOptions> =
	CorsairPlugin<
		'justworks',
		typeof JustworksSchema,
		typeof justworksEndpointsNested,
		typeof justworksWebhooks,
		T,
		typeof defaultAuthType,
		typeof justworksAuthConfig
	>;

export type InternalJustworksPlugin =
	BaseJustworksPlugin<JustworksPluginOptions>;

export type ExternalJustworksPlugin<T extends JustworksPluginOptions> =
	BaseJustworksPlugin<T>;

export function justworks<const T extends JustworksPluginOptions>(
	// Safe: every JustworksPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JustworksPluginOptions & T = {} as JustworksPluginOptions &
		T,
): ExternalJustworksPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'justworks',
		schema: JustworksSchema,
		options: options,
		hooks: options.hooks,
		endpoints: justworksEndpointsNested,
		webhooks: justworksWebhooks,
		webhookSchemas: justworksWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: justworksAuthConfig,
		oauthConfig: {
			providerName: 'Justworks',
			authUrl: 'https://payroll.justworks.com/oauth/authorize',
			tokenUrl: TOKEN_URL,
			scopes: [
				...(options.scopes ?? ['company.basic:read', 'member.basic:read']),
			],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: justworksEndpointMeta,
		endpointSchemas: justworksEndpointSchemas,
		pluginWebhookMatcher: matchJustworks,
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
		keyBuilder: async (ctx: JustworksKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [company, secret, previous] = await Promise.all([
					storedKey(() => ctx.keys.get_company_id()),
					storedKey(() => ctx.keys.get_webhook_signature()),
					storedKey(() => ctx.keys.get_previous_webhook_signature()),
				]);
				return secret
					? JSON.stringify([company ?? null, secret, previous ?? null])
					: '';
			}
			if (BASIC_OPERATIONS.has(ctx.meteredOperationId ?? '')) {
				const app =
					ctx.authType === 'oauth_2'
						? await ctx.keys.get_integration_credentials()
						: {
								client_id: await storedKey(() =>
									ctx.keys.get_webhook_client_id(),
								),
								client_secret: await storedKey(() =>
									ctx.keys.get_webhook_client_secret(),
								),
							};
				if (!app.client_id || !app.client_secret)
					throw new AuthMissingError('justworks', ctx.authType);
				return Buffer.from(`${app.client_id}:${app.client_secret}`).toString(
					'base64',
				);
			}
			const local = ctx.tenantId === 'default' ? options.key : undefined;
			if (options.authType === 'api_key') {
				const stored =
					ctx.keys && ctx.authType === 'api_key'
						? await storedKey(() => ctx.keys.get_api_key())
						: undefined;
				const token = stored || local;
				if (!token?.trim()) throw new AuthMissingError('justworks', 'api_key');
				return token;
			}
			if (local?.trim()) {
				const keys = ctx.authType === 'oauth_2' ? ctx.keys : undefined;
				if (!keys) return local;
				const [stored, refreshToken, expiresAt] = await Promise.all([
					storedKey(() => keys.get_access_token()),
					storedKey(() => keys.get_refresh_token()),
					storedKey(() => keys.get_expires_at()),
				]);
				const canRefresh =
					options.environment !== 'tour' &&
					refreshToken &&
					(ctx.hub ||
						(await storedKey(
							async () =>
								(
									await keys.get_integration_credentials()
								).client_secret,
						)));
				if (!canRefresh)
					return stored && (!expiresAt || Number(expiresAt) > Date.now() / 1000)
						? stored
						: local;
			}
			if (!ctx.keys || ctx.authType !== 'oauth_2')
				throw new AuthMissingError('justworks', 'oauth_2');
			if (options.environment === 'tour') {
				const token = await storedKey(() => ctx.keys.get_access_token());
				if (!token?.trim())
					throw new Error(
						'Store a Tour access token or use a scoped API key for Justworks sandbox requests',
					);
				return token;
			}
			const token = await getOAuthAccessToken(ctx, {
				plugin: 'justworks',
				tokenUrl: TOKEN_URL,
				tokenAuthMethod: 'body',
			});
			return token.trim() || local || token;
		},
	} satisfies InternalJustworksPlugin;
}

export {
	createJustworksOperation,
	getJustworksInputSchema,
	getJustworksOutputSchema,
	JUSTWORKS_OPERATION_IDS,
} from './endpoints';
export type {
	JustworksEndpointInputs,
	JustworksEndpointOutputs,
	JustworksJsonValue,
	JustworksOperationId,
} from './endpoints/types';
export {
	JustworksEndpointInputSchemas,
	JustworksEndpointOutputSchemas,
} from './endpoints/types';
