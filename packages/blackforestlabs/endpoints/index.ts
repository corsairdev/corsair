import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { BlackForestLabsContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		BlackForestLabsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid BlackForestLabs input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected BlackForestLabs response. ' +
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

const pollingUrl = z
	.string()
	.max(1024)
	.regex(
		/^https:\/\/api(?:\.(?:us|eu)\d{0,3})?\.bfl\.ai\/v1\/get_result\?id=[a-zA-Z0-9_-]+$/,
	);
const media = z.looseObject({
	sample: z.string().nullish(),
	samples: z.array(z.json()).nullish(),
	prompt: z.string().nullish(),
	upsampled_prompt: z.string().nullish(),
});

const responseFinetuneDetailResponse = z.looseObject({
	finetune_details: z.record(z.string(), z.json()),
});
const responseDeleteFinetuneResponse = z.looseObject({
	status: z.string(),
	message: z.string(),
	deleted_finetune_id: z.string(),
	timestamp: z.string(),
});
const responseAsyncWebhookResponse = z.looseObject({
	id: z.string(),
	status: z.string(),
	webhook_url: z.string(),
	cost: z.union([z.number(), z.null()]).nullish(),
	input_mp: z.union([z.number(), z.null()]).nullish(),
	output_mp: z.union([z.number(), z.null()]).nullish(),
});
const requestFluxPro11Inputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.union([z.string(), z.null()]).optional(),
	image_prompt: z.union([z.string(), z.null()]).optional(),
	width: z.int().optional(),
	height: z.int().optional(),
	prompt_upsampling: z.boolean().optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFluxDevInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string().optional(),
	image_prompt: z.union([z.string(), z.null()]).optional(),
	width: z.int().optional(),
	height: z.int().optional(),
	steps: z.union([z.int(), z.null()]).optional(),
	prompt_upsampling: z.boolean().optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	guidance: z.union([z.number(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFluxUltraInput = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.union([z.string(), z.null()]).optional(),
	prompt_upsampling: z.boolean().optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	aspect_ratio: z.string().optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	raw: z.boolean().optional(),
	image_prompt: z.union([z.string(), z.null()]).optional(),
	image_prompt_strength: z.number().optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFluxProFillInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	image: z.string(),
	mask: z.union([z.string(), z.null()]).optional(),
	prompt: z.union([z.string(), z.null()]).optional(),
	steps: z.union([z.int(), z.null()]).optional(),
	prompt_upsampling: z.union([z.boolean(), z.null()]).optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	guidance: z.union([z.number(), z.null()]).optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	safety_tolerance: z.int().optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFluxProExpandInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	image: z.string(),
	top: z.union([z.int(), z.null()]).optional(),
	bottom: z.union([z.int(), z.null()]).optional(),
	left: z.union([z.int(), z.null()]).optional(),
	right: z.union([z.int(), z.null()]).optional(),
	prompt: z.union([z.string(), z.null()]).optional(),
	steps: z.union([z.int(), z.null()]).optional(),
	prompt_upsampling: z.union([z.boolean(), z.null()]).optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	guidance: z.union([z.number(), z.null()]).optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	safety_tolerance: z.int().optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFinetuneFluxUltraInput = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	finetune_id: z.string(),
	finetune_strength: z.number().optional(),
	prompt: z.union([z.string(), z.null()]).optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	aspect_ratio: z.string().optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	image_prompt: z.union([z.string(), z.null()]).optional(),
	image_prompt_strength: z.number().optional(),
	prompt_upsampling: z.boolean().optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFlux2FlexInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	prompt_upsampling: z.union([z.boolean(), z.null()]).optional(),
	input_image: z.union([z.string(), z.null()]).optional(),
	input_image_2: z.union([z.string(), z.null()]).optional(),
	input_image_3: z.union([z.string(), z.null()]).optional(),
	input_image_4: z.union([z.string(), z.null()]).optional(),
	input_image_5: z.union([z.string(), z.null()]).optional(),
	input_image_6: z.union([z.string(), z.null()]).optional(),
	input_image_7: z.union([z.string(), z.null()]).optional(),
	input_image_8: z.union([z.string(), z.null()]).optional(),
	input_image_blob_path: z.union([z.string(), z.null()]).optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	width: z.union([z.int(), z.null()]).optional(),
	height: z.union([z.int(), z.null()]).optional(),
	guidance: z.union([z.number(), z.null()]).optional(),
	steps: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFlux2KleinInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	input_image: z.union([z.string(), z.null()]).optional(),
	input_image_2: z.union([z.string(), z.null()]).optional(),
	input_image_3: z.union([z.string(), z.null()]).optional(),
	input_image_4: z.union([z.string(), z.null()]).optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	width: z.union([z.int(), z.null()]).optional(),
	height: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFlux2Inputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	disable_pup: z.boolean().optional(),
	input_image: z.union([z.string(), z.null()]).optional(),
	input_image_2: z.union([z.string(), z.null()]).optional(),
	input_image_3: z.union([z.string(), z.null()]).optional(),
	input_image_4: z.union([z.string(), z.null()]).optional(),
	input_image_5: z.union([z.string(), z.null()]).optional(),
	input_image_6: z.union([z.string(), z.null()]).optional(),
	input_image_7: z.union([z.string(), z.null()]).optional(),
	input_image_8: z.union([z.string(), z.null()]).optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	width: z.union([z.int(), z.null()]).optional(),
	height: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFlux3VideoT2VInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	aspect_ratio: z
		.union([
			z.enum(['21:9', '2:1', '16:9', '4:3', '1:1', '3:4', '9:16', '9:21']),
			z.literal('auto'),
		])
		.optional(),
	duration: z.union([z.int(), z.literal('auto')]).optional(),
	resolution: z.enum(['hd', 'fhd', 'qhd', 'uhd']).optional(),
	version: z.literal('latest').optional(),
	generate_audio: z.boolean().optional(),
	safety_tolerance: z.int().optional(),
	draft: z.boolean().optional(),
	mode: z.literal('t2v'),
});
const requestFlux3VideoI2VInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	aspect_ratio: z
		.union([
			z.enum(['21:9', '2:1', '16:9', '4:3', '1:1', '3:4', '9:16', '9:21']),
			z.literal('auto'),
		])
		.optional(),
	duration: z.union([z.int(), z.literal('auto')]).optional(),
	resolution: z.enum(['hd', 'fhd', 'qhd', 'uhd']).optional(),
	version: z.literal('latest').optional(),
	generate_audio: z.boolean().optional(),
	safety_tolerance: z.int().optional(),
	draft: z.boolean().optional(),
	mode: z.literal('i2v'),
	keyframes: z.union([
		z.string(),
		z.array(z.json()),
		z.array(z.string()),
		z.array(z.array(z.json())),
	]),
});
const requestFlux3VideoV2VInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	aspect_ratio: z
		.union([
			z.enum(['21:9', '2:1', '16:9', '4:3', '1:1', '3:4', '9:16', '9:21']),
			z.literal('auto'),
		])
		.optional(),
	duration: z.union([z.int(), z.literal('auto')]).optional(),
	resolution: z.enum(['hd', 'fhd', 'qhd', 'uhd']).optional(),
	version: z.literal('latest').optional(),
	generate_audio: z.boolean().optional(),
	safety_tolerance: z.int().optional(),
	draft: z.boolean().optional(),
	mode: z.literal('v2v'),
	start_video: z.string(),
});
const requestFlux3VideoDraftEnhanceInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	mode: z.literal('draft_enhance'),
	draft_cache: z.string(),
	resolution: z.enum(['hd', 'fhd', 'qhd', 'uhd']).optional(),
	safety_tolerance: z.int().optional(),
});
const requestFlux3VideoInputsBody = z.union([
	requestFlux3VideoT2VInputs,
	requestFlux3VideoI2VInputs,
	requestFlux3VideoV2VInputs,
	requestFlux3VideoDraftEnhanceInputs,
]);
const requestFlux3ImageInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	images: z.union([z.string(), z.array(z.string()), z.null()]).optional(),
	aspect_ratio: z
		.union([
			z.enum([
				'21:9',
				'2:1',
				'16:9',
				'3:2',
				'7:5',
				'4:3',
				'5:4',
				'1:1',
				'4:5',
				'3:4',
				'5:7',
				'2:3',
				'9:16',
				'1:2',
				'9:21',
			]),
			z.literal('auto'),
		])
		.optional(),
	resolution: z
		.enum(['768sq', '1k', '1.5k', '2k', '4k', 'match_input'])
		.optional(),
	width: z.union([z.int(), z.null()]).optional(),
	height: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	grounding: z.boolean().optional(),
	version: z.literal('latest').optional(),
});
const requestFlux3ImageKleinInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	images: z.union([z.string(), z.array(z.string()), z.null()]).optional(),
	aspect_ratio: z
		.union([
			z.enum([
				'21:9',
				'2:1',
				'16:9',
				'3:2',
				'7:5',
				'4:3',
				'5:4',
				'1:1',
				'4:5',
				'3:4',
				'5:7',
				'2:3',
				'9:16',
				'1:2',
				'9:21',
			]),
			z.literal('auto'),
		])
		.optional(),
	resolution: z
		.union([z.enum(['768sq', '1k', '1.5k', '2k', '4k']), z.null()])
		.optional(),
	width: z.union([z.int(), z.null()]).optional(),
	height: z.union([z.int(), z.null()]).optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	output_format: z.enum(['jpeg', 'png']).optional(),
	steps: z.union([z.int(), z.null()]).optional(),
});
const requestFlux31BoundingBox = z.strictObject({
	id: z.union([z.string(), z.null()]).optional(),
	desc: z.union([z.string(), z.null()]).optional(),
	bbox: z.union([z.array(z.number()), z.null()]).optional(),
	from: z.union([z.string(), z.null()]).optional(),
	src_bbox: z.union([z.array(z.number()), z.null()]).optional(),
	tgt_bbox: z.union([z.array(z.number()), z.null()]).optional(),
});
const requestFlux31ImageInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	images: z.union([z.string(), z.array(z.string()), z.null()]).optional(),
	mask: z.union([z.string(), z.null()]).optional(),
	aspect_ratio: z
		.enum([
			'21:9',
			'2:1',
			'16:9',
			'3:2',
			'7:5',
			'4:3',
			'5:4',
			'1:1',
			'4:5',
			'3:4',
			'5:7',
			'2:3',
			'9:16',
			'1:2',
			'9:21',
			'match_first_image',
			'auto',
		])
		.optional(),
	resolution: z
		.enum([
			'1MP',
			'2MP',
			'4MP',
			'8MP',
			'12MP',
			'16MP',
			'1k',
			'2k',
			'4k',
			'hd',
			'fhd',
			'qhd',
			'uhd',
			'match_first_image',
			'auto',
		])
		.optional(),
	width: z.union([z.int(), z.null()]).optional(),
	height: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	grounding: z.enum(['auto', 'force', 'off']).optional(),
	bounding_boxes: z
		.union([z.array(requestFlux31BoundingBox), z.null()])
		.optional(),
	version: z.literal('latest').optional(),
	mode: z.enum(['fast', 'quality']).optional(),
	output_format: z.enum(['jpeg', 'png']).optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFlux31VideoReference = z.strictObject({
	type: z.enum(['image', 'video', 'audio']),
	url: z.union([z.string(), z.null()]).optional(),
	base64: z.union([z.string(), z.null()]).optional(),
});
const requestFlux31VideoInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	mode: z.enum(['fast', 'quality']).optional(),
	start_frame: z.union([z.string(), z.null()]).optional(),
	references: z
		.union([z.array(requestFlux31VideoReference), z.null()])
		.optional(),
	aspect_ratio: z
		.union([
			z.enum(['21:9', '2:1', '16:9', '4:3', '1:1', '3:4', '9:16', '9:21']),
			z.literal('auto'),
		])
		.optional(),
	duration: z.union([z.int(), z.literal('auto')]).optional(),
	resolution: z.enum(['hd', 'fhd', 'qhd', 'uhd']).optional(),
	version: z.literal('latest').optional(),
	safety_tolerance: z.int().optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFlux3VideoUpscaleInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	input_video: z.string(),
	prompt: z.string().optional(),
	creativity: z.int().optional(),
	upscale_factor: z.number().optional(),
	safety_tolerance: z.int().optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFlux3VideoVE2VNamedInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	video: z.string(),
	prompt: z.string(),
	safety_tolerance: z.int().optional(),
});
const requestFluxOutpaintingInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	input_image: z.string(),
	width: z.int(),
	height: z.int(),
	auto_crop: z.boolean().optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	prompt: z.union([z.string(), z.null()]).optional(),
	reference_offset_x: z.union([z.int(), z.null()]).optional(),
	reference_offset_y: z.union([z.int(), z.null()]).optional(),
	mode: z.enum(['high', 'fast']).optional(),
	disable_pup: z.boolean().optional(),
});
const requestFlux2KleinTryonInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	person: z.string(),
	garment: z.string(),
	seed: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFlux2EraseInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	image: z.string(),
	mask: z.string(),
	dilate_pixels: z.int().optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFlux2DeblurInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	image: z.string(),
	seed: z.union([z.int(), z.null()]).optional(),
	safety_tolerance: z.int().optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
});
const requestFluxKontextProInputs = z.strictObject({
	user: z.union([z.string(), z.null()]).optional(),
	prompt: z.string(),
	input_image: z.union([z.string(), z.null()]).optional(),
	input_image_2: z.union([z.string(), z.null()]).optional(),
	input_image_3: z.union([z.string(), z.null()]).optional(),
	input_image_4: z.union([z.string(), z.null()]).optional(),
	seed: z.union([z.int(), z.null()]).optional(),
	aspect_ratio: z.union([z.string(), z.null()]).optional(),
	output_format: z
		.union([z.enum(['jpeg', 'png', 'webp']), z.null()])
		.optional(),
	webhook_url: z.union([z.string(), z.null()]).optional(),
	webhook_secret: z.union([z.string(), z.null()]).optional(),
	prompt_upsampling: z.boolean().optional(),
	safety_tolerance: z.int().optional(),
});
const operations = {
	'account.credits': operation(
		"Get the user's credits",
		'read',
		z.strictObject({}),
		z.looseObject({ credits: z.number() }),
		(a) => ({ path: `/v1/credits` }),
	),
	'finetunes.get': operation(
		'Finetune Details',
		'read',
		z.strictObject({ finetune_id: z.string() }),
		responseFinetuneDetailResponse,
		(a) => ({
			path: `/v1/finetune_details`,
			query: { finetune_id: a['finetune_id'] },
		}),
	),
	'finetunes.list': operation(
		'My Finetunes',
		'read',
		z.strictObject({}),
		z.looseObject({ finetunes: z.array(z.json()) }),
		(a) => ({ path: `/v1/my_finetunes` }),
	),
	'jobs.getResult': operation(
		'Poll a FLUX job using its returned regional URL',
		'read',
		z.strictObject({ polling_url: pollingUrl }),
		z
			.looseObject({
				id: z.string().min(1),
				status: z.enum([
					'Task not found',
					'Pending',
					'Reasoning',
					'Generating',
					'Request Moderated',
					'Content Moderated',
					'No Card Generated',
					'Ready',
					'Error',
				]),
				result: media.nullish(),
				cost: z.number().nullish(),
				progress: z.number().nullish(),
				details: z.json().optional(),
				preview: z.record(z.string(), z.json()).nullish(),
			})
			.refine((r) => r.status !== 'Ready' || r.result != null),
		(a) => ({ path: a.polling_url }),
	),
	'finetunes.delete': operation(
		'Delete Finetune',
		'destructive',
		z.strictObject({ body: z.strictObject({ finetune_id: z.string() }) }),
		responseDeleteFinetuneResponse,
		(a) => ({ path: `/v1/delete_finetune`, method: 'POST', body: a.body }),
	),
	'generate.fluxPro11': operation(
		'Generate an image with FLUX1.1 [pro]',
		'destructive',
		z.strictObject({ body: requestFluxPro11Inputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-pro-1.1`, method: 'POST', body: a.body }),
	),
	'generate.fluxDev': operation(
		'Generate an image with FLUX.1 [dev]',
		'destructive',
		z.strictObject({ body: requestFluxDevInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-dev`, method: 'POST', body: a.body }),
	),
	'generate.fluxPro11Ultra': operation(
		'Generate an image with FLUX1.1 [pro] ultra mode',
		'destructive',
		z.strictObject({ body: requestFluxUltraInput }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-pro-1.1-ultra`, method: 'POST', body: a.body }),
	),
	'generate.fluxPro10Fill': operation(
		'Inpaint an image with FLUX.1 Fill [pro] using an input image and mask',
		'destructive',
		z.strictObject({ body: requestFluxProFillInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-pro-1.0-fill`, method: 'POST', body: a.body }),
	),
	'generate.fluxPro10Expand': operation(
		'Expand an image with FLUX.1 Expand [pro] by adding pixels on any side',
		'destructive',
		z.strictObject({ body: requestFluxProExpandInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-pro-1.0-expand`, method: 'POST', body: a.body }),
	),
	'generate.fluxPro11UltraFinetuned': operation(
		'Generate an image with FLUX 1.1 [pro] finetune with ultra mode.',
		'destructive',
		z.strictObject({ body: requestFinetuneFluxUltraInput }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({
			path: `/v1/flux-pro-1.1-ultra-finetuned`,
			method: 'POST',
			body: a.body,
		}),
	),
	'generate.flux2Flex': operation(
		'Generate or edit an image with FLUX.2 [flex]',
		'destructive',
		z.strictObject({ body: requestFlux2FlexInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-2-flex`, method: 'POST', body: a.body }),
	),
	'generate.flux2Klein9b': operation(
		'Generate or edit an image with FLUX.2 [klein] 9B',
		'destructive',
		z.strictObject({ body: requestFlux2KleinInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-2-klein-9b`, method: 'POST', body: a.body }),
	),
	'generate.flux2Klein9bPreview': operation(
		'Generate or edit an image with FLUX.2 [klein] 9B (preview)',
		'destructive',
		z.strictObject({ body: requestFlux2KleinInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({
			path: `/v1/flux-2-klein-9b-preview`,
			method: 'POST',
			body: a.body,
		}),
	),
	'generate.flux2Klein4b': operation(
		'Generate or edit an image with FLUX.2 [klein] 4B',
		'destructive',
		z.strictObject({ body: requestFlux2KleinInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-2-klein-4b`, method: 'POST', body: a.body }),
	),
	'generate.flux2Max': operation(
		'Generate or edit an image with FLUX.2 [max]',
		'destructive',
		z.strictObject({ body: requestFlux2Inputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-2-max`, method: 'POST', body: a.body }),
	),
	'generate.flux2ProPreview': operation(
		'Generate or edit an image with FLUX.2 [pro] (preview)',
		'destructive',
		z.strictObject({ body: requestFlux2Inputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-2-pro-preview`, method: 'POST', body: a.body }),
	),
	'generate.flux3Video': operation(
		'Generate a video with FLUX 3.',
		'destructive',
		z.strictObject({ body: requestFlux3VideoInputsBody }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-3-video`, method: 'POST', body: a.body }),
	),
	'generate.flux3Image': operation(
		'Generate an image with FLUX 3.',
		'destructive',
		z.strictObject({ body: requestFlux3ImageInputs }),
		z.looseObject({
			id: z.string().min(1),
			polling_url: pollingUrl,
			cost: z.number().nullish(),
			input_mp: z.number().nullish(),
			output_mp: z.number().nullish(),
		}),
		(a) => ({ path: `/v1/flux-3-image`, method: 'POST', body: a.body }),
	),
	'generate.flux3ImageKlein': operation(
		'Generate an image with FLUX 3 Image Klein.',
		'destructive',
		z.strictObject({ body: requestFlux3ImageKleinInputs }),
		z.looseObject({
			id: z.string().min(1),
			polling_url: pollingUrl,
			cost: z.number().nullish(),
			input_mp: z.number().nullish(),
			output_mp: z.number().nullish(),
		}),
		(a) => ({ path: `/v1/flux-3-image-klein`, method: 'POST', body: a.body }),
	),
	'generate.flux31Image': operation(
		'Generate or edit an image with FLUX 3.1.',
		'destructive',
		z.strictObject({ body: requestFlux31ImageInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-3.1-image`, method: 'POST', body: a.body }),
	),
	'generate.flux31Video': operation(
		'Generate a video with FLUX 3.1.',
		'destructive',
		z.strictObject({ body: requestFlux31VideoInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-3.1-video`, method: 'POST', body: a.body }),
	),
	'tools.videoUpscaleV1': operation(
		'Upscale a video with FLUX 3.',
		'destructive',
		z.strictObject({ body: requestFlux3VideoUpscaleInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({
			path: `/v1/flux-tools/video-upscale-v1`,
			method: 'POST',
			body: a.body,
		}),
	),
	'tools.videoEditV1': operation(
		'Edit a video with FLUX 3.',
		'destructive',
		z.strictObject({ body: requestFlux3VideoVE2VNamedInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({
			path: `/v1/flux-tools/video-edit-v1`,
			method: 'POST',
			body: a.body,
		}),
	),
	'tools.outpaintingV1': operation(
		'Outpaint or extend an image',
		'destructive',
		z.strictObject({ body: requestFluxOutpaintingInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({
			path: `/v1/flux-tools/outpainting-v1`,
			method: 'POST',
			body: a.body,
		}),
	),
	'tools.vtoV1': operation(
		'Virtual try-on',
		'destructive',
		z.strictObject({ body: requestFlux2KleinTryonInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-tools/vto-v1`, method: 'POST', body: a.body }),
	),
	'tools.vtoV2': operation(
		'Virtual try-on (v2)',
		'destructive',
		z.strictObject({ body: requestFlux2KleinTryonInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-tools/vto-v2`, method: 'POST', body: a.body }),
	),
	'tools.eraseV1': operation(
		'Erase an object from an image',
		'destructive',
		z.strictObject({ body: requestFlux2EraseInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-tools/erase-v1`, method: 'POST', body: a.body }),
	),
	'tools.deblurV1': operation(
		'Remove blur from an image',
		'destructive',
		z.strictObject({ body: requestFlux2DeblurInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-tools/deblur-v1`, method: 'POST', body: a.body }),
	),
	'generate.fluxKontextMax': operation(
		'Edit or create an image with FLUX.1 Kontext [max]',
		'destructive',
		z.strictObject({ body: requestFluxKontextProInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-kontext-max`, method: 'POST', body: a.body }),
	),
	'generate.fluxKontextPro': operation(
		'Edit or create an image with FLUX.1 Kontext [pro]',
		'destructive',
		z.strictObject({ body: requestFluxKontextProInputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-kontext-pro`, method: 'POST', body: a.body }),
	),
	'generate.flux2Pro': operation(
		'Generate or edit an image with FLUX.2 [pro]',
		'destructive',
		z.strictObject({ body: requestFlux2Inputs }),
		z.union([
			z.looseObject({
				id: z.string().min(1),
				polling_url: pollingUrl,
				cost: z.number().nullish(),
				input_mp: z.number().nullish(),
				output_mp: z.number().nullish(),
			}),
			responseAsyncWebhookResponse,
		]),
		(a) => ({ path: `/v1/flux-2-pro`, method: 'POST', body: a.body }),
	),
};
export const blackforestlabsEndpoints = {
	account: { credits: operations['account.credits'].endpoint },
	finetunes: {
		get: operations['finetunes.get'].endpoint,
		list: operations['finetunes.list'].endpoint,
		delete: operations['finetunes.delete'].endpoint,
	},
	jobs: { getResult: operations['jobs.getResult'].endpoint },
	generate: {
		fluxPro11: operations['generate.fluxPro11'].endpoint,
		fluxDev: operations['generate.fluxDev'].endpoint,
		fluxPro11Ultra: operations['generate.fluxPro11Ultra'].endpoint,
		fluxPro10Fill: operations['generate.fluxPro10Fill'].endpoint,
		fluxPro10Expand: operations['generate.fluxPro10Expand'].endpoint,
		fluxPro11UltraFinetuned:
			operations['generate.fluxPro11UltraFinetuned'].endpoint,
		flux2Flex: operations['generate.flux2Flex'].endpoint,
		flux2Klein9b: operations['generate.flux2Klein9b'].endpoint,
		flux2Klein9bPreview: operations['generate.flux2Klein9bPreview'].endpoint,
		flux2Klein4b: operations['generate.flux2Klein4b'].endpoint,
		flux2Max: operations['generate.flux2Max'].endpoint,
		flux2ProPreview: operations['generate.flux2ProPreview'].endpoint,
		flux3Video: operations['generate.flux3Video'].endpoint,
		flux3Image: operations['generate.flux3Image'].endpoint,
		flux3ImageKlein: operations['generate.flux3ImageKlein'].endpoint,
		flux31Image: operations['generate.flux31Image'].endpoint,
		flux31Video: operations['generate.flux31Video'].endpoint,
		fluxKontextMax: operations['generate.fluxKontextMax'].endpoint,
		fluxKontextPro: operations['generate.fluxKontextPro'].endpoint,
		flux2Pro: operations['generate.flux2Pro'].endpoint,
	},
	tools: {
		videoUpscaleV1: operations['tools.videoUpscaleV1'].endpoint,
		videoEditV1: operations['tools.videoEditV1'].endpoint,
		outpaintingV1: operations['tools.outpaintingV1'].endpoint,
		vtoV1: operations['tools.vtoV1'].endpoint,
		vtoV2: operations['tools.vtoV2'].endpoint,
		eraseV1: operations['tools.eraseV1'].endpoint,
		deblurV1: operations['tools.deblurV1'].endpoint,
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
export const blackforestlabsEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const blackforestlabsEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const blackforestlabsEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const blackforestlabsEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
