import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { RunwayContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		RunwayContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Runway input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Runway response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const id = z.uuid();
const url = z.url({ protocol: /^https$/ });
const cost = z.object({ credits: z.number() });
const submitted = z.object({ id, estimatedCost: cost.optional() });
const task = z.object({
	id,
	createdAt: z.iso.datetime({ offset: true }),
	status: z.enum([
		'PENDING',
		'THROTTLED',
		'RUNNING',
		'CANCELLED',
		'FAILED',
		'SUCCEEDED',
	]),
	progress: z.number().optional(),
	failureCode: z.string().optional(),
	estimatedCost: cost.optional(),
	cost: cost.optional(),
});
const promptText = z.string().trim().min(1).max(1000);
const seed = z.int().min(0).max(4294967295).optional();
const video = {
	model: z.literal('gen4.5'),
	duration: z.int().min(2).max(10),
	promptText,
	seed,
};

const operations = {
	'organization.balance': operation(
		'Check available generation credits.',
		'read',
		z.strictObject({}),
		z.object({ creditBalance: z.number() }),
		(a) => ({ path: '/v1/organization' }),
	),
	'tasks.get': operation(
		'Check progress or terminal status without exposing private URLs.',
		'read',
		z.strictObject({ id }),
		task,
		(a) => ({ path: '/v1/tasks/' + a.id }),
	),
	'tasks.outputLinks': operation(
		'Reveal private temporary output URLs after success.',
		'destructive',
		z.strictObject({ id }),
		z.object({
			id,
			status: z.literal('SUCCEEDED'),
			output: z.array(url).min(1),
		}),
		(a) => ({ path: '/v1/tasks/' + a.id }),
	),
	'audio.isolateVoice': operation(
		'Separate speech from background noise. Spends credits.',
		'destructive',
		z.strictObject({
			model: z.literal('eleven_voice_isolation'),
			audioUri: url,
		}),
		submitted,
		(a) => ({ path: '/v1/voice_isolation', method: 'POST', body: a }),
	),
	'audio.soundEffect': operation(
		'Generate a sound effect from text. Spends credits.',
		'destructive',
		z.strictObject({
			model: z.literal('eleven_text_to_sound_v2'),
			promptText,
			duration: z.number().min(0.5).max(30).optional(),
			loop: z.boolean().optional(),
		}),
		submitted,
		(a) => ({ path: '/v1/sound_effect', method: 'POST', body: a }),
	),
	'audio.fromVideo': operation(
		'Generate audio synchronized to a video. Spends credits.',
		'destructive',
		z.strictObject({
			model: z.literal('mirelo_sfx_2_0'),
			duration: z.number().positive(),
			videoUri: url,
			promptText: promptText.optional(),
			format: z.enum(['mp3', 'wav', 'flac']).optional(),
			preserveSpeech: z.boolean().optional(),
			seed,
		}),
		submitted,
		(a) => ({ path: '/v1/video_to_audio', method: 'POST', body: a }),
	),
	'images.upscale': operation(
		'Enlarge an image with Magnific. Spends credits.',
		'destructive',
		z.strictObject({
			model: z.literal('magnific_precision_upscaler_v2'),
			imageUri: url,
			scaleFactor: z.literal([2, 4, 8, 16]).optional(),
			flavor: z.enum(['sublime', 'photo', 'photo_denoiser']).optional(),
		}),
		submitted,
		(a) => ({ path: '/v1/image_upscale', method: 'POST', body: a }),
	),
	'images.generate': operation(
		'Generate an image with Gen-4. Spends credits.',
		'destructive',
		z.strictObject({
			model: z.literal('gen4_image'),
			promptText,
			ratio: z.enum([
				'1024:1024',
				'1080:1080',
				'1168:880',
				'1360:768',
				'1440:1080',
				'1080:1440',
				'1808:768',
				'1920:1080',
				'1080:1920',
				'2112:912',
				'1280:720',
				'720:1280',
				'720:720',
				'960:720',
				'720:960',
				'1680:720',
			]),
			seed,
			referenceImages: z
				.array(
					z.strictObject({
						uri: url,
						tag: z
							.string()
							.regex(/^[a-zA-Z][a-zA-Z0-9_]{2,15}$/)
							.optional(),
					}),
				)
				.min(1)
				.max(3)
				.optional(),
		}),
		submitted,
		(a) => ({ path: '/v1/text_to_image', method: 'POST', body: a }),
	),
	'videos.upscale': operation(
		'Upscale a video with Magnific. Spends credits.',
		'destructive',
		z.strictObject({
			model: z.literal('magnific_video_upscaler_creative'),
			videoUri: url,
			resolution: z.enum(['720p', '1k', '2k', '4k']).optional(),
			fpsBoost: z.boolean().optional(),
			flavor: z.enum(['vivid', 'natural']).optional(),
		}),
		submitted,
		(a) => ({ path: '/v1/video_upscale', method: 'POST', body: a }),
	),
	'videos.fromImage': operation(
		'Animate one image with Gen-4.5. Spends credits.',
		'destructive',
		z.strictObject({
			...video,
			promptImage: url,
			ratio: z.enum([
				'1280:720',
				'720:1280',
				'1104:832',
				'960:960',
				'832:1104',
				'1584:672',
			]),
		}),
		submitted,
		(a) => ({ path: '/v1/image_to_video', method: 'POST', body: a }),
	),
	'videos.fromText': operation(
		'Generate a 2 to 10 second clip with Gen-4.5. Spends credits.',
		'destructive',
		z.strictObject({ ...video, ratio: z.enum(['1280:720', '720:1280']) }),
		submitted,
		(a) => ({ path: '/v1/text_to_video', method: 'POST', body: a }),
	),
};
export const runwayEndpoints = {
	organization: { balance: operations['organization.balance'].endpoint },
	tasks: {
		get: operations['tasks.get'].endpoint,
		outputLinks: operations['tasks.outputLinks'].endpoint,
	},
	audio: {
		isolateVoice: operations['audio.isolateVoice'].endpoint,
		soundEffect: operations['audio.soundEffect'].endpoint,
		fromVideo: operations['audio.fromVideo'].endpoint,
	},
	images: {
		upscale: operations['images.upscale'].endpoint,
		generate: operations['images.generate'].endpoint,
	},
	videos: {
		upscale: operations['videos.upscale'].endpoint,
		fromImage: operations['videos.fromImage'].endpoint,
		fromText: operations['videos.fromText'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const runwayEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const runwayEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const runwayEndpointInputSchemas = project('input');
export const runwayEndpointOutputSchemas = project('output');
