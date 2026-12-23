import { z } from 'zod';

export const ScreenshotRecordSchema = z.object({
	id: z.string().min(1).optional(),
	url: z.string().url().optional(),
});

export const ScreenshotResultSchema = z.object({
	screenshots: z.array(ScreenshotRecordSchema),
});
export type ScreenshotResult = z.infer<typeof ScreenshotResultSchema>;

export const TakeScreenshotInputSchema = z.object({
	url: z
		.string()
		.url()
		.refine(
			(value) => value.startsWith('http://') || value.startsWith('https://'),
			{
				message: 'url must start with http:// or https://',
			},
		),
	width: z.number().int().positive().optional(),
	height: z.number().int().positive().optional(),
	format: z.enum(['png', 'jpg', 'jpeg']).optional(),
	fullPage: z.boolean().optional(),
	darkMode: z.boolean().optional(),
	disableCookieBanners: z.boolean().optional(),
});

export const EndpointInputSchemas = {
	'screenshots.take': TakeScreenshotInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'screenshots.take': ScreenshotResultSchema,
} as const;
