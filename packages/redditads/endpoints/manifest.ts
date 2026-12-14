import { z } from 'zod';
import redditAdsManifestJson from '../redditads-manifest.json';

/**
 * redditads-manifest.json is Reddit Ads's published OpenAPI spec cut down to
 * what this plugin uses: one entry per operation with a flat input schema
 * (path, query and body fields in one object, each parameter marked with
 * `x-corsair-in`), the request and response kind and the response schema,
 * plus the component schemas they reference in `definitions`. Each
 * operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `RedditAdsManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*){1,2}$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.:-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `none`: no body. */
		request: z.enum(['json', 'none']),
		/** `json`: a JSON body. `empty`: a 2xx with no body. `file`: the bytes of a file. */
		response: z.enum(['json', 'empty', 'file']),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
		/** The route also answers 204 No Content; the spec's description of that answer. */
		noContent: z.string().optional(),
		/**
		 * A replay can't double-act: GETs, and POSTs that only read or calculate.
		 * Only these are retried after a 5xx (Y61, Y67); risk levels don't decide it.
		 */
		retrySafe: z.literal(true).optional(),
		/** The OAuth scopes the spec lists for the route. */
		scopes: z.array(z.string()).optional(),
	})
	.strict();

export const RedditAdsManifestSchema = z
	.object({
		source: z.string().url(),
		version: z.string(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type RedditAdsOperationDefinition = z.infer<typeof OperationSchema>;
export type RedditAdsOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type RedditAdsManifest = z.infer<typeof RedditAdsManifestSchema>;

export const redditAdsManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with RedditAdsManifestSchema.
	redditAdsManifestJson as unknown as RedditAdsManifest;

export const redditAdsOperations: readonly RedditAdsOperationDefinition[] =
	redditAdsManifest.operations;

export const redditAdsDefinitions: Record<string, RedditAdsOpenApiSchema> =
	redditAdsManifest.definitions;
