import { z } from 'zod';
import modmedManifestJson from '../modmed-manifest.json';

/**
 * modmed-manifest.json is ModMed's published OpenAPI specification (https://portal.api.modmed.com/llms.txt)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `ModMedManifestSchema` checks the file
 * in reference.test.ts instead.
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
		request: z.enum(['json', 'form', 'none']),
		response: z.enum(['json', 'empty']),
		emptyOk: z.boolean().optional(),
		bodyField: z.string().optional(),
		bodyMediaType: z.string().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const ModMedManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ModMedOperationDefinition = z.infer<typeof OperationSchema>;
export type ModMedOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ModMedManifest = z.infer<typeof ModMedManifestSchema>;

export const modmedManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; reference.test.ts parses the file with ModMedManifestSchema.
	modmedManifestJson as unknown as ModMedManifest;

export const modmedOperations: readonly ModMedOperationDefinition[] =
	modmedManifest.operations;

export const modmedDefinitions: Record<string, ModMedOpenApiSchema> =
	modmedManifest.definitions;
