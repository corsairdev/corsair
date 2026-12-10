import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type {
	AvalaraOpenApiSchema,
	AvalaraOperationDefinition,
} from './manifest';
import { avalaraDefinitions, avalaraOperations } from './manifest';

// `unknown` is necessary because raw OpenAPI documents contain arbitrary provider schema keywords.
type OpenApiDocument = Record<string, unknown>;

// `unknown` is necessary because OpenAPI JSON values are untrusted until narrowed by this guard.
function isRecord(value: unknown): value is OpenApiDocument {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * `request` keeps the published contract for what a caller sends: required
 * fields, closed enums, patterns, and length and number limits. Objects keep
 * keys the spec doesn't list, so a field Avalara adds before this plugin is
 * regenerated still reaches it; Avalara ignores or refuses a key it doesn't know.
 * Objects the spec closes (`additionalProperties: false`) refuse extra keys.
 *
 * `response` parses what Avalara sends: every field is optional and nullable,
 * enums are open and unknown fields pass through, so a field the provider adds
 * or leaves empty doesn't fail a read. Types the spec declares (string, number,
 * array, object) are still checked.
 */
type SchemaMode = 'request' | 'response';

/** A file field: a public URL, `{ url }`, `{ base64 }`, or (in TypeScript) a Blob. */
export const AvalaraFileInputSchema = z
	.union([FileInputSchema, z.instanceof(Blob)])
	.describe(FileInputSchema.description ?? 'A file');

function unionOf(options: z.ZodType[]): z.ZodType {
	const [first, second, ...rest] = options;
	if (!first) return z.never();
	if (!second) return first;
	return z.union([first, second, ...rest]);
}

/**
 * The spec's `pattern` as a RegExp.
 * A pattern JavaScript can't compile is skipped rather than failing the whole
 * schema: Avalara still checks it.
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

const ANNOTATIONS: ReadonlySet<string> = new Set([
	'description',
	'title',
	'example',
	'examples',
	'default',
	'deprecated',
	'externalDocs',
]);

/** An allOf member that only describes (`{ description }` beside a `$ref`): it adds no rule. */
// `unknown` because allOf members are raw provider JSON Schema.
function isAnnotationOnly(value: unknown): value is OpenApiDocument {
	return (
		isRecord(value) &&
		Object.keys(value).every(
			(key) => ANNOTATIONS.has(key) || key.startsWith('x-'),
		)
	);
}

function withDescription(schema: z.ZodType, value: OpenApiDocument) {
	return typeof value.description === 'string'
		? schema.describe(value.description)
		: schema;
}

/**
 * An open enum for responses: any value of the declared type, so a status
 * Avalara adds later still parses, but never a value of another type.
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
		current = avalaraDefinitions[current.$ref];
	}
	return current;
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
		if (isAnnotationOnly(member)) continue;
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
				schema = schemaFromOpenApi(avalaraDefinitions[reference], mode, cache);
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
		const notes = value.allOf.filter(isAnnotationOnly);
		const members = value.allOf.filter((member) => !isAnnotationOnly(member));
		const merged = mergeAllOf(members);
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
			: members.length === 1
				? schemaFromOpenApi(members[0], mode, cache)
				: members.length === 0
					? // `unknown` because an allOf of annotations only declares no type.
						z.unknown()
					: members
							.map((member) => schemaFromOpenApi(member, mode, cache))
							.reduce((left, right) => z.intersection(left, right));
		const description =
			value.description ??
			notes.find((note) => typeof note.description === 'string')?.description;
		return withDescription(nullable ? schema.nullable() : schema, {
			...value,
			description,
		});
	}

	let schema: z.ZodType;
	if (value.format === 'binary') {
		schema = strict ? AvalaraFileInputSchema : z.string();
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
			// A request object refuses unknown keys at every depth unless the spec opens
			// it (`additionalProperties: true`) or names no fields at all (a free-form
			// object the vendor documents as carried verbatim): the vendor would get
			// them, or they'd be dropped. Responses keep unknown keys (see SchemaMode).
			let objectSchema =
				strict &&
				value.additionalProperties !== true &&
				Object.keys(properties).length > 0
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
							message: `Avalara needs at least one of: ${alternatives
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
export const AvalaraEmptyResponseSchema = z
	.object({
		success: z
			.literal(true)
			.describe('Avalara accepted the call; it answered with no body.'),
	})
	.strict();

// Built on first use, one operation at a time: converting every operation at
// import would build every response model for an instance that may call two.
const definitionCache = new Map<string, z.ZodType>();
// `unknown` is necessary because each cached request schema has its own fields.
const inputSchemaCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputSchemaCache = new Map<string, z.ZodType>();
const operationsById = new Map(
	avalaraOperations.map((operation) => [operation.id, operation]),
);

export function avalaraOperationFor(id: string): AvalaraOperationDefinition {
	const operation = operationsById.get(id);
	if (!operation) throw new Error('Avalara operation is unavailable');
	return operation;
}

function buildInputSchema(operation: AvalaraOperationDefinition): z.ZodType {
	// Request objects are strict (schemaFromOpenApi), and so is the top level, even
	// for a route that takes no fields: a key no field takes is refused instead of
	// dropped or sent on (Y18, Y36).
	const schema = schemaFromOpenApi(operation.input, 'request', new Map());
	return schema instanceof z.ZodObject ? schema.strict() : schema;
}

// `unknown` is necessary because each operation's input has its own fields.
export function getAvalaraInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	let schema = inputSchemaCache.get(id);
	if (!schema) {
		schema = buildInputSchema(avalaraOperationFor(id)) as z.ZodType<
			// `unknown` because each cached request schema has its own fields.
			Record<string, unknown>
		>;
		inputSchemaCache.set(id, schema);
	}
	return schema;
}

function buildOutputSchema(operation: AvalaraOperationDefinition): z.ZodType {
	if (operation.response === 'empty') return AvalaraEmptyResponseSchema;
	if (operation.response === 'file') return FileOutputSchema;
	// The top-level response stays non-null: a null or empty body is malformed.
	return schemaFromOpenApi(operation.output, 'response', definitionCache);
}

export function getAvalaraOutputSchema(id: string): z.ZodType {
	let schema = outputSchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(avalaraOperationFor(id));
		outputSchemaCache.set(id, schema);
	}
	return schema;
}

/** `input` and `output` are getters, so a schema is built only when something reads it. */
export function avalaraSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getAvalaraInputSchema(id);
		},
		get output() {
			return getAvalaraOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const record: Record<string, z.ZodType> = {};
	for (const { id } of avalaraOperations) {
		Object.defineProperty(record, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return record;
}

/** Every operation's schemas by id. Reading a key builds that schema (then cached). */
export const avalaraInputSchemas = lazyRecord(getAvalaraInputSchema);
export const avalaraOutputSchemas = lazyRecord(getAvalaraOutputSchema);

/**
 * - `path`, `query`, `header`: the named parameter.
 * - `body`: one field of the JSON body (the default).
 * - `rawBody`: the whole body (a JSON array or a file the route takes as-is).
 */
export type AvalaraFieldLocation =
	| 'path'
	| 'query'
	| 'header'
	| 'body'
	| 'rawBody';

export type AvalaraInputField = {
	name: string;
	in: AvalaraFieldLocation;
	/** The name on the wire when the input renames it (a body field that clashes with a path id). */
	wire: string;
	/** The HTTP header a header field is sent as. */
	header?: string;
	/** Y99: a path field the body schema repeats: its value goes in the body under this name too. */
	bodyCopy?: string;
};

const fieldCache = new Map<string, readonly AvalaraInputField[]>();

/** Where each named input goes. Body fields are whatever is left over. */
export function avalaraInputFields(id: string): readonly AvalaraInputField[] {
	let fields = fieldCache.get(id);
	if (fields) return fields;
	const operation = avalaraOperationFor(id);
	const properties = isRecord(operation.input.properties)
		? operation.input.properties
		: {};
	fields = Object.entries(properties).map(([name, property]) => {
		const record = isRecord(property) ? property : {};
		const location =
			typeof record['x-corsair-in'] === 'string'
				? (record['x-corsair-in'] as AvalaraFieldLocation)
				: 'body';
		return {
			name,
			in: location,
			wire:
				typeof record['x-corsair-name'] === 'string'
					? record['x-corsair-name']
					: name,
			...(typeof record['x-corsair-header'] === 'string'
				? { header: record['x-corsair-header'] }
				: {}),
			...(typeof record['x-corsair-body-copy'] === 'string'
				? { bodyCopy: record['x-corsair-body-copy'] }
				: {}),
		};
	});
	fieldCache.set(id, fields);
	return fields;
}

/**
 * The keys a caller chose inside map-shaped fields (metadata, filters by
 * key): customer data the transport can't tell from field names, so the
 * client scrubs them from error bodies too. Declared field names are not
 * collected.
 */
// `unknown` because the walk pairs a validated value with its raw JSON Schema.
export function customerMapKeys(
	schema: unknown,
	value: unknown,
	depth = 0,
): string[] {
	if (depth > 10 || value === null || typeof value !== 'object') return [];
	const options = alternatives(schema);
	if (Array.isArray(value)) {
		const items = options.find((option) => option.items !== undefined)?.items;
		return value.flatMap((item) => customerMapKeys(items, item, depth + 1));
	}
	const keys: string[] = [];
	for (const [key, inner] of Object.entries(value)) {
		const declared = options.find(
			(option) => isRecord(option.properties) && key in option.properties,
		);
		if (declared && isRecord(declared.properties)) {
			for (const found of customerMapKeys(
				declared.properties[key],
				inner,
				depth + 1,
			))
				keys.push(found);
			continue;
		}
		keys.push(key);
		const map = options.find((option) =>
			isRecord(option.additionalProperties),
		)?.additionalProperties;
		for (const found of customerMapKeys(map, inner, depth + 1))
			keys.push(found);
	}
	return keys;
}

/**
 * The fields the object at `path` declares (every union member's), for an
 * unknown-key error: names from the spec, never the keys the caller sent.
 */
export function avalaraFieldsAt(
	id: string,
	path: readonly PropertyKey[],
	mode: 'input' | 'output',
): string[] {
	const operation = avalaraOperationFor(id);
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

/** Y98: keys that hold an ISO currency or country code. */
const ISO_CODE_KEY =
	/(?:^|[a-z_])(?:currency|country)(?:Code|_code)?$|^(?:currency|country)/i;

/**
 * Y101: what a selector value looks like: field names, comma-separated, each
 * with an optional sort direction (`Lines,Details`, `name desc`, `dueDate:asc`,
 * `-createdAt`).
 */
const SELECTOR_VALUE =
	/^[-+]?\$?[A-Za-z_][\w$.]*(?:[\s:]+(?:asc|desc))?(?:\s*,\s*[-+]?\$?[A-Za-z_][\w$.]*(?:[\s:]+(?:asc|desc))?)*$/i;

/** Y101b: every property name in this plugin's schemas, lower-cased; built once. */
let schemaFieldNames: Set<string> | undefined;

function fieldNames(): Set<string> {
	if (schemaFieldNames) return schemaFieldNames;
	const names = new Set<string>();
	const seen = new Set<unknown>();
	// `unknown` because the walk covers raw JSON Schema documents.
	const walk = (node: unknown, depth: number): void => {
		if (depth > 60 || typeof node !== 'object' || node === null) return;
		if (seen.has(node)) return;
		seen.add(node);
		if (Array.isArray(node)) {
			for (const item of node) walk(item, depth + 1);
			return;
		}
		const properties = (node as Record<string, unknown>).properties;
		if (isRecord(properties)) {
			for (const key of Object.keys(properties)) names.add(key.toLowerCase());
		}
		for (const inner of Object.values(node)) walk(inner, depth + 1);
	};
	walk(avalaraDefinitions, 0);
	walk(avalaraOperations, 0);
	schemaFieldNames = names;
	return names;
}

/**
 * Y101b: a selector value the vendor may quote back. Each token must name a
 * field: a property in this plugin's schemas, or a word in the selector
 * field's own description. A single word a caller pasted there ("Rivera") is
 * not one, so it is scrubbed.
 */
function namesFields(value: string, options: OpenApiDocument[]): boolean {
	if (!SELECTOR_VALUE.test(value)) return false;
	const described = new Set(
		options
			.flatMap((option) =>
				typeof option.description === 'string'
					? (option.description.match(/[A-Za-z_][\w$]*/g) ?? [])
					: [],
			)
			.map((word) => word.toLowerCase()),
	);
	const known = fieldNames();
	return value.split(',').every((part) =>
		part
			.trim()
			.replace(/[\s:]+(?:asc|desc)$/i, '')
			.replace(/^[-+]?\$?/, '')
			.split('.')
			.every((segment) => {
				const word = segment.toLowerCase();
				return known.has(word) || described.has(word);
			}),
	);
}

/** Input fields whose values are field names or sort orders the vendor quotes back. */
const FIELD_NAME_KEY =
	/^\$?(sort|sortBy|sort_by|order|orderBy|order_by|include|fields|expand|select|groupBy|group_by|direction)$/i;

/**
 * Values the caller sent that are not customer data: members of a declared
 * enum and values of field-name inputs (sort, include...). The error scrub
 * leaves these, so the vendor's reason ("must be one of ...") survives (Y49).
 */
// `unknown` because the walk pairs a validated value with its raw JSON Schema.
export function plainSentValues(
	schema: unknown,
	value: unknown,
	depth = 0,
	fieldName = false,
	// Y101: strings sent in any other field; redaction wins over a plain match.
	others: Set<string> = new Set(),
): string[] {
	if (depth > 12 || value === null || value === undefined) return [];
	if (depth === 0) {
		return plainSentValues(schema, value, 1, fieldName, others).filter(
			(text) => !others.has(text),
		);
	}
	const options = alternatives(schema);
	if (typeof value === 'string') {
		const listed = options.some(
			(option) =>
				(Array.isArray(option.enum) && option.enum.includes(value)) ||
				option.const === value,
		);
		if (listed || (fieldName && namesFields(value, options))) return [value];
		others.add(value);
		return [];
	}
	if (Array.isArray(value)) {
		const items = options.find((option) => option.items !== undefined)?.items;
		const found = value.flatMap((item) =>
			plainSentValues(items, item, depth + 1, fieldName, others),
		);
		// A joined list goes out as one query value.
		if (
			fieldName &&
			value.every(
				(item) => typeof item === 'string' && namesFields(item, options),
			)
		) {
			found.push(value.join(','));
		}
		return found;
	}
	if (typeof value !== 'object') return [];
	const found: string[] = [];
	for (const [key, inner] of Object.entries(value)) {
		// Y98: an ISO currency or country code (`USD`, `CA`) is the vendor's word
		// too ("Currency USD is not supported").
		if (
			ISO_CODE_KEY.test(key) &&
			typeof inner === 'string' &&
			/^[A-Z]{2,3}$/.test(inner)
		) {
			found.push(inner);
			continue;
		}
		const declared = options.find(
			(option) => isRecord(option.properties) && key in option.properties,
		);
		if (!declared || !isRecord(declared.properties)) continue;
		for (const item of plainSentValues(
			declared.properties[key],
			inner,
			depth + 1,
			FIELD_NAME_KEY.test(key),
			others,
		))
			found.push(item);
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
	const operation = avalaraOperationFor(id);
	// `unknown` is necessary because the walk covers raw JSON Schema documents.
	let current: unknown = mode === 'input' ? operation.input : operation.output;
	const parts: string[] = [];
	const rest = path;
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

export type { AvalaraOpenApiSchema, AvalaraOperationDefinition };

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
