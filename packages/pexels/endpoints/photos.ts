import type { PexelsEndpoints } from '..';
import { call, withId } from './call';
import { download as downloadFile } from './file';
import {
	PexelsEndpointInputSchemas as Inputs,
	PexelsEndpointOutputSchemas as Outputs,
} from './types';

export const search: PexelsEndpoints['photosSearch'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'photos.search',
			input: Inputs.photosSearch,
			output: Outputs.photosSearch,
		},
		input,
		(query) => ({
			method: 'GET',
			path: '/v1/search',
			query,
		}),
		{
			log: (_, page) => ({
				count: page.photos.length,
				total: page.total_results ?? undefined,
			}),
		},
	);

export const get: PexelsEndpoints['photosGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'photos.get',
			input: Inputs.photosGet,
			output: Outputs.photosGet,
		},
		withId('photoId', input),
		({ photoId }) => ({ method: 'GET', path: `/v1/photos/${photoId}` }),
		{ log: (_, photo) => ({ photoId: photo.id ?? undefined }) },
	);

export const curated: PexelsEndpoints['photosCurated'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'photos.curated',
			input: Inputs.photosCurated,
			output: Outputs.photosCurated,
		},
		input,
		(paging) => ({ method: 'GET', path: '/v1/curated', query: paging }),
		{ log: (_, page) => ({ count: page.photos.length }) },
	);

export const download: PexelsEndpoints['photosDownload'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'photos.download',
			input: Inputs.photosDownload,
			output: Outputs.photosDownload,
		},
		withId('photoId', input),
		({ photoId }) => ({ method: 'GET', path: `/v1/photos/${photoId}` }),
		{
			shape: async (raw, { size = 'original' }) => {
				const photo = Outputs.photosGet.parse(raw);
				const link = photo.src?.[size];
				if (!link) throw new Error(`Pexels: this photo has no ${size} file`);
				return {
					...(await downloadFile(link)),
					photo: {
						id: photo.id,
						url: photo.url,
						creator: photo.photographer,
						creator_url: photo.photographer_url,
						alt: photo.alt,
					},
				};
			},
			log: ({ photoId }, file) => ({ photoId, bytes: file.byteLength }),
		},
	);
