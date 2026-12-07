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

function build(shape: Shape, direction: Direction): z.ZodType {
	const input = direction === 'input';
	if (shape.ref) {
		const ref = shape.ref;
		return z.lazy(() => {
			const cache = definitionCache[direction];
			const cached = cache.get(ref);
			if (cached) return cached;
			const definitions = input
				? discovery.inputDefinitions
				: discovery.outputDefinitions;
			const definition = definitions[ref];
			if (!definition)
				throw new Error(`Missing Google Discovery definition ${ref}`);
			const schema = build(definition, direction);
			cache.set(ref, schema);
			return schema;
		});
	}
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
			if (shape.format === 'int64') value = value.regex(/^-?\d+$/);
			if (shape.format === 'uint64') value = value.regex(/^\d+$/);
			if (shape.format === 'byte')
				value = value.regex(/^[A-Za-z\d+/_-]*={0,2}$/);
			return value;
		}
		case 'integer':
		case 'number': {
			let value = z.number();
			if (input && shape.type === 'integer') value = value.int();
			if (input && shape.minimum !== undefined)
				value = value.min(Number(shape.minimum));
			if (input && shape.maximum !== undefined)
				value = value.max(Number(shape.maximum));
			return value;
		}
		case 'array': {
			const item = build(shape.items ?? {}, direction);
			let array = z.array(input ? item : item.nullable());
			if (input && shape.minItems !== undefined)
				array = array.min(shape.minItems);
			if (input && shape.maxItems !== undefined)
				array = array.max(shape.maxItems);
			return array;
		}
		case 'object': {
			const fields = Object.fromEntries(
				Object.entries(shape.properties ?? {}).map(([key, property]) => {
					const schema = build(property, direction);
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
				const additional = build(shape.additionalProperties, direction);
				return z
					.object(fields)
					.catchall(input ? additional : additional.nullable());
			}
			if (!input || shape.additionalProperties) return z.looseObject(fields);
			// Discovery represents google.protobuf.Struct as an object with no fields.
			if (!shape.properties && shape.additionalProperties !== false)
				return z.looseObject(fields);
			return z.strictObject(fields);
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
	const output = operation.empty ? outputShape : outputShape.nullable();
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
