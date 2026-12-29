import { z } from 'zod';
import { metaSchema } from '../envelope';
import type { OpenApiSchema } from './manifest';
import { definition, operation } from './manifest';

type Mode = 'input' | 'output';

const inputs = new Map<string, z.ZodType>();
const outputs = new Map<string, z.ZodType>();
const shared = new Map<string, z.ZodType>();

/** Responses reuse shapes, and a LinkedIn post can hold another post. */
function sharedSchema(name: string): z.ZodType {
	let schema = shared.get(name);
	if (!schema) {
		shared.set(
			name,
			z.lazy(() => sharedSchema(name)),
		);
		schema = fromOpenApi(definition(name), 'output');
		shared.set(name, schema);
	}
	return schema;
}

function union(options: z.ZodType[]): z.ZodType {
	const [first, second, ...rest] = options;
	if (!first) return z.never();
	return second ? z.union([first, second, ...rest]) : first;
}

function numberSchema(schema: OpenApiSchema, mode: Mode): z.ZodType {
	let number = schema.type === 'integer' ? z.int() : z.number();
	if (mode === 'output') return z.number();
	if (schema.minimum !== undefined)
		number = schema.exclusiveMinimum
			? number.gt(schema.minimum)
			: number.min(schema.minimum);
	if (schema.maximum !== undefined) number = number.max(schema.maximum);
	return number;
}

function stringSchema(schema: OpenApiSchema, mode: Mode): z.ZodType {
	let string = z.string();
	if (mode === 'output') return string;
	if (schema.minLength !== undefined) string = string.min(schema.minLength);
	if (schema.maxLength !== undefined) string = string.max(schema.maxLength);
	if (schema.pattern) string = string.regex(new RegExp(schema.pattern, 'u'));
	return string;
}

function objectSchema(schema: OpenApiSchema, mode: Mode): z.ZodType {
	const required = new Set(schema.required);
	const shape = Object.fromEntries(
		Object.entries(schema.properties ?? {}).map(([key, value]) => {
			// A source that stops sending a field must not break the read.
			let field =
				mode === 'output'
					? build(value, mode).nullish()
					: fromOpenApi(value, mode);
			if (mode === 'input' && !required.has(key)) field = field.optional();
			return [
				key,
				value.description ? field.describe(value.description) : field,
			];
		}),
	);
	const extra = schema.additionalProperties;
	if (extra && typeof extra === 'object')
		return z.object(shape).catchall(fromOpenApi(extra, mode));
	return mode === 'input' && extra === false
		? z.strictObject(shape)
		: z.looseObject(shape);
}

function build(schema: OpenApiSchema, mode: Mode): z.ZodType {
	if (schema.$ref) return sharedSchema(schema.$ref);
	if (schema.enum) {
		const texts = schema.enum.filter((value) => typeof value === 'string');
		if (texts.length === schema.enum.length && texts.length > 0) {
			// Social Fetch adds values over time: a new one must not fail a read.
			return mode === 'output' ? z.string() : z.enum(texts);
		}
		return union(
			schema.enum.map((value) =>
				value === null
					? z.null()
					: mode === 'output' && typeof value === 'string'
						? z.string()
						: z.literal(value),
			),
		);
	}
	if (schema.anyOf)
		return union(schema.anyOf.map((option) => fromOpenApi(option, mode)));
	switch (schema.type) {
		case 'integer':
		case 'number':
			return numberSchema(schema, mode);
		case 'string':
			return stringSchema(schema, mode);
		case 'boolean':
			return z.boolean();
		case 'array': {
			let array = z.array(fromOpenApi(schema.items ?? {}, mode));
			if (mode === 'output') return array;
			if (schema.minItems !== undefined) array = array.min(schema.minItems);
			if (schema.maxItems !== undefined) array = array.max(schema.maxItems);
			return array;
		}
		case 'object':
			return objectSchema(schema, mode);
		default:
			// The vendor leaves these open: scraped values such as structured data and
			// the parameters of the endpoint a job or monitor runs.
			return z.unknown();
	}
}

export function fromOpenApi(schema: OpenApiSchema, mode: Mode): z.ZodType {
	let result = build(schema, mode);
	if (schema.nullable) result = result.nullable();
	return schema.description ? result.describe(schema.description) : result;
}

export function inputSchema(id: string): z.ZodType {
	let schema = inputs.get(id);
	if (!schema) {
		schema = fromOpenApi(
			{ ...operation(id).input, additionalProperties: false },
			'input',
		);
		inputs.set(id, schema);
	}
	return schema;
}

export function outputSchema(id: string): z.ZodType {
	let schema = outputs.get(id);
	if (!schema) {
		schema = z.looseObject({
			data: fromOpenApi(operation(id).output, 'output'),
			meta: metaSchema,
		});
		outputs.set(id, schema);
	}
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
