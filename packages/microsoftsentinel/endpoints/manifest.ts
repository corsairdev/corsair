import { z } from 'zod';
import microsoftsentinelManifestJson from '../microsoftsentinel-manifest.json';

/**
 * microsoftsentinel-manifest.json is Sentinel's published API description
 * (https://github.com/Azure/azure-rest-api-specs/tree/33a6a4ce82b40952c925ab88524e5d48235ebb7d/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) cut down to what this plugin uses: one entry per operation with
 * a flat input schema (path, query, header and body fields in one object,
 * each property marked with `x-corsair-in`), the request and response kind and
 * the response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `MicrosoftSentinelManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.:$-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `raw`: one field sent as the body (a file or text). `none`: no body. */
		request: z.enum(['json', 'none']),
		/** `json`: a JSON body. `file`: bytes returned as a Files output. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'empty']),
		/** Query values the route always sends (`beta=true`). */
		fixedQuery: z.record(z.string(), z.string()).optional(),
		/**
		 * The route may answer 202 and finish in the background: `operation`
		 * returns the `x-ms-operation-id` to poll, `location` the resource the
		 * `Location` header names (a job instance).
		 */
		accepted: z.enum(['operation', 'location']).optional(),
		/** The 202 also says how long to wait before polling (`Retry-After`). */
		acceptedRetryAfter: z.boolean().optional(),
		/** Run by a hand-written step (endpoints/hand.ts), which calls this operation itself. */
		hand: z.boolean().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const MicrosoftSentinelManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type MicrosoftSentinelOperationDefinition = z.infer<
	typeof OperationSchema
>;
export type MicrosoftSentinelOpenApiSchema = z.infer<
	typeof OpenApiSchemaDocument
>;
type MicrosoftSentinelManifest = z.infer<
	typeof MicrosoftSentinelManifestSchema
>;

export const microsoftsentinelManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with MicrosoftSentinelManifestSchema.
	microsoftsentinelManifestJson as unknown as MicrosoftSentinelManifest;

export const microsoftsentinelOperations: readonly MicrosoftSentinelOperationDefinition[] =
	microsoftsentinelManifest.operations;

export const microsoftsentinelDefinitions: Record<
	string,
	MicrosoftSentinelOpenApiSchema
> = microsoftsentinelManifest.definitions;
