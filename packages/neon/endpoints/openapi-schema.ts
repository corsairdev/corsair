import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type { OpenApiSchema } from './manifest';
import { definition, neonOperationSpec } from './manifest';

type Mode = 'input' | 'output';

/**
 * How many named schemas deep a check follows. Neon's branch, endpoint and auth
 * settings nest; past this depth a named object is accepted as it
 * is: Neon checks what it receives, outputs are only described, and the
 * TypeScript types in generated/operation-types.ts keep every level.
 */
const REF_DEPTH: Record<Mode, number> = { input: 4, output: 3 };
const depth: Record<Mode, number> = { input: 0, output: 0 };

const fileSchema = z.union([FileInputSchema, z.instanceof(Blob)]);
const inputSchemaCache = new Map<string, z.ZodType>();
const outputSchemaCache = new Map<string, z.ZodType>();
const definitions = {
	input: new Map<string, z.ZodType>(),
	output: new Map<string, z.ZodType>(),
};

/** Enums, strings and numbers cost nothing to check at any depth. */
function isScalar(schema: OpenApiSchema): boolean {
	if (schema.enum || schema.const !== undefined) return true;
	if (schema.oneOf || schema.anyOf || schema.allOf || schema.$ref) return false;
	return (
		schema.type === 'string' ||
		schema.type === 'number' ||
		schema.type === 'integer' ||
		schema.type === 'boolean' ||
		schema.type === 'null'
	);
}

function referencedSchema(name: string, mode: Mode): z.ZodType {
	const target = definition(name);
	if (depth[mode] >= REF_DEPTH[mode] && !isScalar(target)) {
		return z
			.unknown()
			.describe(`A Neon ${name} value (see Neon's API reference).`);
	}
	const key = `${name}@${depth[mode]}`;
	let schema = definitions[mode].get(key);
	if (!schema) {
		depth[mode]++;
		try {
			schema = fromOpenApi(target, mode);
		} finally {
			depth[mode]--;
		}
		definitions[mode].set(key, schema);
	}
	return schema;
}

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

function objectSchema(
	schema: OpenApiSchema,
	mode: Mode,
	strict: boolean,
): z.ZodType {
	const required = new Set(schema.required);
	const fields = Object.entries(schema.properties ?? {}).map(([key, value]) => {
		let field = fromOpenApi(value, mode);
		if (mode === 'output') field = field.nullish();
		else if (!required.has(key)) field = field.optional();
		if (value.description) field = field.describe(value.description);
		return [key, field];
	});
	const shape = Object.fromEntries(fields);
	const extra = schema.additionalProperties;
	if (extra && typeof extra === 'object')
		return z.object(shape).catchall(fromOpenApi(extra, mode));
	// The operation's own fields are strict, so a misspelt one is caught, and so
	// is an input object the spec closes (additionalProperties: false). Other
	// nested objects keep fields the description leaves out, for Neon to
	// judge: dropping them would change what the caller asked for.
	const closed = mode === 'input' && schema.additionalProperties === false;
	const object =
		strict || closed ? z.strictObject(shape) : z.looseObject(shape);
	const minimum = schema.minProperties;
	return mode === 'output' || minimum === undefined
		? object
		: object.refine(
				(value) =>
					Object.keys(shape).filter((key) => value[key] !== undefined).length >=
					minimum,
				'Include at least one change',
			);
}

function build(schema: OpenApiSchema, mode: Mode): z.ZodType {
	if (schema.$ref) return referencedSchema(schema.$ref, mode);
	if (schema.enum) {
		if (
			schema.enum.length &&
			schema.enum.every((value) => typeof value === 'string')
		) {
			const known = z.enum(schema.enum);
			// Neon adds values without notice: an unknown one must not fail a read.
			return mode === 'output' ? z.union([known, z.string()]) : known;
		}
		return union(
			schema.enum.map((value) =>
				value === null ? z.null() : z.literal(value),
			),
		);
	}
	if (schema.const !== undefined) return z.literal(schema.const);
	const choices = schema.oneOf ?? schema.anyOf;
	if (choices) {
		const options = union(choices.map((part) => fromOpenApi(part, mode)));
		// A schema can list fields beside its oneOf (a shared base).
		if (!schema.properties) return options;
		return z.intersection(objectSchema(schema, mode, false), options);
	}
	if (schema.allOf) {
		const merged = structure(schema);
		if (merged !== schema) return build(merged, mode);
		const parts = schema.allOf.map((part) => fromOpenApi(part, mode));
		return parts.slice(1).reduce(
			(result, part) => z.intersection(result, part),
			// An empty allOf constrains nothing, so any value (`unknown`) fits.
			parts[0] ?? z.unknown(),
		);
	}
	if (schema.format === 'binary') return fileSchema;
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
		return array;
	}
	if (
		schema.type === 'object' ||
		schema.properties ||
		schema.additionalProperties !== undefined
	) {
		if (!schema.properties && schema.additionalProperties === undefined)
			// `{ type: object }` alone: any object (property maps, metadata).
			return z.record(z.string(), z.unknown());
		return objectSchema(schema, mode, false);
	}
	// OpenAPI {} has no declared value type.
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
	const schema = objectSchema(neonOperationSpec(id).input, 'input', true);
	inputSchemaCache.set(id, schema);
	return schema;
}

export function outputSchema(id: string): z.ZodType {
	const cached = outputSchemaCache.get(id);
	if (cached) return cached;
	const spec = neonOperationSpec(id);
	const schema =
		spec.response === 'file'
			? FileOutputSchema
			: fromOpenApi(spec.output, 'output');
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
