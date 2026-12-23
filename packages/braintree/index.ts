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
import type { BraintreeEnvironment } from './client';
import { tryGetStoredKey } from './client';
import {
	braintreeEndpointSchemas,
	braintreeEndpointsNested,
	braintreeEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BraintreeEndpointInputs,
	BraintreeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BraintreeSchema } from './schema';
import {
	braintreeWebhookSchemas,
	braintreeWebhooks,
	matchBraintreeTenant,
	matchBraintreeWebhook,
} from './webhooks';

export type BraintreePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The Braintree API public and private keys separated by a colon. */
	key?: string;
	environment?: BraintreeEnvironment;
	webhookSecret?: string;
	webhookHooks?: InternalBraintreePlugin['webhookHooks'];
	hooks?: InternalBraintreePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof braintreeEndpointsNested>;
};

// Workspace, project, environment and service ids are per-call inputs.
export const braintreeAuthConfig = {
	api_key: { account: ['environment'] },
} as const satisfies PluginAuthConfig;

export type BraintreeContext = CorsairPluginContext<
	typeof BraintreeSchema,
	BraintreePluginOptions,
	undefined,
	typeof braintreeAuthConfig
>;

export type BraintreeKeyBuilderContext = KeyBuilderContext<
	BraintreePluginOptions,
	typeof braintreeAuthConfig
>;

export type BraintreeBoundEndpoints = BindEndpoints<
	typeof braintreeEndpointsNested
>;

export type BraintreeEndpoints = {
	[Id in keyof BraintreeEndpointOutputs]: CorsairEndpoint<
		BraintreeContext,
		BraintreeEndpointInputs[Id],
		BraintreeEndpointOutputs[Id]
	>;
};

export { braintreeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const braintreeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof braintreeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBraintreePlugin<T extends BraintreePluginOptions> =
	CorsairPlugin<
		'braintree',
		typeof BraintreeSchema,
		typeof braintreeEndpointsNested,
		typeof braintreeWebhooks,
		T,
		typeof defaultAuthType,
		typeof braintreeAuthConfig
	>;

export type InternalBraintreePlugin =
	BaseBraintreePlugin<BraintreePluginOptions>;

export type ExternalBraintreePlugin<T extends BraintreePluginOptions> =
	BaseBraintreePlugin<T>;

export function braintree<const T extends BraintreePluginOptions>(
	// Safe: every BraintreePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BraintreePluginOptions & T = {} as BraintreePluginOptions &
		T,
): ExternalBraintreePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'braintree',
		authConfig: braintreeAuthConfig,
		schema: BraintreeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: braintreeEndpointsNested,
		webhooks: braintreeWebhooks,
		webhookSchemas: braintreeWebhookSchemas,
		webhookHooks: options.webhookHooks,
		endpointMeta: braintreeEndpointMeta,
		endpointSchemas: braintreeEndpointSchemas,
		pluginWebhookMatcher: matchBraintreeWebhook,
		pluginTenantWebhookMatcher: matchBraintreeTenant,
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
		keyBuilder: async (ctx: BraintreeKeyBuilderContext, source) => {
			const isDefault = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const signingKey = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				const key =
					signingKey ?? (isDefault ? options.webhookSecret : undefined);
				if (!key) throw new AuthMissingError('braintree', 'webhook_signature');
				return key;
			}
			const [storedKey, storedEnvironment] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_environment()),
			]);
			const key = storedKey ?? (isDefault ? options.key : undefined);
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			if (!key) throw new AuthMissingError('braintree', 'api_key');
			const environment =
				(storedKey ? storedEnvironment : options.environment) ?? 'sandbox';
			if (environment !== 'sandbox' && environment !== 'production') {
				throw new AuthMissingError(
					'braintree',
					'api_key',
					'Choose the Braintree Sandbox or Production environment.',
				);
			}
			return `${environment}:${key}`;
		},
	} satisfies InternalBraintreePlugin;
}

export type { BraintreeEnvironment, BraintreeGraphQLRequest } from './client';
export { BraintreeGraphQLError } from './client';
export {
	BRAINTREE_OPERATION_IDS,
	createBraintreeOperation,
	getBraintreeInputSchema,
	getBraintreeOutputSchema,
} from './endpoints';
export type {
	BraintreeEndpointInputs,
	BraintreeEndpointOutputs,
	BraintreeJsonValue,
	BraintreeOperationId,
} from './endpoints/types';
export {
	BraintreeEndpointInputSchemas,
	BraintreeEndpointOutputSchemas,
} from './endpoints/types';
