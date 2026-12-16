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
	sageaccountingEndpointMeta as generatedEndpointMeta,
	sageaccountingEndpointSchemas,
	sageaccountingEndpointsNested,
} from './endpoints/catalog';
import type {
	SageAccountingEndpointInputs,
	SageAccountingEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SageAccountingSchema } from './schema';

export type SageAccountingPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** Sage Accounting OAuth access token. */
	key?: string;
	/** Business selection for the default tenant. */
	businessId?: string;
	hooks?: InternalSageAccountingPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sageaccountingEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const sageaccountingAuthConfig = {
	oauth_2: { account: ['business_id'] },
} as const satisfies PluginAuthConfig;

export type SageAccountingContext = CorsairPluginContext<
	typeof SageAccountingSchema,
	SageAccountingPluginOptions,
	undefined,
	typeof sageaccountingAuthConfig
>;

export type SageAccountingKeyBuilderContext = KeyBuilderContext<
	SageAccountingPluginOptions,
	typeof sageaccountingAuthConfig
>;

export type SageAccountingBoundEndpoints = BindEndpoints<
	typeof sageaccountingEndpointsNested
>;

export type SageAccountingEndpoints = {
	[Id in keyof SageAccountingEndpointOutputs]: CorsairEndpoint<
		SageAccountingContext,
		SageAccountingEndpointInputs[Id],
		SageAccountingEndpointOutputs[Id]
	>;
};

export { sageaccountingEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sageaccountingEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sageaccountingEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseSageAccountingPlugin<T extends SageAccountingPluginOptions> =
	CorsairPlugin<
		'sageaccounting',
		typeof SageAccountingSchema,
		typeof sageaccountingEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof sageaccountingAuthConfig
	>;

export type InternalSageAccountingPlugin =
	BaseSageAccountingPlugin<SageAccountingPluginOptions>;

export type ExternalSageAccountingPlugin<
	T extends SageAccountingPluginOptions,
> = BaseSageAccountingPlugin<T>;

export function sageaccounting<const T extends SageAccountingPluginOptions>(
	// Safe: every SageAccountingPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SageAccountingPluginOptions &
		T = {} as SageAccountingPluginOptions & T,
): ExternalSageAccountingPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sageaccounting',
		schema: SageAccountingSchema,
		options: options,
		hooks: options.hooks,
		endpoints: sageaccountingEndpointsNested,
		webhooks: {},
		authConfig: sageaccountingAuthConfig,
		oauthConfig: {
			providerName: 'Sage Accounting',
			authUrl: 'https://www.sageone.com/oauth2/auth/central',
			authParams: { filter: 'apiv3.1' },
			tokenUrl: 'https://oauth.accounting.sage.com/token',
			requiresRegisteredRedirect: true,
			scopes: [],
		},
		endpointMeta: sageaccountingEndpointMeta,
		endpointSchemas: sageaccountingEndpointSchemas,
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
		keyBuilder: async (ctx: SageAccountingKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() =>
				ctx.keys?.get_access_token?.(),
			);
			const refresh = await tryGetStoredKey(() =>
				ctx.keys?.get_refresh_token?.(),
			);
			if (refresh)
				return getOAuthAccessToken(ctx, {
					plugin: 'sageaccounting',
					tokenUrl: 'https://oauth.accounting.sage.com/token',
				});
			if (stored) {
				const expires = await tryGetStoredKey(() =>
					ctx.keys?.get_expires_at?.(),
				);
				if (!expires || Number(expires) > Date.now() / 1000) return stored;
			}
			const fallback = ctx.tenantId === 'default' ? options.key : undefined;
			if (fallback) return fallback;
			throw new AuthMissingError('sageaccounting', 'oauth_2');
		},
	} satisfies InternalSageAccountingPlugin;
}

export {
	createSageAccountingOperation,
	getSageAccountingInputSchema,
	getSageAccountingOutputSchema,
	SAGEACCOUNTING_OPERATION_IDS,
} from './endpoints';
export type {
	SageAccountingEndpointInputs,
	SageAccountingEndpointOutputs,
	SageAccountingJsonValue,
	SageAccountingOperationId,
} from './endpoints/types';
export {
	SageAccountingEndpointInputSchemas,
	SageAccountingEndpointOutputSchemas,
} from './endpoints/types';
