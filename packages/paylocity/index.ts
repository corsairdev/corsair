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
import type { PaylocityEnvironment } from './client';
import { createTokenResolver, environmentSchema, storedKey } from './client';
import {
	paylocityEndpointMeta as generatedEndpointMeta,
	paylocityEndpointSchemas,
	paylocityEndpointsNested,
} from './endpoints/catalog';
import type {
	PaylocityEndpointInputs,
	PaylocityEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PaylocitySchema } from './schema';
import {
	matchPaylocity,
	matchPaylocityCompany,
	paylocityWebhookSchemas,
	paylocityWebhooks,
} from './webhooks';

export type PaylocityPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** WebLink client credentials issued by Paylocity. */
	clientId?: string;
	clientSecret?: string;
	/** An existing WebLink bearer token. Client credentials enable automatic renewal. */
	key?: string;
	environment?: PaylocityEnvironment;
	webhookHooks?: InternalPaylocityPlugin['webhookHooks'];
	hooks?: InternalPaylocityPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof paylocityEndpointsNested>;
};

/** WebLink OAuth client credentials, stored on each connection. */
export const paylocityAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'client_secret',
			'company_id',
			'webhook_username',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type PaylocityContext = CorsairPluginContext<
	typeof PaylocitySchema,
	PaylocityPluginOptions,
	undefined,
	typeof paylocityAuthConfig
>;

export type PaylocityKeyBuilderContext = KeyBuilderContext<
	PaylocityPluginOptions,
	typeof paylocityAuthConfig
>;

export type PaylocityBoundEndpoints = BindEndpoints<
	typeof paylocityEndpointsNested
>;

export type PaylocityEndpoints = {
	[Id in keyof PaylocityEndpointOutputs]: CorsairEndpoint<
		PaylocityContext,
		PaylocityEndpointInputs[Id],
		PaylocityEndpointOutputs[Id]
	>;
};

export { paylocityEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const paylocityEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof paylocityEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePaylocityPlugin<T extends PaylocityPluginOptions> =
	CorsairPlugin<
		'paylocity',
		typeof PaylocitySchema,
		typeof paylocityEndpointsNested,
		typeof paylocityWebhooks,
		T,
		typeof defaultAuthType,
		typeof paylocityAuthConfig
	>;

export type InternalPaylocityPlugin =
	BasePaylocityPlugin<PaylocityPluginOptions>;

export type ExternalPaylocityPlugin<T extends PaylocityPluginOptions> =
	BasePaylocityPlugin<T>;

export function paylocity<const T extends PaylocityPluginOptions>(
	// Safe: every PaylocityPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PaylocityPluginOptions & T = {} as PaylocityPluginOptions &
		T,
): ExternalPaylocityPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createTokenResolver();
	return {
		id: 'paylocity',
		schema: PaylocitySchema,
		options: options,
		hooks: options.hooks,
		endpoints: paylocityEndpointsNested,
		webhooks: paylocityWebhooks,
		webhookSchemas: paylocityWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: paylocityAuthConfig,
		endpointMeta: paylocityEndpointMeta,
		endpointSchemas: paylocityEndpointSchemas,
		pluginWebhookMatcher: matchPaylocity,
		pluginTenantWebhookMatcher: matchPaylocityCompany,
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
		keyBuilder: async (ctx: PaylocityKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [company, username, password] = await Promise.all([
					storedKey(() => ctx.keys.get_company_id()),
					storedKey(() => ctx.keys.get_webhook_username()),
					storedKey(() => ctx.keys.get_webhook_signature()),
				]);
				return company && username && password
					? JSON.stringify([company, username, password])
					: '';
			}
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const environment = environmentSchema.parse(
				options.environment ?? 'production',
			);
			const [storedClientId, storedClientSecret, storedToken] = ctx.keys
				? await Promise.all([
						storedKey(() => ctx.keys.get_client_id()),
						storedKey(() => ctx.keys.get_client_secret()),
						storedKey(() => ctx.keys.get_api_key()),
					])
				: [];
			const storedPair = storedClientId && storedClientSecret;
			if (!storedPair) {
				const token = storedToken || local?.key;
				if (token) return JSON.stringify([environment, token]);
			}
			// Keep the client ID and secret from the same credential source.
			const [clientId, clientSecret] = storedPair
				? [storedClientId, storedClientSecret]
				: [local?.clientId, local?.clientSecret];
			if (!clientId || !clientSecret)
				throw new AuthMissingError('paylocity', 'api_key');
			const token = await resolveToken(ctx.tenantId, {
				clientId,
				clientSecret,
				environment,
			});
			return JSON.stringify([environment, token]);
		},
	} satisfies InternalPaylocityPlugin;
}

export {
	createPaylocityOperation,
	getPaylocityInputSchema,
	getPaylocityOutputSchema,
	PAYLOCITY_OPERATION_IDS,
} from './endpoints';
export type {
	PaylocityEndpointInputs,
	PaylocityEndpointOutputs,
	PaylocityJsonValue,
	PaylocityOperationId,
} from './endpoints/types';
export {
	PaylocityEndpointInputSchemas,
	PaylocityEndpointOutputSchemas,
} from './endpoints/types';
