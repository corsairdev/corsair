import { z } from 'zod';
import jibbleManifestJson from '../jibble-manifest.json';

// Paths, query parameters and bodies from the published Jibble Postman collection.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.()=,'-]*$/),
		tag: z.string(),
		summary: z.string(),
		request: z.enum(['json', 'none']),
		response: z.literal('json'),
		emptyOk: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const JibbleManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type JibbleOperationDefinition = z.infer<typeof OperationSchema>;
export type JibbleOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type JibbleManifest = z.infer<typeof JibbleManifestSchema>;

export const jibbleManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with JibbleManifestSchema.
	jibbleManifestJson as unknown as JibbleManifest;

export const jibbleOperations: readonly JibbleOperationDefinition[] =
	jibbleManifest.operations;

export const jibbleDefinitions: Record<string, JibbleOpenApiSchema> =
	jibbleManifest.definitions;
