import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestFields } from '../client';
import { send } from '../client';
import type { DeepImageContext } from '../index';

function operation<I extends z.ZodType<RequestFields>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		DeepImageContext,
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
				`Invalid DeepImage ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid DeepImage ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['images.submit', 'images.process'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const size = z.int().positive();
const settings = z
	.strictObject({
		url: z.url({ protocol: /^https$/ }).refine((value) => {
			if (!URL.canParse(value)) return false;
			const source = new URL(value);
			return !source.username && !source.password;
		}),
		width: size.optional(),
		height: size.optional(),
		enhancements: z
			.array(z.enum(['deblur', 'denoise', 'light', 'color', 'white_balance']))
			.min(1)
			.optional(),
		background: z
			.strictObject({
				remove: z.enum(['auto', 'v2', 'human', 'item', 'auto_v2']),
			})
			.optional(),
		output_format: z.enum(['jpeg', 'png', 'webp']).optional(),
	})
	.refine(
		(v) =>
			v.width || v.height || v.enhancements || v.background || v.output_format,
	);
const result = z
	.object({
		job: identifier,
		status: z
			.enum(['received', 'not_started', 'in_progress', 'complete'])
			.optional(),
		result_url: z.url({ protocol: /^https$/ }).nullish(),
	})
	.refine((v) => v.status !== 'complete' || v.result_url);

const operations = {
	'account.credits': operation(
		'account.credits',
		'GET',
		'/rest_api/me',
		z.strictObject({}),
		z.object({ credits: z.int() }),
		'Read the credit balance without returning billing or credential fields.',
	),
	'images.submit': operation(
		'images.submit',
		'POST',
		'/rest_api/process',
		settings,
		z.object({ job: identifier }),
		'Queue an image enhancement or background removal and return a job ID.',
	),
	'images.process': operation(
		'images.process',
		'POST',
		'/rest_api/process_result',
		settings,
		result,
		'Wait up to 25 seconds for processing. Poll with the job ID if still pending.',
	),
	'images.result': operation(
		'images.result',
		'GET',
		'/rest_api/result/{job}',
		z.strictObject({ job: identifier }),
		result,
		'Check a job and retrieve the output URL when complete.',
	),
};
export const deepimageEndpoints = {
	account: { credits: operations['account.credits'].endpoint },
	images: {
		submit: operations['images.submit'].endpoint,
		process: operations['images.process'].endpoint,
		result: operations['images.result'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses the link between each ID and its field type. Every ID
	// appears once and keeps the field from its own operation.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries widens schema pairs to a union. Both schemas come from the
// same operation and we keep its ID unchanged.
export const deepimageEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// fromEntries erases per-ID types. Each ID retains its own risk and description.
export const deepimageEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const deepimageEndpointInputSchemas = project('input');
export const deepimageEndpointOutputSchemas = project('output');
