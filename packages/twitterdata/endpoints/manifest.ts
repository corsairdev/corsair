import { z } from 'zod';
import twitterdataManifestJson from '../twitterdata-manifest.json';

/**
 * twitterdata-manifest.json is TwitterData's published OpenAPI reference (https://api.twitterdata.io/openapi.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `TwitterdataManifestSchema` checks the file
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
		request: z.enum(['none']),
		bodyField: z.string().optional(),
		response: z.enum(['json']),
		serverSetFields: z.array(z.string()).optional(),
		emptyOk: z.boolean().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const TwitterdataManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type TwitterdataOperationDefinition = z.infer<typeof OperationSchema>;
export type TwitterdataOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type TwitterdataManifest = z.infer<typeof TwitterdataManifestSchema>;

export const twitterdataManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; contract.test.ts parses the file with TwitterdataManifestSchema.
	twitterdataManifestJson as unknown as TwitterdataManifest;

export const twitterdataOperations: readonly TwitterdataOperationDefinition[] =
	twitterdataManifest.operations;

export const twitterdataDefinitions: Record<string, TwitterdataOpenApiSchema> =
	twitterdataManifest.definitions;
