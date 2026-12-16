import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type {
	MicrosoftFabricOpenApiSchema,
	MicrosoftFabricOperationDefinition,
} from './manifest';
import {
	microsoftfabricDefinitions,
	microsoftfabricOperations,
} from './manifest';

// `unknown` is necessary because raw OpenAPI documents contain arbitrary provider schema keywords.
type OpenApiDocument = Record<string, unknown>;

// `unknown` is necessary because OpenAPI JSON values are untrusted until narrowed by this guard.
function isRecord(value: unknown): value is OpenApiDocument {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * `request` keeps the published contract for what a caller sends: required
 * fields, closed enums, patterns, and length and number limits. Objects keep
 * keys the spec doesn't list, so a field Fabric adds before this plugin is
 * regenerated still reaches it; Fabric ignores or refuses a key it doesn't know.
 * Objects the spec closes (`additionalProperties: false`) refuse extra keys.
 *
 * `response` parses what Fabric sends: every field is optional and nullable,
 * enums are open and unknown fields pass through, so a field the provider adds
 * or leaves empty doesn't fail a read. Types the spec declares (string, number,
 * array, object) are still checked.
 */
type SchemaMode = 'request' | 'response';

/** A file field: a public URL, `{ url }`, `{ base64 }`, or (in TypeScript) a Blob. */
export const MicrosoftFabricFileInputSchema = z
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
 * schema: Fabric still checks it.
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
/** The string formats an input is checked against before it is sent (Y103). */
const FORMATS: Record<
	string,
	{ name: string; check: (text: string) => boolean }
> = {
	uuid: {
		name: 'a UUID (8-4-4-4-12 hex digits)',
		check: (text) =>
			/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
				text,
			),
	},
	date: {
		name: 'a date (YYYY-MM-DD)',
		check: (text) =>
			/^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text)),
	},
	'date-time': {
		name: 'a date and time (ISO 8601, e.g. 2026-01-31T09:00:00Z)',
		check: (text) =>
			/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/i.test(
				text,
			) && !Number.isNaN(Date.parse(text.replace(' ', 'T'))),
	},
	email: {
		name: 'an email address',
		check: (text) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text),
	},
	uri: {
		name: 'an absolute URL',
		check: (text) => {
			try {
				return Boolean(new URL(text).protocol);
			} catch {
				return false;
			}
		},
	},
	duration: {
		name: 'an ISO 8601 duration (e.g. PT5H)',
		check: (text) =>
			/^-?P(?!$)(?:\d+(?:\.\d+)?Y)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?W)?(?:\d+(?:\.\d+)?D)?(?:T(?=\d)(?:\d+(?:\.\d+)?H)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?S)?)?$/.test(
				text,
			),
	},
};

const NUMERIC_STRING = /^-?\d+(\.\d+)?$/;

function withDescription(schema: z.ZodType, value: OpenApiDocument) {
	return typeof value.description === 'string'
		? schema.describe(value.description)
		: schema;
}

/**
 * An open enum for responses: any value of the declared type, so a status
 * Fabric adds later still parses, but never a value of another type.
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

// `unknown` is necessary because a reference resolves to a provider schema document.
function resolve(value: unknown): unknown {
	let current = value;
	for (let depth = 0; depth < 20; depth++) {
		if (!isRecord(current) || typeof current.$ref !== 'string') return current;
		current = microsoftfabricDefinitions[current.$ref];
	}
	return current;
}

/**
 * allOf members that are all objects merge into one object (a spec uses allOf
 * to attach a description to a $ref, or to build one object from its parts). Returns undefined
 * when a member is not a plain object.
 */
/** Keys an allOf member may carry and still fold into the merged object. */
const FOLDED_KEYS = new Set([
	'required',
	'readOnly',
	'description',
	'title',
	'nullable',
]);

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
		if (Array.isArray(part.oneOf) || Array.isArray(part.anyOf)) {
			return undefined;
		}
		// A member that only adds `required`, `readOnly` or a description folds
		// into the object (Y95); a string or number member (allOf attaching a
		// description to a $ref) does not merge.
		const onlyMeta = Object.keys(part).every((key) => FOLDED_KEYS.has(key));
		if (part.type !== 'object' && !isRecord(part.properties) && !onlyMeta) {
			return undefined;
		}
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
					microsoftfabricDefinitions[reference],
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
						// The parent's own `required` list counts too (Y95).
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
		schema = strict ? MicrosoftFabricFileInputSchema : z.string();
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
		// The spec's format, checked before the call is sent (Y103).
		const format = strict ? FORMATS[String(value.format)] : undefined;
		if (format) {
			stringSchema = stringSchema.refine(format.check, {
				message: `Expected ${format.name}`,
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
			value.additionalProperties !== false &&
			!isRecord(value.additionalProperties)
		) {
			// No declared properties: a free-form object (JSON Schema's default),
			// whose keys Fabric defines elsewhere (job execution data, per-item options).
			// `unknown` because its values are whatever the caller's item type takes.
			schema = z.record(z.string(), z.unknown());
		} else if (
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
				// Server-set fields (an id, a created time) are never sent, but a request
				// may carry them back from a read (ARM's read-then-PUT update): they are
				// accepted here and left out by `withoutReadOnly` before sending.
				if (strict && isRecord(property) && property.readOnly === true) {
					shape[name] = z
						.unknown()
						.optional()
						.describe('Set by Fabric; left out when sent.');
					continue;
				}
				const propertySchema = schemaFromOpenApi(property, mode, cache);
				shape[name] =
					strict && required.includes(name)
						? propertySchema
						: strict
							? propertySchema.optional()
							: propertySchema.nullish();
			}
			// A request object is strict at every depth: an unknown key is a
			// mistake Fabric would ignore or reject. A response keeps unknown
			// keys (see SchemaMode).
			const objectSchema =
				strict && value.additionalProperties !== true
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
export const MicrosoftFabricEmptyResponseSchema = z
	.object({
		success: z
			.literal(true)
			.describe('Fabric accepted the call; it answered with no body.'),
		status: z
			.number()
			.optional()
			.describe(
				'The 2xx status Fabric answered with, on a route that usually answers with a body.',
			),
		etag: z
			.string()
			.optional()
			.describe(
				'The `ETag` Fabric answered with, for the matching `If-Match` input.',
			),
	})
	.strict();

// Built on first use, one operation at a time: converting every operation at
// import would build every response model for an instance that may call two.
const definitionCache = new Map<string, z.ZodType>();
// `unknown` is necessary because each cached request schema has its own fields.
const inputSchemaCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputSchemaCache = new Map<string, z.ZodType>();
const operationsById = new Map(
	microsoftfabricOperations.map((operation) => [operation.id, operation]),
);

export function microsoftfabricOperationFor(
	id: string,
): MicrosoftFabricOperationDefinition {
	const operation = operationsById.get(id);
	if (!operation) throw new Error('Fabric operation is unavailable');
	return operation;
}

function buildInputSchema(
	operation: MicrosoftFabricOperationDefinition,
): z.ZodType {
	const union = variantUnionOf(operation);
	if (union) return variantInputSchema(operation, union);
	// Strict at every depth (request mode), so an unknown key fails here
	// instead of being dropped or sent on.
	return schemaFromOpenApi(operation.input, 'request', new Map());
}

/** One kind's body: its fields flattened from the kind's definition (`ScheduledAlertRule`). */
type VariantBody = {
	type: 'object';
	properties: Record<string, unknown>;
	required?: string[];
};
type VariantUnion = { tag: string; variants: Record<string, VariantBody> };

/** A body that is one of several kinds (`kind: 'Scheduled'`): its tag and each kind's fields. */
function variantUnionOf(
	operation: MicrosoftFabricOperationDefinition,
): VariantUnion | undefined {
	const union = (operation.input as Record<string, unknown>)['x-corsair-union'];
	if (
		!isRecord(union) ||
		typeof union.tag !== 'string' ||
		!isRecord(union.variants)
	)
		return undefined;
	return union as VariantUnion;
}

/**
 * The fields of the kind a body names (`ScheduledAlertRule`'s for
 * `kind: 'Scheduled'`), or undefined when the operation's body is not a union.
 */
export function microsoftfabricVariantFields(
	operation: MicrosoftFabricOperationDefinition,
	// `unknown` because the input is any validated value.
	input: Record<string, unknown>,
): Record<string, unknown> | undefined {
	const union = variantUnionOf(operation);
	const tag = union ? input[union.tag] : undefined;
	return union && typeof tag === 'string'
		? union.variants[tag]?.properties
		: undefined;
}

/**
 * The input of an operation whose body is one of several kinds: the merged
 * fields say what any kind takes, so the body fields are checked again
 * against the kind the tag names (Y102). An error names that kind's field
 * (`properties.displayName`), not "Invalid input" of a union.
 */
function variantInputSchema(
	operation: MicrosoftFabricOperationDefinition,
	union: VariantUnion,
): z.ZodType {
	const properties = isRecord(operation.input.properties)
		? operation.input.properties
		: {};
	// Fields every kind declares differently are left to the kind's own check.
	const loose: Record<string, unknown> = {};
	for (const [name, property] of Object.entries(properties)) {
		loose[name] =
			isRecord(property) && property['x-corsair-merged'] === true
				? { description: property.description }
				: property;
	}
	const merged = schemaFromOpenApi(
		{ ...operation.input, properties: loose },
		'request',
		new Map(),
	);
	const kinds = new Map<string, z.ZodType>();
	return merged.superRefine((value, ctx) => {
		if (!isRecord(value)) return;
		const tag = value[union.tag];
		const variant = typeof tag === 'string' ? union.variants[tag] : undefined;
		if (!variant) return;
		let schema = kinds.get(tag as string);
		if (!schema) {
			schema = schemaFromOpenApi(variant, 'request', new Map());
			kinds.set(tag as string, schema);
		}
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, inner] of Object.entries(value)) {
			const property = properties[name];
			if (isRecord(property) && property['x-corsair-in'] === 'body')
				body[name] = inner;
		}
		const checked = schema.safeParse(body);
		if (checked.success) return;
		for (const issue of checked.error.issues) {
			const unknown =
				issue.code === 'unrecognized_keys' ? issue.keys.length : 0;
			ctx.addIssue({
				code: 'custom',
				path: [...issue.path],
				message:
					issue.code === 'unrecognized_keys'
						? `${unknown} unknown field${unknown === 1 ? '' : 's'} for ${union.tag} ${tag}`
						: issue.message,
			});
		}
	});
}

// `unknown` is necessary because each operation's input has its own fields.
export function getMicrosoftFabricInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	let schema = inputSchemaCache.get(id);
	if (!schema) {
		schema = buildInputSchema(microsoftfabricOperationFor(id)) as z.ZodType<
			// `unknown` because each cached request schema has its own fields.
			Record<string, unknown>
		>;
		inputSchemaCache.set(id, schema);
	}
	return schema;
}

/**
 * What a long-running call returns when Fabric answers 202 Accepted: the
 * call runs in the background, and the header Fabric answered with says
 * where to follow it.
 */
export const MicrosoftFabricAcceptedSchema = z
	.object({
		status: z
			.literal('Running')
			.describe(
				'Fabric accepted the call (202) and runs it in the background.',
			),
		operationId: z
			.string()
			.optional()
			.describe(
				'The background operation id (the `x-ms-operation-id` header).',
			),
		location: z
			.string()
			.optional()
			.describe('The status URL Fabric answered with (the `Location` header).'),
		jobInstanceId: z
			.string()
			.optional()
			.describe(
				'For a job run or cancel: the job instance, to read with jobs.getInstance.',
			),
		retryAfterSeconds: z
			.number()
			.optional()
			.describe(
				'How long Fabric asks to wait before polling (the `Retry-After` header).',
			),
	})
	.strict();

function buildOutputSchema(
	operation: MicrosoftFabricOperationDefinition,
): z.ZodType {
	let schema: z.ZodType;
	if (operation.response === 'empty')
		schema = MicrosoftFabricEmptyResponseSchema;
	else if (operation.response === 'file') schema = FileOutputSchema;
	else if (operation.response === 'auto')
		// `unknown` because the result is whatever the operation produced: JSON or a file.
		schema = z.union([FileOutputSchema, z.unknown()]);
	// The top-level response stays non-null: a null body is malformed.
	else
		schema = schemaFromOpenApi(operation.output, 'response', definitionCache);
	// An empty 2xx is success on every route (Y105).
	if (operation.response !== 'empty')
		schema = z.union([schema, MicrosoftFabricEmptyResponseSchema]);
	if (operation.accepted)
		schema = z.union([MicrosoftFabricAcceptedSchema, schema]);
	// A write that landed is never reported as an error (Y90).
	return operation.method === 'GET'
		? schema
		: z.union([schema, MicrosoftFabricLandedSchema]);
}

/**
 * What a write returns when Fabric answered 2xx with a body the route does
 * not document (none, HTML, another shape): it landed, so it is reported as
 * done, with the status and the raw answer (Y90).
 */
export const MicrosoftFabricLandedSchema = z
	.object({
		success: z.literal(true),
		status: z.number().describe('The 2xx status Fabric answered with.'),
		note: z
			.string()
			.describe(
				'What was unexpected about the answer; the write itself landed.',
			),
		// `unknown` because the answer did not match what the route documents.
		body: z.unknown().optional().describe('The answer as Fabric sent it.'),
	})
	.strict();

/** The response schema of one manifest definition (what a read of that shape returns). */
export function microsoftfabricDefinitionOutputSchema(name: string): z.ZodType {
	return schemaFromOpenApi({ $ref: name }, 'response', definitionCache);
}

export function getMicrosoftFabricOutputSchema(id: string): z.ZodType {
	let schema = outputSchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(microsoftfabricOperationFor(id));
		outputSchemaCache.set(id, schema);
	}
	return schema;
}

/** `input` and `output` are getters, so a schema is built only when something reads it. */
export function microsoftfabricSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getMicrosoftFabricInputSchema(id);
		},
		get output() {
			return getMicrosoftFabricOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const record: Record<string, z.ZodType> = {};
	for (const { id } of microsoftfabricOperations) {
		Object.defineProperty(record, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return record;
}

/** Every operation's schemas by id. Reading a key builds that schema (then cached). */
export const microsoftfabricInputSchemas = lazyRecord(
	getMicrosoftFabricInputSchema,
);
export const microsoftfabricOutputSchemas = lazyRecord(
	getMicrosoftFabricOutputSchema,
);

/**
 * - `path`, `query`, `header`: the named parameter.
 * - `body`: one field of the JSON body (the default).
 * - `wholeBody`: the whole JSON body (a list or a value the route takes as is).
 * - `rawBody`: the whole body as bytes or text (a file upload, a markdown document).
 */
export type MicrosoftFabricFieldLocation =
	| 'path'
	| 'query'
	| 'header'
	| 'body'
	| 'wholeBody'
	| 'rawBody';

/** The locations `createMicrosoftFabricOperation` sends; any other fails at load. */
const FIELD_LOCATIONS: ReadonlySet<string> =
	new Set<MicrosoftFabricFieldLocation>([
		'path',
		'query',
		'header',
		'body',
		'wholeBody',
		'rawBody',
	]);

export type MicrosoftFabricInputField = {
	name: string;
	in: MicrosoftFabricFieldLocation;
	/** The name on the wire when it differs from the input name (`If-Match`). */
	wire?: string;
	/** A query list sent as one joined value (`roles=Admin,Member`). */
	join?: string;
	/**
	 * A path value that spans segments (`dags/example_dag.py`,
	 * `Files/folder/name`): each segment is encoded and the `/` kept (Y85).
	 */
	segments?: boolean;
	/** The content type a `rawBody` field is sent with. */
	media?: string;
};

const fieldCache = new Map<string, readonly MicrosoftFabricInputField[]>();

/** Where each named input goes. Body fields are whatever is left over. */
export function microsoftfabricInputFields(
	id: string,
): readonly MicrosoftFabricInputField[] {
	let fields = fieldCache.get(id);
	if (fields) return fields;
	const operation = microsoftfabricOperationFor(id);
	const properties = isRecord(operation.input.properties)
		? operation.input.properties
		: {};
	fields = Object.entries(properties).map(([name, property]) => {
		const record = isRecord(property) ? property : {};
		const location = record['x-corsair-in'] ?? 'body';
		// A location the request builder doesn't send would drop the value silently.
		if (typeof location !== 'string' || !FIELD_LOCATIONS.has(location)) {
			throw new Error(
				`microsoftfabric ${id}: input ${name} goes to ${String(location)}, which the plugin does not send`,
			);
		}
		return {
			name,
			in: location as MicrosoftFabricFieldLocation,
			...(typeof record['x-corsair-wire'] === 'string'
				? { wire: record['x-corsair-wire'] }
				: {}),
			...(record['x-corsair-segments'] === true ? { segments: true } : {}),
			...(typeof record['x-corsair-join'] === 'string'
				? { join: record['x-corsair-join'] }
				: {}),
			...(typeof record['x-corsair-media'] === 'string'
				? { media: record['x-corsair-media'] }
				: {}),
		};
	});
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
	const operation = microsoftfabricOperationFor(id);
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
	MicrosoftFabricOpenApiSchema,
	MicrosoftFabricOperationDefinition,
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

/** The schema node a `$ref` names, or the node itself. */
// `unknown` because the manifest's JSON Schema nodes are free-form.
function resolved(node: unknown): Record<string, unknown> | undefined {
	if (!isRecord(node)) return undefined;
	if (typeof node.$ref === 'string')
		return resolved(microsoftfabricDefinitions[node.$ref]);
	return node;
}

/** The single value a shape pins a field to (`kind: { enum: ['Scheduled'] }`), by field. */
function tagsOf(node: Record<string, unknown>): Map<string, unknown> {
	const tags = new Map<string, unknown>();
	for (const shape of allOfShapes(node)) {
		if (!isRecord(shape.properties)) continue;
		for (const [name, property] of Object.entries(shape.properties)) {
			const field = resolved(property);
			if (!field) continue;
			if ('const' in field) tags.set(name, field.const);
			else if (Array.isArray(field.enum) && field.enum.length === 1)
				tags.set(name, field.enum[0]);
		}
	}
	return tags;
}

/** A shape and its allOf members (not its variants). */
function allOfShapes(
	node: Record<string, unknown>,
	depth = 0,
): Record<string, unknown>[] {
	if (depth > 16) return [];
	const shapes = [node];
	if (Array.isArray(node.allOf)) {
		for (const member of node.allOf) {
			const inner = resolved(member);
			if (inner) shapes.push(...allOfShapes(inner, depth + 1));
		}
	}
	return shapes;
}

/**
 * The shapes that describe this value: the node, its allOf members, and of
 * its variants (anyOf, oneOf) only those whose tag the value carries
 * (`kind: 'Scheduled'`). A field one variant sets itself (a Fusion rule's
 * `displayName`) is not server-set in another.
 */
function shapesForValue(
	node: Record<string, unknown>,
	value: Record<string, unknown>,
	depth = 0,
): Record<string, unknown>[] {
	if (depth > 16) return [];
	const shapes = [node];
	if (Array.isArray(node.allOf)) {
		for (const member of node.allOf) {
			const inner = resolved(member);
			if (inner) shapes.push(...shapesForValue(inner, value, depth + 1));
		}
	}
	for (const key of ['anyOf', 'oneOf'] as const) {
		const members = node[key];
		if (!Array.isArray(members)) continue;
		const variants = members
			.map((member) => resolved(member))
			.filter((member): member is Record<string, unknown> => !!member);
		const tagged = variants.filter((variant) => {
			const tags = tagsOf(variant);
			return (
				tags.size > 0 &&
				[...tags].every(
					([name, tag]) => !(name in value) || value[name] === tag,
				) &&
				[...tags.keys()].some((name) => name in value)
			);
		});
		for (const variant of tagged.length > 0 ? tagged : variants) {
			shapes.push(...shapesForValue(variant, value, depth + 1));
		}
	}
	return shapes;
}

/**
 * The value without the fields its schema marks `readOnly` (server-set: ids,
 * names, created and modified times), at every depth. A field counts as
 * server-set when the shape that declares it says so; of a union, only the
 * variant the value's tag names counts.
 */
// `unknown` because the value is a validated request value of any shape.
export function withoutReadOnly(
	value: unknown,
	node: unknown,
	depth = 0,
): unknown {
	const schema = resolved(node);
	if (!schema || depth > 32) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutReadOnly(item, schema.items, depth + 1));
	}
	if (!isRecord(value)) return value;
	const properties: Record<string, unknown> = {};
	for (const shape of shapesForValue(schema, value)) {
		if (!isRecord(shape.properties)) continue;
		for (const [name, property] of Object.entries(shape.properties)) {
			if (!(name in properties)) properties[name] = property;
		}
	}
	// `unknown` because each field keeps its validated type.
	const result: Record<string, unknown> = {};
	for (const [name, inner] of Object.entries(value)) {
		const property = properties[name];
		if (isRecord(property) && property.readOnly === true) continue;
		result[name] =
			property === undefined
				? inner
				: withoutReadOnly(inner, property, depth + 1);
	}
	return result;
}
