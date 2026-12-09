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
	voiceflowEndpointMeta as generatedEndpointMeta,
	voiceflowEndpointSchemas,
	voiceflowEndpointsNested,
} from './endpoints/catalog';
import type {
	VoiceflowEndpointInputs,
	VoiceflowEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { VoiceflowSchema } from './schema';
import {
	matchVoiceflowTenantWebhook,
	matchVoiceflowWebhook,
	voiceflowWebhookSchemas,
	voiceflowWebhooksNested,
} from './webhooks';

export type VoiceflowPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Voiceflow Secret Key (personal or service key) from workspace Settings, sent as a Bearer token. Deletes need a key with delete permissions: a Custom key with them checked (the "Read & write" preset key gets 401 on deletes). */
	key?: string;
	/**
	 * Voiceflow API base URL for the default tenant: EU Public Cloud
	 * (`https://realtime-http-api.eu.voiceflow.com`) or a private deployment. Other
	 * accounts use the `base_url` stored with their key, else US Public Cloud
	 * (`https://realtime-api.voiceflow.com`).
	 */
	baseUrl?: string;
	/**
	 * The default tenant's project webhook signing secret (`whsec_...`), from
	 * the project's Monitoring webhook. Other tenants use their stored
	 * webhook_signature.
	 */
	webhookSecret?: string;
	/**
	 * The default tenant's organization webhook signing secret (`whsec_...`),
	 * from the organization's webhook settings. It differs from the project
	 * webhook's. Other tenants use their stored organization_webhook_secret.
	 */
	organizationWebhookSecret?: string;
	hooks?: InternalVoiceflowPlugin['hooks'];
	webhookHooks?: InternalVoiceflowPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof voiceflowEndpointsNested>;
};

/**
 * One Secret Key per connected account, sent in the `Authorization` header.
 * Webhooks route by the payload's `resource`: project events to the account
 * whose `project_id` matches, organization events to the one whose
 * `organization_id` matches. Connect one account per project that sends
 * webhooks; `organization_webhook_secret` holds the organization webhook's
 * own signing secret. `base_url` holds the API base of an account outside US
 * Public Cloud (EU Public Cloud: `https://realtime-http-api.eu.voiceflow.com`).
 */
export const voiceflowAuthConfig = {
	api_key: {
		account: [
			'project_id',
			'organization_id',
			'organization_webhook_secret',
			'base_url',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type VoiceflowContext = CorsairPluginContext<
	typeof VoiceflowSchema,
	VoiceflowPluginOptions,
	undefined,
	typeof voiceflowAuthConfig
>;

export type VoiceflowKeyBuilderContext = KeyBuilderContext<
	VoiceflowPluginOptions,
	typeof voiceflowAuthConfig
>;

export type VoiceflowBoundEndpoints = BindEndpoints<
	typeof voiceflowEndpointsNested
>;

export type VoiceflowEndpoints = {
	[Id in keyof VoiceflowEndpointOutputs]: CorsairEndpoint<
		VoiceflowContext,
		VoiceflowEndpointInputs[Id],
		VoiceflowEndpointOutputs[Id]
	>;
};

export { voiceflowEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const voiceflowEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof voiceflowEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseVoiceflowPlugin<T extends VoiceflowPluginOptions> =
	CorsairPlugin<
		'voiceflow',
		typeof VoiceflowSchema,
		typeof voiceflowEndpointsNested,
		typeof voiceflowWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof voiceflowAuthConfig
	>;

export type InternalVoiceflowPlugin =
	BaseVoiceflowPlugin<VoiceflowPluginOptions>;

export type ExternalVoiceflowPlugin<T extends VoiceflowPluginOptions> =
	BaseVoiceflowPlugin<T>;

export function voiceflow<const T extends VoiceflowPluginOptions>(
	// Safe: every VoiceflowPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: VoiceflowPluginOptions & T = {} as VoiceflowPluginOptions &
		T,
): ExternalVoiceflowPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'voiceflow',
		schema: VoiceflowSchema,
		options: options,
		hooks: options.hooks,
		endpoints: voiceflowEndpointsNested,
		webhooks: voiceflowWebhooksNested,
		webhookSchemas: voiceflowWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: voiceflowAuthConfig,
		endpointMeta: voiceflowEndpointMeta,
		endpointSchemas: voiceflowEndpointSchemas,
		pluginWebhookMatcher: matchVoiceflowWebhook,
		pluginTenantWebhookMatcher: matchVoiceflowTenantWebhook,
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
		keyBuilder: async (ctx: VoiceflowKeyBuilderContext, source) => {
			if (source === 'webhook') {
				// The project webhook's secret. Organization events check their own
				// secret in the handler; an account may hold only that one, so a
				// missing project secret is not an error here.
				if (ctx.tenantId === 'default' && options.webhookSecret)
					return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return secret?.trim() ?? '';
			}
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('voiceflow', 'api_key');
			return storedKey;
		},
	} satisfies InternalVoiceflowPlugin;
}

export {
	createVoiceflowOperation,
	getVoiceflowInputSchema,
	getVoiceflowOutputSchema,
	VOICEFLOW_OPERATION_IDS,
} from './endpoints';
export type {
	VoiceflowEndpointInputs,
	VoiceflowEndpointOutputs,
	VoiceflowJsonValue,
	VoiceflowOperationId,
} from './endpoints/types';
export {
	VoiceflowEndpointInputSchemas,
	VoiceflowEndpointOutputSchemas,
} from './endpoints/types';
export type { VoiceflowWebhookPayload } from './webhooks';
