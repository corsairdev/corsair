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
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import {
	microsoftbookingsEndpointMeta as generatedEndpointMeta,
	microsoftbookingsEndpointSchemas,
	microsoftbookingsEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftBookingsEndpointInputs,
	MicrosoftBookingsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftBookingsSchema } from './schema';

export type MicrosoftBookingsPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for a short-lived run. */
	key?: string;
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalMicrosoftBookingsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof microsoftbookingsEndpointsNested
	>;
};

export const microsoftbookingsAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type MicrosoftBookingsContext = CorsairPluginContext<
	typeof MicrosoftBookingsSchema,
	MicrosoftBookingsPluginOptions,
	undefined,
	typeof microsoftbookingsAuthConfig
>;

export type MicrosoftBookingsKeyBuilderContext = KeyBuilderContext<
	MicrosoftBookingsPluginOptions,
	typeof microsoftbookingsAuthConfig
>;

export type MicrosoftBookingsBoundEndpoints = BindEndpoints<
	typeof microsoftbookingsEndpointsNested
>;

export type MicrosoftBookingsEndpoints = {
	[Id in keyof MicrosoftBookingsEndpointOutputs]: CorsairEndpoint<
		MicrosoftBookingsContext,
		MicrosoftBookingsEndpointInputs[Id],
		MicrosoftBookingsEndpointOutputs[Id]
	>;
};

export { microsoftbookingsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsoftbookingsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftbookingsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BaseMicrosoftBookingsPlugin<
	T extends MicrosoftBookingsPluginOptions,
> = CorsairPlugin<
	'microsoftbookings',
	typeof MicrosoftBookingsSchema,
	typeof microsoftbookingsEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof microsoftbookingsAuthConfig
>;

export type InternalMicrosoftBookingsPlugin =
	BaseMicrosoftBookingsPlugin<MicrosoftBookingsPluginOptions>;

export type ExternalMicrosoftBookingsPlugin<
	T extends MicrosoftBookingsPluginOptions,
> = BaseMicrosoftBookingsPlugin<T>;

export function microsoftbookings<
	const T extends MicrosoftBookingsPluginOptions,
>(
	// Safe: every MicrosoftBookingsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftBookingsPluginOptions &
		T = {} as MicrosoftBookingsPluginOptions & T,
): ExternalMicrosoftBookingsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'microsoftbookings',
		schema: MicrosoftBookingsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftbookingsEndpointsNested,
		webhooks: {},
		authConfig: microsoftbookingsAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: ['offline_access', 'Bookings.Manage.All'],
		},
		endpointMeta: microsoftbookingsEndpointMeta,
		endpointSchemas: microsoftbookingsEndpointSchemas,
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
		keyBuilder: async (ctx: MicrosoftBookingsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'microsoftbookings',
					tokenUrl,
				});
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'microsoftbookings',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError('microsoftbookings', ctx.authType);
		},
	} satisfies InternalMicrosoftBookingsPlugin;
}

export {
	createMicrosoftBookingsOperation,
	getMicrosoftBookingsInputSchema,
	getMicrosoftBookingsOutputSchema,
	MICROSOFTBOOKINGS_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftBookingsEndpointInputs,
	MicrosoftBookingsEndpointOutputs,
	MicrosoftBookingsJsonValue,
	MicrosoftBookingsOperationId,
} from './endpoints/types';
export {
	MicrosoftBookingsEndpointInputSchemas,
	MicrosoftBookingsEndpointOutputSchemas,
} from './endpoints/types';
