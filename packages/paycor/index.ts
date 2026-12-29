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
import type { PaycorEnvironment } from './client';
import { createTokenResolver, environmentSchema, storedKey } from './client';
import {
	paycorEndpointMeta as generatedEndpointMeta,
	paycorEndpointSchemas,
	paycorEndpointsNested,
} from './endpoints/catalog';
import type {
	PaycorEndpointInputs,
	PaycorEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PaycorSchema } from './schema';
import {
	matchPaycor,
	matchPaycorTenant,
	paycorWebhookSchemas,
	paycorWebhooks,
} from './webhooks';

export type PaycorPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** APIm subscription key for the default Paycor account. */
	subscriptionKey?: string;
	/** An existing Paycor bearer token. Client credentials enable automatic renewal. */
	key?: string;
	environment?: PaycorEnvironment;
	webhookHooks?: InternalPaycorPlugin['webhookHooks'];
	hooks?: InternalPaycorPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof paycorEndpointsNested>;
};

/** Paycor OAuth credentials and an APIm subscription key, stored on each connection. */
export const paycorAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'client_secret',
			'subscription_key',
			'refresh_token',
			'paycor_tenant_id',
			'webhook_url',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type PaycorContext = CorsairPluginContext<
	typeof PaycorSchema,
	PaycorPluginOptions,
	undefined,
	typeof paycorAuthConfig
>;

export type PaycorKeyBuilderContext = KeyBuilderContext<
	PaycorPluginOptions,
	typeof paycorAuthConfig
>;

export type PaycorBoundEndpoints = BindEndpoints<typeof paycorEndpointsNested>;

export type PaycorEndpoints = {
	[Id in keyof PaycorEndpointOutputs]: CorsairEndpoint<
		PaycorContext,
		PaycorEndpointInputs[Id],
		PaycorEndpointOutputs[Id]
	>;
};

export { paycorEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const paycorEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof paycorEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePaycorPlugin<T extends PaycorPluginOptions> = CorsairPlugin<
	'paycor',
	typeof PaycorSchema,
	typeof paycorEndpointsNested,
	typeof paycorWebhooks,
	T,
	typeof defaultAuthType,
	typeof paycorAuthConfig
>;

export type InternalPaycorPlugin = BasePaycorPlugin<PaycorPluginOptions>;

export type ExternalPaycorPlugin<T extends PaycorPluginOptions> =
	BasePaycorPlugin<T>;

export function paycor<const T extends PaycorPluginOptions>(
	// Safe: every PaycorPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PaycorPluginOptions & T = {} as PaycorPluginOptions & T,
): ExternalPaycorPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createTokenResolver();
	return {
		id: 'paycor',
		schema: PaycorSchema,
		options: options,
		hooks: options.hooks,
		endpoints: paycorEndpointsNested,
		webhooks: paycorWebhooks,
		webhookSchemas: paycorWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: paycorAuthConfig,
		endpointMeta: paycorEndpointMeta,
		endpointSchemas: paycorEndpointSchemas,
		pluginWebhookMatcher: matchPaycor,
		pluginTenantWebhookMatcher: matchPaycorTenant,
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
		keyBuilder: async (ctx: PaycorKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [tenant, url, secret] = await Promise.all([
					storedKey(() => ctx.keys.get_paycor_tenant_id()),
					storedKey(() => ctx.keys.get_webhook_url()),
					storedKey(() => ctx.keys.get_webhook_signature()),
				]);
				return tenant && url && secret
					? JSON.stringify([tenant, url, secret])
					: '';
			}
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const environment = environmentSchema.parse(
				options.environment ?? 'production',
			);
			const [
				storedSubscriptionKey,
				refreshToken,
				clientId,
				clientSecret,
				accessToken,
			] = ctx.keys
				? await Promise.all([
						storedKey(() => ctx.keys.get_subscription_key()),
						storedKey(() => ctx.keys.get_refresh_token()),
						storedKey(() => ctx.keys.get_client_id()),
						storedKey(() => ctx.keys.get_client_secret()),
						storedKey(() => ctx.keys.get_api_key()),
					])
				: [];
			const subscriptionKey = storedSubscriptionKey || local?.subscriptionKey;
			if (!subscriptionKey) throw new AuthMissingError('paycor', 'api_key');
			const token =
				refreshToken && clientId && clientSecret
					? await resolveToken(
							ctx.tenantId,
							{
								clientId,
								clientSecret,
								subscriptionKey,
								refreshToken,
								environment,
							},
							async (next, previous) => {
								const current = await ctx.keys.get_refresh_token();
								if (current !== previous && current !== next)
									throw new Error(
										'Paycor activation changed during token refresh',
									);
								if (current !== next) await ctx.keys.set_refresh_token(next);
							},
						)
					: accessToken || local?.key;
			if (!token) throw new AuthMissingError('paycor', 'api_key');
			return JSON.stringify([environment, token, subscriptionKey]);
		},
	} satisfies InternalPaycorPlugin;
}

export {
	createPaycorOperation,
	getPaycorInputSchema,
	getPaycorOutputSchema,
	PAYCOR_OPERATION_IDS,
} from './endpoints';
export type {
	PaycorEndpointInputs,
	PaycorEndpointOutputs,
	PaycorJsonValue,
	PaycorOperationId,
} from './endpoints/types';
export {
	PaycorEndpointInputSchemas,
	PaycorEndpointOutputSchemas,
} from './endpoints/types';
