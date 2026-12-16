import { z } from 'zod';
import btcpayManifestJson from '../btcpay-manifest.json';

/**
 * btcpay-manifest.json is BTCPay Server's published OpenAPI spec (https://docs.btcpayserver.org/API/Greenfield/v1/swagger.json (BTCPay Server Greenfield API, 2.4))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `BtcpayManifestSchema` checks the file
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

export const BtcpayManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type BtcpayOperationDefinition = z.infer<typeof OperationSchema>;
export type BtcpayOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type BtcpayManifest = z.infer<typeof BtcpayManifestSchema>;

export const btcpayManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with BtcpayManifestSchema.
	btcpayManifestJson as unknown as BtcpayManifest;

export const btcpayOperations: readonly BtcpayOperationDefinition[] =
	btcpayManifest.operations;

export const btcpayDefinitions: Record<string, BtcpayOpenApiSchema> =
	btcpayManifest.definitions;
