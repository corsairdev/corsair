import { z } from 'zod';

export const ScreensSearchInput = z.object({
	query: z
		.string()
		.min(1)
		.max(500)
		.describe(
			'One screen described in plain language: the UI elements on it and how they relate, e.g. "checkout page with promo code field and Apple Pay button". Search separate screens separately; avoid negations ("without ads"), vague style words ("modern") and keyword lists. Name an app to filter to it ("Spotify now-playing screen"). Leave the platform out of the query and use `platform`.',
		),
	platform: z.enum(['ios', 'web']).describe('Platform to search'),
	mode: z
		.enum(['deep', 'standard'])
		.optional()
		.describe(
			'"deep" (Mobbin\'s default) interprets intent with AI and keeps only strong matches; each successful deep search uses 5 Mobbin AI credits. "standard" returns faster and uses no credits.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Maximum number of screens to return, 1-100 (default 20)'),
	image_quality: z
		.enum(['optimized', 'high'])
		.optional()
		.describe(
			'"optimized" (default) returns images sized for agents; "high" returns larger images for detailed inspection',
		),
	exclude_screen_ids: z
		.array(z.string().uuid())
		.max(100)
		.optional()
		.describe(
			'Screen ids to leave out, up to 100; pass the ids already seen to get the next set',
		),
});

export const ScreenImage = z.object({
	url: z.string().describe('Image URL; it expires at `url_expires_at`'),
	width: z.number().int().optional().describe('Width in pixels, when known'),
	height: z.number().int().optional().describe('Height in pixels, when known'),
	url_expires_at: z.string().describe('When the image URL expires (RFC 3339)'),
});

export const Screen = z.object({
	id: z.string().describe('Screen id (UUID)'),
	image: ScreenImage,
	mobbin_url: z.string().describe('Link to the screen on Mobbin'),
	app_name: z.string().describe('App the screen belongs to'),
	platform: z.enum(['ios', 'web']),
});

export const ScreensSearchOutput = z.object({
	screens: z.array(Screen),
});

export const EndpointInputSchemas = {
	'screens.search': ScreensSearchInput,
};

export const EndpointOutputSchemas = {
	'screens.search': ScreensSearchOutput,
};
