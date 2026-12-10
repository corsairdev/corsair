import type { LogBrewEndpoints } from '..';
import { call, cursorQuery, scopeQuery } from './call';
import {
	LogBrewEndpointInputSchemas as Inputs,
	LogBrewEndpointOutputSchemas as Outputs,
} from './types';

export const list: LogBrewEndpoints['logsList'] = (ctx, input) =>
	call(
		ctx,
		{ event: 'logs.list', input: Inputs.logsList, output: Outputs.logsList },
		input,
		(parsed) => ({
			path: '/api/logs',
			query: {
				...scopeQuery(parsed),
				...cursorQuery(parsed.cursor),
				severity: parsed.severity,
				status: parsed.status,
				search: parsed.search,
				trace_id: parsed.trace_id,
			},
		}),
		(_, page) => ({
			count: page.logs.length,
			has_more: page.next_cursor !== null,
		}),
	);
