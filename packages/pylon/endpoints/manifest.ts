import { z } from 'zod';
import pylonManifestJson from '../pylon-manifest.json';

/**
 * pylon-manifest.json is Pylon's published OpenAPI spec (https://docs.usepylon.com/pylon-docs/llms.txt (API reference pages, one OpenAPI block per operation))
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `PylonManifestSchema` checks the file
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
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		/** A larger upload limit than the plugin's default, where the vendor documents one. */
		maxUploadBytes: z.number().int().positive().optional(),
		/**
		 * A JSON list route that sends its next-page token only in a response
		 * header: the output is `{ <items>: [...], nextCursor }`, and the
		 * token goes back in the `input` field.
		 */
		headerCursor: z
			.object({ header: z.string(), items: z.string(), input: z.string() })
			.strict()
			.optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict()
	// A JSON route is checked against its documented answer, so it must have one.
	.refine(
		(operation) =>
			operation.response !== 'json' || operation.output !== undefined,
		{
			message: 'a JSON route needs its output schema',
			path: ['output'],
		},
	);

export const PylonManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type PylonOperationDefinition = z.infer<typeof OperationSchema>;
export type PylonOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type PylonManifest = z.infer<typeof PylonManifestSchema>;

export const pylonManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with PylonManifestSchema.
	pylonManifestJson as unknown as PylonManifest;

export const pylonOperations: readonly PylonOperationDefinition[] =
	pylonManifest.operations;

export const pylonDefinitions: Record<string, PylonOpenApiSchema> =
	pylonManifest.definitions;
