import { z } from 'zod';
import type { OpenApiSchema } from './manifest';
import { slackOperation } from './manifest';

type Mode = 'input' | 'output';

const inputSchemaCache = new Map<string, z.ZodType>();
const outputSchemaCache = new Map<string, z.ZodType>();

function union(options: z.ZodType[]): z.ZodType {
	if (options.length === 0) return z.never();
	if (options.length === 1 && options[0]) return options[0];
	return z.union(options as [z.ZodType, z.ZodType, ...z.ZodType[]]);
}

function build(schema: OpenApiSchema, mode: Mode): z.ZodType {
	if (schema.anyOf) {
		return union(schema.anyOf.map((part) => fromOpenApi(part, mode)));
	}
	if (schema.enum?.length) {
		const known = z.enum(schema.enum as [string, ...string[]]);
		// Slack adds values without notice: an unknown one must not fail a read.
		return mode === 'output' ? z.union([known, z.string()]) : known;
	}
	// Slack's examples and live responses disagree on numbers vs strings
	// (post_at is a number live, a string in the docs): outputs take either.
	if (
		mode === 'output' &&
		(schema.type === 'string' || schema.type === 'number')
	)
		return z.union([z.string(), z.number()]);
	if (schema.type === 'integer') return z.int();
	if (schema.type === 'number') return z.number();
	if (schema.type === 'string') return z.string();
	if (schema.type === 'boolean') return z.boolean();
	if (schema.type === 'array') {
		const item = schema.items ? fromOpenApi(schema.items, mode) : z.unknown();
		return z.array(mode === 'output' ? item.nullable() : item);
	}
	if (schema.type === 'object' || schema.properties) {
		const required = new Set(schema.required);
		const shape = Object.fromEntries(
			Object.entries(schema.properties ?? {}).map(([key, value]) => {
				let field = fromOpenApi(value, mode);
				// Docs examples show one case; any output field may be missing.
				if (mode === 'output' && key !== 'ok') field = field.nullish();
				else if (mode === 'input' && !required.has(key))
					field = field.optional();
				if (value.description) field = field.describe(value.description);
				return [key, field];
			}),
		);
		const extra = schema.additionalProperties;
		if (extra && typeof extra === 'object') {
			return z.object(shape).catchall(fromOpenApi(extra, mode));
		}
		return extra === false ? z.strictObject(shape) : z.looseObject(shape);
	}
	return z.unknown();
}

export function fromOpenApi(schema: OpenApiSchema, mode: Mode): z.ZodType {
	const result = build(schema, mode);
	return schema.description ? result.describe(schema.description) : result;
}

export function inputSchema(id: string): z.ZodType {
	const cached = inputSchemaCache.get(id);
	if (cached) return cached;
	const schema = fromOpenApi(
		{ ...slackOperation(id).input, additionalProperties: false },
		'input',
	);
	inputSchemaCache.set(id, schema);
	return schema;
}

export function outputSchema(id: string): z.ZodType {
	const cached = outputSchemaCache.get(id);
	if (cached) return cached;
	const schema = fromOpenApi(slackOperation(id).output, 'output');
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
