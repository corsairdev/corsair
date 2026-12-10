import { z } from 'zod';
import crawlbaseManifestJson from '../crawlbase-manifest.json';

/**
 * crawlbase-manifest.json is built from Crawlbase's API reference (https://crawlbase.com/docs)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name. pages.get,
 * pages.queue and crawlers.push share GET /: the last two add a `presetQuery`.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `CrawlbaseManifestSchema` checks the file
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
		/** `json`: a JSON body. `none`: no body. */
		request: z.enum(['json', 'none']),
		/**
		 * `file`: bytes returned as a Files output. `text`: `{ text }`. `empty`: a 2xx with no body.
		 * `page`: a crawled or stored page: `{ contentType, json | text | file }` and its metadata.
		 */
		response: z.enum(['json', 'file', 'text', 'empty', 'page']),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/**
		 * Query values an operation always sends: pages.queue (`async=true`) and
		 * crawlers.push (`callback=true`) share GET / with pages.get.
		 */
		presetQuery: z.record(z.string(), z.literal(true)).optional(),
		/** A route whose 429 means a daily quota is spent: sent once, never retried. */
		singleAttempt: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const CrawlbaseManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CrawlbaseOperationDefinition = z.infer<typeof OperationSchema>;
export type CrawlbaseOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type CrawlbaseManifest = z.infer<typeof CrawlbaseManifestSchema>;

export const crawlbaseManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with CrawlbaseManifestSchema.
	crawlbaseManifestJson as unknown as CrawlbaseManifest;

export const crawlbaseOperations: readonly CrawlbaseOperationDefinition[] =
	crawlbaseManifest.operations;

export const crawlbaseDefinitions: Record<string, CrawlbaseOpenApiSchema> =
	crawlbaseManifest.definitions;
