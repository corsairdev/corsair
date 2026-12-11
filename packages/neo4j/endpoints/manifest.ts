import { z } from 'zod';
import neo4jManifestJson from '../neo4j-manifest.json';

/**
 * neo4j-manifest.json is Neo4j's published OpenAPI spec (https://neo4j.com/docs/aura/api/specification/ (Aura API v1, v1beta5, v2beta1, v2beta2 specs) and https://github.com/neo4j/docs-query-api (Query API docs, branch dev))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `Neo4jManifestSchema` checks the file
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
		/** A route whose 429 means a daily quota is spent: sent once, never retried. */
		singleAttempt: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const Neo4jManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type Neo4jOperationDefinition = z.infer<typeof OperationSchema>;
export type Neo4jOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type Neo4jManifest = z.infer<typeof Neo4jManifestSchema>;

export const neo4jManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with Neo4jManifestSchema.
	neo4jManifestJson as unknown as Neo4jManifest;

export const neo4jOperations: readonly Neo4jOperationDefinition[] =
	neo4jManifest.operations;

export const neo4jDefinitions: Record<string, Neo4jOpenApiSchema> =
	neo4jManifest.definitions;
