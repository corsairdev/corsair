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
import { AuthMissingError, getHeader, getOAuthAccessToken } from 'corsair/core';
import type { SignNowAuthOptions } from './auth';
import {
	environmentFor,
	requestEnvironment,
	signNowOAuthOptions,
	signNowTokenUrl,
	signnowAccountFields,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	signnowEndpointMeta as generatedEndpointMeta,
	signnowEndpointSchemas,
	signnowEndpointsNested,
} from './endpoints/catalog';
import type {
	SignNowEndpointInputs,
	SignNowEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SignNowSchema } from './schema';
import {
	matchSignNowTenant,
	signNowWebhookSchemas,
	signNowWebhooks,
} from './webhooks';

export { getSignNowOAuthConfig } from './auth';

export type SignNowPluginOptions = SignNowAuthOptions & {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Application token for the SDK's default-tenant consent flow. */
	appAccessToken?: string;
	webhookHooks?: InternalSignNowPlugin['webhookHooks'];
	/** SignNow OAuth access token for manual testing. */
	key?: string;
	hooks?: InternalSignNowPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof signnowEndpointsNested>;
};

/**
 * One API key per connected account. SignNow uses its production or evaluation API based on the connected account so the account stores it
 * beside the key (auth.ts reads it).
 */
export const signnowAuthConfig = {
	api_key: { account: signnowAccountFields },
	oauth_2: { account: signnowAccountFields },
} as const satisfies PluginAuthConfig;

export type SignNowContext = CorsairPluginContext<
	typeof SignNowSchema,
	SignNowPluginOptions,
	undefined,
	typeof signnowAuthConfig
>;

export type SignNowKeyBuilderContext = KeyBuilderContext<
	SignNowPluginOptions,
	typeof signnowAuthConfig
>;

export type SignNowBoundEndpoints = BindEndpoints<
	typeof signnowEndpointsNested
>;

export type SignNowEndpoints = {
	[Id in keyof SignNowEndpointOutputs]: CorsairEndpoint<
		SignNowContext,
		SignNowEndpointInputs[Id],
		SignNowEndpointOutputs[Id]
	>;
};

export { signnowEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const signnowEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof signnowEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseSignNowPlugin<T extends SignNowPluginOptions> = CorsairPlugin<
	'signnow',
	typeof SignNowSchema,
	typeof signnowEndpointsNested,
	typeof signNowWebhooks,
	T,
	typeof defaultAuthType,
	typeof signnowAuthConfig
>;

export type InternalSignNowPlugin = BaseSignNowPlugin<SignNowPluginOptions>;

export type ExternalSignNowPlugin<T extends SignNowPluginOptions> =
	BaseSignNowPlugin<T>;

export function signnow<const T extends SignNowPluginOptions>(
	// Safe: every SignNowPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SignNowPluginOptions & T = {} as SignNowPluginOptions & T,
): ExternalSignNowPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'signnow',
		schema: SignNowSchema,
		options: options,
		hooks: options.hooks,
		endpoints: signnowEndpointsNested,
		webhooks: signNowWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: signNowWebhookSchemas,
		oauthConfig: options.appAccessToken
			? signNowOAuthOptions(
					options.environment ?? 'production',
					options.appAccessToken,
				)
			: undefined,
		authConfig: signnowAuthConfig,
		endpointMeta: signnowEndpointMeta,
		endpointSchemas: signnowEndpointSchemas,
		pluginWebhookMatcher: (request) =>
			Boolean(getHeader(request.headers, 'x-signnow-signature')) &&
			matchSignNowTenant(request) !== null,
		pluginTenantWebhookMatcher: matchSignNowTenant,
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
		keyBuilder: async (ctx: SignNowKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const configured =
					ctx.tenantId === 'default' ? options.webhookSecret : undefined;
				return (
					configured ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			const useOption = ctx.tenantId === 'default' && options.key;
			const [environment, storedKey] = await Promise.all([
				environmentFor(useOption ? { options } : ctx),
				ctx.authType === 'api_key' && !useOption
					? tryGetStoredKey(() => ctx.keys?.get_api_key())
					: undefined,
			]);
			Object.assign(ctx, { [requestEnvironment]: environment });
			if (useOption) return useOption;
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'signnow',
					tokenUrl: signNowTokenUrl(environment),
					tokenAuthMethod: 'basic',
				});
			}
			if (!storedKey) throw new AuthMissingError('signnow', 'api_key');
			return storedKey;
		},
	} satisfies InternalSignNowPlugin;
}

export {
	createSignNowOperation,
	getSignNowInputSchema,
	getSignNowOutputSchema,
	SIGNNOW_OPERATION_IDS,
} from './endpoints';
export type {
	SignNowEndpointInputs,
	SignNowEndpointOutputs,
	SignNowJsonValue,
	SignNowOperationId,
} from './endpoints/types';
export {
	SignNowEndpointInputSchemas,
	SignNowEndpointOutputSchemas,
} from './endpoints/types';
