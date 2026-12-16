import { z } from 'zod';
import brilliantdirectoriesManifestJson from '../brilliantdirectories-manifest.json';

/**
 * brilliantdirectories-manifest.json is Brilliantdirectories's published OpenAPI spec (https://support.brilliantdirectories.com/support/solutions/articles/12000108045)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `BrilliantdirectoriesManifestSchema` checks the file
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
		/** `json`: a JSON body. */
		response: z.enum(['json']),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const BrilliantdirectoriesManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type BrilliantdirectoriesOperationDefinition = z.infer<
	typeof OperationSchema
>;
export type BrilliantdirectoriesOpenApiSchema = z.infer<
	typeof OpenApiSchemaDocument
>;
type BrilliantdirectoriesManifest = z.infer<
	typeof BrilliantdirectoriesManifestSchema
>;

export const brilliantdirectoriesManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with BrilliantdirectoriesManifestSchema.
	brilliantdirectoriesManifestJson as unknown as BrilliantdirectoriesManifest;

export const brilliantdirectoriesOperations: readonly BrilliantdirectoriesOperationDefinition[] =
	brilliantdirectoriesManifest.operations;

export const brilliantdirectoriesDefinitions: Record<
	string,
	BrilliantdirectoriesOpenApiSchema
> = brilliantdirectoriesManifest.definitions;
