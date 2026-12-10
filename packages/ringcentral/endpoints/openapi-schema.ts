import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type {
	RingCentralOpenApiSchema,
	RingCentralOperationDefinition,
} from './manifest';
import { ringcentralDefinitions, ringcentralOperations } from './manifest';

// `unknown` is necessary because raw OpenAPI documents contain arbitrary provider schema keywords.
type OpenApiDocument = Record<string, unknown>;

// `unknown` is necessary because OpenAPI JSON values are untrusted until narrowed by this guard.
function isRecord(value: unknown): value is OpenApiDocument {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * `request` keeps the published contract for what a caller sends: required
 * fields, closed enums, patterns, and length and number limits. Objects keep
 * keys the spec doesn't list, so a field RingCentral adds before this plugin is
 * regenerated still reaches it; RingCentral ignores or refuses a key it doesn't know.
 * Objects the spec closes (`additionalProperties: false`) refuse extra keys.
 *
 * `response` parses what RingCentral sends: every field is optional and nullable,
 * enums are open and unknown fields pass through, so a field the provider adds
 * or leaves empty doesn't fail a read. Types the spec declares (string, number,
 * array, object) are still checked.
 */
type SchemaMode = 'request' | 'response';

/** A file field: a public URL, `{ url }`, `{ base64 }`, or (in TypeScript) a Blob. */
export const RingCentralFileInputSchema = z
	.union([FileInputSchema, z.instanceof(Blob)])
	.describe(FileInputSchema.description ?? 'A file');

function unionOf(options: z.ZodType[]): z.ZodType {
	const [first, second, ...rest] = options;
	if (!first) return z.never();
	if (!second) return first;
	return z.union([first, second, ...rest]);
}

/**
 * The spec's `pattern` as a RegExp (a phone number, a two-letter country code).
 * A pattern JavaScript can't compile is skipped rather than failing the whole
 * schema: RingCentral still checks it.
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
 * RingCentral adds later still parses, but never a value of another type.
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

// `unknown` is necessary because a reference resolves to a provider schema document.
function resolve(value: unknown): unknown {
	let current = value;
	for (let depth = 0; depth < 20; depth++) {
		if (!isRecord(current) || typeof current.$ref !== 'string') return current;
		current = ringcentralDefinitions[current.$ref];
	}
	return current;
}

/**
 * allOf members that are all objects merge into one object (a spec uses allOf
 * to attach a description to a $ref, or to build one object from its parts). Returns undefined
 * when a member is not a plain object.
 */
/** Keys of an allOf member that constrain nothing but the merged object. */
const METADATA_KEYS: ReadonlySet<string> = new Set([
	'required',
	'readOnly',
	'description',
	'title',
]);

/**
 * The schema of a definition built from `allOf` members, in request mode:
 * exported for the Y95 tests.
 */
export function ringcentralRequestSchemaOf(value: unknown): z.ZodType {
	return schemaFromOpenApi(value, 'request', new Map());
}

// `unknown` because allOf members are raw provider JSON Schema documents, resolved and checked below.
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
		// A member that only adds `required`, `readOnly` or a description
		// (`{ required: ["title"] }`) folds into the merged object; joined as an
		// intersection with an untyped schema it would drop both the required
		// list and the unknown-key check (Y95).
		if (Object.keys(part).every((key) => METADATA_KEYS.has(key))) {
			if (Array.isArray(part.required)) {
				for (const name of part.required) {
					if (typeof name === 'string') required.push(name);
				}
			}
			continue;
		}
		if (Array.isArray(part.oneOf) || Array.isArray(part.anyOf)) {
			return undefined;
		}
		// A string or number member (allOf used to attach a description to a $ref).
		if (part.type !== 'object' && !isRecord(part.properties)) return undefined;
		if (isRecord(part.properties)) {
			for (const [name, schema] of Object.entries(part.properties)) {
				// A property two members both declare must satisfy both, so neither
				// member's constraints (a minimum, an enum) are lost.
				properties[name] =
					name in properties ? { allOf: [properties[name], schema] } : schema;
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

/**
 * `allOf: [anyOf: [A, B], D]` as `anyOf: [allOf: [A, D], allOf: [B, D]]`, so a
 * request can be checked strictly (an intersection of strict objects rejects
 * every key the other side declares). Undefined unless exactly one member is a
 * union.
 */
// `unknown` is necessary because allOf members are provider JSON Schema values.
function distributeAllOf(members: unknown[]): OpenApiDocument | undefined {
	const unions = members.filter((member) => {
		const part = resolve(member);
		return (
			isRecord(part) && (Array.isArray(part.anyOf) || Array.isArray(part.oneOf))
		);
	});
	const union = unions.length === 1 ? resolve(unions[0]) : undefined;
	if (!isRecord(union)) return undefined;
	const options = Array.isArray(union.anyOf) ? union.anyOf : union.oneOf;
	if (!Array.isArray(options)) return undefined;
	const rest = members.filter((member) => member !== unions[0]);
	return {
		anyOf: options.map((option: unknown) => ({ allOf: [option, ...rest] })),
	};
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

/**
 * The spec's string formats, checked on requests only (Y103): `start:
 * "yesterday"` or a mistyped email is refused before it reaches RingCentral.
 * Answers are not held to them. A date-time may carry an offset, `Z` or
 * neither (RingCentral's own examples send `2016-02-23T00:00:00`).
 */
const REQUEST_FORMATS: Record<string, { schema: z.ZodType; message: string }> =
	{
		'date-time': {
			schema: z.iso.datetime({ offset: true, local: true }),
			message:
				'Invalid date-time: expected ISO 8601, e.g. 2026-04-09T10:00:00Z',
		},
		date: {
			schema: z.iso.date(),
			message: 'Invalid date: expected YYYY-MM-DD',
		},
		email: { schema: z.email(), message: 'Invalid email address' },
		uri: {
			schema: z.url(),
			message: 'Invalid URL: expected an absolute URL',
		},
		uuid: { schema: z.guid(), message: 'Invalid UUID' },
	};

/** References being built right now (conversion is synchronous). */
const building = new Set<string>();

// `unknown` is necessary because schema conversion starts with untrusted provider JSON.
/**
 * Response objects pass unknown keys through, so a field left out of a read
 * (`x-corsair-omit`: a join password, a PubNub key, a public post link, a
 * recording link) is also deleted from what RingCentral sends.
 */
function withoutFields(
	schema: z.ZodType,
	fields: readonly string[],
): z.ZodType {
	// `unknown` because the parsed value is any response object.
	return schema.transform((value: unknown) => {
		if (!isRecord(value)) return value;
		const copy = { ...value };
		for (const field of fields) delete copy[field];
		return copy;
	});
}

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
				const definition = ringcentralDefinitions[reference];
				schema = schemaFromOpenApi(definition, mode, cache);
				const omitted = definition?.['x-corsair-omit'];
				if (mode === 'response' && Array.isArray(omitted)) {
					schema = withoutFields(schema, omitted.map(String));
				}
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
		const merged = mergeAllOf(value.allOf);
		const distributed =
			strict && !merged ? distributeAllOf(value.allOf) : undefined;
		if (distributed) {
			const schema = schemaFromOpenApi(distributed, mode, cache);
			return withDescription(nullable ? schema.nullable() : schema, value);
		}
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
		schema = strict ? RingCentralFileInputSchema : z.string();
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
		const format =
			strict && typeof value.format === 'string'
				? REQUEST_FORMATS[value.format]
				: undefined;
		if (format) {
			stringSchema = stringSchema.refine(
				(text) => format.schema.safeParse(text).success,
				{ message: format.message },
			);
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
			// A request object is strict at every depth: an unknown key is a
			// mistake RingCentral would ignore or reject. A response keeps unknown
			// keys (see SchemaMode).
			let objectSchema =
				strict && value.additionalProperties !== true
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
							message: `RingCentral needs at least one of: ${alternatives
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
export const RingCentralEmptyResponseSchema = z
	.object({
		success: z
			.literal(true)
			.describe('RingCentral accepted the call; it answered with no body.'),
	})
	.strict();

// Built on first use, one operation at a time: converting every operation at
// import would build every response model for an instance that may call two.
const definitionCache = new Map<string, z.ZodType>();
// `unknown` is necessary because each cached request schema has its own fields.
const inputSchemaCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputSchemaCache = new Map<string, z.ZodType>();
const operationsById = new Map(
	ringcentralOperations.map((operation) => [operation.id, operation]),
);

export function ringcentralOperationFor(
	id: string,
): RingCentralOperationDefinition {
	const operation = operationsById.get(id);
	if (!operation) throw new Error('RingCentral operation is unavailable');
	return operation;
}

function buildInputSchema(
	operation: RingCentralOperationDefinition,
): z.ZodType {
	// Strict at every depth (request mode), so an unknown key fails here
	// instead of being dropped or sent on.
	return schemaFromOpenApi(operation.input, 'request', new Map());
}

// `unknown` is necessary because each operation's input has its own fields.
export function getRingCentralInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	let schema = inputSchemaCache.get(id);
	if (!schema) {
		schema = buildInputSchema(ringcentralOperationFor(id)) as z.ZodType<
			// `unknown` because each cached request schema has its own fields.
			Record<string, unknown>
		>;
		inputSchemaCache.set(id, schema);
	}
	return schema;
}

function buildOutputSchema(
	operation: RingCentralOperationDefinition,
	bodyOnly = false,
): z.ZodType {
	if (operation.response === 'empty') return RingCentralEmptyResponseSchema;
	if (operation.response === 'file') return FileOutputSchema;
	// The top-level response stays non-null: a null or empty body is malformed,
	// unless the spec documents a bodiless 2xx for the route (`emptyOk`).
	const schema = schemaFromOpenApi(
		operation.output,
		'response',
		definitionCache,
	);
	if (!operation.emptyOk) return schema;
	if (!bodyOnly) return z.union([schema, RingCentralEmptyResponseSchema]);
	// A body that came back is never the marker that stands for no body.
	return schema.refine(
		(value) => !RingCentralEmptyResponseSchema.safeParse(value).success,
		'the body is the empty-answer marker { success: true }, not the documented response',
	);
}

const omittedFieldCache = new Map<string, readonly string[]>();

/**
 * Every `x-corsair-omit` name in the definitions an operation's output
 * reaches (a bridge's `password`, a subscription's PubNub `encryptionKey`,
 * a webinar's `hostJoinUri`). A write whose answer doesn't parse is returned
 * as it came (Y90), so these are deleted from it by name first (Y110).
 */
export function ringcentralOmittedFields(id: string): readonly string[] {
	const cached = omittedFieldCache.get(id);
	if (cached) return cached;
	const found = new Set<string>();
	const seen = new Set<string>();
	// `unknown` because the manifest's JSON Schema nodes are free-form.
	const visit = (node: unknown, depth: number) => {
		if (depth > 64) return;
		if (Array.isArray(node)) {
			for (const item of node) visit(item, depth + 1);
			return;
		}
		if (!isRecord(node)) return;
		const reference = node.$ref;
		if (typeof reference === 'string' && !seen.has(reference)) {
			seen.add(reference);
			visit(ringcentralDefinitions[reference], depth + 1);
		}
		for (const [key, value] of Object.entries(node)) {
			if (key === 'example' || key === 'examples' || key === 'enum') continue;
			if (key === 'x-corsair-omit' && Array.isArray(value)) {
				for (const name of value) found.add(String(name));
				continue;
			}
			visit(value, depth + 1);
		}
	};
	visit(ringcentralOperationFor(id).output, 0);
	const names = [...found];
	omittedFieldCache.set(id, names);
	return names;
}

/**
 * The answer with every named field deleted at any depth, copied rather than
 * changed in place. Used on a landed write's raw answer, where the output
 * schema's own drops never ran (Y110).
 */
// `unknown` because the raw answer is whatever RingCentral sent.
export function withoutRingCentralFields(
	value: unknown,
	names: readonly string[],
	depth = 0,
): unknown {
	if (names.length === 0 || depth > 64) return value;
	if (Array.isArray(value)) {
		return value.map((item) =>
			withoutRingCentralFields(item, names, depth + 1),
		);
	}
	if (!isRecord(value)) return value;
	// `unknown` because each kept field keeps its raw value.
	const copy: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (names.includes(key)) continue;
		copy[key] = withoutRingCentralFields(inner, names, depth + 1);
	}
	return copy;
}

/** The response schema of one manifest definition (what a read of that shape returns). */
export function ringcentralDefinitionOutputSchema(name: string): z.ZodType {
	return schemaFromOpenApi({ $ref: name }, 'response', definitionCache);
}

export function getRingCentralOutputSchema(id: string): z.ZodType {
	let schema = outputSchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(ringcentralOperationFor(id));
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
export function getRingCentralResponseBodySchema(id: string): z.ZodType {
	let schema = bodySchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(ringcentralOperationFor(id), true);
		bodySchemaCache.set(id, schema);
	}
	return schema;
}

/** `input` and `output` are getters, so a schema is built only when something reads it. */
export function ringcentralSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getRingCentralInputSchema(id);
		},
		get output() {
			return getRingCentralOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const record: Record<string, z.ZodType> = {};
	for (const { id } of ringcentralOperations) {
		Object.defineProperty(record, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return record;
}

/** Every operation's schemas by id. Reading a key builds that schema (then cached). */
export const ringcentralInputSchemas = lazyRecord(getRingCentralInputSchema);
export const ringcentralOutputSchemas = lazyRecord(getRingCentralOutputSchema);

/**
 * - `path`, `query`, `header`: the named parameter.
 * - `body`: one field of the JSON body or form (the default).
 */
export type RingCentralFieldLocation = 'path' | 'query' | 'header' | 'body';

/** The locations `createRingCentralOperation` sends; any other fails at load. */
const FIELD_LOCATIONS: ReadonlySet<string> = new Set<RingCentralFieldLocation>([
	'path',
	'query',
	'header',
	'body',
]);

export type RingCentralInputField = {
	name: string;
	in: RingCentralFieldLocation;
	/** The HTTP header a header field is sent as (`RCExtensionId`). */
	header?: string;
	/** A query list sent as one joined value (`status=Pending,Completed`). */
	join?: string;
	/**
	 * The name a body field is sent as when it differs from the input's: the
	 * bridged call's `telephonySessionId` is also the path's, so the input
	 * takes it as `targetTelephonySessionId`.
	 */
	wire?: string;
};

const fieldCache = new Map<string, readonly RingCentralInputField[]>();

/** Where each named input goes. Body fields are whatever is left over. */
export function ringcentralInputFields(
	id: string,
): readonly RingCentralInputField[] {
	let fields = fieldCache.get(id);
	if (fields) return fields;
	const operation = ringcentralOperationFor(id);
	const properties = isRecord(operation.input.properties)
		? operation.input.properties
		: {};
	fields = Object.entries(properties).map(([name, property]) => {
		const record = isRecord(property) ? property : {};
		const location = record['x-corsair-in'] ?? 'body';
		// A location the request builder doesn't send would drop the value silently.
		if (typeof location !== 'string' || !FIELD_LOCATIONS.has(location)) {
			throw new Error(
				`ringcentral ${id}: input ${name} goes to ${String(location)}, which the plugin does not send`,
			);
		}
		return {
			name,
			in: location as RingCentralFieldLocation,
			...(typeof record['x-corsair-header'] === 'string'
				? { header: record['x-corsair-header'] }
				: {}),
			...(typeof record['x-corsair-join'] === 'string'
				? { join: record['x-corsair-join'] }
				: {}),
			...(typeof record['x-corsair-wire'] === 'string'
				? { wire: record['x-corsair-wire'] }
				: {}),
		};
	});
	for (const field of fields) {
		// Only a body field is renamed on the way out; anywhere else the
		// value would go out under the input's name.
		if (field.wire !== undefined && field.in !== 'body') {
			throw new Error(
				`ringcentral ${id}: input ${field.name} is sent as ${field.wire}, which only a body field can be`,
			);
		}
	}
	fieldCache.set(id, fields);
	return fields;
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
	const operation = ringcentralOperationFor(id);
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

export type { RingCentralOpenApiSchema, RingCentralOperationDefinition };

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
