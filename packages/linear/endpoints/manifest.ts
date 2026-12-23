import { definitionData, operationData } from './generated/manifest-data';

/**
 * The generated operations (endpoints/generated) are Linear's GraphQL schema
 * (packages/sdk/src/schema.graphql in github.com/linear/linear) cut down to
 * what the plugin sends: one entry per root query or mutation field, with its
 * fixed GraphQL document, its arguments as JSON Schema and the selected fields
 * as JSON Schema, plus the input, enum and output definitions they reference.
 *
 * Each entry is a function, run the first time something asks for it: an
 * instance that calls two operations never builds the other four hundred.
 * generated.test.ts checks every entry against these types.
 */
export type LinearJsonSchema = {
	$ref?: string;
	type?: string | string[];
	description?: string;
	enum?: string[];
	required?: string[];
	properties?: Record<string, LinearJsonSchema>;
	additionalProperties?: boolean | LinearJsonSchema;
	items?: LinearJsonSchema;
	anyOf?: LinearJsonSchema[];
};

export type LinearOperation = {
	/** The Corsair name (`documents.create`). */
	id: string;
	kind: 'query' | 'mutation';
	/** The root field the document calls (`documentCreate`). */
	field: string;
	/** The GraphQL request sent as `query`; every argument is a variable. */
	document: string;
	/** A connection: the result is `{ nodes, pageInfo }`. */
	connection?: true;
	/** A mutation payload with `success`: `success: false` is an error. */
	payload?: true;
	/** The field's arguments. */
	input: LinearJsonSchema;
	/** The selected fields. */
	output: LinearJsonSchema;
};

const operations = new Map<string, LinearOperation>();
const definitions = new Map<string, LinearJsonSchema>();

export function linearOperation(id: string): LinearOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Linear operation');
	// The generator writes LinearOperation values; generated.test.ts checks them.
	const operation = build() as LinearOperation;
	operations.set(id, operation);
	return operation;
}

export function linearDefinition(name: string): LinearJsonSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown Linear schema definition');
	// The generator writes LinearJsonSchema values; generated.test.ts checks them.
	const schema = build() as LinearJsonSchema;
	definitions.set(name, schema);
	return schema;
}

export const linearOperationIds = Object.keys(operationData);
export const linearDefinitionNames = Object.keys(definitionData);
