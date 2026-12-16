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
import { storedKey } from './client';
import {
	detrackEndpointSchemas,
	detrackEndpointsNested,
	detrackEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DetrackEndpointInputs,
	DetrackEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DetrackSchema } from './schema';
import {
	detrackWebhookSchemas,
	detrackWebhooks,
	matchDetrackTenant,
	matchDetrackWebhook,
} from './webhooks';
export type DetrackPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Detrack API credential for the default tenant. */
	key?: string;
	/** Non-secret account identifier configured in Detrack's custom webhook header. */
	webhookAccountId?: string;
	/** Default-tenant custom webhook token. */
	webhookSecret?: string;
	webhookHooks?: InternalDetrackPlugin['webhookHooks'];

	hooks?: InternalDetrackPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof detrackEndpointsNested>;
};

export const detrackAuthConfig = {
	api_key: {
		account: ['webhook_account_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type DetrackContext = CorsairPluginContext<
	typeof DetrackSchema,
	DetrackPluginOptions,
	undefined,
	typeof detrackAuthConfig
>;

export type DetrackKeyBuilderContext = KeyBuilderContext<
	DetrackPluginOptions,
	typeof detrackAuthConfig
>;

export type DetrackBoundEndpoints = BindEndpoints<
	typeof detrackEndpointsNested
>;

export type DetrackEndpoints = {
	[Id in keyof DetrackEndpointOutputs]: CorsairEndpoint<
		DetrackContext,
		DetrackEndpointInputs[Id],
		DetrackEndpointOutputs[Id]
	>;
};

export { detrackEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const detrackEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof detrackEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDetrackPlugin<T extends DetrackPluginOptions> = CorsairPlugin<
	'detrack',
	typeof DetrackSchema,
	typeof detrackEndpointsNested,
	typeof detrackWebhooks,
	T,
	typeof defaultAuthType,
	typeof detrackAuthConfig
>;

export type InternalDetrackPlugin = BaseDetrackPlugin<DetrackPluginOptions>;

export type ExternalDetrackPlugin<T extends DetrackPluginOptions> =
	BaseDetrackPlugin<T>;

export function detrack<const T extends DetrackPluginOptions>(
	// Safe: every DetrackPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DetrackPluginOptions & T = {} as DetrackPluginOptions & T,
): ExternalDetrackPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'detrack',
		schema: DetrackSchema,
		options: options,
		hooks: options.hooks,
		endpoints: detrackEndpointsNested,
		webhooks: detrackWebhooks,
		webhookSchemas: detrackWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: detrackAuthConfig,
		endpointMeta: detrackEndpointMeta,
		endpointSchemas: detrackEndpointSchemas,
		pluginWebhookMatcher: matchDetrackWebhook,
		pluginTenantWebhookMatcher: matchDetrackTenant,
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
		keyBuilder: async (ctx: DetrackKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook')
				return (
					(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				);

			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('detrack', 'api_key');
			return token.trim();
		},
	} satisfies InternalDetrackPlugin;
}

export {
	createDetrackOperation,
	DETRACK_OPERATION_IDS,
	getDetrackInputSchema,
	getDetrackOutputSchema,
} from './endpoints';
export type {
	DetrackEndpointInputs,
	DetrackEndpointOutputs,
	DetrackJsonValue,
	DetrackOperationId,
} from './endpoints/types';
export {
	DetrackEndpointInputSchemas,
	DetrackEndpointOutputSchemas,
} from './endpoints/types';
