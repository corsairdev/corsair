import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	contentfulEndpointMeta,
	contentfulEndpointSchemas,
	contentfulEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ContentfulSchema } from './schema';
import {
	authenticatedHooks,
	contentfulWebhookContract,
	matches,
	schemas,
	webhooks,
} from './webhooks';

export const contentfulAuthConfig = {
	api_key: { account: ['delivery_token', 'delivery_space_id', 'region'] },
} as const satisfies PluginAuthConfig;

export type ContentfulPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	deliveryToken?: string;
	deliverySpaceId?: string;
	region?: 'us' | 'eu';
	/** Public HTTPS receiver URL or a lookup in your trusted tenant configuration. */
	webhookUrl?: string | ((tenantId: string) => string | undefined);
	webhookSecret?: string;
	webhookHooks?: ContentfulPlugin<ContentfulPluginOptions>['webhookHooks'];
	hooks?: ContentfulPlugin<ContentfulPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof contentfulEndpoints>;
};

export type ContentfulContext = CorsairPluginContext<
	typeof ContentfulSchema,
	ContentfulPluginOptions,
	undefined,
	typeof contentfulAuthConfig
>;
export type ContentfulBoundEndpoints = BindEndpoints<
	typeof contentfulEndpoints
>;
export type ContentfulPlugin<T extends ContentfulPluginOptions> = CorsairPlugin<
	'contentful',
	typeof ContentfulSchema,
	typeof contentfulEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof contentfulAuthConfig
>;
export { contentfulEndpointSchemas, contentfulWebhookContract };
export {
	contentfulEndpointInputSchemas,
	contentfulEndpointOutputSchemas,
} from './endpoints/types';

async function stored(
	read: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function contentful<const T extends ContentfulPluginOptions>(
	incoming: ContentfulPluginOptions & T = {} as ContentfulPluginOptions & T,
): ContentfulPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'contentful',
		authConfig: contentfulAuthConfig,
		schema: ContentfulSchema,
		options,
		hooks: options.hooks,
		endpoints: contentfulEndpoints,
		webhooks,
		webhookSchemas: schemas satisfies RequiredPluginWebhookSchemas<
			typeof webhooks
		>,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		endpointMeta: contentfulEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof contentfulEndpoints
		>,
		endpointSchemas:
			contentfulEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof contentfulEndpoints
			>,
		pluginWebhookMatcher: matches,
		webhookContract: contentfulWebhookContract,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(([k]) => !Object.hasOwn(custom, k)),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				ContentfulPluginOptions,
				typeof contentfulAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature())) ??
					(fallback ? options.webhookSecret : undefined);
				if (!secret?.trim())
					throw new AuthMissingError('contentful', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';

			const key =
				(await stored(() => ctx.keys?.get_api_key())) ??
				(fallback ? options.key : undefined);
			const deliveryToken =
				(await stored(() => ctx.keys?.get_delivery_token())) ??
				(fallback ? options.deliveryToken : undefined);
			const space =
				(await stored(() => ctx.keys?.get_delivery_space_id())) ??
				(fallback ? options.deliverySpaceId : undefined);
			const region =
				((await stored(() => ctx.keys?.get_region())) ??
					(fallback ? options.region : undefined)) ||
				'us';
			if (
				!key ||
				!/^[!-~]+$/.test(key) ||
				!['us', 'eu'].includes(region) ||
				(space && (!/^[a-zA-Z0-9_-]+$/.test(space) || deliveryToken))
			)
				throw new AuthMissingError('contentful', 'api_key');
			return JSON.stringify({
				region,
				management: space ? undefined : key,
				delivery: space ? key : deliveryToken || undefined,
				space: space || undefined,
			});
		},
	};
}

/** Start the documented implicit grant. The HTTPS client must check state before storing the returned bearer token. */
export function contentfulAuthorizationUrl(options: {
	clientId: string;
	redirectUri: string;
	state: string;
	scope: 'content_management_read' | 'content_management_manage';
}) {
	const { clientId, redirectUri, state, scope } = options;
	if (!clientId.trim() || !state.trim() || !URL.canParse(redirectUri))
		throw new Error('Invalid OAuth parameters');
	const redirect = new URL(redirectUri);
	if (
		redirect.protocol !== 'https:' ||
		redirect.username ||
		redirect.password ||
		redirect.hash
	)
		throw new Error('Invalid OAuth redirect');
	const url = new URL('https://be.contentful.com/oauth/authorize');
	url.search = new URLSearchParams({
		client_id: clientId,
		redirect_uri: redirectUri,
		state,
		scope,
		response_type: 'token',
	}).toString();
	return url.toString();
}
