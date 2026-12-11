import { z } from 'zod';
import emarsysManifestJson from '../emarsys-manifest.json';

/**
 * emarsys-manifest.json is Emarsys's published OpenAPI spec (https://stoplight.io/api/v1/projects/emarsys-sap/core-api-reference/nodes/reference/contacts.yaml)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `EmarsysManifestSchema` checks the file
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
		/** `json`: a JSON body. `text`: `{ text }`. `empty`: a 2xx with no body. */
		response: z.enum(['json', 'text', 'empty']),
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

export const EmarsysManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type EmarsysOperationDefinition = z.infer<typeof OperationSchema>;
export type EmarsysOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type EmarsysManifest = z.infer<typeof EmarsysManifestSchema>;

export const emarsysManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with EmarsysManifestSchema.
	emarsysManifestJson as unknown as EmarsysManifest;

export const emarsysOperations: readonly EmarsysOperationDefinition[] =
	emarsysManifest.operations;

export const emarsysDefinitions: Record<string, EmarsysOpenApiSchema> =
	emarsysManifest.definitions;

const readPosts = new Set([
	'contacts.getData',
	'reporting.requestEmailReportingV2CampaignsResponseSummaryFilter',
	'emailCampaigns.getUrlLaunchedEmailCampaignContent',
	'emailCampaigns.listEmailCampaignLaunches',
	'emailCampaigns.previewEmailCampaignContents',
	'emailCampaigns.queryDeliveryStatus',
	'emailCampaigns.queryEmailResponseMetricsAndDeliverability',
]);

export function isReadOperation(
	operation: EmarsysOperationDefinition,
): boolean {
	return (
		readPosts.has(operation.id) ||
		(operation.method === 'GET' && !operation.path.endsWith('/delete'))
	);
}
