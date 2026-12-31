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

/** `form`: a multipart field; `file` fields go out as a file part. `header`: a request header (Idempotency-Key). */
type FieldLocation = 'path' | 'query' | 'body' | 'form' | 'header';

export type PerplexityAiOperation = {
	id: string;
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	request: 'none' | 'json' | 'multipart';
	/** `file`: the answer is the file's bytes. `empty`: a 204 without a body. `answer`: an agent run, returned in short (answer.ts). */
	response: 'json' | 'file' | 'empty' | 'answer';
	fields: [input: string, location: FieldLocation, wire: string][];
	input: OpenApiSchema;
	output: OpenApiSchema;
};

const operations = new Map<string, PerplexityAiOperation>();
const definitions = new Map<string, OpenApiSchema>();

export function perplexityAiOperation(id: string): PerplexityAiOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Perplexity operation');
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
	if (!build) throw new Error('Unknown Perplexity schema');
	// The generated values are OpenApiSchema; manifest-definitions says why the table is `unknown`.
	const schema = build() as OpenApiSchema;
	definitions.set(name, schema);
	return schema;
}

export const perplexityAiOperationIds = Object.keys(operationData);
