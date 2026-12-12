import { z } from 'zod';
import corosManifestJson from '../coros-manifest.json';

/**
 * coros-manifest.json is Coros's published Swagger export (https://github.com/coroslab/coros-open-api/blob/6b1ee121e6c08fb21088c8379af39c016ac44514/api-reference.md)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `CorosManifestSchema` checks the file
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
		request: z.enum(['form', 'multipart', 'none']),
		bodyField: z.string().optional(),
		response: z.enum(['json']),
		serverSetFields: z.array(z.string()).optional(),
		emptyOk: z.boolean().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const CorosManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CorosOperationDefinition = z.infer<typeof OperationSchema>;
export type CorosOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type CorosManifest = z.infer<typeof CorosManifestSchema>;

export const corosManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with CorosManifestSchema.
	corosManifestJson as unknown as CorosManifest;

export const corosOperations: readonly CorosOperationDefinition[] =
	corosManifest.operations;

export const corosDefinitions: Record<string, CorosOpenApiSchema> =
	corosManifest.definitions;
