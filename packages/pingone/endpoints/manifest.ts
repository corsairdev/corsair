import { z } from 'zod';
import pingoneManifestJson from '../pingone-manifest.json';

/**
 * pingone-manifest.json is built from PingOne's Go SDK OpenAPI specs
 * (https://github.com/pingidentity/pingone-go-sdk-v2), Ping's OpenAPI 3.1 file
 * (https://github.com/pingidentity/pingone-openapi-specifications) and the
 * PingOne API reference pages (https://developer.pingidentity.com/pingone-api/;
 * 190 operations come from the pages alone), cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `PingOneManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.@$:-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `multipart`: a form (file fields as bytes). `binary`: the file itself is the body. `none`: no body. */
		request: z.enum(['json', 'multipart', 'binary', 'none']),
		/** `json`: a JSON body. `file`: bytes returned as a Files output. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'empty']),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** The content type a `binary` body, or a JSON body of another JSON type (JSON Patch), is sent as. */
		bodyMediaType: z.string().optional(),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/** A larger upload limit than the plugin's default, where the vendor documents one. */
		maxUploadBytes: z.number().int().positive().optional(),
		/** A raw upload the vendor reads as base64 text, not bytes (Azure DevOps wiki attachments). */
		base64Body: z.literal(true).optional(),
		/** Query values every call sends (an API version the route is documented at). */
		fixedQuery: z.record(z.string(), z.string()).optional(),
		/** The API host the route lives on, where the vendor splits routes across hosts. */
		host: z.string().optional(),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const PingOneManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type PingOneOperationDefinition = z.infer<typeof OperationSchema>;
export type PingOneOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type PingOneManifest = z.infer<typeof PingOneManifestSchema>;

export const pingoneManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with PingOneManifestSchema.
	pingoneManifestJson as unknown as PingOneManifest;

export const pingoneOperations: readonly PingOneOperationDefinition[] =
	pingoneManifest.operations;

export const pingoneDefinitions: Record<string, PingOneOpenApiSchema> =
	pingoneManifest.definitions;
