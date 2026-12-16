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
import { createVincereKeyBuilder } from './auth';
import {
	vincereEndpointMeta as generatedEndpointMeta,
	vincereEndpointSchemas,
	vincereEndpointsNested,
} from './endpoints/catalog';
import type {
	VincereEndpointInputs,
	VincereEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { VincereSchema } from './schema';
import {
	matchVincereTenant,
	matchVincereWebhook,
	vincereWebhookSchemas,
	vincereWebhooks,
} from './webhooks';

type VincereEventHooks = NonNullable<
	NonNullable<InternalVincerePlugin['webhookHooks']>['events']
>;

export type VincerePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the API key issued for your Vincere application. Also connect the tenant and OAuth refresh credentials. */
	key?: string;
	/** Label from https://<tenant>.vincere.io. */
	tenant?: string;
	clientId?: string;
	refreshToken?: string;
	snsTopicArn?: string;
	webhookHooks?: {
		events?: {
			notification?: Pick<
				NonNullable<VincereEventHooks['notification']>,
				'after'
			>;
			subscription?: Pick<
				NonNullable<VincereEventHooks['subscription']>,
				'after'
			>;
		};
	};
	hooks?: InternalVincerePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof vincereEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const vincereAuthConfig = {
	api_key: {
		account: [
			'vincere_tenant',
			'oauth_client_id',
			'oauth_refresh_token',
			'sns_topic_arn',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type VincereContext = CorsairPluginContext<
	typeof VincereSchema,
	VincerePluginOptions,
	undefined,
	typeof vincereAuthConfig
>;

export type VincereKeyBuilderContext = KeyBuilderContext<
	VincerePluginOptions,
	typeof vincereAuthConfig
>;

export type VincereBoundEndpoints = BindEndpoints<
	typeof vincereEndpointsNested
>;

export type VincereEndpoints = {
	[Id in keyof VincereEndpointOutputs]: CorsairEndpoint<
		VincereContext,
		VincereEndpointInputs[Id],
		VincereEndpointOutputs[Id]
	>;
};

export { vincereEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const vincereEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof vincereEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseVincerePlugin<T extends VincerePluginOptions> = CorsairPlugin<
	'vincere',
	typeof VincereSchema,
	typeof vincereEndpointsNested,
	typeof vincereWebhooks,
	T,
	typeof defaultAuthType,
	typeof vincereAuthConfig
>;

export type InternalVincerePlugin = BaseVincerePlugin<VincerePluginOptions>;

export type ExternalVincerePlugin<T extends VincerePluginOptions> =
	BaseVincerePlugin<T>;

export function vincere<const T extends VincerePluginOptions>(
	// Safe: every VincerePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: VincerePluginOptions & T = {} as VincerePluginOptions & T,
): ExternalVincerePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'vincere',
		schema: VincereSchema,
		options: options,
		hooks: options.hooks,
		endpoints: vincereEndpointsNested,
		webhooks: vincereWebhooks,
		webhookSchemas: vincereWebhookSchemas,
		webhookHooks: {
			events: {
				notification: {
					after: options.webhookHooks?.events?.notification?.after,
				},
				subscription: {
					after: options.webhookHooks?.events?.subscription?.after,
				},
			},
		},
		authConfig: vincereAuthConfig,
		endpointMeta: vincereEndpointMeta,
		endpointSchemas: vincereEndpointSchemas,
		pluginWebhookMatcher: matchVincereWebhook,
		pluginTenantWebhookMatcher: matchVincereTenant,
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
		keyBuilder: createVincereKeyBuilder(options),
	} satisfies InternalVincerePlugin;
}

export {
	createVincereOperation,
	getVincereInputSchema,
	getVincereOutputSchema,
	VINCERE_OPERATION_IDS,
} from './endpoints';
export type {
	VincereEndpointInputs,
	VincereEndpointOutputs,
	VincereJsonValue,
	VincereOperationId,
} from './endpoints/types';
export {
	VincereEndpointInputSchemas,
	VincereEndpointOutputSchemas,
} from './endpoints/types';
