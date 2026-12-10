import { z } from 'zod';
import coresignalManifestJson from '../coresignal-manifest.json';

/** Normalized operations and schemas from the vendor reference. */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z.strictObject({
	id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
	method: z.enum(['POST', 'GET', 'DELETE', 'PATCH']),
	path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
	tag: z.string(),
	summary: z.string(),
	retryOnServerError: z.boolean().optional(),
	request: z.enum(['json', 'none']),
	response: z.enum(['json', 'file', 'empty']),
	fileTypes: z.array(z.string()).optional(),
	singleAttempt: z.literal(true).optional(),
	input: OpenApiSchemaDocument,
	output: OpenApiSchemaDocument.optional(),
});

export const CoresignalManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CoresignalOperationDefinition = z.infer<typeof OperationSchema>;
export type CoresignalOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type CoresignalManifest = z.infer<typeof CoresignalManifestSchema>;

export const coresignalManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with CoresignalManifestSchema.
	coresignalManifestJson as unknown as CoresignalManifest;

export const coresignalOperations: readonly CoresignalOperationDefinition[] =
	coresignalManifest.operations;

export const coresignalDefinitions: Record<string, CoresignalOpenApiSchema> =
	coresignalManifest.definitions;
