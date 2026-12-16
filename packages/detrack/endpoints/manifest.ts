import { z } from 'zod';
import detrackManifestJson from '../detrack-manifest.json';

/**
 * detrack-manifest.json is Detrack's published Swagger export (https://detrack.mintlify.app/openapi.yaml)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `DetrackManifestSchema` checks the file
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
		bodyField: z.string().optional(),
		fileTypes: z.array(z.string()).optional(),
		response: z.enum(['empty', 'file', 'json']),
		serverSetFields: z.array(z.string()).optional(),
		emptyOk: z.boolean().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const DetrackManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type DetrackOperationDefinition = z.infer<typeof OperationSchema>;
export type DetrackOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type DetrackManifest = z.infer<typeof DetrackManifestSchema>;

export const detrackManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with DetrackManifestSchema.
	detrackManifestJson as unknown as DetrackManifest;

export const detrackOperations: readonly DetrackOperationDefinition[] =
	detrackManifest.operations;

export const detrackDefinitions: Record<string, DetrackOpenApiSchema> =
	detrackManifest.definitions;
