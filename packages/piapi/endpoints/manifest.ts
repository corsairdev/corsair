import { z } from 'zod';
import piapiManifestJson from '../piapi-manifest.json';

/**
 * piapi-manifest.json is PiAPI’s Unified API reference (https://piapi.ai/docs/unified-api-schema)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `PiapiManifestSchema` checks the file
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

export const PiapiManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type PiapiOperationDefinition = z.infer<typeof OperationSchema>;
export type PiapiOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type PiapiManifest = z.infer<typeof PiapiManifestSchema>;

export const piapiManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; contract.test.ts parses the file with PiapiManifestSchema.
	piapiManifestJson as unknown as PiapiManifest;

export const piapiOperations: readonly PiapiOperationDefinition[] =
	piapiManifest.operations;

export const piapiDefinitions: Record<string, PiapiOpenApiSchema> =
	piapiManifest.definitions;
