/**
 * Answers from Pixabay's docs (https://pixabay.com/api/docs/), copied field for
 * field, and the fields and error texts the live API adds (2026-12-23).
 */

/** The documented image. It has full HD and original links: an approved account. */
export const documentedImage = {
	id: 195893,
	pageURL: 'https://pixabay.com/en/blossom-bloom-flower-195893/',
	type: 'photo',
	tags: 'blossom, bloom, flower',
	previewURL:
		'https://cdn.pixabay.com/photo/2013/10/15/09/12/flower-195893_150.jpg',
	previewWidth: 150,
	previewHeight: 84,
	webformatURL: 'https://pixabay.com/get/35bbf209e13e39d2_640.jpg',
	webformatWidth: 640,
	webformatHeight: 360,
	largeImageURL: 'https://pixabay.com/get/ed6a99fd0a76647_1280.jpg',
	fullHDURL: 'https://pixabay.com/get/ed6a9369fd0a76647_1920.jpg',
	imageURL: 'https://pixabay.com/get/ed6a9364a9fd0a76647.jpg',
	imageWidth: 4000,
	imageHeight: 2250,
	imageSize: 4731420,
	views: 7671,
	downloads: 6439,
	likes: 5,
	comments: 2,
	user_id: 48777,
	user: 'Josch13',
	userImageURL:
		'https://cdn.pixabay.com/user/2013/11/05/02-10-23-764_250x250.jpg',
};

const {
	fullHDURL: _hd,
	imageURL: _original,
	...ordinaryFields
} = documentedImage;

/** The same image as an ordinary account gets it, with the undocumented fields. */
export const image = {
	...ordinaryFields,
	collections: 373,
	noAiTraining: false,
	isAiGenerated: false,
	isGRated: true,
	isLowQuality: false,
	userURL: 'https://pixabay.com/users/48777/',
	name: 'blossom, bloom, flower',
	heading: 'Yellow blossom Photo',
	description: 'Close-up of a yellow blossom.',
};

export const imagePage = { total: 4692, totalHits: 500, hits: [image] };

const rendition = (
	name: string,
	width: number,
	height: number,
	size: number,
) => ({
	url: `https://cdn.pixabay.com/video/2015/08/08/125-135736646_${name}.mp4`,
	width,
	height,
	size,
	thumbnail: `https://cdn.pixabay.com/video/2015/08/08/125-135736646_${name}.jpg`,
});

/** The documented video. */
export const video = {
	id: 125,
	pageURL: 'https://pixabay.com/videos/id-125/',
	type: 'film',
	tags: 'flowers, yellow, blossom',
	duration: 12,
	videos: {
		large: rendition('large', 1920, 1080, 6615235),
		medium: rendition('medium', 1280, 720, 3562083),
		small: rendition('small', 640, 360, 1030736),
		tiny: rendition('tiny', 480, 270, 426799),
	},
	views: 4462,
	downloads: 1464,
	likes: 18,
	comments: 0,
	user_id: 1281706,
	user: 'Coverr-Free-Footage',
	userImageURL:
		'https://cdn.pixabay.com/user/2015/10/16/09-28-45-303_250x250.png',
};

export const videoPage = { total: 42, totalHits: 42, hits: [video] };

/** Error bodies, all plain text. */
export const errors = {
	badKey: '[ERROR 400] Invalid API key. Note: This value is case-sensitive.',
	badPage: '[ERROR 400] "page" is out of valid range.',
	noImage: '[ERROR 400] Image #999999999 does not exist.',
	noVideo: '[ERROR 404] Video #1 does not exist.',
	rateLimit: 'API rate limit exceeded',
};
