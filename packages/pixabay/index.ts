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
import { Photos, Videos } from './endpoints';
import type {
	PixabayEndpointInputs,
	PixabayEndpointOutputs,
} from './endpoints/types';
import {
	PixabayEndpointInputSchemas,
	PixabayEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { PixabaySchema } from './schema';

export type PixabayPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's Pixabay key, in Corsair Cloud. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Pixabay API key, sent as the `key` query parameter. */
	key?: string;
	hooks?: InternalPixabayPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pixabayEndpointsNested>;
};

export type PixabayContext = CorsairPluginContext<
	typeof PixabaySchema,
	PixabayPluginOptions,
	undefined,
	typeof pixabayAuthConfig
>;

export type PixabayKeyBuilderContext = KeyBuilderContext<
	PixabayPluginOptions,
	typeof pixabayAuthConfig
>;

export type PixabayBoundEndpoints = BindEndpoints<
	typeof pixabayEndpointsNested
>;

type PixabayEndpoint<K extends keyof PixabayEndpointOutputs> = CorsairEndpoint<
	PixabayContext,
	PixabayEndpointInputs[K],
	PixabayEndpointOutputs[K]
>;

export type PixabayEndpoints = {
	[K in keyof PixabayEndpointOutputs]: PixabayEndpoint<K>;
};

const pixabayEndpointsNested = {
	photos: {
		search: Photos.search,
		get: Photos.get,
		download: Photos.download,
	},
	videos: {
		search: Videos.search,
		get: Videos.get,
		download: Videos.download,
	},
} as const;

export const pixabayEndpointSchemas = {
	'photos.search': {
		input: PixabayEndpointInputSchemas.photosSearch,
		output: PixabayEndpointOutputSchemas.photosSearch,
	},
	'photos.get': {
		input: PixabayEndpointInputSchemas.photosGet,
		output: PixabayEndpointOutputSchemas.photosGet,
	},
	'photos.download': {
		input: PixabayEndpointInputSchemas.photosDownload,
		output: PixabayEndpointOutputSchemas.photosDownload,
	},
	'videos.search': {
		input: PixabayEndpointInputSchemas.videosSearch,
		output: PixabayEndpointOutputSchemas.videosSearch,
	},
	'videos.get': {
		input: PixabayEndpointInputSchemas.videosGet,
		output: PixabayEndpointOutputSchemas.videosGet,
	},
	'videos.download': {
		input: PixabayEndpointInputSchemas.videosDownload,
		output: PixabayEndpointOutputSchemas.videosDownload,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof pixabayEndpointsNested
>;

const pixabayEndpointMeta = {
	'photos.search': {
		riskLevel: 'read',
		description:
			'Search free stock photos, illustrations and vector graphics by query, type, orientation, colour, category and language. Say the results are from Pixabay and credit the creator. The image links are temporary, so download an image to keep it',
	},
	'photos.get': {
		riskLevel: 'read',
		description:
			'Read one image by id, with its creator, its page and temporary links to each size',
	},
	'photos.download': {
		riskLevel: 'read',
		description:
			'Download an image in the size you pick, up to 25 MB, with who to credit. If Pixabay refuses this server, the error gives the link to open in a browser. For images someone will use, not for copying in bulk',
	},
	'videos.search': {
		riskLevel: 'read',
		description:
			'Search free stock videos by query, type, category and language. Say the results are from Pixabay and credit the creator',
	},
	'videos.get': {
		riskLevel: 'read',
		description:
			'Read one video by id, with its creator, its page and public links to each file',
	},
	'videos.download': {
		riskLevel: 'read',
		description:
			'Download a video file, the largest up to 25 MB unless you pick one, with who to credit. If Pixabay refuses this server, the error gives the link to open in a browser. For videos someone will use, not for copying in bulk',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof pixabayEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const pixabayManagedPricingCache = createManagedPricingCredentialCache();

export const pixabayAuthConfig = {
	api_key: {
		// Pixabay issues one API key per account; no account-level field is
		// needed beside it.
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type BasePixabayPlugin<T extends PixabayPluginOptions> = CorsairPlugin<
	'pixabay',
	typeof PixabaySchema,
	typeof pixabayEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof pixabayAuthConfig
>;

export type InternalPixabayPlugin = BasePixabayPlugin<PixabayPluginOptions>;

export type ExternalPixabayPlugin<T extends PixabayPluginOptions> =
	BasePixabayPlugin<T>;

export function pixabay<const T extends PixabayPluginOptions>(
	incomingOptions: PixabayPluginOptions & T = {} as PixabayPluginOptions & T,
): ExternalPixabayPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// managed_pricing runs on Corsair's key, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently.
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"pixabay: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Pixabay key. Drop `key`, or use authType 'api_key' to call Pixabay with your own key.",
		);
	}
	return {
		id: 'pixabay',
		authConfig: pixabayAuthConfig,
		schema: PixabaySchema,
		options: options,
		hooks: options.hooks,
		endpoints: pixabayEndpointsNested,
		webhooks: {},
		endpointMeta: pixabayEndpointMeta,
		endpointSchemas: pixabayEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: PixabayKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'pixabay',
					cache: pixabayManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) return res;
			}

			throw new AuthMissingError('pixabay', ctx.authType ?? 'api_key');
		},
	} satisfies InternalPixabayPlugin;
}

export type {
	Photo,
	PixabayEndpointInputs,
	PixabayEndpointOutputs,
	Video,
} from './endpoints/types';
