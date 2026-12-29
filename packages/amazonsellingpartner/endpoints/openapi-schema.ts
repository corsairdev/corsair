import { z } from 'zod';
import type {
	AmazonSellingPartnerOpenApiSchema,
	AmazonSellingPartnerOperationDefinition,
} from './manifest';
import {
	amazonsellingpartnerDefinitions,
	amazonsellingpartnerOperations,
} from './manifest';

// `unknown` is necessary because raw OpenAPI documents contain arbitrary provider schema keywords.
type OpenApiDocument = Record<string, unknown>;

// `unknown` is necessary because OpenAPI JSON values are untrusted until narrowed by this guard.
function isRecord(value: unknown): value is OpenApiDocument {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * `request` keeps the published contract for what a caller sends: required
 * fields, closed enums, patterns, and length and number limits. Objects
 * refuse keys the spec doesn't list, at every depth, so a typo or a field the
 * route doesn't take fails before anything is sent; free-form objects
 * (metadata, `additionalProperties`) keep any key.
 *
 * `response` parses what Amazon SP-API sends: every field is optional and nullable,
 * enums are open and unknown fields pass through, so a field the provider adds
 * or leaves empty doesn't fail a read. Types the spec declares (string, number,
 * array, object) are still checked.
 */
type SchemaMode = 'request' | 'response';

function unionOf(options: z.ZodType[]): z.ZodType {
	const [first, second, ...rest] = options;
	if (!first) return z.never();
	if (!second) return first;
	return z.union([first, second, ...rest]);
}

const UUID_TEXT =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE_TEXT = /^\d{4}-\d{2}-\d{2}$/;
// ISO 8601: seconds, fractions and the offset are optional, and an offset may
// be hours only (`-07`, as some vendors' examples write it).
const DATE_TIME_TEXT =
	/^(\d{4}-\d{2}-\d{2})[Tt ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:[Zz]|[+-]\d{2}(?::?\d{2})?)?$/;
const EMAIL_TEXT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** A calendar date that exists (no 2026-02-30). */
function isRealDate(text: string): boolean {
	const date = new Date(`${text}T00:00:00Z`);
	return (
		!Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text
	);
}

/** An ISO 8601 date-time on a real date and clock. */
function isDateTime(text: string): boolean {
	const parts = DATE_TIME_TEXT.exec(text);
	return (
		parts !== null &&
		isRealDate(parts[1] ?? '') &&
		Number(parts[2]) < 24 &&
		Number(parts[3]) < 60 &&
		Number(parts[4] ?? 0) < 61
	);
}

/** An absolute URL with a scheme. */
function isAbsoluteUrl(text: string): boolean {
	try {
		return /^[a-z][a-z0-9+.-]*:$/i.test(new URL(text).protocol);
	} catch {
		return false;
	}
}

/**
 * The spec's string formats, checked on inputs (Y103): a date of "yesterday"
 * or an id that isn't a UUID is refused before anything is sent. A `date`
 * also takes a full date-time, which some specs document for date fields.
 * Answers are not checked against them: the vendor's own values pass as they
 * come.
 */
const STRING_FORMATS: Record<
	string,
	{ test: (text: string) => boolean; message: string }
> = {
	uuid: { test: (text) => UUID_TEXT.test(text), message: 'Invalid UUID' },
	uuid4: { test: (text) => UUID_TEXT.test(text), message: 'Invalid UUID' },
	date: {
		test: (text) =>
			DATE_TEXT.test(text) ? isRealDate(text) : isDateTime(text),
		message: 'Invalid date: expected YYYY-MM-DD',
	},
	'date-time': {
		test: isDateTime,
		message: 'Invalid date-time: expected ISO 8601, like 2026-12-10T09:30:00Z',
	},
	email: {
		test: (text) => EMAIL_TEXT.test(text),
		message: 'Invalid email address',
	},
	uri: {
		test: isAbsoluteUrl,
		message: 'Invalid URL: expected an absolute URL',
	},
};

/**
 * The spec's `pattern` as a RegExp (a hex hash, a handle).
 * A pattern JavaScript can't compile is skipped rather than failing the whole
 * schema: Amazon SP-API still checks it.
 */
// `unknown` is necessary because the keyword comes from provider JSON.
function patternOf(value: unknown): RegExp | undefined {
	if (typeof value !== 'string') return undefined;
	try {
		// `\p{L}` and other property escapes need the `u` flag.
		return /\\[pP]\{/.test(value) ? new RegExp(value, 'u') : new RegExp(value);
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
 * Amazon SP-API adds later still parses, but never a value of another type.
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
		current = amazonsellingpartnerDefinitions[current.$ref];
	}
	return current;
}

/** Keys an allOf member may carry without being a schema of its own (Y95). */
const ANNOTATION_KEYS: ReadonlySet<string> = new Set([
	'required',
	'readOnly',
	'writeOnly',
	'description',
	'title',
	'example',
	'examples',
	'deprecated',
	'nullable',
]);

function isAnnotationOnly(member: OpenApiDocument): boolean {
	const keys = Object.keys(member);
	return keys.length > 0 && keys.every((key) => ANNOTATION_KEYS.has(key));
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
		let part = resolve(member);
		if (isRecord(part) && Array.isArray(part.allOf)) {
			part = mergeAllOf(part.allOf);
		}
		if (!isRecord(part)) return undefined;
		// A member with only annotations (`required`, `readOnly`, a description) adds
		// its required names to the object; it is not a schema of its own (Y95).
		if (isAnnotationOnly(part)) {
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
 * A union member's object schemas: itself, or the members of the union it is
 * (Polar's SystemEvent inside Event), followed a few levels deep.
 */
// `unknown` because union members are raw provider JSON Schema documents.
function objectsOf(member: unknown, depth = 0): unknown[] {
	const resolved = resolve(member);
	if (!isRecord(resolved) || isRecord(resolved.properties) || depth > 4) {
		return [resolved];
	}
	const list = Array.isArray(resolved.oneOf)
		? resolved.oneOf
		: Array.isArray(resolved.anyOf)
			? resolved.anyOf
			: undefined;
	if (!list) return [resolved];
	return list
		.filter((entry) => !isNullSchema(entry))
		.flatMap((entry) => objectsOf(entry, depth + 1));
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
	const objects = members.map((member) => objectsOf(member));
	const first = objects[0]?.[0];
	if (!isRecord(first) || !isRecord(first.properties)) return undefined;
	for (const property of Object.keys(first.properties)) {
		// A member that is itself a union takes every tag its members fix.
		const values = objects.map((parts) => {
			const tags = parts.map((part) =>
				isRecord(part) && isRecord(part.properties)
					? constantsOf(part.properties[property])
					: undefined,
			);
			if (tags.some((entry) => entry === undefined)) return undefined;
			return [...new Set((tags as unknown[][]).flat())];
		});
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
 * A request body's tagged members (q2-gen.py `x-corsair-variants`): the tag
 * property and, per tag value, that member's own schema for each field.
 */
// `unknown` because the manifest entry is raw JSON.
function variantsOf(
	value: unknown,
):
	| { property: string; members: Record<string, Record<string, unknown>> }
	| undefined {
	if (!isRecord(value) || typeof value.property !== 'string') return undefined;
	if (!isRecord(value.members)) return undefined;
	const members: Record<string, Record<string, unknown>> = {};
	for (const [tag, fields] of Object.entries(value.members)) {
		if (isRecord(fields)) members[tag] = fields;
	}
	return { property: value.property, members };
}

/** References being built right now (conversion is synchronous). */
const building = new Set<string>();

// `unknown` is necessary because schema conversion starts with untrusted provider JSON.
export function schemaFromOpenApi(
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
					amazonsellingpartnerDefinitions[reference],
					mode,
					cache,
				);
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

	const allOf = Array.isArray(value.allOf) ? value.allOf : undefined;
	const [onlyMember] = allOf ?? [];
	if (
		allOf?.length === 1 &&
		isRecord(onlyMember) &&
		typeof onlyMember.$ref === 'string' &&
		!isRecord(value.properties)
	) {
		// `allOf: [$ref]` only attaches a description to a reference: build the
		// reference itself, so a definition that contains itself stays lazy.
		const schema = schemaFromOpenApi(onlyMember, mode, cache);
		return withDescription(nullable ? schema.nullable() : schema, value);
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
			: value.allOf
					.filter((member) => !(isRecord(member) && isAnnotationOnly(member)))
					.map((member) => schemaFromOpenApi(member, mode, cache))
					.reduce((left, right) => z.intersection(left, right));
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
		const format = strict ? STRING_FORMATS[String(value.format)] : undefined;
		if (format) {
			stringSchema = stringSchema.refine(format.test, {
				message: format.message,
			});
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
			// A request object refuses keys the spec doesn't list, at every depth
			// (Y36), unless it is free-form (no properties, or any key allowed by
			// `additionalProperties`). Answers keep unknown keys (see SchemaMode).
			const freeForm =
				Object.keys(properties).length === 0 ||
				value.additionalProperties === true ||
				isRecord(value.additionalProperties);
			// Named fields plus typed extra keys (event metadata: `_cost`, `_llm`,
			// then scalars): a request checks the extra values as well.
			const extra =
				strict &&
				Object.keys(properties).length > 0 &&
				isRecord(value.additionalProperties)
					? schemaFromOpenApi(value.additionalProperties, mode, cache)
					: undefined;
			let objectSchema = extra
				? z.object(shape).catchall(extra)
				: strict && !freeForm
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
							message: `Amazon SP-API needs at least one of: ${alternatives
								.map((names) => names.join(' + '))
								.join(', ')}`,
						});
					}
				});
			}
			// A body flattened from a tagged union (x-corsair-variants): each
			// field that differs between members must also parse as the member
			// its tag names, not only as whichever member happens to fit.
			const variants = strict
				? variantsOf(value['x-corsair-variants'])
				: undefined;
			if (variants) {
				const members = new Map(
					Object.entries(variants.members).map(([tag, fields]) => [
						tag,
						Object.entries(fields).map(
							([name, field]) =>
								[name, schemaFromOpenApi(field, mode, cache)] as const,
						),
					]),
				);
				objectSchema = objectSchema.superRefine((input, ctx) => {
					const given = input as Record<string, unknown>;
					const tag = given[variants.property];
					const fields = typeof tag === 'string' ? members.get(tag) : undefined;
					for (const [name, field] of fields ?? []) {
						if (given[name] === undefined || given[name] === null) continue;
						const parsed = field.safeParse(given[name]);
						if (parsed.success) continue;
						for (const issue of parsed.error.issues) {
							// The issue keeps its code: an unknown key is still reported by
							// count and the member's field names, never the key sent (Y47).
							ctx.addIssue({
								...issue,
								path: [name, ...issue.path],
								message: `${issue.message} (for ${variants.property} ${tag})`,
							});
						}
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
export const AmazonSellingPartnerEmptyResponseSchema = z
	.object({
		success: z
			.literal(true)
			.describe('Amazon SP-API accepted the call; it answered with no body.'),
	})
	.strict();

// Built on first use, one operation at a time: converting every operation at
// import would build every response model for an instance that may call two.
const definitionCache = new Map<string, z.ZodType>();
// `unknown` is necessary because each cached request schema has its own fields.
const inputSchemaCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputSchemaCache = new Map<string, z.ZodType>();
const operationsById = new Map(
	amazonsellingpartnerOperations.map((operation) => [operation.id, operation]),
);

export function amazonsellingpartnerOperationFor(
	id: string,
): AmazonSellingPartnerOperationDefinition {
	const operation = operationsById.get(id);
	if (!operation) throw new Error('Amazon SP-API operation is unavailable');
	return operation;
}

function buildInputSchema(
	operation: AmazonSellingPartnerOperationDefinition,
): z.ZodType {
	const schema = schemaFromOpenApi(operation.input, 'request', new Map());
	// With no body every field is a path, query or header parameter, so an
	// unknown key can only be a mistake (it would be dropped silently).
	return operation.request === 'none' && schema instanceof z.ZodObject
		? schema.strict()
		: schema;
}

// `unknown` is necessary because each operation's input has its own fields.
export function getAmazonSellingPartnerInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	let schema = inputSchemaCache.get(id);
	if (!schema) {
		schema = buildInputSchema(
			amazonsellingpartnerOperationFor(id),
		) as z.ZodType<
			// `unknown` because each cached request schema has its own fields.
			Record<string, unknown>
		>;
		inputSchemaCache.set(id, schema);
	}
	return schema;
}

function buildOutputSchema(
	operation: AmazonSellingPartnerOperationDefinition,
	bodyOnly = false,
): z.ZodType {
	if (operation.response === 'empty')
		return AmazonSellingPartnerEmptyResponseSchema;
	// The top-level response stays non-null: a null or empty body is malformed,
	// unless the spec documents a bodiless 2xx for the route (`emptyOk`).
	const schema = schemaFromOpenApi(
		operation.output,
		'response',
		definitionCache,
	);
	if (!operation.emptyOk) return schema;
	if (!bodyOnly)
		return z.union([schema, AmazonSellingPartnerEmptyResponseSchema]);
	// A body that came back is never the marker that stands for no body.
	return schema.refine(
		(value) =>
			!AmazonSellingPartnerEmptyResponseSchema.safeParse(value).success,
		'the body is the empty-answer marker { success: true }, not the documented response',
	);
}

export function getAmazonSellingPartnerOutputSchema(id: string): z.ZodType {
	let schema = outputSchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(amazonsellingpartnerOperationFor(id));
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
export function getAmazonSellingPartnerResponseBodySchema(
	id: string,
): z.ZodType {
	let schema = bodySchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(amazonsellingpartnerOperationFor(id), true);
		bodySchemaCache.set(id, schema);
	}
	return schema;
}

/** `input` and `output` are getters, so a schema is built only when something reads it. */
export function amazonsellingpartnerSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getAmazonSellingPartnerInputSchema(id);
		},
		get output() {
			return getAmazonSellingPartnerOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const record: Record<string, z.ZodType> = {};
	for (const { id } of amazonsellingpartnerOperations) {
		Object.defineProperty(record, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return record;
}

/** Every operation's schemas by id. Reading a key builds that schema (then cached). */
export const amazonsellingpartnerInputSchemas = lazyRecord(
	getAmazonSellingPartnerInputSchema,
);
export const amazonsellingpartnerOutputSchemas = lazyRecord(
	getAmazonSellingPartnerOutputSchema,
);

/**
 * - `path`, `query`, `header`: the named parameter.
 * - `body`: one field of the JSON body (the default).
 * - `rawBody`: the whole body (a JSON array or a file the route takes as-is).
 * - `select`: what a download operation picks from its source answer; never sent.
 */
export type AmazonSellingPartnerFieldLocation =
	| 'path'
	| 'query'
	| 'header'
	| 'body'
	| 'rawBody'
	| 'select';

const HANDLED_LOCATIONS: ReadonlySet<string> = new Set([
	'path',
	'query',
	'header',
	'body',
	'rawBody',
	'select',
]);

export type AmazonSellingPartnerInputField = {
	name: string;
	in: AmazonSellingPartnerFieldLocation;
	/** The name on the wire when the input renames it (a body field that clashes with a path id). */
	wire: string;
	/** The HTTP header a header field is sent as. */
	header?: string;
	/** A query list sent as one value, its items joined with the spec's separator. */
	join?: string;
};

const fieldCache = new Map<string, readonly AmazonSellingPartnerInputField[]>();

/** Where each named input goes. Body fields are whatever is left over. */
export function amazonsellingpartnerInputFields(
	id: string,
): readonly AmazonSellingPartnerInputField[] {
	let fields = fieldCache.get(id);
	if (fields) return fields;
	const operation = amazonsellingpartnerOperationFor(id);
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
			throw new Error(`Amazon SP-API field ${name} has an unknown location`);
		}
		return {
			name,
			in: location as AmazonSellingPartnerFieldLocation,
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
		};
	});
	fieldCache.set(id, fields);
	return fields;
}

/**
 * The fields the object at `path` declares (every union member's), for an
 * unknown-key error: names from the spec, never the keys the caller sent.
 */
export function amazonsellingpartnerFieldsAt(
	id: string,
	path: readonly PropertyKey[],
	mode: 'input' | 'output',
): string[] {
	const operation = amazonsellingpartnerOperationFor(id);
	// `unknown` is necessary because the walk covers raw JSON Schema documents.
	let current: unknown = mode === 'input' ? operation.input : operation.output;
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
	const operation = amazonsellingpartnerOperationFor(id);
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

export type {
	AmazonSellingPartnerOpenApiSchema,
	AmazonSellingPartnerOperationDefinition,
};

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
