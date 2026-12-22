import { z } from 'zod';
import type {
	SophosCentralOpenApiSchema,
	SophosCentralOperationDefinition,
} from './manifest';
import { sophoscentralDefinitions, sophoscentralOperations } from './manifest';

const operations = new Map(
	sophoscentralOperations.map((operation) => [operation.id, operation]),
);
const inputCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputCache = new Map<string, z.ZodType>();
const providerCache = new Map<string, z.ZodType>();
const definitions = new Map<string, z.ZodType>();
const accepted = z.strictObject({
	ok: z.literal(true),
	status: z.number().int().min(200).max(299),
});

function record(value: unknown): SophosCentralOpenApiSchema {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as SophosCentralOpenApiSchema)
		: {};
}

function compile(node: SophosCentralOpenApiSchema, input: boolean): z.ZodType {
	if (typeof node.$ref === 'string') {
		const name = node.$ref;
		const definition = sophoscentralDefinitions[name];
		if (!definition) throw new Error(`Unknown SophosCentral schema ${name}`);
		if (input) return compile(definition, true);
		const cached = definitions.get(name);
		if (cached) return cached;
		const schema = z.lazy(() => compile(definition, false));
		definitions.set(name, schema);
		return schema;
	}
	if (Array.isArray(node.allOf)) {
		const merged = node.allOf.reduce<Record<string, unknown>>(
			(fields, part) => {
				const schema = record(part);
				const child =
					typeof schema.$ref === 'string'
						? record(sophoscentralDefinitions[schema.$ref])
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
			const extra = node.additionalProperties;
			if (
				Object.keys(record(node.properties)).length === 0 &&
				(extra === true || (typeof extra === 'object' && extra !== null))
			) {
				// A map keyed by the caller, such as policy settings by setting key.
				schema = z.record(
					z.string(),
					extra === true ? z.unknown() : compile(record(extra), input),
				);
				break;
			}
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
			// Output schemas project reviewed fields. Newly added provider fields cannot carry secrets through,
			// except where the spec declares the object open (`additionalProperties: true`), such as the
			// free-form property descriptions in policy setting metadata.
			schema = input
				? z.strictObject(shape)
				: extra === true
					? z.looseObject(shape)
					: z.object(shape);
			break;
		}
		case 'array': {
			const items = z.array(compile(record(node.items), input));
			let bounded = items;
			if (input && typeof node.minItems === 'number')
				bounded = bounded.min(node.minItems);
			if (input && typeof node.maxItems === 'number')
				bounded = bounded.max(node.maxItems);
			schema =
				input && node.uniqueItems === true
					? bounded.refine(
							(list) =>
								new Set(list.map((item) => JSON.stringify(item))).size ===
								list.length,
							'Items must be unique',
						)
					: bounded;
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
			// An untyped input (a policy setting value) must survive JSON encoding unchanged:
			// z.json() rejects NaN, Infinity, undefined and other values JSON would alter or drop.
			schema = input ? z.json() : z.unknown();
	}
	if (node.nullable === true) schema = schema.nullable();
	return typeof node.description === 'string'
		? schema.describe(node.description)
		: schema;
}

export function sophoscentralOperationFor(
	id: string,
): SophosCentralOperationDefinition {
	const operation = operations.get(id);
	if (!operation) throw new Error(`Unknown SophosCentral operation ${id}`);
	return operation;
}

export function getSophosCentralInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	const cached = inputCache.get(id);
	if (cached) return cached;
	const schema = compile(
		sophoscentralOperationFor(id).input,
		true,
	) as z.ZodType<Record<string, unknown>>;
	inputCache.set(id, schema);
	return schema;
}

export function getSophosCentralProviderSchema(
	operation: SophosCentralOperationDefinition,
): z.ZodType {
	const cached = providerCache.get(operation.id);
	if (cached) return cached;
	const schema = compile(record(operation.output), false);
	providerCache.set(operation.id, schema);
	return schema;
}

export function getSophosCentralOutputSchema(id: string): z.ZodType {
	const cached = outputCache.get(id);
	if (cached) return cached;
	const operation = sophoscentralOperationFor(id);
	const schema =
		operation.response === 'empty'
			? accepted
			: z.union([accepted, getSophosCentralProviderSchema(operation)]);
	outputCache.set(id, schema);
	return schema;
}

export function sophoscentralSchemaEntry(id: string) {
	return {
		get input() {
			return getSophosCentralInputSchema(id);
		},
		get output() {
			return getSophosCentralOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const schemas: Record<string, z.ZodType> = {};
	for (const { id } of sophoscentralOperations) {
		Object.defineProperty(schemas, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return schemas;
}

export const sophoscentralInputSchemas = lazyRecord(
	getSophosCentralInputSchema,
);
export const sophoscentralOutputSchemas = lazyRecord(
	getSophosCentralOutputSchema,
);

export function sophoscentralInputFields(id: string) {
	return Object.entries(
		record(sophoscentralOperationFor(id).input.properties),
	).map(([name, property]) => {
		const schema = record(property);
		const location = schema['x-corsair-in'] ?? 'body';
		if (location !== 'path' && location !== 'query' && location !== 'body') {
			throw new Error(`Unsupported SophosCentral parameter location on ${id}`);
		}
		const join = schema['x-corsair-join'];
		return {
			name,
			in: location,
			wire: name,
			join: typeof join === 'string' ? join : undefined,
		};
	});
}

export function maskedIssuePath(
	id: string,
	path: readonly PropertyKey[],
	mode: 'input' | 'output',
): string {
	const operation = sophoscentralOperationFor(id);
	let schema = record(mode === 'input' ? operation.input : operation.output);
	return path
		.map((segment) => {
			if (typeof schema.$ref === 'string')
				schema = record(sophoscentralDefinitions[schema.$ref]);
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
