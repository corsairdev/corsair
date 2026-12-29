import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { SmugMugRequestOptions } from '../client';
import { makeSmugMugRequest, makeSmugMugUpload, oauthEncode } from '../client';
import type { SmugMugContext } from '../index';
import type { SmugMugEndpointInputs } from './types';
import {
	SmugMugDeleteResponseSchema,
	SmugMugEndpointInputSchemas,
	SmugMugEndpointOutputSchemas,
	SmugMugUploadResponseSchema,
} from './types';

type EndpointName = keyof typeof SmugMugEndpointOutputSchemas;

async function request<TOutput>(
	ctx: SmugMugContext,
	event: `smugmug.${string}`,
	options: SmugMugRequestOptions,
	schema: z.ZodType<TOutput>,
): Promise<TOutput> {
	const result = await makeSmugMugRequest(ctx.key, options);
	const parsed = schema.parse(result);
	await logEventFromContext(ctx, event, {}, 'completed');
	return parsed;
}

function pageQuery(input: { count?: number; start?: number }) {
	return {
		...(input.count === undefined ? {} : { count: input.count }),
		...(input.start === undefined ? {} : { start: input.start }),
	};
}

function folderBase(input: { nickname: string; folderPath?: string }): string {
	const path = input.folderPath
		? `/${input.folderPath.split('/').map(oauthEncode).join('/')}`
		: '';
	return `/api/v2/folder/user/${oauthEncode(input.nickname)}${path}`;
}

function folderListQuery(input: {
	folderId?: string;
	count?: number;
	start?: number;
}) {
	return {
		...(input.folderId === undefined ? {} : { FolderID: input.folderId }),
		...pageQuery(input),
	};
}

function searchQuery(input: {
	Scope: string;
	Text?: string;
	SortMethod?: string;
	SortDirection?: 'Ascending' | 'Descending';
	count?: number;
	start?: number;
}) {
	return {
		Scope: input.Scope,
		...(input.Text === undefined ? {} : { Text: input.Text }),
		...(input.SortMethod === undefined ? {} : { SortMethod: input.SortMethod }),
		...(input.SortDirection === undefined
			? {}
			: { SortDirection: input.SortDirection }),
		...pageQuery(input),
	};
}

function commentPath(
	parentType: 'Album' | 'Image' | 'Node',
	parentId: string,
): string {
	if (parentType === 'Album') return `/api/v2/album/${parentId}!comments`;
	if (parentType === 'Image') return `/api/v2/image/${parentId}!comments`;
	return `/api/v2/node/${parentId}!comments`;
}

export const User = {
	get: async (ctx: SmugMugContext, input: SmugMugEndpointInputs['userGet']) => {
		const value = SmugMugEndpointInputSchemas.userGet.parse(input);
		return request(
			ctx,
			'smugmug.user.get',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}`,
			},
			SmugMugEndpointOutputSchemas.userGet,
		);
	},
	rootNode: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userRootNode'],
	) => {
		const value = SmugMugEndpointInputSchemas.userRootNode.parse(input);
		return request(
			ctx,
			'smugmug.user.rootNode',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!rootnode`,
			},
			SmugMugEndpointOutputSchemas.userRootNode,
		);
	},
	albums: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userAlbums'],
	) => {
		const value = SmugMugEndpointInputSchemas.userAlbums.parse(input);
		return request(
			ctx,
			'smugmug.user.albums',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!albums`,
				query: {
					...(value.Order === undefined ? {} : { Order: value.Order }),
					...pageQuery(value),
				},
			},
			SmugMugEndpointOutputSchemas.userAlbums,
		);
	},
	recentImages: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userRecentImages'],
	) => {
		const value = SmugMugEndpointInputSchemas.userRecentImages.parse(input);
		return request(
			ctx,
			'smugmug.user.recentImages',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!recentimages`,
				query: pageQuery(value),
			},
			SmugMugEndpointOutputSchemas.userRecentImages,
		);
	},
	geoMedia: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userGeoMedia'],
	) => {
		const value = SmugMugEndpointInputSchemas.userGeoMedia.parse(input);
		return request(
			ctx,
			'smugmug.user.geoMedia',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!geomedia`,
				query: {
					...(value.MediaType === undefined
						? {}
						: { MediaType: value.MediaType }),
					...(value.SortMethod === undefined
						? {}
						: { SortMethod: value.SortMethod }),
					...pageQuery(value),
				},
			},
			SmugMugEndpointOutputSchemas.userGeoMedia,
		);
	},
	popularMedia: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userPopularMedia'],
	) => {
		const value = SmugMugEndpointInputSchemas.userPopularMedia.parse(input);
		return request(
			ctx,
			'smugmug.user.popularMedia',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!popularmedia`,
				query: {
					...(value.MediaType === undefined
						? {}
						: { MediaType: value.MediaType }),
					...pageQuery(value),
				},
			},
			SmugMugEndpointOutputSchemas.userPopularMedia,
		);
	},
	imageSearch: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userImageSearch'],
	) => {
		const value = SmugMugEndpointInputSchemas.userImageSearch.parse(input);
		return request(
			ctx,
			'smugmug.user.imageSearch',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!imagesearch`,
				query: {
					q: value.q,
					...(value.Order === undefined ? {} : { Order: value.Order }),
					...pageQuery(value),
				},
			},
			SmugMugEndpointOutputSchemas.userImageSearch,
		);
	},
	featuredAlbums: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userFeaturedAlbums'],
	) => {
		const value = SmugMugEndpointInputSchemas.userFeaturedAlbums.parse(input);
		return request(
			ctx,
			'smugmug.user.featuredAlbums',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!featuredalbums`,
				query: pageQuery(value),
			},
			SmugMugEndpointOutputSchemas.userFeaturedAlbums,
		);
	},
	topKeywords: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userTopKeywords'],
	) => {
		const value = SmugMugEndpointInputSchemas.userTopKeywords.parse(input);
		return request(
			ctx,
			'smugmug.user.topKeywords',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!topkeywords`,
				query: {
					...(value.NodeURI === undefined ? {} : { NodeURI: value.NodeURI }),
					...(value.NumKeywords === undefined
						? {}
						: { NumKeywords: value.NumKeywords }),
				},
			},
			SmugMugEndpointOutputSchemas.userTopKeywords,
		);
	},
	features: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userFeatures'],
	) => {
		const value = SmugMugEndpointInputSchemas.userFeatures.parse(input);
		return request(
			ctx,
			'smugmug.user.features',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!features`,
			},
			SmugMugEndpointOutputSchemas.userFeatures,
		);
	},
	siteSettings: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userSiteSettings'],
	) => {
		const value = SmugMugEndpointInputSchemas.userSiteSettings.parse(input);
		return request(
			ctx,
			'smugmug.user.siteSettings',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!sitesettings`,
			},
			SmugMugEndpointOutputSchemas.userSiteSettings,
		);
	},
	urlPathLookup: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userUrlPathLookup'],
	) => {
		const value = SmugMugEndpointInputSchemas.userUrlPathLookup.parse(input);
		return request(
			ctx,
			'smugmug.user.urlPathLookup',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!urlpathlookup`,
				query: { urlpath: value.urlpath },
			},
			SmugMugEndpointOutputSchemas.userUrlPathLookup,
		);
	},
	bioImage: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userBioImage'],
	) => {
		const value = SmugMugEndpointInputSchemas.userBioImage.parse(input);
		return request(
			ctx,
			'smugmug.user.bioImage',
			{ method: 'GET', path: `/api/v2/user/${value.nickname}!bioimage` },
			SmugMugEndpointOutputSchemas.userBioImage,
		);
	},
	coverImage: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userCoverImage'],
	) => {
		const value = SmugMugEndpointInputSchemas.userCoverImage.parse(input);
		return request(
			ctx,
			'smugmug.user.coverImage',
			{ method: 'GET', path: `/api/v2/user/${value.nickname}!coverimage` },
			SmugMugEndpointOutputSchemas.userCoverImage,
		);
	},
	authUser: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userAuthUser'],
	) => {
		SmugMugEndpointInputSchemas.userAuthUser.parse(input);
		return request(
			ctx,
			'smugmug.user.authUser',
			{ method: 'GET', path: '/api/v2!authuser', account: true },
			SmugMugEndpointOutputSchemas.userAuthUser,
		);
	},
	siteUser: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['userSiteUser'],
	) => {
		SmugMugEndpointInputSchemas.userSiteUser.parse(input);
		return request(
			ctx,
			'smugmug.user.siteUser',
			{ method: 'GET', path: '/api/v2!siteuser' },
			SmugMugEndpointOutputSchemas.userSiteUser,
		);
	},
};

export const Search = {
	albums: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumSearch'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumSearch.parse(input);
		return request(
			ctx,
			'smugmug.search.albums',
			{
				method: 'GET',
				path: '/api/v2/album!search',
				query: searchQuery(value),
			},
			SmugMugEndpointOutputSchemas.albumSearch,
		);
	},
	nodes: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodeSearch'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodeSearch.parse(input);
		return request(
			ctx,
			'smugmug.search.nodes',
			{
				method: 'GET',
				path: '/api/v2/node!search',
				query: searchQuery(value),
			},
			SmugMugEndpointOutputSchemas.nodeSearch,
		);
	},
	images: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageSearch'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageSearch.parse(input);
		return request(
			ctx,
			'smugmug.search.images',
			{
				method: 'GET',
				path: '/api/v2/image!search',
				query: {
					...searchQuery(value),
					...(value.Keywords === undefined
						? {}
						: {
								Keywords:
									typeof value.Keywords === 'string'
										? value.Keywords
										: JSON.stringify(value.Keywords),
							}),
					...(value.Relevance === undefined
						? {}
						: { Relevance: value.Relevance }),
					...(value.DateTakenStart === undefined
						? {}
						: { DateTakenStart: value.DateTakenStart }),
					...(value.DateTakenEnd === undefined
						? {}
						: { DateTakenEnd: value.DateTakenEnd }),
					...(value.DateUploadedStart === undefined
						? {}
						: { DateUploadedStart: value.DateUploadedStart }),
					...(value.DateUploadedEnd === undefined
						? {}
						: { DateUploadedEnd: value.DateUploadedEnd }),
					...(value.Type === undefined ? {} : { Type: value.Type }),
				},
			},
			SmugMugEndpointOutputSchemas.imageSearch,
		);
	},
};

export const Lookup = {
	nicknameUrlPath: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['globalUrlPathLookup'],
	) => {
		const value = SmugMugEndpointInputSchemas.globalUrlPathLookup.parse(input);
		return request(
			ctx,
			'smugmug.lookup.nicknameUrlPath',
			{
				method: 'GET',
				path: '/api/v2!nicknameurlpathlookup',
				query: { nickname: value.nickname, urlpath: value.urlpath },
			},
			SmugMugEndpointOutputSchemas.globalUrlPathLookup,
		);
	},
	webUri: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['webUriLookup'],
	) => {
		const value = SmugMugEndpointInputSchemas.webUriLookup.parse(input);
		return request(
			ctx,
			'smugmug.lookup.webUri',
			{
				method: 'GET',
				path: '/api/v2!weburilookup',
				query: { WebUri: value.WebUri },
			},
			SmugMugEndpointOutputSchemas.webUriLookup,
		);
	},
};

export const Node = {
	get: async (ctx: SmugMugContext, input: SmugMugEndpointInputs['nodeGet']) => {
		const value = SmugMugEndpointInputSchemas.nodeGet.parse(input);
		return request(
			ctx,
			'smugmug.node.get',
			{
				method: 'GET',
				path: `/api/v2/node/${value.nodeId}`,
			},
			SmugMugEndpointOutputSchemas.nodeGet,
		);
	},
	children: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodeChildren'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodeChildren.parse(input);
		return request(
			ctx,
			'smugmug.node.children',
			{
				method: 'GET',
				path: `/api/v2/node/${value.nodeId}!children`,
				query: pageQuery(value),
			},
			SmugMugEndpointOutputSchemas.nodeChildren,
		);
	},
	create: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodeCreate'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodeCreate.parse(input);
		const { nodeId, ...body } = value;
		return request(
			ctx,
			'smugmug.node.create',
			{
				method: 'POST',
				path: `/api/v2/node/${nodeId}!children`,
				body,
			},
			SmugMugEndpointOutputSchemas.nodeCreate,
		);
	},
	update: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodeUpdate'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodeUpdate.parse(input);
		const { nodeId, ...body } = value;
		return request(
			ctx,
			'smugmug.node.update',
			{
				method: 'PATCH',
				path: `/api/v2/node/${nodeId}`,
				body,
			},
			SmugMugEndpointOutputSchemas.nodeUpdate,
		);
	},
	delete: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodeDelete'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodeDelete.parse(input);
		return request(
			ctx,
			'smugmug.node.delete',
			{
				method: 'DELETE',
				path: `/api/v2/node/${value.nodeId}`,
			},
			SmugMugDeleteResponseSchema,
		);
	},
	parent: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodeParent'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodeParent.parse(input);
		return request(
			ctx,
			'smugmug.node.parent',
			{ method: 'GET', path: `/api/v2/node/${value.nodeId}!parent` },
			SmugMugEndpointOutputSchemas.nodeParent,
		);
	},
	parents: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodeParents'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodeParents.parse(input);
		return request(
			ctx,
			'smugmug.node.parents',
			{ method: 'GET', path: `/api/v2/node/${value.nodeId}!parents` },
			SmugMugEndpointOutputSchemas.nodeParents,
		);
	},
	cover: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodeCover'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodeCover.parse(input);
		return request(
			ctx,
			'smugmug.node.cover',
			{ method: 'GET', path: `/api/v2/node/${value.nodeId}!cover` },
			SmugMugEndpointOutputSchemas.nodeCover,
		);
	},
	highlight: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodeHighlight'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodeHighlight.parse(input);
		return request(
			ctx,
			'smugmug.node.highlight',
			{ method: 'GET', path: `/api/v2/highlight/node/${value.nodeId}` },
			SmugMugEndpointOutputSchemas.nodeHighlight,
		);
	},
	pricelist: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['nodePricelist'],
	) => {
		const value = SmugMugEndpointInputSchemas.nodePricelist.parse(input);
		return request(
			ctx,
			'smugmug.node.pricelist',
			{ method: 'GET', path: `/api/v2/node/${value.nodeId}!pricelist` },
			SmugMugEndpointOutputSchemas.nodePricelist,
		);
	},
};

export const Album = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumGet.parse(input);
		return request(
			ctx,
			'smugmug.album.get',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}`,
			},
			SmugMugEndpointOutputSchemas.albumGet,
		);
	},
	images: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumImages'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumImages.parse(input);
		return request(
			ctx,
			'smugmug.album.images',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}!images`,
				query: pageQuery(value),
			},
			SmugMugEndpointOutputSchemas.albumImages,
		);
	},
	geoMedia: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumGeoMedia'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumGeoMedia.parse(input);
		return request(
			ctx,
			'smugmug.album.geoMedia',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}!geomedia`,
				query: {
					...(value.MediaType === undefined
						? {}
						: { MediaType: value.MediaType }),
					...(value.SortMethod === undefined
						? {}
						: { SortMethod: value.SortMethod }),
					...pageQuery(value),
				},
			},
			SmugMugEndpointOutputSchemas.albumGeoMedia,
		);
	},
	popularMedia: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumPopularMedia'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumPopularMedia.parse(input);
		return request(
			ctx,
			'smugmug.album.popularMedia',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}!popularmedia`,
				query: {
					...(value.MediaType === undefined
						? {}
						: { MediaType: value.MediaType }),
					...pageQuery(value),
				},
			},
			SmugMugEndpointOutputSchemas.albumPopularMedia,
		);
	},
	highlightImage: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumHighlightImage'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumHighlightImage.parse(input);
		return request(
			ctx,
			'smugmug.album.highlightImage',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}!highlightimage`,
			},
			SmugMugEndpointOutputSchemas.albumHighlightImage,
		);
	},
	shareUris: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumShareUris'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumShareUris.parse(input);
		return request(
			ctx,
			'smugmug.album.shareUris',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}!shareuris`,
			},
			SmugMugEndpointOutputSchemas.albumShareUris,
		);
	},
	update: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumUpdate'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumUpdate.parse(input);
		const { albumKey, ...body } = value;
		return request(
			ctx,
			'smugmug.album.update',
			{
				method: 'PATCH',
				path: `/api/v2/album/${albumKey}`,
				body,
			},
			SmugMugEndpointOutputSchemas.albumUpdate,
		);
	},
	delete: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumDelete'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumDelete.parse(input);
		return request(
			ctx,
			'smugmug.album.delete',
			{
				method: 'DELETE',
				path: `/api/v2/album/${value.albumKey}`,
			},
			SmugMugDeleteResponseSchema,
		);
	},
	prices: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumPrices'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumPrices.parse(input);
		return request(
			ctx,
			'smugmug.album.prices',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}!prices`,
				query: value.Currency === undefined ? {} : { Currency: value.Currency },
			},
			SmugMugEndpointOutputSchemas.albumPrices,
		);
	},
	priceExclusions: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumPriceExclusions'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumPriceExclusions.parse(input);
		return request(
			ctx,
			'smugmug.album.priceExclusions',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}!pricelistexclusions`,
			},
			SmugMugEndpointOutputSchemas.albumPriceExclusions,
		);
	},
	downloads: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumDownloads'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumDownloads.parse(input);
		return request(
			ctx,
			'smugmug.album.downloads',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}!download`,
				query: pageQuery(value),
			},
			SmugMugEndpointOutputSchemas.albumDownloads,
		);
	},
	requestDownload: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumRequestDownload'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumRequestDownload.parse(input);
		const { albumKey, ...body } = value;
		return request(
			ctx,
			'smugmug.album.requestDownload',
			{
				method: 'POST',
				path: `/api/v2/album/${albumKey}!download`,
				body,
			},
			SmugMugEndpointOutputSchemas.albumRequestDownload,
		);
	},
	cancelDownloads: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumCancelDownloads'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumCancelDownloads.parse(input);
		return request(
			ctx,
			'smugmug.album.cancelDownloads',
			{
				method: 'DELETE',
				path: `/api/v2/album/${value.albumKey}!download`,
			},
			SmugMugDeleteResponseSchema,
		);
	},
};

export const Image = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageGet.parse(input);
		return request(
			ctx,
			'smugmug.image.get',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}`,
			},
			SmugMugEndpointOutputSchemas.imageGet,
		);
	},
	metadata: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageMetadata'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageMetadata.parse(input);
		return request(
			ctx,
			'smugmug.image.metadata',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}!metadata`,
			},
			SmugMugEndpointOutputSchemas.imageMetadata,
		);
	},
	sizes: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageSizes'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageSizes.parse(input);
		return request(
			ctx,
			'smugmug.image.sizes',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}!sizes`,
			},
			SmugMugEndpointOutputSchemas.imageSizes,
		);
	},
	sizeDetails: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageSizeDetails'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageSizeDetails.parse(input);
		return request(
			ctx,
			'smugmug.image.sizeDetails',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}!sizedetails`,
			},
			SmugMugEndpointOutputSchemas.imageSizeDetails,
		);
	},
	largest: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageLargest'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageLargest.parse(input);
		return request(
			ctx,
			'smugmug.image.largest',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}!largestimage`,
				query: value.MaxSize === undefined ? {} : { MaxSize: value.MaxSize },
			},
			SmugMugEndpointOutputSchemas.imageLargest,
		);
	},
	pointOfInterest: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imagePointOfInterest'],
	) => {
		const value = SmugMugEndpointInputSchemas.imagePointOfInterest.parse(input);
		return request(
			ctx,
			'smugmug.image.pointOfInterest',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}!pointofinterest`,
			},
			SmugMugEndpointOutputSchemas.imagePointOfInterest,
		);
	},
	pointOfInterestCrops: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imagePointOfInterestCrops'],
	) => {
		const value =
			SmugMugEndpointInputSchemas.imagePointOfInterestCrops.parse(input);
		return request(
			ctx,
			'smugmug.image.pointOfInterestCrops',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}!poicrops`,
				query: pageQuery(value),
			},
			SmugMugEndpointOutputSchemas.imagePointOfInterestCrops,
		);
	},
	regions: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageRegions'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageRegions.parse(input);
		return request(
			ctx,
			'smugmug.image.regions',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}!regions`,
				query: pageQuery(value),
			},
			SmugMugEndpointOutputSchemas.imageRegions,
		);
	},
	update: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageUpdate'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageUpdate.parse(input);
		const { imageKey, ...body } = value;
		return request(
			ctx,
			'smugmug.image.update',
			{
				method: 'PATCH',
				path: `/api/v2/image/${imageKey}`,
				body,
			},
			SmugMugEndpointOutputSchemas.imageUpdate,
		);
	},
	delete: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageDelete'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageDelete.parse(input);
		return request(
			ctx,
			'smugmug.image.delete',
			{
				method: 'DELETE',
				path: `/api/v2/image/${value.imageKey}`,
			},
			SmugMugDeleteResponseSchema,
		);
	},
	prices: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imagePrices'],
	) => {
		const value = SmugMugEndpointInputSchemas.imagePrices.parse(input);
		return request(
			ctx,
			'smugmug.image.prices',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}!prices`,
				query: value.Currency === undefined ? {} : { Currency: value.Currency },
			},
			SmugMugEndpointOutputSchemas.imagePrices,
		);
	},
	priceExclusions: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imagePriceExclusions'],
	) => {
		const value = SmugMugEndpointInputSchemas.imagePriceExclusions.parse(input);
		return request(
			ctx,
			'smugmug.image.priceExclusions',
			{
				method: 'GET',
				path: `/api/v2/image/${value.imageKey}!pricelistexclusions`,
			},
			SmugMugEndpointOutputSchemas.imagePriceExclusions,
		);
	},
	rotate: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageRotate'],
	) => {
		const body = SmugMugEndpointInputSchemas.imageRotate.parse(input);
		return request(
			ctx,
			'smugmug.image.rotate',
			{ method: 'POST', path: '/api/v2/image!rotate', body },
			SmugMugEndpointOutputSchemas.imageRotate,
		);
	},
	crop: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageCrop'],
	) => {
		const body = SmugMugEndpointInputSchemas.imageCrop.parse(input);
		return request(
			ctx,
			'smugmug.image.crop',
			{ method: 'POST', path: '/api/v2/image!crop', body },
			SmugMugEndpointOutputSchemas.imageCrop,
		);
	},
	color: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageColor'],
	) => {
		const body = SmugMugEndpointInputSchemas.imageColor.parse(input);
		return request(
			ctx,
			'smugmug.image.color',
			{ method: 'POST', path: '/api/v2/image!color', body },
			SmugMugEndpointOutputSchemas.imageColor,
		);
	},
	watermark: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageWatermark'],
	) => {
		const body = SmugMugEndpointInputSchemas.imageWatermark.parse(input);
		return request(
			ctx,
			'smugmug.image.watermark',
			{ method: 'POST', path: '/api/v2/image!watermark', body },
			SmugMugEndpointOutputSchemas.imageWatermark,
		);
	},
	removeWatermark: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageRemoveWatermark'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageRemoveWatermark.parse(input);
		return request(
			ctx,
			'smugmug.image.removeWatermark',
			{
				method: 'DELETE',
				path: '/api/v2/image!watermark',
				query: { WatermarkUris: value.WatermarkUris },
			},
			SmugMugEndpointOutputSchemas.imageRemoveWatermark,
		);
	},
	addKeywords: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageAddKeywords'],
	) => {
		const body = SmugMugEndpointInputSchemas.imageAddKeywords.parse(input);
		return request(
			ctx,
			'smugmug.image.addKeywords',
			{ method: 'POST', path: '/api/v2/image!addkeywords', body },
			SmugMugEndpointOutputSchemas.imageAddKeywords,
		);
	},
	removeKeywords: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageRemoveKeywords'],
	) => {
		const body = SmugMugEndpointInputSchemas.imageRemoveKeywords.parse(input);
		return request(
			ctx,
			'smugmug.image.removeKeywords',
			{ method: 'POST', path: '/api/v2/image!removekeywords', body },
			SmugMugEndpointOutputSchemas.imageRemoveKeywords,
		);
	},
	upload: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['imageUpload'],
	) => {
		const value = SmugMugEndpointInputSchemas.imageUpload.parse(input);
		const result = await makeSmugMugUpload(ctx.key, value);
		const parsed = SmugMugUploadResponseSchema.parse(result);
		await logEventFromContext(ctx, 'smugmug.image.upload', {}, 'completed');
		return parsed;
	},
};

export const Profile = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['profileGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.profileGet.parse(input);
		return request(
			ctx,
			'smugmug.profile.get',
			{
				method: 'GET',
				path: `/api/v2/user/${value.nickname}!profile`,
			},
			SmugMugEndpointOutputSchemas.profileGet,
		);
	},
	update: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['profileUpdate'],
	) => {
		const value = SmugMugEndpointInputSchemas.profileUpdate.parse(input);
		const { nickname, ...body } = value;
		return request(
			ctx,
			'smugmug.profile.update',
			{
				method: 'PATCH',
				path: `/api/v2/user/${nickname}!profile`,
				body,
			},
			SmugMugEndpointOutputSchemas.profileUpdate,
		);
	},
};

export const Folder = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderGet.parse(input);
		return request(
			ctx,
			'smugmug.folder.get',
			{ method: 'GET', path: folderBase(value) },
			SmugMugEndpointOutputSchemas.folderGet,
		);
	},
	byId: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderById'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderById.parse(input);
		return request(
			ctx,
			'smugmug.folder.byId',
			{ method: 'GET', path: `/api/v2/folder/id/${value.folderId}` },
			SmugMugEndpointOutputSchemas.folderById,
		);
	},
	folders: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderFolders'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderFolders.parse(input);
		return request(
			ctx,
			'smugmug.folder.folders',
			{
				method: 'GET',
				path: `${folderBase(value)}!folders`,
				query: folderListQuery(value),
			},
			SmugMugEndpointOutputSchemas.folderFolders,
		);
	},
	albums: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderAlbums'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderAlbums.parse(input);
		return request(
			ctx,
			'smugmug.folder.albums',
			{
				method: 'GET',
				path: `${folderBase(value)}!albums`,
				query: folderListQuery(value),
			},
			SmugMugEndpointOutputSchemas.folderAlbums,
		);
	},
	pages: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderPages'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderPages.parse(input);
		return request(
			ctx,
			'smugmug.folder.pages',
			{
				method: 'GET',
				path: `${folderBase(value)}!pages`,
				query: folderListQuery(value),
			},
			SmugMugEndpointOutputSchemas.folderPages,
		);
	},
	list: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderList'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderList.parse(input);
		return request(
			ctx,
			'smugmug.folder.list',
			{
				method: 'GET',
				path: `${folderBase(value)}!folderlist`,
				query: folderListQuery(value),
			},
			SmugMugEndpointOutputSchemas.folderList,
		);
	},
	albumList: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderAlbumList'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderAlbumList.parse(input);
		return request(
			ctx,
			'smugmug.folder.albumList',
			{
				method: 'GET',
				path: `${folderBase(value)}!albumlist`,
				query: folderListQuery(value),
			},
			SmugMugEndpointOutputSchemas.folderAlbumList,
		);
	},
	search: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderSearch'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderSearch.parse(input);
		return request(
			ctx,
			'smugmug.folder.search',
			{
				method: 'GET',
				path: `${folderBase(value)}!search`,
				query: {
					...(value.Text === undefined ? {} : { Text: value.Text }),
					...(value.SortMethod === undefined
						? {}
						: { SortMethod: value.SortMethod }),
					...(value.SortDirection === undefined
						? {}
						: { SortDirection: value.SortDirection }),
					...pageQuery(value),
				},
			},
			SmugMugEndpointOutputSchemas.folderSearch,
		);
	},
	parent: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderParent'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderParent.parse(input);
		return request(
			ctx,
			'smugmug.folder.parent',
			{ method: 'GET', path: `${folderBase(value)}!parent` },
			SmugMugEndpointOutputSchemas.folderParent,
		);
	},
	parents: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderParents'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderParents.parse(input);
		return request(
			ctx,
			'smugmug.folder.parents',
			{
				method: 'GET',
				path: `${folderBase(value)}!parents`,
			},
			SmugMugEndpointOutputSchemas.folderParents,
		);
	},
	size: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderSize'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderSize.parse(input);
		return request(
			ctx,
			'smugmug.folder.size',
			{
				method: 'GET',
				path: `${folderBase(value)}!size`,
				query: value.depth === undefined ? {} : { depth: value.depth },
			},
			SmugMugEndpointOutputSchemas.folderSize,
		);
	},
	highlight: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderHighlight'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderHighlight.parse(input);
		return request(
			ctx,
			'smugmug.folder.highlight',
			{ method: 'GET', path: `${folderBase(value)}!highlightimage` },
			SmugMugEndpointOutputSchemas.folderHighlight,
		);
	},
	create: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderCreate'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderCreate.parse(input);
		const body = {
			Name: value.Name,
			UrlName: value.UrlName,
			Privacy: value.Privacy,
		};
		return request(
			ctx,
			'smugmug.folder.create',
			{
				method: 'POST',
				path: `${folderBase({ nickname: value.nickname, folderPath: value.folderPath })}!folders`,
				body,
			},
			SmugMugEndpointOutputSchemas.folderCreate,
		);
	},
	createAlbum: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderCreateAlbum'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderCreateAlbum.parse(input);
		const body = {
			NiceName: value.NiceName,
			Title: value.Title,
			Privacy: value.Privacy,
		};
		return request(
			ctx,
			'smugmug.folder.createAlbum',
			{
				method: 'POST',
				path: `${folderBase(value)}!albums`,
				body,
			},
			SmugMugEndpointOutputSchemas.folderCreateAlbum,
		);
	},
	update: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderUpdate'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderUpdate.parse(input);
		const { nickname, folderPath, ...body } = value;
		return request(
			ctx,
			'smugmug.folder.update',
			{
				method: 'PATCH',
				path: folderBase({ nickname, folderPath }),
				body,
			},
			SmugMugEndpointOutputSchemas.folderUpdate,
		);
	},
	delete: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['folderDelete'],
	) => {
		const value = SmugMugEndpointInputSchemas.folderDelete.parse(input);
		return request(
			ctx,
			'smugmug.folder.delete',
			{
				method: 'DELETE',
				path: folderBase(value),
			},
			SmugMugDeleteResponseSchema,
		);
	},
};

export const AlbumImage = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumImageGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumImageGet.parse(input);
		return request(
			ctx,
			'smugmug.albumImage.get',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}/image/${value.imageKey}`,
			},
			SmugMugEndpointOutputSchemas.albumImageGet,
		);
	},
	update: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumImageUpdate'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumImageUpdate.parse(input);
		const { albumKey, imageKey, ...body } = value;
		return request(
			ctx,
			'smugmug.albumImage.update',
			{
				method: 'PATCH',
				path: `/api/v2/album/${albumKey}/image/${imageKey}`,
				body,
			},
			SmugMugEndpointOutputSchemas.albumImageUpdate,
		);
	},
	delete: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumImageDelete'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumImageDelete.parse(input);
		return request(
			ctx,
			'smugmug.albumImage.delete',
			{
				method: 'DELETE',
				path: `/api/v2/album/${value.albumKey}/image/${value.imageKey}`,
			},
			SmugMugDeleteResponseSchema,
		);
	},
	metadata: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumImageMetadata'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumImageMetadata.parse(input);
		return request(
			ctx,
			'smugmug.albumImage.metadata',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}/image/${value.imageKey}!metadata`,
			},
			SmugMugEndpointOutputSchemas.albumImageMetadata,
		);
	},
	shareUris: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumImageShareUris'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumImageShareUris.parse(input);
		return request(
			ctx,
			'smugmug.albumImage.shareUris',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}/image/${value.imageKey}!shareuris`,
			},
			SmugMugEndpointOutputSchemas.albumImageShareUris,
		);
	},
	priceExclusions: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumImagePriceExclusions'],
	) => {
		const value =
			SmugMugEndpointInputSchemas.albumImagePriceExclusions.parse(input);
		return request(
			ctx,
			'smugmug.albumImage.priceExclusions',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}/image/${value.imageKey}!pricelistexclusions`,
			},
			SmugMugEndpointOutputSchemas.albumImagePriceExclusions,
		);
	},
	download: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumImageDownload'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumImageDownload.parse(input);
		return request(
			ctx,
			'smugmug.albumImage.download',
			{
				method: 'GET',
				path: `/api/v2/album/${value.albumKey}/image/${value.imageKey}!download`,
			},
			SmugMugEndpointOutputSchemas.albumImageDownload,
		);
	},
};

export const Comment = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['commentGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.commentGet.parse(input);
		return request(
			ctx,
			'smugmug.comment.get',
			{ method: 'GET', path: `/api/v2/comment/${value.commentId}` },
			SmugMugEndpointOutputSchemas.commentGet,
		);
	},
	delete: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['commentDelete'],
	) => {
		const value = SmugMugEndpointInputSchemas.commentDelete.parse(input);
		return request(
			ctx,
			'smugmug.comment.delete',
			{ method: 'DELETE', path: `/api/v2/comment/${value.commentId}` },
			SmugMugDeleteResponseSchema,
		);
	},
	lookupType: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['commentLookupType'],
	) => {
		const value = SmugMugEndpointInputSchemas.commentLookupType.parse(input);
		return request(
			ctx,
			'smugmug.comment.lookupType',
			{
				method: 'GET',
				path: '/api/v2/comment!lookuptype',
				query: {
					type: value.type,
					typeid: value.typeid,
					status: value.status,
					...pageQuery(value),
				},
			},
			SmugMugEndpointOutputSchemas.commentLookupType,
		);
	},
	list: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['commentList'],
	) => {
		const value = SmugMugEndpointInputSchemas.commentList.parse(input);
		return request(
			ctx,
			'smugmug.comment.list',
			{
				method: 'GET',
				path: commentPath(value.parentType, value.parentId),
				query: pageQuery(value),
			},
			SmugMugEndpointOutputSchemas.commentList,
		);
	},
	create: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['commentCreate'],
	) => {
		const value = SmugMugEndpointInputSchemas.commentCreate.parse(input);
		const { parentType, parentId, ...body } = value;
		return request(
			ctx,
			'smugmug.comment.create',
			{
				method: 'POST',
				path: commentPath(parentType, parentId),
				body,
			},
			SmugMugEndpointOutputSchemas.commentCreate,
		);
	},
};

export const Download = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['downloadGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.downloadGet.parse(input);
		return request(
			ctx,
			'smugmug.download.get',
			{ method: 'GET', path: `/api/v2/download/${value.downloadId}` },
			SmugMugEndpointOutputSchemas.downloadGet,
		);
	},
};

export const CatalogSku = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['catalogSkuGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.catalogSkuGet.parse(input);
		return request(
			ctx,
			'smugmug.catalogSku.get',
			{ method: 'GET', path: `/api/v2/catalog/sku/${value.skuId}` },
			SmugMugEndpointOutputSchemas.catalogSkuGet,
		);
	},
	price: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['catalogSkuPrice'],
	) => {
		const value = SmugMugEndpointInputSchemas.catalogSkuPrice.parse(input);
		return request(
			ctx,
			'smugmug.catalogSku.price',
			{
				method: 'GET',
				path: `/api/v2/catalog/sku/${value.skuId}!price`,
				query: {
					...(value.Album === undefined ? {} : { Album: value.Album }),
					...(value.Image === undefined ? {} : { Image: value.Image }),
					...(value.Currency === undefined ? {} : { Currency: value.Currency }),
					...(value.ApplyColorCorrection === undefined
						? {}
						: { ApplyColorCorrection: value.ApplyColorCorrection }),
					...(value.PriceType === undefined
						? {}
						: { PriceType: value.PriceType }),
				},
			},
			SmugMugEndpointOutputSchemas.catalogSkuPrice,
		);
	},
};

export const Task = {
	get: async (ctx: SmugMugContext, input: SmugMugEndpointInputs['taskGet']) => {
		const value = SmugMugEndpointInputSchemas.taskGet.parse(input);
		return request(
			ctx,
			'smugmug.task.get',
			{ method: 'GET', path: `/api/v2/task/${value.taskId}` },
			SmugMugEndpointOutputSchemas.taskGet,
		);
	},
};

export const Template = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['templateGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.templateGet.parse(input);
		return request(
			ctx,
			'smugmug.template.get',
			{ method: 'GET', path: `/api/v2/template/${value.templateId}` },
			SmugMugEndpointOutputSchemas.templateGet,
		);
	},
	list: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['templateList'],
	) => {
		const value = SmugMugEndpointInputSchemas.templateList.parse(input);
		return request(
			ctx,
			'smugmug.template.list',
			{
				method: 'GET',
				path: '/api/v2/template!templates',
				query: pageQuery(value),
			},
			SmugMugEndpointOutputSchemas.templateList,
		);
	},
};

export const AlbumTemplate = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['albumTemplateGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.albumTemplateGet.parse(input);
		return request(
			ctx,
			'smugmug.albumTemplate.get',
			{
				method: 'GET',
				path: `/api/v2/albumtemplate/${value.albumTemplateId}`,
			},
			SmugMugEndpointOutputSchemas.albumTemplateGet,
		);
	},
};

export const Guide = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['guideGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.guideGet.parse(input);
		return request(
			ctx,
			'smugmug.guide.get',
			{ method: 'GET', path: `/api/v2/guide/${value.guideId}` },
			SmugMugEndpointOutputSchemas.guideGet,
		);
	},
};

export const Watermark = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['watermarkGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.watermarkGet.parse(input);
		return request(
			ctx,
			'smugmug.watermark.get',
			{ method: 'GET', path: `/api/v2/watermark/${value.watermarkId}` },
			SmugMugEndpointOutputSchemas.watermarkGet,
		);
	},
	create: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['watermarkCreate'],
	) => {
		const body = SmugMugEndpointInputSchemas.watermarkCreate.parse(input);
		return request(
			ctx,
			'smugmug.watermark.create',
			{ method: 'POST', path: '/api/v2/watermark', body },
			SmugMugEndpointOutputSchemas.watermarkCreate,
		);
	},
};

export const Printmark = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['printmarkGet'],
	) => {
		const value = SmugMugEndpointInputSchemas.printmarkGet.parse(input);
		return request(
			ctx,
			'smugmug.printmark.get',
			{ method: 'GET', path: `/api/v2/printmark/${value.printmarkId}` },
			SmugMugEndpointOutputSchemas.printmarkGet,
		);
	},
	create: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['printmarkCreate'],
	) => {
		const body = SmugMugEndpointInputSchemas.printmarkCreate.parse(input);
		return request(
			ctx,
			'smugmug.printmark.create',
			{ method: 'POST', path: '/api/v2/printmark', body },
			SmugMugEndpointOutputSchemas.printmarkCreate,
		);
	},
};

export const Status = {
	get: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['statusGet'],
	) => {
		SmugMugEndpointInputSchemas.statusGet.parse(input);
		return request(
			ctx,
			'smugmug.status.get',
			{ method: 'GET', path: '/api/v2/status' },
			SmugMugEndpointOutputSchemas.statusGet,
		);
	},
	image: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['statusImage'],
	) => {
		SmugMugEndpointInputSchemas.statusImage.parse(input);
		return request(
			ctx,
			'smugmug.status.image',
			{ method: 'GET', path: '/api/v2/status/image' },
			SmugMugEndpointOutputSchemas.statusImage,
		);
	},
	colorTask: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['statusColorTask'],
	) => {
		const value = SmugMugEndpointInputSchemas.statusColorTask.parse(input);
		return request(
			ctx,
			'smugmug.status.colorTask',
			{ method: 'GET', path: `/api/v2/status/image/color/${value.statusId}` },
			SmugMugEndpointOutputSchemas.statusColorTask,
		);
	},
	cropTask: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['statusCropTask'],
	) => {
		const value = SmugMugEndpointInputSchemas.statusCropTask.parse(input);
		return request(
			ctx,
			'smugmug.status.cropTask',
			{ method: 'GET', path: `/api/v2/status/image/crop/${value.statusId}` },
			SmugMugEndpointOutputSchemas.statusCropTask,
		);
	},
	rotateTask: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['statusRotateTask'],
	) => {
		const value = SmugMugEndpointInputSchemas.statusRotateTask.parse(input);
		return request(
			ctx,
			'smugmug.status.rotateTask',
			{ method: 'GET', path: `/api/v2/status/image/rotate/${value.statusId}` },
			SmugMugEndpointOutputSchemas.statusRotateTask,
		);
	},
	watermarkTask: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['statusWatermarkTask'],
	) => {
		const value = SmugMugEndpointInputSchemas.statusWatermarkTask.parse(input);
		return request(
			ctx,
			'smugmug.status.watermarkTask',
			{
				method: 'GET',
				path: `/api/v2/status/image/watermark/${value.statusId}`,
			},
			SmugMugEndpointOutputSchemas.statusWatermarkTask,
		);
	},
};

export const Cart = {
	get: async (ctx: SmugMugContext, input: SmugMugEndpointInputs['cartGet']) => {
		SmugMugEndpointInputSchemas.cartGet.parse(input);
		return request(
			ctx,
			'smugmug.cart.get',
			{ method: 'GET', path: '/api/v2/cart' },
			SmugMugEndpointOutputSchemas.cartGet,
		);
	},
	items: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['cartItems'],
	) => {
		const value = SmugMugEndpointInputSchemas.cartItems.parse(input);
		return request(
			ctx,
			'smugmug.cart.items',
			{ method: 'GET', path: '/api/v2/cart!items', query: pageQuery(value) },
			SmugMugEndpointOutputSchemas.cartItems,
		);
	},
	coupons: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['cartCoupons'],
	) => {
		const value = SmugMugEndpointInputSchemas.cartCoupons.parse(input);
		return request(
			ctx,
			'smugmug.cart.coupons',
			{
				method: 'GET',
				path: '/api/v2/cart!coupons',
				query: value.Currency === undefined ? {} : { Currency: value.Currency },
			},
			SmugMugEndpointOutputSchemas.cartCoupons,
		);
	},
	users: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['cartUsers'],
	) => {
		SmugMugEndpointInputSchemas.cartUsers.parse(input);
		return request(
			ctx,
			'smugmug.cart.users',
			{ method: 'GET', path: '/api/v2/cart!users' },
			SmugMugEndpointOutputSchemas.cartUsers,
		);
	},
	changeCurrency: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['cartChangeCurrency'],
	) => {
		const body = SmugMugEndpointInputSchemas.cartChangeCurrency.parse(input);
		return request(
			ctx,
			'smugmug.cart.changeCurrency',
			{ method: 'POST', path: '/api/v2/cart!changecurrency', body },
			SmugMugEndpointOutputSchemas.cartChangeCurrency,
		);
	},
	empty: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['cartEmpty'],
	) => {
		SmugMugEndpointInputSchemas.cartEmpty.parse(input);
		return request(
			ctx,
			'smugmug.cart.empty',
			{ method: 'POST', path: '/api/v2/cart!empty' },
			SmugMugEndpointOutputSchemas.cartEmpty,
		);
	},
};

export const SmugMugEndpoints = {
	User,
	Search,
	Node,
	Folder,
	Album,
	AlbumImage,
	Image,
	Profile,
	Comment,
	CatalogSku,
	Download,
	Template,
	AlbumTemplate,
	Guide,
	Watermark,
	Printmark,
	Status,
	Task,
	Cart,
} as const;
export type SmugMugEndpointName = EndpointName;

export * from './types';
