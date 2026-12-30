import { z } from 'zod';

export const segment = z.string().regex(/^[\w-]+$/);
export const collectionId = z.union([segment, z.int().positive()]);
const id = z.union([z.string(), z.number()]);
const strings = z.record(z.string(), z.string().nullish());
export const profile = z.looseObject({
	id: z.string().nullish(),
	username: z.string().nullish(),
	name: z.string().nullish(),
	links: strings.nullish(),
	profile_image: strings.nullish(),
});
const credit = z.object({
	photographer: z.string().describe('Name to credit'),
	photographer_url: z.string().describe('Link for the name'),
	photo_url: z.string().optional().describe('Link to the photo on Unsplash'),
	unsplash_url: z.string().describe('Link for the word Unsplash'),
});
export const photo = z.looseObject({
	id: z.string().nullish(),
	width: z.number().nullish(),
	height: z.number().nullish(),
	description: z.string().nullish(),
	urls: strings.nullish(),
	links: strings.nullish(),
	user: profile.nullish(),
	credit: credit
		.optional()
		.describe('Added by Corsair. Show it wherever you show the photo'),
});
export const collection = z.looseObject({
	id: id.nullish(),
	title: z.string().nullish(),
	private: z.boolean().nullish(),
	cover_photo: photo.nullish(),
	user: profile.nullish(),
});
export const topic = z.looseObject({
	id: z.string().nullish(),
	slug: z.string().nullish(),
	title: z.string().nullish(),
	cover_photo: photo.nullish(),
});
export const stats = z.looseObject({
	downloads: z
		.union([z.number(), z.looseObject({ total: z.number().nullish() })])
		.nullish(),
	views: z
		.union([z.number(), z.looseObject({ total: z.number().nullish() })])
		.nullish(),
});
export const search = <T extends z.ZodType>(item: T) =>
	z.looseObject({
		total: z.number().nullish(),
		total_pages: z.number().nullish(),
		results: z.array(item).nullish(),
	});
export const downloadLocation = z.url().refine((value) => {
	const url = new URL(value);
	return (
		url.origin === 'https://api.unsplash.com' &&
		!url.username &&
		!url.password &&
		!url.hash &&
		/^\/photos\/[\w-]+\/download$/.test(url.pathname)
	);
}, 'Use an api.unsplash.com photo download_location URL.');
