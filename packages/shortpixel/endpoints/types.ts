import { z } from 'zod';

// Shapes follow https://shortpixel.com/api-docs, the CDN API article
// (shortpixel.com/knowledge-base/article/shortpixels-cdn-api-endpoints), the
// official PHP client (image-status.php, cleanup.php) and live calls (12-02).
// Every field is optional and unknown fields pass through: ShortPixel sends
// numbers as strings in some places and adds fields (PlanCode, Captions*...).

const num = z.union([z.number(), z.string()]).nullish();
const str = z.string().nullish();
const bool = z.union([z.boolean(), z.string()]).nullish();

export const StatusSchema = z
	.object({ Code: z.union([z.number(), z.string()]), Message: str })
	.passthrough();

/** One image in a Reducer / Post-Reducer answer. */
export const ImageResultSchema = z
	.object({
		Status: StatusSchema.nullish(),
		OriginalURL: str,
		LossyURL: str,
		LosslessURL: str,
		WebPLossyURL: str,
		WebPLosslessURL: str,
		AVIFLossyURL: str,
		AVIFLosslessURL: str,
		OriginalSize: num,
		LossySize: num,
		LoselessSize: num,
		WebPLossySize: num,
		WebPLoselessSize: num,
		AVIFLossySize: num,
		AVIFLoselessSize: num,
		Timestamp: str,
		Key: num,
		localPath: str,
		ReturnData: z.unknown().optional(),
	})
	.passthrough();
export type ImageResult = z.infer<typeof ImageResultSchema>;

/** The Reducer answers a list, one entry per URL (or one Status on errors). */
export const ImageResultListSchema = z.preprocess(
	(value) => (Array.isArray(value) ? value : [value]),
	z.array(ImageResultSchema),
);

export const StatusResultSchema = z
	.object({ Status: StatusSchema.nullish() })
	.passthrough();

export const ApiStatusSchema = z
	.object({
		Status: StatusSchema.nullish(),
		APICallsMade: num,
		APICallsFree: num,
		APICallsQuota: num,
		APICallsQuotaOneTime: num,
		APICallsMadeOneTime: num,
		CaptionsCallsQuota: num,
		CaptionsCallsMade: num,
		CaptionsCallsRemaining: num,
		DateSubscription: str,
		DomainCheck: str,
		Unlimited: bool,
		PlanType: str,
		PlanCode: str,
	})
	.passthrough();

/** read-domain. Status: 2 OK, 1 credits almost gone, -1 gone, -2 gone a while, -3 unreachable. */
export const DomainStatusSchema = z
	.object({
		Status: num,
		Domain: str,
		HasAccount: z.boolean().nullish(),
		Unlimited: bool,
		Email: str,
		FreeCredits: num,
		UsedFreeCredits: num,
		CDNQuota: num,
		UsedCDN: num,
		TemporaryRedirectOrigin: z.boolean().nullish(),
	})
	.passthrough();

/**
 * add/set/revoke-domain, the purge routes and cleanup answer a JSON status
 * object (live 12-02: { Status, Message, Details? }). Anything that is not
 * JSON, such as an HTML error page sent with HTTP 200, is refused rather than
 * returned as a success.
 */
export const DomainActionSchema = z.union([
	z.object({}).passthrough(),
	z.array(z.unknown()),
]);

/**
 * read-domain-cdn-usage. The documented answer has account totals plus
 * UsedCDN and UsedCredits keyed by day; a domain with no account answers only
 * the days, e.g. { "2026-12-02": { "Traf": 0 } }.
 */
export const DomainUsageSchema = z
	.object({
		Email: str,
		APIQuota: num,
		APIQuotaOneTime: num,
		DaysToReset: num,
		IsSubaccount: num,
		IsAlias: num,
		RemainingCDNTraffic: num,
		UsedCDNTraffic: num,
		FreeAPICalls: num,
		PaidAPICalls: num,
		PaidAPICallsOneTime: num,
		CDNQuota: num,
		Unlimited: bool,
		// Daily maps when there is data; [] or false when there is none.
		UsedCDN: z.unknown().optional(),
		UsedCredits: z.unknown().optional(),
	})
	.passthrough();

export const FileResultSchema = z.object({
	url: z.string().optional(),
	contentType: z.string().nullable(),
	byteLength: z.number().int().nonnegative(),
	contentBase64: z.string().optional(),
});

export const AdaptiveUrlSchema = z.object({ url: z.string() });

// Inputs

/** Optimization settings shared by the Reducer, sync Reducer and Post-Reducer. */
export const OptimizeOptionsSchema = z.object({
	lossy: z
		.union([z.literal(0), z.literal(1), z.literal(2)])
		.optional()
		.describe('1 lossy (default), 2 glossy, 0 lossless.'),
	wait: z
		.number()
		.int()
		.min(0)
		.max(30)
		.optional()
		.describe(
			'Seconds (0-30) to wait for the result before answering. Code 1 means still processing: call again with the same URL.',
		),
	upscale: z
		.union([z.literal(0), z.literal(2), z.literal(3), z.literal(4)])
		.optional()
		.describe('AI upscale factor: 2, 3 or 4; 0 for none.'),
	resize: z
		.union([z.literal(0), z.literal(1), z.literal(3), z.literal(4)])
		.optional()
		.describe(
			'0 none, 1 outer (cover the box), 3 inner (fit in the box), 4 AI smart crop.',
		),
	resizeWidth: z.number().int().positive().optional(),
	resizeHeight: z.number().int().positive().optional(),
	cmyk2rgb: z
		.boolean()
		.optional()
		.describe('Convert CMYK to RGB (default on).'),
	keepExif: z.boolean().optional().describe('Keep EXIF data (default off).'),
	convertto: z
		.string()
		.max(40)
		.optional()
		.describe(
			'Extra formats: "+webp", "+avif", "+webp|+avif" (also optimize the original) or "webp", "avif", "jpg", "png", "gif".',
		),
	bgRemove: z
		.string()
		.max(2048)
		.optional()
		.describe(
			'AI background removal: "1" transparent, "#rrggbb" or "#rrggbbxx" color, or a background image URL.',
		),
	bgRemoveFormat: z
		.enum(['orig', 'auto'])
		.optional()
		.describe('auto switches to PNG when the result needs transparency.'),
	refresh: z
		.boolean()
		.optional()
		.describe(
			'Fetch the image again and re-optimize instead of reusing a result.',
		),
});
type OptimizeOptions = z.infer<typeof OptimizeOptionsSchema>;

/** Maps the camelCase options to ShortPixel's parameters. */
export function optimizeParams(options: OptimizeOptions) {
	const flag = (value: boolean | undefined) =>
		value === undefined ? undefined : value ? 1 : 0;
	const params: Record<string, string | number | undefined> = {
		lossy: options.lossy,
		wait: options.wait,
		upscale: options.upscale,
		resize: options.resize,
		resize_width: options.resizeWidth,
		resize_height: options.resizeHeight,
		cmyk2rgb: flag(options.cmyk2rgb),
		keep_exif: flag(options.keepExif),
		convertto: options.convertto,
		bg_remove: options.bgRemove,
		bg_remove_format: options.bgRemoveFormat,
		refresh: flag(options.refresh),
	};
	return Object.fromEntries(
		Object.entries(params).filter(([, value]) => value !== undefined),
	) as Record<string, string | number>;
}

const httpUrl = z
	.string()
	.url()
	.refine((value) => /^https?:\/\//i.test(value), 'Must be an http(s) URL');

export const ImagesOptimizeInputSchema = OptimizeOptionsSchema.extend({
	urls: z
		.array(httpUrl)
		.min(1)
		.max(100)
		.describe('Public image (or PDF) URLs, at most 100.'),
	paramList: z
		.array(OptimizeOptionsSchema)
		.optional()
		.describe('Per-URL settings, same length and order as urls.'),
	returnData: z
		.array(z.unknown())
		.optional()
		.describe('Any list; ShortPixel returns it unchanged.'),
}).refine(
	(value) => !value.paramList || value.paramList.length === value.urls.length,
	{ message: 'paramList must have one entry per URL', path: ['paramList'] },
);

export const ImagesOptimizeSyncInputSchema = OptimizeOptionsSchema.extend({
	url: httpUrl.describe('Public image URL.'),
	includeData: z
		.boolean()
		.optional()
		.describe('Return the image as base64 (default true).'),
});

/**
 * Buffer.from(value, 'base64') skips characters it can't read instead of
 * failing, so a data: URL or stray text would upload a broken file and still
 * spend a credit. Accepts standard or URL-safe base64, padded or not, with line breaks.
 */
function isBase64(value: string): boolean {
	const compact = value.replace(/\s+/g, '');
	if (!/^[A-Za-z0-9+/_-]+={0,2}$/.test(compact)) return false;
	// Padded values come in whole groups of four; unpadded ones can't end
	// with a single leftover character.
	return compact.endsWith('=')
		? compact.length % 4 === 0
		: compact.length % 4 !== 1;
}

export const ImagesUploadInputSchema = OptimizeOptionsSchema.extend({
	files: z
		.array(
			z.object({
				filename: z
					.string()
					.min(1)
					.max(255)
					.describe('File name with extension, e.g. photo.jpg.'),
				contentBase64: z
					.string()
					.min(1)
					.refine(isBase64, 'Must be plain base64 (no data: prefix)')
					.describe('File bytes, base64.'),
				path: z
					.string()
					.max(1024)
					.optional()
					.describe(
						'An id or path for your own records; ShortPixel echoes it back. Defaults to the filename.',
					),
			}),
		)
		.min(1)
		.max(10),
});

export const ImagesCheckUploadInputSchema = OptimizeOptionsSchema.extend({
	fileUrls: z
		.array(httpUrl)
		.min(1)
		.max(100)
		.describe(
			'OriginalURL values from an earlier images.upload answer that was still processing (code 1).',
		),
});

export const ImagesStatusInputSchema = z.object({
	url: httpUrl.describe('An image URL sent to images.optimize.'),
});

export const ImagesCleanupInputSchema = z.object({
	urls: z.array(httpUrl).min(1).max(100),
});

export const AccountStatusInputSchema = z.object({
	siteUrl: httpUrl
		.optional()
		.describe(
			'Also check that ShortPixel can reach this site, e.g. https://example.com (answers DomainCheck).',
		),
});

const domain = z
	.string()
	.min(1)
	.max(253)
	.regex(/^[a-z0-9.-]+$/i, 'A bare domain name, e.g. example.com')
	.describe('Domain, e.g. example.com (www.example.com is a separate domain).');

export const DomainInputSchema = z.object({ domain });

export const AdaptiveParamsSchema = z.object({
	imageUrl: httpUrl.describe('Absolute URL of the image (or CSS/JS file).'),
	width: z.number().int().positive().optional(),
	height: z.number().int().positive().optional(),
	crop: z
		.enum(['top', 'right', 'bottom', 'left', 'center'])
		.optional()
		.describe('Crop side when width and height are both set; default smart.'),
	specialCrop: z
		.string()
		.regex(/^\d+x\d+:\d+x\d+(?::\d+x\d+)?$/)
		.optional()
		.describe('Offset:size[:resize], e.g. 700x1000:2400x1000:480x200.'),
	quality: z.enum(['lossy', 'glossy', 'lossless', 'lqip']).optional(),
	to: z
		.enum(['webp', 'avif', 'auto'])
		.optional()
		.describe('Next-gen format when the browser accepts it.'),
	keepExif: z.boolean().optional(),
	ret: z
		.enum(['wait', 'img', 'blank'])
		.optional()
		.describe('While processing: wait, redirect to the original, or blank.'),
	client: z
		.string()
		.regex(/^[a-zA-Z0-9]+$/)
		.optional()
		.describe('Cache key segment (default "client").'),
	cdn: z
		.boolean()
		.optional()
		.describe(
			'true (default) uses cdn.shortpixel.ai; false uses no-cdn.shortpixel.ai.',
		),
});

export const ImagesAdaptiveInputSchema = AdaptiveParamsSchema.extend({
	includeData: z
		.boolean()
		.optional()
		.describe('Return the image as base64 (default true).'),
});

export const EndpointInputSchemas = {
	'account.status': AccountStatusInputSchema,
	'images.optimize': ImagesOptimizeInputSchema,
	'images.optimizeSync': ImagesOptimizeSyncInputSchema,
	'images.upload': ImagesUploadInputSchema,
	'images.checkUpload': ImagesCheckUploadInputSchema,
	'images.status': ImagesStatusInputSchema,
	'images.cleanup': ImagesCleanupInputSchema,
	'images.adaptiveUrl': AdaptiveParamsSchema,
	'images.adaptive': ImagesAdaptiveInputSchema,
	'domains.read': DomainInputSchema,
	'domains.usage': DomainInputSchema,
	'domains.add': DomainInputSchema,
	'domains.set': DomainInputSchema,
	'domains.revoke': DomainInputSchema,
	'domains.purgeStorage': DomainInputSchema,
	'domains.purgeCdn': DomainInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'account.status': ApiStatusSchema,
	'images.optimize': ImageResultListSchema,
	'images.optimizeSync': FileResultSchema,
	'images.upload': ImageResultListSchema,
	'images.checkUpload': ImageResultListSchema,
	'images.status': StatusResultSchema,
	'images.cleanup': DomainActionSchema,
	'images.adaptiveUrl': AdaptiveUrlSchema,
	'images.adaptive': FileResultSchema,
	'domains.read': DomainStatusSchema,
	'domains.usage': DomainUsageSchema,
	'domains.add': DomainActionSchema,
	'domains.set': DomainActionSchema,
	'domains.revoke': DomainActionSchema,
	'domains.purgeStorage': DomainActionSchema,
	'domains.purgeCdn': DomainActionSchema,
} as const;
