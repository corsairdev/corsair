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
 * a request header (Idempotency-Key). `root`: the whole JSON body, for the
 * routes Resend gives a bare array. `csv`: a query list Resend reads
 * comma-separated (it answers 422 to a repeated parameter).
 */
type FieldLocation =
	| 'path'
	| 'query'
	| 'csv'
	| 'body'
	| 'form'
	| 'header'
	| 'root';

export type ResendOperation = {
	id: string;
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	request: 'none' | 'json' | 'multipart';
	fields: [input: string, location: FieldLocation, wire: string][];
	input: OpenApiSchema;
	output: OpenApiSchema;
};

const operations = new Map<string, ResendOperation>();
const definitions = new Map<string, OpenApiSchema>();

export function resendOperation(id: string): ResendOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Resend operation');
	// The generator writes ResendOperation values; generated.test.ts checks them.
	const operation = build() as ResendOperation;
	operations.set(id, operation);
	return operation;
}

export function definition(name: string): OpenApiSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown Resend schema');
	const schema = build() as OpenApiSchema;
	definitions.set(name, schema);
	return schema;
}

export const resendOperationIds = Object.keys(operationData);
