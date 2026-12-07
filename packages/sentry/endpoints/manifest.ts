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
	maxItems?: number;
	uniqueItems?: boolean;
	pattern?: string;
};

/** Where an input field goes: the URL path, the query, a JSON body or a multipart form. */
type FieldLocation = 'path' | 'query' | 'body' | 'form';

export type SentryOperation = {
	id: string;
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	/** `none`: Sentry answers without a token (a shared issue link). */
	auth: 'token' | 'none';
	request: 'none' | 'json' | 'multipart';
	/**
	 * `empty`: no body. `jsonOrFile`: JSON, or the file itself when the call
	 * sets `download`.
	 */
	response: 'json' | 'empty' | 'jsonOrFile';
	/**
	 * The call takes a `cursor`. A list comes back as `{ items, nextCursor,
	 * hasMore }`; an object gets `nextCursor` and `hasMore` added. Both are
	 * read from Sentry's Link header.
	 */
	paginated: boolean;
	/**
	 * Safe to send again when the connection drops before Sentry answers: GET,
	 * PUT, DELETE and the POSTs Sentry marks idempotent.
	 */
	replayable: boolean;
	fields: [input: string, location: FieldLocation, wire: string][];
	input: OpenApiSchema;
	output?: OpenApiSchema;
	/** A 2xx may come with no body. */
	empty: boolean;
};

const operations = new Map<string, SentryOperation>();
const definitions = new Map<string, OpenApiSchema>();

export function sentryOperation(id: string): SentryOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Sentry operation');
	// The generator writes SentryOperation values; generated.test.ts checks them.
	const operation = build() as SentryOperation;
	operations.set(id, operation);
	return operation;
}

export function definition(name: string): OpenApiSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown Sentry schema');
	const schema = build() as OpenApiSchema;
	definitions.set(name, schema);
	return schema;
}

export const sentryOperationIds = Object.keys(operationData);
