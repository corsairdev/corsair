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
	fishaudioEndpointSchemas,
	fishaudioEndpointsNested,
	fishaudioEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FishaudioEndpointInputs,
	FishaudioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FishaudioSchema } from './schema';
import {
	fishaudioWebhookSchemas,
	fishaudioWebhooksNested,
	matchFishaudioTenant,
	matchFishaudioWebhook,
} from './webhooks';

export type FishaudioPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a Fish Audio API key in the developer dashboard. */
	key?: string;
	hooks?: InternalFishaudioPlugin['hooks'];
	webhookHooks?: InternalFishaudioPlugin['webhookHooks'];
	/** HMAC secret for webhook deliveries to the default tenant. */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fishaudioEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const fishaudioAuthConfig = {
	api_key: { account: ['fish_agent_id'] as const },
} as const satisfies PluginAuthConfig;

export type FishaudioContext = CorsairPluginContext<
	typeof FishaudioSchema,
	FishaudioPluginOptions,
	undefined,
	typeof fishaudioAuthConfig
>;

export type FishaudioKeyBuilderContext = KeyBuilderContext<
	FishaudioPluginOptions,
	typeof fishaudioAuthConfig
>;

export type FishaudioBoundEndpoints = BindEndpoints<
	typeof fishaudioEndpointsNested
>;

export type FishaudioEndpoints = {
	[Id in keyof FishaudioEndpointOutputs]: CorsairEndpoint<
		FishaudioContext,
		FishaudioEndpointInputs[Id],
		FishaudioEndpointOutputs[Id]
	>;
};

export { fishaudioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fishaudioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fishaudioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFishaudioPlugin<T extends FishaudioPluginOptions> =
	CorsairPlugin<
		'fishaudio',
		typeof FishaudioSchema,
		typeof fishaudioEndpointsNested,
		typeof fishaudioWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof fishaudioAuthConfig
	>;

export type InternalFishaudioPlugin =
	BaseFishaudioPlugin<FishaudioPluginOptions>;

export type ExternalFishaudioPlugin<T extends FishaudioPluginOptions> =
	BaseFishaudioPlugin<T>;

export function fishaudio<const T extends FishaudioPluginOptions>(
	// Safe: every FishaudioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FishaudioPluginOptions & T = {} as FishaudioPluginOptions &
		T,
): ExternalFishaudioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fishaudio',
		schema: FishaudioSchema,
		options: options,
		hooks: options.hooks,
		endpoints: fishaudioEndpointsNested,
		webhooks: fishaudioWebhooksNested,
		webhookSchemas: fishaudioWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: fishaudioAuthConfig,
		endpointMeta: fishaudioEndpointMeta,
		endpointSchemas: fishaudioEndpointSchemas,
		pluginWebhookMatcher: matchFishaudioWebhook,
		pluginTenantWebhookMatcher: matchFishaudioTenant,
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
		keyBuilder: async (ctx: FishaudioKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (ctx.tenantId === 'default' && options.webhookSecret)
					return options.webhookSecret;
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ?? ''
				);
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('fishaudio', 'api_key');
			return storedKey;
		},
	} satisfies InternalFishaudioPlugin;
}

export {
	createFishaudioOperation,
	FISHAUDIO_OPERATION_IDS,
	getFishaudioInputSchema,
	getFishaudioOutputSchema,
} from './endpoints';
export type {
	FishaudioEndpointInputs,
	FishaudioEndpointOutputs,
	FishaudioJsonValue,
	FishaudioOperationId,
} from './endpoints/types';
export {
	FishaudioEndpointInputSchemas,
	FishaudioEndpointOutputSchemas,
} from './endpoints/types';
