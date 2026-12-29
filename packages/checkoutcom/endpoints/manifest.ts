import { z } from 'zod';
import checkoutComManifestJson from '../checkoutcom-manifest.json';

/**
 * checkoutcom-manifest.json is Checkout.com's published OpenAPI spec cut down to
 * what this plugin uses: one entry per operation with a flat input schema
 * (path, query and body fields in one object, each parameter marked with
 * `x-corsair-in`), the request and response kind and the response schema,
 * plus the component schemas they reference in `definitions`. Each
 * operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `CheckoutComManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*){1,2}$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.:-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `none`: no body. */
		request: z.enum(['json', 'none']),
		/** `json`: a JSON body. `empty`: a 2xx with no body. `file`: the bytes of a file. */
		response: z.enum(['json', 'empty', 'file']),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
		/** The Accept header of a file route (the vendor's client sends it). */
		accept: z.string().optional(),
		/**
		 * A replay can't double-act: GETs, and POSTs that only read or calculate.
		 * Only these are retried after a 5xx (Y61, Y67); risk levels don't decide it.
		 */
		retrySafe: z.literal(true).optional(),
		/** The OAuth scopes the spec lists for the route. */
		scopes: z.array(z.string()).optional(),
		host: z.string().optional(),
		/** The bytes a file answer must start with (`PK` for a ZIP), so an error page isn't taken for the file. */
		magic: z.string().optional(),
	})
	.strict()
	// A JSON answer without its schema would parse as anything.
	.refine(
		(operation) =>
			operation.response !== 'json' || operation.output !== undefined,
		{
			message: 'a JSON operation needs its output schema',
		},
	);

export const CheckoutComManifestSchema = z
	.object({
		source: z.string().url(),
		version: z.string(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CheckoutComOperationDefinition = z.infer<typeof OperationSchema>;
export type CheckoutComOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type CheckoutComManifest = z.infer<typeof CheckoutComManifestSchema>;

export const checkoutComManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with CheckoutComManifestSchema.
	checkoutComManifestJson as unknown as CheckoutComManifest;

export const checkoutComOperations: readonly CheckoutComOperationDefinition[] =
	checkoutComManifest.operations;

export const checkoutComDefinitions: Record<string, CheckoutComOpenApiSchema> =
	checkoutComManifest.definitions;
