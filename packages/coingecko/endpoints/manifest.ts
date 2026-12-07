import { z } from 'zod';
import coingeckoManifestJson from '../coingecko-manifest.json';

/**
 * coingecko-manifest.json is CoinGecko's published OpenAPI spec (https://docs.coingecko.com/openapi-specs/demo-api.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `CoinGeckoManifestSchema` checks the file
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
		request: z.literal('none'),
		response: z.literal('json'),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument,
	})
	.strict();

export const CoinGeckoManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CoinGeckoOperationDefinition = z.infer<typeof OperationSchema>;
export type CoinGeckoOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type CoinGeckoManifest = z.infer<typeof CoinGeckoManifestSchema>;

export const coingeckoManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with CoinGeckoManifestSchema.
	coingeckoManifestJson as unknown as CoinGeckoManifest;

export const coingeckoOperations: readonly CoinGeckoOperationDefinition[] =
	coingeckoManifest.operations;

export const coingeckoDefinitions: Record<string, CoinGeckoOpenApiSchema> =
	coingeckoManifest.definitions;
