import { z } from 'zod';
import googlecloudManifestJson from '../googlecloud-manifest.json';

/**
 * googlecloud-manifest.json is Google's discovery documents for the Google
 * Cloud APIs the plugin wraps (Pub/Sub, IAM and IAM Credentials, Resource
 * Manager, Service Usage, Cloud Run, Cloud Functions, Cloud Build, Artifact
 * Registry, Cloud Storage, Cloud Logging, Cloud Monitoring, Secret Manager,
 * Cloud Scheduler, Cloud Tasks, Cloud SQL Admin, part of Compute Engine,
 * Cloud Billing and Billing budgets) cut down to what this plugin uses. One
 * entry per method with a flat input schema (path, query and body fields in
 * one object, each non-body property marked with `x-corsair-in`), the request
 * and response kind and the response schema, plus the definitions they
 * reference. Each operation's `id` is its Corsair name (`pubsub.topics.create`).
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `GoogleCloudManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because JSON Schema documents carry arbitrary keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const ApiSchema = z
	.object({
		/** The operation group the API's methods live under (`pubsub`). */
		group: z.string(),
		/** rootUrl + servicePath: where the method paths start. */
		baseUrl: z.string(),
		/** rootUrl alone: where upload paths start. */
		rootUrl: z.string(),
		version: z.string(),
		revision: z.string(),
	})
	.strict();

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		/** The discovery document the method comes from (`pubsub_v1`). */
		api: z.string(),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
		/** The method path; `{+name}` keeps the slashes of a full resource name. */
		path: z.string(),
		summary: z.string(),
		/** `json`: a JSON body. `none`: no body. */
		request: z.enum(['json', 'none']),
		/** `file`: the bytes as a Files output. `empty`: no body (or `{}`). */
		response: z.enum(['json', 'empty', 'file']),
		/** Media upload path: with `file` given, the bytes go there. */
		uploadPath: z.string().optional(),
		/** A list paged with pageToken / nextPageToken. */
		paged: z.literal(true).optional(),
		/** Query values always sent (`alt=media` for a download). */
		forcedQuery: z.record(z.string(), z.string()).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const GoogleCloudManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		apis: z.record(z.string(), ApiSchema),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type GoogleCloudOperationDefinition = z.infer<typeof OperationSchema>;
export type GoogleCloudApiDefinition = z.infer<typeof ApiSchema>;
export type GoogleCloudOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type GoogleCloudManifest = z.infer<typeof GoogleCloudManifestSchema>;

// Typed by GoogleCloudManifestSchema; schema.test.ts parses the file with it.
export const googlecloudManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with GoogleCloudManifestSchema.
	googlecloudManifestJson as unknown as GoogleCloudManifest;

export const googlecloudOperations: readonly GoogleCloudOperationDefinition[] =
	googlecloudManifest.operations;

export const googlecloudApis: Record<string, GoogleCloudApiDefinition> =
	googlecloudManifest.apis;

export const googlecloudDefinitions: Record<string, GoogleCloudOpenApiSchema> =
	googlecloudManifest.definitions;
