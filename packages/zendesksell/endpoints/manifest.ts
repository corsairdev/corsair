import { z } from 'zod';
import zendesksellManifestJson from '../zendesksell-manifest.json';

/**
 * zendesksell-manifest.json is transcribed from the Zendesk Sell API reference (https://developer.zendesk.com/api-reference/sales-crm/resources/introduction/)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `ZendeskSellManifestSchema` checks the file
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
		/** `json`: a JSON body. */
		response: z.enum(['json', 'file']),
		fileTypes: z.array(z.string()).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const ZendeskSellManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ZendeskSellOperationDefinition = z.infer<typeof OperationSchema>;
export type ZendeskSellOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ZendeskSellManifest = z.infer<typeof ZendeskSellManifestSchema>;

export const zendesksellManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with ZendeskSellManifestSchema.
	zendesksellManifestJson as unknown as ZendeskSellManifest;

export const zendesksellOperations: readonly ZendeskSellOperationDefinition[] =
	zendesksellManifest.operations;

export const zendesksellDefinitions: Record<string, ZendeskSellOpenApiSchema> =
	zendesksellManifest.definitions;
