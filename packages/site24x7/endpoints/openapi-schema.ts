import { z } from 'zod';
import type {
	Site24x7OpenApiSchema,
	Site24x7OperationDefinition,
} from './manifest';
import { site24x7Operations } from './manifest';

const operations = new Map(
	site24x7Operations.map((operation) => [operation.id, operation]),
);
const inputCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputCache = new Map<string, z.ZodType>();
const providerCache = new Map<string, z.ZodType>();
const accepted = z.strictObject({
	ok: z.literal(true),
	status: z.number().int().min(200).max(299),
});

function record(value: unknown): Site24x7OpenApiSchema {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Site24x7OpenApiSchema)
		: {};
}

function compile(node: Site24x7OpenApiSchema, input: boolean): z.ZodType {
	let schema: z.ZodType;
	switch (node.type) {
		case 'object': {
			const required = new Set(
				Array.isArray(node.required) ? node.required : [],
			);
			const shape = Object.fromEntries(
				Object.entries(record(node.properties)).map(([name, field]) => {
					const value = compile(record(field), input);
					return [
						name,
						input
							? required.has(name)
								? value
								: value.optional()
							: value.nullish(),
					];
				}),
			);
			// Output schemas project reviewed fields. Newly added provider fields cannot carry secrets through.
			schema = input ? z.strictObject(shape) : z.object(shape);
			break;
		}
		case 'array': {
			const items = z.array(compile(record(node.items), input));
			schema =
				input && typeof node.minItems === 'number'
					? items.min(node.minItems)
					: items;
			break;
		}
		case 'string': {
			let text = z.string();
			if (input && typeof node.minLength === 'number')
				text = text.min(node.minLength);
			if (input && typeof node.maxLength === 'number')
				text = text.max(node.maxLength);
			if (input && typeof node.pattern === 'string')
				text = text.regex(new RegExp(node.pattern));
			const choices = Array.isArray(node.enum)
				? node.enum.filter((item): item is string => typeof item === 'string')
				: [];
			schema = input && choices.length ? z.enum(choices) : text;
			break;
		}
		case 'integer':
		case 'number': {
			if (input && Array.isArray(node.enum) && node.enum.length) {
				schema = z.literal(
					node.enum.filter(
						(value): value is number => typeof value === 'number',
					),
				);
				break;
			}
			let number = z.number();
			if (node.type === 'integer')
				number = input
					? number.int()
					: number.refine(Number.isInteger, 'Expected an integer');
			if (input && typeof node.minimum === 'number')
				number = number.min(node.minimum);
			schema = number;
			break;
		}
		case 'boolean':
			schema = z.boolean();
			break;
		default:
			throw new Error(`Unsupported Site24x7 schema type ${String(node.type)}`);
	}
	if (node.nullable === true) schema = schema.nullable();
	return typeof node.description === 'string'
		? schema.describe(node.description)
		: schema;
}

export function site24x7OperationFor(id: string): Site24x7OperationDefinition {
	const operation = operations.get(id);
	if (!operation) throw new Error(`Unknown Site24x7 operation ${id}`);
	return operation;
}

export function getSite24x7InputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	const cached = inputCache.get(id);
	if (cached) return cached;
	const schema = compile(site24x7OperationFor(id).input, true) as z.ZodType<
		Record<string, unknown>
	>;
	inputCache.set(id, schema);
	return schema;
}

export function getSite24x7ProviderSchema(
	operation: Site24x7OperationDefinition,
): z.ZodType {
	const cached = providerCache.get(operation.id);
	if (cached) return cached;
	const schema = compile(record(operation.output), false);
	providerCache.set(operation.id, schema);
	return schema;
}

export function getSite24x7OutputSchema(id: string): z.ZodType {
	const cached = outputCache.get(id);
	if (cached) return cached;
	const operation = site24x7OperationFor(id);
	const schema =
		operation.response === 'empty'
			? accepted
			: z.union([accepted, getSite24x7ProviderSchema(operation)]);
	outputCache.set(id, schema);
	return schema;
}

export function site24x7SchemaEntry(id: string) {
	return {
		get input() {
			return getSite24x7InputSchema(id);
		},
		get output() {
			return getSite24x7OutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const schemas: Record<string, z.ZodType> = {};
	for (const { id } of site24x7Operations) {
		Object.defineProperty(schemas, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return schemas;
}

export const site24x7InputSchemas = lazyRecord(getSite24x7InputSchema);
export const site24x7OutputSchemas = lazyRecord(getSite24x7OutputSchema);

export function site24x7InputFields(id: string) {
	return Object.entries(record(site24x7OperationFor(id).input.properties)).map(
		([name, property]) => {
			const schema = record(property);
			const location = schema['x-corsair-in'] ?? 'body';
			if (location !== 'path' && location !== 'query' && location !== 'body') {
				throw new Error(`Unsupported Site24x7 parameter location on ${id}`);
			}
			const join = schema['x-corsair-join'];
			return {
				name,
				in: location,
				wire: name,
				join: typeof join === 'string' ? join : undefined,
			};
		},
	);
}

export function maskedIssuePath(
	id: string,
	path: readonly PropertyKey[],
	mode: 'input' | 'output',
): string {
	const operation = site24x7OperationFor(id);
	let schema = record(mode === 'input' ? operation.input : operation.output);
	return path
		.map((segment) => {
			if (typeof segment === 'number') {
				schema = record(schema.items);
				return String(segment);
			}
			const name = String(segment);
			const fields = record(schema.properties);
			schema = record(fields[name]);
			return Object.hasOwn(fields, name) ? name : '<key>';
		})
		.join('.');
}
