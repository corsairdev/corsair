import { z } from 'zod';
import agiloftManifestJson from '../agiloft-manifest.json';

/**
 * agiloft-manifest.json is Agiloft's public REST reference (https://agiloft-public.atlassian.net/wiki/spaces/HELP/pages/43715778)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `AgiloftManifestSchema` checks the file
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
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const AgiloftManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type AgiloftOperationDefinition = z.infer<typeof OperationSchema>;
export type AgiloftOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type AgiloftManifest = z.infer<typeof AgiloftManifestSchema>;

export const agiloftManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; reference.test.ts parses the file with AgiloftManifestSchema.
	agiloftManifestJson as unknown as AgiloftManifest;

export const agiloftOperations: readonly AgiloftOperationDefinition[] =
	agiloftManifest.operations;

export const agiloftDefinitions: Record<string, AgiloftOpenApiSchema> =
	agiloftManifest.definitions;
