import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import type { Shape } from './discovery';
import { discovery, operationIds } from './discovery';
import type { endpoints } from './index';
import type { OperationId } from './types';

type Direction = 'input' | 'output';
const definitionCache = {
	input: new Map<string, z.ZodType>(),
	output: new Map<string, z.ZodType>(),
};

/**
 * A Discovery definition's schema, built once per direction. A reference back
 * to a definition still being built (a recursive type) is lazy; every other
 * reference is the schema itself, so tools that walk the schema (Studio's
 * input form) see its fields.
 */
function definitionSchema(
	ref: string,
	direction: Direction,
	building: readonly string[],
): z.ZodType {
	const cache = definitionCache[direction];
	const cached = cache.get(ref);
	if (cached) return cached;
	if (building.includes(ref)) {
		return z.lazy(() => definitionSchema(ref, direction, []));
	}
	const definitions =
		direction === 'input'
			? discovery.inputDefinitions
			: discovery.outputDefinitions;
	const definition = definitions[ref];
	if (!definition)
		throw new Error(`Missing Google Discovery definition ${ref}`);
	const schema = build(definition, direction, [...building, ref]);
	cache.set(ref, schema);
	return schema;
}

function build(
	shape: Shape,
	direction: Direction,
	building: readonly string[] = [],
): z.ZodType {
	const input = direction === 'input';
	if (shape.ref) return definitionSchema(shape.ref, direction, building);
	if (input && shape.enum?.length) return z.enum(shape.enum);
	switch (shape.type) {
		case 'boolean':
			return z.boolean();
		case 'string': {
			let value = z.string();
			if (!input) return value;
			if (shape.minLength !== undefined) value = value.min(shape.minLength);
			if (shape.maxLength !== undefined) value = value.max(shape.maxLength);
			if (shape.pattern) value = value.regex(new RegExp(shape.pattern));
			if (shape.format === 'int64' || shape.format === 'uint64') {
				const signed = shape.format === 'int64';
				return value.refine(
					(text) => {
						if (!(signed ? /^-?\d+$/ : /^\d+$/).test(text)) return false;
						const number = BigInt(text);
						return signed
							? number >= -(2n ** 63n) && number < 2n ** 63n
							: number < 2n ** 64n;
					},
					{ message: `Expected a decimal ${shape.format}` },
				);
			}
			if (shape.format === 'byte')
				return value.refine(
					(text) =>
						/^(?:[A-Za-z0-9+/]+|[A-Za-z0-9_-]+)={0,2}$/.test(text) &&
						Buffer.from(text, 'base64')
							.toString('base64')
							.replace(/=+$/, '') ===
							text.replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '') &&
						(!text.endsWith('=') || text.length % 4 === 0),
					{ message: 'Expected base64-encoded bytes' },
				);
			return value;
		}
		case 'integer':
		case 'number': {
			let value = z.number();
			if (input && shape.type === 'integer') value = value.int();
			if (input && shape.format === 'int32')
				value = value.min(-2147483648).max(2147483647);
			if (input && shape.format === 'uint32')
				value = value.min(0).max(4294967295);
			if (input && shape.minimum !== undefined)
				value = shape.exclusiveBounds
					? value.gt(Number(shape.minimum))
					: value.min(Number(shape.minimum));
			if (input && shape.maximum !== undefined)
				value = shape.exclusiveBounds
					? value.lt(Number(shape.maximum))
					: value.max(Number(shape.maximum));
			return value;
		}
		case 'array': {
			const item = build(shape.items ?? {}, direction, building);
			let array = z.array(input ? item : item.nullable());
			if (input && shape.minItems !== undefined)
				array = array.min(shape.minItems);
			if (input && shape.maxItems !== undefined)
				array = array.max(shape.maxItems);
			return input && shape.uniqueItems
				? array.refine((items) => new Set(items).size === items.length, {
						message: 'Expected distinct items',
					})
				: array;
		}
		case 'object': {
			const fields = Object.fromEntries(
				Object.entries(shape.properties ?? {}).map(([key, property]) => {
					const schema = build(property, direction, building);
					return [
						key,
						input
							? shape.required?.includes(key)
								? schema
								: schema.optional()
							: schema.nullish(),
					];
				}),
			);
			if (typeof shape.additionalProperties === 'object') {
				const additional = build(
					shape.additionalProperties,
					direction,
					building,
				);
				return z
					.object(fields)
					.catchall(input ? additional : additional.nullable());
			}
			if (!input || shape.additionalProperties) return z.looseObject(fields);
			// Discovery represents google.protobuf.Struct as an object with no fields.
			if (!shape.properties && shape.additionalProperties !== false)
				return z.looseObject(fields);
			const object = z.strictObject(fields);
			const groups = shape.oneOf;
			const checked = groups
				? object.superRefine((args, ctx) => {
						for (const group of groups) {
							if (group.filter((key) => args[key] !== undefined).length !== 1) {
								ctx.addIssue({
									code: 'custom',
									message: `Choose exactly one of ${group.join(', ')}`,
								});
							}
						}
					})
				: object;
			const stripped = shape.stripFields;
			return stripped
				? checked.transform((value) =>
						Object.fromEntries(
							Object.entries(value).filter(([key]) => !stripped.includes(key)),
						),
					)
				: checked;
		}
		default:
			return z.unknown();
	}
}

const schemas = new Map<OperationId, { input: z.ZodType; output: z.ZodType }>();

export function schemasFor(id: OperationId) {
	const existing = schemas.get(id);
	if (existing) return existing;
	const operation = discovery.operations[id];
	const shape = build(operation.input, 'input');
	const exclusive = operation.exclusiveInput;
	const input = exclusive
		? shape.refine(
				(args) =>
					exclusive.every(
						(group) =>
							group.filter((key) => {
								let value = args;
								for (const field of key.split('.')) {
									value =
										typeof value === 'object' && value !== null
											? (value as Record<string, unknown>)[field]
											: undefined;
								}
								return value !== undefined;
							}).length <= 1,
					),
				{ message: 'Choose at most one field in each exclusive input group.' },
			)
		: shape;
	const outputShape = build(operation.output, 'output');
	const output = operation.download
		? z.object({ base64: z.string(), contentType: z.string().nullable() })
		: operation.empty
			? outputShape
			: outputShape.nullable();
	const entry = { input, output };
	schemas.set(id, entry);
	return entry;
}

const catalog = {};
for (const id of operationIds) {
	Object.defineProperty(catalog, id, {
		enumerable: true,
		get: () => schemasFor(id),
	});
}
// Each descriptor supplies the schemas for the same generated endpoint ID.
export const endpointSchemas = catalog as RequiredPluginEndpointSchemas<
	typeof endpoints
>;

const inputById = {};
const outputById = {};
for (const id of operationIds) {
	Object.defineProperty(inputById, id, {
		enumerable: true,
		get: () => schemasFor(id).input,
	});
	Object.defineProperty(outputById, id, {
		enumerable: true,
		get: () => schemasFor(id).output,
	});
}
export const inputSchemas = inputById as Readonly<
	Record<OperationId, z.ZodType>
>;
export const outputSchemas = outputById as Readonly<
	Record<OperationId, z.ZodType>
>;
