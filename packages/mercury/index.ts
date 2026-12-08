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
import type { MercuryAuthOptions } from './auth';
import { mercuryAccountFields, tryGetStoredKey } from './auth';
import {
	mercuryEndpointMeta as generatedEndpointMeta,
	mercuryEndpointSchemas,
	mercuryEndpointsNested,
} from './endpoints/catalog';
import type {
	MercuryEndpointInputs,
	MercuryEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MercurySchema } from './schema';
import {
	matchMercuryTenantWebhook,
	matchMercuryWebhook,
	mercuryWebhookSchemas,
	mercuryWebhooks,
} from './webhooks';

export type MercuryPluginOptions = MercuryAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Mercury API token scoped to the operations you need. */
	key?: string;
	hooks?: InternalMercuryPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mercuryEndpointsNested>;
};

/**
 * One API key per connected account. Mercury tokens are issued for a specific account and environment, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const mercuryAuthConfig = {
	api_key: {
		account: mercuryAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type MercuryContext = CorsairPluginContext<
	typeof MercurySchema,
	MercuryPluginOptions,
	undefined,
	typeof mercuryAuthConfig
>;

export type MercuryKeyBuilderContext = KeyBuilderContext<
	MercuryPluginOptions,
	typeof mercuryAuthConfig
>;

export type MercuryBoundEndpoints = BindEndpoints<
	typeof mercuryEndpointsNested
>;

export type MercuryEndpoints = {
	[Id in keyof MercuryEndpointOutputs]: CorsairEndpoint<
		MercuryContext,
		MercuryEndpointInputs[Id],
		MercuryEndpointOutputs[Id]
	>;
};

export { mercuryEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const mercuryEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof mercuryEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMercuryPlugin<T extends MercuryPluginOptions> = CorsairPlugin<
	'mercury',
	typeof MercurySchema,
	typeof mercuryEndpointsNested,
	typeof mercuryWebhooks,
	T,
	typeof defaultAuthType,
	typeof mercuryAuthConfig
>;

export type InternalMercuryPlugin = BaseMercuryPlugin<MercuryPluginOptions>;

export type ExternalMercuryPlugin<T extends MercuryPluginOptions> =
	BaseMercuryPlugin<T>;

export function mercury<const T extends MercuryPluginOptions>(
	// Safe: every MercuryPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MercuryPluginOptions & T = {} as MercuryPluginOptions & T,
): ExternalMercuryPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mercury',
		schema: MercurySchema,
		options: options,
		hooks: options.hooks,
		endpoints: mercuryEndpointsNested,
		webhooks: mercuryWebhooks,
		webhookSchemas: mercuryWebhookSchemas,
		authConfig: mercuryAuthConfig,
		endpointMeta: mercuryEndpointMeta,
		endpointSchemas: mercuryEndpointSchemas,
		pluginWebhookMatcher: matchMercuryWebhook,
		pluginTenantWebhookMatcher: matchMercuryTenantWebhook,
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
		keyBuilder: async (ctx: MercuryKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
				if (!secret) throw new AuthMissingError('mercury', 'webhook_signature');
				return secret;
			}
			if (isDefaultTenant && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('mercury', 'api_key');
			return storedKey;
		},
	} satisfies InternalMercuryPlugin;
}

export {
	createMercuryOperation,
	getMercuryInputSchema,
	getMercuryOutputSchema,
	MERCURY_OPERATION_IDS,
} from './endpoints';
export type {
	MercuryEndpointInputs,
	MercuryEndpointOutputs,
	MercuryJsonValue,
	MercuryOperationId,
} from './endpoints/types';
export {
	MercuryEndpointInputSchemas,
	MercuryEndpointOutputSchemas,
} from './endpoints/types';
