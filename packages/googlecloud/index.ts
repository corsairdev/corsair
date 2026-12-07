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
import {
	GOOGLE_TOKEN_URL,
	GOOGLECLOUD_SCOPES,
	tryGetStoredKey,
} from './client';
import {
	googlecloudEndpointMeta as generatedEndpointMeta,
	googlecloudEndpointSchemas,
	googlecloudEndpointsNested,
} from './endpoints/catalog';
import type {
	GoogleCloudEndpointInputs,
	GoogleCloudEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GoogleCloudSchema } from './schema';

export type GoogleCloudPluginOptions = {
	/**
	 * `oauth_2`: the person signs in with Google (scope cloud-platform) and the
	 * calls run with their access. `api_key`: a service account's JSON key.
	 */
	authType?: PickAuth<'oauth_2' | 'api_key'>;
	/**
	 * A service account's JSON key (Cloud console > IAM & Admin > Service
	 * accounts > Keys > Add key > JSON), as the whole JSON text. The plugin
	 * signs a JWT with it and trades it for a Google access token. An OAuth
	 * access token (`ya29...`) works too, until it expires.
	 */
	key?: string;
	/**
	 * A project to bill API quota to (`x-goog-user-project`). Service Usage,
	 * Billing Budgets and a few other APIs ask for one when the calls run with
	 * a person's token rather than a service account's.
	 */
	quotaProject?: string;
	hooks?: InternalGoogleCloudPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof googlecloudEndpointsNested>;
};

// Projects, locations and resources are per-call inputs (full resource names
// or `project`); one sign-in or service account can reach every project it
// is granted.
export const googlecloudAuthConfig = {
	oauth_2: {},
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GoogleCloudContext = CorsairPluginContext<
	typeof GoogleCloudSchema,
	GoogleCloudPluginOptions,
	undefined,
	typeof googlecloudAuthConfig
>;

export type GoogleCloudKeyBuilderContext = KeyBuilderContext<
	GoogleCloudPluginOptions,
	typeof googlecloudAuthConfig
>;

export type GoogleCloudBoundEndpoints = BindEndpoints<
	typeof googlecloudEndpointsNested
>;

export type GoogleCloudEndpoints = {
	[Id in keyof GoogleCloudEndpointOutputs]: CorsairEndpoint<
		GoogleCloudContext,
		GoogleCloudEndpointInputs[Id],
		GoogleCloudEndpointOutputs[Id]
	>;
};

export { googlecloudEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const googlecloudEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof googlecloudEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseGoogleCloudPlugin<T extends GoogleCloudPluginOptions> =
	CorsairPlugin<
		'googlecloud',
		typeof GoogleCloudSchema,
		typeof googlecloudEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof googlecloudAuthConfig
	>;

export type InternalGoogleCloudPlugin =
	BaseGoogleCloudPlugin<GoogleCloudPluginOptions>;

export type ExternalGoogleCloudPlugin<T extends GoogleCloudPluginOptions> =
	BaseGoogleCloudPlugin<T>;

export function googlecloud<const T extends GoogleCloudPluginOptions>(
	// Safe: every GoogleCloudPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GoogleCloudPluginOptions &
		T = {} as GoogleCloudPluginOptions & T,
): ExternalGoogleCloudPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'googlecloud',
		authConfig: googlecloudAuthConfig,
		schema: GoogleCloudSchema,
		options: options,
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl: GOOGLE_TOKEN_URL,
			scopes: [...GOOGLECLOUD_SCOPES],
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		hooks: options.hooks,
		endpoints: googlecloudEndpointsNested,
		webhooks: {},
		endpointMeta: googlecloudEndpointMeta,
		endpointSchemas: googlecloudEndpointSchemas,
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
		keyBuilder: async (ctx: GoogleCloudKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (ctx.authType === 'oauth_2') {
				// The person's Google access token, refreshed by core (or Hub).
				return getOAuthAccessToken(ctx, {
					plugin: 'googlecloud',
					tokenUrl: GOOGLE_TOKEN_URL,
				});
			}
			const key = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			if (!key) throw new AuthMissingError('googlecloud', 'api_key');
			return key;
		},
	} satisfies InternalGoogleCloudPlugin;
}

export type { GoogleCloudRequest, GoogleCloudServiceAccount } from './client';
export {
	clearGoogleCloudTokenCache,
	parseGoogleCloudKey,
	serviceAccountAssertion,
} from './client';
export {
	createGoogleCloudOperation,
	GOOGLECLOUD_OPERATION_IDS,
	getGoogleCloudInputSchema,
	getGoogleCloudOutputSchema,
} from './endpoints';
export type {
	GoogleCloudEndpointInputs,
	GoogleCloudEndpointOutputs,
	GoogleCloudJsonValue,
	GoogleCloudOperationId,
} from './endpoints/types';
export {
	GoogleCloudEndpointInputSchemas,
	GoogleCloudEndpointOutputSchemas,
} from './endpoints/types';
