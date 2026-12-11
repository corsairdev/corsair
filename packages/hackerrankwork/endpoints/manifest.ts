import { z } from 'zod';
import hackerrankworkManifestJson from '../hackerrankwork-manifest.json';

/**
 * hackerrankwork-manifest.json is HackerRankWork's published Swagger export (https://www.hackerrank.com/apidoc)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `HackerRankWorkManifestSchema` checks the file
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
		request: z.enum(['json', 'none']),
		response: z.enum(['json', 'empty']),
		emptyOk: z.boolean().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const HackerRankWorkManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type HackerRankWorkOperationDefinition = z.infer<typeof OperationSchema>;
export type HackerRankWorkOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type HackerRankWorkManifest = z.infer<typeof HackerRankWorkManifestSchema>;

export const hackerrankworkManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; reference.test.ts parses the file with HackerRankWorkManifestSchema.
	hackerrankworkManifestJson as unknown as HackerRankWorkManifest;

export const hackerrankworkOperations: readonly HackerRankWorkOperationDefinition[] =
	hackerrankworkManifest.operations;

export const hackerrankworkDefinitions: Record<
	string,
	HackerRankWorkOpenApiSchema
> = hackerrankworkManifest.definitions;
