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
	scrapflyEndpointMeta as generatedEndpointMeta,
	scrapflyEndpointSchemas,
	scrapflyEndpointsNested,
} from './endpoints/catalog';
import type {
	ScrapflyEndpointInputs,
	ScrapflyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ScrapflySchema } from './schema';
import {
	matchScrapflyWebhook,
	scrapflyWebhookSchemas,
	scrapflyWebhooksNested,
} from './webhooks';

export type ScrapflyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy the API key of a project from the Scrapfly dashboard (scrapfly.io/dashboard). */
	key?: string;
	/**
	 * Webhook signing secrets: one secret, or secrets by webhook name (scrape
	 * and crawler webhooks, from the dashboard's webhook page) and by alert
	 * uuid (an alert's `hmac_key`). Left out, the plugin reads the account's
	 * stored webhook_signature: one secret, or the same map as a JSON object.
	 */
	webhookSecret?: string | Record<string, string>;
	hooks?: InternalScrapflyPlugin['hooks'];
	webhookHooks?: InternalScrapflyPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof scrapflyEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const scrapflyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ScrapflyContext = CorsairPluginContext<
	typeof ScrapflySchema,
	ScrapflyPluginOptions,
	undefined,
	typeof scrapflyAuthConfig
>;

export type ScrapflyKeyBuilderContext = KeyBuilderContext<
	ScrapflyPluginOptions,
	typeof scrapflyAuthConfig
>;

export type ScrapflyBoundEndpoints = BindEndpoints<
	typeof scrapflyEndpointsNested
>;

export type ScrapflyEndpoints = {
	[Id in keyof ScrapflyEndpointOutputs]: CorsairEndpoint<
		ScrapflyContext,
		ScrapflyEndpointInputs[Id],
		ScrapflyEndpointOutputs[Id]
	>;
};

export { scrapflyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const scrapflyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof scrapflyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseScrapflyPlugin<T extends ScrapflyPluginOptions> = CorsairPlugin<
	'scrapfly',
	typeof ScrapflySchema,
	typeof scrapflyEndpointsNested,
	typeof scrapflyWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof scrapflyAuthConfig
>;

export type InternalScrapflyPlugin = BaseScrapflyPlugin<ScrapflyPluginOptions>;

export type ExternalScrapflyPlugin<T extends ScrapflyPluginOptions> =
	BaseScrapflyPlugin<T>;

export function scrapfly<const T extends ScrapflyPluginOptions>(
	// Safe: every ScrapflyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ScrapflyPluginOptions & T = {} as ScrapflyPluginOptions & T,
): ExternalScrapflyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'scrapfly',
		schema: ScrapflySchema,
		options: options,
		hooks: options.hooks,
		endpoints: scrapflyEndpointsNested,
		webhooks: scrapflyWebhooksNested,
		webhookSchemas: scrapflyWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: scrapflyAuthConfig,
		endpointMeta: scrapflyEndpointMeta,
		endpointSchemas: scrapflyEndpointSchemas,
		pluginWebhookMatcher: matchScrapflyWebhook,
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
		keyBuilder: async (ctx: ScrapflyKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (
					typeof options.webhookSecret === 'string' &&
					options.webhookSecret
				) {
					return options.webhookSecret;
				}
				if (
					typeof options.webhookSecret === 'object' &&
					Object.keys(options.webhookSecret).length > 0
				) {
					return JSON.stringify(options.webhookSecret);
				}
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('scrapfly', 'webhook_signature');
				}
				return secret;
			}
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('scrapfly', 'api_key');
			return storedKey;
		},
	} satisfies InternalScrapflyPlugin;
}

export {
	createScrapflyOperation,
	getScrapflyInputSchema,
	getScrapflyOutputSchema,
	SCRAPFLY_OPERATION_IDS,
} from './endpoints';
export type {
	ScrapflyEndpointInputs,
	ScrapflyEndpointOutputs,
	ScrapflyJsonValue,
	ScrapflyOperationId,
} from './endpoints/types';
export {
	ScrapflyEndpointInputSchemas,
	ScrapflyEndpointOutputSchemas,
} from './endpoints/types';
export type {
	ScrapflyAlertEvent,
	ScrapflyCrawlerEvent,
	ScrapflyScrapeResult,
} from './webhooks';
