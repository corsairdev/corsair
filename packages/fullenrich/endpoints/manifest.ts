import { z } from 'zod';
import fullenrichManifestJson from '../fullenrich-manifest.json';

/**
 * fullenrich-manifest.json is built from FullEnrich's API reference (https://docs.fullenrich.com/api/v2/reference/openapi.yaml)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `FullEnrichManifestSchema` checks the file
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
		/** `json`: a JSON body. `none`: no body. */
		request: z.enum(['json', 'none']),
		/** `file`: bytes returned as a Files output. `text`: `{ text }`. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'text', 'empty']),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const FullEnrichManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type FullEnrichOperationDefinition = z.infer<typeof OperationSchema>;
export type FullEnrichOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type FullEnrichManifest = z.infer<typeof FullEnrichManifestSchema>;

export const fullenrichManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with FullEnrichManifestSchema.
	fullenrichManifestJson as unknown as FullEnrichManifest;

export const fullenrichOperations: readonly FullEnrichOperationDefinition[] =
	fullenrichManifest.operations;

export const fullenrichDefinitions: Record<string, FullEnrichOpenApiSchema> =
	fullenrichManifest.definitions;
