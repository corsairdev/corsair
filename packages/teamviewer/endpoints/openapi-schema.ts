import { z } from 'zod';
import type {
	TeamViewerOpenApiSchema,
	TeamViewerOperationDefinition,
} from './manifest';
import { teamviewerDefinitions, teamviewerOperations } from './manifest';

const operations = new Map(
	teamviewerOperations.map((operation) => [operation.id, operation]),
);
const inputCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputCache = new Map<string, z.ZodType>();
const providerCache = new Map<string, z.ZodType>();
const definitions = new Map<string, z.ZodType>();
const accepted = z.strictObject({
	ok: z.literal(true),
	status: z.number().int().min(200).max(299),
});

function record(value: unknown): TeamViewerOpenApiSchema {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as TeamViewerOpenApiSchema)
		: {};
}

function compile(node: TeamViewerOpenApiSchema, input: boolean): z.ZodType {
	if (typeof node.$ref === 'string') {
		const name = node.$ref;
		const definition = teamviewerDefinitions[name];
		if (!definition) throw new Error(`Unknown TeamViewer schema ${name}`);
		if (input) return compile(definition, true);
		const cached = definitions.get(name);
		if (cached) return cached;
		const schema = z.lazy(() => compile(definition, false));
		definitions.set(name, schema);
		return schema;
	}
	if (Array.isArray(node.oneOf) && node.oneOf.length) {
		const integer = node.oneOf.some(
			(member) => record(member).type === 'integer',
		);
		const decimal = node.oneOf.find(
			(member) => record(member).pattern === '^[0-9]{1,19}$',
		);
		if (integer && decimal) {
			const decimalId = z
				.string()
				.regex(/^[0-9]{1,19}$/)
				.refine(
					(value) =>
						/^[0-9]{1,19}$/.test(value) &&
						BigInt(value) <= 9223372036854775807n,
					'Expected a signed 64-bit identifier',
				);
			return z.union([z.number().int().nonnegative(), decimalId]);
		}
		return z.union(node.oneOf.map((member) => compile(record(member), input)));
	}
	if (Array.isArray(node.allOf)) {
		const merged = node.allOf.reduce<Record<string, unknown>>(
			(fields, part) => {
				const schema = record(part);
				const child =
					typeof schema.$ref === 'string'
						? record(teamviewerDefinitions[schema.$ref])
						: schema;
				return { ...fields, ...record(child.properties) };
			},
			record(node.properties),
		);
		return compile(
			{ ...node, type: 'object', allOf: undefined, properties: merged },
			input,
		);
	}
	let schema: z.ZodType;
	switch (node.type) {
		case 'object': {
			const required = new Set(
				Array.isArray(node.required) ? node.required : [],
			);
			const shape = Object.fromEntries(
				Object.entries(record(node.properties)).map(([name, field]) => {
					const value = compile(record(field), input);
					return [
						name,
						input
							? required.has(name)
								? value
								: value.optional()
							: value.nullish(),
					];
				}),
			);
			// Output schemas project reviewed fields. Newly added provider fields cannot carry secrets through.
			schema = input ? z.strictObject(shape) : z.object(shape);
			break;
		}
		case 'array': {
			const items = z.array(compile(record(node.items), input));
			schema =
				input && typeof node.minItems === 'number'
					? items.min(node.minItems)
					: items;
			break;
		}
		case 'string': {
			let text = z.string();
			if (input && typeof node.minLength === 'number')
				text = text.min(node.minLength);
			if (input && typeof node.maxLength === 'number')
				text = text.max(node.maxLength);
			if (input && typeof node.pattern === 'string')
				text = text.regex(new RegExp(node.pattern));
			const choices = Array.isArray(node.enum)
				? node.enum.filter((item): item is string => typeof item === 'string')
				: [];
			schema = input && choices.length ? z.enum(choices) : text;
			if (input && node.format === 'date') schema = z.iso.date();
			if (input && node.format === 'date-time')
				schema = z.iso.datetime({ offset: true });
			if (input && node.format === 'uri') schema = z.url();
			if (input && node.format === 'email') schema = z.email();
			break;
		}
		case 'integer':
		case 'number': {
			if (input && Array.isArray(node.enum) && node.enum.length) {
				schema = z.literal(
					node.enum.filter(
						(value): value is number => typeof value === 'number',
					),
				);
				break;
			}
			let number = z.number();
			if (node.type === 'integer')
				number = input
					? number.int()
					: number.refine(Number.isInteger, 'Expected an integer');
			if (input && typeof node.minimum === 'number')
				number = number.min(node.minimum);
			schema = number;
			break;
		}
		case 'boolean':
			schema = z.boolean();
			break;
		default:
			schema = z.unknown();
	}
	if (node.nullable === true) schema = schema.nullable();
	return typeof node.description === 'string'
		? schema.describe(node.description)
		: schema;
}

export function teamviewerOperationFor(
	id: string,
): TeamViewerOperationDefinition {
	const operation = operations.get(id);
	if (!operation) throw new Error(`Unknown TeamViewer operation ${id}`);
	return operation;
}

export function getTeamViewerInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	const cached = inputCache.get(id);
	if (cached) return cached;
	const schema = compile(teamviewerOperationFor(id).input, true) as z.ZodType<
		Record<string, unknown>
	>;
	inputCache.set(id, schema);
	return schema;
}

export function getTeamViewerProviderSchema(
	operation: TeamViewerOperationDefinition,
): z.ZodType {
	const cached = providerCache.get(operation.id);
	if (cached) return cached;
	const schema = compile(record(operation.output), false);
	providerCache.set(operation.id, schema);
	return schema;
}

export function getTeamViewerOutputSchema(id: string): z.ZodType {
	const cached = outputCache.get(id);
	if (cached) return cached;
	const operation = teamviewerOperationFor(id);
	const schema =
		operation.response === 'empty'
			? accepted
			: z.union([accepted, getTeamViewerProviderSchema(operation)]);
	outputCache.set(id, schema);
	return schema;
}

export function teamviewerSchemaEntry(id: string) {
	return {
		get input() {
			return getTeamViewerInputSchema(id);
		},
		get output() {
			return getTeamViewerOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const schemas: Record<string, z.ZodType> = {};
	for (const { id } of teamviewerOperations) {
		Object.defineProperty(schemas, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return schemas;
}

export const teamviewerInputSchemas = lazyRecord(getTeamViewerInputSchema);
export const teamviewerOutputSchemas = lazyRecord(getTeamViewerOutputSchema);

export function teamviewerInputFields(id: string) {
	return Object.entries(
		record(teamviewerOperationFor(id).input.properties),
	).map(([name, property]) => {
		const schema = record(property);
		const location = schema['x-corsair-in'] ?? 'body';
		if (location !== 'path' && location !== 'query' && location !== 'body') {
			throw new Error(`Unsupported TeamViewer parameter location on ${id}`);
		}
		const join = schema['x-corsair-join'];
		return {
			name,
			in: location,
			wire: name,
			join: typeof join === 'string' ? join : undefined,
		};
	});
}

export function maskedIssuePath(
	id: string,
	path: readonly PropertyKey[],
	mode: 'input' | 'output',
): string {
	const operation = teamviewerOperationFor(id);
	let schema = record(mode === 'input' ? operation.input : operation.output);
	return path
		.map((segment) => {
			if (typeof schema.$ref === 'string')
				schema = record(teamviewerDefinitions[schema.$ref]);
			if (typeof segment === 'number') {
				schema = record(schema.items);
				return String(segment);
			}
			const name = String(segment);
			const fields = record(schema.properties);
			schema = record(fields[name]);
			return Object.hasOwn(fields, name) ? name : '<key>';
		})
		.join('.');
}
