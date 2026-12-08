import { z } from 'zod';
import teamleaderManifestJson from '../teamleader-manifest.json';

/**
 * teamleader-manifest.json is written from Teamleader's API documentation
 * (https://developer.focus.teamleader.eu/docs/api/teamleader-api, API version 1.253.0),
 * where each endpoint page carries its OpenAPI operation. Teamleader also publishes the
 * whole spec as the npm package @teamleader/focus-api-specification; its 292 routes are
 * the 291 here plus the deprecated users.getWeekSchedule. The manifest is cut down to
 * what this plugin uses: one entry per operation with its JSON body schema as the
 * input, the request and response kind and the response schema, plus the component
 * schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `TeamleaderManifestSchema` checks the file
 * in schema.test.ts instead.
 */

// `unknown` is necessary because OpenAPI schemas contain provider-defined JSON Schema keywords.
const OpenApiSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)+$/),
		/** Every Teamleader method is a POST to `/<resource>.<action>` with a JSON body. */
		method: z.literal('POST'),
		path: z.string().regex(/^\/[A-Za-z0-9_/.-]+$/),
		tag: z.string(),
		summary: z.string(),
		/** `json`: the method takes fields. `none`: it takes none, and `{}` is sent. */
		request: z.enum(['json', 'none']),
		/** `empty`: a 2xx with no body (204 No Content for updates and actions). */
		response: z.enum(['json', 'empty']),
		/** A JSON route that may also answer with no body. */
		emptyOk: z.literal(true).optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const TeamleaderManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type TeamleaderOperationDefinition = z.infer<typeof OperationSchema>;
export type TeamleaderOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type TeamleaderManifest = z.infer<typeof TeamleaderManifestSchema>;

export const teamleaderManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with TeamleaderManifestSchema.
	teamleaderManifestJson as unknown as TeamleaderManifest;

export const teamleaderOperations: readonly TeamleaderOperationDefinition[] =
	teamleaderManifest.operations;

export const teamleaderDefinitions: Record<string, TeamleaderOpenApiSchema> =
	teamleaderManifest.definitions;
