import { z } from 'zod';
import checkvistManifestJson from '../checkvist-manifest.json';

/**
 * checkvist-manifest.json is Checkvist's published OpenAPI spec (https://checkvist.com/openapi.yaml)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `CheckvistManifestSchema` checks the file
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
		/** `multipart`: a form (file fields as bytes). `form`: URL-encoded fields. `none`: no body. */
		request: z.enum(['multipart', 'form', 'none']),
		/** `json`: a JSON body. `text`: `{ text }`. */
		response: z.enum(['json', 'text']),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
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

export const CheckvistManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CheckvistOperationDefinition = z.infer<typeof OperationSchema>;
export type CheckvistOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type CheckvistManifest = z.infer<typeof CheckvistManifestSchema>;

export const checkvistManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with CheckvistManifestSchema.
	checkvistManifestJson as unknown as CheckvistManifest;

export const checkvistOperations: readonly CheckvistOperationDefinition[] =
	checkvistManifest.operations;

export const checkvistDefinitions: Record<string, CheckvistOpenApiSchema> =
	checkvistManifest.definitions;
