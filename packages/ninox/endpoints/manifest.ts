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
 * `workspace`: the workspace id, resolved like the hand-written operations do
 * (input, plugin option, id saved with the connection). `form`: a multipart
 * field; `file` fields are sent as a file part. `root`: the whole JSON body,
 * for the routes Ninox gives a bare array (field batches). `csv`: a query list
 * read comma-separated.
 */
type FieldLocation =
	| 'workspace'
	| 'path'
	| 'query'
	| 'csv'
	| 'body'
	| 'form'
	| 'header'
	| 'root';

export type NinoxOperation = {
	id: string;
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	request: 'none' | 'json' | 'multipart';
	/** `file`: the 200 is the file itself. `empty`: a 204 with no body. */
	response: 'json' | 'file' | 'empty';
	fields: [input: string, location: FieldLocation, wire: string][];
	input: OpenApiSchema;
	output: OpenApiSchema;
};

const operations = new Map<string, NinoxOperation>();
const definitions = new Map<string, OpenApiSchema>();

export function ninoxOperation(id: string): NinoxOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Ninox operation');
	// The generator writes NinoxOperation values; generated.test.ts checks them.
	const operation = build() as NinoxOperation;
	operations.set(id, operation);
	return operation;
}

export function definition(name: string): OpenApiSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown Ninox schema');
	const schema = build() as OpenApiSchema;
	definitions.set(name, schema);
	return schema;
}

export const ninoxOperationIds = Object.keys(operationData);
