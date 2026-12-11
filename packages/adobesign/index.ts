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
import type { AdobeSignBoundKeySnapshot } from './client';
import { adobesignBoundKeyMatches, tryGetStoredKey } from './client';
import {
	adobesignEndpointSchemas,
	adobesignEndpointsNested,
	adobesignEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AdobeSignEndpointInputs,
	AdobeSignEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AdobeSignSchema } from './schema';
import {
	adobesignWebhookSchemas,
	adobesignWebhooks,
	matchAdobeSignTenant,
	matchAdobeSignWebhook,
} from './webhooks';

export type AdobeSignPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An Acrobat Sign integration key or pre-issued OAuth access token. */
	key?: string;
	/** Acrobat Sign API origin for the default connection. Discovers it through baseUris when omitted. */
	apiOrigin?: string;

	hooks?: InternalAdobeSignPlugin['hooks'];
	webhookHooks?: InternalAdobeSignPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof adobesignEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const adobesignAuthConfig = {
	api_key: { account: ['webhook_id', 'app_client_id', 'api_origin'] as const },
} as const satisfies PluginAuthConfig;

export type AdobeSignContext = CorsairPluginContext<
	typeof AdobeSignSchema,
	AdobeSignPluginOptions,
	undefined,
	typeof adobesignAuthConfig
> &
	AdobeSignBoundKeySnapshot;

export type AdobeSignKeyBuilderContext = KeyBuilderContext<
	AdobeSignPluginOptions,
	typeof adobesignAuthConfig
>;

export type AdobeSignBoundEndpoints = BindEndpoints<
	typeof adobesignEndpointsNested
>;

export type AdobeSignEndpoints = {
	[Id in keyof AdobeSignEndpointOutputs]: CorsairEndpoint<
		AdobeSignContext,
		AdobeSignEndpointInputs[Id],
		AdobeSignEndpointOutputs[Id]
	>;
};

export { adobesignEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const adobesignEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof adobesignEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAdobeSignPlugin<T extends AdobeSignPluginOptions> =
	CorsairPlugin<
		'adobesign',
		typeof AdobeSignSchema,
		typeof adobesignEndpointsNested,
		typeof adobesignWebhooks,
		T,
		typeof defaultAuthType,
		typeof adobesignAuthConfig
	>;

export type InternalAdobeSignPlugin =
	BaseAdobeSignPlugin<AdobeSignPluginOptions>;

export type ExternalAdobeSignPlugin<T extends AdobeSignPluginOptions> =
	BaseAdobeSignPlugin<T>;

export function adobesign<const T extends AdobeSignPluginOptions>(
	// Safe: every AdobeSignPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AdobeSignPluginOptions & T = {} as AdobeSignPluginOptions &
		T,
): ExternalAdobeSignPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'adobesign',
		schema: AdobeSignSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: adobesignEndpointsNested,
		webhooks: adobesignWebhooks,
		webhookSchemas: adobesignWebhookSchemas,
		authConfig: adobesignAuthConfig,
		endpointMeta: adobesignEndpointMeta,
		endpointSchemas: adobesignEndpointSchemas,
		pluginWebhookMatcher: matchAdobeSignWebhook,
		pluginTenantWebhookMatcher: matchAdobeSignTenant,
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
		keyBuilder: async (ctx: AdobeSignKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [webhookId, clientId, token] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_webhook_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_app_client_id?.()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_signature?.()),
				]);
				return clientId ? JSON.stringify({ webhookId, clientId, token }) : '';
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const selectedKey =
				storedKey ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!selectedKey) throw new AuthMissingError('adobesign', 'api_key');
			Object.assign(ctx, {
				[adobesignBoundKeyMatches]: (current: string | undefined) =>
					current === selectedKey,
			});
			return selectedKey;
		},
	} satisfies InternalAdobeSignPlugin;
}

export {
	ADOBESIGN_OPERATION_IDS,
	createAdobeSignOperation,
	getAdobeSignInputSchema,
	getAdobeSignOutputSchema,
} from './endpoints';
export type {
	AdobeSignEndpointInputs,
	AdobeSignEndpointOutputs,
	AdobeSignJsonValue,
	AdobeSignOperationId,
} from './endpoints/types';
export {
	AdobeSignEndpointInputSchemas,
	AdobeSignEndpointOutputSchemas,
} from './endpoints/types';
