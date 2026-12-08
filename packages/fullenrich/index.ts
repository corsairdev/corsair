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
	fullenrichEndpointSchemas,
	fullenrichEndpointsNested,
	fullenrichEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FullEnrichEndpointInputs,
	FullEnrichEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FullEnrichSchema } from './schema';
import {
	fullenrichWebhookSchemas,
	fullenrichWebhooksNested,
	matchFullEnrichWebhook,
} from './webhooks';

export type FullEnrichPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key in the FullEnrich app (Settings > API). A new workspace unlocks its free credits after a phone check. */
	key?: string;
	/**
	 * Where FullEnrich posts an enrichment or reverse email lookup once the
	 * whole batch is done, out of credits or cancelled (the request's
	 * `webhook_url`). Set here by the app, never by an agent's input: the post
	 * carries the emails and phones found. Deliveries are signed with the API
	 * key and arrive as the `enrichments.finished` webhook.
	 */
	webhookUrl?: string;
	/**
	 * Where FullEnrich posts each contact as soon as it is done (the request's
	 * `webhook_events.contact_finished`), as the
	 * `enrichments.contactFinished` webhook.
	 */
	contactWebhookUrl?: string;
	hooks?: InternalFullEnrichPlugin['hooks'];
	webhookHooks?: InternalFullEnrichPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fullenrichEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const fullenrichAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FullEnrichContext = CorsairPluginContext<
	typeof FullEnrichSchema,
	FullEnrichPluginOptions,
	undefined,
	typeof fullenrichAuthConfig
>;

export type FullEnrichKeyBuilderContext = KeyBuilderContext<
	FullEnrichPluginOptions,
	typeof fullenrichAuthConfig
>;

export type FullEnrichBoundEndpoints = BindEndpoints<
	typeof fullenrichEndpointsNested
>;

export type FullEnrichEndpoints = {
	[Id in keyof FullEnrichEndpointOutputs]: CorsairEndpoint<
		FullEnrichContext,
		FullEnrichEndpointInputs[Id],
		FullEnrichEndpointOutputs[Id]
	>;
};

export { fullenrichEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fullenrichEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fullenrichEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFullEnrichPlugin<T extends FullEnrichPluginOptions> =
	CorsairPlugin<
		'fullenrich',
		typeof FullEnrichSchema,
		typeof fullenrichEndpointsNested,
		typeof fullenrichWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof fullenrichAuthConfig
	>;

export type InternalFullEnrichPlugin =
	BaseFullEnrichPlugin<FullEnrichPluginOptions>;

export type ExternalFullEnrichPlugin<T extends FullEnrichPluginOptions> =
	BaseFullEnrichPlugin<T>;

export function fullenrich<const T extends FullEnrichPluginOptions>(
	// Safe: every FullEnrichPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FullEnrichPluginOptions & T = {} as FullEnrichPluginOptions &
		T,
): ExternalFullEnrichPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fullenrich',
		schema: FullEnrichSchema,
		options: options,
		hooks: options.hooks,
		endpoints: fullenrichEndpointsNested,
		webhooks: fullenrichWebhooksNested,
		webhookSchemas: fullenrichWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: fullenrichAuthConfig,
		endpointMeta: fullenrichEndpointMeta,
		endpointSchemas: fullenrichEndpointSchemas,
		pluginWebhookMatcher: matchFullEnrichWebhook,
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
		keyBuilder: async (ctx: FullEnrichKeyBuilderContext) => {
			// Both sources get the API key: FullEnrich signs each webhook with it
			// (X-Signature-SHA1, an HMAC-SHA1 of the raw body).
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('fullenrich', 'api_key');
			return storedKey;
		},
	} satisfies InternalFullEnrichPlugin;
}

export {
	createFullEnrichOperation,
	FULLENRICH_OPERATION_IDS,
	getFullEnrichInputSchema,
	getFullEnrichOutputSchema,
} from './endpoints';
export type {
	FullEnrichEndpointInputs,
	FullEnrichEndpointOutputs,
	FullEnrichJsonValue,
	FullEnrichOperationId,
} from './endpoints/types';
export {
	FullEnrichEndpointInputSchemas,
	FullEnrichEndpointOutputSchemas,
} from './endpoints/types';
export type { FullEnrichResult } from './webhooks';
