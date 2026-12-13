import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { NumverifyContext } from '../index';

function operation<
	// Constrain the parsed input to an object while preserving each schema’s own field types.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		NumverifyContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid Numverify ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Numverify ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const code = z.string().regex(/^[A-Z]{2}$/);
const phone = z
	.strictObject({
		number: z
			.string()
			.trim()
			.regex(/^\+?\d{1,15}$/),
		country_code: code.optional(),
	})
	.refine(
		(value) => !value.country_code || !value.number.startsWith('+'),
		'Omit country_code for international numbers',
	);
const info = {
	number: z.string(),
	local_format: z.string().nullish(),
	international_format: z.string().nullish(),
	country_prefix: z.string().nullish(),
	country_code: z.string().nullish(),
	country_name: z.string().nullish(),
	location: z.string().nullish(),
	carrier: z.string().nullish(),
	line_type: z.string().nullish(),
};
const result = z.discriminatedUnion('valid', [
	z.object({ ...info, valid: z.literal(true), number: z.string().min(1) }),
	z.object({ ...info, valid: z.literal(false), number: z.string().nullish() }),
]);
const directory = z
	.record(
		code,
		z.object({
			country_name: z.string().min(1),
			dialling_code: z.string().min(1),
		}),
	)
	.refine((x) => Object.keys(x).length > 0);

const operations = {
	'countries.list': operation(
		'countries.list',
		'GET',
		'/api/countries',
		z.strictObject({}),
		directory,
		'List country names and calling prefixes by ISO code.',
	),
	'numbers.validate': operation(
		'numbers.validate',
		'GET',
		'/api/validate',
		phone,
		result,
		'Check the number format and read available location, carrier and line type details.',
	),
};
export const numverifyEndpoints = {
	countries: { list: operations['countries.list'].endpoint },
	numbers: { validate: operations['numbers.validate'].endpoint },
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
export const numverifyEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const numverifyEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const numverifyEndpointInputSchemas = project('input');
export const numverifyEndpointOutputSchemas = project('output');
