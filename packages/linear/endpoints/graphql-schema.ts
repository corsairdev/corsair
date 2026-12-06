import { z } from 'zod';
import type { LinearJsonSchema, LinearOperation } from './manifest';
import { linearDefinition, linearOperation } from './manifest';

/**
 * Zod schemas for the generated operations, built from the manifest's JSON
 * Schema on first use.
 *
 * `request` checks what a caller sends: required arguments, closed input
 * objects (Linear refuses a field it doesn't know) and closed enums. Linear's
 * filter inputs nest without end (`IssueFilter.and` is a list of
 * `IssueFilter`, `assignee` a `NullableUserFilter` with its own `and`, ...),
 * so only the first level of an argument is spelled out: an input object
 * nested inside another is checked field by field when it holds only scalars
 * and enums (a `StringComparator`), and otherwise passed as a plain object
 * that Linear validates (its GraphQL error names the field). That keeps the
 * schemas, `get_schema` and the docs a readable size.
 *
 * `response` parses what Linear sends: every field optional and nullable,
 * enums open and unknown fields kept, so a field Linear adds or leaves empty
 * doesn't fail a read. Declared types (string, number, list, object) are
 * still checked.
 */
type SchemaMode = 'request' | 'response';

function unionOf(options: z.ZodType[]): z.ZodType {
	const [first, second, ...rest] = options;
	if (!first) return z.never();
	if (!second) return first;
	return z.union([first, second, ...rest]);
}

function withDescription(schema: z.ZodType, value: LinearJsonSchema) {
	return typeof value.description === 'string'
		? schema.describe(value.description)
		: schema;
}

/** An input object with an input object among its fields (a filter, a batch). */
function nestsInputObjects(definition: LinearJsonSchema): boolean {
	for (const property of Object.values(definition.properties ?? {})) {
		const target = property.$ref ?? property.items?.$ref;
		if (target && linearDefinition(target).type === 'object') return true;
	}
	return false;
}

/** References being built right now (conversion is synchronous). */
const building = new Set<string>();

function fromJsonSchema(
	value: LinearJsonSchema | undefined,
	mode: SchemaMode,
	cache: Map<string, z.ZodType>,
	/** How many input objects deep this value sits (requests only). */
	depth: number,
): z.ZodType {
	if (!value || Object.keys(value).length === 0) {
		// `unknown` is necessary because Linear's JSON and JSONObject scalars hold any JSON.
		return z.unknown();
	}
	const strict = mode === 'request';

	if (typeof value.$ref === 'string') {
		const reference = value.$ref;
		const definition = linearDefinition(reference);
		if (
			strict &&
			depth > 0 &&
			definition.type === 'object' &&
			nestsInputObjects(definition)
		) {
			// `unknown` is necessary because Linear validates this nested input itself.
			return (
				z
					// `unknown` because Linear validates this nested input object itself.
					.record(z.string(), z.unknown())
					.describe(
						`A Linear ${reference} object (see Linear's GraphQL schema); Linear checks its fields.`,
					)
			);
		}
		const cacheKey = `${mode}:${reference}`;
		const cached = cache.get(cacheKey);
		if (cached) return withDescription(cached, value);
		if (building.has(cacheKey)) {
			// A type that contains itself: only this inner use is lazy.
			return z.lazy(() => cache.get(cacheKey) ?? z.unknown());
		}
		building.add(cacheKey);
		let schema: z.ZodType;
		try {
			schema = fromJsonSchema(definition, mode, cache, depth);
		} finally {
			building.delete(cacheKey);
		}
		cache.set(cacheKey, schema);
		return withDescription(schema, value);
	}

	if (Array.isArray(value.type)) {
		// Duration is a string or a number of milliseconds; a required JSON
		// argument is any value but null.
		return withDescription(
			unionOf(
				value.type.map((type) =>
					fromJsonSchema(
						{ ...value, type, description: undefined },
						mode,
						cache,
						depth,
					),
				),
			),
			value,
		);
	}

	if (Array.isArray(value.anyOf)) {
		const members = value.anyOf.filter((member) => member.type !== 'null');
		const schema = unionOf(
			members.map((member) => fromJsonSchema(member, mode, cache, depth)),
		);
		return withDescription(
			members.length === value.anyOf.length ? schema : schema.nullable(),
			value,
		);
	}

	let schema: z.ZodType;
	if (Array.isArray(value.enum)) {
		const [first, ...rest] = value.enum;
		// Requests: Linear's values only. Responses: any string, so a value
		// Linear adds later still parses.
		schema =
			strict && first !== undefined ? z.enum([first, ...rest]) : z.string();
	} else if (value.type === 'string') {
		schema = z.string();
	} else if (value.type === 'integer') {
		schema = z.number().int();
	} else if (value.type === 'number') {
		schema = z.number();
	} else if (value.type === 'boolean') {
		schema = z.boolean();
	} else if (value.type === 'array') {
		schema = z.array(fromJsonSchema(value.items, mode, cache, depth));
	} else if (value.type === 'object' || value.properties) {
		const required = new Set(value.required ?? []);
		const shape: Record<string, z.ZodType> = {};
		for (const [name, property] of Object.entries(value.properties ?? {})) {
			const inner = fromJsonSchema(property, mode, cache, depth + 1);
			// Requests: an argument or input field that isn't required is nullable
			// in Linear's schema (the only exception is an argument of a field the
			// plugin leaves out), and null is how Linear clears a value
			// (`issueLabels.update({ input: { description: null } })`). Linear
			// itself refuses null where a field can't be cleared.
			shape[name] = strict && required.has(name) ? inner : inner.nullish();
		}
		schema =
			strict && value.additionalProperties === false
				? z.object(shape).strict()
				: z.object(shape).passthrough();
	} else {
		// `unknown` is necessary because the schema leaves this JSON value untyped.
		schema = z.unknown();
	}
	return withDescription(schema, value);
}

// Built on first use, one operation at a time.
const responseDefinitions = new Map<string, z.ZodType>();
const requestDefinitions = new Map<string, z.ZodType>();
// `unknown` is necessary because each cached request schema has its own fields.
const inputSchemas = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputSchemas = new Map<string, z.ZodType>();

export function linearOperationFor(id: string): LinearOperation {
	return linearOperation(id);
}

// `unknown` is necessary because each operation's input has its own fields.
export function getLinearInputSchema(
	id: string,
	// `unknown` because each operation's input has its own fields.
): z.ZodType<Record<string, unknown>> {
	let schema = inputSchemas.get(id);
	if (!schema) {
		// Depth -1: the arguments object itself, so each argument's input
		// object (depth 0) is spelled out in full.
		schema = fromJsonSchema(
			linearOperation(id).input,
			'request',
			requestDefinitions,
			-1,
		) as z.ZodType<
			// `unknown` because each cached request schema has its own fields.
			Record<string, unknown>
		>;
		inputSchemas.set(id, schema);
	}
	return schema;
}

export function getLinearOutputSchema(id: string): z.ZodType {
	let schema = outputSchemas.get(id);
	if (!schema) {
		schema = fromJsonSchema(
			linearOperation(id).output,
			'response',
			responseDefinitions,
			0,
		);
		outputSchemas.set(id, schema);
	}
	return schema;
}

/** `input` and `output` are getters, so a schema is built only when something reads it. */
export function linearSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getLinearInputSchema(id);
		},
		get output() {
			return getLinearOutputSchema(id);
		},
	};
}

/** The arguments an operation takes. */
export function linearInputFieldNames(id: string): string[] {
	return Object.keys(linearOperation(id).input.properties ?? {});
}
