import { z } from 'zod';
import saucelabsManifestJson from '../saucelabs-manifest.json';

/**
 * saucelabs-manifest.json is built from Sauce Labs' published API reference
 * (https://github.com/saucelabs/sauce-docs/tree/8c1ce0672/docs/dev/api: the
 * REST pages plus the Real Devices, Real Device Access and AI Authoring
 * OpenAPI files they embed), cut down to what this plugin uses:
 * one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `SauceLabsManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		path: z.string().regex(/^\/[A-Za-z0-9_/{}.@$-]*$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `multipart`: a form (file fields as bytes). `none`: no body. */
		request: z.enum(['json', 'multipart', 'none']),
		/** `json`: a JSON body. `file`: bytes returned as a Files output. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'file', 'empty']),
		/** The input field that holds the whole body (a JSON array, a file). */
		bodyField: z.string().optional(),
		/** The content types a `file` route documents. */
		fileTypes: z.array(z.string()).optional(),
		/** Body fields the vendor sets itself (readOnly): dropped before sending. */
		serverSetFields: z.array(z.string()).optional(),
		/** A route the vendor is slow to answer: its own request timeout. */
		timeoutMs: z.number().int().positive().optional(),
		/** A larger upload limit than the plugin's default, where the vendor documents one. */
		maxUploadBytes: z.number().int().positive().optional(),
		/** A raw upload the vendor reads as base64 text, not bytes (Azure DevOps wiki attachments). */
		base64Body: z.literal(true).optional(),
		/** Query values every call sends (an API version the route is documented at). */
		fixedQuery: z.record(z.string(), z.string()).optional(),
		/** The API host the route lives on, where the vendor splits routes across hosts. */
		host: z.string().optional(),
		/** A route the vendor marks deprecated but still serves. */
		deprecated: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const SauceLabsManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type SauceLabsOperationDefinition = z.infer<typeof OperationSchema>;
export type SauceLabsOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type SauceLabsManifest = z.infer<typeof SauceLabsManifestSchema>;

export const saucelabsManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with SauceLabsManifestSchema.
	saucelabsManifestJson as unknown as SauceLabsManifest;

export const saucelabsOperations: readonly SauceLabsOperationDefinition[] =
	saucelabsManifest.operations;

export const saucelabsDefinitions: Record<string, SauceLabsOpenApiSchema> =
	saucelabsManifest.definitions;
