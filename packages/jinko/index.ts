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
	jinkoEndpointMeta as generatedEndpointMeta,
	jinkoEndpointSchemas,
	jinkoEndpointsNested,
} from './endpoints/catalog';
import type {
	JinkoEndpointInputs,
	JinkoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JinkoSchema } from './schema';
import {
	jinkoWebhookSchemas,
	jinkoWebhooks,
	matchJinkoTenant,
	matchJinkoWebhook,
} from './webhooks';
export type JinkoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Jinko API credential for standalone clients. Database-backed clients use stored account keys. */
	key?: string;
	environment?: 'production' | 'sandbox';
	webhookAccountId?: string;
	webhookSecret?: string;
	webhookHooks?: InternalJinkoPlugin['webhookHooks'];

	hooks?: InternalJinkoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jinkoEndpointsNested>;
};

export const jinkoAuthConfig = {
	api_key: {
		account: ['environment', 'webhook_account_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type JinkoContext = CorsairPluginContext<
	typeof JinkoSchema,
	JinkoPluginOptions,
	undefined,
	typeof jinkoAuthConfig
>;

export type JinkoKeyBuilderContext = KeyBuilderContext<
	JinkoPluginOptions,
	typeof jinkoAuthConfig
>;

export type JinkoBoundEndpoints = BindEndpoints<typeof jinkoEndpointsNested>;

export type JinkoEndpoints = {
	[Id in keyof JinkoEndpointOutputs]: CorsairEndpoint<
		JinkoContext,
		JinkoEndpointInputs[Id],
		JinkoEndpointOutputs[Id]
	>;
};

export { jinkoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const jinkoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof jinkoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseJinkoPlugin<T extends JinkoPluginOptions> = CorsairPlugin<
	'jinko',
	typeof JinkoSchema,
	typeof jinkoEndpointsNested,
	typeof jinkoWebhooks,
	T,
	typeof defaultAuthType,
	typeof jinkoAuthConfig
>;

export type InternalJinkoPlugin = BaseJinkoPlugin<JinkoPluginOptions>;

export type ExternalJinkoPlugin<T extends JinkoPluginOptions> =
	BaseJinkoPlugin<T>;

export function jinko<const T extends JinkoPluginOptions>(
	// Safe: every JinkoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JinkoPluginOptions & T = {} as JinkoPluginOptions & T,
): ExternalJinkoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'jinko',
		schema: JinkoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: jinkoEndpointsNested,
		webhooks: jinkoWebhooks,
		webhookSchemas: jinkoWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: jinkoAuthConfig,
		endpointMeta: jinkoEndpointMeta,
		endpointSchemas: jinkoEndpointSchemas,
		pluginWebhookMatcher: matchJinkoWebhook,
		pluginTenantWebhookMatcher: matchJinkoTenant,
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
		keyBuilder: async (ctx: JinkoKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook')
				return (
					(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				);
			// Core builds ctx.keys whenever a database is configured, so the
			// options still apply to the default tenant when nothing is stored.
			const standalone = local;
			const token = (
				(await storedKey(() => ctx.keys?.get_api_key())) ?? standalone?.key
			)?.trim();
			if (!token) throw new AuthMissingError('jinko', 'api_key');
			const environment =
				(await storedKey(() => ctx.keys?.get_environment())) ??
				standalone?.environment ??
				(token.startsWith('jnk_sandbox_t_') ? 'sandbox' : 'production');
			if (environment !== 'production' && environment !== 'sandbox')
				throw new Error('Invalid stored Jinko environment');
			if (
				(token.startsWith('jnk_sandbox_t_') && environment !== 'sandbox') ||
				(token.startsWith('jnk_t_') && environment !== 'production')
			)
				throw new Error('The Jinko key belongs to a different environment');
			return JSON.stringify([environment, token]);
		},
	} satisfies InternalJinkoPlugin;
}

export {
	createJinkoOperation,
	getJinkoInputSchema,
	getJinkoOutputSchema,
	JINKO_OPERATION_IDS,
} from './endpoints';
export type {
	JinkoEndpointInputs,
	JinkoEndpointOutputs,
	JinkoJsonValue,
	JinkoOperationId,
} from './endpoints/types';
export {
	JinkoEndpointInputSchemas,
	JinkoEndpointOutputSchemas,
} from './endpoints/types';
