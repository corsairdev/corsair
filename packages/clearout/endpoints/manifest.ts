import { z } from 'zod';
import clearoutManifestJson from '../clearout-manifest.json';

/** Normalized operations and schemas from the vendor reference. */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z.strictObject({
	id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
	method: z.enum(['GET', 'POST']),
	path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
	tag: z.string(),
	summary: z.string(),
	request: z.enum(['none', 'json', 'multipart']),
	response: z.enum(['json', 'file']),
	input: OpenApiSchemaDocument,
	output: OpenApiSchemaDocument.optional(),
});

export const ClearoutManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ClearoutOperationDefinition = z.infer<typeof OperationSchema>;
export type ClearoutOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ClearoutManifest = z.infer<typeof ClearoutManifestSchema>;

export const clearoutManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with ClearoutManifestSchema.
	clearoutManifestJson as unknown as ClearoutManifest;

export const clearoutOperations: readonly ClearoutOperationDefinition[] =
	clearoutManifest.operations;

export const clearoutDefinitions: Record<string, ClearoutOpenApiSchema> =
	clearoutManifest.definitions;
