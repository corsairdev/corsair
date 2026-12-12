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
	leapsomeEndpointMeta as generatedEndpointMeta,
	leapsomeEndpointSchemas,
	leapsomeEndpointsNested,
} from './endpoints/catalog';
import type {
	LeapsomeEndpointInputs,
	LeapsomeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LeapsomeSchema } from './schema';
import {
	authorizeLeapsomeWebhook,
	cleanLeapsomeEvent,
	leapsomeTenantMatcher,
	leapsomeWebhookMatcher,
	leapsomeWebhookSchemas,
	leapsomeWebhooks,
} from './webhooks';

export type LeapsomePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Leapsome API secret from Settings → Integrations → API. */
	key?: string;
	/** Bearer secret used by the default tenant's Leapsome Workflow callback. */
	webhookSecret?: string;
	/** Client ID in the default tenant's Leapsome callback URL. */
	webhookClientId?: string;
	webhookHooks?: InternalLeapsomePlugin['webhookHooks'];
	hooks?: InternalLeapsomePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof leapsomeEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const leapsomeAuthConfig = {
	api_key: { account: ['webhook_secret', 'webhook_client_id'] },
} as const satisfies PluginAuthConfig;

export type LeapsomeContext = CorsairPluginContext<
	typeof LeapsomeSchema,
	LeapsomePluginOptions,
	undefined,
	typeof leapsomeAuthConfig
>;

export type LeapsomeKeyBuilderContext = KeyBuilderContext<
	LeapsomePluginOptions,
	typeof leapsomeAuthConfig
>;

export type LeapsomeBoundEndpoints = BindEndpoints<
	typeof leapsomeEndpointsNested
>;

export type LeapsomeEndpoints = {
	[Id in keyof LeapsomeEndpointOutputs]: CorsairEndpoint<
		LeapsomeContext,
		LeapsomeEndpointInputs[Id],
		LeapsomeEndpointOutputs[Id]
	>;
};

export { leapsomeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const leapsomeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof leapsomeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLeapsomePlugin<T extends LeapsomePluginOptions> = CorsairPlugin<
	'leapsome',
	typeof LeapsomeSchema,
	typeof leapsomeEndpointsNested,
	typeof leapsomeWebhooks,
	T,
	typeof defaultAuthType,
	typeof leapsomeAuthConfig
>;

export type InternalLeapsomePlugin = BaseLeapsomePlugin<LeapsomePluginOptions>;

export type ExternalLeapsomePlugin<T extends LeapsomePluginOptions> =
	BaseLeapsomePlugin<T>;

function authenticatedHooks(
	hooks: InternalLeapsomePlugin['webhookHooks'],
): InternalLeapsomePlugin['webhookHooks'] {
	const hook = hooks?.absences?.changed;
	const before = hook?.before;
	if (!hook || !before) return hooks;
	return {
		absences: {
			changed: {
				...hook,
				before: async (ctx, args) =>
					(await authorizeLeapsomeWebhook(ctx, args)) &&
					cleanLeapsomeEvent(args)
						? before(ctx, args)
						: { ctx, args, continue: true },
			},
		},
	};
}

export function leapsome<const T extends LeapsomePluginOptions>(
	// Safe: every LeapsomePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LeapsomePluginOptions & T = {} as LeapsomePluginOptions & T,
): ExternalLeapsomePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'leapsome',
		schema: LeapsomeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: leapsomeEndpointsNested,
		webhooks: leapsomeWebhooks,
		webhookSchemas: leapsomeWebhookSchemas,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		authConfig: leapsomeAuthConfig,
		endpointMeta: leapsomeEndpointMeta,
		endpointSchemas: leapsomeEndpointSchemas,
		pluginWebhookMatcher: leapsomeWebhookMatcher,
		pluginTenantWebhookMatcher: leapsomeTenantMatcher,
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
		keyBuilder: async (ctx: LeapsomeKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				storedKey ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('leapsome', 'api_key');
			return key;
		},
	} satisfies InternalLeapsomePlugin;
}

export {
	createLeapsomeOperation,
	getLeapsomeInputSchema,
	getLeapsomeOutputSchema,
	LEAPSOME_OPERATION_IDS,
} from './endpoints';
export type {
	LeapsomeEndpointInputs,
	LeapsomeEndpointOutputs,
	LeapsomeJsonValue,
	LeapsomeOperationId,
} from './endpoints/types';
export {
	LeapsomeEndpointInputSchemas,
	LeapsomeEndpointOutputSchemas,
} from './endpoints/types';
