import { z } from 'zod';
import aviatoManifestJson from '../aviato-manifest.json';

/** Normalized operations and schemas from the vendor reference. */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z.strictObject({
	id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
	method: z.enum(['GET', 'POST']),
	path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
	tag: z.string(),
	summary: z.string(),
	request: z.enum(['none', 'json']),
	response: z.enum(['json', 'file']),
	input: OpenApiSchemaDocument,
	output: OpenApiSchemaDocument.optional(),
});

export const AviatoManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type AviatoOperationDefinition = z.infer<typeof OperationSchema>;
export type AviatoOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type AviatoManifest = z.infer<typeof AviatoManifestSchema>;

export const aviatoManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with AviatoManifestSchema.
	aviatoManifestJson as unknown as AviatoManifest;

export const aviatoOperations: readonly AviatoOperationDefinition[] =
	aviatoManifest.operations;

export const aviatoDefinitions: Record<string, AviatoOpenApiSchema> =
	aviatoManifest.definitions;
