import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type {
	ProcoreOpenApiSchema,
	ProcoreOperationDefinition,
} from './manifest';
import { procoreDefinitions, procoreOperations } from './manifest';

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
 * is an error here and never reaches Procore; objects the spec leaves open (a map,
 * `additionalProperties`, or no listed properties) take any key.
 *
 * `response` parses what Procore sends: every field is optional and nullable,
 * enums are open and unknown fields pass through, so a field the provider adds
 * or leaves empty doesn't fail a read (`procoreEmptyAsNull` first turns a `""`
 * where no text is allowed into null). Types the spec declares (string,
 * number, array, object) are still checked.
 */
type SchemaMode = 'request' | 'response';

/** A file field: a public URL, `{ url }`, `{ base64 }`, or (in TypeScript) a Blob. */
export const ProcoreFileInputSchema = z
	.union([FileInputSchema, z.instanceof(Blob)])
	.describe(FileInputSchema.description ?? 'A file');

function unionOf(options: z.ZodType[]): z.ZodType {
	const [first, second, ...rest] = options;
	if (!first) return z.never();
	if (!second) return first;
	return z.union([first, second, ...rest]);
}

/**
 * The spec's `pattern` as a RegExp (a hex hash, a handle).
 * A pattern JavaScript can't compile is skipped rather than failing the whole
 * schema: Procore still checks it.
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

function withDescription(schema: z.ZodType, value: OpenApiDocument) {
	return typeof value.description === 'string'
		? schema.describe(value.description)
		: schema;
}

/**
 * An open enum for responses: any value of the declared type, so a status
 * Procore adds later still parses, but never a value of another type.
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

/** `{ required: [...] }` alone: "provide either id or name", not a shape of its own. */
// `unknown` is necessary because union members are provider JSON Schema values of any shape.
function isConstraintOnly(value: unknown): boolean {
	return (
		isRecord(value) && Object.keys(value).every((key) => key === 'required')
	);
}

/** The field sets of an `anyOf` made only of `{ required: [...] }` members. */
// `unknown` because the anyOf list is raw provider JSON Schema.
function requiredAlternatives(list: unknown): string[][] {
	if (!Array.isArray(list) || list.length === 0) return [];
	if (!list.every(isConstraintOnly)) return [];
	return list.map((member) =>
		(Array.isArray(member.required) ? member.required : []).filter(
			// `unknown` because required entries are parsed from provider JSON.
			(name: unknown): name is string => typeof name === 'string',
		),
	);
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_DATE_TIME =
	/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/i;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The string formats a request input is checked against (Y103). */
const FORMAT_CHECKS: Record<
	string,
	{ test: (text: string) => boolean; message: string }
> = {
	uuid: {
		test: (text) => UUID.test(text),
		message: 'Invalid input: expected a UUID',
	},
	date: {
		test: (text) => ISO_DATE.test(text) || ISO_DATE_TIME.test(text),
		message: 'Invalid input: expected a date (YYYY-MM-DD)',
	},
	'date-time': {
		test: (text) => ISO_DATE_TIME.test(text) || ISO_DATE.test(text),
		message:
			'Invalid input: expected an ISO 8601 date-time (2026-12-10T09:30:00Z)',
	},
	email: {
		test: (text) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text),
		message: 'Invalid input: expected an email address',
	},
	uri: {
		test: (text) => URL.canParse(text),
		message: 'Invalid input: expected a URL',
	},
};

/** Keys an allOf member can carry without adding a shape of its own (Y95). */
const ANNOTATION_KEYS = new Set([
	'required',
	'readOnly',
	'writeOnly',
	'description',
	'title',
	'example',
	'examples',
	'deprecated',
	'externalDocs',
]);

// `unknown` because an allOf member is raw provider JSON Schema.
function isAnnotationOnly(member: unknown): boolean {
	return (
		isRecord(member) &&
		Object.keys(member).every((key) => ANNOTATION_KEYS.has(key))
	);
}

// `unknown` because an allOf member is raw provider JSON Schema.
function requiredOf(member: unknown): string[] {
	if (!isRecord(member) || !Array.isArray(member.required)) return [];
	return member.required.filter(
		// `unknown` because required entries are parsed from provider JSON.
		(name: unknown): name is string => typeof name === 'string',
	);
}

// `unknown` is necessary because a reference resolves to a provider schema document.
function resolve(value: unknown): unknown {
	let current = value;
	for (let depth = 0; depth < 20; depth++) {
		if (!isRecord(current) || typeof current.$ref !== 'string') return current;
		current = procoreDefinitions[current.$ref];
	}
	return current;
}

/**
 * allOf members that are all objects merge into one object (a spec uses allOf
 * to attach a description to a $ref, or to build one object from its parts). Returns undefined
 * when a member is not a plain object.
 */
// `unknown` because allOf members are raw provider JSON Schema documents, resolved and checked below.
// `unknown` because both are raw provider JSON Schema values.
function differentTypes(left: unknown, right: unknown): boolean {
	const a = resolve(left);
	const b = resolve(right);
	return (
		isRecord(a) &&
		isRecord(b) &&
		typeof a.type === 'string' &&
		typeof b.type === 'string' &&
		a.type !== b.type
	);
}

function mergeAllOf(members: unknown[]): OpenApiDocument | undefined {
	// `unknown` is necessary because merged property schemas are provider JSON Schema values.
	const properties: Record<string, unknown> = {};
	const required: string[] = [];
	for (const member of members) {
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
				// member's constraints (a minimum, an enum) are lost; when they give it
				// different types (string vs number), either type is accepted (Y74).
				properties[name] = !(name in properties)
					? schema
					: differentTypes(properties[name], schema)
						? { anyOf: [properties[name], schema] }
						: { allOf: [properties[name], schema] };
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
				schema = schemaFromOpenApi(procoreDefinitions[reference], mode, cache);
			} finally {
				building.delete(cacheKey);
			}
			cache.set(cacheKey, schema);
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
		// A member that carries only `required`, `readOnly` or a description folds
		// into the others, so its required list and the unknown-key check hold (Y95).
		const annotations = value.allOf.filter(isAnnotationOnly);
		if (annotations.length > 0) {
			const members = value.allOf.filter((member) => !isAnnotationOnly(member));
			const required = [
				...(Array.isArray(value.required) ? value.required : []),
				...annotations.flatMap(requiredOf),
			];
			return schemaFromOpenApi(
				{ ...value, allOf: members.length > 0 ? members : undefined, required },
				mode,
				cache,
			);
		}
		const merged = mergeAllOf(value.allOf);
		const schema = merged
			? schemaFromOpenApi(
					{
						...merged,
						properties: {
							...(isRecord(merged.properties) ? merged.properties : {}),
							...(isRecord(value.properties) ? value.properties : {}),
						},
						required: [
							...(Array.isArray(merged.required) ? merged.required : []),
							...(Array.isArray(value.required) ? value.required : []),
						],
					},
					mode,
					cache,
				)
			: value.allOf
					.map((member) => schemaFromOpenApi(member, mode, cache))
					.reduce((left, right) => z.intersection(left, right));
		return withDescription(nullable ? schema.nullable() : schema, value);
	}

	let schema: z.ZodType;
	if (value.format === 'binary') {
		schema = strict ? ProcoreFileInputSchema : z.string();
	} else if ('const' in value) {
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
		const format = strict ? FORMAT_CHECKS[String(value.format)] : undefined;
		if (format) {
			stringSchema = stringSchema.refine(format.test, {
				message: format.message,
			});
		}
		// An answer's string field can come as a number (`full_number` 16.4) (Y13, Y74).
		schema = strict ? stringSchema : z.union([stringSchema, z.number()]);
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
		if (type === 'integer') numberSchema = numberSchema.int();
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
		// An answer's number can come as a decimal string ("7.5") (Y13, Y35).
		schema = strict
			? numberSchema
			: z.union([numberSchema, z.string().regex(NUMERIC_STRING)]);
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
				if (strict && isRecord(property) && property.readOnly === true)
					continue;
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
			let objectSchema =
				strict && !open
					? z.object(shape).strict()
					: z.object(shape).passthrough();
			// `anyOf: [{required: [a]}, {required: [b]}]` on a request: at least one
			// of those fields must be set.
			const alternatives = strict ? requiredAlternatives(value.anyOf) : [];
			if (alternatives.length > 0) {
				objectSchema = objectSchema.superRefine((input, ctx) => {
					const given = input as Record<string, unknown>;
					const met = alternatives.some((names) =>
						names.every(
							(name) => given[name] !== undefined && given[name] !== null,
						),
					);
					if (!met) {
						ctx.addIssue({
							code: 'custom',
							message: `Procore needs at least one of: ${alternatives
								.map((names) => names.join(' + '))
								.join(', ')}`,
						});
					}
				});
			}
			schema = objectSchema;
		}
	} else {
		// `unknown` is necessary because the spec leaves this JSON value untyped.
		schema = z.unknown();
	}
	return withDescription(nullable ? schema.nullable() : schema, value);
}

/** What a call that answers 2xx with no body returns. */
export const ProcoreEmptyResponseSchema = z
	.object({
		success: z
			.literal(true)
			.describe('Procore accepted the call; it answered with no body.'),
	})
	.strict();

// Built on first use, one operation at a time: converting every operation at
// import would build every response model for an instance that may call two.
const definitionCache = new Map<string, z.ZodType>();
// `unknown` is necessary because each cached request schema has its own fields.
const inputSchemaCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputSchemaCache = new Map<string, z.ZodType>();
const operationsById = new Map(
	procoreOperations.map((operation) => [operation.id, operation]),
);

/**
 * A GET that pages with `page` or `per_page`: its answer is `{ data, total,
 * per_page, next_page }`, the documented body plus Procore's paging headers.
 */
export function procorePagesWithHeaders(
	operation: ProcoreOperationDefinition,
): boolean {
	const properties = operation.input.properties;
	if (
		operation.method !== 'GET' ||
		operation.response !== 'json' ||
		operation.emptyOk ||
		!isRecord(properties)
	) {
		return false;
	}
	return ['page', 'per_page'].some(
		(name) =>
			isRecord(properties[name]) &&
			properties[name]['x-corsair-in'] === 'query',
	);
}

/** The paging header fields of a paged answer, from `ProcorePageInfo`. */
const PAGE_FIELDS = {
	total: 'Total: records in the whole collection',
	per_page: 'Per-Page: records a page holds',
	next_page: 'The next page (from the Link header); null on the last page',
} as const;

export function procoreOperationFor(id: string): ProcoreOperationDefinition {
	const operation = operationsById.get(id);
	if (!operation) throw new Error('Procore operation is unavailable');
	return operation;
}

function buildInputSchema(operation: ProcoreOperationDefinition): z.ZodType {
	const schema = schemaFromOpenApi(operation.input, 'request', new Map());
	// With no body every field is a path, query or header parameter, so an
	// unknown key can only be a mistake (it would be dropped silently).
	return operation.request === 'none' && schema instanceof z.ZodObject
		? schema.strict()
		: schema;
}

// `unknown` is necessary because each operation's input has its own fields.
export function getProcoreInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	let schema = inputSchemaCache.get(id);
	if (!schema) {
		schema = buildInputSchema(procoreOperationFor(id)) as z.ZodType<
			// `unknown` because each cached request schema has its own fields.
			Record<string, unknown>
		>;
		inputSchemaCache.set(id, schema);
	}
	return schema;
}

function buildOutputSchema(
	operation: ProcoreOperationDefinition,
	bodyOnly = false,
): z.ZodType {
	if (operation.response === 'empty') return ProcoreEmptyResponseSchema;
	if (operation.response === 'file') return FileOutputSchema;
	// The top-level response stays non-null: a null or empty body is malformed,
	// unless the spec documents a bodiless 2xx for the route (`emptyOk`).
	const schema = schemaFromOpenApi(
		operation.output,
		'response',
		definitionCache,
	);
	if (!bodyOnly && procorePagesWithHeaders(operation)) {
		return z.object({
			data: schema.describe('The page as Procore documents it.'),
			...Object.fromEntries(
				Object.entries(PAGE_FIELDS).map(([name, text]) => [
					name,
					z
						.number()
						.int()
						.nullable()
						.describe(`${text}; null when Procore sent no paging headers.`),
				]),
			),
		});
	}
	if (!operation.emptyOk) return schema;
	if (!bodyOnly) return z.union([schema, ProcoreEmptyResponseSchema]);
	// A body that came back is never the marker that stands for no body.
	return schema.refine(
		(value) => !ProcoreEmptyResponseSchema.safeParse(value).success,
		'the body is the empty-answer marker { success: true }, not the documented response',
	);
}

/** The parts of a zod schema the `""` walk reads (zod 4 `_zod.def`). */
type WalkDef = {
	type: string;
	innerType?: z.ZodType;
	getter?: () => z.ZodType;
	in?: z.ZodType;
	shape?: Record<string, z.ZodType>;
	element?: z.ZodType;
	valueType?: z.ZodType;
	options?: readonly z.ZodType[];
	left?: z.ZodType;
	right?: z.ZodType;
};

/**
 * `""` where the answer's schema takes no text becomes null: Procore, like many
 * Rails APIs, sends `""` for an empty object, number, boolean or list, its own
 * documented examples included. The walk follows the output schema, so text
 * fields keep `""` and the schema itself (and the docs built from it) is
 * unchanged. A union keeps the first member the value then matches.
 */
// `unknown` because the answer is untrusted provider JSON until it is parsed.
export function procoreEmptyAsNull(
	schema: z.ZodType,
	value: unknown,
	depth = 0,
): unknown {
	if (depth > 64) return value;
	if (value === '') return schema.safeParse('').success ? value : null;
	// `unknown` because zod keeps each schema's parts on its internal `_zod.def`.
	const def = (schema as unknown as { _zod: { def: WalkDef } })._zod.def;
	const walk = (inner: z.ZodType | undefined, item: unknown) =>
		inner ? procoreEmptyAsNull(inner, item, depth + 1) : item;
	switch (def.type) {
		case 'optional':
		case 'nullable':
		case 'default':
		case 'prefault':
		case 'nonoptional':
		case 'readonly':
		case 'catch':
			return walk(def.innerType, value);
		case 'lazy':
			return walk(def.getter?.(), value);
		case 'pipe':
			return walk(def.in, value);
		case 'object': {
			if (!isRecord(value) || !def.shape) return value;
			// `unknown` because each field keeps its own type until it is parsed.
			const result: Record<string, unknown> = { ...value };
			for (const [key, inner] of Object.entries(def.shape)) {
				if (key in result) result[key] = walk(inner, result[key]);
			}
			return result;
		}
		case 'array':
			return Array.isArray(value)
				? value.map((item) => walk(def.element, item))
				: value;
		case 'record': {
			if (!isRecord(value)) return value;
			return Object.fromEntries(
				Object.entries(value).map(([key, item]) => [
					key,
					walk(def.valueType, item),
				]),
			);
		}
		case 'union': {
			for (const option of def.options ?? []) {
				const candidate = walk(option, value);
				if (option.safeParse(candidate).success) return candidate;
			}
			return value;
		}
		case 'intersection':
			return walk(def.right, walk(def.left, value));
		default:
			return value;
	}
}

export function getProcoreOutputSchema(id: string): z.ZodType {
	let schema = outputSchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(procoreOperationFor(id));
		outputSchemaCache.set(id, schema);
	}
	return schema;
}

const bodySchemaCache = new Map<string, z.ZodType>();

/**
 * The documented body alone. A route that may answer with no body still has
 * to match it when a body comes back: `{ success: true }` stands only for an
 * empty answer, never for a body that happens to look like it.
 */
export function getProcoreResponseBodySchema(id: string): z.ZodType {
	let schema = bodySchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(procoreOperationFor(id), true);
		bodySchemaCache.set(id, schema);
	}
	return schema;
}

/** `input` and `output` are getters, so a schema is built only when something reads it. */
export function procoreSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getProcoreInputSchema(id);
		},
		get output() {
			return getProcoreOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const record: Record<string, z.ZodType> = {};
	for (const { id } of procoreOperations) {
		Object.defineProperty(record, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return record;
}

/** Every operation's schemas by id. Reading a key builds that schema (then cached). */
export const procoreInputSchemas = lazyRecord(getProcoreInputSchema);
export const procoreOutputSchemas = lazyRecord(getProcoreOutputSchema);

/**
 * - `path`, `query`, `header`: the named parameter.
 * - `body`: one field of the JSON body (the default).
 * - `rawBody`: the whole body (a JSON array or a file the route takes as-is).
 */
export type ProcoreFieldLocation =
	| 'path'
	| 'query'
	| 'header'
	| 'body'
	| 'rawBody';

const HANDLED_LOCATIONS: ReadonlySet<string> = new Set([
	'path',
	'query',
	'header',
	'body',
	'rawBody',
]);

export type ProcoreInputField = {
	name: string;
	in: ProcoreFieldLocation;
	/** The name on the wire when the input renames it (a body field that clashes with a path id). */
	wire: string;
	/** The HTTP header a header field is sent as. */
	header?: string;
	/** A query list sent as one joined value (`include=a,b`). */
	join?: string;
	/**
	 * Procore's `filters[name]=value` query parameters, taken as one object:
	 * the wire name of each property (`filters[status][]`), and of each
	 * property of a nested range (`filters[due_date][min]`).
	 */
	grouped?: {
		prefix: string;
		wires: Readonly<Record<string, string>>;
		nested: Readonly<Record<string, Readonly<Record<string, string>>>>;
	};
};

// `unknown` because the query schema is raw JSON Schema from the manifest.
function groupedWires(prefix: string, schema: Record<string, unknown>) {
	const wires: Record<string, string> = {};
	const nested: Record<string, Record<string, string>> = {};
	const properties = isRecord(schema.properties) ? schema.properties : {};
	for (const [name, property] of Object.entries(properties)) {
		if (!isRecord(property)) continue;
		if (typeof property['x-corsair-wire'] === 'string') {
			wires[name] = property['x-corsair-wire'];
		}
		if (
			property['x-corsair-nested'] === true &&
			isRecord(property.properties)
		) {
			nested[name] = {};
			for (const [inner, innerSchema] of Object.entries(property.properties)) {
				if (
					isRecord(innerSchema) &&
					typeof innerSchema['x-corsair-wire'] === 'string'
				) {
					nested[name][inner] = innerSchema['x-corsair-wire'];
				}
			}
		}
	}
	return { prefix, wires, nested };
}

const fieldCache = new Map<string, readonly ProcoreInputField[]>();

/** Where each named input goes. Body fields are whatever is left over. */
export function procoreInputFields(id: string): readonly ProcoreInputField[] {
	let fields = fieldCache.get(id);
	if (fields) return fields;
	const operation = procoreOperationFor(id);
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
			throw new Error(`Procore field ${name} has an unknown location`);
		}
		return {
			name,
			in: location as ProcoreFieldLocation,
			wire:
				typeof record['x-corsair-name'] === 'string'
					? record['x-corsair-name']
					: name,
			...(typeof record['x-corsair-header'] === 'string'
				? { header: record['x-corsair-header'] }
				: {}),
			...(typeof record['x-corsair-join'] === 'string'
				? { join: record['x-corsair-join'] }
				: {}),
			...(typeof record['x-corsair-grouped'] === 'string'
				? { grouped: groupedWires(record['x-corsair-grouped'], record) }
				: {}),
		};
	});
	fieldCache.set(id, fields);
	return fields;
}

/**
 * The fields the input object at `path` declares (every union member's), for
 * an unknown-key error: names from the spec, never the keys the caller sent.
 */
export function procoreFieldsAt(
	id: string,
	path: readonly PropertyKey[],
): string[] {
	// `unknown` is necessary because the walk covers raw JSON Schema documents.
	let current: unknown = procoreOperationFor(id).input;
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
		for (const name of Object.keys(option.properties)) names.add(name);
	}
	return [...names];
}

/** Inputs whose values are field names or sort orders a vendor quotes back. */
const FIELD_NAME_KEY =
	/^\$?(sort|sortBy|sort_by|order|orderBy|order_by|include|fields|expand|select|groupBy|group_by|direction)$/i;

/**
 * Values the caller sent that are not customer data: members of a declared
 * enum and values of field-name inputs (include, sort_by...). The error scrub
 * leaves these, so the vendor's reason ("must be one of ...") survives (Y49).
 */
// `unknown` because the walk pairs a validated value with its raw JSON Schema.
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
		return listed || fieldName ? [value] : [];
	}
	if (Array.isArray(value)) {
		const items = options.find((option) => option.items !== undefined)?.items;
		const found = value.flatMap((item) =>
			plainSentValues(items, item, depth + 1, fieldName),
		);
		// A list of plain values goes out as one joined query value.
		if (
			value.length > 1 &&
			value.every((item) => typeof item === 'string' && found.includes(item))
		) {
			found.push(value.join(','));
		}
		return found;
	}
	if (typeof value !== 'object') return [];
	const found: string[] = [];
	for (const [key, inner] of Object.entries(value)) {
		const declared = options.find(
			(option) => isRecord(option.properties) && key in option.properties,
		);
		if (!declared || !isRecord(declared.properties)) continue;
		found.push(
			...plainSentValues(
				declared.properties[key],
				inner,
				depth + 1,
				FIELD_NAME_KEY.test(key),
			),
		);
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
	const operation = procoreOperationFor(id);
	// `unknown` is necessary because the walk covers raw JSON Schema documents.
	let current: unknown = mode === 'input' ? operation.input : operation.output;
	const parts: string[] = [];
	let rest = path;
	// A paged answer wraps the documented body in `{ data, ...paging }`.
	if (
		mode === 'output' &&
		path.length > 0 &&
		procorePagesWithHeaders(operation)
	) {
		const [first] = path;
		parts.push(String(first));
		if (first !== 'data') return parts.join('.');
		rest = path.slice(1);
	}
	for (const segment of rest) {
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

export type { ProcoreOpenApiSchema, ProcoreOperationDefinition };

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
