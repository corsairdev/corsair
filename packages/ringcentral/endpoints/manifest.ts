import { z } from 'zod';
import ringcentralManifestJson from '../ringcentral-manifest.json';

/**
 * ringcentral-manifest.json is RingCentral's published OpenAPI spec (https://netstorage.ringcentral.com/dpw/api-reference/specs/rc-platform.yml (RingCentral OpenAPI 1.0.58-20240529-47eda8bd))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name. One entry is not
 * in the spec: `media.download` fetches a media-host link another operation
 * returned (its `path`, `/`, is replaced by the link's path at run time).
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `RingCentralManifestSchema` checks the file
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
		/** `json`: a JSON body. `file`: bytes returned as a Files output. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'empty']),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/** The spec's `x-throttling-group`; absent for unthrottled routes and `media.download`. */
		rateGroup: z.enum(['Light', 'Medium', 'Heavy', 'Auth']).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const RingCentralManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type RingCentralOperationDefinition = z.infer<typeof OperationSchema>;
export type RingCentralOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type RingCentralManifest = z.infer<typeof RingCentralManifestSchema>;

export const ringcentralManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with RingCentralManifestSchema.
	ringcentralManifestJson as unknown as RingCentralManifest;

export const ringcentralOperations: readonly RingCentralOperationDefinition[] =
	ringcentralManifest.operations;

export const ringcentralDefinitions: Record<string, RingCentralOpenApiSchema> =
	ringcentralManifest.definitions;
