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

export type StripeOperation = {
	id: string;
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	/** Another origin for this route (files.stripe.com). */
	host?: string;
	/** `form`: Stripe's bracket form. `multipart`: a file upload. */
	request: 'none' | 'form' | 'multipart';
	/** `file`: the bytes (a quote PDF), returned as a file. */
	response: 'json' | 'file';
	fields: [input: string, location: FieldLocation, wire: string][];
	input: OpenApiSchema;
	output?: OpenApiSchema;
	/** A 2xx may come with no body. */
	empty: boolean;
	/** Input fields of which one set must be given. Unused by Stripe's spec. */
	bodyAlternatives: string[][];
};

const operations = new Map<string, StripeOperation>();
const definitions = new Map<string, OpenApiSchema>();

export function stripeOperation(id: string): StripeOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Stripe operation');
	// The generator writes StripeOperation values; generated.test.ts checks them.
	const operation = build() as StripeOperation;
	operations.set(id, operation);
	return operation;
}

export function definition(name: string): OpenApiSchema {
	const cached = definitions.get(name);
	if (cached) return cached;
	const build = Object.hasOwn(definitionData, name)
		? definitionData[name]
		: undefined;
	if (!build) throw new Error('Unknown Stripe schema');
	const schema = build() as OpenApiSchema;
	definitions.set(name, schema);
	return schema;
}

export const stripeOperationIds = Object.keys(operationData);
