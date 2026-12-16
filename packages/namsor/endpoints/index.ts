import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestFields } from '../client';
import { send } from '../client';
import type { NamsorContext } from '../index';

function operation<I extends z.ZodType<RequestFields>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		NamsorContext,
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
				`Invalid Namsor ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Namsor ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['names.splitBatch', 'names.splitGeoBatch'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const fullName = z
	.string()
	.trim()
	.min(1)
	.refine(
		(value) => value !== '.' && value !== '..' && !/[\\/\x00-\x1f]/.test(value),
		'Expected a full name',
	);
const country = z.string().regex(/^[A-Z]{2}$/);
const entry = z.strictObject({
	id: z.string().regex(/\S/).optional(),
	name: fullName,
});
const text = z.string().nullish();
const result = z.object({
	name: z.string().min(1),
	id: text,
	script: text,
	nameParserType: text,
	nameParserTypeAlt: text,
	firstLastName: z.object({
		firstName: z.string().nullable(),
		lastName: z.string().nullable(),
		script: text,
		id: text,
	}),
	score: z.number().nullish(),
});
const batch = z.object({ personalNames: z.array(result).min(1).max(100) });

const operations = {
	'service.version': operation(
		'service.version',
		'GET',
		'/NamSorAPIv2/api2/json/softwareVersion',
		z.strictObject({}),
		z.object({
			softwareNameAndVersion: z.string().min(1),
			softwareVersion: z.array(z.int()).min(1),
		}),
		'Read the current Namsor software version.',
	),
	'names.split': operation(
		'names.split',
		'GET',
		'/NamSorAPIv2/api2/json/parseName/{name}',
		z.strictObject({ name: fullName }),
		result,
		'Parse a full name for one credit.',
	),
	'names.splitBatch': operation(
		'names.splitBatch',
		'POST',
		'/NamSorAPIv2/api2/json/parseNameBatch',
		z.strictObject({ personalNames: z.array(entry).min(1).max(100) }),
		batch,
		'Parse up to 100 names for one credit each. Requires approval in the default cautious mode.',
	),
	'names.splitGeo': operation(
		'names.splitGeo',
		'GET',
		'/NamSorAPIv2/api2/json/parseName/{name}/{countryIso2}',
		z.strictObject({ name: fullName, countryIso2: country }),
		result,
		'Parse a full name with country context for one credit.',
	),
	'names.splitGeoBatch': operation(
		'names.splitGeoBatch',
		'POST',
		'/NamSorAPIv2/api2/json/parseNameGeoBatch',
		z.strictObject({
			personalNames: z
				.array(entry.extend({ countryIso2: country }))
				.min(1)
				.max(100),
		}),
		batch,
		'Parse up to 100 names with country context for one credit each. Requires approval in the default cautious mode.',
	),
};
export const namsorEndpoints = {
	service: { version: operations['service.version'].endpoint },
	names: {
		split: operations['names.split'].endpoint,
		splitBatch: operations['names.splitBatch'].endpoint,
		splitGeo: operations['names.splitGeo'].endpoint,
		splitGeoBatch: operations['names.splitGeoBatch'].endpoint,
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
export const namsorEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// fromEntries erases per-ID types. Each ID retains its own risk and description.
export const namsorEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const namsorEndpointInputSchemas = project('input');
export const namsorEndpointOutputSchemas = project('output');
