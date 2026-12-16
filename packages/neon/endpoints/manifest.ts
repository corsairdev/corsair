import { definitionData, operationData } from './generated/manifest-data';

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
};

/**
 * `form`: a multipart field; `file` fields are sent as a file part. `header`:
 * a request header (X-Neon-Idempotency-Key). `root`: a whole JSON body sent
 * as an array (none in Neon's API today). `csv`: a query list read
 * comma-separated.
 */
type FieldLocation =
	| 'path'
	| 'query'
	| 'csv'
	| 'body'
	| 'form'
	| 'header'
	| 'root';

export type NeonOperationSpec = {
	id: string;
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	request: 'none' | 'json' | 'multipart';
	/** `file`: the route answers with the object's bytes (octet-stream). */
	response?: 'file';
	fields: [input: string, location: FieldLocation, wire: string][];
	input: OpenApiSchema;
	output: OpenApiSchema;
};

const operations = new Map<string, NeonOperationSpec>();
const definitions = new Map<string, OpenApiSchema>();

export function neonOperationSpec(id: string): NeonOperationSpec {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Neon operation');
	// The generator writes NeonOperationSpec values; generated.test.ts checks them.
	const operation = build() as NeonOperationSpec;
	operations.set(id, operation);
	return operation;
}

export function definition(name: string): OpenApiSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown Neon schema');
	const schema = build() as OpenApiSchema;
	definitions.set(name, schema);
	return schema;
}

export const neonOperationIds = Object.keys(operationData);
