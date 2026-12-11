import { z } from 'zod';
import aweberManifestJson from '../aweber-manifest.json';

/**
 * aweber-manifest.json is AWeber's published OpenAPI spec (https://api.aweber.com/swagger.yaml (AWeber API 1.0, changelog version 1.4.1 of 2026-10-13))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `AWeberManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		// A named operation keeps AWeber's fixed query (`?ws.op=find`).
		path: z
			.string()
			.regex(
				/^\/[A-Za-z0-9_/{}.-]*(?:\?[a-z.]+=[A-Za-z_]+(?:&[a-z.]+=[A-Za-z_]+)*)?$/,
			),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `form`: URL-encoded fields. `none`: no body. */
		request: z.enum(['json', 'form', 'none']),
		/** `json`: a JSON body. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'empty']),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const AWeberManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type AWeberOperationDefinition = z.infer<typeof OperationSchema>;
export type AWeberOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type AWeberManifest = z.infer<typeof AWeberManifestSchema>;

export const aweberManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with AWeberManifestSchema.
	aweberManifestJson as unknown as AWeberManifest;

export const aweberOperations: readonly AWeberOperationDefinition[] =
	aweberManifest.operations;

export const aweberDefinitions: Record<string, AWeberOpenApiSchema> =
	aweberManifest.definitions;
