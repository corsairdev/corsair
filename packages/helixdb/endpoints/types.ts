import { z } from 'zod';

const flags = {
	warm: z.boolean().optional().describe('Send X-Helix-Warm'),
	require_writer: z
		.boolean()
		.optional()
		.describe('Send X-Helix-Require-Writer'),
	await_durable: z.boolean().optional().describe('Send X-Helix-Await-Durable'),
};

export const QueryInput = z.object({
	request_type: z.enum(['read', 'write']),
	query: z.record(z.string(), z.unknown()),
	query_name: z.string().min(1).optional(),
	parameters: z.record(z.string(), z.unknown()).optional(),
	parameter_types: z.record(z.string(), z.unknown()).optional(),
	search_consistency: z.enum(['strong', 'eventual']).optional(),
	...flags,
});

export const ObjectOutput = z.record(z.string(), z.unknown());

export const CypherInput = z.object({
	query: z.string().min(1),
	parameters: z.record(z.string(), z.unknown()).optional(),
	query_name: z.string().min(1).optional(),
	...flags,
});

export const SqlInput = z.object({
	query: z.string().min(1),
	parameters: z
		.union([z.record(z.string(), z.unknown()), z.array(z.unknown())])
		.optional(),
	query_name: z.string().min(1).optional(),
	mappings: z.record(z.string(), z.unknown()).optional(),
	...flags,
});

export const CypherOutput = z.object({
	columns: z.array(z.string()),
	rows: z.array(z.array(z.unknown())),
});

export const DiagnosticsInput = z.object({
	audit: z.literal('labels').optional(),
});

export const EmptyInput = z.object({});

export const HealthOutput = z.object({
	ok: z.literal(true),
});

export const EndpointInputSchemas = {
	'query.run': QueryInput,
	'cypher.run': CypherInput,
	'cypher.explain': CypherInput,
	'sql.run': SqlInput,
	'sql.explain': SqlInput,
	'diagnostics.get': DiagnosticsInput,
	'health.live': EmptyInput,
	'health.ready': EmptyInput,
	'health.gateway': EmptyInput,
};

export const EndpointOutputSchemas = {
	'query.run': ObjectOutput,
	'cypher.run': CypherOutput,
	'cypher.explain': ObjectOutput,
	'sql.run': CypherOutput,
	'sql.explain': ObjectOutput,
	'diagnostics.get': ObjectOutput,
	'health.live': HealthOutput,
	'health.ready': HealthOutput,
	'health.gateway': HealthOutput,
};
