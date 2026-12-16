import { z } from 'zod';

/**
 * L2S documents every success as `{ ok: true, response: { message, data } }`.
 * `data` is an open object: the spec lists no fields inside it.
 */
export const L2sSuccessSchema = z.object({
	ok: z.literal(true),
	response: z
		.object({
			message: z.string().optional(),
			data: z.record(z.string(), z.unknown()).optional(),
		})
		.optional(),
});

export type L2sSuccess = z.infer<typeof L2sSuccessSchema>;

export const ShortenInputSchema = z.object({
	url: z.url().describe('The long URL to shorten'),
	customKey: z
		.string()
		.optional()
		.describe('Custom alias for the shortened URL'),
	title: z.string().optional().describe('Title stored with the short link'),
	tags: z
		.array(z.string())
		.optional()
		.describe('Tags associated with the shortened URL'),
	utmSource: z.string().optional().describe('UTM source parameter'),
	utmMedium: z.string().optional().describe('UTM medium parameter'),
	utmCampaign: z.string().optional().describe('UTM campaign parameter'),
	utmTerm: z.string().optional().describe('UTM term parameter'),
	utmContent: z.string().optional().describe('UTM content parameter'),
});

export const GetUrlInputSchema = z.object({
	id: z.string().min(1).describe('Identifier of the shortened URL'),
});

export const ListUrlsInputSchema = z.object({
	page: z
		.number()
		.int()
		.positive()
		.optional()
		.describe('Page number to retrieve (1-based)'),
	pageSize: z
		.number()
		.int()
		.positive()
		.optional()
		.describe('Number of results per page'),
});

export const SettingsInputSchema = z.object({});

export type ShortenInput = z.infer<typeof ShortenInputSchema>;
export type GetUrlInput = z.infer<typeof GetUrlInputSchema>;
export type ListUrlsInput = z.infer<typeof ListUrlsInputSchema>;
export type SettingsInput = z.infer<typeof SettingsInputSchema>;

export type L2sEndpointInputs = {
	shorten: ShortenInput;
	get: GetUrlInput;
	list: ListUrlsInput;
	settings: SettingsInput;
};

export type L2sEndpointOutputs = {
	shorten: L2sSuccess;
	get: L2sSuccess;
	list: L2sSuccess;
	settings: L2sSuccess;
};

export const L2sEndpointInputSchemas = {
	shorten: ShortenInputSchema,
	get: GetUrlInputSchema,
	list: ListUrlsInputSchema,
	settings: SettingsInputSchema,
} as const;

export const L2sEndpointOutputSchemas = {
	shorten: L2sSuccessSchema,
	get: L2sSuccessSchema,
	list: L2sSuccessSchema,
	settings: L2sSuccessSchema,
} as const;
