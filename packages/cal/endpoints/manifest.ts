import { definitionData, operationData } from './manifest-data';

export type OpenApiSchema = {
	$ref?: string;
	type?: string;
	format?: string;
	nullable?: boolean;
	description?: string;
	enum?: (string | number | boolean | null)[];
	const?: string | number | boolean | null;
	required?: string[];
	properties?: Record<string, OpenApiSchema>;
	additionalProperties?: boolean | OpenApiSchema;
	items?: OpenApiSchema;
	allOf?: OpenApiSchema[];
	oneOf?: OpenApiSchema[];
	anyOf?: OpenApiSchema[];
	minimum?: number;
	maximum?: number;
	minLength?: number;
	maxLength?: number;
	minItems?: number;
	minProperties?: number;
	maxItems?: number;
	uniqueItems?: boolean;
	pattern?: string;
	readOnly?: boolean;
};

type FieldLocation = 'path' | 'query' | 'header' | 'body' | 'raw';

export type CalOperation = {
	id: string;
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	version: string | null;
	request: 'none' | 'json' | 'multipart';
	fields: [
		input: string,
		location: FieldLocation,
		wire: string,
		join?: string,
	][];
	input: OpenApiSchema;
	output: OpenApiSchema | null;
	empty: boolean;
	bodyAlternatives: OpenApiSchema[];
};

const operations = new Map<string, CalOperation>();
const definitions = new Map<string, OpenApiSchema>();

export function calOperation(id: string): CalOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Cal operation');
	const operation = build();
	operations.set(id, operation);
	return operation;
}

export function definition(name: string): OpenApiSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown Cal schema');
	const schema = build();
	definitions.set(name, schema);
	return schema;
}

export const calOperationIds = Object.keys(operationData);
