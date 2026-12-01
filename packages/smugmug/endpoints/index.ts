import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { SmugMugRequestOptions } from '../client';
import { makeSmugMugRequest, makeSmugMugUpload } from '../client';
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

export const SmugMugEndpoints = { User, Node, Album, Image, Profile } as const;
export type SmugMugEndpointName = EndpointName;

export * from './types';
