import { z } from 'zod';
import sumbleManifestJson from '../sumble-manifest.json';

/** Normalized operations and schemas from the vendor reference. */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z.strictObject({
	id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
	method: z.enum(['POST', 'GET']),
	path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
	tag: z.string(),
	summary: z.string(),
	retryOnServerError: z.boolean().optional(),
	request: z.enum(['json', 'none']),
	response: z.enum(['json']),
	input: OpenApiSchemaDocument,
	output: OpenApiSchemaDocument.optional(),
});

export const SumbleManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type SumbleOperationDefinition = z.infer<typeof OperationSchema>;
export type SumbleOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type SumbleManifest = z.infer<typeof SumbleManifestSchema>;

export const sumbleManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with SumbleManifestSchema.
	sumbleManifestJson as unknown as SumbleManifest;

export const sumbleOperations: readonly SumbleOperationDefinition[] =
	sumbleManifest.operations;

export const sumbleDefinitions: Record<string, SumbleOpenApiSchema> =
	sumbleManifest.definitions;
