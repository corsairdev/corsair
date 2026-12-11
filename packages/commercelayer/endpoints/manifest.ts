import { z } from 'zod';
import commercelayerManifestJson from '../commercelayer-manifest.json';

/**
 * commercelayer-manifest.json is Commerce Layer's published OpenAPI spec (https://data.commercelayer.app/schemas/openapi.json (Commerce Layer API v9.0.2))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `CommercelayerManifestSchema` checks the file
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
		/** `json`: a JSON body. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'empty']),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const CommercelayerManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CommercelayerOperationDefinition = z.infer<typeof OperationSchema>;
export type CommercelayerOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type CommercelayerManifest = z.infer<typeof CommercelayerManifestSchema>;

export const commercelayerManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with CommercelayerManifestSchema.
	commercelayerManifestJson as unknown as CommercelayerManifest;

export const commercelayerOperations: readonly CommercelayerOperationDefinition[] =
	commercelayerManifest.operations;

export const commercelayerDefinitions: Record<
	string,
	CommercelayerOpenApiSchema
> = commercelayerManifest.definitions;
