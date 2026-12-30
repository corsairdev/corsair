import { z } from 'zod';
import readaiManifestJson from '../readai-manifest.json';

/**
 * readai-manifest.json is written from Read AI's API documentation (https://support.read.ai/hc/en-us/articles/49381161088659-API-Reference; Read AI publishes no OpenAPI spec),
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path and query fields in one object, each property marked
 * with `x-corsair-in`), the request and response kind and the response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `ReadaiManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.literal('GET'),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** Every Read AI route is a GET without a body that answers JSON. */
		request: z.literal('none'),
		response: z.literal('json'),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const ReadaiManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ReadaiOperationDefinition = z.infer<typeof OperationSchema>;
export type ReadaiOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ReadaiManifest = z.infer<typeof ReadaiManifestSchema>;

export const readaiManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with ReadaiManifestSchema.
	readaiManifestJson as unknown as ReadaiManifest;

export const readaiOperations: readonly ReadaiOperationDefinition[] =
	readaiManifest.operations;

export const readaiDefinitions: Record<string, ReadaiOpenApiSchema> =
	readaiManifest.definitions;
