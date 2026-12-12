import { z } from 'zod';
import namelyManifestJson from '../namely-manifest.json';

/**
 * namely-manifest.json is Namely's published Swagger export (https://stoplight.io/api/v1/projects/namely/namely-api/nodes/reference/openapi.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `NamelyManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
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
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const NamelyManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type NamelyOperationDefinition = z.infer<typeof OperationSchema>;
export type NamelyOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type NamelyManifest = z.infer<typeof NamelyManifestSchema>;

export const namelyManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with NamelyManifestSchema.
	namelyManifestJson as unknown as NamelyManifest;

export const namelyOperations: readonly NamelyOperationDefinition[] =
	namelyManifest.operations;

export const namelyDefinitions: Record<string, NamelyOpenApiSchema> =
	namelyManifest.definitions;
