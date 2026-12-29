import { z } from 'zod';
import mollieManifestJson from '../mollie-manifest.json';

/**
 * mollie-manifest.json is Mollie's published OpenAPI spec (https://github.com/mollie/openapi (specs.yaml, OpenAPI 3.1, commit b57df551 of 2026-12-09; 145 of 153 routes))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `MollieManifestSchema` checks the file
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
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const MollieManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type MollieOperationDefinition = z.infer<typeof OperationSchema>;
export type MollieOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type MollieManifest = z.infer<typeof MollieManifestSchema>;

export const mollieManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with MollieManifestSchema.
	mollieManifestJson as unknown as MollieManifest;

export const mollieOperations: readonly MollieOperationDefinition[] =
	mollieManifest.operations;

export const mollieDefinitions: Record<string, MollieOpenApiSchema> =
	mollieManifest.definitions;
