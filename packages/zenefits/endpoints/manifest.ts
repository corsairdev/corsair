import { z } from 'zod';
import zenefitsManifestJson from '../zenefits-manifest.json';

// Operation paths and inputs from the TriNet HR Platform public reference.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
		tag: z.string(),
		summary: z.string(),
		request: z.enum(['json', 'none']),
		response: z.literal('json'),
		bodyField: z.string().optional(),
		emptyOk: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const ZenefitsManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ZenefitsOperationDefinition = z.infer<typeof OperationSchema>;
export type ZenefitsOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ZenefitsManifest = z.infer<typeof ZenefitsManifestSchema>;

export const zenefitsManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with ZenefitsManifestSchema.
	zenefitsManifestJson as unknown as ZenefitsManifest;

export const zenefitsOperations: readonly ZenefitsOperationDefinition[] =
	zenefitsManifest.operations;

export const zenefitsDefinitions: Record<string, ZenefitsOpenApiSchema> =
	zenefitsManifest.definitions;
