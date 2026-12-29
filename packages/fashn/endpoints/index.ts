import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { FASHNContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		FASHNContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid FASHN input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected FASHN response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const text = z.string().trim().min(1);
const id = z.string().regex(/^[A-Za-z0-9_-]+$/);
const url = z.url({ protocol: /^https$/ });
const media = z.union([
	url,
	z.string().regex(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/),
]);
const accepted = z.object({ id, error: z.null() });
const status = z.object({
	id,
	status: z.enum([
		'starting',
		'in_queue',
		'processing',
		'completed',
		'failed',
		'canceled',
		'time_out',
	]),
	credits_used: z.number().optional(),
	error: z
		.union([
			z.object({ name: text }),
			z.string().transform(() => ({ name: 'PredictionError' })),
		])
		.nullable(),
});
const agent = {
	prompt: text.max(10000),
	images: z.array(url).max(6).optional(),
};
const step = z
	.object({
		id,
		tool: text,
		status: z.enum(['completed', 'failed']),
		results: z.array(media),
		credits_used: z.number(),
	})
	.refine((s) => s.status === 'failed' || s.results.length > 0);

const operations = {
	'credits.get': operation(
		'Check purchased and subscription credit balances.',
		'read',
		z.strictObject({}),
		z.object({
			credits: z.object({
				total: z.number(),
				subscription: z.number(),
				on_demand: z.number(),
			}),
		}),
		(a) => ({ path: '/v1/credits' }),
	),
	'agent.get': operation(
		'Poll a FASHN Agent run without revealing media.',
		'read',
		z.strictObject({ id }),
		status,
		(a) => ({ path: '/v1/agent/status/' + a.id }),
	),
	'agent.results': operation(
		'Reveal private media from a completed Agent run.',
		'destructive',
		z.strictObject({ id }),
		z.object({
			id,
			status: z.literal('completed'),
			predictions: z
				.array(step)
				.refine((rows) => rows.some((r) => r.status === 'completed')),
			credits_used: z.number(),
		}),
		(a) => ({ path: '/v1/agent/status/' + a.id }),
	),
	'predictions.get': operation(
		'Poll a single prediction without revealing media.',
		'read',
		z.strictObject({ id }),
		status,
		(a) => ({ path: '/v1/status/' + a.id }),
	),
	'predictions.results': operation(
		'Reveal private media from a completed prediction.',
		'destructive',
		z.strictObject({ id }),
		z.object({
			id,
			status: z.literal('completed'),
			output: z.array(media).min(1),
		}),
		(a) => ({ path: '/v1/status/' + a.id }),
	),
	'agent.images': operation(
		'Start an experimental Agent run for images. Costs up to 24 credits.',
		'destructive',
		z.strictObject({
			...agent,
			resolution: z.enum(['1k', '2k', '3k', '4k']).optional(),
			aspect_ratio: z
				.enum([
					'1:1',
					'2:3',
					'3:2',
					'3:4',
					'4:3',
					'4:5',
					'5:4',
					'9:16',
					'16:9',
					'21:9',
				])
				.optional(),
			return_base64: z.boolean().optional(),
		}),
		accepted,
		(a) => ({ path: '/v1/agent/images/run', method: 'POST', body: a }),
	),
	'agent.videos': operation(
		'Start an experimental Agent run for videos. Costs up to 480 credits.',
		'destructive',
		z.strictObject({
			...agent,
			duration: z.int().min(4).max(15).optional(),
			resolution: z.enum(['480p', '720p', '1080p']).optional(),
			aspect_ratio: z.enum(['16:9', '9:16', '4:3', '3:4', '1:1']).optional(),
			audio: z.boolean().optional(),
		}),
		accepted,
		(a) => ({ path: '/v1/agent/videos/run', method: 'POST', body: a }),
	),
	'predictions.createModel': operation(
		'Create a fashion model from a description. Spends credits.',
		'destructive',
		z.strictObject({
			prompt: text,
			aspect_ratio: z
				.enum([
					'21:9',
					'1:1',
					'4:3',
					'3:2',
					'2:3',
					'5:4',
					'4:5',
					'3:4',
					'16:9',
					'9:16',
				])
				.optional(),
			image_reference: url.optional(),
			seed: z.int().min(0).max(4294967295).optional(),
			num_images: z.int().min(1).max(4).optional(),
			resolution: z.enum(['1k', '2k', '4k']).optional(),
			output_format: z.enum(['png', 'jpeg']).optional(),
			return_base64: z.boolean().optional(),
			generation_mode: z.enum(['fast', 'balanced', 'quality']).optional(),
		}),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'model-create', inputs: a },
		}),
	),
	'predictions.removeBackground': operation(
		'Remove a product background. Spends credits.',
		'destructive',
		z.strictObject({ image: url, return_base64: z.boolean().optional() }),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'background-remove', inputs: a },
		}),
	),
	'predictions.changeBackground': operation(
		'Replace the background from a prompt. Spends credits.',
		'destructive',
		z.strictObject({
			image: url,
			prompt: text,
			seed: z.int().min(0).max(4294967295).optional(),
			resolution: z.enum(['1k', '2k', '4k']).optional(),
			num_images: z.int().min(1).max(4).optional(),
			output_format: z.enum(['png', 'jpeg']).optional(),
			return_base64: z.boolean().optional(),
			generation_mode: z.enum(['fast', 'balanced', 'quality']).optional(),
		}),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'background-change', inputs: a },
		}),
	),
	'predictions.reframe': operation(
		'Extend a photo to a new aspect ratio. Spends credits.',
		'destructive',
		z.strictObject({
			image: url,
			aspect_ratio: z.enum([
				'21:9',
				'1:1',
				'4:3',
				'3:2',
				'2:3',
				'5:4',
				'4:5',
				'3:4',
				'16:9',
				'9:16',
			]),
			seed: z.int().min(0).max(4294967295).optional(),
			num_images: z.int().min(1).max(4).optional(),
			output_format: z.enum(['png', 'jpeg']).optional(),
			return_base64: z.boolean().optional(),
			generation_mode: z.enum(['fast', 'balanced', 'quality']).optional(),
		}),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'reframe', inputs: a },
		}),
	),
	'predictions.productToModel': operation(
		'Show a product on a fashion model. Spends credits.',
		'destructive',
		z.strictObject({
			product_image: url,
			model_image: url.optional(),
			image_prompt: url.optional(),
			prompt: text.optional(),
			aspect_ratio: z
				.enum([
					'21:9',
					'1:1',
					'4:3',
					'3:2',
					'2:3',
					'5:4',
					'4:5',
					'3:4',
					'16:9',
					'9:16',
				])
				.optional(),
			resolution: z.enum(['1k', '2k', '4k']).optional(),
			seed: z.int().min(0).max(4294967295).optional(),
			output_format: z.enum(['png', 'jpeg']).optional(),
			return_base64: z.boolean().optional(),
			generation_mode: z.enum(['fast', 'balanced', 'quality']).optional(),
		}),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'product-to-model', inputs: a },
		}),
	),
	'predictions.animate': operation(
		'Animate a still image. Spends credits.',
		'destructive',
		z.strictObject({
			image: url,
			prompt: text.optional(),
			negative_prompt: text.optional(),
			duration: z.literal([5, 10]).optional(),
			resolution: z.enum(['480p', '720p', '1080p']).optional(),
			end_image: url.optional(),
			seed: z.int().optional(),
		}),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'image-to-video', inputs: a },
		}),
	),
	'predictions.edit': operation(
		'Edit an image with a prompt or mask. Spends credits.',
		'destructive',
		z.strictObject({
			image: url,
			mask: url.optional(),
			prompt: text,
			image_context: url.optional(),
			seed: z.int().min(0).max(4294967295).optional(),
			num_images: z.int().min(1).max(4).optional(),
			resolution: z.enum(['1k', '2k', '4k']).optional(),
			aspect_ratio: z
				.enum([
					'21:9',
					'1:1',
					'4:3',
					'3:2',
					'2:3',
					'5:4',
					'4:5',
					'3:4',
					'16:9',
					'9:16',
				])
				.optional(),
			output_format: z.enum(['png', 'jpeg']).optional(),
			return_base64: z.boolean().optional(),
			generation_mode: z.enum(['fast', 'balanced', 'quality']).optional(),
		}),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'edit', inputs: a },
		}),
	),
	'predictions.packshot': operation(
		'Create a catalog product photo. Spends credits.',
		'destructive',
		z.strictObject({
			product_image: url,
			image_context: url.optional(),
			prompt: text.optional(),
			seed: z.int().min(0).max(4294967295).optional(),
			num_images: z.int().min(1).max(4).optional(),
			resolution: z.enum(['1k', '2k', '4k']).optional(),
			aspect_ratio: z
				.enum([
					'21:9',
					'1:1',
					'4:3',
					'3:2',
					'2:3',
					'5:4',
					'4:5',
					'3:4',
					'16:9',
					'9:16',
				])
				.optional(),
			output_format: z.enum(['png', 'jpeg']).optional(),
			return_base64: z.boolean().optional(),
			generation_mode: z.enum(['fast', 'balanced', 'quality']).optional(),
		}),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'packshot', inputs: a },
		}),
	),
	'predictions.tryOn': operation(
		'Run virtual try-on v1.6. Spends credits.',
		'destructive',
		z.strictObject({
			model_image: url,
			garment_image: url,
			category: z.enum(['auto', 'tops', 'bottoms', 'one-pieces']).optional(),
			segmentation_free: z.boolean().optional(),
			garment_photo_type: z.enum(['auto', 'flat-lay', 'model']).optional(),
			mode: z.enum(['performance', 'balanced', 'quality']).optional(),
			seed: z.int().min(0).max(4294967295).optional(),
			num_samples: z.int().min(1).max(4).optional(),
			output_format: z.enum(['png', 'jpeg']).optional(),
			return_base64: z.boolean().optional(),
		}),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'tryon-v1.6', inputs: a },
		}),
	),
	'predictions.tryOnMax': operation(
		'Run a high fidelity try-on. Spends credits.',
		'destructive',
		z.strictObject({
			product_image: url,
			model_image: url,
			prompt: text.optional(),
			resolution: z.enum(['1k', '2k', '4k']).optional(),
			aspect_ratio: z
				.enum([
					'21:9',
					'1:1',
					'4:3',
					'3:2',
					'2:3',
					'5:4',
					'4:5',
					'3:4',
					'16:9',
					'9:16',
				])
				.optional(),
			seed: z.int().min(0).max(4294967295).optional(),
			num_images: z.int().min(1).max(4).optional(),
			output_format: z.enum(['png', 'jpeg']).optional(),
			return_base64: z.boolean().optional(),
			generation_mode: z.enum(['fast', 'balanced', 'quality']).optional(),
		}),
		accepted,
		(a) => ({
			path: '/v1/run',
			method: 'POST',
			body: { model_name: 'tryon-max', inputs: a },
		}),
	),
};
export const fashnEndpoints = {
	credits: { get: operations['credits.get'].endpoint },
	agent: {
		get: operations['agent.get'].endpoint,
		results: operations['agent.results'].endpoint,
		images: operations['agent.images'].endpoint,
		videos: operations['agent.videos'].endpoint,
	},
	predictions: {
		get: operations['predictions.get'].endpoint,
		results: operations['predictions.results'].endpoint,
		createModel: operations['predictions.createModel'].endpoint,
		removeBackground: operations['predictions.removeBackground'].endpoint,
		changeBackground: operations['predictions.changeBackground'].endpoint,
		reframe: operations['predictions.reframe'].endpoint,
		productToModel: operations['predictions.productToModel'].endpoint,
		animate: operations['predictions.animate'].endpoint,
		edit: operations['predictions.edit'].endpoint,
		packshot: operations['predictions.packshot'].endpoint,
		tryOn: operations['predictions.tryOn'].endpoint,
		tryOnMax: operations['predictions.tryOnMax'].endpoint,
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
export const fashnEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const fashnEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const fashnEndpointInputSchemas = project('input');
export const fashnEndpointOutputSchemas = project('output');
