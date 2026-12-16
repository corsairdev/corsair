import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestFields } from '../client';
import { send } from '../client';
import type { PhotoroomContext } from '../index';

function operation<I extends z.ZodType<RequestFields>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		PhotoroomContext,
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
				`Invalid Photoroom ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Photoroom ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['images.edit'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const plan = z.string().min(1);
const source = z.url({ protocol: /^https$/ }).refine((value) => {
	if (!URL.canParse(value)) return false;
	const url = new URL(value);
	return !url.username && !url.password;
});

const operations = {
	'account.get': operation(
		'account.get',
		'GET',
		'/v2/account',
		z.strictObject({}),
		z.union([
			z.object({
				plan,
				images: z.object({
					available: z.number(),
					subscription: z.number().nonnegative(),
				}),
			}),
			z.object({
				plan,
				balance: z.object({
					amount: z.string(),
					amountHundredths: z.int(),
					currency: z.string().nullable(),
				}),
			}),
		]),
		'Read remaining image edits or an enterprise currency balance.',
	),
	'images.edit': operation(
		'images.edit',
		'GET',
		'/v2/edit',
		z
			.strictObject({
				imageUrl: source,
				removeBackground: z.boolean().optional(),
				'background.color': z
					.string()
					.regex(/^(?:[a-zA-Z]+|[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?)$/)
					.optional(),
				'background.prompt': z.string().trim().min(1).optional(),
				outputSize: z
					.string()
					.regex(/^(auto|[1-9]\d*x[1-9]\d*|originalImage|croppedSubject)$/)
					.optional(),
				padding: z.number().min(0).max(0.49).optional(),
			})
			.refine(
				(v) =>
					!v['background.prompt'] ||
					(!v['background.color'] && v.removeBackground !== false),
			),
		z.object({ pngBase64: z.base64().min(12) }),
		'Spend Plus credits to edit one image and return PNG bytes as base64.',
	),
};
export const photoroomEndpoints = {
	account: { get: operations['account.get'].endpoint },
	images: { edit: operations['images.edit'].endpoint },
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
export const photoroomEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// fromEntries erases per-ID types. Each ID retains its own risk and description.
export const photoroomEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const photoroomEndpointInputSchemas = project('input');
export const photoroomEndpointOutputSchemas = project('output');
