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
	myobEndpointMeta as generatedEndpointMeta,
	myobEndpointSchemas,
	myobEndpointsNested,
} from './endpoints/catalog';
import type {
	MyobEndpointInputs,
	MyobEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MyobSchema } from './schema';

export type MyobPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** MYOB OAuth access token. */
	key?: string;
	/** Application API key. The connected integration's client_id is used when omitted. */
	clientId?: string;
	hooks?: InternalMyobPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof myobEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const myobAuthConfig = {
	oauth_2: { account: ['company_file_token', 'myob_client_id'] },
} as const satisfies PluginAuthConfig;

export type MyobContext = CorsairPluginContext<
	typeof MyobSchema,
	MyobPluginOptions,
	undefined,
	typeof myobAuthConfig
>;

export type MyobKeyBuilderContext = KeyBuilderContext<
	MyobPluginOptions,
	typeof myobAuthConfig
>;

export type MyobBoundEndpoints = BindEndpoints<typeof myobEndpointsNested>;

export type MyobEndpoints = {
	[Id in keyof MyobEndpointOutputs]: CorsairEndpoint<
		MyobContext,
		MyobEndpointInputs[Id],
		MyobEndpointOutputs[Id]
	>;
};

export { myobEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const myobEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof myobEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseMyobPlugin<T extends MyobPluginOptions> = CorsairPlugin<
	'myob',
	typeof MyobSchema,
	typeof myobEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof myobAuthConfig
>;

export type InternalMyobPlugin = BaseMyobPlugin<MyobPluginOptions>;

export type ExternalMyobPlugin<T extends MyobPluginOptions> = BaseMyobPlugin<T>;

export function myob<const T extends MyobPluginOptions>(
	// Safe: every MyobPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MyobPluginOptions & T = {} as MyobPluginOptions & T,
): ExternalMyobPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'myob',
		schema: MyobSchema,
		options: options,
		hooks: options.hooks,
		endpoints: myobEndpointsNested,
		webhooks: {},
		authConfig: myobAuthConfig,
		oauthConfig: {
			providerName: 'MYOB',
			authUrl: 'https://secure.myob.com/oauth2/account/authorize',
			tokenUrl: 'https://secure.myob.com/oauth2/v1/authorize',
			tokenAuthMethod: 'body',
			authParams: { prompt: 'consent' },
			requiresRegisteredRedirect: true,
			scopes: [
				[
					'sme-company-file',
					'sme-contacts-customer',
					'sme-contacts-supplier',
					'sme-general-ledger',
					'sme-inventory',
					'sme-sales',
					'sme-purchases',
				].join(' '),
			],
		},
		endpointMeta: myobEndpointMeta,
		endpointSchemas: myobEndpointSchemas,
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
		keyBuilder: async (ctx: MyobKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedToken = await tryGetStoredKey(() =>
				ctx.keys?.get_access_token?.(),
			);
			const refreshToken = await tryGetStoredKey(() =>
				ctx.keys?.get_refresh_token?.(),
			);
			if (!refreshToken) {
				if (storedToken) {
					const expiresAt = await tryGetStoredKey(() =>
						ctx.keys?.get_expires_at?.(),
					);
					if (!expiresAt || Number(expiresAt) > Date.now() / 1000)
						return storedToken;
					throw new AuthMissingError('myob', 'oauth_2');
				}
				const key =
					(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
				if (key) return key;
				throw new AuthMissingError('myob', 'oauth_2');
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'myob',
				tokenUrl: 'https://secure.myob.com/oauth2/v1/authorize',
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalMyobPlugin;
}

export {
	createMyobOperation,
	getMyobInputSchema,
	getMyobOutputSchema,
	MYOB_OPERATION_IDS,
} from './endpoints';
export type {
	MyobEndpointInputs,
	MyobEndpointOutputs,
	MyobJsonValue,
	MyobOperationId,
} from './endpoints/types';
export {
	MyobEndpointInputSchemas,
	MyobEndpointOutputSchemas,
} from './endpoints/types';
