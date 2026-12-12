import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';
import { isCredentialField } from '../privacy';
import type { TripoOpenApiSchema, TripoOperationDefinition } from './manifest';
import { tripoDefinitions, tripoOperations } from './manifest';

// `unknown` is necessary because raw OpenAPI documents contain arbitrary provider schema keywords.
type OpenApiDocument = Record<string, unknown>;

// `unknown` is necessary because OpenAPI JSON values are untrusted until narrowed by this guard.
function isRecord(value: unknown): value is OpenApiDocument {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * `request` keeps the published contract for what a caller sends: required
 * fields, closed enums, patterns and numeric limits. Request objects reject unknown fields.
 *
 * `response` parses what Tripo sends: every field is optional and nullable,
 * enums are open and unknown fields pass through, so a field the provider adds
 * or leaves empty doesn't fail a read. Types the spec declares (string, number,
 * array, object) are still checked.
 */
type SchemaMode = 'request' | 'response';

/** Compile the documented variants of a union. */
function unionOf(options: z.ZodType[]): z.ZodType {
	const [first, second, ...rest] = options;
	if (!first) return z.never();
	if (!second) return first;
	return z.union([first, second, ...rest]);
}

/**
 * Compile a pattern from the Tripo specification.
 * A pattern JavaScript can't compile is skipped rather than failing the whole
 * schema: Tripo still checks it.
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

function withDescription(schema: z.ZodType, value: OpenApiDocument) {
	return typeof value.description === 'string'
		? schema.describe(value.description)
		: schema;
}

/**
 * An open enum for responses: any value of the declared type, so a status
 * Tripo adds later still parses, but never a value of another type.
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
		current = tripoDefinitions[current.$ref];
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
				schema = schemaFromOpenApi(tripoDefinitions[reference], mode, cache);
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
		const schema = unionOf(
			members.map((member) => schemaFromOpenApi(member, mode, cache)),
		);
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
			: value.allOf
					.map((member) => schemaFromOpenApi(member, mode, cache))
					.reduce((left, right) => z.intersection(left, right));
		return withDescription(nullable ? schema.nullable() : schema, value);
	}

	let schema: z.ZodType;
	if (strict && value.format === 'binary') {
		schema = z.union([FileInputSchema, z.instanceof(Blob)]);
	} else if ('const' in value) {
		schema = strict
			? z.literal(value.const as string | number | boolean)
			: openScalarSchema(type, [value.const]);
	} else if (Array.isArray(value.enum)) {
		if (value.enum.includes(null)) nullable = true;
		const members = value.enum.filter((member) => member !== null);
		schema = strict ? enumSchema(members) : openScalarSchema(type, members);
	} else if (type === 'string') {
		let stringSchema: z.ZodType<string> = z.string();
		if (strict) {
			if (value.format === 'date') stringSchema = z.iso.date();
			if (value.format === 'date-time')
				stringSchema = z.iso.datetime({ offset: true, local: true });
			if (value.format === 'uuid') stringSchema = z.uuid();
			if (value.format === 'email') stringSchema = z.email();
			if (value.format === 'uri') stringSchema = z.url();
		}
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
		if (pattern)
			stringSchema = stringSchema.refine((text) => pattern.test(text), {
				message: 'Invalid string format',
			});
		schema = stringSchema;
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
			// Unknown keys are kept (see SchemaMode), except in a request object the
			// spec closes with `additionalProperties: false`.
			let objectSchema: z.ZodType<Record<string, unknown>> = strict
				? z.strictObject(shape)
				: z.looseObject(shape);
			if (strict && isRecord(value.additionalProperties)) {
				objectSchema = z
					.object(shape)
					.catchall(schemaFromOpenApi(value.additionalProperties, mode, cache));
			} else if (strict && value.additionalProperties === true) {
				objectSchema = z.object(shape).catchall(z.json());
			}
			const minimumFields = value.minProperties;
			if (strict && typeof minimumFields === 'number') {
				objectSchema = objectSchema.refine(
					(input) => Object.keys(input).length >= minimumFields,
					{ message: 'Provide at least one field' },
				);
			}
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
							message: `Tripo needs at least one of: ${alternatives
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

// Built on first use, one operation at a time: converting every operation at
// import would build every response model for an instance that may call two.
const definitionCache = new Map<string, z.ZodType>();
// `unknown` is necessary because each cached request schema has its own fields.
const inputSchemaCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputSchemaCache = new Map<string, z.ZodType>();
const operationsById = new Map(
	tripoOperations.map((operation) => [operation.id, operation]),
);

export function tripoOperationFor(id: string): TripoOperationDefinition {
	const operation = operationsById.get(id);
	if (!operation) throw new Error('Tripo operation is unavailable');
	return operation;
}

const isoTimestamp = z.iso.datetime({ offset: true });
const maxUsageWindow = 31 * 86_400_000;

function isUsageWindow(startValue: unknown, endValue: unknown) {
	const start = isoTimestamp.safeParse(startValue);
	const end = isoTimestamp.safeParse(endValue);
	if (!start.success || !end.success) return false;
	const fraction = /\.(\d+)/;
	const startDigits = start.data.match(fraction)?.[1] ?? '';
	const endDigits = end.data.match(fraction)?.[1] ?? '';
	const scale = Math.max(startDigits.length, endDigits.length);
	const fractionIncreases =
		endDigits.padEnd(scale, '0') > startDigits.padEnd(scale, '0');
	const wholeMilliseconds =
		Date.parse(end.data.replace(fraction, '')) -
		Date.parse(start.data.replace(fraction, ''));
	return (
		(wholeMilliseconds > 0 || (wholeMilliseconds === 0 && fractionIncreases)) &&
		(wholeMilliseconds < maxUsageWindow ||
			(wholeMilliseconds === maxUsageWindow && !fractionIncreases))
	);
}

function buildInputSchema(operation: TripoOperationDefinition): z.ZodType {
	return schemaFromOpenApi(operation.input, 'request', new Map()).superRefine(
		(input, ctx) => {
			if (!isRecord(input)) return;
			const issue = (message: string, field: string) =>
				ctx.addIssue({ code: 'custom', message, path: [field] });
			const metadata = input.metadata;
			if (isRecord(metadata)) {
				const tags = Object.entries(metadata);
				if (
					tags.length > 16 ||
					tags.some(
						([key, value]) =>
							!/^[a-z][a-z0-9_]{0,39}$/.test(key) ||
							isCredentialField(key) ||
							typeof value !== 'string' ||
							/[@\p{Cc}]/u.test(value) ||
							!/[^\s\p{Cf}]/u.test(value),
					)
				)
					issue(
						'Use up to 16 metadata tags with nonblank values and no credential fields or personal data',
						'metadata',
					);
			}
			switch (operation.id) {
				case 'account.listUsageHistory': {
					if (!isUsageWindow(input.start_time, input.end_time))
						issue(
							'Usage history requires an ordered RFC 3339 interval of up to 31 days',
							'end_time',
						);
					break;
				}
				case 'animations.retarget':
					if (
						(input.animation === undefined) ===
						(input.animations === undefined)
					)
						issue(
							'Provide exactly one of animation or animations',
							'animation',
						);
					break;
				case 'generation.imageToImage': {
					if ((input.input === undefined) === (input.inputs === undefined))
						issue('Provide exactly one of input or inputs', 'inputs');
					if (Array.isArray(input.inputs)) {
						const model = String(input.model ?? 'seedream_v5');
						const max = model.startsWith('seedream')
							? 4
							: model.startsWith('banana')
								? 10
								: 16;
						if (input.inputs.length > max)
							issue(`This model accepts at most ${max} input images`, 'inputs');
					}
					break;
				}
				case 'generation.editMultiview':
					if (Array.isArray(input.prompts)) {
						const views = input.prompts.map((entry) =>
							isRecord(entry) ? entry.view : undefined,
						);
						if (new Set(views).size !== views.length)
							issue('Supply each view at most once', 'prompts');
					}
					break;
				case 'generation.multiviewToModel':
					if (
						Array.isArray(input.inputs) &&
						input.inputs.every((value) => typeof value === 'string') &&
						(!input.inputs[0]?.trim() ||
							input.inputs.filter((value) => value.trim()).length < 2)
					)
						issue(
							'Positional inputs require a front image and at least one other image',
							'inputs',
						);
					break;
				case 'mesh.smartSegment':
					if (input.seg_type === 'model' && !Array.isArray(input.transform))
						issue(
							'Model segmentation requires a 16-number transform',
							'transform',
						);
					break;
				case 'models.texture': {
					const prompt = input.texture_prompt;
					const model = input.input;
					if (
						prompt === undefined &&
						typeof model === 'string' &&
						/^(?:file_|https?:\/\/)/i.test(model.trim())
					)
						issue(
							'Provide texture guidance for an uploaded file or public model URL',
							'texture_prompt',
						);
					if (!isRecord(prompt) || !Array.isArray(prompt.images)) break;
					const images = prompt.images;
					if (images.every(isRecord)) {
						const views = new Set(
							images.flatMap((image) => Object.keys(image)),
						);
						if (!views.has('front') || views.size !== images.length)
							issue(
								'Provide a front reference and each other view at most once',
								'texture_prompt',
							);
					} else if (
						typeof images[0] !== 'string' ||
						!images[0].trim() ||
						images.filter((image) => typeof image === 'string' && image.trim())
							.length < 2
					) {
						issue(
							'Provide a front reference and at least one other view',
							'texture_prompt',
						);
					}
					break;
				}
				case 'models.convert':
					if (
						(input.scale_mode === undefined) !==
							(input.scale_value === undefined) ||
						(input.scale_factor !== undefined && input.scale_mode !== undefined)
					)
						issue(
							'Supply scale_mode with scale_value, or supply scale_factor alone',
							'scale_value',
						);
					break;
			}
		},
	);
}

// `unknown` is necessary because each operation's input has its own fields.
export function getTripoInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	let schema = inputSchemaCache.get(id);
	if (!schema) {
		schema = buildInputSchema(tripoOperationFor(id)) as z.ZodType<
			// `unknown` because each cached request schema has its own fields.
			Record<string, unknown>
		>;
		inputSchemaCache.set(id, schema);
	}
	return schema;
}

const accepted = z.strictObject({
	ok: z.literal(true),
	status: z.number().int(),
	body: z.unknown().optional(),
});

function asAcceptedEnvelope(output: TripoOpenApiSchema) {
	return (
		isRecord(output.properties) &&
		Object.hasOwn(output.properties, 'ok') &&
		Object.hasOwn(output.properties, 'status')
	);
}

function buildOutputSchema(operation: TripoOperationDefinition): z.ZodType {
	const schema = schemaFromOpenApi(
		operation.output,
		'response',
		definitionCache,
	);
	return operation.output && asAcceptedEnvelope(operation.output)
		? accepted
		: z.union([accepted, schema]);
}

export function getTripoOutputSchema(id: string): z.ZodType {
	let schema = outputSchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(tripoOperationFor(id));
		outputSchemaCache.set(id, schema);
	}
	return schema;
}

/** `input` and `output` are getters, so a schema is built only when something reads it. */
export function tripoSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getTripoInputSchema(id);
		},
		get output() {
			return getTripoOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const record: Record<string, z.ZodType> = {};
	for (const { id } of tripoOperations) {
		Object.defineProperty(record, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return record;
}

/** Every operation's schemas by id. Reading a key builds that schema (then cached). */
export const tripoInputSchemas = lazyRecord(getTripoInputSchema);
export const tripoOutputSchemas = lazyRecord(getTripoOutputSchema);

/**
 * - `path`, `query`, `header`: the named parameter.
 * - `body`: one field of the JSON body (the default).
 * - `rawBody`: the whole body (a JSON array or a file the route takes as-is).
 */
export function tripoInputFields(id: string) {
	const operation = tripoOperationFor(id);
	const fields = isRecord(operation.input.properties)
		? operation.input.properties
		: {};
	return Object.entries(fields).map(([name, property]) => {
		const schema = isRecord(property) ? property : {};
		const location = schema['x-corsair-in'] ?? 'body';
		if (
			location !== 'body' &&
			location !== 'path' &&
			location !== 'query' &&
			location !== 'header' &&
			location !== 'rawBody'
		) {
			throw new Error(`Unsupported Tripo input location for ${id}.${name}`);
		}
		return {
			name,
			location,
			wire:
				typeof schema['x-corsair-header'] === 'string'
					? schema['x-corsair-header']
					: typeof schema['x-corsair-name'] === 'string'
						? schema['x-corsair-name']
						: name,
			schema,
		};
	});
}
