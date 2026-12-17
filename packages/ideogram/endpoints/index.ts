import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { IdeogramContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		IdeogramContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Ideogram input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		// An error-only envelope is not a successful result, even with HTTP 200.
		if (
			!result.success ||
			(result.data &&
				typeof result.data === 'object' &&
				'error' in result.data &&
				Object.keys(result.data).length === 1 &&
				result.data.error != null)
		)
			throw new Error(
				'Unexpected Ideogram response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => !['.', '..'].includes(v) && !/[\/\\\x00-\x1f]/.test(v));

const quote = z.looseObject({
	object: z.literal('price_quote'),
	billing_identifier: z.string(),
	quantity: z.number(),
	usd_micros: z.number(),
	credit_millis: z.number(),
	qualifier: z.enum(['exact', 'estimate']),
	upper_bound_usd_micros: z.number().optional(),
});
function uploadUpTo(bytes: number) {
	return z.strictObject({
		filename: z
			.string()
			.min(1)
			.regex(/^[A-Za-z0-9._ -]+$/),
		mediaType: z.string().regex(/^[a-zA-Z0-9.+-]+\/[a-zA-Z0-9.+-]+$/),
		base64: z
			.string()
			.min(4)
			.max(Math.ceil(bytes / 3) * 4)
			.pipe(z.base64())
			.refine((value) => Buffer.byteLength(value, 'base64') <= bytes),
	});
}
const upload = uploadUpTo(24_000_000);
const largeImage = uploadUpTo(50_000_000);

const responseGeneratedImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	prompt: z.string(),
	resolution: z.string(),
	is_image_safe: z.boolean(),
	seed: z.int(),
});
const responsePreciseEditImageAutoResponse = z.looseObject({
	generation_kind: z.enum(['sampling', 'workflow']),
	generation_id: z.string().nullish(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int().nullish(),
});
const responsePreciseEditImageIdeogram46Response = z.looseObject({
	generation_kind: z.enum(['sampling', 'workflow']),
	generation_id: z.string().nullish(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int().nullish(),
});
const responsePreciseEditImageIdeogram45Response = z.looseObject({
	generation_kind: z.enum(['sampling', 'workflow']),
	generation_id: z.string().nullish(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int().nullish(),
});
const requestIdeogramV3StyleType = z.enum([
	'auto',
	'general',
	'realistic',
	'design',
	'custom',
	'fiction',
	'stylized',
]);
const requestIdeogramColorPalettePresetName = z.enum([
	'ember',
	'fresh',
	'jungle',
	'magic',
	'melon',
	'mosaic',
	'pastel',
	'ultramarine',
]);
const requestIdeogramColorPaletteWithPresetName = z.strictObject({
	name: requestIdeogramColorPalettePresetName,
});
const requestColorPaletteMember = z.strictObject({
	color_hex: z.string(),
	color_weight: z.number().optional(),
});
const requestColorPaletteWithMembers = z.strictObject({
	members: z.array(requestColorPaletteMember),
});
const requestIdeogramColorPalette = z.union([
	requestIdeogramColorPaletteWithPresetName,
	requestColorPaletteWithMembers,
]);
const responseGenerateImageV2AutoResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const responseGenerateImageIdeogram46Response = z.looseObject({
	generation_kind: z.enum(['sampling', 'workflow']),
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const responseGenerateImageIdeogram45Response = z.looseObject({
	generation_kind: z.enum(['sampling', 'workflow']).nullish(),
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int().nullish(),
});
const responseGenerateImageIdeogramV4Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestResolutionV4 = z.enum([
	'2048x2048',
	'1440x2880',
	'2880x1440',
	'1664x2496',
	'2496x1664',
	'1792x2240',
	'2240x1792',
	'1440x2560',
	'2560x1440',
	'1600x2560',
	'2560x1600',
	'1728x2304',
	'2304x1728',
	'1296x3168',
	'3168x1296',
	'1152x2944',
	'2944x1152',
	'1248x3328',
	'3328x1248',
	'1280x3072',
	'3072x1280',
	'1024x3072',
	'3072x1024',
	'1024x1024',
	'896x1120',
	'1120x896',
	'864x1152',
	'1152x864',
	'832x1248',
	'1248x832',
	'800x1280',
	'1280x800',
	'720x1280',
	'1280x720',
	'720x1440',
	'1440x720',
	'512x1536',
	'1536x512',
]);
const requestGenerateImageIdeogramV4Request = z.strictObject({
	prompt: z.string(),
	magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
	seed: z.int().optional(),
	num_images: z.int().optional(),
	resolution: requestResolutionV4.optional(),
	rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
	enable_copyright_detection: z.boolean().nullable().optional(),
	async: z.boolean().optional(),
	webhook_url: z.string().optional(),
});
const responseGenerateImageIdeogramV4CustomModelResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestGenerateImageIdeogramV4CustomModelRequest = z.strictObject({
	prompt: z.string(),
	custom_model_uri: z.string(),
	transparent_background: z.boolean().optional(),
	magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
	seed: z.int().optional(),
	num_images: z.int().optional(),
	resolution: requestResolutionV4.optional(),
	rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
	enable_copyright_detection: z.boolean().nullable().optional(),
	async: z.boolean().optional(),
	webhook_url: z.string().optional(),
});
const responseGenerateImageIdeogramV4TransparentResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestIdeogramV4AspectRatio = z.enum([
	'auto',
	'1x4',
	'1x3',
	'1x2',
	'9x16',
	'10x16',
	'2x3',
	'3x4',
	'4x5',
	'1x1',
	'5x4',
	'4x3',
	'3x2',
	'16x10',
	'16x9',
	'2x1',
	'3x1',
	'4x1',
]);
const requestGenerateImageIdeogramV4TransparentRequest = z.strictObject({
	prompt: z.string(),
	magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
	seed: z.int().optional(),
	num_images: z.int().optional(),
	aspect_ratio: requestIdeogramV4AspectRatio.optional(),
	output_resolution: z.enum(['1k', '2k', '4k', '8k']).optional(),
	rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
	enable_copyright_detection: z.boolean().nullable().optional(),
	async: z.boolean().optional(),
	webhook_url: z.string().optional(),
});
const requestResolutionV3 = z.enum([
	'512x1536',
	'576x1408',
	'576x1472',
	'576x1536',
	'640x1344',
	'640x1408',
	'640x1472',
	'640x1536',
	'704x1152',
	'704x1216',
	'704x1280',
	'704x1344',
	'704x1408',
	'704x1472',
	'736x1312',
	'768x1088',
	'768x1216',
	'768x1280',
	'768x1344',
	'800x1280',
	'832x960',
	'832x1024',
	'832x1088',
	'832x1152',
	'832x1216',
	'832x1248',
	'864x1152',
	'896x960',
	'896x1024',
	'896x1088',
	'896x1120',
	'896x1152',
	'960x832',
	'960x896',
	'960x1024',
	'960x1088',
	'1024x832',
	'1024x896',
	'1024x960',
	'1024x1024',
	'1088x768',
	'1088x832',
	'1088x896',
	'1088x960',
	'1120x896',
	'1152x704',
	'1152x832',
	'1152x864',
	'1152x896',
	'1216x704',
	'1216x768',
	'1216x832',
	'1248x832',
	'1280x704',
	'1280x768',
	'1280x800',
	'1312x736',
	'1344x640',
	'1344x704',
	'1344x768',
	'1408x576',
	'1408x640',
	'1408x704',
	'1472x576',
	'1472x640',
	'1472x704',
	'1536x512',
	'1536x576',
	'1536x640',
]);
const requestIdeogramV3AspectRatio = z.enum([
	'auto',
	'1x3',
	'3x1',
	'1x2',
	'2x1',
	'9x16',
	'16x9',
	'10x16',
	'16x10',
	'2x3',
	'3x2',
	'3x4',
	'4x3',
	'4x5',
	'5x4',
	'1x1',
]);
const requestIdeogramV3StylePreset = z.enum([
	'80s_illustration',
	'90s_nostalgia',
	'abstract_organic',
	'analog_nostalgia',
	'art_brut',
	'art_deco',
	'art_poster',
	'aura',
	'avant_garde',
	'bauhaus',
	'blueprint',
	'blurry_motion',
	'bright_art',
	'c4d_cartoon',
	'childrens_book',
	'collage',
	'coloring_book_i',
	'coloring_book_ii',
	'cubism',
	'dark_aura',
	'doodle',
	'double_exposure',
	'dramatic_cinema',
	'editorial',
	'emotional_minimal',
	'ethereal_party',
	'expired_film',
	'flat_art',
	'flat_vector',
	'forest_reverie',
	'geo_minimalist',
	'glass_prism',
	'golden_hour',
	'graffiti_i',
	'graffiti_ii',
	'halftone_print',
	'high_contrast',
	'hippie_era',
	'iconic',
	'japandi_fusion',
	'jazzy',
	'long_exposure',
	'magazine_editorial',
	'minimal_illustration',
	'mixed_media',
	'monochrome',
	'nightlife',
	'oil_painting',
	'old_cartoons',
	'paint_gesture',
	'pop_art',
	'retro_etching',
	'riviera_pop',
	'spotlight_80s',
	'stylized_red',
	'surreal_collage',
	'travel_poster',
	'vintage_geo',
	'vintage_poster',
	'watercolor',
	'weird',
	'woodblock_print',
]);
const responseGenerateImageIdeogramV3Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const responseGenerateImageIdeogramV3CharacterResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const responseGenerateImageIdeogramV3CustomModelResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const responseGenerateImageIdeogramV3TransparentResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestGenerateImageIdeogramV3TransparentRequest = z.strictObject({
	prompt: z.string(),
	negative_prompt: z.string().optional(),
	seed: z.int().optional(),
	upscale_factor: z.enum(['x1', 'x2', 'x4']).optional(),
	aspect_ratio: requestIdeogramV3AspectRatio.optional(),
	rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
	magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
	num_images: z.int().optional(),
	enable_copyright_detection: z.boolean().nullable().optional(),
	async: z.boolean().optional(),
	webhook_url: z.string().optional(),
});
const responseGenerateImageIdeogramV2AResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestIdeogramV2StyleType = z.enum([
	'auto',
	'general',
	'realistic',
	'design',
	'render_3d',
	'anime',
]);
const requestGenerateImageIdeogramV2ARequest = z.strictObject({
	prompt: z.string(),
	seed: z.int().optional(),
	aspect_ratio: requestIdeogramV3AspectRatio.optional(),
	rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
	magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
	num_images: z.int().optional(),
	style_type: requestIdeogramV2StyleType.optional(),
	enable_copyright_detection: z.boolean().nullable().optional(),
	async: z.boolean().optional(),
	webhook_url: z.string().optional(),
});
const responseGenerateImageIdeogramV2Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestGenerateImageIdeogramV2Request = z.strictObject({
	prompt: z.string(),
	negative_prompt: z.string().optional(),
	seed: z.int().optional(),
	aspect_ratio: requestIdeogramV3AspectRatio.optional(),
	rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
	magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
	num_images: z.int().optional(),
	style_type: requestIdeogramV2StyleType.optional(),
	enable_copyright_detection: z.boolean().nullable().optional(),
	async: z.boolean().optional(),
	webhook_url: z.string().optional(),
});
const requestV2ImageGenerateGptImage26FlarePostRequestBodyContentMultipartFormDataSchemaQuality =
	z.enum(['auto', 'low', 'medium', 'high', 'xhigh', 'max']);
const responseGenerateImageGptImage26FlareResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestV2ImageGenerateGptImage26SunburstPostRequestBodyContentMultipartFormDataSchemaQuality =
	z.enum(['auto', 'low', 'medium', 'high', 'xhigh', 'max']);
const responseGenerateImageGptImage26SunburstResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const responseGenerateImageGptImage25FlareResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const responseGenerateImageGptImage25SunburstResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const responseGenerateImageGptImage2Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestNanoBanana2AspectRatio = z.enum([
	'auto',
	'1:1',
	'3:2',
	'2:3',
	'4:3',
	'3:4',
	'5:4',
	'4:5',
	'16:9',
	'9:16',
	'21:9',
	'4:1',
	'1:4',
	'8:1',
	'1:8',
]);
const responseGenerateImageNanoBanana2Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestNanoBanana21AspectRatio = z.enum([
	'auto',
	'1:1',
	'3:2',
	'2:3',
	'4:3',
	'3:4',
	'5:4',
	'4:5',
	'16:9',
	'9:16',
	'21:9',
	'4:1',
	'1:4',
	'8:1',
	'1:8',
]);
const responseGenerateImageNanoBanana21Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestNanoBananaProAspectRatio = z.enum([
	'auto',
	'1:1',
	'3:2',
	'2:3',
	'4:3',
	'3:4',
	'5:4',
	'4:5',
	'16:9',
	'9:16',
	'21:9',
]);
const responseGenerateImageNanoBananaProResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const responseGenerateImagePImageIdeogramResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestGenerationQuality = z.enum([
	'very_low',
	'low',
	'medium',
	'high',
	'very_high',
]);
const requestAspectRatioV3 = z.enum([
	'1x3',
	'3x1',
	'1x2',
	'2x1',
	'9x16',
	'16x9',
	'10x16',
	'16x10',
	'2x3',
	'3x2',
	'3x4',
	'4x3',
	'4x5',
	'5x4',
	'1x1',
]);
const requestGenerateImagePImageIdeogramRequest = z.strictObject({
	prompt: z.string(),
	magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
	seed: z.int().optional(),
	num_images: z.int().optional(),
	quality: requestGenerationQuality.optional(),
	resolution: z.union([z.enum(['1k', '2k']), z.null()]).optional(),
	aspect_ratio: requestAspectRatioV3.optional(),
	custom_width: z.int().nullable().optional(),
	custom_height: z.int().nullable().optional(),
	enable_copyright_detection: z.boolean().nullable().optional(),
	async: z.boolean().optional(),
	webhook_url: z.string().optional(),
});
const responseGenerateImageZImageResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestGenerateImageZImageRequest = z.strictObject({
	prompt: z.string(),
	resolution: z.string().nullable().optional(),
	num_inference_steps: z.int().nullable().optional(),
	seed: z.int().optional(),
	num_images: z.int().optional(),
	async: z.boolean().optional(),
	webhook_url: z.string().optional(),
});
const responseToolRemixResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestAssetType = z.enum([
	'ASSET',
	'CANVAS_ASSET',
	'LAYERED_ASSET',
	'RESPONSE',
	'UPLOAD',
]);
const requestAssetIdentifier = z.strictObject({
	asset_type: requestAssetType,
	asset_id: z.string(),
	collection_id: z.string().optional(),
});
const responseRemixedImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	prompt: z.string(),
	resolution: z.string(),
	is_image_safe: z.boolean(),
	seed: z.int(),
});
const responseRemixImageIdeogram46Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseRemixedImageObject).nullish(),
	seed: z.int(),
});
const responseRemixImageIdeogram45Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseRemixedImageObject).nullish(),
	seed: z.int(),
});
const responseRemixImageIdeogramV4Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseRemixedImageObject).nullish(),
	seed: z.int(),
});
const responseRemixImageIdeogramV3Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseRemixedImageObject).nullish(),
	seed: z.int(),
});
const responseRemixImageIdeogramV3CharacterResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseRemixedImageObject).nullish(),
	seed: z.int(),
});
const responseRemixImageIdeogramV3CustomModelResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseRemixedImageObject).nullish(),
	seed: z.int(),
});
const responseRemixImageIdeogramV2AResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseRemixedImageObject).nullish(),
	seed: z.int(),
});
const responseRemixImageIdeogramV2Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseRemixedImageObject).nullish(),
	seed: z.int(),
});
const responseInpaintedImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	prompt: z.string(),
	resolution: z.string(),
	is_image_safe: z.boolean(),
	seed: z.int(),
});
const responseInpaintImageIdeogramV3Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseInpaintedImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseInpaintImageIdeogramV3CharacterResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseInpaintedImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseInpaintImageIdeogramV3CustomModelResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseInpaintedImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseReframeImageIdeogramV3Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseGeneratedImageObject).nullish(),
	seed: z.int(),
});
const requestNanoBanana2ReframeAspectRatio = z.enum([
	'1:1',
	'3:2',
	'2:3',
	'4:3',
	'3:4',
	'5:4',
	'4:5',
	'16:9',
	'9:16',
	'21:9',
	'4:1',
	'1:4',
	'8:1',
	'1:8',
]);
const responseReframeImageNanoBanana2Response = z.looseObject({
	generation_id: z.string(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseUpscaleImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	resolution: z.string(),
	is_image_safe: z.boolean(),
	seed: z.int(),
});
const responseUpscaleToolResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseUpscaleImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseUpscaleImageNanoBananaProResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseUpscaleImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseUpscaleImageTopazBloom2Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseUpscaleImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseUpscaleImageTopazRedefineResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseUpscaleImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseUpscaleImageTopazStandardV2Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseUpscaleImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseUpscaleImageTopazTextRefineResponse = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseUpscaleImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseUpscaleImageTopazWonder35Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseUpscaleImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseUpscaleImageTopazWonder4Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseUpscaleImageObject).nullish(),
	seed: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseBackgroundRemovedImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	is_image_safe: z.boolean(),
});
const responseRemoveBackgroundV2Response = z.looseObject({
	generation_id: z.string().min(1).nullish(),
	data: z.array(responseBackgroundRemovedImageObject).nullish(),
	status_code: z.int().nullish(),
});
const responseV4StyleDescription = z.looseObject({
	aesthetics: z.string().nullish(),
	art_style: z.string().nullish(),
	lighting: z.string().nullish(),
	medium: z.string().nullish(),
	photo: z.string().nullish(),
	color_palette: z.array(z.string()).nullish(),
});
const responseV4PromptElement = z.union([
	z.looseObject({
		type: z.enum(['obj']),
		bbox: z.array(z.json()).nullish(),
		desc: z.string(),
		color_palette: z.array(z.json()).nullish(),
	}),
	z.looseObject({
		type: z.enum(['text']),
		bbox: z.array(z.json()).nullish(),
		text: z.string(),
		desc: z.string(),
		color_palette: z.array(z.json()).nullish(),
	}),
]);
const responseV4CompositionalDeconstruction = z.looseObject({
	background: z.string(),
	elements: z.array(responseV4PromptElement),
});
const responseV4JsonPrompt = z.looseObject({
	high_level_description: z.string(),
	style_description: responseV4StyleDescription.nullish(),
	compositional_deconstruction: responseV4CompositionalDeconstruction,
});
const responseDescribeImageIdeogramV4Response = z.looseObject({
	description_id: z.string(),
	created: z.string(),
	json_prompt: responseV4JsonPrompt,
});
const responseDescribeImageIdeogramV3Response = z.looseObject({
	description_id: z.string(),
	created: z.string(),
	descriptions: z.array(z.looseObject({ text: z.string() })),
});
const responseDetectedTextBlockFormattingItems = z.enum([
	'bold',
	'italic',
	'underline',
	'strikethrough',
	'all_caps',
	'small_caps',
	'superscript',
	'subscript',
]);
const responseDetectedTextBlock = z.looseObject({
	x: z.int(),
	y: z.int(),
	width: z.int(),
	height: z.int(),
	text: z.string(),
	alignment: z.enum(['left', 'center', 'right']),
	angle: z.string().nullish(),
	font_name: z.string().nullable().nullish(),
	font_alternatives: z.array(z.string()).nullable().nullish(),
	font_size: z.int().nullable().nullish(),
	line_height: z.string().nullable().nullish(),
	color: z.string().nullable().nullish(),
	formatting: z.array(responseDetectedTextBlockFormattingItems),
	role: z
		.union([z.enum(['heading', 'subheading', 'body', 'caption']), z.null()])
		.nullish(),
});
const responseLayerizedImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	base_image_url: z.string().nullable().nullish(),
	resolution: z.string(),
	is_image_safe: z.boolean(),
	seed: z.int(),
	text_blocks: z.array(responseDetectedTextBlock),
});
const responseLayerizeDesignIdeogramV3Response = z.looseObject({
	generation_id: z.string(),
	data: z.array(responseLayerizedImageObject).nullish(),
	seed: z.int(),
});
const requestGenerateVideoAutoAspectRatio = z.enum([
	'auto',
	'21x9',
	'16x9',
	'4x3',
	'1x1',
	'3x4',
	'9x16',
]);
const responseGenerateVideoAutoResponse = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const responseGenerateVideoGeminiOmniFlash12Response = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const requestHappyWanAspectRatio = z.enum([
	'adaptive',
	'21x9',
	'16x9',
	'4x3',
	'1x1',
	'3x4',
	'9x16',
]);
const responseGenerateVideoHappyWanResponse = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const responseGenerateVideoKlingV3Response = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const responseGenerateVideoKling4Response = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const responseGenerateVideoMinimaxH3Response = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const requestPVideo2ProAspectRatio = z.enum([
	'16x9',
	'9x16',
	'4x3',
	'3x4',
	'3x2',
	'2x3',
	'1x1',
]);
const responseGenerateVideoPVideo2ProResponse = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const requestSeedDance2AspectRatio = z.enum([
	'auto',
	'21x9',
	'16x9',
	'4x3',
	'1x1',
	'3x4',
	'9x16',
]);
const responseGenerateVideoSeedDance25Response = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const responseGenerateVideoSeedDance25FlashResponse = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const responseGenerateVideoSeedDance2Response = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const responseGenerateThreeDResponse = z.looseObject({
	generation_id: z.string(),
	created: z.string(),
});
const responseGenerateSvgResponse = z.looseObject({
	generation_kind: z.enum(['sampling', 'workflow']),
	generation_id: z.string(),
});
const requestGenerateSvgGptImage26FlareRequestQuality = z.enum([
	'auto',
	'low',
	'medium',
	'high',
	'xhigh',
	'max',
]);
const requestGenerateSvgGptImage26FlareRequest = z.strictObject({
	prompt: z.string(),
	aspect_ratio: z.string().optional(),
	quality: requestGenerateSvgGptImage26FlareRequestQuality.optional(),
	thinking_level: z.enum(['low', 'medium', 'high']).optional(),
	num_images: z.int().optional(),
	seed: z.int().optional(),
	private: z.boolean().optional(),
	target_collection_id: z.string().optional(),
	webhook_url: z.string().optional(),
});
const requestGenerateSvgGptImage26SunburstRequestQuality = z.enum([
	'auto',
	'low',
	'medium',
	'high',
	'xhigh',
	'max',
]);
const requestGenerateSvgGptImage26SunburstRequest = z.strictObject({
	prompt: z.string(),
	aspect_ratio: z.string().optional(),
	quality: requestGenerateSvgGptImage26SunburstRequestQuality.optional(),
	thinking_level: z.enum(['low', 'medium', 'high']).optional(),
	num_images: z.int().optional(),
	seed: z.int().optional(),
	private: z.boolean().optional(),
	target_collection_id: z.string().optional(),
	webhook_url: z.string().optional(),
});
const requestV2ToolAdResizerPostRequestBodyContentMultipartFormDataSchemaResolution =
	z.enum([
		'300x250',
		'336x280',
		'300x600',
		'1080x1080',
		'1080x1350',
		'1080x1920',
		'1920x1080',
		'728x90',
		'160x600',
		'970x250',
		'320x50',
		'300x50',
		'320x100',
		'1800x900',
		'2400x2400',
		'1200x3500',
		'2880x2880',
		'2560x3200',
		'3200x2560',
		'2448x3264',
		'3264x2448',
		'2336x3504',
		'3504x2336',
		'2240x3584',
		'3584x2240',
		'2160x3840',
		'3840x2160',
		'1920x3840',
		'3840x1920',
		'1280x3840',
		'3840x1280',
	]);
const requestV2ToolAdResizerPostRequestBodyContentMultipartFormDataSchemaPlatform =
	z.enum([
		'google',
		'meta',
		'meta_reels',
		'meta_stories',
		'snapchat',
		'tiktok',
	]);
const responseLayerizedTextBlock = z.looseObject({
	x: z.int(),
	y: z.int(),
	width: z.int(),
	height: z.int(),
	text: z.string(),
	alignment: z.enum(['left', 'center', 'right']),
	angle: z.string().nullish(),
	font_name: z.string().nullable().nullish(),
	font_alternatives: z.array(z.json()).nullable().nullish(),
	font_size: z.int().nullable().nullish(),
	line_height: z.string().nullable().nullish(),
	color: z.string().nullable().nullish(),
	formatting: z.array(z.json()),
	role: z.json().nullish(),
	layer_id: z.string(),
	spans: z.array(z.json()).nullable().nullish(),
});
const responseLayerizedImageLayer = z.looseObject({
	url: z.string(),
	x: z.int(),
	y: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseLayerizeDocument = z.looseObject({
	schema_version: z.enum(['1']),
	canvas: z.looseObject({ width: z.int(), height: z.int() }),
	layers: z.array(z.json()),
});
const responseLayerizeAssetIdentifier = z.looseObject({
	asset_type: z.enum(['RESPONSE', 'UPLOAD']),
	asset_id: z.string(),
});
const responseImageJudgmentIssueCategory = z.enum([
	'bodies_hands',
	'product_built',
	'product_look',
	'logo_text',
	'scene_geometry',
	'lighting_realism',
	'image_quality',
	'edit_leftovers',
	'other',
]);
const responseImageJudgmentBox = z.looseObject({
	x0: z.json(),
	y0: z.json(),
	x1: z.json(),
	y1: z.json(),
});
const responseImageJudgmentIssue = z.looseObject({
	category: responseImageJudgmentIssueCategory,
	severity: z.enum(['obvious', 'subtle', 'acceptable']),
	reason: z.string(),
	confidence: z.number(),
	box: responseImageJudgmentBox.nullish(),
});
const responseGenerationResponsedatainner = z.union([
	z.looseObject({
		object_type: z.enum(['image.without-prompt-or-seed']),
		url: z.string().nullable().nullish(),
		resolution: z.string(),
		is_image_safe: z.boolean(),
	}),
	z.looseObject({
		object_type: z.enum(['svg.generation']),
		asset_id: z.string(),
		url: z.string(),
		mime_type: z.enum(['image/svg+xml']),
		width: z.int(),
		height: z.int(),
	}),
	z.looseObject({
		object_type: z.enum(['image.generation']),
		url: z.string().nullable().nullish(),
		prompt: z.string(),
		resolution: z.string(),
		is_image_safe: z.boolean(),
		seed: z.int(),
	}),
	z.looseObject({
		object_type: z.enum(['video.generation']),
		asset_id: z.string().nullish(),
		url: z.string().nullable().nullish(),
		prompt: z.string(),
		resolution: z.string(),
		aspect_ratio: z.string(),
		duration: z.int(),
	}),
	z.looseObject({
		object_type: z.enum(['layerized_image']),
		url: z.string().nullable().nullish(),
		base_image_url: z.string().nullable().nullish(),
		resolution: z.string(),
		is_image_safe: z.boolean(),
		seed: z.int(),
		text_blocks: z.array(responseDetectedTextBlock),
	}),
	z.looseObject({
		object_type: z.enum(['layerized_design.generation']),
		is_image_safe: z.boolean(),
		seed: z.int(),
		url: z.string().nullable().nullish(),
		base_image_url: z.string().nullable().nullish(),
		resolution: z.string().nullish(),
		text_blocks: z.array(responseLayerizedTextBlock).nullish(),
		image_layers: z.array(responseLayerizedImageLayer).nullish(),
		layered_asset_id: z.string().nullish(),
		layerize_id: z.string().nullish(),
		svg_url: z.string().nullish(),
		document: responseLayerizeDocument.nullish(),
		asset_identifier: responseLayerizeAssetIdentifier.nullish(),
	}),
	z.looseObject({
		object_type: z.enum(['image_judgment.result']),
		issues: z.array(responseImageJudgmentIssue),
		judge_version: z.int(),
		note: z.string().nullish(),
	}),
	z.looseObject({
		object_type: z.enum(['3d.generation']),
		asset_id: z.string(),
		url: z.string(),
		format: z.enum(['glb']),
		prompt: z.string().nullable().nullish(),
	}),
	z.looseObject({
		object_type: z.enum(['text.generation']),
		asset_id: z.string(),
		text: z.string(),
		prompt: z.string(),
	}),
]);
const responseGenerationResponse = z.looseObject({
	generation_id: z.string(),
	status: z.enum(['pending', 'completed', 'failed']),
	created: z.string(),
	response_type: z.enum(['url', 'text']).nullish(),
	usage_cost_usd_micros: z.int().nullish(),
	failure_reason: z.string().nullish(),
	data: z.array(responseGenerationResponsedatainner).nullish(),
});
const responseAccountUsageApiKey = z.looseObject({
	id: z.string(),
	redacted_key: z.string().nullable().nullish(),
	label: z.string().nullable().nullish(),
});
const responseAccountInvoiceLineItem = z.looseObject({
	description: z.string(),
	quantity: z.string(),
	unit_price: z.string(),
	cost_total: z.string(),
	currency_code: z.string(),
	api_key: responseAccountUsageApiKey.nullish(),
});
const responseAccountInvoice = z.looseObject({
	start_time: z.string(),
	end_time: z.string(),
	issued_time: z.string().nullable().nullish(),
	paid_time: z.string().nullable().nullish(),
	status: z.enum(['draft', 'pending_payment', 'paid', 'voided']),
	total: z.string(),
	currency_code: z.string(),
	line_items: z.array(responseAccountInvoiceLineItem),
});
const responseListAccountInvoicesResponse = z.looseObject({
	invoices: z.array(responseAccountInvoice),
});
const responseAccountUsageBilledUnits = z.looseObject({
	unit: z.string(),
	quantity: z.string(),
	unit_price: z.string(),
});
const responseAccountUsageLineItem = z.looseObject({
	product: z.string(),
	endpoint: z.string(),
	description: z.string(),
	dimensions: z.record(z.string(), z.string()).nullish(),
	cost_total: z.string(),
	currency_code: z.string(),
	source: z.enum(['api', 'app']),
	api_key: responseAccountUsageApiKey.nullish(),
	user_email: z.string().nullable().nullish(),
	billed_units: responseAccountUsageBilledUnits.nullish(),
});
const responseAccountUsageBucket = z.looseObject({
	start_time: z.string(),
	end_time: z.string(),
	line_items: z.array(responseAccountUsageLineItem),
});
const responseGetAccountUsageResponse = z.looseObject({
	buckets: z.array(responseAccountUsageBucket),
});
const requestLegacyV4StyleDescription = z.strictObject({
	aesthetics: z.string().optional(),
	art_style: z.string().optional(),
	lighting: z.string().optional(),
	medium: z.string().optional(),
	photo: z.string().optional(),
	color_palette: z.array(z.string()).optional(),
});
const requestLegacyV4PromptElement = z.union([
	z.strictObject({
		type: z.enum(['obj']),
		bbox: z.array(z.int()).optional(),
		desc: z.string(),
		color_palette: z.array(z.string()).optional(),
	}),
	z.strictObject({
		type: z.enum(['text']),
		bbox: z.array(z.int()).optional(),
		text: z.string(),
		desc: z.string(),
		color_palette: z.array(z.string()).optional(),
	}),
]);
const requestLegacyV4CompositionalDeconstruction = z.strictObject({
	background: z.string(),
	elements: z.array(requestLegacyV4PromptElement),
});
const requestLegacyV4JsonPrompt = z.strictObject({
	high_level_description: z.string(),
	style_description: requestLegacyV4StyleDescription.optional(),
	compositional_deconstruction: requestLegacyV4CompositionalDeconstruction,
});
const requestLegacyResolutionV4 = z.enum([
	'2048x2048',
	'1440x2880',
	'2880x1440',
	'1664x2496',
	'2496x1664',
	'1792x2240',
	'2240x1792',
	'1440x2560',
	'2560x1440',
	'1600x2560',
	'2560x1600',
	'1728x2304',
	'2304x1728',
	'1296x3168',
	'3168x1296',
	'1152x2944',
	'2944x1152',
	'1248x3328',
	'3328x1248',
	'1280x3072',
	'3072x1280',
	'1024x3072',
	'3072x1024',
	'1024x1024',
	'896x1120',
	'1120x896',
	'864x1152',
	'1152x864',
	'832x1248',
	'1248x832',
	'800x1280',
	'1280x800',
	'720x1280',
	'1280x720',
	'720x1440',
	'1440x720',
	'512x1536',
	'1536x512',
]);
const responseLegacyImageGenerationObjectV4 = z.looseObject({
	url: z.string().nullable().nullish(),
	prompt: z.string(),
	resolution: z.string(),
	is_image_safe: z.boolean(),
	seed: z.int(),
});
const responseLegacyImageGenerationResponseV4 = z.looseObject({
	response_type: z.enum(['url']).nullish(),
	created: z.string(),
	data: z.array(responseLegacyImageGenerationObjectV4),
});
const requestLegacyAspectRatioV4 = z.enum([
	'AUTO',
	'1x4',
	'1x3',
	'1x2',
	'9x16',
	'10x16',
	'2x3',
	'3x4',
	'4x5',
	'1x1',
	'5x4',
	'4x3',
	'3x2',
	'16x10',
	'16x9',
	'2x1',
	'3x1',
	'4x1',
]);
const requestLegacyQuality = z.enum([
	'VERY_LOW',
	'LOW',
	'MEDIUM',
	'HIGH',
	'VERY_HIGH',
]);
const requestLegacyAspectRatioV3 = z.enum([
	'1x3',
	'3x1',
	'1x2',
	'2x1',
	'9x16',
	'16x9',
	'10x16',
	'16x10',
	'2x3',
	'3x2',
	'3x4',
	'4x3',
	'4x5',
	'5x4',
	'1x1',
]);
const requestLegacyResolutionV3 = z.enum([
	'512x1536',
	'576x1408',
	'576x1472',
	'576x1536',
	'640x1344',
	'640x1408',
	'640x1472',
	'640x1536',
	'704x1152',
	'704x1216',
	'704x1280',
	'704x1344',
	'704x1408',
	'704x1472',
	'736x1312',
	'768x1088',
	'768x1216',
	'768x1280',
	'768x1344',
	'800x1280',
	'832x960',
	'832x1024',
	'832x1088',
	'832x1152',
	'832x1216',
	'832x1248',
	'864x1152',
	'896x960',
	'896x1024',
	'896x1088',
	'896x1120',
	'896x1152',
	'960x832',
	'960x896',
	'960x1024',
	'960x1088',
	'1024x832',
	'1024x896',
	'1024x960',
	'1024x1024',
	'1088x768',
	'1088x832',
	'1088x896',
	'1088x960',
	'1120x896',
	'1152x704',
	'1152x832',
	'1152x864',
	'1152x896',
	'1216x704',
	'1216x768',
	'1216x832',
	'1248x832',
	'1280x704',
	'1280x768',
	'1280x800',
	'1312x736',
	'1344x640',
	'1344x704',
	'1344x768',
	'1408x576',
	'1408x640',
	'1408x704',
	'1472x576',
	'1472x640',
	'1472x704',
	'1536x512',
	'1536x576',
	'1536x640',
]);
const requestLegacyColorPalettePresetName = z.enum([
	'EMBER',
	'FRESH',
	'JUNGLE',
	'MAGIC',
	'MELON',
	'MOSAIC',
	'PASTEL',
	'ULTRAMARINE',
]);
const requestLegacyColorPaletteWithPresetName = z.strictObject({
	name: requestLegacyColorPalettePresetName,
});
const requestLegacyColorPaletteMember = z.strictObject({
	color_hex: z.string(),
	color_weight: z.number().optional(),
});
const requestLegacyColorPaletteWithMembers = z.strictObject({
	members: z.array(requestLegacyColorPaletteMember),
});
const requestLegacyColorPaletteWithPresetNameOrMembers = z.union([
	requestLegacyColorPaletteWithPresetName,
	requestLegacyColorPaletteWithMembers,
]);
const requestLegacyStyleTypeV3 = z.enum([
	'AUTO',
	'GENERAL',
	'REALISTIC',
	'DESIGN',
	'FICTION',
]);
const requestLegacyStylePresetV3 = z.enum([
	'80S_ILLUSTRATION',
	'90S_NOSTALGIA',
	'ABSTRACT_ORGANIC',
	'ANALOG_NOSTALGIA',
	'ART_BRUT',
	'ART_DECO',
	'ART_POSTER',
	'AURA',
	'AVANT_GARDE',
	'BAUHAUS',
	'BLUEPRINT',
	'BLURRY_MOTION',
	'BRIGHT_ART',
	'C4D_CARTOON',
	'CHILDRENS_BOOK',
	'COLLAGE',
	'COLORING_BOOK_I',
	'COLORING_BOOK_II',
	'CUBISM',
	'DARK_AURA',
	'DOODLE',
	'DOUBLE_EXPOSURE',
	'DRAMATIC_CINEMA',
	'EDITORIAL',
	'EMOTIONAL_MINIMAL',
	'ETHEREAL_PARTY',
	'EXPIRED_FILM',
	'FLAT_ART',
	'FLAT_VECTOR',
	'FOREST_REVERIE',
	'GEO_MINIMALIST',
	'GLASS_PRISM',
	'GOLDEN_HOUR',
	'GRAFFITI_I',
	'GRAFFITI_II',
	'HALFTONE_PRINT',
	'HIGH_CONTRAST',
	'HIPPIE_ERA',
	'ICONIC',
	'JAPANDI_FUSION',
	'JAZZY',
	'LONG_EXPOSURE',
	'MAGAZINE_EDITORIAL',
	'MINIMAL_ILLUSTRATION',
	'MIXED_MEDIA',
	'MONOCHROME',
	'NIGHTLIFE',
	'OIL_PAINTING',
	'OLD_CARTOONS',
	'PAINT_GESTURE',
	'POP_ART',
	'RETRO_ETCHING',
	'RIVIERA_POP',
	'SPOTLIGHT_80S',
	'STYLIZED_RED',
	'SURREAL_COLLAGE',
	'TRAVEL_POSTER',
	'VINTAGE_GEO',
	'VINTAGE_POSTER',
	'WATERCOLOR',
	'WEIRD',
	'WOODBLOCK_PRINT',
]);
const responseLegacyResolutionV3 = z.enum([
	'512x1536',
	'576x1408',
	'576x1472',
	'576x1536',
	'640x1344',
	'640x1408',
	'640x1472',
	'640x1536',
	'704x1152',
	'704x1216',
	'704x1280',
	'704x1344',
	'704x1408',
	'704x1472',
	'736x1312',
	'768x1088',
	'768x1216',
	'768x1280',
	'768x1344',
	'800x1280',
	'832x960',
	'832x1024',
	'832x1088',
	'832x1152',
	'832x1216',
	'832x1248',
	'864x1152',
	'896x960',
	'896x1024',
	'896x1088',
	'896x1120',
	'896x1152',
	'960x832',
	'960x896',
	'960x1024',
	'960x1088',
	'1024x832',
	'1024x896',
	'1024x960',
	'1024x1024',
	'1088x768',
	'1088x832',
	'1088x896',
	'1088x960',
	'1120x896',
	'1152x704',
	'1152x832',
	'1152x864',
	'1152x896',
	'1216x704',
	'1216x768',
	'1216x832',
	'1248x832',
	'1280x704',
	'1280x768',
	'1280x800',
	'1312x736',
	'1344x640',
	'1344x704',
	'1344x768',
	'1408x576',
	'1408x640',
	'1408x704',
	'1472x576',
	'1472x640',
	'1472x704',
	'1536x512',
	'1536x576',
	'1536x640',
]);
const responseLegacyStyleTypeV3 = z.enum([
	'AUTO',
	'GENERAL',
	'REALISTIC',
	'DESIGN',
	'FICTION',
]);
const responseLegacyImageGenerationObjectV3 = z.looseObject({
	url: z.string().nullable().nullish(),
	prompt: z.string(),
	resolution: responseLegacyResolutionV3,
	upscaled_resolution: z.string().nullish(),
	is_image_safe: z.boolean(),
	seed: z.int(),
	style_type: responseLegacyStyleTypeV3.nullish(),
});
const responseLegacyImageGenerationResponseV3 = z.looseObject({
	created: z.string(),
	data: z.array(responseLegacyImageGenerationObjectV3),
});
const responseLegacyDetectedTextBlock = z.looseObject({
	x: z.int(),
	y: z.int(),
	width: z.int(),
	height: z.int(),
	text: z.string(),
	alignment: z.enum(['left', 'center', 'right']),
	angle: z.string().nullish(),
	font_name: z.string().nullable().nullish(),
	font_alternatives: z.array(z.json()).nullable().nullish(),
	font_size: z.int().nullable().nullish(),
	line_height: z.string().nullable().nullish(),
	color: z.string().nullable().nullish(),
	formatting: z.array(z.json()),
	role: z.json().nullish(),
});
const responseLegacyLayerizedTextBlock = z.looseObject({
	x: z.int(),
	y: z.int(),
	width: z.int(),
	height: z.int(),
	text: z.string(),
	alignment: z.enum(['left', 'center', 'right']),
	angle: z.string().nullish(),
	font_name: z.string().nullable().nullish(),
	font_alternatives: z.array(z.json()).nullable().nullish(),
	font_size: z.int().nullable().nullish(),
	line_height: z.string().nullable().nullish(),
	color: z.string().nullable().nullish(),
	formatting: z.array(z.json()),
	role: z.json().nullish(),
	layer_id: z.string(),
	spans: z.array(z.json()).nullable().nullish(),
});
const responseLegacyLayerizedImageLayer = z.looseObject({
	url: z.string(),
	x: z.int(),
	y: z.int(),
	width: z.int(),
	height: z.int(),
});
const responseLegacyLayerizeDocument = z.looseObject({
	schema_version: z.enum(['1']),
	canvas: z.looseObject({ width: z.int(), height: z.int() }),
	layers: z.array(z.json()),
});
const responseLegacyLayerizeAssetIdentifier = z.looseObject({
	asset_type: z.enum(['RESPONSE', 'UPLOAD']),
	asset_id: z.string(),
});
const responseLegacyImageJudgmentIssueCategory = z.enum([
	'bodies_hands',
	'product_built',
	'product_look',
	'logo_text',
	'scene_geometry',
	'lighting_realism',
	'image_quality',
	'edit_leftovers',
	'other',
]);
const responseLegacyImageJudgmentBox = z.looseObject({
	x0: z.json(),
	y0: z.json(),
	x1: z.json(),
	y1: z.json(),
});
const responseLegacyImageJudgmentIssue = z.looseObject({
	category: responseLegacyImageJudgmentIssueCategory,
	severity: z.enum(['obvious', 'subtle', 'acceptable']),
	reason: z.string(),
	confidence: z.number(),
	box: responseLegacyImageJudgmentBox.nullish(),
});
const responseLegacyGenerationResponsedatainner = z.union([
	z.looseObject({
		object_type: z.enum(['image.without-prompt-or-seed']),
		url: z.string().nullable().nullish(),
		resolution: z.string(),
		is_image_safe: z.boolean(),
	}),
	z.looseObject({
		object_type: z.enum(['svg.generation']),
		asset_id: z.string(),
		url: z.string(),
		mime_type: z.enum(['image/svg+xml']),
		width: z.int(),
		height: z.int(),
	}),
	z.looseObject({
		object_type: z.enum(['image.generation']),
		url: z.string().nullable().nullish(),
		prompt: z.string(),
		resolution: z.string(),
		is_image_safe: z.boolean(),
		seed: z.int(),
	}),
	z.looseObject({
		object_type: z.enum(['video.generation']),
		asset_id: z.string().nullish(),
		url: z.string().nullable().nullish(),
		prompt: z.string(),
		resolution: z.string(),
		aspect_ratio: z.string(),
		duration: z.int(),
	}),
	z.looseObject({
		object_type: z.enum(['layerized_image']),
		url: z.string().nullable().nullish(),
		base_image_url: z.string().nullable().nullish(),
		resolution: z.string(),
		is_image_safe: z.boolean(),
		seed: z.int(),
		text_blocks: z.array(responseLegacyDetectedTextBlock),
	}),
	z.looseObject({
		object_type: z.enum(['layerized_design.generation']),
		is_image_safe: z.boolean(),
		seed: z.int(),
		url: z.string().nullable().nullish(),
		base_image_url: z.string().nullable().nullish(),
		resolution: z.string().nullish(),
		text_blocks: z.array(responseLegacyLayerizedTextBlock).nullish(),
		image_layers: z.array(responseLegacyLayerizedImageLayer).nullish(),
		layered_asset_id: z.string().nullish(),
		layerize_id: z.string().nullish(),
		svg_url: z.string().nullish(),
		document: responseLegacyLayerizeDocument.nullish(),
		asset_identifier: responseLegacyLayerizeAssetIdentifier.nullish(),
	}),
	z.looseObject({
		object_type: z.enum(['image_judgment.result']),
		issues: z.array(responseLegacyImageJudgmentIssue),
		judge_version: z.int(),
		note: z.string().nullish(),
	}),
	z.looseObject({
		object_type: z.enum(['3d.generation']),
		asset_id: z.string(),
		url: z.string(),
		format: z.enum(['glb']),
		prompt: z.string().nullable().nullish(),
	}),
	z.looseObject({
		object_type: z.enum(['text.generation']),
		asset_id: z.string(),
		text: z.string(),
		prompt: z.string(),
	}),
]);
const responseLegacyGenerationResponse = z.looseObject({
	generation_id: z.string(),
	status: z.enum(['pending', 'completed', 'failed']),
	created: z.string(),
	response_type: z.enum(['url', 'text']).nullish(),
	usage_cost_usd_micros: z.int().nullish(),
	failure_reason: z.string().nullish(),
	data: z.array(responseLegacyGenerationResponsedatainner).nullish(),
});
const responseLegacyV1EditImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	prompt: z.string(),
	resolution: z.string(),
	upscaled_resolution: z.string().nullish(),
	is_image_safe: z.boolean(),
	seed: z.int(),
	style_type: responseLegacyStyleTypeV3.nullish(),
});
const responseLegacyV1EditImagesResponse = z.looseObject({
	created: z.string(),
	data: z.array(responseLegacyV1EditImageObject),
});
const responseLegacyV4StyleDescription = z.looseObject({
	aesthetics: z.string().nullish(),
	art_style: z.string().nullish(),
	lighting: z.string().nullish(),
	medium: z.string().nullish(),
	photo: z.string().nullish(),
	color_palette: z.array(z.string()).nullish(),
});
const responseLegacyV4PromptElement = z.union([
	z.looseObject({
		type: z.enum(['obj']),
		bbox: z.array(z.json()).nullish(),
		desc: z.string(),
		color_palette: z.array(z.json()).nullish(),
	}),
	z.looseObject({
		type: z.enum(['text']),
		bbox: z.array(z.json()).nullish(),
		text: z.string(),
		desc: z.string(),
		color_palette: z.array(z.json()).nullish(),
	}),
]);
const responseLegacyV4CompositionalDeconstruction = z.looseObject({
	background: z.string(),
	elements: z.array(responseLegacyV4PromptElement),
});
const responseLegacyV4JsonPrompt = z.looseObject({
	high_level_description: z.string(),
	style_description: responseLegacyV4StyleDescription.nullish(),
	compositional_deconstruction: responseLegacyV4CompositionalDeconstruction,
});
const responseLegacyDescribeResponseV4 = z.looseObject({
	json_prompt: responseLegacyV4JsonPrompt,
});
const requestLegacyMagicPromptV4Request = z.strictObject({
	text_prompt: z.string(),
	aspect_ratio: requestLegacyAspectRatioV4.optional(),
});
const responseLegacyAspectRatioV4 = z.enum([
	'AUTO',
	'1x4',
	'1x3',
	'1x2',
	'9x16',
	'10x16',
	'2x3',
	'3x4',
	'4x5',
	'1x1',
	'5x4',
	'4x3',
	'3x2',
	'16x10',
	'16x9',
	'2x1',
	'3x1',
	'4x1',
]);
const responseLegacyMagicPromptV4Response = z.looseObject({
	json_prompt: responseLegacyV4JsonPrompt,
	aspect_ratio: responseLegacyAspectRatioV4,
});
const responseLegacyRemoveBackgroundImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	is_image_safe: z.boolean(),
});
const responseLegacyRemoveBackgroundResponse = z.looseObject({
	created: z.string(),
	data: z.array(responseLegacyRemoveBackgroundImageObject),
});
const responseLegacyRemoveObjectImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	is_image_safe: z.boolean(),
});
const responseLegacyRemoveObjectResponse = z.looseObject({
	created: z.string(),
	data: z.array(responseLegacyRemoveObjectImageObject),
});
const responseLegacyImageLayerV3 = z.looseObject({
	x: z.int(),
	y: z.int(),
	width: z.int(),
	height: z.int(),
	ref_id: z.string().nullish(),
});
const responseLegacyLayerizeLogosResponse = z.looseObject({
	base_image_url: z.string(),
	layers: z.array(responseLegacyImageLayerV3),
});
const requestLegacyV1AsyncAdResizerPostRequestBodyContentMultipartFormDataSchemaResolution =
	z.enum([
		'300x250',
		'336x280',
		'300x600',
		'1080x1080',
		'1080x1350',
		'1080x1920',
		'1920x1080',
		'728x90',
		'160x600',
		'970x250',
		'320x50',
		'300x50',
		'320x100',
		'1800x900',
		'2400x2400',
		'1200x3500',
		'2880x2880',
		'2560x3200',
		'3200x2560',
		'2448x3264',
		'3264x2448',
		'2336x3504',
		'3504x2336',
		'2240x3584',
		'3584x2240',
		'2160x3840',
		'3840x2160',
		'1920x3840',
		'3840x1920',
		'1280x3840',
		'3840x1280',
	]);
const responseLegacyLayerizeTextResponse = z.looseObject({
	base_image_url: z.string(),
	original_image_url: z.string().nullable().nullish(),
	seed: z.int(),
});
const responseLegacyDataset = z.looseObject({
	dataset_id: z.string(),
	name: z.string(),
	user_id: z.string(),
	creation_time: z.string(),
});
const responseLegacyListDatasetsResponse = z.looseObject({
	datasets: z.array(responseLegacyDataset),
});
const responseLegacyDatasetFile = z.looseObject({
	file_name: z.string().nullable(),
	file_size_bytes: z.int().nullable().nullish(),
	caption: z.string().nullable().nullish(),
});
const responseLegacyGetDatasetResponse = z.looseObject({
	dataset: responseLegacyDataset,
	file_count: z.int(),
	files: z.array(responseLegacyDatasetFile),
	custom_model_ids: z.array(z.string()),
});
const responseLegacyDatasetUploadSucceededAsset = z.looseObject({
	file_name: z.string().nullable().nullish(),
});
const responseLegacyDatasetAssetFailureReason = z.enum([
	'FAILED_SAFETY_CHECK',
	'FILE_TOO_LARGE',
	'INTERNAL_ERROR',
	'INVALID_CAPTION',
	'INVALID_CAPTION_JSON',
	'INVALID_IMAGE',
	'INVALID_ZIP',
	'TOO_MANY_IMAGES',
]);
const responseLegacyDatasetUploadFailedAsset = z.looseObject({
	file_name: z.string().nullable().nullish(),
	failure_reason: responseLegacyDatasetAssetFailureReason,
});
const responseLegacyUploadDatasetAssetsResponse = z.looseObject({
	total_count: z.int(),
	success_count: z.int(),
	failure_count: z.int(),
	successful_assets: z
		.array(responseLegacyDatasetUploadSucceededAsset)
		.nullish(),
	failed_assets: z.array(responseLegacyDatasetUploadFailedAsset).nullish(),
});
const requestLegacyTrainModelV3Request = z.strictObject({
	dataset_id: z.string(),
	model_name: z.string(),
});
const responseLegacyTrainDatasetModelResponse = z.looseObject({
	model_id: z.string(),
	dataset_id: z.string(),
	training_status: z.string(),
	model_name: z.string(),
});
const requestLegacyModelStatus = z.enum([
	'CREATING',
	'DRAFT',
	'TRAINING',
	'COMPLETED',
	'ERRORED',
	'ARCHIVED',
]);
const responseLegacyModelStatus = z.enum([
	'CREATING',
	'DRAFT',
	'TRAINING',
	'COMPLETED',
	'ERRORED',
	'ARCHIVED',
]);
const responseLegacyCustomModel = z.looseObject({
	model_id: z.string(),
	custom_model_uri: z.string().nullable().nullish(),
	name: z.string(),
	status: responseLegacyModelStatus,
	dataset_id: z.string().nullable().nullish(),
	creation_time: z.string(),
	last_update_time: z.string().nullable().nullish(),
	is_available_for_generation: z.boolean(),
	is_owned: z.boolean(),
});
const responseLegacyListModelsResponse = z.looseObject({
	models: z.array(responseLegacyCustomModel),
});
const requestLegacyAspectRatio = z.enum([
	'ASPECT_10_16',
	'ASPECT_16_10',
	'ASPECT_9_16',
	'ASPECT_16_9',
	'ASPECT_3_2',
	'ASPECT_2_3',
	'ASPECT_4_3',
	'ASPECT_3_4',
	'ASPECT_1_1',
	'ASPECT_1_3',
	'ASPECT_3_1',
]);
const requestLegacyModelEnum = z.enum([
	'V_1',
	'V_1_TURBO',
	'V_2',
	'V_2_TURBO',
	'V_2A',
	'V_2A_TURBO',
	'AUTO',
]);
const requestLegacyStyleType = z.enum([
	'AUTO',
	'GENERAL',
	'FICTION',
	'REALISTIC',
	'DESIGN',
	'RENDER_3D',
	'ANIME',
]);
const requestLegacyResolution = z.enum([
	'RESOLUTION_512_1536',
	'RESOLUTION_576_1408',
	'RESOLUTION_576_1472',
	'RESOLUTION_576_1536',
	'RESOLUTION_640_1024',
	'RESOLUTION_640_1344',
	'RESOLUTION_640_1408',
	'RESOLUTION_640_1472',
	'RESOLUTION_640_1536',
	'RESOLUTION_704_1152',
	'RESOLUTION_704_1216',
	'RESOLUTION_704_1280',
	'RESOLUTION_704_1344',
	'RESOLUTION_704_1408',
	'RESOLUTION_704_1472',
	'RESOLUTION_720_1280',
	'RESOLUTION_736_1312',
	'RESOLUTION_768_1024',
	'RESOLUTION_768_1088',
	'RESOLUTION_768_1152',
	'RESOLUTION_768_1216',
	'RESOLUTION_768_1232',
	'RESOLUTION_768_1280',
	'RESOLUTION_768_1344',
	'RESOLUTION_832_960',
	'RESOLUTION_832_1024',
	'RESOLUTION_832_1088',
	'RESOLUTION_832_1152',
	'RESOLUTION_832_1216',
	'RESOLUTION_832_1248',
	'RESOLUTION_864_1152',
	'RESOLUTION_896_960',
	'RESOLUTION_896_1024',
	'RESOLUTION_896_1088',
	'RESOLUTION_896_1120',
	'RESOLUTION_896_1152',
	'RESOLUTION_960_832',
	'RESOLUTION_960_896',
	'RESOLUTION_960_1024',
	'RESOLUTION_960_1088',
	'RESOLUTION_1024_640',
	'RESOLUTION_1024_768',
	'RESOLUTION_1024_832',
	'RESOLUTION_1024_896',
	'RESOLUTION_1024_960',
	'RESOLUTION_1024_1024',
	'RESOLUTION_1088_768',
	'RESOLUTION_1088_832',
	'RESOLUTION_1088_896',
	'RESOLUTION_1088_960',
	'RESOLUTION_1120_896',
	'RESOLUTION_1152_704',
	'RESOLUTION_1152_768',
	'RESOLUTION_1152_832',
	'RESOLUTION_1152_864',
	'RESOLUTION_1152_896',
	'RESOLUTION_1216_704',
	'RESOLUTION_1216_768',
	'RESOLUTION_1216_832',
	'RESOLUTION_1232_768',
	'RESOLUTION_1248_832',
	'RESOLUTION_1280_704',
	'RESOLUTION_1280_720',
	'RESOLUTION_1280_768',
	'RESOLUTION_1280_800',
	'RESOLUTION_1312_736',
	'RESOLUTION_1344_640',
	'RESOLUTION_1344_704',
	'RESOLUTION_1344_768',
	'RESOLUTION_1408_576',
	'RESOLUTION_1408_640',
	'RESOLUTION_1408_704',
	'RESOLUTION_1472_576',
	'RESOLUTION_1472_640',
	'RESOLUTION_1472_704',
	'RESOLUTION_1536_512',
	'RESOLUTION_1536_576',
	'RESOLUTION_1536_640',
]);
const requestLegacyImageRequest = z.strictObject({
	prompt: z.string(),
	aspect_ratio: requestLegacyAspectRatio.optional(),
	model: requestLegacyModelEnum.optional(),
	magic_prompt_option: z.enum(['AUTO', 'ON', 'OFF']).optional(),
	seed: z.int().optional(),
	style_type: requestLegacyStyleType.optional(),
	negative_prompt: z.string().optional(),
	num_images: z.int().optional(),
	resolution: requestLegacyResolution.optional(),
	color_palette: requestLegacyColorPaletteWithPresetNameOrMembers.optional(),
});
const requestLegacyGenerateImageRequest = z.strictObject({
	image_request: requestLegacyImageRequest,
});
const responseLegacyStyleType = z.enum([
	'AUTO',
	'GENERAL',
	'FICTION',
	'REALISTIC',
	'DESIGN',
	'RENDER_3D',
	'ANIME',
]);
const responseLegacyImageObject = z.looseObject({
	url: z.string().nullable().nullish(),
	prompt: z.string(),
	resolution: z.string(),
	upscaled_resolution: z.string().nullish(),
	is_image_safe: z.boolean(),
	seed: z.int(),
	style_type: responseLegacyStyleType.nullish(),
});
const responseLegacyGenerateImageResponse = z.looseObject({
	request_id: z.string().nullish(),
	created: z.string(),
	data: z.array(responseLegacyImageObject).nullish(),
});
const requestLegacyInitialImageRequest = z.strictObject({
	prompt: z.string(),
	aspect_ratio: requestLegacyAspectRatio.optional(),
	model: requestLegacyModelEnum.optional(),
	magic_prompt_option: z.enum(['AUTO', 'ON', 'OFF']).optional(),
	seed: z.int().optional(),
	style_type: requestLegacyStyleType.optional(),
	negative_prompt: z.string().optional(),
	num_images: z.int().optional(),
	resolution: requestLegacyResolution.optional(),
	color_palette: requestLegacyColorPaletteWithPresetNameOrMembers.optional(),
	image_weight: z.int().optional(),
});
const responseLegacyDescribeResponse = z.looseObject({
	descriptions: z
		.array(z.looseObject({ text: z.string().nullish() }))
		.nullish(),
});
const requestLegacyUpscaleInitialImageRequest = z.strictObject({
	prompt: z.string().optional(),
	resemblance: z.int().optional(),
	detail: z.int().optional(),
	magic_prompt_option: z.enum(['AUTO', 'ON', 'OFF']).optional(),
	num_images: z.int().optional(),
	seed: z.int().optional(),
});
const operations = {
	'models.list': operation(
		'List models',
		'read',
		z.strictObject({
			scope: z.enum(['owned', 'shared']).optional(),
			status: z.array(requestLegacyModelStatus).optional(),
		}),
		responseLegacyListModelsResponse,
		(a) => ({
			path: `/models`,
			query: { scope: a['scope'], status: a['status'] },
		}),
	),
	'generations.get': operation(
		'Poll a generation',
		'read',
		z.strictObject({ generation_id: segment }),
		responseGenerationResponse,
		(a) => ({
			path: `/v2/generations/${encodeURIComponent(a['generation_id'])}`,
		}),
	),
	'account.invoices': operation(
		'List invoices',
		'read',
		z.strictObject({}),
		responseListAccountInvoicesResponse,
		(a) => ({ path: `/v2/account/invoices` }),
	),
	'account.usage': operation(
		'Get usage and spend',
		'read',
		z.strictObject({
			start_time: z.string(),
			end_time: z.string().optional(),
			bucket_width: z.enum(['1d', '1h']).optional(),
			sources: z.array(z.enum(['api', 'app'])).optional(),
		}),
		responseGetAccountUsageResponse,
		(a) => ({
			path: `/v2/account/usage`,
			query: {
				start_time: a['start_time'],
				end_time: a['end_time'],
				bucket_width: a['bucket_width'],
				sources: a['sources'],
			},
		}),
	),
	'legacy.generationsGenerationId': operation(
		'Poll a generation',
		'read',
		z.strictObject({ generation_id: segment }),
		responseLegacyGenerationResponse,
		(a) => ({
			path: `/v1/generations/${encodeURIComponent(a['generation_id'])}`,
		}),
	),
	'legacy.getDatasets': operation(
		'List datasets',
		'read',
		z.strictObject({ search: z.string().optional() }),
		responseLegacyListDatasetsResponse,
		(a) => ({ path: `/datasets`, query: { search: a['search'] } }),
	),
	'legacy.getDatasetsDatasetId': operation(
		'Get a dataset',
		'read',
		z.strictObject({ dataset_id: segment }),
		responseLegacyGetDatasetResponse,
		(a) => ({ path: `/datasets/${encodeURIComponent(a['dataset_id'])}` }),
	),
	'legacy.getModelsModelId': operation(
		'Get model details',
		'read',
		z.strictObject({ model_id: segment }),
		z.looseObject({ model: responseLegacyCustomModel }),
		(a) => ({ path: `/models/${encodeURIComponent(a['model_id'])}` }),
	),
	'image.preciseEditAuto': operation(
		'Precise edit, letting Ideogram pick the model',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				reference_images: z.array(upload).optional(),
				mask: upload.optional(),
				context_window: z.string().optional(),
				quality: z.enum(['very_low', 'low', 'medium', 'high']).optional(),
				seed: z.int().optional(),
				num_images: z.int().optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responsePreciseEditImageAutoResponse, quote]),
		(a) => ({
			path: `/v2/image/precise-edit/auto`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'reference_images', 'mask'],
		}),
	),
	'image.preciseEditIdeogram46': operation(
		'Precise edit with Ideogram 4.6',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				reference_images: z.array(upload).optional(),
				mask: upload.optional(),
				context_window: z.string().optional(),
				quality: z.enum(['very_low', 'low', 'medium', 'high']).optional(),
				seed: z.int().optional(),
				num_images: z.int().optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responsePreciseEditImageIdeogram46Response, quote]),
		(a) => ({
			path: `/v2/image/precise-edit/ideogram-4-6`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'reference_images', 'mask'],
		}),
	),
	'image.preciseEditIdeogram45': operation(
		'Precise edit with Ideogram 4.5',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				reference_images: z.array(upload).optional(),
				mask: upload.optional(),
				context_window: z.string().optional(),
				quality: z.enum(['very_low', 'low', 'medium', 'high']).optional(),
				seed: z.int().optional(),
				num_images: z.int().optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responsePreciseEditImageIdeogram45Response, quote]),
		(a) => ({
			path: `/v2/image/precise-edit/ideogram-4-5`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'reference_images', 'mask'],
		}),
	),
	'image.generateIdeogram46': operation(
		'Generate with Ideogram 4.6',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				images: z.array(upload).optional(),
				mask: upload.optional(),
				size: z.string().nullable().optional(),
				background: z.enum(['auto', 'transparent', 'opaque']).optional(),
				quality: z.enum(['very_low', 'low', 'medium', 'high']).optional(),
				seed: z.int().optional(),
				num_images: z.int().optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageIdeogram46Response, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-4-6`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images', 'mask'],
		}),
	),
	'image.generateIdeogram45': operation(
		'Generate with Ideogram 4.5',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				images: z.array(upload).optional(),
				mask: upload.optional(),
				size: z.string().nullable().optional(),
				background: z.enum(['auto', 'transparent', 'opaque']).optional(),
				quality: z.enum(['very_low', 'low', 'medium', 'high']).optional(),
				seed: z.int().optional(),
				num_images: z.int().optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageIdeogram45Response, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-4-5`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images', 'mask'],
		}),
	),
	'image.generateIdeogram4': operation(
		'Generate with Ideogram 4.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateImageIdeogramV4Request,
		}),
		z.union([responseGenerateImageIdeogramV4Response, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-4`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'image.generateIdeogram4CustomModel': operation(
		'Generate with a custom Ideogram 4.0 model',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateImageIdeogramV4CustomModelRequest,
		}),
		z.union([responseGenerateImageIdeogramV4CustomModelResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-4-custom-model`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'image.generateIdeogram4Transparent': operation(
		'Generate transparent images with Ideogram 4.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateImageIdeogramV4TransparentRequest,
		}),
		z.union([responseGenerateImageIdeogramV4TransparentResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-4-transparent`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'image.generateIdeogram3': operation(
		'Generate with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				negative_prompt: z.string().optional(),
				seed: z.int().optional(),
				resolution: requestResolutionV3.optional(),
				aspect_ratio: requestIdeogramV3AspectRatio.optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				color_palette: requestIdeogramColorPalette.optional(),
				style_codes: z.array(z.string()).optional(),
				style_type: requestIdeogramV3StyleType.optional(),
				style_preset: requestIdeogramV3StylePreset.optional(),
				style_reference_images: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageIdeogramV3Response, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-3`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['style_reference_images'],
		}),
	),
	'image.generateIdeogram3Character': operation(
		'Generate a consistent character with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				negative_prompt: z.string().optional(),
				character_reference_images: z.array(upload),
				character_reference_mask: upload.optional(),
				seed: z.int().optional(),
				resolution: requestResolutionV3.optional(),
				aspect_ratio: requestIdeogramV3AspectRatio.optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				style_type: z.enum(['auto', 'realistic', 'fiction']).optional(),
				style_reference_images: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageIdeogramV3CharacterResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-3-character`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: [
				'character_reference_images',
				'character_reference_mask',
				'style_reference_images',
			],
		}),
	),
	'image.generateIdeogram3CustomModel': operation(
		'Generate with a custom Ideogram 3.0 model',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				custom_model_uri: z.string(),
				transparent_background: z.boolean().optional(),
				negative_prompt: z.string().optional(),
				seed: z.int().optional(),
				resolution: requestResolutionV3.optional(),
				aspect_ratio: requestIdeogramV3AspectRatio.optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				color_palette: requestIdeogramColorPalette.optional(),
				style_codes: z.array(z.string()).optional(),
				style_preset: requestIdeogramV3StylePreset.optional(),
				style_reference_images: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageIdeogramV3CustomModelResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-3-custom-model`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['style_reference_images'],
		}),
	),
	'image.generateIdeogram3Transparent': operation(
		'Generate transparent images with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateImageIdeogramV3TransparentRequest,
		}),
		z.union([responseGenerateImageIdeogramV3TransparentResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-3-transparent`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'image.generateIdeogram2a': operation(
		'Generate with Ideogram 2a',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateImageIdeogramV2ARequest,
		}),
		z.union([responseGenerateImageIdeogramV2AResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-2a`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'image.generateIdeogram2': operation(
		'Generate with Ideogram 2.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateImageIdeogramV2Request,
		}),
		z.union([responseGenerateImageIdeogramV2Response, quote]),
		(a) => ({
			path: `/v2/image/generate/ideogram-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'image.generateGptImage26Flare': operation(
		'Generate with GPT Image 2.6 Flare',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				mask: upload.optional(),
				background: z.enum(['auto', 'transparent', 'opaque']).optional(),
				quality:
					requestV2ImageGenerateGptImage26FlarePostRequestBodyContentMultipartFormDataSchemaQuality.optional(),
				thinking_level: z.enum(['low', 'medium', 'high']).optional(),
				num_images: z.int().optional(),
				aspect_ratio: z.string().optional(),
				resolution: z.string().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageGptImage26FlareResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/gpt-image-2-6-flare`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images', 'mask'],
		}),
	),
	'image.generateGptImage26Sunburst': operation(
		'Generate with GPT Image 2.6 Sunburst',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				mask: upload.optional(),
				background: z.enum(['auto', 'transparent', 'opaque']).optional(),
				quality:
					requestV2ImageGenerateGptImage26SunburstPostRequestBodyContentMultipartFormDataSchemaQuality.optional(),
				thinking_level: z.enum(['low', 'medium', 'high']).optional(),
				num_images: z.int().optional(),
				aspect_ratio: z.string().optional(),
				resolution: z.string().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageGptImage26SunburstResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/gpt-image-2-6-sunburst`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images', 'mask'],
		}),
	),
	'image.generateGptImage25Flare': operation(
		'Generate with GPT Image 2.5 Flare',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				mask: upload.optional(),
				background: z.enum(['auto', 'transparent', 'opaque']).optional(),
				quality: z.enum(['auto', 'low', 'medium', 'high']).optional(),
				num_images: z.int().optional(),
				aspect_ratio: z.string().optional(),
				resolution: z.string().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageGptImage25FlareResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/gpt-image-2-5-flare`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images', 'mask'],
		}),
	),
	'image.generateGptImage25Sunburst': operation(
		'Generate with GPT Image 2.5 Sunburst',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				mask: upload.optional(),
				background: z.enum(['auto', 'transparent', 'opaque']).optional(),
				quality: z.enum(['auto', 'low', 'medium', 'high']).optional(),
				num_images: z.int().optional(),
				aspect_ratio: z.string().optional(),
				resolution: z.string().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageGptImage25SunburstResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/gpt-image-2-5-sunburst`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images', 'mask'],
		}),
	),
	'image.generateGptImage2': operation(
		'Generate with GPT Image 2',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				mask: upload.optional(),
				num_images: z.int().optional(),
				aspect_ratio: z.string().optional(),
				resolution: z.string().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageGptImage2Response, quote]),
		(a) => ({
			path: `/v2/image/generate/gpt-image-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images', 'mask'],
		}),
	),
	'image.generateNanoBanana2': operation(
		'Generate with Nano Banana 2',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				aspect_ratio: requestNanoBanana2AspectRatio.optional(),
				resolution_tier: z.enum(['1K', '2K', '4K']).optional(),
				num_images: z.int().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageNanoBanana2Response, quote]),
		(a) => ({
			path: `/v2/image/generate/nano-banana-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images'],
		}),
	),
	'image.generateNanoBanana21': operation(
		'Generate with Nano Banana 2.1',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				aspect_ratio: requestNanoBanana21AspectRatio.optional(),
				resolution_tier: z.enum(['1K', '2K', '4K']).optional(),
				num_images: z.int().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageNanoBanana21Response, quote]),
		(a) => ({
			path: `/v2/image/generate/nano-banana-2-1`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images'],
		}),
	),
	'image.generateNanoBananaPro': operation(
		'Generate with Nano Banana Pro',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				aspect_ratio: requestNanoBananaProAspectRatio.optional(),
				resolution_tier: z.enum(['1K', '2K', '4K']).optional(),
				num_images: z.int().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateImageNanoBananaProResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/nano-banana-pro`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images'],
		}),
	),
	'image.generatePImageIdeogram': operation(
		'Generate with P-Image Ideogram',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateImagePImageIdeogramRequest,
		}),
		z.union([responseGenerateImagePImageIdeogramResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/p-image-ideogram`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'image.generateZImage': operation(
		'Generate with Z-Image',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateImageZImageRequest,
		}),
		z.union([responseGenerateImageZImageResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/z-image`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'image.remixAuto': operation(
		'Remix with automatic model selection',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				image_weight: z.int().optional(),
				negative_prompt: z.string().optional(),
				resolution: z.string().optional(),
				aspect_ratio: requestIdeogramV4AspectRatio.optional(),
				resolution_tier: z.enum(['1k', '2k']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				seed: z.int().optional(),
				style_preset: requestIdeogramV3StylePreset.optional(),
				color_palette: requestIdeogramColorPalette.optional(),
				style_codes: z.array(z.string()).optional(),
				style_type: requestIdeogramV3StyleType.optional(),
				num_images: z.int().optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseToolRemixResponse, quote]),
		(a) => ({
			path: `/v2/image/remix/auto`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.remixIdeogram46': operation(
		'Remix with Ideogram 4.6',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image_asset_identifier: requestAssetIdentifier.optional(),
				image: upload.optional(),
				reference_image_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_images: z.array(upload).optional(),
				image_weight: z.int().optional(),
				num_images: z.int().optional(),
				size: z.string().nullable().optional(),
				quality: z.enum(['low', 'medium', 'high']).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseRemixImageIdeogram46Response, quote]),
		(a) => ({
			path: `/v2/image/remix/ideogram-4-6`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'reference_images'],
		}),
	),
	'image.remixIdeogram45': operation(
		'Remix with Ideogram 4.5',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image_asset_identifier: requestAssetIdentifier.optional(),
				image: upload.optional(),
				reference_image_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_images: z.array(upload).optional(),
				image_weight: z.int().optional(),
				num_images: z.int().optional(),
				size: z.string().nullable().optional(),
				quality: z.enum(['low', 'medium', 'high']).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseRemixImageIdeogram45Response, quote]),
		(a) => ({
			path: `/v2/image/remix/ideogram-4-5`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'reference_images'],
		}),
	),
	'image.remixIdeogram4': operation(
		'Remix with Ideogram 4.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				image_weight: z.int().optional(),
				num_images: z.int().optional(),
				resolution: requestResolutionV4.optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseRemixImageIdeogramV4Response, quote]),
		(a) => ({
			path: `/v2/image/remix/ideogram-4`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.remixIdeogram3': operation(
		'Remix with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				image_weight: z.int().optional(),
				negative_prompt: z.string().optional(),
				seed: z.int().optional(),
				resolution: requestResolutionV3.optional(),
				aspect_ratio: requestAspectRatioV3.optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				color_palette: requestIdeogramColorPalette.optional(),
				style_codes: z.array(z.string()).optional(),
				style_type: requestIdeogramV3StyleType.optional(),
				style_preset: requestIdeogramV3StylePreset.optional(),
				style_reference_images: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseRemixImageIdeogramV3Response, quote]),
		(a) => ({
			path: `/v2/image/remix/ideogram-3`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'style_reference_images'],
		}),
	),
	'image.remixIdeogram3Character': operation(
		'Remix a consistent character with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				image_weight: z.int().optional(),
				negative_prompt: z.string().optional(),
				character_reference_images: z.array(upload),
				character_reference_mask: upload.optional(),
				seed: z.int().optional(),
				resolution: requestResolutionV3.optional(),
				aspect_ratio: requestAspectRatioV3.optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				style_type: z.enum(['auto', 'realistic', 'fiction']).optional(),
				style_reference_images: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseRemixImageIdeogramV3CharacterResponse, quote]),
		(a) => ({
			path: `/v2/image/remix/ideogram-3-character`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: [
				'image',
				'character_reference_images',
				'character_reference_mask',
				'style_reference_images',
			],
		}),
	),
	'image.remixIdeogram3CustomModel': operation(
		'Remix with a custom Ideogram 3.0 model',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				custom_model_uri: z.string(),
				image: upload,
				image_weight: z.int().optional(),
				negative_prompt: z.string().optional(),
				seed: z.int().optional(),
				resolution: requestResolutionV3.optional(),
				aspect_ratio: requestAspectRatioV3.optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				color_palette: requestIdeogramColorPalette.optional(),
				style_codes: z.array(z.string()).optional(),
				style_preset: requestIdeogramV3StylePreset.optional(),
				style_reference_images: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseRemixImageIdeogramV3CustomModelResponse, quote]),
		(a) => ({
			path: `/v2/image/remix/ideogram-3-custom-model`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'style_reference_images'],
		}),
	),
	'image.remixIdeogram2a': operation(
		'Remix with Ideogram 2a',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				image_weight: z.int().optional(),
				seed: z.int().optional(),
				aspect_ratio: requestAspectRatioV3.optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				style_type: requestIdeogramV2StyleType.optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseRemixImageIdeogramV2AResponse, quote]),
		(a) => ({
			path: `/v2/image/remix/ideogram-2a`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.remixIdeogram2': operation(
		'Remix with Ideogram 2.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				image_weight: z.int().optional(),
				negative_prompt: z.string().optional(),
				seed: z.int().optional(),
				aspect_ratio: requestAspectRatioV3.optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				style_type: requestIdeogramV2StyleType.optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseRemixImageIdeogramV2Response, quote]),
		(a) => ({
			path: `/v2/image/remix/ideogram-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.inpaintIdeogram3': operation(
		'Inpaint with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				mask: upload,
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				seed: z.int().optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				style_type: requestIdeogramV3StyleType.optional(),
				style_preset: requestIdeogramV3StylePreset.optional(),
				style_codes: z.array(z.string()).optional(),
				style_reference_images: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseInpaintImageIdeogramV3Response, quote]),
		(a) => ({
			path: `/v2/image/inpaint/ideogram-3`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'mask', 'style_reference_images'],
		}),
	),
	'image.inpaintIdeogram3Character': operation(
		'Inpaint a consistent character with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image: upload,
				mask: upload,
				character_reference_images: z.array(upload),
				character_reference_mask: upload.optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				seed: z.int().optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				style_type: z.enum(['auto', 'realistic', 'fiction']).optional(),
				style_codes: z.array(z.string()).optional(),
				style_reference_images: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseInpaintImageIdeogramV3CharacterResponse, quote]),
		(a) => ({
			path: `/v2/image/inpaint/ideogram-3-character`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: [
				'image',
				'mask',
				'character_reference_images',
				'character_reference_mask',
				'style_reference_images',
			],
		}),
	),
	'image.inpaintIdeogram3CustomModel': operation(
		'Inpaint with a custom Ideogram 3.0 model',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				custom_model_uri: z.string(),
				image: upload,
				mask: upload,
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				seed: z.int().optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				style_preset: requestIdeogramV3StylePreset.optional(),
				style_codes: z.array(z.string()).optional(),
				style_reference_images: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
				async: z.boolean().optional(),
			}),
		}),
		z.union([responseInpaintImageIdeogramV3CustomModelResponse, quote]),
		(a) => ({
			path: `/v2/image/inpaint/ideogram-3-custom-model`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'mask', 'style_reference_images'],
		}),
	),
	'image.reframeIdeogram3': operation(
		'Reframe with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				resolution: requestResolutionV3,
				num_images: z.int().optional(),
				seed: z.int().optional(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				style_preset: requestIdeogramV3StylePreset.optional(),
				color_palette: requestIdeogramColorPalette.optional(),
				style_codes: z.array(z.string()).optional(),
				style_reference_images: z.array(upload).optional(),
				async: z.boolean().optional(),
			}),
		}),
		z.union([responseReframeImageIdeogramV3Response, quote]),
		(a) => ({
			path: `/v2/image/reframe/ideogram-3`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'style_reference_images'],
		}),
	),
	'image.reframeNanoBanana2': operation(
		'Reframe with Nano Banana 2',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				aspect_ratio: requestNanoBanana2ReframeAspectRatio,
				num_images: z.int().optional(),
			}),
		}),
		z.union([responseReframeImageNanoBanana2Response, quote]),
		(a) => ({
			path: `/v2/image/reframe/nano-banana-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.upscaleAuto': operation(
		'Upscale with automatic model selection',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				upscale_factor: z.enum(['x2', 'x4', 'x8']).optional(),
				seed: z.int().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseUpscaleToolResponse, quote]),
		(a) => ({
			path: `/v2/image/upscale/auto`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.upscaleNanoBananaPro': operation(
		'Upscale with Nano Banana Pro',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				prompt: z.string().optional(),
				resolution_tier: z.enum(['1K', '2K', '4K']).optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseUpscaleImageNanoBananaProResponse, quote]),
		(a) => ({
			path: `/v2/image/upscale/nano-banana-pro`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.upscaleTopazBloom2': operation(
		'Upscale with Topaz Bloom 2',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				upscale_factor: z.enum(['x2', 'x4', 'x8']).optional(),
				prompt: z.string().optional(),
				creativity: z.int().optional(),
				color_preservation: z.boolean().optional(),
				seed: z.int().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseUpscaleImageTopazBloom2Response, quote]),
		(a) => ({
			path: `/v2/image/upscale/topaz-bloom-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.upscaleTopazRedefine': operation(
		'Upscale with Topaz Redefine',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				upscale_factor: z.enum(['x2', 'x4', 'x8']).optional(),
				prompt: z.string().optional(),
				creativity: z.int().optional(),
				autoprompt: z.boolean().optional(),
				texture: z.int().optional(),
				detail: z.boolean().optional(),
				detail_strength: z.string().optional(),
				sharpen: z.string().optional(),
				denoise: z.string().optional(),
				face_enhancement: z.boolean().optional(),
				face_enhancement_strength: z.string().optional(),
				face_enhancement_creativity: z.string().optional(),
				subject_detection: z
					.enum(['all', 'foreground', 'background'])
					.optional(),
				seed: z.int().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseUpscaleImageTopazRedefineResponse, quote]),
		(a) => ({
			path: `/v2/image/upscale/topaz-redefine`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.upscaleTopazStandard2': operation(
		'Upscale with Topaz Standard V2',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				upscale_factor: z.enum(['x2', 'x4', 'x8']).optional(),
				strength: z.string().optional(),
				sharpen: z.string().optional(),
				denoise: z.string().optional(),
				fix_compression: z.string().optional(),
				face_enhancement: z.boolean().optional(),
				face_enhancement_strength: z.string().optional(),
				face_enhancement_creativity: z.string().optional(),
				subject_detection: z
					.enum(['all', 'foreground', 'background'])
					.optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseUpscaleImageTopazStandardV2Response, quote]),
		(a) => ({
			path: `/v2/image/upscale/topaz-standard-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.upscaleTopazTextRefine': operation(
		'Upscale with Topaz Text Refine',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				upscale_factor: z.enum(['x2', 'x4', 'x8']).optional(),
				strength: z.string().optional(),
				sharpen: z.string().optional(),
				denoise: z.string().optional(),
				fix_compression: z.string().optional(),
				face_enhancement: z.boolean().optional(),
				face_enhancement_strength: z.string().optional(),
				face_enhancement_creativity: z.string().optional(),
				subject_detection: z
					.enum(['all', 'foreground', 'background'])
					.optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseUpscaleImageTopazTextRefineResponse, quote]),
		(a) => ({
			path: `/v2/image/upscale/topaz-text-refine`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.upscaleTopazWonder35': operation(
		'Upscale with Topaz Wonder 3.5',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				upscale_factor: z.enum(['x2', 'x4', 'x8']).optional(),
				enhancement_strength: z.enum(['low', 'medium', 'high']).optional(),
				seed: z.int().optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseUpscaleImageTopazWonder35Response, quote]),
		(a) => ({
			path: `/v2/image/upscale/topaz-wonder-3-5`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.upscaleTopazWonder4': operation(
		'Upscale with Topaz Wonder 4',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				upscale_factor: z.enum(['x2', 'x4']).optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseUpscaleImageTopazWonder4Response, quote]),
		(a) => ({
			path: `/v2/image/upscale/topaz-wonder-4`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.replaceBackgroundIdeogram3': operation(
		'Replace background with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				prompt: z.string(),
				rendering_speed: z.enum(['turbo', 'default', 'quality']).optional(),
				num_images: z.int().optional(),
				private: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([z.looseObject({ generation_id: z.string() }), quote]),
		(a) => ({
			path: `/v2/image/replace-background/ideogram-3`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.replaceBackgroundIdeogram45': operation(
		'Replace background with Ideogram 4.5',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				background_reference: upload,
				num_images: z.int().optional(),
				private: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([z.looseObject({ generation_id: z.string() }), quote]),
		(a) => ({
			path: `/v2/image/replace-background/ideogram-4-5`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'background_reference'],
		}),
	),
	'image.replaceBackgroundGptImage2': operation(
		'Replace background with GPT Image 2',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				prompt: z.string(),
				quality: z.enum(['low', 'medium', 'high']).optional(),
				num_images: z.int().optional(),
				private: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([z.looseObject({ generation_id: z.string() }), quote]),
		(a) => ({
			path: `/v2/image/replace-background/gpt-image-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.removeBackgroundIdeogram1': operation(
		'Remove background',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: uploadUpTo(25_000_000),
				private: z.boolean().optional(),
				async: z.boolean().optional(),
			}),
		}),
		z.union([responseRemoveBackgroundV2Response, quote]),
		(a) => ({
			path: `/v2/image/remove-background/ideogram-1`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'image.removeObjectIdeogram1': operation(
		'Remove an object',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				mask: upload,
				seed: z.int().optional(),
			}),
		}),
		z.union([z.looseObject({ generation_id: z.string() }), quote]),
		(a) => ({
			path: `/v2/image/remove-object/ideogram-1`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'mask'],
		}),
	),
	'image.describeIdeogram4': operation(
		'Describe with Ideogram 4.0',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image: upload,
				include_bbox: z.boolean().optional(),
				include_style_descriptions: z.boolean().optional(),
				include_tags: z.boolean().optional(),
			}),
		}),
		responseDescribeImageIdeogramV4Response,
		(a) => ({
			path: `/v2/image/describe/ideogram-4`,
			method: 'POST',
			body: a.body,
			files: ['image'],
		}),
	),
	'image.describeIdeogram3': operation(
		'Describe with Ideogram 3.0',
		'destructive',
		z.strictObject({ body: z.strictObject({ image: upload }) }),
		responseDescribeImageIdeogramV3Response,
		(a) => ({
			path: `/v2/image/describe/ideogram-3`,
			method: 'POST',
			body: a.body,
			files: ['image'],
		}),
	),
	'design.layerizeIdeogram3': operation(
		'Layerize text with Ideogram 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				prompt: z.string().nullable().optional(),
				seed: z.int().optional(),
				font_candidate_files: z.array(upload).optional(),
				async: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseLayerizeDesignIdeogramV3Response, quote]),
		(a) => ({
			path: `/v2/design/layerize/ideogram-3`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'font_candidate_files'],
		}),
	),
	'video.generateAuto': operation(
		'Generate a video with automatic model selection',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image_asset_identifier: requestAssetIdentifier.optional(),
				image: upload.optional(),
				end_image_asset_identifier: requestAssetIdentifier.optional(),
				end_image: upload.optional(),
				reference_image_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_images: z.array(upload).optional(),
				reference_video_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_audios: z.array(upload).optional(),
				aspect_ratio: requestGenerateVideoAutoAspectRatio.optional(),
				resolution: z.enum(['480p', '720p', '1080p', '4k']).optional(),
				duration: z.int().optional(),
				generate_audio: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateVideoAutoResponse, quote]),
		(a) => ({
			path: `/v2/video/generate/auto`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'end_image', 'reference_images', 'reference_audios'],
		}),
	),
	'video.generateGeminiOmniFlash12': operation(
		'Generate, edit, or extend a video with Gemini Omni Flash 1.2',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z
				.strictObject({
					prompt: z.string(),
					video_asset_identifier: requestAssetIdentifier.optional(),
					frames: z.array(largeImage).optional(),
					reference_images: z.array(largeImage).optional(),
					aspect_ratio: z.enum(['16x9', '9x16']).optional(),
					resolution: z.enum(['360p', '720p', '1080p', '4k']).optional(),
					duration: z.int().optional(),
					webhook_url: z.string().optional(),
				})
				.refine(
					(v) => !v.video_asset_identifier || !(v.frames || v.reference_images),
				),
		}),
		z.union([responseGenerateVideoGeminiOmniFlash12Response, quote]),
		(a) => ({
			path: `/v2/video/generate/gemini-omni-flash-1-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: a.body.video_asset_identifier
				? undefined
				: ['frames', 'reference_images'],
		}),
	),
	'video.generateHappyWan': operation(
		'Generate a video with Happy Wan',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image_asset_identifier: requestAssetIdentifier.optional(),
				image: upload.optional(),
				end_image_asset_identifier: requestAssetIdentifier.optional(),
				end_image: upload.optional(),
				reference_image_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_images: z.array(upload).optional(),
				reference_video_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_audios: z.array(upload).optional(),
				video_asset_identifier: requestAssetIdentifier.optional(),
				aspect_ratio: requestHappyWanAspectRatio.optional(),
				resolution: z.enum(['480p', '720p', '1080p']).optional(),
				duration: z.int().optional(),
				generate_audio: z.boolean().optional(),
				mode: z.enum(['standard', 'prime']).optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateVideoHappyWanResponse, quote]),
		(a) => ({
			path: `/v2/video/generate/happy-wan`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'end_image', 'reference_images', 'reference_audios'],
		}),
	),
	'video.generateKling3Standard': operation(
		'Generate a video with Kling v3 Standard',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image_asset_identifier: requestAssetIdentifier.optional(),
				image: upload.optional(),
				end_image_asset_identifier: requestAssetIdentifier.optional(),
				end_image: upload.optional(),
				negative_prompt: z.string().optional(),
				aspect_ratio: z.enum(['16x9', '9x16', '1x1']).optional(),
				duration: z.int().optional(),
				generate_audio: z.boolean().optional(),
				shot_type: z.enum(['customize', 'intelligent']).optional(),
				cfg_scale: z.string().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateVideoKlingV3Response, quote]),
		(a) => ({
			path: `/v2/video/generate/kling-3-standard`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'end_image'],
		}),
	),
	'video.generateKling4': operation(
		'Generate a video with Kling 4.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z
				.strictObject({
					prompt: z.string(),
					frame_asset_identifiers: z
						.array(requestAssetIdentifier)
						.min(1)
						.max(10)
						.optional(),
					frames: z.array(largeImage).optional(),
					reference_images: z.array(largeImage).optional(),
					aspect_ratio: z.enum(['16x9', '9x16', '1x1', '21x9']).optional(),
					resolution: z.enum(['720p', '1080p']).optional(),
					duration: z.int().optional(),
					webhook_url: z.string().optional(),
				})
				.refine(
					(v) =>
						!v.frame_asset_identifiers || !(v.frames || v.reference_images),
				),
		}),
		z.union([responseGenerateVideoKling4Response, quote]),
		(a) => ({
			path: `/v2/video/generate/kling-4`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: a.body.frame_asset_identifiers
				? undefined
				: ['frames', 'reference_images'],
		}),
	),
	'video.generateMinimaxH3': operation(
		'Generate a video with MiniMax H3',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image_asset_identifier: requestAssetIdentifier.optional(),
				image: upload.optional(),
				end_image_asset_identifier: requestAssetIdentifier.optional(),
				end_image: upload.optional(),
				reference_image_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_images: z.array(upload).optional(),
				reference_video_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_audios: z.array(upload).optional(),
				aspect_ratio: z
					.enum(['21x9', '16x9', '4x3', '1x1', '3x4', '9x16'])
					.optional(),
				resolution: z.enum(['480P', '768P', '2K', '4K']).optional(),
				duration: z.int().optional(),
				prompt_expansion_mode: z
					.enum(['disabled', 'fast', 'balanced', 'quality'])
					.optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateVideoMinimaxH3Response, quote]),
		(a) => ({
			path: `/v2/video/generate/minimax-h3`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'end_image', 'reference_images', 'reference_audios'],
		}),
	),
	'video.generatePVideo2Pro': operation(
		'Generate a video with P-Video 2 Pro',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				frames: z.array(upload).optional(),
				reference_images: z.array(upload).optional(),
				reference_audios: z.array(upload).optional(),
				aspect_ratio: requestPVideo2ProAspectRatio.optional(),
				resolution: z.enum(['480p', '768p', '1080p', '2k', '4k']).optional(),
				duration: z.int().optional(),
				mode: z.enum(['cost', 'speed', 'quality']).optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateVideoPVideo2ProResponse, quote]),
		(a) => ({
			path: `/v2/video/generate/p-video-2-pro`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['frames', 'reference_images', 'reference_audios'],
		}),
	),
	'video.generateSeedance25': operation(
		'Generate a video with Seedance 2.5',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image_asset_identifier: requestAssetIdentifier.optional(),
				image: upload.optional(),
				end_image_asset_identifier: requestAssetIdentifier.optional(),
				end_image: upload.optional(),
				reference_image_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_images: z.array(upload).optional(),
				reference_video_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_audios: z.array(upload).optional(),
				aspect_ratio: requestSeedDance2AspectRatio.optional(),
				resolution: z.enum(['480p', '720p', '1080p', '4k']).optional(),
				duration: z.int().optional(),
				generate_audio: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateVideoSeedDance25Response, quote]),
		(a) => ({
			path: `/v2/video/generate/seedance-2-5`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'end_image', 'reference_images', 'reference_audios'],
		}),
	),
	'video.generateSeedance25Flash': operation(
		'Generate, edit, or extend a video with Seedance 2.5 Flash',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z
				.strictObject({
					prompt: z.string(),
					video_asset_identifier: requestAssetIdentifier.optional(),
					frames: z.array(largeImage).optional(),
					reference_images: z.array(largeImage).optional(),
					reference_audios: z.array(upload).optional(),
					aspect_ratio: requestSeedDance2AspectRatio.optional(),
					resolution: z.enum(['480p', '720p']).optional(),
					duration: z.int().optional(),
					generate_audio: z.boolean().optional(),
					webhook_url: z.string().optional(),
				})
				.refine(
					(v) =>
						!v.video_asset_identifier ||
						!(v.frames || v.reference_images || v.reference_audios),
				),
		}),
		z.union([responseGenerateVideoSeedDance25FlashResponse, quote]),
		(a) => ({
			path: `/v2/video/generate/seedance-2-5-flash`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: a.body.video_asset_identifier
				? undefined
				: ['frames', 'reference_images', 'reference_audios'],
		}),
	),
	'video.generateSeedance2': operation(
		'Generate a video with Seedance 2.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image_asset_identifier: requestAssetIdentifier.optional(),
				image: upload.optional(),
				end_image_asset_identifier: requestAssetIdentifier.optional(),
				end_image: upload.optional(),
				reference_image_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_images: z.array(upload).optional(),
				reference_video_asset_identifiers: z
					.array(requestAssetIdentifier)
					.optional(),
				reference_audios: z.array(upload).optional(),
				video_asset_identifier: requestAssetIdentifier.optional(),
				start_frame_time: z.string().optional(),
				end_frame_time: z.string().optional(),
				is_end_frame_included: z.boolean().optional(),
				aspect_ratio: requestSeedDance2AspectRatio.optional(),
				resolution: z.enum(['480p', '720p']).optional(),
				duration: z.int().optional(),
				generate_audio: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateVideoSeedDance2Response, quote]),
		(a) => ({
			path: `/v2/video/generate/seedance-2`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'end_image', 'reference_images', 'reference_audios'],
		}),
	),
	'threeD.generateAuto': operation(
		'Generate a 3D model',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string().optional(),
				image: upload.optional(),
				texture: z.boolean().optional(),
				pbr: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateThreeDResponse, quote]),
		(a) => ({
			path: `/v2/3d/generate/auto`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'threeD.generateHunyuan3d31Pro': operation(
		'Generate a 3D model with Hunyuan 3D 3.1 Pro',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string().optional(),
				front_image: upload.optional(),
				left_image: upload.optional(),
				right_image: upload.optional(),
				back_image: upload.optional(),
				top_image: upload.optional(),
				bottom_image: upload.optional(),
				left_front_image: upload.optional(),
				right_front_image: upload.optional(),
				generate_type: z.enum(['Normal', 'Geometry']).optional(),
				enable_pbr: z.boolean().optional(),
				face_count: z.int().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateThreeDResponse, quote]),
		(a) => ({
			path: `/v2/3d/generate/hunyuan-3d-3-1-pro`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: [
				'front_image',
				'left_image',
				'right_image',
				'back_image',
				'top_image',
				'bottom_image',
				'left_front_image',
				'right_front_image',
			],
		}),
	),
	'threeD.generateHunyuan3d31Rapid': operation(
		'Generate a 3D model with Hunyuan 3D 3.1 Rapid',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string().optional(),
				image: upload.optional(),
				enable_geometry: z.boolean().optional(),
				enable_pbr: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateThreeDResponse, quote]),
		(a) => ({
			path: `/v2/3d/generate/hunyuan-3d-3-1-rapid`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'threeD.generateMeshy75': operation(
		'Generate a 3D model with Meshy 7.5',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string().optional(),
				image: upload.optional(),
				additional_views: z.array(upload).optional(),
				texture_image: upload.optional(),
				should_texture: z.boolean().optional(),
				enable_pbr: z.boolean().optional(),
				texture_model: z.enum(['meshy-7', 'meshy-n1']).optional(),
				texture_resolution: z.enum(['2k', '4k', '8k']).optional(),
				texture_prompt: z.string().optional(),
				should_remesh: z.boolean().optional(),
				target_polycount: z.int().optional(),
				decimation_mode: z.int().optional(),
				geometry_resolution: z.enum(['standard', '2k', '4k']).optional(),
				image_enhancement: z.boolean().optional(),
				pose_mode: z.enum(['a-pose', 't-pose']).optional(),
				auto_size: z.boolean().optional(),
				origin_at: z.enum(['bottom', 'center']).optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateThreeDResponse, quote]),
		(a) => ({
			path: `/v2/3d/generate/meshy-7-5`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'additional_views', 'texture_image'],
		}),
	),
	'threeD.generateSeed3d3': operation(
		'Generate a 3D model with Seed3D 3.0',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				front_image: upload,
				back_image: upload.optional(),
				left_image: upload.optional(),
				right_image: upload.optional(),
				top_image: upload.optional(),
				bottom_image: upload.optional(),
				geometry_quality: z
					.enum(['low', 'medium', 'high', 'xhigh', 'ultra'])
					.optional(),
				geometry_detail: z.enum(['smooth', 'micro']).optional(),
				face_count: z.int().optional(),
				texture: z.boolean().optional(),
				texture_size: z.enum(['4096', '8192']).optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateThreeDResponse, quote]),
		(a) => ({
			path: `/v2/3d/generate/seed3d-3`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: [
				'front_image',
				'back_image',
				'left_image',
				'right_image',
				'top_image',
				'bottom_image',
			],
		}),
	),
	'threeD.generateTripo31': operation(
		'Generate a 3D model with Tripo 3.1',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string().optional(),
				front_image: upload.optional(),
				left_image: upload.optional(),
				back_image: upload.optional(),
				right_image: upload.optional(),
				texture: z.boolean().optional(),
				pbr: z.boolean().optional(),
				texture_quality: z.enum(['standard', 'detailed']).optional(),
				geometry_quality: z.enum(['standard', 'detailed']).optional(),
				face_limit: z.int().optional(),
				model_seed: z.int().optional(),
				texture_seed: z.int().optional(),
				negative_prompt: z.string().optional(),
				auto_size: z.boolean().optional(),
				texture_alignment: z.enum(['original_image', 'geometry']).optional(),
				orientation: z.enum(['default', 'align_image']).optional(),
				enable_image_autofix: z.boolean().optional(),
				smart_low_poly: z.boolean().optional(),
				generate_parts: z.boolean().optional(),
				export_uv: z.boolean().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateThreeDResponse, quote]),
		(a) => ({
			path: `/v2/3d/generate/tripo-3-1`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['front_image', 'left_image', 'back_image', 'right_image'],
		}),
	),
	'svg.generateIdeogramVector1': operation(
		'Generate SVG',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				image_asset_identifiers: z.array(requestAssetIdentifier).optional(),
				images: z.array(upload).optional(),
				aspect_ratio: requestIdeogramV4AspectRatio.optional(),
				quality: z.enum(['low', 'medium', 'high']).optional(),
				num_images: z.int().optional(),
				seed: z.int().optional(),
				use_gradient: z.boolean().optional(),
				private: z.boolean().optional(),
				target_collection_id: z.string().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([responseGenerateSvgResponse, quote]),
		(a) => ({
			path: `/v2/svg/generate/ideogram-vector-1`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images'],
		}),
	),
	'svg.vectorizeIdeogramVector1': operation(
		'Vectorizer',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z
				.strictObject({
					image: upload.optional(),
					image_asset_identifier: requestAssetIdentifier.optional(),
					mode: z.enum(['simple', 'detailed', 'auto']).optional(),
					shape_density: z.string().optional(),
					color_variety: z.string().optional(),
					use_gradient: z.boolean().optional(),
					private: z.boolean().optional(),
					target_collection_id: z.string().optional(),
					webhook_url: z.string().optional(),
				})
				.refine((v) => !!v.image || !!v.image_asset_identifier),
		}),
		z.union([z.looseObject({ generation_id: z.string() }), quote]),
		(a) => ({
			path: `/v2/svg/vectorize/ideogram-vector-1`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'svg.generateGptImage26Flare': operation(
		'Generate SVG with GPT Image 2.6 Flare',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateSvgGptImage26FlareRequest,
		}),
		z.union([responseGenerateSvgResponse, quote]),
		(a) => ({
			path: `/v2/svg/generate/gpt-image-2-6-flare`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'svg.generateGptImage26Sunburst': operation(
		'Generate SVG with GPT Image 2.6 Sunburst',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: requestGenerateSvgGptImage26SunburstRequest,
		}),
		z.union([responseGenerateSvgResponse, quote]),
		(a) => ({
			path: `/v2/svg/generate/gpt-image-2-6-sunburst`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
		}),
	),
	'tool.adResizer': operation(
		'Ad Resizer',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				resolution:
					requestV2ToolAdResizerPostRequestBodyContentMultipartFormDataSchemaResolution,
				platform:
					requestV2ToolAdResizerPostRequestBodyContentMultipartFormDataSchemaPlatform.optional(),
				prompt: z.string().optional(),
				quality: z.enum(['low', 'medium', 'high']).optional(),
				num_images: z.int().optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([z.looseObject({ generation_id: z.string() }), quote]),
		(a) => ({
			path: `/v2/tool/ad-resizer`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'tool.colorways': operation(
		'Colorways',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				masks: z.array(upload).optional(),
				colors: z.array(z.string()),
				aspect_ratio: z.string().optional(),
				quality: z.enum(['low', 'medium', 'high']).optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([z.looseObject({ generation_id: z.string() }), quote]),
		(a) => ({
			path: `/v2/tool/colorways`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'masks'],
		}),
	),
	'tool.ghostMannequin': operation(
		'Ghost Mannequin',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				garment_images: z.array(upload).optional(),
				front_image: upload.optional(),
				back_image: upload.optional(),
				left_image: upload.optional(),
				right_image: upload.optional(),
				top_image: upload.optional(),
				bottom_image: upload.optional(),
				output_reference_asset_identifier: requestAssetIdentifier.optional(),
				output_reference_image: upload.optional(),
				view: z.enum(['front', 'three_quarter', 'back']),
				instruction: z.string().optional(),
				metadata: z.string().optional(),
				aspect_ratio: z.string().optional(),
				quality: z.enum(['low', 'medium', 'high']).optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([z.looseObject({ generation_id: z.string() }), quote]),
		(a) => ({
			path: `/v2/tool/ghost-mannequin`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: [
				'garment_images',
				'front_image',
				'back_image',
				'left_image',
				'right_image',
				'top_image',
				'bottom_image',
				'output_reference_image',
			],
		}),
	),
	'tool.materialSwap': operation(
		'Material Swap',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				image: upload,
				masks: z.array(upload).optional(),
				materials: z.array(upload).optional(),
				aspect_ratio: z.string().optional(),
				quality: z.enum(['low', 'medium', 'high']).optional(),
				webhook_url: z.string().optional(),
			}),
		}),
		z.union([z.looseObject({ generation_id: z.string() }), quote]),
		(a) => ({
			path: `/v2/tool/material-swap`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['image', 'masks', 'materials'],
		}),
	),
	'legacy.ideogramV4Generate': operation(
		'Generate with Ideogram 4.0 (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				text_prompt: z.string().optional(),
				json_prompt: requestLegacyV4JsonPrompt.optional(),
				resolution: requestLegacyResolutionV4.optional(),
				rendering_speed: z
					.enum(['FLASH', 'TURBO', 'DEFAULT', 'QUALITY'])
					.optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV4,
		(a) => ({
			path: `/v1/ideogram-v4/generate`,
			method: 'POST',
			body: a.body,
			files: [],
		}),
	),
	'legacy.ideogramV4AsyncGenerate': operation(
		'Generate with Ideogram 4.0 asynchronously (legacy)',
		'destructive',
		z.strictObject({
			webhook_url: z.string().optional(),
			body: z.strictObject({
				text_prompt: z.string().optional(),
				json_prompt: requestLegacyV4JsonPrompt.optional(),
				resolution: requestLegacyResolutionV4.optional(),
				rendering_speed: z
					.enum(['FLASH', 'TURBO', 'DEFAULT', 'QUALITY'])
					.optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
			}),
		}),
		z.looseObject({ generation_id: z.string() }),
		(a) => ({
			path: `/v1/ideogram-v4/async/generate`,
			method: 'POST',
			query: { webhook_url: a['webhook_url'] },
			body: a.body,
			files: [],
		}),
	),
	'legacy.ideogramV4GenerateTransparent': operation(
		'Generate with Ideogram 4.0 (Transparent Background) (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				text_prompt: z.string().optional(),
				json_prompt: requestLegacyV4JsonPrompt.optional(),
				aspect_ratio: requestLegacyAspectRatioV4.optional(),
				output_resolution: z.enum(['1K', '2K', '4K', '8K']).optional(),
				rendering_speed: z.enum(['TURBO', 'DEFAULT', 'QUALITY']).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV4,
		(a) => ({
			path: `/v1/ideogram-v4/generate-transparent`,
			method: 'POST',
			body: a.body,
			files: [],
		}),
	),
	'legacy.ideogramV4AsyncGenerateTransparent': operation(
		'Generate with Ideogram 4.0 (Transparent Background) asynchronously (legacy)',
		'destructive',
		z.strictObject({
			webhook_url: z.string().optional(),
			body: z.strictObject({
				text_prompt: z.string().optional(),
				json_prompt: requestLegacyV4JsonPrompt.optional(),
				aspect_ratio: requestLegacyAspectRatioV4.optional(),
				output_resolution: z.enum(['1K', '2K', '4K', '8K']).optional(),
				rendering_speed: z.enum(['TURBO', 'DEFAULT', 'QUALITY']).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
			}),
		}),
		z.looseObject({ generation_id: z.string() }),
		(a) => ({
			path: `/v1/ideogram-v4/async/generate-transparent`,
			method: 'POST',
			query: { webhook_url: a['webhook_url'] },
			body: a.body,
			files: [],
		}),
	),
	'legacy.textToImagePImageIdeogram': operation(
		'Generate with P-Image Ideogram (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				prompt: z.string(),
				prompt_upsampling: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				seed: z.int().nullable().optional(),
				quality: requestLegacyQuality.optional(),
				resolution: z.enum(['1K', '2K']).optional(),
				aspect_ratio: requestLegacyAspectRatioV3.optional(),
				custom_width: z.int().nullable().optional(),
				custom_height: z.int().nullable().optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV4,
		(a) => ({
			path: `/v1/text-to-image/p-image-ideogram`,
			method: 'POST',
			body: a.body,
			files: [],
		}),
	),
	'legacy.asyncTextToImagePImageIdeogram': operation(
		'Generate with P-Image Ideogram asynchronously (legacy)',
		'destructive',
		z.strictObject({
			webhook_url: z.string().optional(),
			body: z.strictObject({
				prompt: z.string(),
				prompt_upsampling: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				seed: z.int().nullable().optional(),
				quality: requestLegacyQuality.optional(),
				resolution: z.enum(['1K', '2K']).optional(),
				aspect_ratio: requestLegacyAspectRatioV3.optional(),
				custom_width: z.int().nullable().optional(),
				custom_height: z.int().nullable().optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
			}),
		}),
		z.looseObject({ generation_id: z.string() }),
		(a) => ({
			path: `/v1/async/text-to-image/p-image-ideogram`,
			method: 'POST',
			query: { webhook_url: a['webhook_url'] },
			body: a.body,
			files: [],
		}),
	),
	'legacy.ideogramV3Generate': operation(
		'Generate with Ideogram 3.0 (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				prompt: z.string(),
				seed: z.int().optional(),
				resolution: requestLegacyResolutionV3.optional(),
				aspect_ratio: requestLegacyAspectRatioV3.optional(),
				rendering_speed: z
					.enum(['FLASH', 'TURBO', 'DEFAULT', 'QUALITY'])
					.optional(),
				magic_prompt: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				negative_prompt: z.string().optional(),
				num_images: z.int().optional(),
				color_palette:
					requestLegacyColorPaletteWithPresetNameOrMembers.optional(),
				style_codes: z.array(z.string()).optional(),
				style_type: requestLegacyStyleTypeV3.optional(),
				style_preset: requestLegacyStylePresetV3.optional(),
				custom_model_uri: z.string().optional(),
				style_reference_images: z.array(upload).optional(),
				character_reference_images: z.array(upload).optional(),
				character_reference_images_mask: z.array(upload).optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV3,
		(a) => ({
			path: `/v1/ideogram-v3/generate`,
			method: 'POST',
			body: a.body,
			files: [
				'style_reference_images',
				'character_reference_images',
				'character_reference_images_mask',
			],
		}),
	),
	'legacy.ideogramV3GenerateTransparent': operation(
		'Generate with Ideogram 3.0 (Transparent Background) (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				prompt: z.string(),
				seed: z.int().optional(),
				upscale_factor: z.enum(['X1', 'X2', 'X4']).optional(),
				aspect_ratio: requestLegacyAspectRatioV3.optional(),
				rendering_speed: z.enum(['TURBO', 'DEFAULT', 'QUALITY']).optional(),
				magic_prompt: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				negative_prompt: z.string().optional(),
				num_images: z.int().optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV3,
		(a) => ({
			path: `/v1/ideogram-v3/generate-transparent`,
			method: 'POST',
			body: a.body,
			files: [],
		}),
	),
	'legacy.edit': operation(
		'Edit images with a prompt (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				image_urls: z.array(z.string()).optional(),
				num_images: z.int().optional(),
				magic_prompt: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				resolution: requestLegacyResolutionV3.optional(),
				aspect_ratio: requestLegacyAspectRatioV3.optional(),
				transparent_background: z.boolean().optional(),
			}),
		}),
		responseLegacyV1EditImagesResponse,
		(a) => ({
			path: `/v1/edit`,
			method: 'POST',
			body: a.body,
			files: ['images'],
		}),
	),
	'legacy.ideogramV4Remix': operation(
		'Remix with Ideogram 4.0 (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image: upload,
				text_prompt: z.string(),
				image_weight: z.int().optional(),
				resolution: requestLegacyResolutionV4.optional(),
				rendering_speed: z
					.enum(['FLASH', 'TURBO', 'DEFAULT', 'QUALITY'])
					.optional(),
				enable_copyright_detection: z.boolean().nullable().optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV4,
		(a) => ({
			path: `/v1/ideogram-v4/remix`,
			method: 'POST',
			body: a.body,
			files: ['image'],
		}),
	),
	'legacy.ideogramV3Inpaint': operation(
		'Inpaint with Ideogram 3.0 (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image: upload,
				mask: upload,
				prompt: z.string(),
				magic_prompt: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				num_images: z.int().optional(),
				seed: z.int().optional(),
				rendering_speed: z
					.enum(['FLASH', 'TURBO', 'DEFAULT', 'QUALITY'])
					.optional(),
				style_type: requestLegacyStyleTypeV3.optional(),
				style_preset: requestLegacyStylePresetV3.optional(),
				style_codes: z.array(z.string()).optional(),
				style_reference_images: z.array(upload).optional(),
				character_reference_images: z.array(upload).optional(),
				character_reference_images_mask: z.array(upload).optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV3,
		(a) => ({
			path: `/v1/ideogram-v3/inpaint`,
			method: 'POST',
			body: a.body,
			files: [
				'image',
				'mask',
				'style_reference_images',
				'character_reference_images',
				'character_reference_images_mask',
			],
		}),
	),
	'legacy.ideogramV3Remix': operation(
		'Remix with Ideogram 3.0 (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image: upload,
				prompt: z.string(),
				image_weight: z.int().optional(),
				seed: z.int().optional(),
				resolution: requestLegacyResolutionV3.optional(),
				aspect_ratio: requestLegacyAspectRatioV3.optional(),
				rendering_speed: z
					.enum(['FLASH', 'TURBO', 'DEFAULT', 'QUALITY'])
					.optional(),
				magic_prompt: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				negative_prompt: z.string().optional(),
				num_images: z.int().optional(),
				color_palette:
					requestLegacyColorPaletteWithPresetNameOrMembers.optional(),
				style_codes: z.array(z.string()).optional(),
				style_type: requestLegacyStyleTypeV3.optional(),
				style_preset: requestLegacyStylePresetV3.optional(),
				style_reference_images: z.array(upload).optional(),
				character_reference_images: z.array(upload).optional(),
				character_reference_images_mask: z.array(upload).optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV3,
		(a) => ({
			path: `/v1/ideogram-v3/remix`,
			method: 'POST',
			body: a.body,
			files: [
				'image',
				'style_reference_images',
				'character_reference_images',
				'character_reference_images_mask',
			],
		}),
	),
	'legacy.ideogramV4Describe': operation(
		'Describe with Ideogram 4.0 (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image_file: upload,
				include_bbox: z.boolean().optional(),
			}),
		}),
		responseLegacyDescribeResponseV4,
		(a) => ({
			path: `/v1/ideogram-v4/describe`,
			method: 'POST',
			body: a.body,
			files: ['image_file'],
		}),
	),
	'legacy.ideogramV4MagicPrompt': operation(
		'Generate a Magic Prompt with Ideogram 4.0',
		'destructive',
		z.strictObject({ body: requestLegacyMagicPromptV4Request }),
		responseLegacyMagicPromptV4Response,
		(a) => ({
			path: `/v1/ideogram-v4/magic-prompt`,
			method: 'POST',
			body: a.body,
		}),
	),
	'legacy.removeBackground': operation(
		'Remove Background (legacy)',
		'destructive',
		z.strictObject({ body: z.strictObject({ image: upload }) }),
		responseLegacyRemoveBackgroundResponse,
		(a) => ({
			path: `/v1/remove-background`,
			method: 'POST',
			body: a.body,
			files: ['image'],
		}),
	),
	'legacy.ideogramV3ReplaceBackground': operation(
		'Replace Background with Ideogram 3.0 (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image: upload,
				prompt: z.string(),
				magic_prompt: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				num_images: z.int().optional(),
				seed: z.int().optional(),
				rendering_speed: z
					.enum(['FLASH', 'TURBO', 'DEFAULT', 'QUALITY'])
					.optional(),
				style_preset: requestLegacyStylePresetV3.optional(),
				style_codes: z.array(z.string()).optional(),
				style_reference_images: z.array(upload).optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV3,
		(a) => ({
			path: `/v1/ideogram-v3/replace-background`,
			method: 'POST',
			body: a.body,
			files: ['image', 'style_reference_images'],
		}),
	),
	'legacy.removeObject': operation(
		'Remove Object (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image: upload,
				mask: upload,
				seed: z.int().nullable().optional(),
				num_inference_steps: z.int().nullable().optional(),
				guidance_scale: z.string().nullable().optional(),
			}),
		}),
		responseLegacyRemoveObjectResponse,
		(a) => ({
			path: `/v1/remove-object`,
			method: 'POST',
			body: a.body,
			files: ['image', 'mask'],
		}),
	),
	'legacy.layerizeLogos': operation(
		'Detect and remove reference logos from an image',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				design_image: upload,
				reference_images: z.array(upload),
			}),
		}),
		responseLegacyLayerizeLogosResponse,
		(a) => ({
			path: `/v1/layerize-logos`,
			method: 'POST',
			body: a.body,
			files: ['design_image', 'reference_images'],
		}),
	),
	'legacy.ideogramV3Reframe': operation(
		'Reframe with Ideogram 3.0 (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image: upload,
				resolution: requestLegacyResolutionV3,
				num_images: z.int().optional(),
				seed: z.int().optional(),
				rendering_speed: z
					.enum(['FLASH', 'TURBO', 'DEFAULT', 'QUALITY'])
					.optional(),
				style_preset: requestLegacyStylePresetV3.optional(),
				style_codes: z.array(z.string()).optional(),
				style_reference_images: z.array(upload).optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV3,
		(a) => ({
			path: `/v1/ideogram-v3/reframe`,
			method: 'POST',
			body: a.body,
			files: ['image', 'style_reference_images'],
		}),
	),
	'legacy.asyncAdResizer': operation(
		'Advertisement Resizer (legacy)',
		'destructive',
		z.strictObject({
			webhook_url: z.string().optional(),
			body: z.strictObject({
				image: upload.optional(),
				resolution:
					requestLegacyV1AsyncAdResizerPostRequestBodyContentMultipartFormDataSchemaResolution,
				prompt: z.string().optional(),
				quality: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
				num_images: z.int().optional(),
			}),
		}),
		z.looseObject({ generation_id: z.string() }),
		(a) => ({
			path: `/v1/async/ad-resizer`,
			method: 'POST',
			query: { webhook_url: a['webhook_url'] },
			body: a.body,
			files: ['image'],
		}),
	),
	'legacy.ideogramV3LayerizeText': operation(
		'Layerize Text (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image: upload,
				prompt: z.string().optional(),
				seed: z.int().optional(),
				font_candidate_files: z.array(upload).optional(),
			}),
		}),
		responseLegacyLayerizeTextResponse,
		(a) => ({
			path: `/v1/ideogram-v3/layerize-text`,
			method: 'POST',
			body: a.body,
			files: ['image', 'font_candidate_files'],
		}),
	),
	'legacy.postDatasets': operation(
		'Create a new dataset',
		'write',
		z.strictObject({ body: z.strictObject({ name: z.string() }) }),
		responseLegacyDataset,
		(a) => ({ path: `/datasets`, method: 'POST', body: a.body }),
	),
	'legacy.postDatasetsDatasetIdUploadAssets': operation(
		'Upload assets to a dataset',
		'write',
		z.strictObject({
			dataset_id: segment,
			body: z.strictObject({ files: z.array(upload) }),
		}),
		responseLegacyUploadDatasetAssetsResponse,
		(a) => ({
			path: `/datasets/${encodeURIComponent(a['dataset_id'])}/upload_assets`,
			method: 'POST',
			body: a.body,
			files: ['files'],
		}),
	),
	'legacy.ideogramV3TrainModel': operation(
		'Train a custom Ideogram v3 model',
		'destructive',
		z.strictObject({ body: requestLegacyTrainModelV3Request }),
		responseLegacyTrainDatasetModelResponse,
		(a) => ({
			path: `/v1/ideogram-v3/train-model`,
			method: 'POST',
			body: a.body,
		}),
	),
	'legacy.postGenerate': operation(
		'Generate (legacy)',
		'destructive',
		z.strictObject({ body: requestLegacyGenerateImageRequest }),
		responseLegacyGenerateImageResponse,
		(a) => ({ path: `/generate`, method: 'POST', body: a.body }),
	),
	'legacy.postEdit': operation(
		'Edit (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image_file: upload,
				mask: upload,
				prompt: z.string(),
				model: requestLegacyModelEnum,
				magic_prompt_option: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				num_images: z.int().optional(),
				seed: z.int().optional(),
				style_type: requestLegacyStyleType.optional(),
			}),
		}),
		responseLegacyGenerateImageResponse,
		(a) => ({
			path: `/edit`,
			method: 'POST',
			body: a.body,
			files: ['image_file', 'mask'],
		}),
	),
	'legacy.postRemix': operation(
		'Remix (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image_request: requestLegacyInitialImageRequest,
				image_file: upload,
			}),
		}),
		responseLegacyGenerateImageResponse,
		(a) => ({
			path: `/remix`,
			method: 'POST',
			body: a.body,
			files: ['image_file'],
		}),
	),
	'legacy.postReframe': operation(
		'Reframe (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image_file: upload,
				resolution: requestLegacyResolution,
				model: requestLegacyModelEnum,
				num_images: z.int().optional(),
				seed: z.int().optional(),
				style_type: requestLegacyStyleType.optional(),
			}),
		}),
		responseLegacyGenerateImageResponse,
		(a) => ({
			path: `/reframe`,
			method: 'POST',
			body: a.body,
			files: ['image_file'],
		}),
	),
	'legacy.postDescribe': operation(
		'Describe (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image_file: upload,
				describe_model_version: z.enum(['V_2', 'V_3', 'V_4']).optional(),
			}),
		}),
		responseLegacyDescribeResponse,
		(a) => ({
			path: `/describe`,
			method: 'POST',
			body: a.body,
			files: ['image_file'],
		}),
	),
	'legacy.ideogramV3Edit': operation(
		'Edit with Ideogram 3.0 (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image: upload,
				mask: upload,
				prompt: z.string(),
				magic_prompt: z.enum(['AUTO', 'ON', 'OFF']).optional(),
				num_images: z.int().optional(),
				seed: z.int().optional(),
				rendering_speed: z
					.enum(['FLASH', 'TURBO', 'DEFAULT', 'QUALITY'])
					.optional(),
				style_type: requestLegacyStyleTypeV3.optional(),
				style_preset: requestLegacyStylePresetV3.optional(),
				style_codes: z.array(z.string()).optional(),
				style_reference_images: z.array(upload).optional(),
				character_reference_images: z.array(upload).optional(),
				character_reference_images_mask: z.array(upload).optional(),
			}),
		}),
		responseLegacyImageGenerationResponseV3,
		(a) => ({
			path: `/v1/ideogram-v3/edit`,
			method: 'POST',
			body: a.body,
			files: [
				'image',
				'mask',
				'style_reference_images',
				'character_reference_images',
				'character_reference_images_mask',
			],
		}),
	),
	'legacy.postUpscale': operation(
		'Upscale (legacy)',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				image_request: requestLegacyUpscaleInitialImageRequest,
				image_file: upload,
			}),
		}),
		responseLegacyGenerateImageResponse,
		(a) => ({
			path: `/upscale`,
			method: 'POST',
			body: a.body,
			files: ['image_file'],
		}),
	),
	'image.generateAuto': operation(
		'Generate with automatic model selection',
		'destructive',
		z.strictObject({
			dry_run: z.boolean().optional(),
			body: z.strictObject({
				prompt: z.string(),
				images: z.array(upload).optional(),
				negative_prompt: z.string().optional(),
				style_type: requestIdeogramV3StyleType.optional(),
				color_palette: requestIdeogramColorPalette.optional(),
				aspect_ratio: z.string().optional(),
				resolution: z.string().optional(),
				resolution_tier: z.enum(['1k', '2k', '4k']).optional(),
				magic_prompt: z.enum(['auto', 'on', 'off']).optional(),
				num_images: z.int().optional(),
				seed: z.int().optional(),
				async: z.boolean().optional(),
			}),
		}),
		z.union([responseGenerateImageV2AutoResponse, quote]),
		(a) => ({
			path: `/v2/image/generate/auto`,
			method: 'POST',
			query: { dry_run: a['dry_run'] },
			body: a.body,
			files: ['images'],
		}),
	),
};
export const ideogramEndpoints = {
	models: { list: operations['models.list'].endpoint },
	generations: { get: operations['generations.get'].endpoint },
	account: {
		invoices: operations['account.invoices'].endpoint,
		usage: operations['account.usage'].endpoint,
	},
	legacy: {
		generationsGenerationId:
			operations['legacy.generationsGenerationId'].endpoint,
		getDatasets: operations['legacy.getDatasets'].endpoint,
		getDatasetsDatasetId: operations['legacy.getDatasetsDatasetId'].endpoint,
		getModelsModelId: operations['legacy.getModelsModelId'].endpoint,
		ideogramV4Generate: operations['legacy.ideogramV4Generate'].endpoint,
		ideogramV4AsyncGenerate:
			operations['legacy.ideogramV4AsyncGenerate'].endpoint,
		ideogramV4GenerateTransparent:
			operations['legacy.ideogramV4GenerateTransparent'].endpoint,
		ideogramV4AsyncGenerateTransparent:
			operations['legacy.ideogramV4AsyncGenerateTransparent'].endpoint,
		textToImagePImageIdeogram:
			operations['legacy.textToImagePImageIdeogram'].endpoint,
		asyncTextToImagePImageIdeogram:
			operations['legacy.asyncTextToImagePImageIdeogram'].endpoint,
		ideogramV3Generate: operations['legacy.ideogramV3Generate'].endpoint,
		ideogramV3GenerateTransparent:
			operations['legacy.ideogramV3GenerateTransparent'].endpoint,
		edit: operations['legacy.edit'].endpoint,
		ideogramV4Remix: operations['legacy.ideogramV4Remix'].endpoint,
		ideogramV3Inpaint: operations['legacy.ideogramV3Inpaint'].endpoint,
		ideogramV3Remix: operations['legacy.ideogramV3Remix'].endpoint,
		ideogramV4Describe: operations['legacy.ideogramV4Describe'].endpoint,
		ideogramV4MagicPrompt: operations['legacy.ideogramV4MagicPrompt'].endpoint,
		removeBackground: operations['legacy.removeBackground'].endpoint,
		ideogramV3ReplaceBackground:
			operations['legacy.ideogramV3ReplaceBackground'].endpoint,
		removeObject: operations['legacy.removeObject'].endpoint,
		layerizeLogos: operations['legacy.layerizeLogos'].endpoint,
		ideogramV3Reframe: operations['legacy.ideogramV3Reframe'].endpoint,
		asyncAdResizer: operations['legacy.asyncAdResizer'].endpoint,
		ideogramV3LayerizeText:
			operations['legacy.ideogramV3LayerizeText'].endpoint,
		postDatasets: operations['legacy.postDatasets'].endpoint,
		postDatasetsDatasetIdUploadAssets:
			operations['legacy.postDatasetsDatasetIdUploadAssets'].endpoint,
		ideogramV3TrainModel: operations['legacy.ideogramV3TrainModel'].endpoint,
		postGenerate: operations['legacy.postGenerate'].endpoint,
		postEdit: operations['legacy.postEdit'].endpoint,
		postRemix: operations['legacy.postRemix'].endpoint,
		postReframe: operations['legacy.postReframe'].endpoint,
		postDescribe: operations['legacy.postDescribe'].endpoint,
		ideogramV3Edit: operations['legacy.ideogramV3Edit'].endpoint,
		postUpscale: operations['legacy.postUpscale'].endpoint,
	},
	image: {
		preciseEditAuto: operations['image.preciseEditAuto'].endpoint,
		preciseEditIdeogram46: operations['image.preciseEditIdeogram46'].endpoint,
		preciseEditIdeogram45: operations['image.preciseEditIdeogram45'].endpoint,
		generateIdeogram46: operations['image.generateIdeogram46'].endpoint,
		generateIdeogram45: operations['image.generateIdeogram45'].endpoint,
		generateIdeogram4: operations['image.generateIdeogram4'].endpoint,
		generateIdeogram4CustomModel:
			operations['image.generateIdeogram4CustomModel'].endpoint,
		generateIdeogram4Transparent:
			operations['image.generateIdeogram4Transparent'].endpoint,
		generateIdeogram3: operations['image.generateIdeogram3'].endpoint,
		generateIdeogram3Character:
			operations['image.generateIdeogram3Character'].endpoint,
		generateIdeogram3CustomModel:
			operations['image.generateIdeogram3CustomModel'].endpoint,
		generateIdeogram3Transparent:
			operations['image.generateIdeogram3Transparent'].endpoint,
		generateIdeogram2a: operations['image.generateIdeogram2a'].endpoint,
		generateIdeogram2: operations['image.generateIdeogram2'].endpoint,
		generateGptImage26Flare:
			operations['image.generateGptImage26Flare'].endpoint,
		generateGptImage26Sunburst:
			operations['image.generateGptImage26Sunburst'].endpoint,
		generateGptImage25Flare:
			operations['image.generateGptImage25Flare'].endpoint,
		generateGptImage25Sunburst:
			operations['image.generateGptImage25Sunburst'].endpoint,
		generateGptImage2: operations['image.generateGptImage2'].endpoint,
		generateNanoBanana2: operations['image.generateNanoBanana2'].endpoint,
		generateNanoBanana21: operations['image.generateNanoBanana21'].endpoint,
		generateNanoBananaPro: operations['image.generateNanoBananaPro'].endpoint,
		generatePImageIdeogram: operations['image.generatePImageIdeogram'].endpoint,
		generateZImage: operations['image.generateZImage'].endpoint,
		remixAuto: operations['image.remixAuto'].endpoint,
		remixIdeogram46: operations['image.remixIdeogram46'].endpoint,
		remixIdeogram45: operations['image.remixIdeogram45'].endpoint,
		remixIdeogram4: operations['image.remixIdeogram4'].endpoint,
		remixIdeogram3: operations['image.remixIdeogram3'].endpoint,
		remixIdeogram3Character:
			operations['image.remixIdeogram3Character'].endpoint,
		remixIdeogram3CustomModel:
			operations['image.remixIdeogram3CustomModel'].endpoint,
		remixIdeogram2a: operations['image.remixIdeogram2a'].endpoint,
		remixIdeogram2: operations['image.remixIdeogram2'].endpoint,
		inpaintIdeogram3: operations['image.inpaintIdeogram3'].endpoint,
		inpaintIdeogram3Character:
			operations['image.inpaintIdeogram3Character'].endpoint,
		inpaintIdeogram3CustomModel:
			operations['image.inpaintIdeogram3CustomModel'].endpoint,
		reframeIdeogram3: operations['image.reframeIdeogram3'].endpoint,
		reframeNanoBanana2: operations['image.reframeNanoBanana2'].endpoint,
		upscaleAuto: operations['image.upscaleAuto'].endpoint,
		upscaleNanoBananaPro: operations['image.upscaleNanoBananaPro'].endpoint,
		upscaleTopazBloom2: operations['image.upscaleTopazBloom2'].endpoint,
		upscaleTopazRedefine: operations['image.upscaleTopazRedefine'].endpoint,
		upscaleTopazStandard2: operations['image.upscaleTopazStandard2'].endpoint,
		upscaleTopazTextRefine: operations['image.upscaleTopazTextRefine'].endpoint,
		upscaleTopazWonder35: operations['image.upscaleTopazWonder35'].endpoint,
		upscaleTopazWonder4: operations['image.upscaleTopazWonder4'].endpoint,
		replaceBackgroundIdeogram3:
			operations['image.replaceBackgroundIdeogram3'].endpoint,
		replaceBackgroundIdeogram45:
			operations['image.replaceBackgroundIdeogram45'].endpoint,
		replaceBackgroundGptImage2:
			operations['image.replaceBackgroundGptImage2'].endpoint,
		removeBackgroundIdeogram1:
			operations['image.removeBackgroundIdeogram1'].endpoint,
		removeObjectIdeogram1: operations['image.removeObjectIdeogram1'].endpoint,
		describeIdeogram4: operations['image.describeIdeogram4'].endpoint,
		describeIdeogram3: operations['image.describeIdeogram3'].endpoint,
		generateAuto: operations['image.generateAuto'].endpoint,
	},
	design: {
		layerizeIdeogram3: operations['design.layerizeIdeogram3'].endpoint,
	},
	video: {
		generateAuto: operations['video.generateAuto'].endpoint,
		generateGeminiOmniFlash12:
			operations['video.generateGeminiOmniFlash12'].endpoint,
		generateHappyWan: operations['video.generateHappyWan'].endpoint,
		generateKling3Standard: operations['video.generateKling3Standard'].endpoint,
		generateKling4: operations['video.generateKling4'].endpoint,
		generateMinimaxH3: operations['video.generateMinimaxH3'].endpoint,
		generatePVideo2Pro: operations['video.generatePVideo2Pro'].endpoint,
		generateSeedance25: operations['video.generateSeedance25'].endpoint,
		generateSeedance25Flash:
			operations['video.generateSeedance25Flash'].endpoint,
		generateSeedance2: operations['video.generateSeedance2'].endpoint,
	},
	threeD: {
		generateAuto: operations['threeD.generateAuto'].endpoint,
		generateHunyuan3d31Pro:
			operations['threeD.generateHunyuan3d31Pro'].endpoint,
		generateHunyuan3d31Rapid:
			operations['threeD.generateHunyuan3d31Rapid'].endpoint,
		generateMeshy75: operations['threeD.generateMeshy75'].endpoint,
		generateSeed3d3: operations['threeD.generateSeed3d3'].endpoint,
		generateTripo31: operations['threeD.generateTripo31'].endpoint,
	},
	svg: {
		generateIdeogramVector1: operations['svg.generateIdeogramVector1'].endpoint,
		vectorizeIdeogramVector1:
			operations['svg.vectorizeIdeogramVector1'].endpoint,
		generateGptImage26Flare: operations['svg.generateGptImage26Flare'].endpoint,
		generateGptImage26Sunburst:
			operations['svg.generateGptImage26Sunburst'].endpoint,
	},
	tool: {
		adResizer: operations['tool.adResizer'].endpoint,
		colorways: operations['tool.colorways'].endpoint,
		ghostMannequin: operations['tool.ghostMannequin'].endpoint,
		materialSwap: operations['tool.materialSwap'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const ideogramEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const ideogramEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const ideogramEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const ideogramEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
