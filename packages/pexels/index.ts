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
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { Collections, Photos, Videos } from './endpoints';
import type {
	PexelsEndpointInputs,
	PexelsEndpointOutputs,
} from './endpoints/types';
import {
	PexelsEndpointInputSchemas,
	PexelsEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { PexelsSchema } from './schema';

export type PexelsPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's Pexels key, in Corsair Cloud. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Pexels API key, sent as the raw Authorization header. */
	key?: string;
	hooks?: InternalPexelsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pexelsEndpointsNested>;
};

export type PexelsContext = CorsairPluginContext<
	typeof PexelsSchema,
	PexelsPluginOptions,
	undefined,
	typeof pexelsAuthConfig
>;

export type PexelsKeyBuilderContext = KeyBuilderContext<
	PexelsPluginOptions,
	typeof pexelsAuthConfig
>;

export type PexelsBoundEndpoints = BindEndpoints<typeof pexelsEndpointsNested>;

type PexelsEndpoint<K extends keyof PexelsEndpointOutputs> = CorsairEndpoint<
	PexelsContext,
	PexelsEndpointInputs[K],
	PexelsEndpointOutputs[K]
>;

export type PexelsEndpoints = {
	[K in keyof PexelsEndpointOutputs]: PexelsEndpoint<K>;
};

const pexelsEndpointsNested = {
	photos: {
		search: Photos.search,
		get: Photos.get,
		curated: Photos.curated,
		download: Photos.download,
	},
	videos: {
		search: Videos.search,
		get: Videos.get,
		popular: Videos.popular,
		download: Videos.download,
	},
	collections: {
		list: Collections.list,
		listFeatured: Collections.listFeatured,
		listMedia: Collections.listMedia,
	},
} as const;

export const pexelsEndpointSchemas = {
	'photos.search': {
		input: PexelsEndpointInputSchemas.photosSearch,
		output: PexelsEndpointOutputSchemas.photosSearch,
	},
	'photos.get': {
		input: PexelsEndpointInputSchemas.photosGet,
		output: PexelsEndpointOutputSchemas.photosGet,
	},
	'photos.curated': {
		input: PexelsEndpointInputSchemas.photosCurated,
		output: PexelsEndpointOutputSchemas.photosCurated,
	},
	'photos.download': {
		input: PexelsEndpointInputSchemas.photosDownload,
		output: PexelsEndpointOutputSchemas.photosDownload,
	},
	'videos.search': {
		input: PexelsEndpointInputSchemas.videosSearch,
		output: PexelsEndpointOutputSchemas.videosSearch,
	},
	'videos.get': {
		input: PexelsEndpointInputSchemas.videosGet,
		output: PexelsEndpointOutputSchemas.videosGet,
	},
	'videos.popular': {
		input: PexelsEndpointInputSchemas.videosPopular,
		output: PexelsEndpointOutputSchemas.videosPopular,
	},
	'videos.download': {
		input: PexelsEndpointInputSchemas.videosDownload,
		output: PexelsEndpointOutputSchemas.videosDownload,
	},
	'collections.list': {
		input: PexelsEndpointInputSchemas.collectionsList,
		output: PexelsEndpointOutputSchemas.collectionsList,
	},
	'collections.listFeatured': {
		input: PexelsEndpointInputSchemas.collectionsListFeatured,
		output: PexelsEndpointOutputSchemas.collectionsListFeatured,
	},
	'collections.listMedia': {
		input: PexelsEndpointInputSchemas.collectionsListMedia,
		output: PexelsEndpointOutputSchemas.collectionsListMedia,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof pexelsEndpointsNested
>;

const pexelsEndpointMeta = {
	'photos.search': {
		riskLevel: 'read',
		description:
			'Search free stock photos by query, orientation, size, colour and language. Credit the photographer and link to Pexels where you use one',
	},
	'photos.get': {
		riskLevel: 'read',
		description: 'Read one photo by id, with public links to each size',
	},
	'photos.curated': {
		riskLevel: 'read',
		description: 'List the curated photo feed',
	},
	'photos.download': {
		riskLevel: 'read',
		description:
			'Download a photo in the size you pick, up to 25 MB, with who to credit. An app that takes a file URL can take the link from photos.get instead',
	},
	'videos.search': {
		riskLevel: 'read',
		description:
			'Search free stock videos by query, orientation, size and language. Credit the creator and link to Pexels where you use one',
	},
	'videos.get': {
		riskLevel: 'read',
		description: 'Read one video by id, with public links to each file',
	},
	'videos.popular': {
		riskLevel: 'read',
		description: 'List the popular videos, filtered by size and duration',
	},
	'videos.download': {
		riskLevel: 'read',
		description:
			'Download a video file, the largest up to 25 MB unless you pick one, with who to credit. An app that takes a file URL can take the link from videos.get instead',
	},
	'collections.list': {
		riskLevel: 'read',
		description:
			"List the key owner's own collections. Needs your own Pexels key",
	},
	'collections.listFeatured': {
		riskLevel: 'read',
		description: 'List the featured collections',
	},
	'collections.listMedia': {
		riskLevel: 'read',
		description: 'List the photos and videos of a collection, filtered by type',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof pexelsEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const pexelsManagedPricingCache = createManagedPricingCredentialCache();

export const pexelsAuthConfig = {
	api_key: {
		// Pexels issues one API key per account; no account-level field is
		// needed beside it.
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type BasePexelsPlugin<T extends PexelsPluginOptions> = CorsairPlugin<
	'pexels',
	typeof PexelsSchema,
	typeof pexelsEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof pexelsAuthConfig
>;

export type InternalPexelsPlugin = BasePexelsPlugin<PexelsPluginOptions>;

export type ExternalPexelsPlugin<T extends PexelsPluginOptions> =
	BasePexelsPlugin<T>;

export function pexels<const T extends PexelsPluginOptions>(
	incomingOptions: PexelsPluginOptions & T = {} as PexelsPluginOptions & T,
): ExternalPexelsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// managed_pricing runs on Corsair's key, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently.
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"pexels: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Pexels key. Drop `key`, or use authType 'api_key' to call Pexels with your own key.",
		);
	}
	return {
		id: 'pexels',
		authConfig: pexelsAuthConfig,
		schema: PexelsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pexelsEndpointsNested,
		webhooks: {},
		endpointMeta: pexelsEndpointMeta,
		endpointSchemas: pexelsEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: PexelsKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'pexels',
					cache: pexelsManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) return res;
			}

			throw new AuthMissingError('pexels', ctx.authType ?? 'api_key');
		},
	} satisfies InternalPexelsPlugin;
}

export type {
	Collection,
	CollectionMedia,
	PexelsEndpointInputs,
	PexelsEndpointOutputs,
	Photo,
	Video,
} from './endpoints/types';
