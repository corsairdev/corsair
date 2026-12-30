import { z } from 'zod';
import zyteManifestJson from '../zyte-manifest.json';

/**
 * zyte-manifest.json is built from Zyte's API reference (https://docs.zyte.com/zyte-api/usage/reference.html)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name. Zyte API has one
 * route, POST /extract: every entry points at it, and each preset adds the
 * output it switches on as `presetBody`.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `ZyteManifestSchema` checks the file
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
		/** `json`: a JSON body. */
		request: z.enum(['json']),
		/** `file`: bytes returned as a Files output. `text`: `{ text }`. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'text', 'empty']),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/**
		 * Zyte API has one route: body fields a preset operation always sends
		 * (the output it switches on, such as `product: true`).
		 */
		presetBody: z.record(z.string(), z.literal(true)).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const ZyteManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ZyteOperationDefinition = z.infer<typeof OperationSchema>;
export type ZyteOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ZyteManifest = z.infer<typeof ZyteManifestSchema>;

export const zyteManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with ZyteManifestSchema.
	zyteManifestJson as unknown as ZyteManifest;

export const zyteOperations: readonly ZyteOperationDefinition[] =
	zyteManifest.operations;

export const zyteDefinitions: Record<string, ZyteOpenApiSchema> =
	zyteManifest.definitions;
