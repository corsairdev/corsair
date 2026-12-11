import { z } from 'zod';
import cartaManifestJson from '../carta-manifest.json';

/**
 * carta-manifest.json is Carta's published API description
 * (https://docs.carta.com/api-platform/reference/) cut down to what this plugin uses: one entry per operation with
 * a flat input schema (path, query, header and body fields in one object,
 * each property marked with `x-corsair-in`), the request and response kind and
 * the response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `CartaManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.:$-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `raw`: one field sent as the body (a file or text). `none`: no body. */
		request: z.enum(['json', 'none']),
		/** `json`: a JSON body. `file`: bytes returned as a Files output. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'empty']),
		/** Query values the route always sends (`beta=true`). */
		fixedQuery: z.record(z.string(), z.string()).optional(),
		/** Run by a hand-written step (endpoints/hand.ts), which calls this operation itself. */
		hand: z.boolean().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const CartaManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CartaOperationDefinition = z.infer<typeof OperationSchema>;
export type CartaOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type CartaManifest = z.infer<typeof CartaManifestSchema>;

export const cartaManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with CartaManifestSchema.
	cartaManifestJson as unknown as CartaManifest;

export const cartaOperations: readonly CartaOperationDefinition[] =
	cartaManifest.operations;

export const cartaDefinitions: Record<string, CartaOpenApiSchema> =
	cartaManifest.definitions;
