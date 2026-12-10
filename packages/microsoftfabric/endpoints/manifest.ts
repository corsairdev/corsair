import { z } from 'zod';
import microsoftfabricManifestJson from '../microsoftfabric-manifest.json';

/**
 * microsoftfabric-manifest.json is Fabric's published API description
 * (https://github.com/microsoft/fabric-rest-api-specs/tree/f9be01fed991e2cb7d96f003dbd0ca09efaf870a) cut down to what this plugin uses: one entry per operation with
 * a flat input schema (path, query, header and body fields in one object,
 * each property marked with `x-corsair-in`), the request and response kind and
 * the response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `MicrosoftFabricManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.:$-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `raw`: one field sent as the body (a file or text). `none`: no body. */
		request: z.enum(['json', 'raw', 'none']),
		/**
		 * `json`: a JSON body. `file`: bytes returned as a Files output. `empty`:
		 * a 2xx with no body. `auto`: JSON when the answer is JSON, else a file.
		 */
		response: z.enum(['json', 'file', 'empty', 'auto']),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/** Query values the route always sends (`beta=true`). */
		fixedQuery: z.record(z.string(), z.string()).optional(),
		/** Headers the route always sends (an `Accept` the route requires). */
		fixedHeaders: z.record(z.string(), z.string()).optional(),
		/**
		 * The route may answer 202 and finish in the background: `operation`
		 * returns the `x-ms-operation-id` to poll, `location` the resource the
		 * `Location` header names (a job instance).
		 */
		accepted: z.enum(['operation', 'location']).optional(),
		/** The 202 also says how long to wait before polling (`Retry-After`). */
		acceptedRetryAfter: z.boolean().optional(),
		/** The answer carries an `ETag` the matching `If-Match` input takes. */
		etag: z.boolean().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const MicrosoftFabricManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type MicrosoftFabricOperationDefinition = z.infer<
	typeof OperationSchema
>;
export type MicrosoftFabricOpenApiSchema = z.infer<
	typeof OpenApiSchemaDocument
>;
type MicrosoftFabricManifest = z.infer<typeof MicrosoftFabricManifestSchema>;

export const microsoftfabricManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with MicrosoftFabricManifestSchema.
	microsoftfabricManifestJson as unknown as MicrosoftFabricManifest;

export const microsoftfabricOperations: readonly MicrosoftFabricOperationDefinition[] =
	microsoftfabricManifest.operations;

export const microsoftfabricDefinitions: Record<
	string,
	MicrosoftFabricOpenApiSchema
> = microsoftfabricManifest.definitions;
