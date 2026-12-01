import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { SmugMugRequestOptions } from '../client';
import { makeSmugMugRequest, makeSmugMugUpload, oauthEncode } from '../client';
import type { SmugMugContext } from '../index';
import type {
	SmugMugEndpointInputs,
	SmugMugEndpointOutputSchemas,
} from './types';
import {
	SmugMugApiResponseSchema,
	SmugMugDeleteResponseSchema,
	SmugMugEndpointInputSchemas,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
				query: pageQuery(value),
			},
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			{ method: 'GET', path: '/api/v2!authuser' },
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			{ method: 'GET', path: '/api/v2/template!templates' },
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
		);
	},
	items: async (
		ctx: SmugMugContext,
		input: SmugMugEndpointInputs['cartItems'],
	) => {
		SmugMugEndpointInputSchemas.cartItems.parse(input);
		return request(
			ctx,
			'smugmug.cart.items',
			{ method: 'GET', path: '/api/v2/cart!items' },
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
			SmugMugApiResponseSchema,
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
