import { z } from 'zod';
import kalshiManifestJson from '../kalshi-manifest.json';

/**
 * kalshi-manifest.json holds every operation with a flat input schema
 * (path, query and body fields in one object, each parameter marked with
 * `x-corsair-in`), the request and response kind, the response schema and
 * whether the call is signed. It comes
 * from Kalshi's Trade API v2 OpenAPI document
 * (docs.kalshi.com/openapi.yaml). Each operation's `id` is its Corsair name
 * (`orders.create`).
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `KalshiManifestSchema` checks the
 * file in schema.test.ts instead.
 */

// `unknown` is necessary because route schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.-]*$/),
		/** `signed`: the request carries Kalshi's key ID, timestamp and RSA-PSS signature headers. `none`: public market data. */
		auth: z.enum(['none', 'signed']),
		tag: z.string(),
		/** `json`: an object body from the fields. `json-raw`: the `body` field is the whole body. `none`: no body. */
		request: z.enum(['json', 'json-raw', 'none']),
		/** `json`; `text`: returned as `{ text }`; `empty`: returned as `{ success: true }`. */
		response: z.enum(['json', 'text', 'empty']),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const KalshiManifestSchema = z
	.object({
		source: z.string().url(),
		/** The OpenAPI document's version. */
		version: z.string(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		webhooks: z.array(z.never()),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type KalshiOperationDefinition = z.infer<typeof OperationSchema>;
export type KalshiOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type KalshiManifest = z.infer<typeof KalshiManifestSchema>;

// Typed by KalshiManifestSchema; schema.test.ts parses the file with it.
export const kalshiManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with KalshiManifestSchema.
	kalshiManifestJson as unknown as KalshiManifest;

export const kalshiOperations: readonly KalshiOperationDefinition[] =
	kalshiManifest.operations;

export const kalshiDefinitions: Record<string, KalshiOpenApiSchema> =
	kalshiManifest.definitions;
