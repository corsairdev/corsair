import { z } from 'zod';
import type {
	AutodeskOpenApiSchema,
	AutodeskOperationDefinition,
} from './manifest';
import { autodeskDefinitions, autodeskOperations } from './manifest';

const operations = new Map(
	autodeskOperations.map((operation) => [operation.id, operation]),
);
const inputCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputCache = new Map<string, z.ZodType>();
const providerCache = new Map<string, z.ZodType>();
const definitions = new Map<string, z.ZodType>();
const accepted = z.strictObject({
	ok: z.literal(true),
	status: z.number().int().min(200).max(299),
});

function record(value: unknown): AutodeskOpenApiSchema {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as AutodeskOpenApiSchema)
		: {};
}

function compile(node: AutodeskOpenApiSchema, input: boolean): z.ZodType {
	if (typeof node.$ref === 'string') {
		const name = node.$ref;
		const definition = autodeskDefinitions[name];
		if (!definition) throw new Error(`Unknown Autodesk schema ${name}`);
		if (input) return compile(definition, true);
		const cached = definitions.get(name);
		if (cached) return cached;
		const schema = z.lazy(() => compile(definition, false));
		definitions.set(name, schema);
		return schema;
	}
	if (Array.isArray(node.oneOf) && node.oneOf.length) {
		return z.union(node.oneOf.map((member) => compile(record(member), input)));
	}
	if (Array.isArray(node.allOf)) {
		const merged = node.allOf.reduce<Record<string, unknown>>(
			(fields, part) => {
				const schema = record(part);
				const child =
					typeof schema.$ref === 'string'
						? record(autodeskDefinitions[schema.$ref])
						: schema;
				return { ...fields, ...record(child.properties) };
			},
			record(node.properties),
		);
		return compile(
			{ ...node, type: 'object', allOf: undefined, properties: merged },
			input,
		);
	}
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
							: required.has(name)
								? value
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
			schema = choices.length ? z.enum(choices) : text;
			if (input && node.format === 'date') schema = z.iso.date();
			if (input && node.format === 'date-time')
				schema = z.iso.datetime({ offset: true });
			if (input && node.format === 'uri') schema = z.url();
			if (input && node.format === 'email') schema = z.email();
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
			if (input && typeof node.maximum === 'number')
				number = number.max(node.maximum);
			schema = number;
			break;
		}
		case 'boolean':
			schema = z.boolean();
			break;
		default:
			schema = z.unknown();
	}
	if (node.nullable === true) schema = schema.nullable();
	return typeof node.description === 'string'
		? schema.describe(node.description)
		: schema;
}

export function autodeskOperationFor(id: string): AutodeskOperationDefinition {
	const operation = operations.get(id);
	if (!operation) throw new Error(`Unknown Autodesk operation ${id}`);
	return operation;
}

export function getAutodeskInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	const cached = inputCache.get(id);
	if (cached) return cached;
	const schema = compile(autodeskOperationFor(id).input, true) as z.ZodType<
		Record<string, unknown>
	>;
	inputCache.set(id, schema);
	return schema;
}

export function getAutodeskProviderSchema(
	operation: AutodeskOperationDefinition,
): z.ZodType {
	const cached = providerCache.get(operation.id);
	if (cached) return cached;
	const schema = compile(record(operation.output), false);
	providerCache.set(operation.id, schema);
	return schema;
}

export function getAutodeskOutputSchema(id: string): z.ZodType {
	const cached = outputCache.get(id);
	if (cached) return cached;
	const operation = autodeskOperationFor(id);
	const schema =
		operation.response === 'empty'
			? accepted
			: z.union([accepted, getAutodeskProviderSchema(operation)]);
	outputCache.set(id, schema);
	return schema;
}

export function autodeskSchemaEntry(id: string) {
	return {
		get input() {
			return getAutodeskInputSchema(id);
		},
		get output() {
			return getAutodeskOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const schemas: Record<string, z.ZodType> = {};
	for (const { id } of autodeskOperations) {
		Object.defineProperty(schemas, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return schemas;
}

export const autodeskInputSchemas = lazyRecord(getAutodeskInputSchema);
export const autodeskOutputSchemas = lazyRecord(getAutodeskOutputSchema);

export function autodeskInputFields(id: string) {
	return Object.entries(record(autodeskOperationFor(id).input.properties)).map(
		([name, property]) => {
			const schema = record(property);
			const location = schema['x-corsair-in'] ?? 'body';
			if (location !== 'path' && location !== 'query' && location !== 'body') {
				throw new Error(`Unsupported Autodesk parameter location on ${id}`);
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
	const operation = autodeskOperationFor(id);
	let schema = record(mode === 'input' ? operation.input : operation.output);
	return path
		.map((segment) => {
			if (typeof schema.$ref === 'string')
				schema = record(autodeskDefinitions[schema.$ref]);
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
