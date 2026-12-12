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
import type { CorosEnvironment } from './auth';
import { buildCorosKey, corosOAuthConfig } from './auth';
import { storedKey } from './client';
import {
	corosEndpointSchemas,
	corosEndpointsNested,
	corosEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CorosEndpointInputs,
	CorosEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CorosSchema } from './schema';
import {
	corosWebhookSchemas,
	corosWebhooks,
	matchCorosTenant,
	matchCorosWebhook,
} from './webhooks';
export type CorosPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** COROS API credential for the default tenant. */
	key?: string;
	openId?: string;
	environment?: CorosEnvironment;
	clientId?: string;
	clientSecret?: string;
	workoutWebhookClientId?: string;
	workoutWebhookSecret?: string;
	dailyWebhookClientId?: string;
	dailyWebhookSecret?: string;
	webhookSigningToken?: string;
	webhookHooks?: InternalCorosPlugin['webhookHooks'];

	hooks?: InternalCorosPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof corosEndpointsNested>;
};

export const corosAuthConfig = {
	oauth_2: {
		account: [
			'open_id',
			'environment',
			'grant_renewal',
			'workout_webhook_client_id',
			'workout_webhook_secret',
			'daily_webhook_client_id',
			'daily_webhook_secret',
			'webhook_signing_token',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type CorosContext = CorsairPluginContext<
	typeof CorosSchema,
	CorosPluginOptions,
	undefined,
	typeof corosAuthConfig
>;

export type CorosKeyBuilderContext = KeyBuilderContext<
	CorosPluginOptions,
	typeof corosAuthConfig
>;

export type CorosBoundEndpoints = BindEndpoints<typeof corosEndpointsNested>;

export type CorosEndpoints = {
	[Id in keyof CorosEndpointOutputs]: CorsairEndpoint<
		CorosContext,
		CorosEndpointInputs[Id],
		CorosEndpointOutputs[Id]
	>;
};

export { corosEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const corosEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof corosEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseCorosPlugin<T extends CorosPluginOptions> = CorsairPlugin<
	'coros',
	typeof CorosSchema,
	typeof corosEndpointsNested,
	typeof corosWebhooks,
	T,
	typeof defaultAuthType,
	typeof corosAuthConfig
>;

export type InternalCorosPlugin = BaseCorosPlugin<CorosPluginOptions>;

export type ExternalCorosPlugin<T extends CorosPluginOptions> =
	BaseCorosPlugin<T>;

export function coros<const T extends CorosPluginOptions>(
	// Safe: every CorosPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CorosPluginOptions & T = {} as CorosPluginOptions & T,
): ExternalCorosPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'coros',
		schema: CorosSchema,
		options: options,
		hooks: options.hooks,
		endpoints: corosEndpointsNested,
		webhooks: corosWebhooks,
		webhookSchemas: corosWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: corosAuthConfig,
		endpointMeta: corosEndpointMeta,
		endpointSchemas: corosEndpointSchemas,
		pluginWebhookMatcher: matchCorosWebhook,
		pluginTenantWebhookMatcher: matchCorosTenant,
		oauthConfig: corosOAuthConfig(options.environment),
		oauthWebhookTenantLinkResolver: (tokens) =>
			typeof tokens.openId === 'string' && tokens.openId
				? { linkType: 'open_id', externalId: tokens.openId }
				: null,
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
		keyBuilder: async (ctx: CorosKeyBuilderContext, source) => {
			if (source !== 'webhook') return buildCorosKey(ctx, options);
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const [workout, daily, signing] = await Promise.all([
				storedKey(() => ctx.keys?.get_workout_webhook_secret()),
				storedKey(() => ctx.keys?.get_daily_webhook_secret()),
				storedKey(() => ctx.keys?.get_webhook_signing_token()),
			]);
			return JSON.stringify([
				workout ?? local?.workoutWebhookSecret ?? '',
				daily ?? local?.dailyWebhookSecret ?? '',
				signing ?? local?.webhookSigningToken ?? '',
			]);
		},
	} satisfies InternalCorosPlugin;
}

export type { CorosEnvironment } from './auth';
export { exchangeCorosCode } from './auth';
export {
	COROS_OPERATION_IDS,
	createCorosOperation,
	getCorosInputSchema,
	getCorosOutputSchema,
} from './endpoints';
export type {
	CorosEndpointInputs,
	CorosEndpointOutputs,
	CorosJsonValue,
	CorosOperationId,
} from './endpoints/types';
export {
	CorosEndpointInputSchemas,
	CorosEndpointOutputSchemas,
} from './endpoints/types';
