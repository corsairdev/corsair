import { z } from 'zod';
import web3careerManifestJson from '../web3career-manifest.json';

/**
 * web3career-manifest.json is Web3Career's published Swagger export (https://docs.bondex.app/api-reference/web3-career-jobs-api/api-reference.md)
 * cut down to what this plugin uses: one entry per operation with a flat
 * input schema (path, query and body fields in one object, each
 * property marked with `x-corsair-in`), the request and response kind and the
 * response schema, plus the component schemas they reference in
 * `definitions`. Each operation's `id` is its Corsair name.
 *
 * The manifest is not run through zod at import: that would copy the JSON into
 * a second object graph on every load. `Web3CareerManifestSchema` checks the file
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
		request: z.enum(['none']),
		bodyField: z.string().optional(),
		response: z.enum(['json', 'text']),
		serverSetFields: z.array(z.string()).optional(),
		emptyOk: z.boolean().optional(),
		input: OpenApiSchemaDocument,
		output: OpenApiSchemaDocument.optional(),
	})
	.strict();

export const Web3CareerManifestSchema = z
	.object({
		source: z.string().url(),
		fetched: z.string(),
		operations: z.array(OperationSchema),
		definitions: z.record(z.string(), OpenApiSchemaDocument),
	})
	.strict();

export type Web3CareerOperationDefinition = z.infer<typeof OperationSchema>;
export type Web3CareerOpenApiSchema = z.infer<typeof OpenApiSchemaDocument>;
type Web3CareerManifest = z.infer<typeof Web3CareerManifestSchema>;

export const web3careerManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with Web3CareerManifestSchema.
	web3careerManifestJson as unknown as Web3CareerManifest;

export const web3careerOperations: readonly Web3CareerOperationDefinition[] =
	web3careerManifest.operations;

export const web3careerDefinitions: Record<string, Web3CareerOpenApiSchema> =
	web3careerManifest.definitions;
