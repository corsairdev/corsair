import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// ── What Pixabay sends ─────────────────────────────────────────────────────
// Field names as documented at https://pixabay.com/api/docs/, plus five the
// API returns without documenting them (seen live 2026-12-23): heading,
// description, isAiGenerated, noAiTraining and userURL. userURL is not read.

/** The fields images and videos share. */
const hitFields = {
	id: z.number(),
	pageURL: z.string(),
	type: z.string().nullish(),
	tags: z.string().nullish(),
	views: z.number().nullish(),
	downloads: z.number().nullish(),
	likes: z.number().nullish(),
	comments: z.number().nullish(),
	user_id: z.number().nullish(),
	user: z.string().nullish(),
	heading: z.string().nullish(),
	description: z.string().nullish(),
	isAiGenerated: z.boolean().nullish(),
	noAiTraining: z.boolean().nullish(),
};

export const ImageHitSchema = z.object({
	...hitFields,
	previewURL: z.string().nullish(),
	webformatURL: z.string().nullish(),
	largeImageURL: z.string().nullish(),
	// Only for accounts Pixabay has approved for full resolution.
	fullHDURL: z.string().nullish(),
	imageURL: z.string().nullish(),
	vectorURL: z.string().nullish(),
	imageWidth: z.number().nullish(),
	imageHeight: z.number().nullish(),
	imageSize: z.number().nullish(),
});
export type ImageHit = z.infer<typeof ImageHitSchema>;

const RenditionSchema = z.object({
	// Empty, with a size of 0, when the video has no large version.
	url: z.string().nullish(),
	width: z.number().nullish(),
	height: z.number().nullish(),
	size: z.number().nullish(),
	thumbnail: z.string().nullish(),
});

/** The video sizes, largest first. */
export const VIDEO_QUALITIES = ['large', 'medium', 'small', 'tiny'] as const;

export const VideoHitSchema = z.object({
	...hitFields,
	duration: z.number().nullish(),
	videos: z.object({
		large: RenditionSchema.nullish(),
		medium: RenditionSchema.nullish(),
		small: RenditionSchema.nullish(),
		tiny: RenditionSchema.nullish(),
	}),
});
export type VideoHit = z.infer<typeof VideoHitSchema>;

const pageOf = <Hit extends z.ZodType>(hit: Hit) =>
	z.object({ total: z.number(), totalHits: z.number(), hits: z.array(hit) });

export const ImagePageSchema = pageOf(ImageHitSchema);
export const VideoPageSchema = pageOf(VideoHitSchema);

// ── What the plugin returns ────────────────────────────────────────────────
// Shaped and named like the Pexels plugin, so code written for one reads the
// other: photos, src, photographer, video_files, user, page, per_page,
// total_results.

/** The sizes of an image, by the name photos.download takes. */
export const PHOTO_SIZES = [
	'original',
	'full_hd',
	'large',
	'medium',
	'tiny',
	'vector',
] as const;
export type PhotoSize = (typeof PHOTO_SIZES)[number];

const APPROVED_ONLY =
	'Only for Pixabay accounts approved for full resolution, else missing';

export const PhotoSourcesSchema = z
	.object({
		original: z
			.string()
			.nullish()
			.describe(`The original image. ${APPROVED_ONLY}`),
		full_hd: z
			.string()
			.nullish()
			.describe(`Up to 1920 px on the longer side. ${APPROVED_ONLY}`),
		large: z.string().nullish().describe('Up to 1280 px on the longer side'),
		medium: z
			.string()
			.nullish()
			.describe('Up to 640 px on the longer side. The link works for 24 hours'),
		tiny: z
			.string()
			.nullish()
			.describe('Preview, up to 150 px on the longer side'),
		vector: z
			.string()
			.nullish()
			.describe(`The vector file, when there is one. ${APPROVED_ONLY}`),
	})
	.describe(
		'Temporary links, for showing results. Do not leave them in a page or document: Pixabay does not allow permanent hotlinking of images',
	);

const statFields = {
	views: z.number().nullish().describe('Times viewed'),
	downloads: z.number().nullish().describe('Times downloaded'),
	likes: z.number().nullish().describe('Likes'),
	comments: z.number().nullish().describe('Comments'),
	is_ai_generated: z
		.boolean()
		.nullish()
		.describe('Whether it was made with AI, when Pixabay says'),
	no_ai_training: z
		.boolean()
		.nullish()
		.describe(
			'Whether the creator asked that it not be used to train AI, when Pixabay says',
		),
};

export const PhotoSchema = z
	.object({
		id: z.number().describe('Image id'),
		type: z
			.string()
			.nullish()
			.describe('What it is, e.g. photo, illustration or vector/svg'),
		width: z.number().nullish().describe('Width of the original in pixels'),
		height: z.number().nullish().describe('Height of the original in pixels'),
		file_size: z.number().nullish().describe('Size of the original in bytes'),
		url: z.string().describe('Its page on Pixabay, to link to'),
		photographer: z.string().nullish().describe('Who made it, to credit'),
		photographer_url: z
			.string()
			.nullish()
			.describe("The creator's Pixabay profile"),
		photographer_id: z.number().nullish().describe('Creator id'),
		alt: z.string().nullish().describe('What it shows, when Pixabay says'),
		tags: z.array(z.string()).describe('Tags'),
		src: PhotoSourcesSchema,
		...statFields,
	})
	.describe('A Pixabay photo, illustration or vector graphic');
export type Photo = z.infer<typeof PhotoSchema>;

export const VideoFileSchema = z
	.object({
		quality: z
			.enum(VIDEO_QUALITIES)
			.describe('Which size it is, by the name videos.download takes'),
		width: z.number().nullish().describe('Width in pixels'),
		height: z.number().nullish().describe('Height in pixels'),
		size: z.number().nullish().describe('Approximate file size in bytes'),
		link: z.string().describe('Public link to the file'),
		thumbnail: z.string().nullish().describe('Poster image URL'),
	})
	.describe('One size of a video');
export type VideoFile = z.infer<typeof VideoFileSchema>;

export const VideoSchema = z
	.object({
		id: z.number().describe('Video id'),
		type: z.string().nullish().describe('film or animation'),
		width: z.number().nullish().describe('Width of the largest file in pixels'),
		height: z
			.number()
			.nullish()
			.describe('Height of the largest file in pixels'),
		url: z.string().describe('Its page on Pixabay, to link to'),
		image: z.string().nullish().describe('Poster image URL'),
		duration: z.number().nullish().describe('Duration in seconds'),
		description: z
			.string()
			.nullish()
			.describe('What it shows, when Pixabay says'),
		tags: z.array(z.string()).describe('Tags'),
		user: z
			.object({
				id: z.number().nullish().describe('Creator id'),
				name: z.string().nullish().describe('Who made it, to credit'),
				url: z.string().nullish().describe("The creator's Pixabay profile"),
			})
			.describe('Video creator'),
		video_files: z
			.array(VideoFileSchema)
			.describe('The file in each size it comes in, largest first'),
		...statFields,
	})
	.describe('A Pixabay video');
export type Video = z.infer<typeof VideoSchema>;

const pageFields = {
	page: z.number().describe('Page returned'),
	per_page: z.number().describe('Results asked for per page'),
	total_results: z.number().describe('Everything that matches on Pixabay'),
	reachable_results: z
		.number()
		.describe('How many of those the API can page through, at most 500'),
	next_page: z
		.number()
		.nullable()
		.describe('Number of the next page, to pass as page. Null on the last one'),
};

// ── Inputs ─────────────────────────────────────────────────────────────────
// Pixabay ignores a filter value it doesn't know and answers with unfiltered
// results (checked live 2026-12-23), so a typo would look like a filter that
// worked. The enums hold the documented values, and the objects are strict so
// that a filter from another library (locale, size) is refused by name.

const LANGUAGES = [
	'cs',
	'da',
	'de',
	'en',
	'es',
	'fr',
	'id',
	'it',
	'hu',
	'nl',
	'no',
	'pl',
	'pt',
	'ro',
	'sk',
	'fi',
	'sv',
	'tr',
	'vi',
	'th',
	'bg',
	'ru',
	'el',
	'ja',
	'ko',
	'zh',
] as const;

const CATEGORIES = [
	'backgrounds',
	'fashion',
	'nature',
	'science',
	'education',
	'feelings',
	'health',
	'people',
	'religion',
	'places',
	'animals',
	'industry',
	'computer',
	'food',
	'sports',
	'transportation',
	'travel',
	'buildings',
	'business',
	'music',
] as const;

const COLORS = [
	'grayscale',
	'transparent',
	'red',
	'orange',
	'yellow',
	'green',
	'turquoise',
	'blue',
	'lilac',
	'pink',
	'white',
	'gray',
	'black',
	'brown',
] as const;

const colorParam = z.enum(COLORS);

/** The filters both searches take. */
const searchParams = {
	query: z
		.string()
		.min(1)
		.max(100, 'Pixabay takes a search of at most 100 characters')
		.optional()
		.describe(
			'What to search for, at most 100 characters. Without it the other filters apply to the whole library',
		),
	lang: z
		.enum(LANGUAGES)
		.optional()
		.describe('Language the query is written in. Defaults to en'),
	category: z.enum(CATEGORIES).optional().describe('Only this category'),
	min_width: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Minimum width in pixels'),
	min_height: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Minimum height in pixels'),
	editors_choice: z
		.boolean()
		.optional()
		.describe("Only results with an Editor's Choice award"),
	safesearch: z
		.boolean()
		.optional()
		.describe(
			'Only results suitable for all ages. Pixabay leaves this off unless you set it to true',
		),
	order: z
		.enum(['popular', 'latest'])
		.optional()
		.describe('Popular first (the default) or latest first'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number. The API serves the first 500 results of a search and refuses a page past them',
		),
	per_page: z
		.number()
		.int()
		.min(3)
		.max(200)
		.optional()
		.describe('Results per page, 3 to 200. Defaults to 20'),
};

// ── photos ─────────────────────────────────────────────────────────────────

export const SearchPhotosInputSchema = z
	.strictObject({
		...searchParams,
		image_type: z
			.enum(['all', 'photo', 'illustration', 'vector'])
			.optional()
			.describe(
				'photo for photographs only. Defaults to all, which mixes in illustrations and vector graphics',
			),
		orientation: z
			.enum(['all', 'landscape', 'portrait', 'horizontal', 'vertical'])
			.optional()
			.describe(
				'landscape or portrait. Pixabay calls them horizontal and vertical, which work too',
			),
		color: z
			.union([colorParam, z.array(colorParam).min(1)])
			.optional()
			.describe(
				`One colour property, or a list to find images with all of them: ${COLORS.join(', ')}`,
			),
	})
	.describe('Search images');
export type SearchPhotosInput = z.infer<typeof SearchPhotosInputSchema>;

export const SearchPhotosOutputSchema = z
	.object({
		photos: z.array(PhotoSchema).describe('Images on this page'),
		...pageFields,
	})
	.describe('A page of image results');

export const GetPhotoInputSchema = z
	.strictObject({ photoId: z.number().int().min(1).describe('Image id') })
	.describe('Input for reading one image');

/** Who to credit, sent with every downloaded file. */
const creditFields = {
	id: z.number().describe('Image or video id'),
	url: z.string().describe('Its page on Pixabay, to link to'),
	creator: z.string().nullish().describe('Who made it, to credit'),
	creator_url: z.string().nullish().describe("The creator's Pixabay profile"),
};

export const DownloadPhotoInputSchema = z
	.strictObject({
		photoId: z.number().int().min(1).describe('Image id'),
		size: z
			.enum(PHOTO_SIZES)
			.optional()
			.describe(
				'Which size to download, one of the names under src. Defaults to the largest your Pixabay account gives: large (1280 px), or original for an approved account',
			),
	})
	.describe('Input for downloading one image');

export const DownloadPhotoOutputSchema = FileOutputSchema.extend({
	photo: z
		.object({
			...creditFields,
			size: z.enum(PHOTO_SIZES).describe('Which size this file is'),
			alt: z.string().nullish().describe('What it shows, when Pixabay says'),
		})
		.describe('The image and who to credit'),
}).describe('The image file');

// ── videos ─────────────────────────────────────────────────────────────────

export const SearchVideosInputSchema = z
	.strictObject({
		...searchParams,
		video_type: z
			.enum(['all', 'film', 'animation'])
			.optional()
			.describe('film for footage, animation for animations. Defaults to all'),
	})
	.describe('Search videos');
export type SearchVideosInput = z.infer<typeof SearchVideosInputSchema>;

export const SearchVideosOutputSchema = z
	.object({
		videos: z.array(VideoSchema).describe('Videos on this page'),
		...pageFields,
	})
	.describe('A page of video results');

export const GetVideoInputSchema = z
	.strictObject({ videoId: z.number().int().min(1).describe('Video id') })
	.describe('Input for reading one video');

export const DownloadVideoInputSchema = z
	.strictObject({
		videoId: z.number().int().min(1).describe('Video id'),
		quality: z
			.enum(VIDEO_QUALITIES)
			.optional()
			.describe(
				'Which size to download, one of the qualities under video_files. Defaults to the largest one up to 25 MB',
			),
	})
	.describe('Input for downloading one video');

export const DownloadVideoOutputSchema = FileOutputSchema.extend({
	video: z
		.object({
			...creditFields,
			quality: z.enum(VIDEO_QUALITIES).describe('Which size this file is'),
			duration: z.number().nullish().describe('Duration in seconds'),
			width: z.number().nullish().describe('Width of this file in pixels'),
			height: z.number().nullish().describe('Height of this file in pixels'),
		})
		.describe('The video and who to credit'),
}).describe('The video file');

// ── Operation registry ─────────────────────────────────────────────────────

export const PixabayEndpointInputSchemas = {
	photosSearch: SearchPhotosInputSchema,
	photosGet: GetPhotoInputSchema,
	photosDownload: DownloadPhotoInputSchema,
	videosSearch: SearchVideosInputSchema,
	videosGet: GetVideoInputSchema,
	videosDownload: DownloadVideoInputSchema,
};

export const PixabayEndpointOutputSchemas = {
	photosSearch: SearchPhotosOutputSchema,
	photosGet: PhotoSchema,
	photosDownload: DownloadPhotoOutputSchema,
	videosSearch: SearchVideosOutputSchema,
	videosGet: VideoSchema,
	videosDownload: DownloadVideoOutputSchema,
};

export type PixabayEndpointInputs = {
	[K in keyof typeof PixabayEndpointInputSchemas]: z.input<
		(typeof PixabayEndpointInputSchemas)[K]
	>;
};

export type PixabayEndpointOutputs = {
	[K in keyof typeof PixabayEndpointOutputSchemas]: z.infer<
		(typeof PixabayEndpointOutputSchemas)[K]
	>;
};
