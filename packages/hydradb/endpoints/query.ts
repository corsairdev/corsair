import { asRecord } from 'corsair/core';
import type { HydraDbEndpoints } from '../index';
import { call } from './call';
import {
	HydraDbEndpointInputSchemas as Inputs,
	HydraDbEndpointOutputSchemas as Outputs,
} from './types';

/**
 * Maps the envelope halves kept by `withMeta` into the declared output:
 * `meta.request_id` (snake_case on the wire) becomes `requestId`, which
 * feedback.create takes back.
 */
// unknown: the untouched provider envelope; only the meta half is reshaped.
function toQueryOutput(raw: unknown): unknown {
	const shaped = asRecord(raw);
	if (!shaped || !('data' in shaped)) return raw;
	const meta = asRecord(shaped.meta);
	return {
		result: shaped.data,
		requestId: meta?.request_id,
		latencyMs: meta?.latency_ms,
		warnings: meta?.warnings,
	};
}

// Idempotent POST read: replayable after a 5xx.
export const search: HydraDbEndpoints['querySearch'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'query.search',
			input: Inputs.querySearch,
			output: Outputs.querySearch,
		},
		input,
		({
			query,
			database,
			collection,
			collections,
			ids,
			titles,
			metadata_filters,
			max_results,
			num_related_chunks,
			alpha,
			mode,
			query_by,
			operator,
			recency_bias,
			response_format,
			graph_context,
			query_apps,
			query_explicit_relations,
			temporal_reasoning,
			table_limit,
			include_table_sql,
			code_search,
			type,
			acl,
			additional_graph_context,
		}) => ({
			method: 'POST',
			path: '/query',
			body: {
				query,
				database,
				collection,
				collections,
				ids,
				titles,
				metadata_filters,
				max_results,
				num_related_chunks,
				alpha,
				mode,
				query_by,
				operator,
				recency_bias,
				response_format,
				graph_context,
				query_apps,
				query_explicit_relations,
				temporal_reasoning,
				table_limit,
				include_table_sql,
				code_search,
				type,
				acl,
				additional_graph_context,
			},
			replaySafe: true,
			withMeta: true,
		}),
		{
			shapeResult: toQueryOutput,
			log: ({ database }, result) => ({
				database,
				chunks:
					typeof result.result === 'object'
						? (result.result.chunks?.length ?? 0)
						: undefined,
				hasTable:
					typeof result.result === 'object' &&
					result.result.tabular_data != null,
			}),
		},
	);
