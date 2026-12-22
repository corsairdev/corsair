import { z } from 'zod';
import leadsforgeManifestJson from '../leadsforge-manifest.json';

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
	response: z.enum(['json']),
	input: OpenApiSchemaDocument,
	output: OpenApiSchemaDocument.optional(),
});

export const LeadsforgeManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type LeadsforgeOperationDefinition = z.infer<typeof OperationSchema>;
export type LeadsforgeOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type LeadsforgeManifest = z.infer<typeof LeadsforgeManifestSchema>;

export const leadsforgeManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with LeadsforgeManifestSchema.
	leadsforgeManifestJson as unknown as LeadsforgeManifest;

export const leadsforgeOperations: readonly LeadsforgeOperationDefinition[] =
	leadsforgeManifest.operations;

export const leadsforgeDefinitions: Record<string, LeadsforgeOpenApiSchema> =
	leadsforgeManifest.definitions;
