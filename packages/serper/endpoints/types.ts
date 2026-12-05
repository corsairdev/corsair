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
	link: z.string().optional(),
	snippet: z.string().optional(),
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

export const EndpointInputSchemas = Object.fromEntries(
	names.map((name) => [name, SearchInput]),
);
export const EndpointOutputSchemas = Object.fromEntries(
	names.map((name) => [name, SearchOutput]),
);

export type SearchInputType = z.input<typeof SearchInput>;
export type SearchOutputType = z.output<typeof SearchOutput>;
