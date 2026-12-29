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
import type { FactorialEnvironment } from './client';
import { environmentSchema, ID_HOSTS, storedKey } from './client';
import { FACTORIAL_OAUTH_SCOPES } from './endpoints/auth-routes';
import {
	factorialEndpointSchemas,
	factorialEndpointsNested,
	factorialEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FactorialEndpointInputs,
	FactorialEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FactorialSchema } from './schema';
import {
	factorialWebhookAuthorized,
	factorialWebhookSchemas,
	factorialWebhooks,
	matchFactorial,
	matchFactorialCompany,
} from './webhooks';

export type FactorialPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Company API key or OAuth access token for the default tenant, according to authType. */
	key?: string;
	environment?: FactorialEnvironment;
	webhookHooks?: InternalFactorialPlugin['webhookHooks'];
	hooks?: InternalFactorialPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof factorialEndpointsNested>;
};

export const factorialAuthConfig = {
	api_key: { account: ['company_id'] as const },
	oauth_2: { account: ['company_id'] as const },
} as const satisfies PluginAuthConfig;

export type FactorialContext = CorsairPluginContext<
	typeof FactorialSchema,
	FactorialPluginOptions,
	undefined,
	typeof factorialAuthConfig
>;

export type FactorialKeyBuilderContext = KeyBuilderContext<
	FactorialPluginOptions,
	typeof factorialAuthConfig
>;

export type FactorialBoundEndpoints = BindEndpoints<
	typeof factorialEndpointsNested
>;

export type FactorialEndpoints = {
	[Id in keyof FactorialEndpointOutputs]: CorsairEndpoint<
		FactorialContext,
		FactorialEndpointInputs[Id],
		FactorialEndpointOutputs[Id]
	>;
};

export { factorialEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const factorialEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof factorialEndpointsNested
	>;

const defaultAuthType: PickAuth<'api_key' | 'oauth_2'> = 'api_key';

export type BaseFactorialPlugin<T extends FactorialPluginOptions> =
	CorsairPlugin<
		'factorial',
		typeof FactorialSchema,
		typeof factorialEndpointsNested,
		typeof factorialWebhooks,
		T,
		typeof defaultAuthType,
		typeof factorialAuthConfig
	>;

export type InternalFactorialPlugin =
	BaseFactorialPlugin<FactorialPluginOptions>;

export type ExternalFactorialPlugin<T extends FactorialPluginOptions> =
	BaseFactorialPlugin<T>;

export function factorial<const T extends FactorialPluginOptions>(
	// Safe: every FactorialPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FactorialPluginOptions & T = {} as FactorialPluginOptions &
		T,
): ExternalFactorialPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const environment = environmentSchema.parse(
		options.environment ?? 'production',
	);
	const identity = ID_HOSTS[environment];
	const receivedHooks = options.webhookHooks?.notifications?.received;
	const before = receivedHooks?.before;

	return {
		id: 'factorial',
		schema: FactorialSchema,
		options: options,
		hooks: options.hooks,
		endpoints: factorialEndpointsNested,
		webhooks: factorialWebhooks,
		webhookSchemas: factorialWebhookSchemas,
		webhookHooks: before
			? {
					notifications: {
						received: {
							...receivedHooks,
							before: (ctx, request) =>
								factorialWebhookAuthorized(ctx.key, request)
									? before(ctx, request)
									: { ctx, args: request, continue: true as const },
						},
					},
				}
			: options.webhookHooks,
		authConfig: factorialAuthConfig,
		oauthConfig: {
			providerName: 'Factorial',
			authUrl: `${identity}/oauth/authorize`,
			tokenUrl: `${identity}/api/oauth/token`,
			scopes: [...FACTORIAL_OAUTH_SCOPES],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: factorialEndpointMeta,
		endpointSchemas: factorialEndpointSchemas,
		pluginWebhookMatcher: matchFactorial,
		pluginTenantWebhookMatcher: matchFactorialCompany,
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
		keyBuilder: async (ctx: FactorialKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [company, challenge] = await Promise.all([
					storedKey(() => ctx.keys.get_company_id()),
					storedKey(() => ctx.keys.get_webhook_signature()),
				]);
				return company && challenge ? JSON.stringify([company, challenge]) : '';
			}
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const operation = ctx.meteredOperationId ?? '';
			const subscription =
				/(?:^|\.)webhookSubscriptions\.(?:create|update)$/.test(operation);
			const challenge =
				subscription && ctx.keys
					? await storedKey(() => ctx.keys.get_webhook_signature())
					: undefined;
			const pack = (token: string) =>
				JSON.stringify([
					environment,
					options.authType,
					token,
					challenge ?? null,
				]);
			const keys = ctx.keys;
			if (options.authType === 'oauth_2') {
				if (!keys || !('get_integration_credentials' in keys)) {
					if (local?.key?.trim()) return pack(local.key);
					throw new AuthMissingError('factorial', 'oauth_2');
				}
				if (local?.key?.trim()) {
					const [stored, refreshToken, expiresAt] = await Promise.all([
						storedKey(() => keys.get_access_token()),
						storedKey(() => keys.get_refresh_token()),
						storedKey(() => keys.get_expires_at()),
					]);
					const canRefresh =
						refreshToken &&
						(ctx.hub ||
							(await storedKey(
								async () =>
									(
										await keys.get_integration_credentials()
									).client_secret,
							)));
					if (!canRefresh)
						return pack(
							stored && (!expiresAt || Number(expiresAt) > Date.now() / 1000)
								? stored
								: local.key,
						);
				}
				const settings = ctx as typeof ctx & {
					_refreshAuth?: () => Promise<string>;
				};
				const token = await getOAuthAccessToken(
					Object.assign(settings, { keys }),
					{
						plugin: 'factorial',
						tokenUrl: `${identity}/api/oauth/token`,
						tokenAuthMethod: 'body',
					},
				);
				const refreshAuth = settings._refreshAuth;
				if (refreshAuth)
					settings._refreshAuth = async () => pack(await refreshAuth());
				return pack(token.trim() || local?.key || token);
			}
			const stored =
				keys && 'get_api_key' in keys
					? await storedKey(() => keys.get_api_key())
					: undefined;
			const token = stored || local?.key;
			if (!token) throw new AuthMissingError('factorial', 'api_key');
			return pack(token);
		},
	} satisfies InternalFactorialPlugin;
}

export {
	createFactorialOperation,
	FACTORIAL_OPERATION_IDS,
	getFactorialInputSchema,
	getFactorialOutputSchema,
} from './endpoints';
export type {
	FactorialEndpointInputs,
	FactorialEndpointOutputs,
	FactorialJsonValue,
	FactorialOperationId,
} from './endpoints/types';
export {
	FactorialEndpointInputSchemas,
	FactorialEndpointOutputSchemas,
} from './endpoints/types';
