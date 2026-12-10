import { z } from 'zod';
import amazonsellingpartnerManifestJson from '../amazonsellingpartner-manifest.json';

/**
 * amazonsellingpartner-manifest.json is Amazon SP-API's published OpenAPI spec (https://github.com/amzn/selling-partner-api-models/tree/d2f82d9afd02b18f3ba8ac9c4773b06a3475eb01/models)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `AmazonSellingPartnerManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		// A download operation's route is its source route plus `#<file>` (operations.ts sends the source route).
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*(#[A-Za-z]+)?$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `none`: no body. */
		request: z.enum(['json', 'none']),
		/** `json`: a JSON body. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'empty']),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const AmazonSellingPartnerManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type AmazonSellingPartnerOperationDefinition = z.infer<
	typeof OperationSchema
>;
export type AmazonSellingPartnerOpenApiSchema = z.infer<
	typeof OpenApiSchemaDocument
>;
type AmazonSellingPartnerManifest = z.infer<
	typeof AmazonSellingPartnerManifestSchema
>;

export const amazonsellingpartnerManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with AmazonSellingPartnerManifestSchema.
	amazonsellingpartnerManifestJson as unknown as AmazonSellingPartnerManifest;

export const amazonsellingpartnerOperations: readonly AmazonSellingPartnerOperationDefinition[] =
	amazonsellingpartnerManifest.operations;

export const amazonsellingpartnerDefinitions: Record<
	string,
	AmazonSellingPartnerOpenApiSchema
> = amazonsellingpartnerManifest.definitions;
