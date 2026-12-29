import { z } from 'zod';
import zeplinManifestJson from '../zeplin-manifest.json';

/**
 * zeplin-manifest.json is Zeplin's published OpenAPI spec (https://github.com/zeplin/openapi/blob/6868e4e04493d0aa76738b1fa7df8df3b93dbf00/descriptions/main.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `ZeplinManifestSchema` checks the file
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
		/** `json`: a JSON body. `multipart`: a form (file fields as bytes). `none`: no body. */
		request: z.enum(['json', 'multipart', 'none']),
		/** `json`: a JSON body. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'empty']),
		/** A larger upload limit than the plugin's default, where the vendor documents one. */
		maxUploadBytes: z.number().int().positive().optional(),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const ZeplinManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ZeplinOperationDefinition = z.infer<typeof OperationSchema>;
export type ZeplinOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ZeplinManifest = z.infer<typeof ZeplinManifestSchema>;

export const zeplinManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with ZeplinManifestSchema.
	zeplinManifestJson as unknown as ZeplinManifest;

export const zeplinOperations: readonly ZeplinOperationDefinition[] =
	zeplinManifest.operations;

export const zeplinDefinitions: Record<string, ZeplinOpenApiSchema> =
	zeplinManifest.definitions;
