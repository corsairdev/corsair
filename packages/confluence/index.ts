import type {
	AuthTypes,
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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	ConfluenceSiteLookupError,
	normalizeConfluenceCloudUrl,
	resolveConfluenceCloudResource,
} from './client';
import { Pages, Spaces } from './endpoints';
import type {
	ConfluenceEndpointInputs,
	ConfluenceEndpointOutputs,
} from './endpoints/types';
import {
	ConfluenceEndpointInputSchemas,
	ConfluenceEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ConfluenceSchema } from './schema';

export type ConfluencePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	/** Atlassian account email used with a Confluence Cloud API token. */
	email?: string;
	/** Confluence Cloud URL, e.g. 'https://your-domain.atlassian.net'. */
	cloudUrl?: string;
	hooks?: InternalConfluencePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof confluenceEndpointsNested>;
};

export type ConfluenceContext = CorsairPluginContext<
	typeof ConfluenceSchema,
	ConfluencePluginOptions,
	undefined,
	typeof confluenceAuthConfig
>;

export type ConfluenceKeyBuilderContext = KeyBuilderContext<
	ConfluencePluginOptions,
	typeof confluenceAuthConfig
>;

export type ConfluenceBoundEndpoints = BindEndpoints<
	typeof confluenceEndpointsNested
>;

type ConfluenceEndpoint<K extends keyof ConfluenceEndpointOutputs> =
	CorsairEndpoint<
		ConfluenceContext,
		ConfluenceEndpointInputs[K],
		ConfluenceEndpointOutputs[K]
	>;

export type ConfluenceEndpoints = {
	pagesGet: ConfluenceEndpoint<'pagesGet'>;
	pagesSearch: ConfluenceEndpoint<'pagesSearch'>;
	spacesList: ConfluenceEndpoint<'spacesList'>;
};

const confluenceEndpointsNested = {
	pages: {
		get: Pages.get,
		search: Pages.search,
	},
	spaces: {
		list: Spaces.list,
	},
} as const;

export const confluenceEndpointSchemas = {
	'pages.get': {
		input: ConfluenceEndpointInputSchemas.pagesGet,
		output: ConfluenceEndpointOutputSchemas.pagesGet,
	},
	'pages.search': {
		input: ConfluenceEndpointInputSchemas.pagesSearch,
		output: ConfluenceEndpointOutputSchemas.pagesSearch,
	},
	'spaces.list': {
		input: ConfluenceEndpointInputSchemas.spacesList,
		output: ConfluenceEndpointOutputSchemas.spacesList,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof confluenceEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const confluenceEndpointMeta = {
	'pages.get': {
		riskLevel: 'read',
		description: 'List Confluence pages',
	},
	'pages.search': {
		riskLevel: 'read',
		description: 'Search Confluence pages via CQL',
	},
	'spaces.list': {
		riskLevel: 'read',
		description: 'List Confluence spaces',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof confluenceEndpointsNested
>;

export const confluenceAuthConfig = {
	api_key: {
		account: ['email', 'cloud_url'] as const,
	},
	oauth_2: {
		account: ['cloud_id', 'cloud_url'] as const,
	},
	managed: {
		account: ['cloud_id', 'cloud_url'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseConfluencePlugin<T extends ConfluencePluginOptions> =
	CorsairPlugin<
		'confluence',
		typeof ConfluenceSchema,
		typeof confluenceEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof confluenceAuthConfig
	>;

export type InternalConfluencePlugin =
	BaseConfluencePlugin<ConfluencePluginOptions>;

export type ExternalConfluencePlugin<T extends ConfluencePluginOptions> =
	BaseConfluencePlugin<T>;

export function confluence<const T extends ConfluencePluginOptions>(
	incomingOptions: ConfluencePluginOptions & T = {} as ConfluencePluginOptions &
		T,
): ExternalConfluencePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'confluence',
		authConfig: confluenceAuthConfig,
		oauthConfig: {
			providerName: 'Confluence',
			authUrl: 'https://auth.atlassian.com/authorize',
			tokenUrl: 'https://auth.atlassian.com/oauth/token',
			scopes: [
				'read:page:confluence',
				'read:space:confluence',
				'search:confluence',
				'offline_access',
			],
			authParams: { audience: 'api.atlassian.com', prompt: 'consent' },
		},
		schema: ConfluenceSchema,
		options: options,
		hooks: options.hooks,
		endpoints: confluenceEndpointsNested,
		webhooks: {},
		endpointMeta: confluenceEndpointMeta,
		endpointSchemas: confluenceEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: ConfluenceKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				if (ctx.authType !== 'api_key' || options.key.includes(':')) {
					return options.key;
				}
				if (!options.email) {
					throw new AuthMissingError('confluence', 'email');
				}
				return `${options.email}:${options.key}`;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const apiToken = await ctx.keys.get_api_key();
				if (!apiToken) {
					throw new AuthMissingError('confluence', 'api_key');
				}
				if (apiToken.includes(':')) return apiToken;

				const email = await ctx.keys.get_email();
				if (!email) {
					throw new AuthMissingError('confluence', 'email');
				}
				return `${email}:${apiToken}`;
			}

			if (
				source === 'endpoint' &&
				(ctx.authType === 'oauth_2' || ctx.authType === 'managed')
			) {
				const accessToken =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'confluence')
						: await getOAuthAccessToken(ctx, {
								plugin: 'confluence',
								tokenUrl: 'https://auth.atlassian.com/oauth/token',
								bodyFormat: 'json',
							});

				// Atlassian Cloud API calls are keyed by the site's cloud_id: find it
				// once and keep it with the account, or look again when the configured
				// site changes. Managed delivery does not fill these fields, so both
				// flows look here.
				const [storedCloudId, storedCloudUrl] = await Promise.all([
					ctx.keys.get_cloud_id(),
					ctx.keys.get_cloud_url(),
				]);
				const configuredCloudUrl = options.cloudUrl ?? storedCloudUrl;
				const normalizedConfiguredUrl = configuredCloudUrl
					? normalizeConfluenceCloudUrl(configuredCloudUrl)
					: undefined;
				// The stored site is current when both fields are set and match the
				// configured site, if one is.
				const isCurrent = (
					cloudId: string | null | undefined,
					cloudUrl: string | null | undefined,
				) =>
					Boolean(cloudId) &&
					Boolean(cloudUrl) &&
					(!normalizedConfiguredUrl ||
						normalizedConfiguredUrl ===
							normalizeConfluenceCloudUrl(cloudUrl ?? ''));
				if (isCurrent(storedCloudId, storedCloudUrl)) {
					return accessToken;
				}

				// The refresh getOAuthAccessToken or resolveManagedAccessToken left on ctx.
				const refresh = (ctx as { _refreshAuth?: () => Promise<string> })
					._refreshAuth;
				const isRefused = (error: unknown) =>
					error instanceof ConfluenceSiteLookupError && error.status === 401;
				const lookUpSite = async () => {
					// Endpoints read the stored id on every call, so a lookup must never
					// clear an id another call has just stored. Look at the stored site
					// again inside the flight and stop if it is already current.
					const [cloudIdNow, cloudUrlNow] = await Promise.all([
						ctx.keys.get_cloud_id(),
						ctx.keys.get_cloud_url(),
					]);
					if (isCurrent(cloudIdNow, cloudUrlNow)) return accessToken;
					let token = accessToken;
					let resource: Awaited<
						ReturnType<typeof resolveConfluenceCloudResource>
					>;
					try {
						resource = await resolveConfluenceCloudResource(
							token,
							configuredCloudUrl,
						);
					} catch (error) {
						// Core's 401 retry only wraps the endpoint call, so a refused token
						// here would be reused until it expires. Refresh once and look
						// again; a second refusal means the sign-in is gone.
						if (!isRefused(error) || typeof refresh !== 'function') throw error;
						token = await refresh();
						try {
							resource = await resolveConfluenceCloudResource(
								token,
								configuredCloudUrl,
							);
						} catch (retryError) {
							if (isRefused(retryError)) {
								throw new AuthMissingError('confluence', ctx.authType);
							}
							throw retryError;
						}
					}
					// The id and URL are two writes. Clear the id first: if a later write
					// fails, the missing id makes the next call look again, and the URL
					// still there keeps the site that was chosen.
					await ctx.keys.set_cloud_id('');
					await ctx.keys.set_cloud_url(resource.url);
					await ctx.keys.set_cloud_id(resource.id);
					return token;
				};
				// One lookup per account at a time, so concurrent calls can't
				// interleave the writes. Core's key manager provides single_flight per
				// account; keys built by hand run the lookup directly.
				const flight = (
					ctx.keys as {
						single_flight?: <R>(
							name: string,
							run: () => Promise<R>,
						) => Promise<R>;
					}
				).single_flight;
				return typeof flight === 'function'
					? await flight('confluence-site', lookUpSite)
					: await lookUpSite();
			}

			throw new AuthMissingError('confluence', 'api_key');
		},
	} satisfies InternalConfluencePlugin;
}

export type {
	ConfluenceEndpointInputs,
	ConfluenceEndpointOutputs,
	PagesGetInput,
	PagesGetResponse,
	PagesSearchInput,
	PagesSearchResponse,
	SpacesListInput,
	SpacesListResponse,
} from './endpoints/types';
