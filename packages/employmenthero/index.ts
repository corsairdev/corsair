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
import { storedKey, TOKEN_URL } from './client';
import {
	employmentheroEndpointSchemas,
	employmentheroEndpointsNested,
	employmentheroEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EmploymentheroEndpointInputs,
	EmploymentheroEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EmploymentheroSchema } from './schema';
import {
	employmentheroWebhookSchemas,
	employmentheroWebhooks,
	matchEmploymenthero,
} from './webhooks';

export type EmploymentheroPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** An existing Employment Hero access token for the default tenant. */
	key?: string;
	/** OAuth scopes selected for the application in the Developer Portal. */
	scopes?: readonly string[];
	webhookHooks?: InternalEmploymentheroPlugin['webhookHooks'];
	hooks?: InternalEmploymentheroPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof employmentheroEndpointsNested>;
};

export const employmentheroAuthConfig = {
	oauth_2: { account: ['organisation_id'] as const },
} as const satisfies PluginAuthConfig;

export type EmploymentheroContext = CorsairPluginContext<
	typeof EmploymentheroSchema,
	EmploymentheroPluginOptions,
	undefined,
	typeof employmentheroAuthConfig
>;

export type EmploymentheroKeyBuilderContext = KeyBuilderContext<
	EmploymentheroPluginOptions,
	typeof employmentheroAuthConfig
>;

export type EmploymentheroBoundEndpoints = BindEndpoints<
	typeof employmentheroEndpointsNested
>;

export type EmploymentheroEndpoints = {
	[Id in keyof EmploymentheroEndpointOutputs]: CorsairEndpoint<
		EmploymentheroContext,
		EmploymentheroEndpointInputs[Id],
		EmploymentheroEndpointOutputs[Id]
	>;
};

export { employmentheroEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const employmentheroEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof employmentheroEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseEmploymentheroPlugin<T extends EmploymentheroPluginOptions> =
	CorsairPlugin<
		'employmenthero',
		typeof EmploymentheroSchema,
		typeof employmentheroEndpointsNested,
		typeof employmentheroWebhooks,
		T,
		typeof defaultAuthType,
		typeof employmentheroAuthConfig
	>;

export type InternalEmploymentheroPlugin =
	BaseEmploymentheroPlugin<EmploymentheroPluginOptions>;

export type ExternalEmploymentheroPlugin<
	T extends EmploymentheroPluginOptions,
> = BaseEmploymentheroPlugin<T>;

export function employmenthero<const T extends EmploymentheroPluginOptions>(
	// Safe: every EmploymentheroPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EmploymentheroPluginOptions &
		T = {} as EmploymentheroPluginOptions & T,
): ExternalEmploymentheroPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'employmenthero',
		schema: EmploymentheroSchema,
		options: options,
		hooks: options.hooks,
		endpoints: employmentheroEndpointsNested,
		webhooks: employmentheroWebhooks,
		webhookSchemas: employmentheroWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: employmentheroAuthConfig,
		oauthConfig: {
			providerName: 'Employment Hero',
			authUrl: 'https://oauth.employmenthero.com/oauth2/authorize',
			tokenUrl: TOKEN_URL,
			scopes: [
				...(options.scopes ?? [
					'urn:mainapp:organisations:read',
					'urn:mainapp:employees:read',
				]),
			],
			pkce: true,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: employmentheroEndpointMeta,
		endpointSchemas: employmentheroEndpointSchemas,
		pluginWebhookMatcher: matchEmploymenthero,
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
		keyBuilder: async (ctx: EmploymentheroKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [organisation, secret] = await Promise.all([
					storedKey(() => ctx.keys.get_organisation_id()),
					storedKey(() => ctx.keys.get_webhook_signature()),
				]);
				return secret ? JSON.stringify([organisation ?? null, secret]) : '';
			}
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
			if (local?.trim()) {
				const keys = ctx.keys;
				if (!keys) return local;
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
					return stored && (!expiresAt || Number(expiresAt) > Date.now() / 1000)
						? stored
						: local;
			}
			if (!ctx.keys) throw new AuthMissingError('employmenthero', 'oauth_2');
			const token = await getOAuthAccessToken(ctx, {
				plugin: 'employmenthero',
				tokenUrl: TOKEN_URL,
				tokenAuthMethod: 'body',
			});
			return token.trim() || local || token;
		},
	} satisfies InternalEmploymentheroPlugin;
}

export {
	createEmploymentheroOperation,
	EMPLOYMENTHERO_OPERATION_IDS,
	getEmploymentheroInputSchema,
	getEmploymentheroOutputSchema,
} from './endpoints';
export type {
	EmploymentheroEndpointInputs,
	EmploymentheroEndpointOutputs,
	EmploymentheroJsonValue,
	EmploymentheroOperationId,
} from './endpoints/types';
export {
	EmploymentheroEndpointInputSchemas,
	EmploymentheroEndpointOutputSchemas,
} from './endpoints/types';
