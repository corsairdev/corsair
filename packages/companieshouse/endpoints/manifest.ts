import { z } from 'zod';
import companieshouseManifestJson from '../companieshouse-manifest.json';

/**
 * companieshouse-manifest.json is CompaniesHouse's published OpenAPI spec (https://developer-specs.company-information.service.gov.uk/api.ch.gov.uk-specifications/swagger-2.0/spec/swagger.json)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query, header and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `CompaniesHouseManifestSchema` checks the file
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
		request: z.literal('none'),
		response: z.literal('json'),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument,
	})
	.strict();

export const CompaniesHouseManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type CompaniesHouseOperationDefinition = z.infer<typeof OperationSchema>;
export type CompaniesHouseOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type CompaniesHouseManifest = z.infer<typeof CompaniesHouseManifestSchema>;

export const companieshouseManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with CompaniesHouseManifestSchema.
	companieshouseManifestJson as unknown as CompaniesHouseManifest;

export const companieshouseOperations: readonly CompaniesHouseOperationDefinition[] =
	companieshouseManifest.operations;

export const companieshouseDefinitions: Record<
	string,
	CompaniesHouseOpenApiSchema
> = companieshouseManifest.definitions;
