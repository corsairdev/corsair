import { z } from 'zod';
import sixtyfourManifestJson from '../sixtyfour-manifest.json';

/** Normalized operations and schemas from the vendor reference. */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z.strictObject({
	id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
	method: z.enum(['GET', 'POST', 'DELETE', 'PUT', 'PATCH']),
	path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
	tag: z.string(),
	summary: z.string(),
	retryOnServerError: z.boolean().optional(),
	request: z.enum(['none', 'json', 'multipart']),
	response: z.enum(['json', 'file']),
	fileTypes: z.array(z.string()).optional(),
	input: OpenApiSchemaDocument,
	output: OpenApiSchemaDocument.optional(),
});

export const SixtyfourManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type SixtyfourOperationDefinition = z.infer<typeof OperationSchema>;
export type SixtyfourOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type SixtyfourManifest = z.infer<typeof SixtyfourManifestSchema>;

export const sixtyfourManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with SixtyfourManifestSchema.
	sixtyfourManifestJson as unknown as SixtyfourManifest;

export const sixtyfourOperations: readonly SixtyfourOperationDefinition[] =
	sixtyfourManifest.operations;

export const sixtyfourDefinitions: Record<string, SixtyfourOpenApiSchema> =
	sixtyfourManifest.definitions;
