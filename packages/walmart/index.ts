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
import { AuthMissingError } from 'corsair/core';
import { createTokenResolver } from './auth';
import { encodeCredential, tryGetStoredKey } from './client';
import {
	walmartEndpointMeta as generatedEndpointMeta,
	walmartEndpointSchemas,
	walmartEndpointsNested,
} from './endpoints/catalog';
import type {
	WalmartEndpointInputs,
	WalmartEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WalmartSchema } from './schema';
import {
	walmartTenantMatch,
	walmartWebhookSchemas,
	walmartWebhooks,
} from './webhooks';

export type WalmartPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Marketplace client ID for a registered seller application. */
	clientId?: string;
	/** Marketplace client secret. */
	clientSecret?: string;
	/** Existing Marketplace OAuth access token. */
	accessToken?: string;
	/** Use the US Marketplace dynamic sandbox. */
	sandbox?: boolean;
	/** Consumer Channel Type supplied during onboarding, if assigned. */
	channelType?: string;
	/** The default seller's webhook signing key and partner ID. */
	webhookSecret?: string;
	webhookPartnerId?: string;
	hooks?: InternalWalmartPlugin['hooks'];
	webhookHooks?: InternalWalmartPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof walmartEndpointsNested>;
};

/** One API key per connected account, sent in the `WM_SEC.ACCESS_TOKEN` header. */
export const walmartAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'access_token',
			'sandbox',
			'channel_type',
			'webhook_partner_id',
		],
	},
} as const satisfies PluginAuthConfig;

export type WalmartContext = CorsairPluginContext<
	typeof WalmartSchema,
	WalmartPluginOptions,
	undefined,
	typeof walmartAuthConfig
>;

export type WalmartKeyBuilderContext = KeyBuilderContext<
	WalmartPluginOptions,
	typeof walmartAuthConfig
>;

export type WalmartBoundEndpoints = BindEndpoints<
	typeof walmartEndpointsNested
>;

export type WalmartEndpoints = {
	[Id in keyof WalmartEndpointOutputs]: CorsairEndpoint<
		WalmartContext,
		WalmartEndpointInputs[Id],
		WalmartEndpointOutputs[Id]
	>;
};

export { walmartEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const walmartEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof walmartEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseWalmartPlugin<T extends WalmartPluginOptions> = CorsairPlugin<
	'walmart',
	typeof WalmartSchema,
	typeof walmartEndpointsNested,
	typeof walmartWebhooks,
	T,
	typeof defaultAuthType,
	typeof walmartAuthConfig
>;

export type InternalWalmartPlugin = BaseWalmartPlugin<WalmartPluginOptions>;

export type ExternalWalmartPlugin<T extends WalmartPluginOptions> =
	BaseWalmartPlugin<T>;

export function walmart<const T extends WalmartPluginOptions>(
	// Safe: every WalmartPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: WalmartPluginOptions & T = {} as WalmartPluginOptions & T,
): ExternalWalmartPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const getAccessToken = createTokenResolver();
	return {
		id: 'walmart',
		schema: WalmartSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: walmartEndpointsNested,
		webhooks: walmartWebhooks,
		webhookSchemas: walmartWebhookSchemas,
		authConfig: walmartAuthConfig,
		endpointMeta: walmartEndpointMeta,
		endpointSchemas: walmartEndpointSchemas,
		pluginWebhookMatcher: (request) =>
			Object.keys(request.headers).some(
				(name) => name.toLowerCase() === 'x-corsair-walmart-signature',
			),
		pluginTenantWebhookMatcher: walmartTenantMatch,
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
		keyBuilder: async (ctx: WalmartKeyBuilderContext, source) => {
			const useOptions = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const storedSecret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return (
					storedSecret || (useOptions ? options.webhookSecret : undefined) || ''
				);
			}
			const [storedClientId, clientSecret, token, sandboxFlag, channelType] =
				await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
					tryGetStoredKey(() => ctx.keys?.get_access_token?.()),
					tryGetStoredKey(() => ctx.keys?.get_sandbox?.()),
					tryGetStoredKey(() => ctx.keys?.get_channel_type?.()),
				]);
			const sandbox =
				sandboxFlag === undefined
					? useOptions
						? options.sandbox
						: undefined
					: sandboxFlag === 'true';
			const channel =
				channelType ?? (useOptions ? options.channelType : undefined);
			const credential = { sandbox, channelType: channel };
			if (token) return encodeCredential({ accessToken: token, ...credential });
			const clientId =
				storedClientId ?? (useOptions ? options.clientId : undefined);
			if (clientId && clientSecret) {
				const accessToken = await getAccessToken(
					ctx.tenantId,
					clientId,
					clientSecret,
					sandbox,
					channel,
				);
				return encodeCredential({ accessToken, ...credential });
			}
			if (useOptions && options.accessToken)
				return encodeCredential({
					accessToken: options.accessToken,
					...credential,
				});
			if (useOptions && clientId && options.clientSecret) {
				const accessToken = await getAccessToken(
					ctx.tenantId,
					clientId,
					options.clientSecret,
					sandbox,
					channel,
				);
				return encodeCredential({ accessToken, ...credential });
			}
			throw new AuthMissingError('walmart', 'api_key');
		},
	} satisfies InternalWalmartPlugin;
}

export {
	createWalmartOperation,
	getWalmartInputSchema,
	getWalmartOutputSchema,
	WALMART_OPERATION_IDS,
} from './endpoints';
export type {
	WalmartEndpointInputs,
	WalmartEndpointOutputs,
	WalmartJsonValue,
	WalmartOperationId,
} from './endpoints/types';
export {
	WalmartEndpointInputSchemas,
	WalmartEndpointOutputSchemas,
} from './endpoints/types';
