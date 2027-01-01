import type { z } from 'zod';
import type { PixabayQuery } from '../client';
import type {
	ImageHit,
	ImagePageSchema,
	Photo,
	SearchPhotosInput,
	SearchVideosInput,
	Video,
	VideoFile,
	VideoHit,
	VideoPageSchema,
} from './types';
import { VIDEO_QUALITIES } from './types';

/** Pixabay's own default, sent so that the answer's paging is certain. */
const DEFAULT_PER_PAGE = 20;

/** `https://pixabay.com/users/{ USERNAME }-{ ID }/`, as Pixabay documents it. */
export function profileUrl(
	name: string | null | undefined,
	id: number | null | undefined,
): string | undefined {
	return name && id
		? `https://pixabay.com/users/${encodeURIComponent(name)}-${id}/`
		: undefined;
}

const tagList = (tags: string | null | undefined): string[] =>
	(tags ?? '')
		.split(',')
		.map((tag) => tag.trim())
		.filter(Boolean);

const stats = (hit: ImageHit | VideoHit) => ({
	views: hit.views,
	downloads: hit.downloads,
	likes: hit.likes,
	comments: hit.comments,
	is_ai_generated: hit.isAiGenerated,
	no_ai_training: hit.noAiTraining,
});

export const toPhoto = (hit: ImageHit): Photo => ({
	id: hit.id,
	type: hit.type,
	width: hit.imageWidth,
	height: hit.imageHeight,
	file_size: hit.imageSize,
	url: hit.pageURL,
	photographer: hit.user,
	photographer_url: profileUrl(hit.user, hit.user_id),
	photographer_id: hit.user_id,
	alt: hit.description || hit.heading,
	tags: tagList(hit.tags),
	src: {
		original: hit.imageURL,
		full_hd: hit.fullHDURL,
		large: hit.largeImageURL,
		medium: hit.webformatURL,
		tiny: hit.previewURL,
		vector: hit.vectorURL,
	},
	...stats(hit),
});

export function toVideo(hit: VideoHit): Video {
	const files = VIDEO_QUALITIES.flatMap((quality): VideoFile[] => {
		const file = hit.videos[quality];
		return file?.url
			? [
					{
						quality,
						width: file.width,
						height: file.height,
						size: file.size,
						link: file.url,
						thumbnail: file.thumbnail,
					},
				]
			: [];
	});
	return {
		id: hit.id,
		type: hit.type,
		width: files[0]?.width,
		height: files[0]?.height,
		url: hit.pageURL,
		image: files[0]?.thumbnail,
		duration: hit.duration,
		description: hit.description || hit.heading,
		tags: tagList(hit.tags),
		user: {
			id: hit.user_id,
			name: hit.user,
			url: profileUrl(hit.user, hit.user_id),
		},
		video_files: files,
		...stats(hit),
	};
}

/**
 * A search's input with its words under `query`. Pixabay's own API calls them
 * `q`, so that is what an agent that knows it sends.
 */
// unknown: raw caller input, parsed by the operation's input schema.
export function namedQuery(input: unknown): unknown {
	if (typeof input !== 'object' || input === null) return input;
	if (!('q' in input) || 'query' in input) return input;
	const { q, ...rest } = input;
	return { ...rest, query: q };
}

/** The parameters both searches send, under Pixabay's names. */
export function searchQuery({
	query,
	per_page = DEFAULT_PER_PAGE,
	lang,
	category,
	min_width,
	min_height,
	editors_choice,
	safesearch,
	order,
	page,
}: SearchPhotosInput | SearchVideosInput): PixabayQuery {
	return {
		q: query,
		lang,
		category,
		min_width,
		min_height,
		editors_choice,
		safesearch,
		order,
		page,
		per_page,
	};
}

/** The paging block of an answer, worked out from what was asked and found. */
export function paging(
	found: z.infer<typeof ImagePageSchema> | z.infer<typeof VideoPageSchema>,
	{ page = 1, per_page = DEFAULT_PER_PAGE }: SearchPhotosInput,
) {
	return {
		page,
		per_page,
		total_results: found.total,
		reachable_results: found.totalHits,
		next_page: page * per_page < found.totalHits ? page + 1 : null,
	};
}

/**
 * The one result of a lookup by id. For an id that doesn't exist Pixabay sends
 * an error (400 for an image, 404 for a video), so an empty answer is unusual.
 */
export function only<Hit>(hits: readonly Hit[], what: string): Hit {
	const [hit] = hits;
	if (!hit) throw new Error(`Pixabay: there is no ${what}`);
	return hit;
}
