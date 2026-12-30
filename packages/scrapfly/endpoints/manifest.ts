import { z } from 'zod';
import scrapflyManifestJson from '../scrapfly-manifest.json';

/**
 * scrapfly-manifest.json is built from Scrapfly's API reference (https://scrapfly.io/docs)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `ScrapflyManifestSchema` checks the file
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
		 * `metered`: JSON plus the credits it spent (`apiCost`, `remainingApiCredit`).
		 * `page`: a screenshot: `{ contentType, file | json, apiCost, remainingApiCredit }`.
		 */
		response: z.enum(['json', 'file', 'text', 'empty', 'metered', 'page']),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/** Values always merged into the JSON body (crawl prompts ask for the non-streaming answer). */
		forceBody: z
			.record(z.string(), z.record(z.string(), z.unknown()))
			.optional(),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const ScrapflyManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ScrapflyOperationDefinition = z.infer<typeof OperationSchema>;
export type ScrapflyOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ScrapflyManifest = z.infer<typeof ScrapflyManifestSchema>;

export const scrapflyManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with ScrapflyManifestSchema.
	scrapflyManifestJson as unknown as ScrapflyManifest;

export const scrapflyOperations: readonly ScrapflyOperationDefinition[] =
	scrapflyManifest.operations;

export const scrapflyDefinitions: Record<string, ScrapflyOpenApiSchema> =
	scrapflyManifest.definitions;
