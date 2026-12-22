import { z } from 'zod';
import serpstatManifestJson from '../serpstat-manifest.json';

/**
 * serpstat-manifest.json is built from Serpstat's API reference (https://api-docs.serpstat.com/specs.md)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `SerpstatManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		/** Every call is POST `/`: Serpstat's API is JSON-RPC 2.0. */
		path: z.literal('/'),
		/** The JSON-RPC method the call names, such as `SerpstatDomainProcedure.getDomainsInfo`. */
		rpcMethod: z.string().regex(/^[A-Za-z]+\.[A-Za-z0-9]+$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. */
		request: z.enum(['json']),
		/** `file`: bytes returned as a Files output. `text`: `{ text }`. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'text', 'empty']),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const SerpstatManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type SerpstatOperationDefinition = z.infer<typeof OperationSchema>;
export type SerpstatOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type SerpstatManifest = z.infer<typeof SerpstatManifestSchema>;

export const serpstatManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with SerpstatManifestSchema.
	serpstatManifestJson as unknown as SerpstatManifest;

export const serpstatOperations: readonly SerpstatOperationDefinition[] =
	serpstatManifest.operations;

export const serpstatDefinitions: Record<string, SerpstatOpenApiSchema> =
	serpstatManifest.definitions;
