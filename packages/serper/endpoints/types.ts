import { z } from 'zod';

export const SearchInput = z.object({
	q: z.string().min(1).describe('Search query'),
	gl: z.string().min(1).optional().describe('Two-letter country code'),
	hl: z.string().min(1).optional().describe('Language code'),
	location: z.string().min(1).optional().describe('Location name'),
	num: z
		.number()
		.int()
		.positive()
		.max(100)
		.optional()
		.describe('How many results to return'),
	page: z.number().int().positive().optional().describe('Result page'),
	ll: z.string().min(1).optional().describe('Latitude and longitude, for maps'),
	tbs: z.string().min(1).optional().describe('Time filter, such as qdr:d'),
});

export const Hit = z.object({
	title: z.string().optional(),
	link: z
		.string()
		.optional()
		.describe('Result page; for places and maps, the business website'),
	snippet: z.string().optional(),
	position: z.number().optional(),
	date: z.string().optional().describe('News and video date'),
	source: z.string().optional().describe('Publisher, shop or site name'),
	imageUrl: z
		.string()
		.optional()
		.describe('The image itself (images), or a thumbnail'),
	price: z.string().optional().describe('Shopping price as shown'),
	rating: z.number().optional(),
	ratingCount: z.number().optional(),
	address: z.string().optional(),
	category: z.string().optional(),
	phoneNumber: z.string().optional(),
	website: z.string().optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
	year: z.number().optional().describe('Scholar publication year'),
	citedBy: z.number().optional().describe('Scholar citation count'),
	publicationInfo: z.string().optional(),
	duration: z.string().optional().describe('Video length'),
	channel: z.string().optional().describe('Video channel'),
});

export const SearchOutput = z.object({
	credits: z.number().optional().describe('Credits this call used'),
	results: z.array(Hit),
});

const names = [
	'web.search',
	'images.search',
	'videos.search',
	'places.search',
	'maps.search',
	'news.search',
	'shopping.search',
	'scholar.search',
	'autocomplete.search',
] as const;

// The same input and result shapes serve every search type.
export const EndpointInputSchemas = Object.fromEntries(
	names.map((name) => [name, SearchInput]),
);
export const EndpointOutputSchemas = Object.fromEntries(
	names.map((name) => [name, SearchOutput]),
);

export type SearchInputType = z.input<typeof SearchInput>;
export type SearchOutputType = z.output<typeof SearchOutput>;
