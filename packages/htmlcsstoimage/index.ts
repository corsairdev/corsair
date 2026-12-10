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
	htmlcsstoimageEndpointMeta as generatedEndpointMeta,
	htmlcsstoimageEndpointSchemas,
	htmlcsstoimageEndpointsNested,
} from './endpoints/catalog';
import type {
	HtmlCssToImageEndpointInputs,
	HtmlCssToImageEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HtmlCssToImageSchema } from './schema';
import {
	htmlcsstoimageWebhookSchemas,
	htmlcsstoimageWebhooks,
	matchHtmlCssToImageTenant,
	matchHtmlCssToImageWebhook,
	protectHtmlCssToImageHooks,
} from './webhooks';

function basicKey(value: string): string {
	return value.includes(':')
		? Buffer.from(value, 'utf8').toString('base64')
		: value;
}

export type HtmlCssToImagePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the dashboard API ID and key as apiId:apiKey, or supply that pair in base64. */
	key?: string;
	/** Default tenant’s Standard Webhooks signing secret from the webhook settings. */
	webhookSecret?: string;
	webhookHooks?: InternalHtmlCssToImagePlugin['webhookHooks'];
	/**
	 * Override the HTML/CSS to Image API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalHtmlCssToImagePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof htmlcsstoimageEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const htmlcsstoimageAuthConfig = {
	api_key: { account: ['webhook_route_id'] },
} as const satisfies PluginAuthConfig;

export type HtmlCssToImageContext = CorsairPluginContext<
	typeof HtmlCssToImageSchema,
	HtmlCssToImagePluginOptions,
	undefined,
	typeof htmlcsstoimageAuthConfig
>;

export type HtmlCssToImageKeyBuilderContext = KeyBuilderContext<
	HtmlCssToImagePluginOptions,
	typeof htmlcsstoimageAuthConfig
>;

export type HtmlCssToImageBoundEndpoints = BindEndpoints<
	typeof htmlcsstoimageEndpointsNested
>;

export type HtmlCssToImageEndpoints = {
	[Id in keyof HtmlCssToImageEndpointOutputs]: CorsairEndpoint<
		HtmlCssToImageContext,
		HtmlCssToImageEndpointInputs[Id],
		HtmlCssToImageEndpointOutputs[Id]
	>;
};

export { htmlcsstoimageEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const htmlcsstoimageEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof htmlcsstoimageEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHtmlCssToImagePlugin<T extends HtmlCssToImagePluginOptions> =
	CorsairPlugin<
		'htmlcsstoimage',
		typeof HtmlCssToImageSchema,
		typeof htmlcsstoimageEndpointsNested,
		typeof htmlcsstoimageWebhooks,
		T,
		typeof defaultAuthType,
		typeof htmlcsstoimageAuthConfig
	>;

export type InternalHtmlCssToImagePlugin =
	BaseHtmlCssToImagePlugin<HtmlCssToImagePluginOptions>;

export type ExternalHtmlCssToImagePlugin<
	T extends HtmlCssToImagePluginOptions,
> = BaseHtmlCssToImagePlugin<T>;

export function htmlcsstoimage<const T extends HtmlCssToImagePluginOptions>(
	// Safe: every HtmlCssToImagePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HtmlCssToImagePluginOptions &
		T = {} as HtmlCssToImagePluginOptions & T,
): ExternalHtmlCssToImagePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'htmlcsstoimage',
		schema: HtmlCssToImageSchema,
		options: options,
		hooks: options.hooks,
		endpoints: htmlcsstoimageEndpointsNested,
		webhooks: htmlcsstoimageWebhooks,
		webhookSchemas: htmlcsstoimageWebhookSchemas,
		webhookHooks: protectHtmlCssToImageHooks(options.webhookHooks),
		authConfig: htmlcsstoimageAuthConfig,
		endpointMeta: htmlcsstoimageEndpointMeta,
		endpointSchemas: htmlcsstoimageEndpointSchemas,
		pluginWebhookMatcher: matchHtmlCssToImageWebhook,
		pluginTenantWebhookMatcher: matchHtmlCssToImageTenant,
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
		keyBuilder: async (ctx: HtmlCssToImageKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (ctx.tenantId === 'default' && options.webhookSecret)
					return options.webhookSecret;
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ?? ''
				);
			}
			if (ctx.tenantId === 'default' && options.key) {
				return basicKey(options.key);
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('htmlcsstoimage', 'api_key');
			return basicKey(storedKey);
		},
	} satisfies InternalHtmlCssToImagePlugin;
}

export {
	createHtmlCssToImageOperation,
	getHtmlCssToImageInputSchema,
	getHtmlCssToImageOutputSchema,
	HTMLCSSTOIMAGE_OPERATION_IDS,
} from './endpoints';
export type {
	HtmlCssToImageEndpointInputs,
	HtmlCssToImageEndpointOutputs,
	HtmlCssToImageJsonValue,
	HtmlCssToImageOperationId,
} from './endpoints/types';
export {
	HtmlCssToImageEndpointInputSchemas,
	HtmlCssToImageEndpointOutputSchemas,
} from './endpoints/types';
