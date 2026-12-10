import { z } from 'zod';
import blitzapiManifestJson from '../blitzapi-manifest.json';

/** Normalized operations and schemas from the vendor reference. */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z.strictObject({
	id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
	method: z.enum(['GET', 'POST']),
	path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
	tag: z.string(),
	summary: z.string(),
	retryOnServerError: z.boolean().optional(),
	request: z.enum(['none', 'json']),
	response: z.enum(['json']),
	input: OpenApiSchemaDocument,
	output: OpenApiSchemaDocument.optional(),
});

export const BlitzApiManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type BlitzApiOperationDefinition = z.infer<typeof OperationSchema>;
export type BlitzApiOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type BlitzApiManifest = z.infer<typeof BlitzApiManifestSchema>;

export const blitzapiManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with BlitzApiManifestSchema.
	blitzapiManifestJson as unknown as BlitzApiManifest;

export const blitzapiOperations: readonly BlitzApiOperationDefinition[] =
	blitzapiManifest.operations;

export const blitzapiDefinitions: Record<string, BlitzApiOpenApiSchema> =
	blitzapiManifest.definitions;
