import { z } from 'zod';
import scrapingbeeManifestJson from '../scrapingbee-manifest.json';

/**
 * scrapingbee-manifest.json is built from ScrapingBee's API reference (https://www.scrapingbee.com/documentation/)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `ScrapingbeeManifestSchema` checks the file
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
		/** `none`: no body. */
		request: z.enum(['none']),
		/**
		 * `file`: bytes returned as a Files output. `text`: `{ text }`. `empty`: a 2xx with no body.
		 * `page`: whatever the scraped page returns: `{ contentType, json | text | file }`.
		 */
		response: z.enum(['json', 'file', 'text', 'empty', 'page']),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const ScrapingbeeManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ScrapingbeeOperationDefinition = z.infer<typeof OperationSchema>;
export type ScrapingbeeOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ScrapingbeeManifest = z.infer<typeof ScrapingbeeManifestSchema>;

export const scrapingbeeManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with ScrapingbeeManifestSchema.
	scrapingbeeManifestJson as unknown as ScrapingbeeManifest;

export const scrapingbeeOperations: readonly ScrapingbeeOperationDefinition[] =
	scrapingbeeManifest.operations;

export const scrapingbeeDefinitions: Record<string, ScrapingbeeOpenApiSchema> =
	scrapingbeeManifest.definitions;
