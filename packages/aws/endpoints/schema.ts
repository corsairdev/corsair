import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type { AwsMember, AwsServiceModel, AwsShapeRef } from './model';
import { MEMBER_REQUIRED, operationFor } from './model';
import type { AwsServiceKey } from './services';
import {
	AwsBlobInputSchema,
	AwsBodyInputSchema,
	AwsDocumentSchema,
	AwsRegionSchema,
	AwsTimestampInputSchema,
} from './values';

/**
 * Zod schemas built from the AWS model, the first time an operation needs one.
 *
 * `request` checks what a caller sends: AWS's member names exactly (an
 * unknown or misspelled member is refused, because the SDK would silently
 * drop it), required members, and each value's type. Enums stay open (any
 * string, the allowed values listed in the description): AWS adds instance
 * types, runtimes and regions faster than a package is released, and AWS
 * checks the value itself. Length and pattern limits are left to AWS too.
 *
 * `response` parses what AWS answers: every member optional and nullable,
 * unknown members kept, so a member AWS adds later doesn't fail a read.
 */
type Mode = 'request' | 'response';

const ENUM_LIST_MAX = 40;

const cache = new Map<string, z.ZodType>();
const building = new Set<string>();

function enumDescription(values: readonly (string | number)[]): string {
	const shown = values.slice(0, ENUM_LIST_MAX).join(', ');
	return values.length > ENUM_LIST_MAX
		? `One of: ${shown}, … (${values.length} values).`
		: `One of: ${shown}.`;
}

function scalar(ref: AwsShapeRef, mode: Mode): z.ZodType | undefined {
	switch (ref) {
		case 's':
			return z.string();
		case 'i':
		case 'f':
			return z.number();
		case 'b':
			return z.boolean();
		case 't':
			return mode === 'request'
				? AwsTimestampInputSchema
				: z.string().describe('ISO 8601 date-time.');
		case 'B':
			// Out as { base64 }, the form an input takes, so a value read back
			// (a DynamoDB key with a binary attribute) can be sent again as it is.
			return mode === 'request'
				? AwsBlobInputSchema
				: z
						.object({ base64: z.string() })
						.describe('The bytes, base64-encoded.');
		case 'S':
			return mode === 'request' ? AwsBodyInputSchema : FileOutputSchema;
		case 'd':
			return mode === 'request' ? AwsDocumentSchema : z.unknown();
		default:
			return undefined;
	}
}

function withDoc(schema: z.ZodType, member: AwsMember): z.ZodType {
	const doc = member[3];
	if (!doc) return schema;
	const own = schema.description;
	return schema.describe(own ? `${doc} ${own}` : doc);
}

function memberSchema(
	key: AwsServiceKey,
	model: AwsServiceModel,
	member: AwsMember,
	mode: Mode,
	textMembers?: ReadonlySet<string>,
): z.ZodType {
	const [name, ref, flags] = member;
	const base =
		mode === 'response' && textMembers?.has(name)
			? z.string().describe('The answer as UTF-8 text.')
			: shapeSchema(key, model, ref, mode);
	const described = withDoc(base, member);
	if (mode === 'response') return described.nullish();
	return flags & MEMBER_REQUIRED ? described : described.optional();
}

function structureSchema(
	key: AwsServiceKey,
	model: AwsServiceModel,
	members: AwsMember[],
	mode: Mode,
	union: boolean,
	textMembers?: ReadonlySet<string>,
	extra?: Record<string, z.ZodType>,
): z.ZodType {
	const fields: Record<string, z.ZodType> = {};
	for (const member of members) {
		fields[member[0]] =
			union && mode === 'request'
				? withDoc(shapeSchema(key, model, member[1], mode), member).optional()
				: memberSchema(key, model, member, mode, textMembers);
	}
	if (extra) Object.assign(fields, extra);
	if (mode === 'response') return z.looseObject(fields);
	const object = z.strictObject(fields);
	if (!union) return object;
	const names = members.map((member) => member[0]);
	return object
		.refine(
			(value) =>
				names.filter(
					(name) => (value as Record<string, unknown>)[name] !== undefined,
				).length === 1,
			{ message: `set exactly one of: ${names.join(', ')}` },
		)
		.describe(`Exactly one of: ${names.join(', ')}.`);
}

/** The schema for a shape reference within one service's model. */
export function shapeSchema(
	key: AwsServiceKey,
	model: AwsServiceModel,
	ref: AwsShapeRef,
	mode: Mode,
): z.ZodType {
	const known = scalar(ref, mode);
	if (known) return known;
	const cacheKey = `${key}:${mode}:${ref}`;
	const cached = cache.get(cacheKey);
	if (cached) return cached;
	// A shape that contains itself (a JSON policy tree, nested filters) refers
	// back through z.lazy.
	if (building.has(cacheKey)) {
		return z.lazy(() => cache.get(cacheKey) as z.ZodType);
	}
	const shape = model.shapes[ref];
	if (!shape) throw new Error(`[aws] ${key} model has no shape ${ref}`);
	building.add(cacheKey);
	let schema: z.ZodType;
	try {
		if ('m' in shape) {
			schema = structureSchema(key, model, shape.m, mode, false);
		} else if ('u' in shape) {
			schema = structureSchema(key, model, shape.u, mode, true);
		} else if ('l' in shape) {
			const item = shapeSchema(key, model, shape.l, mode);
			schema = z.array(mode === 'response' ? item.nullable() : item);
		} else if ('k' in shape) {
			const value = shapeSchema(key, model, shape.v, mode);
			schema = z.record(
				z.string(),
				mode === 'response' ? value.nullable() : value,
			);
		} else if ('e' in shape) {
			schema = z.string().describe(enumDescription(shape.e));
		} else {
			schema = z.number().describe(enumDescription(shape.ie));
		}
	} finally {
		building.delete(cacheKey);
	}
	cache.set(cacheKey, schema);
	return schema;
}

const inputCache = new Map<string, z.ZodType>();
const outputCache = new Map<string, z.ZodType>();

/** What an operation takes: AWS's input members plus `region`. */
export function getAwsInputSchema(id: string): z.ZodType {
	const cached = inputCache.get(id);
	if (cached) return cached;
	const { key, model, operation } = operationFor(id);
	const members = operation.i
		? 'm' in (model.shapes[operation.i] ?? {})
			? (model.shapes[operation.i] as { m: AwsMember[] }).m
			: []
		: [];
	const schema = structureSchema(
		key,
		model,
		members,
		'request',
		false,
		undefined,
		{
			region: AwsRegionSchema.optional(),
		},
	);
	inputCache.set(id, schema);
	return schema;
}

/** What an operation answers, without the SDK's `$metadata`. */
export function getAwsOutputSchema(id: string): z.ZodType {
	const cached = outputCache.get(id);
	if (cached) return cached;
	const { key, model, operation } = operationFor(id);
	const shape = operation.o ? model.shapes[operation.o] : undefined;
	const members = shape && 'm' in shape ? shape.m : [];
	const text = operation.tx ? new Set(operation.tx) : undefined;
	const schema = structureSchema(key, model, members, 'response', false, text);
	outputCache.set(id, schema);
	return schema;
}

/** The member names an operation takes, for error messages. */
export function inputMemberNames(id: string): string[] {
	const { model, operation } = operationFor(id);
	const shape = operation.i ? model.shapes[operation.i] : undefined;
	const names = shape && 'm' in shape ? shape.m.map((member) => member[0]) : [];
	return [...names, 'region'];
}

/** `{ input, output }` read on first access, for `endpointSchemas`. */
export function awsSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getAwsInputSchema(id);
		},
		get output() {
			return getAwsOutputSchema(id);
		},
	};
}

/** Drops every built schema (tests). */
export function clearAwsSchemaCache(): void {
	cache.clear();
	inputCache.clear();
	outputCache.clear();
}
