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
	avalaraEndpointSchemas,
	avalaraEndpointsNested,
	avalaraEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AvalaraEndpointInputs,
	AvalaraEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AvalaraSchema } from './schema';

export type AvalaraPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An AvaTax license key, sent with the account ID as HTTP Basic credentials (default tenant). */
	key?: string;
	/** The AvaTax account ID the license key belongs to (default tenant; a stored `account_id` wins). */
	accountId?: string;
	/** `sandbox` or `production` (production when left out; default tenant; a stored `environment` wins). */
	environment?: 'sandbox' | 'production';
	/**
	 * A proxy in front of AvaTax. Left out, the account's `environment` picks
	 * rest.avatax.com (production) or sandbox-rest.avatax.com (sandbox).
	 */
	baseUrl?: string;
	hooks?: InternalAvalaraPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof avalaraEndpointsNested>;
};

/**
 * One AvaTax license key per connected account, with the account ID it
 * belongs to and its environment (a sandbox account has its own ID and key):
 * AvaTax takes the account ID and key as HTTP Basic credentials on
 * rest.avatax.com or sandbox-rest.avatax.com.
 */
export const avalaraAuthConfig = {
	api_key: { account: ['account_id', 'environment'] as const },
} as const satisfies PluginAuthConfig;

export type AvalaraContext = CorsairPluginContext<
	typeof AvalaraSchema,
	AvalaraPluginOptions,
	undefined,
	typeof avalaraAuthConfig
>;

export type AvalaraKeyBuilderContext = KeyBuilderContext<
	AvalaraPluginOptions,
	typeof avalaraAuthConfig
>;

export type AvalaraBoundEndpoints = BindEndpoints<
	typeof avalaraEndpointsNested
>;

export type AvalaraEndpoints = {
	[Id in keyof AvalaraEndpointOutputs]: CorsairEndpoint<
		AvalaraContext,
		AvalaraEndpointInputs[Id],
		AvalaraEndpointOutputs[Id]
	>;
};

export { avalaraEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const avalaraEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof avalaraEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAvalaraPlugin<T extends AvalaraPluginOptions> = CorsairPlugin<
	'avalara',
	typeof AvalaraSchema,
	typeof avalaraEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof avalaraAuthConfig
>;

export type InternalAvalaraPlugin = BaseAvalaraPlugin<AvalaraPluginOptions>;

export type ExternalAvalaraPlugin<T extends AvalaraPluginOptions> =
	BaseAvalaraPlugin<T>;

export function avalara<const T extends AvalaraPluginOptions>(
	// Safe: every AvalaraPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AvalaraPluginOptions & T = {} as AvalaraPluginOptions & T,
): ExternalAvalaraPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'avalara',
		schema: AvalaraSchema,
		options: options,
		hooks: options.hooks,
		endpoints: avalaraEndpointsNested,
		webhooks: {},
		authConfig: avalaraAuthConfig,
		endpointMeta: avalaraEndpointMeta,
		endpointSchemas: avalaraEndpointSchemas,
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
		keyBuilder: async (ctx: AvalaraKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) {
				// A call scoped to an account (withTenant('default', { accounts }))
				// reads that account's stored key. One that differs from the options
				// key is refused, never sent with the options' credentials.
				const selected = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
				if (selected && selected !== local.key) {
					throw new Error(
						'Avalara: the plugin options hold one license key and the selected account another; remove the options key to use stored accounts',
					);
				}
				return local.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			// The key, its account ID and its environment are read together and bound
			// into one value, so the transport never resolves them separately.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('avalara', 'api_key');
			const [accountId, environment] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_account_id?.()),
				tryGetStoredKey(() => ctx.keys?.get_environment?.()),
			]);
			// AvaTax signs in with accountId:licenseKey, so a key stored without
			// its account ID can't be used. Thrown here, core asks the tenant to
			// connect again; thrown later by the transport, it would not.
			if (!accountId && !local?.accountId) {
				throw new AuthMissingError('avalara', 'api_key');
			}
			if (!accountId && !environment) return storedKey;
			return JSON.stringify({
				key: storedKey,
				...(accountId ? { accountId } : {}),
				...(environment ? { environment } : {}),
			});
		},
	} satisfies InternalAvalaraPlugin;
}

export {
	AVALARA_OPERATION_IDS,
	createAvalaraOperation,
	getAvalaraInputSchema,
	getAvalaraOutputSchema,
} from './endpoints';
export type {
	AvalaraEndpointInputs,
	AvalaraEndpointOutputs,
	AvalaraJsonValue,
	AvalaraOperationId,
} from './endpoints/types';
export {
	AvalaraEndpointInputSchemas,
	AvalaraEndpointOutputSchemas,
} from './endpoints/types';
