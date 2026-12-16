import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type {
	CheckoutComOpenApiSchema,
	CheckoutComOperationDefinition,
} from './manifest';
import { checkoutComDefinitions, checkoutComOperations } from './manifest';

// `unknown` is necessary because raw OpenAPI documents contain arbitrary provider schema keywords.
type OpenApiDocument = Record<string, unknown>;

// `unknown` is necessary because OpenAPI JSON values are untrusted until narrowed by this guard.
function isRecord(value: unknown): value is OpenApiDocument {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * `request` keeps the published contract for what a caller sends: required
 * fields, closed enums, patterns, and length and number limits. Objects refuse
 * keys the spec doesn't list, at every depth, so a misspelt or made-up field
 * is an error here and never reaches Checkout.com; objects the spec leaves open (a map,
 * `additionalProperties`, or no listed properties) take any key.
 *
 * `response` parses what Checkout.com sends: every field is optional and nullable,
 * enums are open and unknown fields pass through, so a field the provider adds
 * or leaves empty doesn't fail a read. Types the spec declares (string,
 * number, array, object) are still checked.
 */
type SchemaMode = 'request' | 'response';

function unionOf(options: z.ZodType[]): z.ZodType {
	const [first, second, ...rest] = options;
	if (!first) return z.never();
	if (!second) return first;
	return z.union([first, second, ...rest]);
}

/**
 * The spec's `pattern` as a RegExp (a hex hash, a handle).
 * A pattern JavaScript can't compile is skipped rather than failing the whole
 * schema: Checkout.com still checks it.
 */
// `unknown` is necessary because the keyword comes from provider JSON.
function patternOf(value: unknown): RegExp | undefined {
	if (typeof value !== 'string') return undefined;
	try {
		return new RegExp(value);
	} catch {
		return undefined;
	}
}

/** A number written as a digit string ("100", "9.5"). */
const NUMERIC_STRING = /^-?\d+(\.\d+)?$/;

/** The string formats request schemas check (Y103), with the message a refused value gets. */
const FORMATS: Record<
	string,
	{ test: (text: string) => boolean; message: string }
> = {
	uuid: {
		test: (text) =>
			/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
				text,
			),
		message: 'Invalid UUID: expected 8-4-4-4-12 hex digits',
	},
	date: {
		// A real calendar day: `2026-02-29` is refused, `2024-02-29` passes.
		test: (text) => {
			const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
			if (!match) return false;
			const [year, month, day] = [
				Number(match[1]),
				Number(match[2]),
				Number(match[3]),
			];
			const date = new Date(Date.UTC(year, month - 1, day));
			return (
				date.getUTCFullYear() === year &&
				date.getUTCMonth() === month - 1 &&
				date.getUTCDate() === day
			);
		},
		message: 'Invalid date: expected a calendar day as YYYY-MM-DD',
	},
	'date-time': {
		test: (text) =>
			/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})$/i.test(
				text,
			) && !Number.isNaN(Date.parse(text)),
		message:
			'Invalid date-time: expected ISO 8601 with a time zone, such as 2026-12-10T09:30:00Z',
	},
	email: {
		test: (text) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text),
		message: 'Invalid email address',
	},
	uri: {
		test: (text) => {
			try {
				return Boolean(new URL(text));
			} catch {
				return false;
			}
		},
		message: 'Invalid URL',
	},
};

function withDescription(schema: z.ZodType, value: OpenApiDocument) {
	return typeof value.description === 'string'
		? schema.describe(value.description)
		: schema;
}

/**
 * An open enum for responses: any value of the declared type, so a status
 * Checkout.com adds later still parses, but never a value of another type.
 */
// `unknown` is necessary because enum and const members are provider JSON scalars of any type.
function openScalarSchema(type: unknown, members: unknown[]): z.ZodType {
	const kinds = new Set<string>();
	if (type === 'string') kinds.add('string');
	else if (type === 'integer' || type === 'number') kinds.add('number');
	else if (type === 'boolean') kinds.add('boolean');
	else for (const member of members) kinds.add(typeof member);
	const options: z.ZodType[] = [];
	if (kinds.has('string')) options.push(z.string());
	if (kinds.has('number')) options.push(z.number());
	if (kinds.has('boolean')) options.push(z.boolean());
	return options.length > 0 ? unionOf(options) : z.unknown();
}

// `unknown` is necessary because enum members are provider JSON scalars of any type.
function enumSchema(members: unknown[]): z.ZodType {
	const strings = members.filter(
		(member): member is string => typeof member === 'string',
	);
	if (strings.length > 0 && strings.length === members.length) {
		// A zod enum, so get_schema and the docs show the allowed values.
		return z.enum(strings as [string, ...string[]]);
	}
	return unionOf(
		members
			.filter(
				(member): member is string | number | boolean | null =>
					member === null ||
					typeof member === 'string' ||
					typeof member === 'number' ||
					typeof member === 'boolean',
			)
			.map((member) => z.literal(member)),
	);
}

// `unknown` is necessary because union members are provider JSON Schema values of any shape.
function isNullSchema(value: unknown): boolean {
	return isRecord(value) && value.type === 'null';
}

/** Keys an allOf member may carry and still only constrain (Y95). */
const CONSTRAINT_KEYS = new Set([
	'required',
	'readOnly',
	'description',
	'title',
	'deprecated',
	'nullable',
]);

/** An allOf member with no shape: only `required`, `readOnly`, `description` and the like. */
// `unknown` is necessary because allOf members are provider JSON Schema values of any shape.
function isConstraintMember(value: unknown): value is OpenApiDocument {
	return (
		isRecord(value) &&
		Object.keys(value).length > 0 &&
		Object.keys(value).every((key) => CONSTRAINT_KEYS.has(key))
	);
}

/** `{ required: [...] }` alone: "provide either id or name", not a shape of its own. */
// `unknown` is necessary because union members are provider JSON Schema values of any shape.
function isConstraintOnly(value: unknown): boolean {
	return (
		isRecord(value) && Object.keys(value).every((key) => key === 'required')
	);
}

/**
 * A body property the spec marks readOnly: itself, by an allOf member
 * (`allOf: [{ $ref }, { readOnly: true }]`, Y95), or through the schema it
 * references. An input field (path, query) is never read-only, and neither
 * are array items: specs reuse a response's id schema for path parameters.
 */
// `unknown` is necessary because property schemas are provider JSON Schema values.
function isReadOnly(value: unknown, depth = 0): boolean {
	if (!isRecord(value) || value['x-corsair-in'] !== undefined || depth > 4) {
		return false;
	}
	if (value.readOnly === true) return true;
	if (
		Array.isArray(value.allOf) &&
		value.allOf.some((member) => isRecord(member) && member.readOnly === true)
	) {
		return true;
	}
	const target = resolve(value);
	return target !== value && isReadOnly(target, depth + 1);
}

// `unknown` is necessary because a reference resolves to a provider schema document.
function resolve(value: unknown): unknown {
	let current = value;
	for (let depth = 0; depth < 20; depth++) {
		if (!isRecord(current) || typeof current.$ref !== 'string') return current;
		// Own definitions only: a name like `constructor` must not resolve to Object's.
		current = Object.hasOwn(checkoutComDefinitions, current.$ref)
			? checkoutComDefinitions[current.$ref]
			: undefined;
	}
	return current;
}

/** A schema's declared `type` (after its reference), as text, for comparing two declarations. */
// `unknown` because the schema is raw provider JSON Schema.
function typeOf(value: unknown): string | undefined {
	const schema = resolve(value);
	if (!isRecord(schema) || schema.type === undefined) return undefined;
	return JSON.stringify(schema.type);
}

/**
 * allOf members that are all objects merge into one object (a spec uses allOf
 * to attach a description to a $ref, or to build one object from its parts). Returns undefined
 * when a member is not a plain object.
 */
// `unknown` because allOf members are raw provider JSON Schema documents, resolved and checked below.
function mergeAllOf(members: unknown[]): OpenApiDocument | undefined {
	// `unknown` is necessary because merged property schemas are provider JSON Schema values.
	const properties: Record<string, unknown> = {};
	const required: string[] = [];
	for (const member of members) {
		// `{ required: [...] }`, `{ readOnly: true }` or `{ description }` alone
		// constrains the object, it isn't a shape of its own (Y95).
		if (isConstraintMember(member)) {
			if (Array.isArray(member.required)) {
				for (const name of member.required) {
					if (typeof name === 'string') required.push(name);
				}
			}
			continue;
		}
		let part = resolve(member);
		if (isRecord(part) && Array.isArray(part.allOf)) {
			part = mergeAllOf(part.allOf);
		}
		if (!isRecord(part)) return undefined;
		if (Array.isArray(part.oneOf) || Array.isArray(part.anyOf)) {
			return undefined;
		}
		// A string or number member (allOf used to attach a description to a $ref).
		if (part.type !== 'object' && !isRecord(part.properties)) return undefined;
		if (isRecord(part.properties)) {
			for (const [name, schema] of Object.entries(part.properties)) {
				// A property two members both declare must satisfy both, so neither
				// member's constraints (a minimum, an enum) are lost.
				const earlier = properties[name];
				properties[name] =
					earlier === undefined
						? schema
						: typeOf(earlier) !== undefined &&
								typeOf(schema) !== undefined &&
								typeOf(earlier) !== typeOf(schema)
							? // Two members that type the field differently: either may come (Y74).
								{ anyOf: [earlier, schema] }
							: { allOf: [earlier, schema] };
			}
		}
		if (Array.isArray(part.required)) {
			for (const name of part.required) {
				if (typeof name === 'string') required.push(name);
			}
		}
	}
	return { type: 'object', properties, required };
}

// `unknown` because a property schema is raw provider JSON Schema.
function constantsOf(value: unknown): unknown[] | undefined {
	if (!isRecord(value)) return undefined;
	if ('const' in value) return [value.const];
	const members = Array.isArray(value.enum)
		? value.enum.filter((member) => member !== null)
		: [];
	return members.length > 0 ? members : undefined;
}

/**
 * The property every member fixes to its own constants (a tag such as a field
 * value's `type`; a member may take a few), with each member's values;
 * undefined when there is none or two members share a value.
 */
// `unknown` because union members are raw provider JSON Schema documents.
function unionTag(
	members: unknown[],
): { property: string; values: unknown[][] } | undefined {
	const objects = members.map(resolve);
	const first = objects[0];
	if (!isRecord(first) || !isRecord(first.properties)) return undefined;
	for (const property of Object.keys(first.properties)) {
		const values = objects.map((member) =>
			isRecord(member) && isRecord(member.properties)
				? constantsOf(member.properties[property])
				: undefined,
		);
		if (values.some((tags) => tags === undefined)) continue;
		const all = (values as unknown[][]).flat();
		if (new Set(all).size === all.length) {
			return { property, values: values as unknown[][] };
		}
	}
	return undefined;
}

/**
 * A response union. Response schemas leave constants open (a newer API may
 * add a value), so when every member fixes a tag property, a value with a
 * known tag must also parse as the member that tag names; an unknown tag
 * only has to match the union. The union itself is unchanged, so the docs
 * list each member once.
 */
// `unknown` because union members are raw provider JSON Schema documents.
function taggedUnion(members: unknown[], built: z.ZodType[]): z.ZodType {
	const tag = members.length > 1 ? unionTag(members) : undefined;
	if (!tag) return unionOf(built);
	const { property, values } = tag;
	return unionOf(built).refine(
		(value) => {
			const named = isRecord(value) ? value[property] : undefined;
			const index = values.findIndex((tags) => tags.includes(named));
			return index === -1 || built[index]?.safeParse(value).success === true;
		},
		{ message: `does not match the member its ${property} names` },
	);
}

/** References being built right now (conversion is synchronous). */
const building = new Set<string>();

// `unknown` is necessary because schema conversion starts with untrusted provider JSON.
function schemaFromOpenApi(
	value: unknown,
	mode: SchemaMode,
	cache: Map<string, z.ZodType>,
): z.ZodType {
	const strict = mode === 'request';
	if (!isRecord(value) || Object.keys(value).length === 0) {
		// `unknown` is necessary because the spec leaves this JSON value untyped.
		return z.unknown();
	}

	const reference = value.$ref;
	if (typeof reference === 'string') {
		const cacheKey = `${mode}:${reference}`;
		let schema = cache.get(cacheKey);
		if (!schema) {
			if (building.has(cacheKey)) {
				// A schema that contains itself: only this inner use is lazy.
				return z.lazy(() => cache.get(cacheKey) ?? z.unknown());
			}
			// Built in place, not behind z.lazy: Studio's form builder doesn't
			// unwrap ZodLazy, so a referenced object (a nested request
			// fields) would show as a disabled field.
			building.add(cacheKey);
			try {
				schema = schemaFromOpenApi(
					Object.hasOwn(checkoutComDefinitions, reference)
						? checkoutComDefinitions[reference]
						: undefined,
					mode,
					cache,
				);
			} finally {
				building.delete(cacheKey);
			}
			cache.set(cacheKey, schema);
		}
		// A `const` or `enum` next to the `$ref` narrows it (`$ref: type,
		// const: MANUAL` on one union member): a request must match the
		// narrower set, or the wrong member of a union would accept it.
		if (strict && ('const' in value || Array.isArray(value.enum))) {
			const members =
				'const' in value ? [value.const] : (value.enum as unknown[]);
			schema = enumSchema(members);
		}
		return value.nullable === true ? schema.nullable() : schema;
	}

	let nullable = value.nullable === true;
	let type = value.type;
	if (Array.isArray(type)) {
		// OpenAPI 3.1 writes a nullable field as type: [X, "null"].
		nullable = nullable || type.includes('null');
		const rest = type.filter((entry) => entry !== 'null');
		if (rest.length > 1) {
			// A field typed `["string", "integer"]`: one member per type, each
			// with the field's own limits (a pattern, a range).
			const schema = unionOf(
				rest.map((entry) =>
					schemaFromOpenApi(
						{ ...value, type: entry, nullable: false, description: undefined },
						mode,
						cache,
					),
				),
			);
			return withDescription(nullable ? schema.nullable() : schema, value);
		}
		type = rest[0];
	}

	for (const key of ['oneOf', 'anyOf'] as const) {
		const list = value[key];
		if (!Array.isArray(list)) continue;
		const members = list.filter((member) => !isNullSchema(member));
		if (members.length > 0 && members.every(isConstraintOnly)) break;
		const built = members.map((member) =>
			schemaFromOpenApi(member, mode, cache),
		);
		const schema = strict ? unionOf(built) : taggedUnion(members, built);
		const isNullable = nullable || members.length !== list.length;
		return withDescription(isNullable ? schema.nullable() : schema, value);
	}

	if (Array.isArray(value.allOf)) {
		const merged = mergeAllOf(value.allOf);
		const schema = merged
			? schemaFromOpenApi(
					{
						...merged,
						properties: {
							...(isRecord(merged.properties) ? merged.properties : {}),
							...(isRecord(value.properties) ? value.properties : {}),
						},
					},
					mode,
					cache,
				)
			: (() => {
					// Constraint-only members never join as z.unknown(), which would
					// drop the other member's required fields and unknown-key check (Y95).
					const shaped = (value.allOf as unknown[]).filter(
						(member) => !isConstraintMember(member),
					);
					const built = shaped.map((member) =>
						schemaFromOpenApi(member, mode, cache),
					);
					const [first, ...rest] = built;
					if (!first) return z.unknown();
					return rest.reduce(
						(left: z.ZodType, right) => z.intersection(left, right),
						first,
					);
				})();
		return withDescription(nullable ? schema.nullable() : schema, value);
	}

	let schema: z.ZodType;
	if ('const' in value) {
		schema = strict
			? z.literal(value.const as string | number | boolean)
			: openScalarSchema(type, [value.const]);
	} else if (Array.isArray(value.enum)) {
		if (value.enum.includes(null)) nullable = true;
		const members = value.enum.filter((member) => member !== null);
		schema = strict ? enumSchema(members) : openScalarSchema(type, members);
	} else if (type === 'string') {
		let stringSchema = z.string();
		// JSON Schema counts characters (code points), not UTF-16 units: an emoji is one.
		const minLength = value.minLength;
		const maxLength = value.maxLength;
		if (strict && typeof minLength === 'number') {
			stringSchema = stringSchema.refine(
				(text) => [...text].length >= minLength,
				{
					message: `Too short: expected at least ${minLength} characters`,
				},
			);
		}
		if (strict && typeof maxLength === 'number') {
			stringSchema = stringSchema.refine(
				(text) => [...text].length <= maxLength,
				{
					message: `Too long: expected at most ${maxLength} characters`,
				},
			);
		}
		const pattern = strict ? patternOf(value.pattern) : undefined;
		if (pattern) stringSchema = stringSchema.regex(pattern);
		// Y103: the spec's format is checked before the call, so `start:
		// "yesterday"` or a v1 integer id never reaches Checkout.com.
		const format =
			strict && typeof value.format === 'string'
				? FORMATS[value.format]
				: undefined;
		if (format) {
			const message =
				typeof value['x-corsair-message'] === 'string'
					? value['x-corsair-message']
					: format.message;
			stringSchema = stringSchema.refine(format.test, { message });
		}
		schema = stringSchema;
		// The string member of a `["integer", "string"]` field (a page size) carries
		// the field's range too: a digit string gets the same bounds as the number.
		if (strict && hasNumericBounds(value)) {
			schema = stringSchema.refine(
				(text) =>
					!NUMERIC_STRING.test(text) || withinBounds(Number(text), value),
				{ message: 'Number out of range' },
			);
		}
	} else if (type === 'integer' || type === 'number') {
		let numberSchema = z.number();
		// A cursor or count that comes back fractional would be refused when sent back.
		// Only requests are held to whole numbers: an answer's 64-bit id half can
		// pass JavaScript's safe integer range and must still parse.
		if (type === 'integer' && strict) numberSchema = numberSchema.int();
		// OpenAPI 3.0 writes an exclusive bound as `exclusiveMinimum: true` next to
		// `minimum`; 3.1 writes the bound itself as `exclusiveMinimum: 0`. The spec
		// uses both.
		if (strict && typeof value.minimum === 'number') {
			numberSchema =
				value.exclusiveMinimum === true
					? numberSchema.gt(value.minimum)
					: numberSchema.min(value.minimum);
		}
		if (strict && typeof value.exclusiveMinimum === 'number') {
			numberSchema = numberSchema.gt(value.exclusiveMinimum);
		}
		if (strict && typeof value.maximum === 'number') {
			numberSchema =
				value.exclusiveMaximum === true
					? numberSchema.lt(value.maximum)
					: numberSchema.max(value.maximum);
		}
		if (strict && typeof value.exclusiveMaximum === 'number') {
			numberSchema = numberSchema.lt(value.exclusiveMaximum);
		}
		schema = numberSchema;
	} else if (type === 'boolean') {
		schema = z.boolean();
	} else if (type === 'null') {
		schema = z.null();
	} else if (type === 'array') {
		let arraySchema = z.array(schemaFromOpenApi(value.items, mode, cache));
		if (strict && typeof value.minItems === 'number') {
			arraySchema = arraySchema.min(value.minItems);
		}
		if (strict && typeof value.maxItems === 'number') {
			arraySchema = arraySchema.max(value.maxItems);
		}
		schema = arraySchema;
	} else if (
		type === 'object' ||
		isRecord(value.properties) ||
		isRecord(value.additionalProperties)
	) {
		const properties = isRecord(value.properties) ? value.properties : {};
		const required = Array.isArray(value.required)
			? value.required.filter(
					// `unknown` is necessary because JSON Schema required entries are parsed from provider JSON.
					(name: unknown): name is string => typeof name === 'string',
				)
			: [];
		if (
			Object.keys(properties).length === 0 &&
			isRecord(value.additionalProperties)
		) {
			// A map (metadata by key): check the values, keep any key.
			schema = z.record(
				z.string(),
				schemaFromOpenApi(value.additionalProperties, mode, cache),
			);
		} else {
			const shape: Record<string, z.ZodType> = {};
			for (const [name, property] of Object.entries(properties)) {
				// Server-set fields (an id, a sync status) are never part of a request.
				if (strict && isReadOnly(property)) continue;
				const propertySchema = schemaFromOpenApi(property, mode, cache);
				shape[name] =
					strict && required.includes(name)
						? propertySchema
						: strict
							? propertySchema.optional()
							: propertySchema.nullish();
			}
			// A request object refuses unknown keys unless the spec leaves it open;
			// a response keeps them (see SchemaMode).
			const open =
				value.additionalProperties !== false &&
				(value.additionalProperties === true ||
					isRecord(value.additionalProperties) ||
					Object.keys(properties).length === 0);
			const objectSchema =
				strict && !open
					? z.object(shape).strict()
					: z.object(shape).passthrough();
			schema = objectSchema;
		}
	} else {
		// `unknown` is necessary because the spec leaves this JSON value untyped.
		schema = z.unknown();
	}
	return withDescription(nullable ? schema.nullable() : schema, value);
}

/** What a call that answers 2xx with no body returns. */
export const CheckoutComEmptyResponseSchema = z
	.object({
		success: z
			.literal(true)
			.describe('Checkout.com accepted the call; it answered with no body.'),
	})
	.strict();

// Built on first use, one operation at a time: converting every operation at
// import would build every response model for an instance that may call two.
const definitionCache = new Map<string, z.ZodType>();
// `unknown` is necessary because each cached request schema has its own fields.
const inputSchemaCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputSchemaCache = new Map<string, z.ZodType>();
const operationsById = new Map(
	checkoutComOperations.map((operation) => [operation.id, operation]),
);

export function checkoutComOperationFor(
	id: string,
): CheckoutComOperationDefinition {
	const operation = operationsById.get(id);
	if (!operation) throw new Error('Checkout.com operation is unavailable');
	return operation;
}

function buildInputSchema(
	operation: CheckoutComOperationDefinition,
): z.ZodType {
	const schema = schemaFromOpenApi(operation.input, 'request', new Map());
	// With no body every field is a path, query or header parameter, so an
	// unknown key can only be a mistake (it would be dropped silently).
	return operation.request === 'none' && schema instanceof z.ZodObject
		? schema.strict()
		: schema;
}

// `unknown` is necessary because each operation's input has its own fields.
export function getCheckoutComInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	let schema = inputSchemaCache.get(id);
	if (!schema) {
		schema = buildInputSchema(checkoutComOperationFor(id)) as z.ZodType<
			// `unknown` because each cached request schema has its own fields.
			Record<string, unknown>
		>;
		inputSchemaCache.set(id, schema);
	}
	return schema;
}

function buildOutputSchema(
	operation: CheckoutComOperationDefinition,
): z.ZodType {
	if (operation.response === 'file') return FileOutputSchema;
	if (operation.response === 'empty') return CheckoutComEmptyResponseSchema;
	// The top-level response stays non-null: a null or empty body is malformed.
	const schema = schemaFromOpenApi(
		operation.output,
		'response',
		definitionCache,
	);
	return schema;
}

export function getCheckoutComOutputSchema(id: string): z.ZodType {
	let schema = outputSchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(checkoutComOperationFor(id));
		outputSchemaCache.set(id, schema);
	}
	return schema;
}

/**
 * What a write resolves with when it landed (2xx) but the answer isn't the
 * documented shape (Y90): see `CheckoutComLandedWrite` in operation-types.ts.
 */
const landedWriteSchema = z.union([
	z.object({
		success: z.literal(true),
		status: z.number(),
		// `unknown` because the body is whatever Checkout.com answered.
		body: z.unknown().optional(),
	}),
	z.object({
		status: z.number(),
		// `unknown` because the body is whatever Checkout.com answered.
		body: z.unknown(),
		schemaMismatch: z.string(),
	}),
]);

/** An empty 2xx answer (Y105), or the documented 204 with its reason. */
const noDataSchema = z.object({
	noData: z.literal(true),
	status: z.number().optional(),
	reason: z.string().optional(),
});

const resultSchemaCache = new Map<string, z.ZodType>();

/**
 * The schema of what an operation resolves with: the documented answer, and
 * for a write also the landed-write shapes. The provider's answer itself is
 * still checked against the documented schema alone (operations.ts).
 */
export function getCheckoutComResultSchema(id: string): z.ZodType {
	let schema = resultSchemaCache.get(id);
	if (!schema) {
		const operation = checkoutComOperationFor(id);
		const output = getCheckoutComOutputSchema(id);
		const answer =
			operation.response === 'json' ? z.union([output, noDataSchema]) : output;
		schema =
			operation.retrySafe === true || operation.response === 'file'
				? answer
				: z.union([answer, landedWriteSchema]);
		resultSchemaCache.set(id, schema);
	}
	return schema;
}

/** `input` and `output` are getters, so a schema is built only when something reads it. */
export function checkoutComSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getCheckoutComInputSchema(id);
		},
		get output() {
			return getCheckoutComOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const record: Record<string, z.ZodType> = {};
	for (const { id } of checkoutComOperations) {
		Object.defineProperty(record, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return record;
}

/** Every operation's schemas by id. Reading a key builds that schema (then cached). */
export const checkoutComInputSchemas = lazyRecord(getCheckoutComInputSchema);
export const checkoutComOutputSchemas = lazyRecord(getCheckoutComOutputSchema);

/** What each operation resolves with, landed-write shapes included (`getCheckoutComResultSchema`). */
export const checkoutComResultSchemas = lazyRecord(getCheckoutComResultSchema);

/**
 * - `path`, `query`: the named parameter.
 * - `body`: one field of the JSON body (the default).
 */
export type CheckoutComFieldLocation =
	| 'path'
	| 'query'
	| 'header'
	| 'body'
	| 'bodyRoot';

const HANDLED_LOCATIONS: ReadonlySet<string> = new Set([
	'path',
	'query',
	'header',
	'bodyRoot',
	'body',
]);

export type CheckoutComInputField = {
	name: string;
	in: CheckoutComFieldLocation;
	/** The parameter's name on the wire (`page.size` for the `page_size` input). */
	wire: string;
};

const fieldCache = new Map<string, readonly CheckoutComInputField[]>();

/** Where each named input goes. Body fields are whatever is left over. */
export function checkoutComInputFields(
	id: string,
): readonly CheckoutComInputField[] {
	let fields = fieldCache.get(id);
	if (fields) return fields;
	const operation = checkoutComOperationFor(id);
	const properties = isRecord(operation.input.properties)
		? operation.input.properties
		: {};
	fields = Object.entries(properties).map(([name, property]) => {
		const record = isRecord(property) ? property : {};
		const location =
			typeof record['x-corsair-in'] === 'string'
				? record['x-corsair-in']
				: 'body';
		// A location operations.ts doesn't send would drop the field silently.
		if (!HANDLED_LOCATIONS.has(location)) {
			throw new Error(`Checkout.com field ${name} has an unknown location`);
		}
		return {
			name,
			in: location as CheckoutComFieldLocation,
			wire:
				typeof record['x-corsair-wire'] === 'string'
					? record['x-corsair-wire']
					: name,
		};
	});
	fieldCache.set(id, fields);
	return fields;
}

/**
 * The fields the input object at `path` declares (every union member's), for
 * an unknown-key error: names from the spec, never the keys the caller sent.
 */
export function checkoutComFieldsAt(
	id: string,
	path: readonly PropertyKey[],
): string[] {
	// `unknown` is necessary because the walk covers raw JSON Schema documents.
	let current: unknown = checkoutComOperationFor(id).input;
	for (const segment of path) {
		const options = alternatives(current);
		if (typeof segment === 'number') {
			current = options.find((option) => option.items !== undefined)?.items;
			continue;
		}
		const key = String(segment);
		const declared = options.find(
			(option) => isRecord(option.properties) && key in option.properties,
		);
		current =
			declared && isRecord(declared.properties)
				? declared.properties[key]
				: options.find((option) => isRecord(option.additionalProperties))
						?.additionalProperties;
	}
	const names = new Set<string>();
	for (const option of alternatives(current)) {
		if (!isRecord(option.properties)) continue;
		for (const [name, property] of Object.entries(option.properties)) {
			// A read-only field is never accepted, so it isn't offered either.
			if (isReadOnly(property)) continue;
			names.add(name);
		}
	}
	return [...names];
}

/** Inputs whose values are field names or sort orders a vendor quotes back. */
const FIELD_NAME_KEY =
	/^\$?(sort|sortBy|sort_by|order|orderBy|order_by|include|fields|expand|select|groupBy|group_by|direction|sortOrder|sort_order|requiredFields?|\w*Mask|\w*_mask)$/i;

/**
 * Values the caller sent that are not customer data: members of a declared
 * enum and values of field-name inputs (include, sort_by...). The error scrub
 * leaves these, so the vendor's reason ("must be one of ...") survives (Y49).
 */
// `unknown` because the walk pairs a validated value with its raw JSON Schema.
/** Field names as a field-name input sends them: `name`, `-updated_at`, `a.b,c`. */
const FIELD_NAMES_VALUE =
	/^[+-]?[A-Za-z_][A-Za-z0-9_.]*(\s*,\s*[+-]?[A-Za-z_][A-Za-z0-9_.]*)*(\s+(asc|desc))?$/i;

export function plainSentValues(
	schema: unknown,
	value: unknown,
	depth = 0,
	fieldName = false,
): string[] {
	if (depth > 12 || value === null || value === undefined) return [];
	const options = alternatives(schema);
	if (typeof value === 'string') {
		const listed = options.some(
			(option) =>
				(Array.isArray(option.enum) && option.enum.includes(value)) ||
				option.const === value,
		);
		// A field-name input (`sortBy`, `updateMask`) is left in only when its
		// value reads as field names, never free text a person typed.
		return listed || (fieldName && FIELD_NAMES_VALUE.test(value))
			? [value]
			: [];
	}
	if (Array.isArray(value)) {
		const items = options.find((option) => option.items !== undefined)?.items;
		const found = value.flatMap((item) =>
			plainSentValues(items, item, depth + 1, fieldName),
		);
		// A list of plain values goes out as one joined query value.
		const plain = new Set(found);
		if (
			value.length > 1 &&
			value.every((item) => typeof item === 'string' && plain.has(item))
		) {
			found.push(value.join(','));
		}
		return found;
	}
	if (typeof value !== 'object') return [];
	const found: string[] = [];
	for (const [key, inner] of Object.entries(value)) {
		// Every union member that declares the field: an event's `type` is
		// `message` in one member and `file` in another.
		const values = new Set<string>();
		for (const option of options) {
			if (!isRecord(option.properties) || !(key in option.properties)) continue;
			for (const plain of plainSentValues(
				option.properties[key],
				inner,
				depth + 1,
				FIELD_NAME_KEY.test(key),
			)) {
				values.add(plain);
			}
		}
		found.push(...values);
	}
	return found;
}

/** Shown in place of a map key (a metadata key, a header name) in an issue path. */
export const MASKED_KEY = '<key>';

/** The schemas a value may match: the schema itself, or each union member. */
// `unknown` is necessary because the walk covers raw JSON Schema documents.
function alternatives(value: unknown, depth = 0): OpenApiDocument[] {
	const schema = resolve(value);
	if (!isRecord(schema) || depth > 10) return [];
	const members = [
		...(Array.isArray(schema.anyOf) ? schema.anyOf : []),
		...(Array.isArray(schema.oneOf) ? schema.oneOf : []),
		...(Array.isArray(schema.allOf) ? schema.allOf : []),
	];
	return members.length > 0
		? [schema, ...members.flatMap((member) => alternatives(member, depth + 1))]
		: [schema];
}

/**
 * A zod issue path with every map key masked: `<field>.<key>` rather than
 * the key the caller sent. Field names the spec declares and list
 * indexes stay, so the message still says which field is wrong.
 */
export function maskedIssuePath(
	id: string,
	path: readonly PropertyKey[],
	mode: 'input' | 'output',
): string {
	const operation = checkoutComOperationFor(id);
	// `unknown` is necessary because the walk covers raw JSON Schema documents.
	let current: unknown = mode === 'input' ? operation.input : operation.output;
	const parts: string[] = [];
	for (const segment of path) {
		const options = alternatives(current);
		if (typeof segment === 'number') {
			parts.push(String(segment));
			current = options.find((option) => option.items !== undefined)?.items;
			continue;
		}
		const key = String(segment);
		const declared = options.find(
			(option) => isRecord(option.properties) && key in option.properties,
		);
		if (declared && isRecord(declared.properties)) {
			parts.push(key);
			current = declared.properties[key];
			continue;
		}
		parts.push(MASKED_KEY);
		current = options.find((option) =>
			isRecord(option.additionalProperties),
		)?.additionalProperties;
	}
	return parts.join('.');
}

export type { CheckoutComOpenApiSchema, CheckoutComOperationDefinition };

function hasNumericBounds(value: OpenApiDocument): boolean {
	return (
		typeof value.minimum === 'number' ||
		typeof value.maximum === 'number' ||
		typeof value.exclusiveMinimum === 'number' ||
		typeof value.exclusiveMaximum === 'number'
	);
}

/** The same bounds the number branch of schemaFromOpenApi applies. */
function withinBounds(number: number, value: OpenApiDocument): boolean {
	const { minimum, maximum, exclusiveMinimum, exclusiveMaximum } = value;
	if (typeof minimum === 'number') {
		if (exclusiveMinimum === true ? number <= minimum : number < minimum)
			return false;
	}
	if (typeof exclusiveMinimum === 'number' && number <= exclusiveMinimum)
		return false;
	if (typeof maximum === 'number') {
		if (exclusiveMaximum === true ? number >= maximum : number > maximum)
			return false;
	}
	if (typeof exclusiveMaximum === 'number' && number >= exclusiveMaximum)
		return false;
	return true;
}
