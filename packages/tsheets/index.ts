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
	tsheetsEndpointMeta as generatedEndpointMeta,
	tsheetsEndpointSchemas,
	tsheetsEndpointsNested,
} from './endpoints/catalog';
import type {
	TsheetsEndpointInputs,
	TsheetsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TsheetsSchema } from './schema';

const tsheetsWebhooks = {};

export type TsheetsPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** An existing QuickBooks Time access token for the default tenant. */
	key?: string;
	hooks?: InternalTsheetsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tsheetsEndpointsNested>;
};

export const tsheetsAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type TsheetsContext = CorsairPluginContext<
	typeof TsheetsSchema,
	TsheetsPluginOptions,
	undefined,
	typeof tsheetsAuthConfig
>;

export type TsheetsKeyBuilderContext = KeyBuilderContext<
	TsheetsPluginOptions,
	typeof tsheetsAuthConfig
>;

export type TsheetsBoundEndpoints = BindEndpoints<
	typeof tsheetsEndpointsNested
>;

export type TsheetsEndpoints = {
	[Id in keyof TsheetsEndpointOutputs]: CorsairEndpoint<
		TsheetsContext,
		TsheetsEndpointInputs[Id],
		TsheetsEndpointOutputs[Id]
	>;
};

export { tsheetsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const tsheetsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof tsheetsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTsheetsPlugin<T extends TsheetsPluginOptions> = CorsairPlugin<
	'tsheets',
	typeof TsheetsSchema,
	typeof tsheetsEndpointsNested,
	typeof tsheetsWebhooks,
	T,
	typeof defaultAuthType,
	typeof tsheetsAuthConfig
>;

export type InternalTsheetsPlugin = BaseTsheetsPlugin<TsheetsPluginOptions>;

export type ExternalTsheetsPlugin<T extends TsheetsPluginOptions> =
	BaseTsheetsPlugin<T>;

export function tsheets<const T extends TsheetsPluginOptions>(
	// Safe: every TsheetsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TsheetsPluginOptions & T = {} as TsheetsPluginOptions & T,
): ExternalTsheetsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'tsheets',
		schema: TsheetsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: tsheetsEndpointsNested,
		webhooks: tsheetsWebhooks,
		authConfig: tsheetsAuthConfig,
		oauthConfig: {
			providerName: 'QuickBooks Time',
			authUrl: 'https://rest.tsheets.com/api/v1/authorize',
			tokenUrl: TOKEN_URL,
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: tsheetsEndpointMeta,
		endpointSchemas: tsheetsEndpointSchemas,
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
		keyBuilder: async (ctx: TsheetsKeyBuilderContext) => {
			const local = ctx.tenantId === 'default' ? options.key : undefined;
			if (options.authType === 'api_key') {
				const stored =
					ctx.keys && ctx.authType === 'api_key'
						? await storedKey(() => ctx.keys.get_api_key())
						: undefined;
				const token = stored || local;
				if (!token?.trim()) throw new AuthMissingError('tsheets', 'api_key');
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
				throw new AuthMissingError('tsheets', 'oauth_2');
			const token = await getOAuthAccessToken(ctx, {
				plugin: 'tsheets',
				tokenUrl: TOKEN_URL,
				tokenAuthMethod: 'body',
			});
			return token.trim() || local || token;
		},
	} satisfies InternalTsheetsPlugin;
}

export {
	createTsheetsOperation,
	getTsheetsInputSchema,
	getTsheetsOutputSchema,
	TSHEETS_OPERATION_IDS,
} from './endpoints';
export type {
	TsheetsEndpointInputs,
	TsheetsEndpointOutputs,
	TsheetsJsonValue,
	TsheetsOperationId,
} from './endpoints/types';
export {
	TsheetsEndpointInputSchemas,
	TsheetsEndpointOutputSchemas,
} from './endpoints/types';
