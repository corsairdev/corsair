import { z } from 'zod';
import controldManifestJson from '../controld-manifest.json';

/**
 * controld-manifest.json is ControlD's published OpenAPI spec (https://docs.controld.com/reference/get_profiles.md)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `ControlDManifestSchema` checks the file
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
		/** `json`: a JSON body. `form`: URL-encoded fields. `none`: no body. */
		request: z.enum(['json', 'form', 'none']),
		/** `json`: a JSON body. */
		response: z.enum(['json']),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const ControlDManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type ControlDOperationDefinition = z.infer<typeof OperationSchema>;
export type ControlDOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type ControlDManifest = z.infer<typeof ControlDManifestSchema>;

export const controldManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with ControlDManifestSchema.
	controldManifestJson as unknown as ControlDManifest;

export const controldOperations: readonly ControlDOperationDefinition[] =
	controldManifest.operations;

export const controldDefinitions: Record<string, ControlDOpenApiSchema> =
	controldManifest.definitions;
