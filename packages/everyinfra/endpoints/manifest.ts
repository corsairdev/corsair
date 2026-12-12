import { z } from 'zod';
import everyinfraManifestJson from '../everyinfra-manifest.json';

/**
 * everyinfra-manifest.json is EveryInfra's public OpenAPI (https://api.everyinfra.com/openapi.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `EveryinfraManifestSchema` checks the file
 * in contract.test.ts instead.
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
		response: z.enum(['json']),
		serverSetFields: z.array(z.string()).optional(),
		emptyOk: z.boolean().optional(),
		timeoutMs: z.number().int().positive().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const EveryinfraManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type EveryinfraOperationDefinition = z.infer<typeof OperationSchema>;
export type EveryinfraOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type EveryinfraManifest = z.infer<typeof EveryinfraManifestSchema>;

export const everyinfraManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; contract.test.ts parses the file with EveryinfraManifestSchema.
	everyinfraManifestJson as unknown as EveryinfraManifest;

export const everyinfraOperations: readonly EveryinfraOperationDefinition[] =
	everyinfraManifest.operations;

export const everyinfraDefinitions: Record<string, EveryinfraOpenApiSchema> =
	everyinfraManifest.definitions;
