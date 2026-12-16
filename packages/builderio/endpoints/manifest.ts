import { z } from 'zod';
import builderioManifestJson from '../builderio-manifest.json';

/**
 * builderio-manifest.json is Builderio's published OpenAPI spec (https://www.builder.io/c/docs/api-intro)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `BuilderioManifestSchema` checks the file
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
		/** `json`: a JSON body. `binary`: the file itself is the body. `none`: no body. */
		request: z.enum(['json', 'binary', 'none']),
		/** `json`: a JSON body. */
		response: z.enum(['json']),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** The content type a `binary` body is sent as. */
		bodyMediaType: z.string().optional(),
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/** A larger upload limit than the plugin's default, where the vendor documents one. */
		maxUploadBytes: z.number().int().positive().optional(),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const BuilderioManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type BuilderioOperationDefinition = z.infer<typeof OperationSchema>;
export type BuilderioOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type BuilderioManifest = z.infer<typeof BuilderioManifestSchema>;

export const builderioManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with BuilderioManifestSchema.
	builderioManifestJson as unknown as BuilderioManifest;

export const builderioOperations: readonly BuilderioOperationDefinition[] =
	builderioManifest.operations;

export const builderioDefinitions: Record<string, BuilderioOpenApiSchema> =
	builderioManifest.definitions;
