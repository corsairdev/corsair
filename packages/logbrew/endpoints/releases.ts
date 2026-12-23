import type { LogBrewEndpoints } from '..';
import { call, cursorQuery, scopeQuery } from './call';
import {
	LogBrewEndpointInputSchemas as Inputs,
	LogBrewEndpointOutputSchemas as Outputs,
} from './types';

export const list: LogBrewEndpoints['releasesList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'releases.list',
			input: Inputs.releasesList,
			output: Outputs.releasesList,
		},
		input,
		(parsed) => ({
			path: '/api/telemetry/releases',
			query: { ...scopeQuery(parsed), ...cursorQuery(parsed.cursor) },
		}),
		(_, page) => ({
			count: page.releases.length,
			has_more: page.next_cursor !== null,
		}),
	);
