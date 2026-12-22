import { definitionData, operationData } from './generated/manifest-data';

export type OpenApiSchema = {
	$ref?: string;
	type?: 'string' | 'number' | 'integer' | 'boolean' | 'array' | 'object';
	nullable?: boolean;
	description?: string;
	enum?: (string | number | boolean | null)[];
	// Any JSON value: only the text shown to a caller uses it.
	default?: unknown;
	required?: string[];
	properties?: Record<string, OpenApiSchema>;
	additionalProperties?: boolean | OpenApiSchema;
	items?: OpenApiSchema;
	anyOf?: OpenApiSchema[];
	minimum?: number;
	maximum?: number;
	/** OpenAPI 3.0: `minimum` itself is not allowed. */
	exclusiveMinimum?: boolean;
	minLength?: number;
	maxLength?: number;
	minItems?: number;
	maxItems?: number;
	pattern?: string;
};

/** How a list goes into the query string: `a,b`, `a|b` or the name repeated. */
export type ListEncoding = 'comma' | 'pipe' | 'repeat';

export type OperationField = [
	input: string,
	location: 'path' | 'query' | 'header' | 'body',
	wire: string,
	list?: ListEncoding,
];

export type SocialfetchOperation = {
	/** Social Fetch's own id (`tiktok.profile.get`), which jobs and monitors take. */
	vendorId: string;
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	path: string;
	fields: OperationField[];
	input: OpenApiSchema;
	/** The shape of `data` in the `{ data, meta }` answer. */
	output: OpenApiSchema;
};

const operations = new Map<string, SocialfetchOperation>();
const definitions = new Map<string, OpenApiSchema>();

export const socialfetchOperationIds = Object.keys(operationData);

export function operation(id: string): SocialfetchOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Social Fetch operation');
	// The generator writes SocialfetchOperation values; manifest.test.ts checks them.
	const value = build() as SocialfetchOperation;
	operations.set(id, value);
	return value;
}

export function definition(name: string): OpenApiSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown Social Fetch schema');
	const value = build() as OpenApiSchema;
	definitions.set(name, value);
	return value;
}
