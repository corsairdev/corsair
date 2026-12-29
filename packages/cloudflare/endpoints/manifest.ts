import { z } from 'zod';
import {
	cloudflareDefinitionData,
	cloudflareManifestFetched,
	cloudflareManifestSource,
	cloudflareOperationData,
	cloudflareOperationIndex,
} from './manifest-data';

/**
 * Cloudflare's published OpenAPI spec (cloudflare/api-schemas, openapi.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference.
 *
 * manifest-data.ts holds each operation and each component schema behind a
 * function that returns it. V8 compiles a function on its first call, so an
 * entry becomes objects only when an operation is used: the API has more than
 * 3,000 operations, and building them all at import would cost about 30 MB of
 * heap for an instance that may call two. `CloudflareManifestSchema` checks
 * every entry in schema.test.ts.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.@$:-]*$/),
		tag: z.string(),
		summary: z.string(),
		/**
		 * `json`: a JSON body. `multipart`: a form (file fields as bytes).
		 * `form`: URL-encoded fields. `binary`: the file itself is the body.
		 * `text`: a raw text body (SQL, NDJSON, a script). `none`: no body.
		 */
		request: z.enum(['json', 'multipart', 'form', 'binary', 'text', 'none']),
		/** `file`: bytes returned as a Files output. `text`: `{ text }`. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'text', 'empty']),
		/**
		 * How the answer is unwrapped from Cloudflare's `{ success, errors,
		 * messages, result, result_info }` envelope: `result` returns the
		 * result, `paged` returns `{ result, result_info }`, `success` returns
		 * `{ success: true }` (and `result` when Cloudflare sends one). Routes
		 * without the envelope (Workers AI, SQL APIs) leave it out.
		 */
		envelope: z.enum(['result', 'paged', 'success']).optional(),
		/** A route Cloudflare serves for accounts and zones alike: the input takes `account_id` or `zone_id`. */
		scope: z.literal('account_or_zone').optional(),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		/** The input field that holds the whole body (a JSON array, a file, text). */
		bodyField: z.string().optional(),
		/** The content type a `binary` or `text` body, or a JSON body of another JSON type, is sent as. */
		bodyMediaType: z.string().optional(),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/** The content types a `text` route documents. */
		textTypes: z.array(z.string()).optional(),
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/** The input field holding a token the route takes instead of the API token. */
		authField: z.string().optional(),
		/** A route whose 429 can mean a spent daily quota (Workers AI): sent once, never retried. */
		singleAttempt: z.literal(true).optional(),
		/** A bodiless answer whose result is in response headers: header name -> output field. */
		responseHeaders: z.record(z.string(), z.string()).optional(),
		/** The API host the route lives on (`{stream_id}.k2.cloudflarestorage.com`). */
		host: z.string().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const CloudflareManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CloudflareOperationDefinition = z.infer<typeof OperationSchema>;
export type CloudflareOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
export type CloudflareManifest = z.infer<typeof CloudflareManifestSchema>;

/** One operation's route without its schemas: cheap to list for all of them. */
export type CloudflareOperationSummary = {
	id: string;
	method: string;
	path: string;
};

export const cloudflareOperationSummaries: readonly CloudflareOperationSummary[] =
	cloudflareOperationIndex.map(([id, method, path]) => ({ id, method, path }));

export const cloudflareOperationIds: readonly string[] =
	cloudflareOperationIndex.map(([id]) => id);

const operationCache = new Map<string, CloudflareOperationDefinition>();
const definitionCache = new Map<string, CloudflareOpenApiSchema | undefined>();

/** The operation's manifest entry, parsed on first use. Undefined for an unknown id. */
export function cloudflareManifestOperation(
	id: string,
): CloudflareOperationDefinition | undefined {
	let operation = operationCache.get(id);
	if (operation) return operation;
	const build = Object.hasOwn(cloudflareOperationData, id)
		? cloudflareOperationData[id]
		: undefined;
	if (build === undefined) return undefined;
	// The entry is generated from the manifest and checked by schema.test.ts.
	operation = build() as CloudflareOperationDefinition;
	operationCache.set(id, operation);
	return operation;
}

/** A referenced component schema, parsed on first use. */
export function cloudflareDefinition(
	name: string,
): CloudflareOpenApiSchema | undefined {
	if (definitionCache.has(name)) return definitionCache.get(name);
	const build = Object.hasOwn(cloudflareDefinitionData, name)
		? cloudflareDefinitionData[name]
		: undefined;
	const schema =
		build === undefined ? undefined : (build() as CloudflareOpenApiSchema);
	definitionCache.set(name, schema);
	return schema;
}

/** Every component schema name. */
export function cloudflareDefinitionNames(): string[] {
	return Object.keys(cloudflareDefinitionData);
}

/** The whole manifest, every entry parsed: for tests and tooling, not for calls. */
export function cloudflareFullManifest(): CloudflareManifest {
	const definitions: Record<string, CloudflareOpenApiSchema> = {};
	for (const name of cloudflareDefinitionNames()) {
		const schema = cloudflareDefinition(name);
		if (schema) definitions[name] = schema;
	}
	return {
		source: cloudflareManifestSource,
		fetched: cloudflareManifestFetched,
		operations: cloudflareOperationIds.map(
			(id) => cloudflareManifestOperation(id) as CloudflareOperationDefinition,
		),
		definitions,
	};
}
