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
	mollieEndpointMeta as generatedEndpointMeta,
	mollieEndpointSchemas,
	mollieEndpointsNested,
} from './endpoints/catalog';
import type {
	MollieEndpointInputs,
	MollieEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MollieSchema } from './schema';
import {
	matchMollieWebhook,
	mollieWebhookSchemas,
	mollieWebhooks,
} from './webhooks';

export type MolliePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Mollie API key (live_... or test_...) or an organization access token (access_...). */
	key?: string;
	/**
	 * Mollie serves live and test mode from api.mollie.com; the API key (or `testmode`) picks the mode.
	 */
	baseUrl?: string;
	/**
	 * The signing secret of a next-gen webhook subscription, for the default
	 * tenant. Left out, the plugin reads the account's `webhook_signature`
	 * (webhooks.create stores each new subscription's secret there).
	 */
	webhookSecret?: string;
	hooks?: InternalMolliePlugin['hooks'];
	webhookHooks?: InternalMolliePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mollieEndpointsNested>;
};

/**
 * One API key (or organization access token) per connected account, sent in
 * the `Authorization` header. `webhook_signature` holds the signing secrets of
 * the account's next-gen webhook subscriptions.
 */
export const mollieAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MollieContext = CorsairPluginContext<
	typeof MollieSchema,
	MolliePluginOptions,
	undefined,
	typeof mollieAuthConfig
>;

export type MollieKeyBuilderContext = KeyBuilderContext<
	MolliePluginOptions,
	typeof mollieAuthConfig
>;

export type MollieBoundEndpoints = BindEndpoints<typeof mollieEndpointsNested>;

export type MollieEndpoints = {
	[Id in keyof MollieEndpointOutputs]: CorsairEndpoint<
		MollieContext,
		MollieEndpointInputs[Id],
		MollieEndpointOutputs[Id]
	>;
};

export { mollieEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const mollieEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof mollieEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMolliePlugin<T extends MolliePluginOptions> = CorsairPlugin<
	'mollie',
	typeof MollieSchema,
	typeof mollieEndpointsNested,
	typeof mollieWebhooks,
	T,
	typeof defaultAuthType,
	typeof mollieAuthConfig
>;

export type InternalMolliePlugin = BaseMolliePlugin<MolliePluginOptions>;

export type ExternalMolliePlugin<T extends MolliePluginOptions> =
	BaseMolliePlugin<T>;

export function mollie<const T extends MolliePluginOptions>(
	// Safe: every MolliePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MolliePluginOptions & T = {} as MolliePluginOptions & T,
): ExternalMolliePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mollie',
		schema: MollieSchema,
		options: options,
		hooks: options.hooks,
		endpoints: mollieEndpointsNested,
		webhooks: mollieWebhooks,
		webhookSchemas: mollieWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: mollieAuthConfig,
		endpointMeta: mollieEndpointMeta,
		endpointSchemas: mollieEndpointSchemas,
		pluginWebhookMatcher: matchMollieWebhook,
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
		keyBuilder: async (ctx: MollieKeyBuilderContext, source) => {
			// Options configure the default tenant only (rule 13).
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				if (local?.webhookSecret?.trim()) return local.webhookSecret.trim();
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!stored?.trim()) {
					throw new AuthMissingError('mollie', 'webhook_signature');
				}
				return stored;
			}
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('mollie', 'api_key');
			return storedKey;
		},
	} satisfies InternalMolliePlugin;
}

export {
	createMollieOperation,
	getMollieInputSchema,
	getMollieOutputSchema,
	MOLLIE_OPERATION_IDS,
} from './endpoints';
export type {
	MollieEndpointInputs,
	MollieEndpointOutputs,
	MollieJsonValue,
	MollieOperationId,
} from './endpoints/types';
export {
	MollieEndpointInputSchemas,
	MollieEndpointOutputSchemas,
} from './endpoints/types';
export type { MollieEvent } from './webhooks';
export { MOLLIE_EVENTS } from './webhooks';
