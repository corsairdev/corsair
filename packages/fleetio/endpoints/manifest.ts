import { z } from 'zod';
import fleetioManifestJson from '../fleetio-manifest.json';

/**
 * fleetio-manifest.json is Fleetio's published OpenAPI spec (https://developer.fleetio.com/schemas/2025-05-05.yaml)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `FleetioManifestSchema` checks the file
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
		request: z.enum(['json', 'none']),
		response: z.literal('json'),
		emptyOk: z.literal(true).optional(),
		singleAttempt: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const FleetioManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type FleetioOperationDefinition = z.infer<typeof OperationSchema>;
export type FleetioOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type FleetioManifest = z.infer<typeof FleetioManifestSchema>;

export const fleetioManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with FleetioManifestSchema.
	fleetioManifestJson as unknown as FleetioManifest;

export const fleetioOperations: readonly FleetioOperationDefinition[] =
	fleetioManifest.operations;

export const fleetioDefinitions: Record<string, FleetioOpenApiSchema> =
	fleetioManifest.definitions;
