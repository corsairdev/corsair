import { z } from 'zod';
import snykManifestJson from '../snyk-manifest.json';

/**
 * snyk-manifest.json is Snyk's published OpenAPI spec (https://api.snyk.io/rest/openapi/2026-09-09 (REST API) and the v1 API spec linked from https://docs.snyk.io/developer-tools/snyk-api/reference)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `SnykManifestSchema` checks the file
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
		/** `json`: a JSON body. `multipart`: a form (file fields as bytes). `none`: no body. */
		request: z.enum(['json', 'multipart', 'none']),
		/** `json`: a JSON body. `file`: bytes returned as a Files output. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'empty']),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** The content type a `binary` body is sent as. */
		bodyMediaType: z.string().optional(),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/**
		 * The REST API version the route is pinned to, sent as the `version`
		 * query (`2026-09-09`, or `2026-09-09~beta` for a beta route). v1 routes
		 * (under `/v1`) have none.
		 */
		apiVersion: z
			.string()
			.regex(/^\d{4}-\d{2}-\d{2}(~beta|~experimental)?$/)
			.optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const SnykManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type SnykOperationDefinition = z.infer<typeof OperationSchema>;
export type SnykOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type SnykManifest = z.infer<typeof SnykManifestSchema>;

export const snykManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with SnykManifestSchema.
	snykManifestJson as unknown as SnykManifest;

export const snykOperations: readonly SnykOperationDefinition[] =
	snykManifest.operations;

export const snykDefinitions: Record<string, SnykOpenApiSchema> =
	snykManifest.definitions;
