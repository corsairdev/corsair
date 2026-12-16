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
	constantcontactEndpointSchemas,
	constantcontactEndpointsNested,
	constantcontactEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ConstantContactEndpointInputs,
	ConstantContactEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ConstantContactSchema } from './schema';

export type ConstantContactPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Override the requested Constant Contact OAuth scopes. */
	scopes?: string[];
	/** An active Constant Contact V3 OAuth access token for manual authentication. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.cc.email/v3.
	 */
	baseUrl?: string;
	hooks?: InternalConstantContactPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof constantcontactEndpointsNested>;
};

/** Use OAuth authorization code or supply a manually issued access token. */
export const constantcontactAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type ConstantContactContext = CorsairPluginContext<
	typeof ConstantContactSchema,
	ConstantContactPluginOptions,
	undefined,
	typeof constantcontactAuthConfig
>;

export type ConstantContactKeyBuilderContext = KeyBuilderContext<
	ConstantContactPluginOptions,
	typeof constantcontactAuthConfig
>;

export type ConstantContactBoundEndpoints = BindEndpoints<
	typeof constantcontactEndpointsNested
>;

export type ConstantContactEndpoints = {
	[Id in keyof ConstantContactEndpointOutputs]: CorsairEndpoint<
		ConstantContactContext,
		ConstantContactEndpointInputs[Id],
		ConstantContactEndpointOutputs[Id]
	>;
};

export { constantcontactEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const constantcontactEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof constantcontactEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://authz.constantcontact.com/oauth2/default/v1/token';
const defaultScopes = [
	'contact_data',
	'campaign_data',
	'account_read',
	'account_update',
	'offline_access',
] as const;

export type BaseConstantContactPlugin<T extends ConstantContactPluginOptions> =
	CorsairPlugin<
		'constantcontact',
		typeof ConstantContactSchema,
		typeof constantcontactEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof constantcontactAuthConfig
	>;

export type InternalConstantContactPlugin =
	BaseConstantContactPlugin<ConstantContactPluginOptions>;

export type ExternalConstantContactPlugin<
	T extends ConstantContactPluginOptions,
> = BaseConstantContactPlugin<T>;

export function constantcontact<const T extends ConstantContactPluginOptions>(
	// Safe: every ConstantContactPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ConstantContactPluginOptions &
		T = {} as ConstantContactPluginOptions & T,
): ExternalConstantContactPlugin<T> {
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	};
	return {
		id: 'constantcontact',
		schema: ConstantContactSchema,
		options: options,
		hooks: options.hooks,
		endpoints: constantcontactEndpointsNested,
		webhooks: {},
		authConfig: constantcontactAuthConfig,
		oauthConfig: {
			providerName: 'Constant Contact',
			authUrl: 'https://authz.constantcontact.com/oauth2/default/v1/authorize',
			tokenUrl,
			tokenAuthMethod: 'basic',
			scopes: options.scopes ?? [...defaultScopes],
		},
		endpointMeta: constantcontactEndpointMeta,
		endpointSchemas: constantcontactEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: ConstantContactKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint') return '';
			// Core leaves ctx.authType unset without account storage: a managed
			// configuration still never falls back to options.key.
			if (ctx.authType === undefined && options.authType === 'managed') {
				// No account storage either: say the connection is missing.
				if (!(ctx as { keys?: unknown }).keys)
					throw new AuthMissingError('constantcontact', 'managed');
				return resolveManagedAccessToken(ctx, 'constantcontact');
			}
			if (ctx.authType === 'managed') {
				// Corsair's Constant Contact app issued the token; options.key
				// never stands in for it.
				return resolveManagedAccessToken(ctx, 'constantcontact');
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'constantcontact',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('constantcontact', 'api_key');
			return storedKey;
		},
	} satisfies InternalConstantContactPlugin;
}

export {
	CONSTANTCONTACT_OPERATION_IDS,
	createConstantContactOperation,
	getConstantContactInputSchema,
	getConstantContactOutputSchema,
} from './endpoints';
export type {
	ConstantContactEndpointInputs,
	ConstantContactEndpointOutputs,
	ConstantContactJsonValue,
	ConstantContactOperationId,
} from './endpoints/types';
export {
	ConstantContactEndpointInputSchemas,
	ConstantContactEndpointOutputSchemas,
} from './endpoints/types';
