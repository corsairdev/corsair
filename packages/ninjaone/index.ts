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
	WebhookResponse,
} from 'corsair/core';
import type { NinjaOneCredentials } from './auth';
import {
	createNinjaOneConnectionResolver,
	ninjaoneAccountFields,
	stored,
} from './auth';
import {
	ninjaoneEndpointMeta as generatedEndpointMeta,
	ninjaoneEndpointSchemas,
	ninjaoneEndpointsNested,
} from './endpoints/catalog';
import type {
	NinjaOneEndpointInputs,
	NinjaOneEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NinjaOneSchema } from './schema';
import type { NinjaOneActivity } from './webhooks';
import {
	matchNinjaOneTenant,
	matchNinjaOneWebhook,
	ninjaoneWebhookSchemas,
	ninjaoneWebhooks,
} from './webhooks';

export type NinjaOnePluginOptions = NinjaOneCredentials & {
	authType?: PickAuth<'api_key'>;
	hooks?: InternalNinjaOnePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	onActivity?: (
		ctx: NinjaOneContext,
		response: WebhookResponse<NinjaOneActivity>,
	) => void | Promise<void>;
	permissions?: PluginPermissionsConfig<typeof ninjaoneEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const ninjaoneAuthConfig = {
	api_key: { account: ninjaoneAccountFields },
} as const satisfies PluginAuthConfig;

export type NinjaOneContext = CorsairPluginContext<
	typeof NinjaOneSchema,
	NinjaOnePluginOptions,
	undefined,
	typeof ninjaoneAuthConfig
>;

export type NinjaOneKeyBuilderContext = KeyBuilderContext<
	NinjaOnePluginOptions,
	typeof ninjaoneAuthConfig
>;

export type NinjaOneBoundEndpoints = BindEndpoints<
	typeof ninjaoneEndpointsNested
>;

export type NinjaOneEndpoints = {
	[Id in keyof NinjaOneEndpointOutputs]: CorsairEndpoint<
		NinjaOneContext,
		NinjaOneEndpointInputs[Id],
		NinjaOneEndpointOutputs[Id]
	>;
};

export { ninjaoneEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const ninjaoneEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof ninjaoneEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseNinjaOnePlugin<T extends NinjaOnePluginOptions> = CorsairPlugin<
	'ninjaone',
	typeof NinjaOneSchema,
	typeof ninjaoneEndpointsNested,
	typeof ninjaoneWebhooks,
	T,
	typeof defaultAuthType,
	typeof ninjaoneAuthConfig
>;

export type InternalNinjaOnePlugin = BaseNinjaOnePlugin<NinjaOnePluginOptions>;

export type ExternalNinjaOnePlugin<T extends NinjaOnePluginOptions> =
	BaseNinjaOnePlugin<T>;

export function ninjaone<const T extends NinjaOnePluginOptions>(
	// Safe: every NinjaOnePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: NinjaOnePluginOptions & T = {} as NinjaOnePluginOptions & T,
): ExternalNinjaOnePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const connection = createNinjaOneConnectionResolver();
	return {
		id: 'ninjaone',
		schema: NinjaOneSchema,
		options: options,
		hooks: options.hooks,
		endpoints: ninjaoneEndpointsNested,
		webhooks: ninjaoneWebhooks,
		webhookSchemas: ninjaoneWebhookSchemas,
		webhookHooks: { activities: { received: { after: options.onActivity } } },
		authConfig: ninjaoneAuthConfig,
		endpointMeta: ninjaoneEndpointMeta,
		endpointSchemas: ninjaoneEndpointSchemas,
		pluginWebhookMatcher: matchNinjaOneWebhook,
		pluginTenantWebhookMatcher: matchNinjaOneTenant,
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
		keyBuilder: async (ctx: NinjaOneKeyBuilderContext, source) => {
			if (source === 'webhook')
				return (await stored(ctx.keys.get_webhook_secret)) ?? '';
			const tenant = ctx.tenantId ?? 'default';
			const endpointCtx = ctx as NinjaOneKeyBuilderContext & {
				_refreshAuth?: () => Promise<string>;
				invalidateNinjaOneToken?: (token: string) => Promise<void>;
			};
			endpointCtx._refreshAuth = () =>
				connection.resolve(tenant, options, ctx.keys);
			endpointCtx.invalidateNinjaOneToken = (token) =>
				connection.invalidate(tenant, token);
			return connection.resolve(tenant, options, ctx.keys);
		},
	} satisfies InternalNinjaOnePlugin;
}

export {
	createNinjaOneOperation,
	getNinjaOneInputSchema,
	getNinjaOneOutputSchema,
	NINJAONE_OPERATION_IDS,
} from './endpoints';
export type {
	NinjaOneEndpointInputs,
	NinjaOneEndpointOutputs,
	NinjaOneJsonValue,
	NinjaOneOperationId,
} from './endpoints/types';
export {
	NinjaOneEndpointInputSchemas,
	NinjaOneEndpointOutputSchemas,
} from './endpoints/types';
