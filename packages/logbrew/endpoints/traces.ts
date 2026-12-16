import type { LogBrewEndpoints } from '..';
import { segment } from '../client';
import { call, cursorQuery, scopeQuery } from './call';
import {
	LogBrewEndpointInputSchemas as Inputs,
	LogBrewEndpointOutputSchemas as Outputs,
} from './types';

export const list: LogBrewEndpoints['tracesList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'traces.list',
			input: Inputs.tracesList,
			output: Outputs.tracesList,
		},
		input,
		(parsed) => ({
			path: '/api/telemetry/traces',
			query: {
				...scopeQuery(parsed),
				...cursorQuery(parsed.cursor),
				status: parsed.status,
				min_duration_ms: parsed.min_duration_ms,
			},
		}),
		(_, page) => ({
			count: page.traces.length,
			has_more: page.next_cursor !== null,
		}),
	);

export const get: LogBrewEndpoints['tracesGet'] = (ctx, input) =>
	call(
		ctx,
		{ event: 'traces.get', input: Inputs.tracesGet, output: Outputs.tracesGet },
		input,
		(parsed) => ({
			path: `/api/telemetry/traces/${segment(parsed.trace_id)}`,
			query: {
				project_id: parsed.project_id,
				release: parsed.release,
				environment: parsed.environment,
			},
		}),
		(parsed, spans) => ({ trace_id: parsed.trace_id, count: spans.length }),
	);

export const getSummary: LogBrewEndpoints['tracesGetSummary'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'traces.getSummary',
			input: Inputs.tracesGetSummary,
			output: Outputs.tracesGetSummary,
		},
		input,
		(parsed) => ({
			path: `/api/telemetry/traces/${segment(parsed.trace_id)}/summary`,
			query: {
				project_id: parsed.project_id,
				release: parsed.release,
				environment: parsed.environment,
			},
		}),
		(parsed, summary) => ({
			trace_id: parsed.trace_id,
			span_count: summary.span_count,
			error_span_count: summary.error_span_count,
		}),
	);
