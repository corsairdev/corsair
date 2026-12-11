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
import { NMBRS_TOKEN_URL, storedKey } from './client.js';
import {
	nmbrsEndpointMeta as generatedEndpointMeta,
	nmbrsEndpointSchemas,
	nmbrsEndpointsNested,
} from './endpoints/catalog.js';
import type {
	NmbrsEndpointInputs,
	NmbrsEndpointOutputs,
} from './endpoints/types.js';
import { errorHandlers } from './error-handlers.js';
import { NmbrsSchema } from './schema';

// The structural validator checks the source import. The declaration uses an ESM path.
type NmbrsDatabaseSchema = typeof import('./schema/index.js').NmbrsSchema;
export type NmbrsPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** The OAuth access token for a local default connection. It expires without a refresh token. */
	accessToken?: string;
	/** The Nmbrs Developer Portal product subscription key for the default tenant. */
	subscriptionKey?: string;
	hooks?: InternalNmbrsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nmbrsEndpointsNested>;
};

export const nmbrsAuthConfig = {
	oauth_2: {
		account: ['subscription_key'] as const,
	},
} as const satisfies PluginAuthConfig;

export type NmbrsContext = CorsairPluginContext<
	NmbrsDatabaseSchema,
	NmbrsPluginOptions,
	undefined,
	typeof nmbrsAuthConfig
>;

export type NmbrsKeyBuilderContext = KeyBuilderContext<
	NmbrsPluginOptions,
	typeof nmbrsAuthConfig
>;

export type NmbrsBoundEndpoints = BindEndpoints<typeof nmbrsEndpointsNested>;

export type NmbrsEndpoints = {
	[Id in keyof NmbrsEndpointOutputs]: CorsairEndpoint<
		NmbrsContext,
		NmbrsEndpointInputs[Id],
		NmbrsEndpointOutputs[Id]
	>;
};

export { nmbrsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const nmbrsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof nmbrsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseNmbrsPlugin<T extends NmbrsPluginOptions> = CorsairPlugin<
	'nmbrs',
	NmbrsDatabaseSchema,
	typeof nmbrsEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof nmbrsAuthConfig
>;

export type InternalNmbrsPlugin = BaseNmbrsPlugin<NmbrsPluginOptions>;

export type ExternalNmbrsPlugin<T extends NmbrsPluginOptions> =
	BaseNmbrsPlugin<T>;

export function nmbrs<const T extends NmbrsPluginOptions>(
	// Safe: every NmbrsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: NmbrsPluginOptions & T = {} as NmbrsPluginOptions & T,
): ExternalNmbrsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'nmbrs',
		schema: NmbrsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: nmbrsEndpointsNested,
		webhooks: {},
		authConfig: nmbrsAuthConfig,
		oauthConfig: {
			providerName: 'Nmbrs',
			authUrl: 'https://identityservice.nmbrs.com/connect/authorize',
			tokenUrl: NMBRS_TOKEN_URL,
			scopes: [
				'company.info',
				'company.info.read',
				'company.leave.read',
				'company.payrollsettings.read',
				'debtor.info.read',
				'employee.bankaccount',
				'employee.bankaccount.read',
				'employee.document',
				'employee.employment',
				'employee.employment.read',
				'employee.info',
				'employee.info.read',
				'employee.leave',
				'employee.orgstructure',
				'employee.payment',
				'employee.payment.read',
				'employee.payrollsettings',
				'offline_access',
				'user.info.read',
			],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: nmbrsEndpointMeta,
		endpointSchemas: nmbrsEndpointSchemas,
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
		keyBuilder: async (ctx: NmbrsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const [savedToken, savedRefresh, savedSubscription] = await Promise.all([
				storedKey(() => ctx.keys?.get_access_token()),
				storedKey(() => ctx.keys?.get_refresh_token()),
				storedKey(() => ctx.keys?.get_subscription_key()),
			]);
			const subscription = savedSubscription ?? local?.subscriptionKey?.trim();
			if (!subscription)
				throw new Error('Set the Nmbrs subscription key on this connection');
			const encode = (token: string) => JSON.stringify([token, subscription]);
			if (ctx.keys && savedRefresh) {
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'nmbrs',
					tokenUrl: NMBRS_TOKEN_URL,
					tokenAuthMethod: 'body',
				});
				const refreshable = ctx as NmbrsKeyBuilderContext & {
					_refreshAuth?: () => Promise<string>;
				};
				const refresh = refreshable._refreshAuth;
				if (refresh)
					refreshable._refreshAuth = async () => encode(await refresh());
				return encode(token);
			}
			const token = savedToken ?? local?.accessToken?.trim();
			if (!token) throw new AuthMissingError('nmbrs', 'oauth_2');
			return encode(token);
		},
	} satisfies InternalNmbrsPlugin;
}

export {
	createNmbrsOperation,
	getNmbrsInputSchema,
	getNmbrsOutputSchema,
	NMBRS_OPERATION_IDS,
} from './endpoints/index.js';
export type {
	NmbrsEndpointInputs,
	NmbrsEndpointOutputs,
	NmbrsJsonValue,
	NmbrsOperationId,
} from './endpoints/types.js';
export {
	NmbrsEndpointInputSchemas,
	NmbrsEndpointOutputSchemas,
} from './endpoints/types.js';
