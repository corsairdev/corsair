import { z } from 'zod';
import jinkoManifestJson from '../jinko-manifest.json';

/**
 * jinko-manifest.json is Jinko's published Swagger export (https://api.gojinko.com/doc)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `JinkoManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.:_-]*$/),
		tag: z.string(),
		summary: z.string(),
		request: z.enum(['json', 'none']),
		bodyField: z.string().optional(),
		response: z.enum(['json']),
		serverSetFields: z.array(z.string()).optional(),
		emptyOk: z.boolean().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const JinkoManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type JinkoOperationDefinition = z.infer<typeof OperationSchema>;
export type JinkoOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type JinkoManifest = z.infer<typeof JinkoManifestSchema>;

export const jinkoManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with JinkoManifestSchema.
	jinkoManifestJson as unknown as JinkoManifest;

export const jinkoOperations: readonly JinkoOperationDefinition[] =
	jinkoManifest.operations;

export const jinkoDefinitions: Record<string, JinkoOpenApiSchema> =
	jinkoManifest.definitions;
