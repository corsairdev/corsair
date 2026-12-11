import { z } from 'zod';
import fiberaiManifestJson from '../fiberai-manifest.json';

/** Normalized operations and schemas from the vendor reference. */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z.strictObject({
	id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
	method: z.enum(['POST', 'GET', 'DELETE', 'PATCH', 'PUT']),
	path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
	tag: z.string(),
	summary: z.string(),
	recommendedTimeoutSeconds: z.number().positive().optional(),
	retryOnServerError: z.boolean().optional(),
	request: z.enum(['json', 'none']),
	response: z.enum(['json']),
	input: OpenApiSchemaDocument,
	output: OpenApiSchemaDocument.optional(),
});

export const FiberAiManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type FiberAiOperationDefinition = z.infer<typeof OperationSchema>;
export type FiberAiOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type FiberAiManifest = z.infer<typeof FiberAiManifestSchema>;

export const fiberaiManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with FiberAiManifestSchema.
	fiberaiManifestJson as unknown as FiberAiManifest;

export const fiberaiOperations: readonly FiberAiOperationDefinition[] =
	fiberaiManifest.operations;

export const fiberaiDefinitions: Record<string, FiberAiOpenApiSchema> =
	fiberaiManifest.definitions;
