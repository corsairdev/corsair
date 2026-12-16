import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { RecraftContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		RecraftContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Recraft input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Recraft response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const text = z.string().trim().min(1);
const url = z.url({ protocol: /^https$/ });
const image = z
	.object({ image_id: text.optional(), url })
	.or(z.object({ image_id: text.optional(), b64_json: z.base64().min(1) }));
const cost = { credits: z.number().optional(), created: z.number().optional() };
const single = z.object({ ...cost, image });
const batch = z.object({
	...cost,
	data: z.array(image).min(1),
	style_id: text.optional(),
});
const size = z.enum([
	'1:1',
	'2:1',
	'1:2',
	'3:2',
	'2:3',
	'4:3',
	'3:4',
	'5:4',
	'4:5',
	'6:10',
	'14:10',
	'10:14',
	'16:9',
	'9:16',
]);
const n = z.int().min(1).max(6).optional();
const output = {
	response_format: z.enum(['url', 'b64_json']).optional(),
	zdr: z.boolean().optional(),
};
const format = z.enum(['webp', 'png']).optional();
const source = { image_url: url };
const edit = {
	...source,
	model: z.enum(['recraftv3', 'recraftv3_vector']),
	prompt: text.max(1000),
	negative_prompt: text.optional(),
	n,
};
// Exact raster sizes from Recraft v1 Generate image. Vector models only accept ratios.
const raster1K = z.enum([
	'1024x1024',
	'1536x768',
	'768x1536',
	'1280x832',
	'832x1280',
	'1216x896',
	'896x1216',
	'1152x896',
	'896x1152',
	'832x1344',
	'1280x896',
	'896x1280',
	'1344x768',
	'768x1344',
]);
const raster2K = z.enum([
	'2048x2048',
	'3072x1536',
	'1536x3072',
	'2560x1664',
	'1664x2560',
	'2432x1792',
	'1792x2432',
	'2304x1792',
	'1792x2304',
	'1664x2688',
	'2560x1792',
	'1792x2560',
	'2688x1536',
	'1536x2688',
]);
const legacyRaster = z.enum([
	'1024x1024',
	'2048x1024',
	'1024x2048',
	'1536x1024',
	'1024x1536',
	'1365x1024',
	'1024x1365',
	'1280x1024',
	'1024x1280',
	'1024x1707',
	'1434x1024',
	'1024x1434',
	'1820x1024',
	'1024x1820',
]);
const model = z.enum([
	'recraftv4_styles',
	'recraftv4_styles_pro',
	'recraftv4_1',
	'recraftv4_1_vector',
	'recraftv4_1_pro',
	'recraftv4_1_pro_vector',
	'recraftv4',
	'recraftv4_vector',
	'recraftv4_pro',
	'recraftv4_pro_vector',
	'recraftv3',
	'recraftv3_vector',
	'recraftv2',
	'recraftv2_vector',
	'recraftv4_1_flash_v2',
]);
// One enum exposes the choices to schema inspection. The refinement below
// still restricts pixel dimensions to the selected model.
const generationSize = z.enum({
	...size.enum,
	...raster1K.enum,
	...raster2K.enum,
	...legacyRaster.enum,
});
const generate = z
	.strictObject({
		model,
		prompt: text.max(10000),
		size: generationSize.optional(),
		n,
		random_seed: z.int().optional(),
		style_id: z.uuid().optional(),
		image_format: format,
		...output,
	})
	.refine((a) => !/^recraftv[23]/.test(a.model) || a.prompt.length <= 1000)
	.refine((a) => !(a.style_id && a.model === 'recraftv4_1_flash_v2'))
	.refine(
		({ model, style_id }) =>
			!model.startsWith('recraftv4_styles') || !!style_id,
		{
			path: ['style_id'],
			message: 'Supply the style ID created with this model',
		},
	)
	.refine(
		({ model, size: requested }) => {
			if (!requested || requested.includes(':')) return true;
			if (model.endsWith('_vector')) return false;
			const allowed = /^recraftv[23]$/.test(model)
				? legacyRaster
				: model.endsWith('_pro')
					? raster2K
					: raster1K;
			return allowed.safeParse(requested).success;
		},
		{
			path: ['size'],
			message: 'Choose a supported aspect ratio or a pixel size for this model',
		},
	);

const operations = {
	'account.balance': operation(
		'Read the API unit balance.',
		'read',
		z.strictObject({}),
		z.object({ credits: z.number() }),
		(a) => ({ path: '/v1/users/me' }),
	),
	'prompts.enhance': operation(
		'Expand an image prompt. Spends API units.',
		'destructive',
		z.strictObject({ prompt: text.max(2000), zdr: z.boolean().optional() }),
		z.object({ enhanced_prompt: text }),
		(a) => ({ path: '/v1/prompts/enhance', method: 'POST', body: a }),
	),
	'styles.create': operation(
		'Create a reusable style from reference images. Spends API units.',
		'destructive',
		z.strictObject({
			image_urls: z.array(url).min(1).max(10),
			model: z.enum([
				'recraftv4_styles',
				'recraftv4_styles_pro',
				'recraftv4_1',
				'recraftv4',
			]),
			match: z.enum(['flexible', 'precise']).optional(),
		}),
		z.object({ id: text, ...cost }),
		(a) => ({ path: '/v1/styles', method: 'POST', body: a }),
	),
	'images.vectorize': operation(
		'Convert a raster image to SVG. Spends API units.',
		'destructive',
		z.strictObject({
			...source,
			version: z.enum(['v1', 'v1_pro']).optional(),
			shape_stacking: z.enum(['hierarchical', 'cut_out']).optional(),
		}),
		single,
		(a) => ({ path: '/v1/images/vectorize', method: 'POST', body: a }),
	),
	'images.removeBackground': operation(
		'Make the background transparent. Spends API units.',
		'destructive',
		z.strictObject({ ...source, image_format: format }),
		single,
		(a) => ({ path: '/v1/images/removeBackground', method: 'POST', body: a }),
	),
	'images.crispUpscale': operation(
		'Increase resolution while preserving image content. Spends API units.',
		'destructive',
		z.strictObject({ ...source, image_format: format }),
		single,
		(a) => ({ path: '/v1/images/crispUpscale', method: 'POST', body: a }),
	),
	'images.creativeUpscale': operation(
		'Upscale and regenerate detail. Spends API units.',
		'destructive',
		z.strictObject({ ...source, image_format: format }),
		single,
		(a) => ({ path: '/v1/images/creativeUpscale', method: 'POST', body: a }),
	),
	'images.enhance': operation(
		'Sharpen textures with V4.1 Pro. Spends API units.',
		'destructive',
		z.strictObject({
			...source,
			refinement: z.enum(['moderate', 'subtle']).optional(),
		}),
		single,
		(a) => ({ path: '/v1/images/enhance', method: 'POST', body: a }),
	),
	'images.eraseRegion': operation(
		'Erase a masked region. Spends API units.',
		'destructive',
		z.strictObject({ ...source, mask_url: url }),
		single,
		(a) => ({ path: '/v1/images/eraseRegion', method: 'POST', body: a }),
	),
	'images.inpaint': operation(
		'Regenerate the masked region. Spends API units.',
		'destructive',
		z.strictObject({ ...edit, mask_url: url }),
		batch,
		(a) => ({ path: '/v1/images/inpaint', method: 'POST', body: a }),
	),
	'images.outpaint': operation(
		'Extend the image to a new aspect ratio. Spends API units.',
		'destructive',
		z.strictObject({ ...edit, size }),
		batch,
		(a) => ({ path: '/v1/images/outpaint', method: 'POST', body: a }),
	),
	'images.replaceBackground': operation(
		'Replace the background from a prompt. Spends API units.',
		'destructive',
		z.strictObject({ ...edit }),
		batch,
		(a) => ({ path: '/v1/images/replaceBackground', method: 'POST', body: a }),
	),
	'images.generateBackground': operation(
		'Generate the masked background. Spends API units.',
		'destructive',
		z.strictObject({ ...edit, mask_url: url }),
		batch,
		(a) => ({ path: '/v1/images/generateBackground', method: 'POST', body: a }),
	),
	'images.variations': operation(
		'Remix an image without a prompt. Spends API units.',
		'destructive',
		z.strictObject({ ...source, size, n, random_seed: z.int().optional() }),
		batch,
		(a) => ({ path: '/v1/images/variateImage', method: 'POST', body: a }),
	),
	'images.transform': operation(
		'Generate from a reference image and prompt. Spends API units.',
		'destructive',
		z.strictObject({
			...source,
			model: z.enum(['recraftv4_1', 'recraftv4']),
			prompt: text.max(10000),
			strength: z.number().min(0).max(1),
			n,
		}),
		batch,
		(a) => ({ path: '/v1/images/imageToImage', method: 'POST', body: a }),
	),
	'images.generate': operation(
		'Generate up to six images from a prompt. Spends API units.',
		'destructive',
		generate,
		batch,
		(a) => ({ path: '/v1/images/generations', method: 'POST', body: a }),
	),
};
export const recraftEndpoints = {
	account: { balance: operations['account.balance'].endpoint },
	prompts: { enhance: operations['prompts.enhance'].endpoint },
	styles: { create: operations['styles.create'].endpoint },
	images: {
		vectorize: operations['images.vectorize'].endpoint,
		removeBackground: operations['images.removeBackground'].endpoint,
		crispUpscale: operations['images.crispUpscale'].endpoint,
		creativeUpscale: operations['images.creativeUpscale'].endpoint,
		enhance: operations['images.enhance'].endpoint,
		eraseRegion: operations['images.eraseRegion'].endpoint,
		inpaint: operations['images.inpaint'].endpoint,
		outpaint: operations['images.outpaint'].endpoint,
		replaceBackground: operations['images.replaceBackground'].endpoint,
		generateBackground: operations['images.generateBackground'].endpoint,
		variations: operations['images.variations'].endpoint,
		transform: operations['images.transform'].endpoint,
		generate: operations['images.generate'].endpoint,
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
export const recraftEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const recraftEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const recraftEndpointInputSchemas = project('input');
export const recraftEndpointOutputSchemas = project('output');
