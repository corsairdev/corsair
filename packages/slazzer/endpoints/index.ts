import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { imageType, send } from '../client';
import type { SlazzerContext } from '../index';

function operation<
	// Constrain the parsed input to an object while preserving each schema’s own field types.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		SlazzerContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys'
					? 'unknown fields'
					: 'invalid value';
			throw new Error(
				`Invalid Slazzer ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Slazzer ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: 'destructive' as const,
	};
}

const source = z.url({ protocol: /^https$/ }).refine((value) => {
	if (!URL.canParse(value)) return false;
	const url = new URL(value);
	return !url.username && !url.password;
});
const file = z
	.base64()
	.min(12)
	.max(48 * 1024 * 1024)
	.refine((value) => imageType(Buffer.from(value, 'base64')) !== undefined);
// Studio submits an empty string when a user clears an optional field.
// Treat only that exact value as absent and validate every nonempty entry.
function optionalField(schema: z.ZodType<string, string>) {
	return z
		.string()
		.transform((value) => (value === '' ? undefined : value))
		.pipe(schema.optional())
		.optional();
}
const cutout = {
	preview: z.boolean().optional(),
	crop: z.boolean().optional(),
	channel: z.enum(['rgba', 'alpha']).optional(),
	bg_color_code: optionalField(z.string().regex(/^#[0-9A-Fa-f]{6}$/)),
	bg_image_url: optionalField(source),
};
const output = z.object({
	base64: z.base64().min(12),
	mediaType: z.enum(['image/png', 'image/jpeg']),
});

// Studio needs one object shape. Keep the SDK's source choice exclusive too.
const backgroundForm = z
	.strictObject({
		...cutout,
		source_image_url: optionalField(source).describe(
			'HTTPS image URL. Omit when uploading base64.',
		),
		base64: optionalField(file).describe(
			'Base64 image. Omit when supplying a URL.',
		),
	})
	.refine(
		(v) => (v.source_image_url !== undefined) !== (v.base64 !== undefined),
		'Provide one image URL or one base64 upload.',
	)
	.refine((v) => !(v.bg_color_code && v.bg_image_url));
type BackgroundInput = Omit<
	z.input<typeof backgroundForm>,
	'source_image_url' | 'base64'
> &
	(
		| { source_image_url: string; base64?: never }
		| { base64: string; source_image_url?: never }
	);
// The refinement enforces the exclusive choice at runtime. Zod does not narrow the input type of refinements.
const backgroundInput = backgroundForm as z.ZodType<
	BackgroundInput,
	BackgroundInput
>;

const operations = {
	'images.removeBackground': operation(
		'images.removeBackground',
		'POST',
		'/v2.0/remove_image_background',
		backgroundInput,
		output,
		'Spend credits to remove or replace the background or extract an alpha mask.',
	),
	'images.enhance': operation(
		'images.enhance',
		'POST',
		'/v2.0/color_enhance',
		z.strictObject({ base64: file }),
		output,
		'Spend credits to enhance color and contrast.',
	),
	'images.upscale': operation(
		'images.upscale',
		'POST',
		'/v2.0/upscale',
		z.strictObject({
			base64: file,
			scale: z.union([z.literal(2), z.literal(4)]).optional(),
		}),
		output,
		'Spend credits to enlarge a photo by two or four times.',
	),
	'images.colorize': operation(
		'images.colorize',
		'POST',
		'/v2.0/de-oldify',
		z.strictObject({
			base64: file,
			render_factor: z.int().min(7).max(40).optional(),
		}),
		output,
		'Spend credits to add color to a black and white photo.',
	),
};
export const slazzerEndpoints = {
	images: {
		removeBackground: operations['images.removeBackground'].endpoint,
		enhance: operations['images.enhance'].endpoint,
		upscale: operations['images.upscale'].endpoint,
		colorize: operations['images.colorize'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between each operation ID and its value.
// All three projections below preserve every ID and select fields from that same entry.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const slazzerEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const slazzerEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const slazzerEndpointInputSchemas = project('input');
export const slazzerEndpointOutputSchemas = project('output');
