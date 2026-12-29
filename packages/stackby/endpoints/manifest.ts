import { z } from 'zod';
import stackbyManifestJson from '../stackby-manifest.json';

/**
 * stackby-manifest.json is transcribed from Stackby's v1 endpoint reference (https://stackby.com/developers/web/api/getting-started)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `StackbyManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `multipart`: a form (file fields as bytes). `none`: no body. */
		request: z.enum(['json', 'multipart', 'none']),
		/** `json`: a JSON body. */
		response: z.enum(['json']),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const StackbyManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type StackbyOperationDefinition = z.infer<typeof OperationSchema>;
export type StackbyOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type StackbyManifest = z.infer<typeof StackbyManifestSchema>;

export const stackbyManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with StackbyManifestSchema.
	stackbyManifestJson as unknown as StackbyManifest;

export const stackbyOperations: readonly StackbyOperationDefinition[] =
	stackbyManifest.operations;

export const stackbyDefinitions: Record<string, StackbyOpenApiSchema> =
	stackbyManifest.definitions;
