import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

export const screenshotInput = z
	.strictObject({
		url: z.url({ protocol: /^https?$/ }),
		format: z.enum(['jpeg', 'png', 'webp']).optional(),
		width: z.number().int().min(0).max(16350).optional(),
		height: z.number().int().min(0).max(16350).optional(),
		fresh: z.boolean().optional(),
		full_page: z.boolean().optional(),
		quality: z.number().int().min(0).max(100).optional(),
		delay: z.number().int().min(0).max(10).optional(),
		scroll_page: z.boolean().optional(),
		ttl: z.number().int().min(0).max(2592000).optional(),
		response_type: z.enum(['json', 'image']).optional(),
		thumbnail_width: z.number().int().min(0).max(1920).optional(),
		crop: z.string().optional(),
		no_cookie_banners: z.boolean().optional(),
		no_ads: z.boolean().optional(),
		no_tracking: z.boolean().optional(),
		scale_factor: z.number().int().min(1).max(2).optional(),
		element: z.string().optional(),
		element_overlap: z.boolean().optional(),
		user_agent: z.string().optional(),
		extract_html: z.boolean().optional(),
		extract_text: z.boolean().optional(),
		transparent: z.boolean().optional(),
		wait_for: z.string().optional(),
		wait_until: z
			.enum(['dom_loaded', 'page_loaded', 'network_idle'])
			.optional(),
		wait_until_timeout: z.number().int().min(1).max(30).optional(),
		fail_on_status: z.string().optional(),
		accept_language: z.string().optional(),
		css: z.string().optional(),
		cookies: z.string().optional(),
		proxy: z.string().optional(),
		latitude: z.number().min(-90).max(90).optional(),
		longitude: z.number().min(-180).max(180).optional(),
		accuracy: z.number().min(0).max(10000).optional(),
		js: z.string().optional(),
		headers: z.string().optional(),
		time_zone: z.string().optional(),
		ip_location: z.string().optional(),
	})
	.superRefine((input, ctx) => {
		const width = input.width ?? 1920;
		const height = input.full_page ? 0 : (input.height ?? 1080);
		const scale = input.scale_factor ?? 1;
		if (!input.full_page && width * height > 33_177_600) {
			ctx.addIssue({
				code: 'custom',
				path: ['width'],
				message: 'Width times height must fit within 33177600 pixels',
			});
		}
		if (input.format === 'webp' && Math.max(width, height) * scale > 16_350) {
			ctx.addIssue({
				code: 'custom',
				path: ['scale_factor'],
				message: 'The scaled WebP viewport cannot exceed 16350 pixels per side',
			});
		}
		if (
			(input.extract_html || input.extract_text) &&
			input.response_type !== 'json'
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['response_type'],
				message: 'Use json to extract page HTML or text',
			});
		}
	});

export const links = z.looseObject({
	url: z.string().nullish(),
	extracted_html: z.string().nullish(),
	extracted_text: z.string().nullish(),
});

export const downloadInput = z.strictObject({
	url: z.url().refine((value) => {
		const url = new URL(value);
		return (
			url.origin === 'https://api.apiflash.com' &&
			!url.username &&
			!url.password &&
			!url.hash &&
			/^\/v1\/urltoimage\/cache\/[a-zA-Z0-9_-]+\.(jpeg|png|webp|html|txt)$/.test(
				url.pathname,
			)
		);
	}, 'Use the ApiFlash cache URL from the capture result'),
});

export const ApiFlashEndpointInputSchemas = {
	'screenshots.capture': screenshotInput,
	'screenshots.download': downloadInput,
	'quota.get': z.strictObject({}),
};

export const ApiFlashEndpointOutputSchemas = {
	'screenshots.capture': z.union([FileOutputSchema, links]),
	'screenshots.download': FileOutputSchema,
	'quota.get': z.looseObject({
		limit: z.number().nullish(),
		remaining: z.number().nullish(),
		reset: z.number().nullish(),
	}),
};

const inputs = ApiFlashEndpointInputSchemas;
const outputs = ApiFlashEndpointOutputSchemas;
export const apiFlashEndpointSchemas = {
	'screenshots.capture': {
		input: inputs['screenshots.capture'],
		output: outputs['screenshots.capture'],
	},
	'screenshots.download': {
		input: inputs['screenshots.download'],
		output: outputs['screenshots.download'],
	},
	'quota.get': { input: inputs['quota.get'], output: outputs['quota.get'] },
};

type Schemas = typeof apiFlashEndpointSchemas;
export type ApiFlashEndpointInputs = {
	[K in keyof Schemas]: z.input<Schemas[K]['input']>;
};
export type ApiFlashEndpointOutputs = {
	[K in keyof Schemas]: z.output<Schemas[K]['output']>;
};
