import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type { OpenApiSchema } from './manifest';
import { definition, sentryOperation } from './manifest';

type Mode = 'input' | 'output';

const fileSchema = z.union([FileInputSchema, z.instanceof(Blob)]);
const inputSchemaCache = new Map<string, z.ZodType>();
const outputSchemaCache = new Map<string, z.ZodType>();
const definitions = {
	input: new Map<string, z.ZodType>(),
	output: new Map<string, z.ZodType>(),
};

/**
 * How many references an output schema follows. Sentry's objects nest others
 * several levels down (a workflow's triggers hold condition groups that hold
 * conditions...); following all of them makes the output schemas, and the
 * docs built from them, very large. Past this depth a referenced object is a
 * loose object. Output checks only warn, and the TypeScript types keep every
 * level.
 */
const OUTPUT_REF_DEPTH = 3;
let outputDepth = 0;

function referencedSchema(name: string, mode: Mode): z.ZodType {
	const target = definition(name);
	const isObject = target.type === 'object' || Boolean(target.properties);
	if (mode === 'output' && isObject && outputDepth >= OUTPUT_REF_DEPTH) {
		return z.looseObject({}).describe(target.description ?? `Sentry ${name}`);
	}
	const key = mode === 'output' ? `${name}@${outputDepth}` : name;
	let schema = definitions[mode].get(key);
	if (!schema) {
		// The outer reference is resolved eagerly for tooling. A recursive
		// reference back to the same definition keeps this lazy placeholder.
		definitions[mode].set(
			key,
			z.lazy(() => referencedSchema(name, mode)),
		);
		if (mode === 'output') outputDepth++;
		try {
			schema = fromOpenApi(target, mode);
		} finally {
			if (mode === 'output') outputDepth--;
		}
		definitions[mode].set(key, schema);
	}
	return schema;
}

/** Patterns written for another regex engine are left for Sentry to check. */
function compilePattern(pattern: string): RegExp | undefined {
	try {
		return new RegExp(pattern, 'u');
	} catch {
		return undefined;
	}
}

function union(options: z.ZodType[]): z.ZodType {
	if (options.length === 0) return z.never();
	if (options.length === 1 && options[0]) return options[0];
	return z.union(options as [z.ZodType, z.ZodType, ...z.ZodType[]]);
}

function structure(schema: OpenApiSchema): OpenApiSchema {
	if (schema.$ref) return structure(definition(schema.$ref));
	if (!schema.allOf) return schema;
	const parts = schema.allOf.map(structure);
	if (!parts.every((part) => part.type === 'object' || part.properties)) {
		return schema;
	}
	return {
		type: 'object',
		description: schema.description,
		properties: Object.assign(
			{},
			...parts.map((part) => part.properties),
			schema.properties,
		),
		required: [
			...parts.flatMap((part) => part.required ?? []),
			...(schema.required ?? []),
		],
		additionalProperties:
			schema.additionalProperties ??
			parts.find((part) => part.additionalProperties !== undefined)
				?.additionalProperties,
	};
}

function build(schema: OpenApiSchema, mode: Mode): z.ZodType {
	if (schema.$ref) return referencedSchema(schema.$ref, mode);
	if (schema.enum) {
		const values = schema.enum.filter((value) => value !== null);
		const nullable = values.length !== schema.enum.length;
		let result: z.ZodType;
		if (values.length && values.every((value) => typeof value === 'string')) {
			const known = z.enum(values as [string, ...string[]]);
			// Sentry adds values without notice: an unknown one must not fail a read.
			result = mode === 'output' ? z.union([known, z.string()]) : known;
		} else {
			result = union(values.map((value) => z.literal(value)));
		}
		return nullable ? result.nullable() : result;
	}
	if (schema.const !== undefined) return z.literal(schema.const);
	const choices = schema.oneOf ?? schema.anyOf;
	if (choices) return union(choices.map((part) => fromOpenApi(part, mode)));
	if (schema.allOf) {
		const merged = structure(schema);
		if (merged !== schema) return build(merged, mode);
		const parts = schema.allOf.map((part) => fromOpenApi(part, mode));
		return parts
			.slice(1)
			.reduce(
				(result, part) => z.intersection(result, part),
				parts[0] ?? z.unknown(),
			);
	}
	if (schema.format === 'binary')
		return mode === 'input' ? fileSchema : z.string();
	if (schema.type === 'number' || schema.type === 'integer') {
		let number = schema.type === 'integer' ? z.int() : z.number();
		if (mode === 'input' && schema.minimum !== undefined)
			number = number.min(schema.minimum);
		if (mode === 'input' && schema.maximum !== undefined)
			number = number.max(schema.maximum);
		return number;
	}
	if (schema.type === 'string') {
		let string = z.string();
		if (mode === 'input') {
			if (schema.minLength !== undefined) string = string.min(schema.minLength);
			if (schema.maxLength !== undefined) string = string.max(schema.maxLength);
			const pattern = schema.pattern && compilePattern(schema.pattern);
			if (pattern) string = string.regex(pattern);
		}
		return string;
	}
	if (schema.type === 'boolean') return z.boolean();
	if (schema.type === 'null') return z.null();
	if (schema.type === 'array') {
		const item = fromOpenApi(schema.items ?? {}, mode);
		let array = z.array(mode === 'output' ? item.nullable() : item);
		if (mode === 'input' && schema.minItems !== undefined)
			array = array.min(schema.minItems);
		if (mode === 'input' && schema.maxItems !== undefined)
			array = array.max(schema.maxItems);
		return mode === 'input' && schema.uniqueItems
			? array.refine(
					(values) =>
						new Set(values.map((value) => JSON.stringify(value))).size ===
						values.length,
					'Use distinct items',
				)
			: array;
	}
	if (
		schema.type === 'object' ||
		schema.properties ||
		schema.additionalProperties !== undefined
	) {
		const required = new Set(schema.required);
		const fields = Object.entries(schema.properties ?? {}).map(
			([key, value]) => {
				let field = fromOpenApi(value, mode);
				if (mode === 'output') field = field.nullish();
				else if (!required.has(key)) field = field.optional();
				if (value.description) field = field.describe(value.description);
				return [key, field];
			},
		);
		const shape = Object.fromEntries(fields);
		const extra = schema.additionalProperties;
		if (extra && typeof extra === 'object') {
			const value = fromOpenApi(extra, mode);
			// Sentry leaves map values out as null as often as it leaves out fields.
			return z
				.object(shape)
				.catchall(mode === 'output' ? value.nullable() : value);
		}
		if (mode === 'output') return z.looseObject(shape);
		// Nested request objects keep fields the spec leaves out, for Sentry to
		// judge. Dropping them would change what the caller asked for.
		return extra === false ? z.strictObject(shape) : z.looseObject(shape);
	}
	// OpenAPI {} has no declared value type (for example tag values).
	return z.unknown();
}

export function fromOpenApi(schema: OpenApiSchema, mode: Mode): z.ZodType {
	let result = build(schema, mode);
	if (schema.nullable) result = result.nullable();
	return schema.description ? result.describe(schema.description) : result;
}

export function inputSchema(id: string): z.ZodType {
	const cached = inputSchemaCache.get(id);
	if (cached) return cached;
	const operation = sentryOperation(id);
	const schema = fromOpenApi(
		{ ...operation.input, additionalProperties: false },
		'input',
	);
	inputSchemaCache.set(id, schema);
	return schema;
}

export function outputSchema(id: string): z.ZodType {
	const cached = outputSchemaCache.get(id);
	if (cached) return cached;
	const operation = sentryOperation(id);
	let schema: z.ZodType = operation.output
		? fromOpenApi(operation.output, 'output')
		: z.undefined();
	if (operation.response === 'jsonOrFile')
		schema = z.union([FileOutputSchema, schema]);
	if (operation.output && operation.empty) schema = schema.optional();
	outputSchemaCache.set(id, schema);
	return schema;
}

export function schemaEntry(id: string) {
	return {
		get input() {
			return inputSchema(id);
		},
		get output() {
			return outputSchema(id);
		},
	};
}
