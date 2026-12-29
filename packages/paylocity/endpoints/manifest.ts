import { z } from 'zod';
import paylocityManifestJson from '../paylocity-manifest.json';

/**
 * paylocity-manifest.json is Paylocity's published OpenAPI spec (https://developer.paylocity.com/integrations/reference/weblink-overview)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `PaylocityManifestSchema` checks the file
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
		emptyOk: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const PaylocityManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type PaylocityOperationDefinition = z.infer<typeof OperationSchema>;
export type PaylocityOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type PaylocityManifest = z.infer<typeof PaylocityManifestSchema>;

export const paylocityManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with PaylocityManifestSchema.
	paylocityManifestJson as unknown as PaylocityManifest;

export const paylocityOperations: readonly PaylocityOperationDefinition[] =
	paylocityManifest.operations;

export const paylocityDefinitions: Record<string, PaylocityOpenApiSchema> =
	paylocityManifest.definitions;
