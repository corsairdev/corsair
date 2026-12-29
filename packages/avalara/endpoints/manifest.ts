import { z } from 'zod';
import avalaraManifestJson from '../avalara-manifest.json';

/**
 * avalara-manifest.json is Avalara's published OpenAPI spec (https://rest.avatax.com/swagger/v2/swagger.json (AvaTax REST v2, 476 of 509 operations))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `AvalaraManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.$-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `multipart`: a form (file fields as bytes). `none`: no body. */
		request: z.enum(['json', 'multipart', 'none']),
		/** `json`: a JSON body. `file`: bytes returned as a Files output. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'empty']),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** The content type a `binary` body is sent as. */
		bodyMediaType: z.string().optional(),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const AvalaraManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type AvalaraOperationDefinition = z.infer<typeof OperationSchema>;
export type AvalaraOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type AvalaraManifest = z.infer<typeof AvalaraManifestSchema>;

export const avalaraManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with AvalaraManifestSchema.
	avalaraManifestJson as unknown as AvalaraManifest;

export const avalaraOperations: readonly AvalaraOperationDefinition[] =
	avalaraManifest.operations;

export const avalaraDefinitions: Record<string, AvalaraOpenApiSchema> =
	avalaraManifest.definitions;
