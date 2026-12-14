import { z } from 'zod';
import adobefireflyManifestJson from '../adobefirefly-manifest.json';

/**
 * adobefirefly-manifest.json is AdobeFirefly's published OpenAPI spec (https://raw.githubusercontent.com/AdobeDocs/ffs-firefly-api/756f0aa144b240e95da40017f17a99d199004f94/static/firefly-api.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `AdobeFireflyManifestSchema` checks the file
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
		/** `json`: a JSON body. `binary`: the file itself is the body. `none`: no body. */
		request: z.enum(['json', 'binary', 'none']),
		/** `json`: a JSON body. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'empty']),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** The content type a `binary` body is sent as. */
		bodyMediaType: z.string().optional(),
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

export const AdobeFireflyManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type AdobeFireflyOperationDefinition = z.infer<typeof OperationSchema>;
export type AdobeFireflyOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type AdobeFireflyManifest = z.infer<typeof AdobeFireflyManifestSchema>;

export const adobefireflyManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with AdobeFireflyManifestSchema.
	adobefireflyManifestJson as unknown as AdobeFireflyManifest;

export const adobefireflyOperations: readonly AdobeFireflyOperationDefinition[] =
	adobefireflyManifest.operations;

export const adobefireflyDefinitions: Record<
	string,
	AdobeFireflyOpenApiSchema
> = adobefireflyManifest.definitions;
