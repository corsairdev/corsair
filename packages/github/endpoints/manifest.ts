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
	readOnly?: boolean;
};

type FieldLocation = 'path' | 'query' | 'body' | 'raw';

export type GithubOperation = {
	id: string;
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	/** Another origin for this route (release asset uploads). */
	host?: string;
	/** `text`: a raw text body. `binary`: one `file` field sent as the body. */
	request: 'none' | 'json' | 'text' | 'binary';
	/**
	 * `empty`: 204 with no body. `boolean`: 204 true, 404 false. `file`: a 302
	 * to the bytes. `text`: a text body, returned as `{ text }`.
	 */
	response: 'json' | 'empty' | 'boolean' | 'file' | 'text';
	fields: [input: string, location: FieldLocation, wire: string][];
	input: OpenApiSchema;
	output?: OpenApiSchema;
	/** A 2xx may come with no body. */
	empty: boolean;
	/** Input fields of which one set must be given (`reviewers` or `team_reviewers`). */
	bodyAlternatives: string[][];
};

const operations = new Map<string, GithubOperation>();
const definitions = new Map<string, OpenApiSchema>();

export function githubOperation(id: string): GithubOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown GitHub operation');
	// The generator writes GithubOperation values; generated.test.ts checks them.
	const operation = build() as GithubOperation;
	operations.set(id, operation);
	return operation;
}

export function definition(name: string): OpenApiSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown GitHub schema');
	const schema = build() as OpenApiSchema;
	definitions.set(name, schema);
	return schema;
}

export const githubOperationIds = Object.keys(operationData);
