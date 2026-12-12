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
import type { JamfAuthOptions } from './auth';
import { createJamfTokenResolver, jamfAccountFields, stored } from './auth';
import {
	jamfEndpointMeta as generatedEndpointMeta,
	jamfEndpointSchemas,
	jamfEndpointsNested,
} from './endpoints/catalog';
import type {
	JamfEndpointInputs,
	JamfEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JamfSchema } from './schema';
import {
	jamfWebhookSchemas,
	jamfWebhooks,
	matchJamfTenant,
	matchJamfWebhook,
} from './webhooks';

export type JamfPluginOptions = JamfAuthOptions & {
	authType?: PickAuth<'api_key'>;
	hooks?: InternalJamfPlugin['hooks'];
	webhookHooks?: InternalJamfPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jamfEndpointsNested>;
};

/** Jamf Cloud API client credentials and webhook settings are per account. */
export const jamfAuthConfig = {
	api_key: { account: jamfAccountFields },
} as const satisfies PluginAuthConfig;

export type JamfContext = CorsairPluginContext<
	typeof JamfSchema,
	JamfPluginOptions,
	undefined,
	typeof jamfAuthConfig
>;

export type JamfKeyBuilderContext = KeyBuilderContext<
	JamfPluginOptions,
	typeof jamfAuthConfig
>;

export type JamfBoundEndpoints = BindEndpoints<typeof jamfEndpointsNested>;

export type JamfEndpoints = {
	[Id in keyof JamfEndpointOutputs]: CorsairEndpoint<
		JamfContext,
		JamfEndpointInputs[Id],
		JamfEndpointOutputs[Id]
	>;
};

export { jamfEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const jamfEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof jamfEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseJamfPlugin<T extends JamfPluginOptions> = CorsairPlugin<
	'jamf',
	typeof JamfSchema,
	typeof jamfEndpointsNested,
	typeof jamfWebhooks,
	T,
	typeof defaultAuthType,
	typeof jamfAuthConfig
>;

export type InternalJamfPlugin = BaseJamfPlugin<JamfPluginOptions>;

export type ExternalJamfPlugin<T extends JamfPluginOptions> = BaseJamfPlugin<T>;

export function jamf<const T extends JamfPluginOptions>(
	// Safe: every JamfPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JamfPluginOptions & T = {} as JamfPluginOptions & T,
): ExternalJamfPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createJamfTokenResolver();
	return {
		id: 'jamf',
		schema: JamfSchema,
		options: options,
		hooks: options.hooks,
		endpoints: jamfEndpointsNested,
		webhooks: jamfWebhooks,
		webhookSchemas: jamfWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: jamfAuthConfig,
		endpointMeta: jamfEndpointMeta,
		endpointSchemas: jamfEndpointSchemas,
		pluginWebhookMatcher: matchJamfWebhook,
		pluginTenantWebhookMatcher: matchJamfTenant,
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
		keyBuilder: async (ctx: JamfKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await stored(ctx.keys?.get_webhook_secret);
				if (!secret) throw new AuthMissingError('jamf', 'webhook_secret');
				return secret;
			}
			const tenant = ctx.tenantId ?? 'default';
			const endpointCtx = ctx as JamfKeyBuilderContext & {
				_refreshAuth?: () => Promise<string>;
				invalidateJamfToken?: (token: string) => Promise<void>;
			};
			endpointCtx._refreshAuth = () =>
				resolveToken.resolve(tenant, options, ctx.keys);
			endpointCtx.invalidateJamfToken = (token) =>
				resolveToken.invalidate(tenant, token);
			return resolveToken.resolve(tenant, options, ctx.keys);
		},
	} satisfies InternalJamfPlugin;
}

export {
	createJamfOperation,
	getJamfInputSchema,
	getJamfOutputSchema,
	JAMF_OPERATION_IDS,
} from './endpoints';
export type {
	JamfEndpointInputs,
	JamfEndpointOutputs,
	JamfJsonValue,
	JamfOperationId,
} from './endpoints/types';
export {
	JamfEndpointInputSchemas,
	JamfEndpointOutputSchemas,
} from './endpoints/types';
