import { z } from 'zod';
import tempoManifestJson from '../tempo-manifest.json';

// HTTP contracts from the published Tempo Timesheets Cloud OpenAPI export.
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

export const TempoManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type TempoOperationDefinition = z.infer<typeof OperationSchema>;
export type TempoOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type TempoManifest = z.infer<typeof TempoManifestSchema>;

export const tempoManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with TempoManifestSchema.
	tempoManifestJson as unknown as TempoManifest;

export const tempoOperations: readonly TempoOperationDefinition[] =
	tempoManifest.operations;

export const tempoDefinitions: Record<string, TempoOpenApiSchema> =
	tempoManifest.definitions;
