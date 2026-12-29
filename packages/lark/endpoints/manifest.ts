import { z } from 'zod';
import larkManifestJson from '../lark-manifest.json';

/**
 * lark-manifest.json is Lark's API reference (https://open.larksuite.com/document/server-docs/api-call-guide/server-api-list,
 * each reference page converted to OpenAPI on 2026-12-10)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `LarkManifestSchema` checks the file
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
		/** `json`: a JSON body (Lark's `{ code, msg, data }`). `file`: bytes returned as a Files output. */
		response: z.enum(['json', 'file']),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/**
		 * The Lark token kinds the route takes (each reference page's "Supported
		 * token types"): `tenant` is the app token of the `api_key` sign-in,
		 * `user` a user token from the `oauth_2` sign-in.
		 */
		tokens: z.array(z.enum(['tenant', 'user'])).min(1),
		/** An upload Lark is slow to answer: its own request timeout. */
		timeoutSeconds: z.number().int().positive().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const LarkManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type LarkOperationDefinition = z.infer<typeof OperationSchema>;
export type LarkOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type LarkManifest = z.infer<typeof LarkManifestSchema>;

export const larkManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with LarkManifestSchema.
	larkManifestJson as unknown as LarkManifest;

export const larkOperations: readonly LarkOperationDefinition[] =
	larkManifest.operations;

export const larkDefinitions: Record<string, LarkOpenApiSchema> =
	larkManifest.definitions;
