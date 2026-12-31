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

type FieldLocation = 'path' | 'query' | 'body' | 'header';

export type AgentMailOperation = {
	id: string;
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	/** The route for everything the key can reach. */
	path: string;
	/** The same route for one inbox or one pod, by the field that asks for it. */
	scopes?: { inbox_id?: string; pod_id?: string };
	request: 'none' | 'json';
	/** `text`: a file sent as text. `empty`: an answer without details. */
	response: 'json' | 'text' | 'empty';
	fields: [input: string, location: FieldLocation, wire: string][];
	input: OpenApiSchema;
	output: OpenApiSchema;
};

const operations = new Map<string, AgentMailOperation>();
const definitions = new Map<string, OpenApiSchema>();

export function agentMailOperation(id: string): AgentMailOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown AgentMail operation');
	// The generator writes AgentMailOperation values; generated.test.ts checks them.
	const operation = build() as AgentMailOperation;
	operations.set(id, operation);
	return operation;
}

export function definition(name: string): OpenApiSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown AgentMail schema');
	const schema = build() as OpenApiSchema;
	definitions.set(name, schema);
	return schema;
}

export const agentMailOperationIds = Object.keys(operationData);
