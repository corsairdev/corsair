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
import type { FeatheryCredentialKind, FeatheryRegion } from './connection';
import { createCredentialResolver, webhookSecrets } from './connection';
import {
	featheryEndpointSchemas,
	featheryEndpointsNested,
	featheryEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FeatheryEndpointInputs,
	FeatheryEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FeatherySchema } from './schema';
import {
	featheryWebhookSchemas,
	featheryWebhooks,
	matchFeatheryTenant,
	matchFeatheryWebhook,
} from './webhooks';

export type FeatheryPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An Feathery personal access token with the abilities for the selected operations. */
	key?: string;
	/** Data residency region for the default connection. */
	region?: FeatheryRegion;
	/** The configured credential type. */
	credentialKind?: FeatheryCredentialKind;
	/** Client identifier for a registered Feathery OAuth app. */
	clientId?: string;
	/** Client secret for that Feathery OAuth app. */
	clientSecret?: string;
	/** Shared callback secrets keyed by form ID for the default tenant. */
	webhookSecrets?: Record<string, string>;
	/** Approved HTTPS callback destinations, keyed by form ID. */
	webhookDestinations?: Record<string, string[]>;
	webhookHooks?: {
		events?: {
			submissionReceived?: Pick<
				NonNullable<
					NonNullable<
						NonNullable<InternalFeatheryPlugin['webhookHooks']>['events']
					>['submissionReceived']
				>,
				'after'
			>;
		};
	};
	hooks?: InternalFeatheryPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof featheryEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const featheryAuthConfig = {
	api_key: {
		account: [
			'region',
			'credential_kind',
			'oauth_client_id',
			'oauth_client_secret',
			'webhook_form_id',
			'webhook_secrets',
			'webhook_destinations',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type FeatheryContext = CorsairPluginContext<
	typeof FeatherySchema,
	FeatheryPluginOptions,
	undefined,
	typeof featheryAuthConfig
>;

export type FeatheryKeyBuilderContext = KeyBuilderContext<
	FeatheryPluginOptions,
	typeof featheryAuthConfig
>;

export type FeatheryBoundEndpoints = BindEndpoints<
	typeof featheryEndpointsNested
>;

export type FeatheryEndpoints = {
	[Id in keyof FeatheryEndpointOutputs]: CorsairEndpoint<
		FeatheryContext,
		FeatheryEndpointInputs[Id],
		FeatheryEndpointOutputs[Id]
	>;
};

export { featheryEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const featheryEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof featheryEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFeatheryPlugin<T extends FeatheryPluginOptions> = CorsairPlugin<
	'feathery',
	typeof FeatherySchema,
	typeof featheryEndpointsNested,
	typeof featheryWebhooks,
	T,
	typeof defaultAuthType,
	typeof featheryAuthConfig
>;

export type InternalFeatheryPlugin = BaseFeatheryPlugin<FeatheryPluginOptions>;

export type ExternalFeatheryPlugin<T extends FeatheryPluginOptions> =
	BaseFeatheryPlugin<T>;

export function feathery<const T extends FeatheryPluginOptions>(
	// Safe: every FeatheryPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FeatheryPluginOptions & T = {} as FeatheryPluginOptions & T,
): ExternalFeatheryPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveCredential = createCredentialResolver();
	return {
		id: 'feathery',
		schema: FeatherySchema,
		options: options,
		hooks: options.hooks,
		endpoints: featheryEndpointsNested,
		webhooks: featheryWebhooks,
		webhookSchemas: featheryWebhookSchemas,
		webhookHooks: {
			events: {
				submissionReceived: {
					after: options.webhookHooks?.events?.submissionReceived?.after,
				},
			},
		},
		authConfig: featheryAuthConfig,
		endpointMeta: featheryEndpointMeta,
		endpointSchemas: featheryEndpointSchemas,
		pluginWebhookMatcher: matchFeatheryWebhook,
		pluginTenantWebhookMatcher: matchFeatheryTenant,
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
		keyBuilder: async (ctx: FeatheryKeyBuilderContext, source) => {
			if (source === 'webhook')
				return JSON.stringify(await webhookSecrets(ctx));
			return resolveCredential(ctx);
		},
	} satisfies InternalFeatheryPlugin;
}

export {
	createFeatheryOperation,
	FEATHERY_OPERATION_IDS,
	getFeatheryInputSchema,
	getFeatheryOutputSchema,
} from './endpoints';
export type {
	FeatheryEndpointInputs,
	FeatheryEndpointOutputs,
	FeatheryJsonValue,
	FeatheryOperationId,
} from './endpoints/types';
export {
	FeatheryEndpointInputSchemas,
	FeatheryEndpointOutputSchemas,
} from './endpoints/types';
