import { z } from 'zod';
import enrichlayerManifestJson from '../enrichlayer-manifest.json';

/** Normalized operations and schemas from the vendor reference. */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z.strictObject({
	id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
	method: z.enum(['GET']),
	path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
	tag: z.string(),
	summary: z.string(),
	request: z.enum(['none']),
	response: z.enum(['json']),
	input: OpenApiSchemaDocument,
	output: OpenApiSchemaDocument.optional(),
});

export const EnrichLayerManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type EnrichLayerOperationDefinition = z.infer<typeof OperationSchema>;
export type EnrichLayerOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type EnrichLayerManifest = z.infer<typeof EnrichLayerManifestSchema>;

export const enrichlayerManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with EnrichLayerManifestSchema.
	enrichlayerManifestJson as unknown as EnrichLayerManifest;

export const enrichlayerOperations: readonly EnrichLayerOperationDefinition[] =
	enrichlayerManifest.operations;

export const enrichlayerDefinitions: Record<string, EnrichLayerOpenApiSchema> =
	enrichlayerManifest.definitions;
