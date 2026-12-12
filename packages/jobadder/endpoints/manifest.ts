import { z } from 'zod';
import jobadderManifestJson from '../jobadder-manifest.json';

/**
 * jobadder-manifest.json is JobAdder's published OpenAPI spec (https://api.jobadder.com/v2/openapi.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `JobAdderManifestSchema` checks the file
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
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/** A larger upload limit than the plugin's default, where the vendor documents one. */
		maxUploadBytes: z.number().int().positive().optional(),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const JobAdderManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type JobAdderOperationDefinition = z.infer<typeof OperationSchema>;
export type JobAdderOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type JobAdderManifest = z.infer<typeof JobAdderManifestSchema>;

export const jobadderManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with JobAdderManifestSchema.
	jobadderManifestJson as unknown as JobAdderManifest;

export const jobadderOperations: readonly JobAdderOperationDefinition[] =
	jobadderManifest.operations;

export const jobadderDefinitions: Record<string, JobAdderOpenApiSchema> =
	jobadderManifest.definitions;
