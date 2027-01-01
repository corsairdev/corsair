import type { PixabayEndpoints } from '..';
import { call } from './call';
import { downloadFirst } from './file';
import { namedQuery, only, paging, searchQuery, toPhoto } from './shape';
import type { Photo, PhotoSize } from './types';
import {
	ImagePageSchema,
	PixabayEndpointInputSchemas as Inputs,
	PixabayEndpointOutputSchemas as Outputs,
} from './types';

const ORIENTATIONS = {
	all: 'all',
	landscape: 'horizontal',
	horizontal: 'horizontal',
	portrait: 'vertical',
	vertical: 'vertical',
} as const;

export const search: PixabayEndpoints['photosSearch'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'photos.search',
			input: Inputs.photosSearch,
			wire: ImagePageSchema,
			output: Outputs.photosSearch,
		},
		namedQuery(input),
		{
			request: (parsed) => ({
				path: '/api/',
				query: {
					...searchQuery(parsed),
					image_type: parsed.image_type,
					orientation: parsed.orientation && ORIENTATIONS[parsed.orientation],
					colors: parsed.color && [parsed.color].flat().join(','),
				},
			}),
			shape: (found, parsed) => ({
				photos: found.hits.map(toPhoto),
				...paging(found, parsed),
			}),
			log: (_, page) => ({
				count: page.photos.length,
				total: page.total_results,
			}),
		},
	);

export const get: PixabayEndpoints['photosGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'photos.get',
			input: Inputs.photosGet,
			wire: ImagePageSchema,
			output: Outputs.photosGet,
		},
		input,
		{
			request: ({ photoId }) => ({ path: '/api/', query: { id: photoId } }),
			shape: (found, { photoId }) =>
				toPhoto(only(found.hits, `image ${photoId}`)),
			log: (_, photo) => ({ photoId: photo.id }),
		},
	);

/** The size asked for, or the ones this account gets, largest first. */
export function pickPhotoFiles(
	src: Photo['src'],
	size?: PhotoSize,
): { size: PhotoSize; link: string }[] {
	const sizes: readonly PhotoSize[] = size
		? [size]
		: ['original', 'full_hd', 'large'];
	const picks = sizes.flatMap((name) => {
		const link = src[name];
		return link ? [{ size: name, link }] : [];
	});
	if (picks.length === 0) {
		const has = Object.entries(src).flatMap(([name, link]) =>
			link ? [name] : [],
		);
		throw new Error(
			`Pixabay: this image has no ${size ?? 'large'} file for your account. It has ${has.join(', ') || 'none'}`,
		);
	}
	return picks;
}

export const download: PixabayEndpoints['photosDownload'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'photos.download',
			input: Inputs.photosDownload,
			wire: ImagePageSchema,
			output: Outputs.photosDownload,
		},
		input,
		{
			request: ({ photoId }) => ({ path: '/api/', query: { id: photoId } }),
			shape: async (found, { photoId, size }) => {
				const photo = toPhoto(only(found.hits, `image ${photoId}`));
				const { pick, output } = await downloadFirst(
					pickPhotoFiles(photo.src, size),
					photo.url,
				);
				return {
					...output,
					photo: {
						id: photo.id,
						url: photo.url,
						creator: photo.photographer,
						creator_url: photo.photographer_url,
						size: pick.size,
						alt: photo.alt,
					},
				};
			},
			log: ({ photoId }, file) => ({ photoId, bytes: file.byteLength }),
		},
	);
