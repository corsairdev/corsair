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
import { Album, Image, Node, Profile, User } from './endpoints';
import type {
	SmugMugEndpointInputs,
	SmugMugEndpointOutputs,
} from './endpoints/types';
import {
	SmugMugEndpointInputSchemas,
	SmugMugEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SmugMugSchema } from './schema';

export type SmugMugPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Serialized OAuth 1.0a credential JSON for a single-tenant integration. */
	key?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof smugMugEndpointsNested>;
};

export type SmugMugContext = CorsairPluginContext<
	typeof SmugMugSchema,
	SmugMugPluginOptions
>;

export type SmugMugKeyBuilderContext = KeyBuilderContext<SmugMugPluginOptions>;
export type SmugMugBoundEndpoints = BindEndpoints<
	typeof smugMugEndpointsNested
>;

type SmugMugEndpoint<K extends keyof SmugMugEndpointOutputs> = CorsairEndpoint<
	SmugMugContext,
	SmugMugEndpointInputs[K],
	SmugMugEndpointOutputs[K]
>;

export type SmugMugEndpoints = {
	user: {
		get: SmugMugEndpoint<'userGet'>;
		rootNode: SmugMugEndpoint<'userRootNode'>;
		albums: SmugMugEndpoint<'userAlbums'>;
		recentImages: SmugMugEndpoint<'userRecentImages'>;
	};
	node: {
		get: SmugMugEndpoint<'nodeGet'>;
		children: SmugMugEndpoint<'nodeChildren'>;
		create: SmugMugEndpoint<'nodeCreate'>;
		update: SmugMugEndpoint<'nodeUpdate'>;
		delete: SmugMugEndpoint<'nodeDelete'>;
	};
	album: {
		get: SmugMugEndpoint<'albumGet'>;
		images: SmugMugEndpoint<'albumImages'>;
		update: SmugMugEndpoint<'albumUpdate'>;
		delete: SmugMugEndpoint<'albumDelete'>;
	};
	image: {
		get: SmugMugEndpoint<'imageGet'>;
		metadata: SmugMugEndpoint<'imageMetadata'>;
		sizes: SmugMugEndpoint<'imageSizes'>;
		sizeDetails: SmugMugEndpoint<'imageSizeDetails'>;
		update: SmugMugEndpoint<'imageUpdate'>;
		delete: SmugMugEndpoint<'imageDelete'>;
		upload: SmugMugEndpoint<'imageUpload'>;
	};
	profile: {
		get: SmugMugEndpoint<'profileGet'>;
		update: SmugMugEndpoint<'profileUpdate'>;
	};
};

const smugMugEndpointsNested = {
	user: {
		get: User.get,
		rootNode: User.rootNode,
		albums: User.albums,
		recentImages: User.recentImages,
	},
	node: {
		get: Node.get,
		children: Node.children,
		create: Node.create,
		update: Node.update,
		delete: Node.delete,
	},
	album: {
		get: Album.get,
		images: Album.images,
		update: Album.update,
		delete: Album.delete,
	},
	image: {
		get: Image.get,
		metadata: Image.metadata,
		sizes: Image.sizes,
		sizeDetails: Image.sizeDetails,
		update: Image.update,
		delete: Image.delete,
		upload: Image.upload,
	},
	profile: {
		get: Profile.get,
		update: Profile.update,
	},
} as const;

export const smugmugEndpointSchemas = {
	'user.get': {
		input: SmugMugEndpointInputSchemas.userGet,
		output: SmugMugEndpointOutputSchemas.userGet,
	},
	'user.rootNode': {
		input: SmugMugEndpointInputSchemas.userRootNode,
		output: SmugMugEndpointOutputSchemas.userRootNode,
	},
	'user.albums': {
		input: SmugMugEndpointInputSchemas.userAlbums,
		output: SmugMugEndpointOutputSchemas.userAlbums,
	},
	'user.recentImages': {
		input: SmugMugEndpointInputSchemas.userRecentImages,
		output: SmugMugEndpointOutputSchemas.userRecentImages,
	},
	'node.get': {
		input: SmugMugEndpointInputSchemas.nodeGet,
		output: SmugMugEndpointOutputSchemas.nodeGet,
	},
	'node.children': {
		input: SmugMugEndpointInputSchemas.nodeChildren,
		output: SmugMugEndpointOutputSchemas.nodeChildren,
	},
	'node.create': {
		input: SmugMugEndpointInputSchemas.nodeCreate,
		output: SmugMugEndpointOutputSchemas.nodeCreate,
	},
	'node.update': {
		input: SmugMugEndpointInputSchemas.nodeUpdate,
		output: SmugMugEndpointOutputSchemas.nodeUpdate,
	},
	'node.delete': {
		input: SmugMugEndpointInputSchemas.nodeDelete,
		output: SmugMugEndpointOutputSchemas.nodeDelete,
	},
	'album.get': {
		input: SmugMugEndpointInputSchemas.albumGet,
		output: SmugMugEndpointOutputSchemas.albumGet,
	},
	'album.images': {
		input: SmugMugEndpointInputSchemas.albumImages,
		output: SmugMugEndpointOutputSchemas.albumImages,
	},
	'album.update': {
		input: SmugMugEndpointInputSchemas.albumUpdate,
		output: SmugMugEndpointOutputSchemas.albumUpdate,
	},
	'album.delete': {
		input: SmugMugEndpointInputSchemas.albumDelete,
		output: SmugMugEndpointOutputSchemas.albumDelete,
	},
	'image.get': {
		input: SmugMugEndpointInputSchemas.imageGet,
		output: SmugMugEndpointOutputSchemas.imageGet,
	},
	'image.metadata': {
		input: SmugMugEndpointInputSchemas.imageMetadata,
		output: SmugMugEndpointOutputSchemas.imageMetadata,
	},
	'image.sizes': {
		input: SmugMugEndpointInputSchemas.imageSizes,
		output: SmugMugEndpointOutputSchemas.imageSizes,
	},
	'image.sizeDetails': {
		input: SmugMugEndpointInputSchemas.imageSizeDetails,
		output: SmugMugEndpointOutputSchemas.imageSizeDetails,
	},
	'image.update': {
		input: SmugMugEndpointInputSchemas.imageUpdate,
		output: SmugMugEndpointOutputSchemas.imageUpdate,
	},
	'image.delete': {
		input: SmugMugEndpointInputSchemas.imageDelete,
		output: SmugMugEndpointOutputSchemas.imageDelete,
	},
	'image.upload': {
		input: SmugMugEndpointInputSchemas.imageUpload,
		output: SmugMugEndpointOutputSchemas.imageUpload,
	},
	'profile.get': {
		input: SmugMugEndpointInputSchemas.profileGet,
		output: SmugMugEndpointOutputSchemas.profileGet,
	},
	'profile.update': {
		input: SmugMugEndpointInputSchemas.profileUpdate,
		output: SmugMugEndpointOutputSchemas.profileUpdate,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof smugMugEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key';

const smugMugEndpointMeta = {
	'user.get': {
		riskLevel: 'read',
		description: 'Read a public or authorized SmugMug user resource.',
	},
	'user.rootNode': {
		riskLevel: 'read',
		description: 'Read the root node for a SmugMug user.',
	},
	'user.albums': {
		riskLevel: 'read',
		description: 'List a user’s albums with count/start pagination.',
	},
	'user.recentImages': {
		riskLevel: 'read',
		description: 'List a user’s recent images with count/start pagination.',
	},
	'node.get': {
		riskLevel: 'read',
		description: 'Read a folder, album, or page node.',
	},
	'node.children': {
		riskLevel: 'read',
		description: 'List a node’s children with count/start pagination.',
	},
	'node.create': {
		riskLevel: 'write',
		description: 'Create a folder, album, or page beneath a node.',
	},
	'node.update': {
		riskLevel: 'write',
		description: 'Update documented mutable node fields.',
	},
	'node.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a node.',
	},
	'album.get': {
		riskLevel: 'read',
		description: 'Read an album and its settings.',
	},
	'album.images': {
		riskLevel: 'read',
		description: 'List album images with count/start pagination.',
	},
	'album.update': {
		riskLevel: 'write',
		description: 'Update documented album settings.',
	},
	'album.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete an album.',
	},
	'image.get': {
		riskLevel: 'read',
		description: 'Read image metadata and links.',
	},
	'image.metadata': {
		riskLevel: 'read',
		description: 'Read the extended metadata recorded for an image.',
	},
	'image.sizes': {
		riskLevel: 'read',
		description: 'Read the available size choices for an image.',
	},
	'image.sizeDetails': {
		riskLevel: 'read',
		description: 'Read the raw media URLs and dimensions for an image.',
	},
	'image.update': {
		riskLevel: 'write',
		description: 'Update documented image metadata.',
	},
	'image.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete an image.',
	},
	'image.upload': {
		riskLevel: 'write',
		description: 'Upload a photo or video to a SmugMug album.',
	},
	'profile.get': {
		riskLevel: 'read',
		description: 'Read the public profile for a user.',
	},
	'profile.update': {
		riskLevel: 'write',
		description: 'Update a user’s profile biography.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof smugMugEndpointsNested>;

export const smugMugAuthConfig = {
	api_key: { account: ['tenant_external_id'] as const },
} as const satisfies PluginAuthConfig;

export type BaseSmugMugPlugin<T extends SmugMugPluginOptions> = CorsairPlugin<
	'smugmug',
	typeof SmugMugSchema,
	typeof smugMugEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;

export type InternalSmugMugPlugin = BaseSmugMugPlugin<SmugMugPluginOptions>;
export type ExternalSmugMugPlugin<T extends SmugMugPluginOptions> =
	BaseSmugMugPlugin<T>;

export function smugmug<const T extends SmugMugPluginOptions>(
	incomingOptions: SmugMugPluginOptions & T = {} as SmugMugPluginOptions & T,
): ExternalSmugMugPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'smugmug',
		authConfig: smugMugAuthConfig,
		schema: SmugMugSchema,
		options,
		endpoints: smugMugEndpointsNested,
		webhooks: {},
		endpointMeta: smugMugEndpointMeta,
		endpointSchemas: smugmugEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: SmugMugKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('smugmug', 'api_key');
			const credential = await ctx.keys.get_api_key();
			if (!credential) throw new AuthMissingError('smugmug', 'api_key');
			return credential;
		},
	} satisfies InternalSmugMugPlugin;
}

export type { SmugMugEndpointInputs, SmugMugEndpointOutputs };
export type { SmugMugCredentials } from './client';
export {
	createOAuthAuthorization,
	makeSmugMugRequest,
	makeSmugMugUpload,
	oauthEncode,
	SmugMugCredentialsSchema,
} from './client';
export {
	SmugMugApiResponseSchema,
	SmugMugDeleteResponseSchema,
	SmugMugUploadResponseSchema,
} from './endpoints/types';
