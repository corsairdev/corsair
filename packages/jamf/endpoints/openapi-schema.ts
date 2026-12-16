import { z } from 'zod';
import type { JamfOpenApiSchema, JamfOperationDefinition } from './manifest';
import { jamfDefinitions, jamfOperations } from './manifest';

const operations = new Map(
	jamfOperations.map((operation) => [operation.id, operation]),
);
const inputCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputCache = new Map<string, z.ZodType>();
const providerCache = new Map<string, z.ZodType>();
const definitions = new Map<string, z.ZodType>();
const accepted = z.strictObject({
	ok: z.literal(true),
	status: z.number().int().min(200).max(299),
});

function record(value: unknown): JamfOpenApiSchema {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as JamfOpenApiSchema)
		: {};
}

function compile(node: JamfOpenApiSchema, input: boolean): z.ZodType {
	if (typeof node.$ref === 'string') {
		const name = node.$ref;
		const definition = jamfDefinitions[name];
		if (!definition) throw new Error(`Unknown Jamf schema ${name}`);
		if (input) return compile(definition, true);
		const cached = definitions.get(name);
		if (cached) return cached;
		const schema = z.lazy(() => compile(definition, false));
		definitions.set(name, schema);
		return schema;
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
			throw new Error(`Unsupported Jamf schema type ${String(node.type)}`);
	}
	if (node.nullable === true) schema = schema.nullable();
	return typeof node.description === 'string'
		? schema.describe(node.description)
		: schema;
}

export function jamfOperationFor(id: string): JamfOperationDefinition {
	const operation = operations.get(id);
	if (!operation) throw new Error(`Unknown Jamf operation ${id}`);
	return operation;
}

export function getJamfInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	const cached = inputCache.get(id);
	if (cached) return cached;
	const schema = compile(jamfOperationFor(id).input, true) as z.ZodType<
		Record<string, unknown>
	>;
	inputCache.set(id, schema);
	return schema;
}

export function getJamfProviderSchema(
	operation: JamfOperationDefinition,
): z.ZodType {
	const cached = providerCache.get(operation.id);
	if (cached) return cached;
	const schema = compile(record(operation.output), false);
	providerCache.set(operation.id, schema);
	return schema;
}

export function getJamfOutputSchema(id: string): z.ZodType {
	const cached = outputCache.get(id);
	if (cached) return cached;
	const operation = jamfOperationFor(id);
	const schema =
		operation.response === 'empty'
			? accepted
			: z.union([accepted, getJamfProviderSchema(operation)]);
	outputCache.set(id, schema);
	return schema;
}

export function jamfSchemaEntry(id: string) {
	return {
		get input() {
			return getJamfInputSchema(id);
		},
		get output() {
			return getJamfOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const schemas: Record<string, z.ZodType> = {};
	for (const { id } of jamfOperations) {
		Object.defineProperty(schemas, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return schemas;
}

export const jamfInputSchemas = lazyRecord(getJamfInputSchema);
export const jamfOutputSchemas = lazyRecord(getJamfOutputSchema);

export function jamfInputFields(id: string) {
	return Object.entries(record(jamfOperationFor(id).input.properties)).map(
		([name, property]) => {
			const schema = record(property);
			const location = schema['x-corsair-in'] ?? 'body';
			if (location !== 'path' && location !== 'query' && location !== 'body') {
				throw new Error(`Unsupported Jamf parameter location on ${id}`);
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
	const operation = jamfOperationFor(id);
	let schema = record(mode === 'input' ? operation.input : operation.output);
	return path
		.map((segment) => {
			if (typeof schema.$ref === 'string')
				schema = record(jamfDefinitions[schema.$ref]);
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
