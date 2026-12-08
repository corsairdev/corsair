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
import type { SquarespaceAuthOptions } from './auth';
import { squarespaceAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	squarespaceEndpointMeta as generatedEndpointMeta,
	squarespaceEndpointSchemas,
	squarespaceEndpointsNested,
} from './endpoints/catalog';
import type {
	SquarespaceEndpointInputs,
	SquarespaceEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SquarespaceSchema } from './schema';
import {
	matchSquarespaceTenantWebhook,
	matchSquarespaceWebhook,
	protectSquarespaceWebhookHooks,
	squarespaceWebhookSchemas,
	squarespaceWebhooks,
} from './webhooks';

export type SquarespacePluginOptions = SquarespaceAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Site API key from Squarespace Developer API Keys. */
	key?: string;
	hooks?: InternalSquarespacePlugin['hooks'];
	webhookHooks?: InternalSquarespacePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof squarespaceEndpointsNested>;
};

/**
 * One API key per connected account. Squarespace grants scopes to a single site key, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const squarespaceAuthConfig = {
	api_key: {
		account: squarespaceAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type SquarespaceContext = CorsairPluginContext<
	typeof SquarespaceSchema,
	SquarespacePluginOptions,
	undefined,
	typeof squarespaceAuthConfig
>;

export type SquarespaceKeyBuilderContext = KeyBuilderContext<
	SquarespacePluginOptions,
	typeof squarespaceAuthConfig
>;

export type SquarespaceBoundEndpoints = BindEndpoints<
	typeof squarespaceEndpointsNested
>;

export type SquarespaceEndpoints = {
	[Id in keyof SquarespaceEndpointOutputs]: CorsairEndpoint<
		SquarespaceContext,
		SquarespaceEndpointInputs[Id],
		SquarespaceEndpointOutputs[Id]
	>;
};

export { squarespaceEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const squarespaceEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof squarespaceEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSquarespacePlugin<T extends SquarespacePluginOptions> =
	CorsairPlugin<
		'squarespace',
		typeof SquarespaceSchema,
		typeof squarespaceEndpointsNested,
		typeof squarespaceWebhooks,
		T,
		typeof defaultAuthType,
		typeof squarespaceAuthConfig
	>;

export type InternalSquarespacePlugin =
	BaseSquarespacePlugin<SquarespacePluginOptions>;

export type ExternalSquarespacePlugin<T extends SquarespacePluginOptions> =
	BaseSquarespacePlugin<T>;

export function squarespace<const T extends SquarespacePluginOptions>(
	// Safe: every SquarespacePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SquarespacePluginOptions &
		T = {} as SquarespacePluginOptions & T,
): ExternalSquarespacePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'squarespace',
		schema: SquarespaceSchema,
		options: options,
		hooks: options.hooks,
		endpoints: squarespaceEndpointsNested,
		webhooks: squarespaceWebhooks,
		webhookSchemas: squarespaceWebhookSchemas,
		webhookHooks: protectSquarespaceWebhookHooks(options.webhookHooks),
		authConfig: squarespaceAuthConfig,
		endpointMeta: squarespaceEndpointMeta,
		endpointSchemas: squarespaceEndpointSchemas,
		pluginWebhookMatcher: matchSquarespaceWebhook,
		pluginTenantWebhookMatcher: matchSquarespaceTenantWebhook,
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
		keyBuilder: async (ctx: SquarespaceKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
				if (!secret)
					throw new AuthMissingError('squarespace', 'webhook_signature');
				return secret;
			}
			if (isDefaultTenant && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('squarespace', 'api_key');
			return storedKey;
		},
	} satisfies InternalSquarespacePlugin;
}

export {
	createSquarespaceOperation,
	getSquarespaceInputSchema,
	getSquarespaceOutputSchema,
	SQUARESPACE_OPERATION_IDS,
} from './endpoints';
export type {
	SquarespaceEndpointInputs,
	SquarespaceEndpointOutputs,
	SquarespaceJsonValue,
	SquarespaceOperationId,
} from './endpoints/types';
export {
	SquarespaceEndpointInputSchemas,
	SquarespaceEndpointOutputSchemas,
} from './endpoints/types';
