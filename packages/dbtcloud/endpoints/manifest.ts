import { z } from 'zod';
import dbtcloudManifestJson from '../dbtcloud-manifest.json';

/**
 * dbtcloud-manifest.json is dbt Cloud's published OpenAPI spec (https://github.com/dbt-labs/dbt-cloud-openapi-spec (openapi-v2.yaml and openapi-v3.yaml, commit f987228c7))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `DbtcloudManifestSchema` checks the file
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
		/** `json`: a JSON body. `file`: bytes returned as a Files output. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'empty']),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** Path fields the JSON body declares too (`account_id`): sent in both (Y99). */
		pathInBody: z.array(z.string()).optional(),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/** A route whose 429 means a daily quota is spent: sent once, never retried. */
		singleAttempt: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const DbtcloudManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type DbtcloudOperationDefinition = z.infer<typeof OperationSchema>;
export type DbtcloudOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type DbtcloudManifest = z.infer<typeof DbtcloudManifestSchema>;

export const dbtcloudManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with DbtcloudManifestSchema.
	dbtcloudManifestJson as unknown as DbtcloudManifest;

export const dbtcloudOperations: readonly DbtcloudOperationDefinition[] =
	dbtcloudManifest.operations;

export const dbtcloudDefinitions: Record<string, DbtcloudOpenApiSchema> =
	dbtcloudManifest.definitions;
