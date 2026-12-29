import { z } from 'zod';
import revolutbusinessManifestJson from '../revolutbusiness-manifest.json';

/**
 * revolutbusiness-manifest.json is RevolutBusiness's published OpenAPI spec (https://github.com/revolut-engineering/revolut-openapi/blob/9fb83022958568a3dc7498e13f5e153e3b7060ff/json/business.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `RevolutBusinessManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `none`: no body. */
		request: z.enum(['json', 'none']),
		/** `json`: a JSON body. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'empty']),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const RevolutBusinessManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type RevolutBusinessOperationDefinition = z.infer<
	typeof OperationSchema
>;
export type RevolutBusinessOpenApiSchema = z.infer<
	typeof OpenApiSchemaDocument
>;
type RevolutBusinessManifest = z.infer<typeof RevolutBusinessManifestSchema>;

export const revolutbusinessManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with RevolutBusinessManifestSchema.
	revolutbusinessManifestJson as unknown as RevolutBusinessManifest;

export const revolutbusinessOperations: readonly RevolutBusinessOperationDefinition[] =
	revolutbusinessManifest.operations;

export const revolutbusinessDefinitions: Record<
	string,
	RevolutBusinessOpenApiSchema
> = revolutbusinessManifest.definitions;
