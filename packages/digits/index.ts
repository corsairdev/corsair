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
import { tryGetStoredKey } from './client';
import {
	digitsEndpointSchemas,
	digitsEndpointsNested,
	digitsEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DigitsEndpointInputs,
	DigitsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DigitsSchema } from './schema';
import {
	digitsTenantMatcher,
	digitsWebhookMatcher,
	digitsWebhookSchemas,
	digitsWebhooks,
} from './webhooks';
import { guardDigitsHooks } from './webhooks/guard-hooks';

export type DigitsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Digits service-account secret. Configure the client ID as well, or supply an existing bearer token. */
	key?: string;
	/** Client ID for a Digits service account or an installed OAuth app. */
	clientId?: string;
	/** Refresh token from the documented JSON authorization-code exchange. */
	refreshToken?: string;
	webhookSecret?: string;
	webhookEntityId?: string;
	webhookHooks?: InternalDigitsPlugin['webhookHooks'];
	hooks?: InternalDigitsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof digitsEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const digitsAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'refresh_token',
			'webhook_secret',
			'webhook_entity_id',
		],
	},
} as const satisfies PluginAuthConfig;

export type DigitsContext = CorsairPluginContext<
	typeof DigitsSchema,
	DigitsPluginOptions,
	undefined,
	typeof digitsAuthConfig
>;

export type DigitsKeyBuilderContext = KeyBuilderContext<
	DigitsPluginOptions,
	typeof digitsAuthConfig
>;

export type DigitsBoundEndpoints = BindEndpoints<typeof digitsEndpointsNested>;

export type DigitsEndpoints = {
	[Id in keyof DigitsEndpointOutputs]: CorsairEndpoint<
		DigitsContext,
		DigitsEndpointInputs[Id],
		DigitsEndpointOutputs[Id]
	>;
};

export { digitsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const digitsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof digitsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDigitsPlugin<T extends DigitsPluginOptions> = CorsairPlugin<
	'digits',
	typeof DigitsSchema,
	typeof digitsEndpointsNested,
	typeof digitsWebhooks,
	T,
	typeof defaultAuthType,
	typeof digitsAuthConfig
>;

export type InternalDigitsPlugin = BaseDigitsPlugin<DigitsPluginOptions>;

export type ExternalDigitsPlugin<T extends DigitsPluginOptions> =
	BaseDigitsPlugin<T>;

export function digits<const T extends DigitsPluginOptions>(
	// Safe: every DigitsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DigitsPluginOptions & T = {} as DigitsPluginOptions & T,
): ExternalDigitsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'digits',
		schema: DigitsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: digitsEndpointsNested,
		webhooks: digitsWebhooks,
		webhookSchemas: digitsWebhookSchemas,
		webhookHooks: guardDigitsHooks(options.webhookHooks),
		authConfig: digitsAuthConfig,
		endpointMeta: digitsEndpointMeta,
		endpointSchemas: digitsEndpointSchemas,
		pluginWebhookMatcher: digitsWebhookMatcher,
		pluginTenantWebhookMatcher: digitsTenantMatcher,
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
		keyBuilder: async (ctx: DigitsKeyBuilderContext, source) => {
			const isDefault = ctx.tenantId === 'default';
			if (source === 'webhook') {
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_secret?.())) ??
					(isDefault ? options.webhookSecret : undefined) ??
					''
				);
			}
			const [storedKey, storedClientId, storedRefresh] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
				tryGetStoredKey(() => ctx.keys?.get_refresh_token?.()),
			]);
			const key = storedKey ?? (isDefault ? options.key : undefined);
			const clientId =
				storedClientId ?? (isDefault ? options.clientId : undefined);
			const refreshToken =
				storedRefresh ?? (isDefault ? options.refreshToken : undefined);
			if (!key || (refreshToken && !clientId))
				throw new AuthMissingError('digits', 'api_key');
			return clientId
				? JSON.stringify({ clientId, secret: key, refreshToken })
				: key;
		},
	} satisfies InternalDigitsPlugin;
}

export {
	createDigitsOperation,
	DIGITS_OPERATION_IDS,
	getDigitsInputSchema,
	getDigitsOutputSchema,
} from './endpoints';
export type {
	DigitsEndpointInputs,
	DigitsEndpointOutputs,
	DigitsJsonValue,
	DigitsOperationId,
} from './endpoints/types';
export {
	DigitsEndpointInputSchemas,
	DigitsEndpointOutputSchemas,
} from './endpoints/types';
