import { z } from 'zod';
import wufooManifestJson from '../wufoo-manifest.json';

/**
 * wufoo-manifest.json is written from Wufoo's API documentation (https://wufoo.github.io/docs/; Wufoo publishes no OpenAPI spec),
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `WufooManifestSchema` checks the file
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
		/** `form`: URL-encoded fields. `none`: no body. */
		request: z.enum(['form', 'none']),
		/** Every Wufoo route answers JSON (the `.json` form of the route). */
		response: z.enum(['json']),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const WufooManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type WufooOperationDefinition = z.infer<typeof OperationSchema>;
export type WufooOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type WufooManifest = z.infer<typeof WufooManifestSchema>;

export const wufooManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with WufooManifestSchema.
	wufooManifestJson as unknown as WufooManifest;

export const wufooOperations: readonly WufooOperationDefinition[] =
	wufooManifest.operations;

export const wufooDefinitions: Record<string, WufooOpenApiSchema> =
	wufooManifest.definitions;
