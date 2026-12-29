import { z } from 'zod';
import nmbrsManifestJson from '../nmbrs-manifest.json';

/** The documented Nmbrs REST operations and the OpenAPI schemas they use. */
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
		tag: z.string(),
		summary: z.string(),
		request: z.enum(['json', 'multipart', 'none']),
		response: z.literal('json'),
		emptyOk: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const NmbrsManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type NmbrsOperationDefinition = z.infer<typeof OperationSchema>;
export type NmbrsOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type NmbrsManifest = z.infer<typeof NmbrsManifestSchema>;

export const nmbrsManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with NmbrsManifestSchema.
	nmbrsManifestJson as unknown as NmbrsManifest;

export const nmbrsOperations: readonly NmbrsOperationDefinition[] =
	nmbrsManifest.operations;

export const nmbrsDefinitions: Record<string, NmbrsOpenApiSchema> =
	nmbrsManifest.definitions;
