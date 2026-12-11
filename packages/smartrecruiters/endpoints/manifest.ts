import { z } from 'zod';
import smartrecruitersManifestJson from '../smartrecruiters-manifest.json';

/**
 * smartrecruiters-manifest.json is SmartRecruiters's published OpenAPI spec (https://developers.smartrecruiters.com/llms.txt (API reference pages, one OpenAPI block each))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `SmartRecruitersManifestSchema` checks the file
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
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/**
		 * A JSON list route that sends its next-page token only in a response
		 * header: the output is `{ <items>: [...], nextCursor }`, and the
		 * token goes back in the `input` field.
		 */
		headerCursor: z
			.object({ header: z.string(), items: z.string(), input: z.string() })
			.strict()
			.optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const SmartRecruitersManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type SmartRecruitersOperationDefinition = z.infer<
	typeof OperationSchema
>;
export type SmartRecruitersOpenApiSchema = z.infer<
	typeof OpenApiSchemaDocument
>;
type SmartRecruitersManifest = z.infer<typeof SmartRecruitersManifestSchema>;

export const smartrecruitersManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with SmartRecruitersManifestSchema.
	smartrecruitersManifestJson as unknown as SmartRecruitersManifest;

export const smartrecruitersOperations: readonly SmartRecruitersOperationDefinition[] =
	smartrecruitersManifest.operations;

export const smartrecruitersDefinitions: Record<
	string,
	SmartRecruitersOpenApiSchema
> = smartrecruitersManifest.definitions;
