import type { DarkEyeEndpoints } from '..';
import { BREACHHOUSE_API_BASE } from '../client';
import { call } from './call';
import {
	DarkEyeEndpointInputSchemas as Inputs,
	DarkEyeEndpointOutputSchemas as Outputs,
} from './types';

/**
 * One free-text search across Breach House's four sources. The answer is
 * keyed by source — `ransomware`, `breaches`, `leads`, `stealers` — each
 * with its own `total` and this page's `results`, so a caller can tell a
 * leak-site victim from an infostealer log without guessing at record shapes.
 */
export const search: DarkEyeEndpoints['breachhouseSearch'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'breachhouse.search',
			input: Inputs.breachhouseSearch,
			output: Outputs.breachhouseSearch,
		},
		input,
		({ query, limit }) => ({
			base: BREACHHOUSE_API_BASE,
			method: 'GET',
			path: '/search',
			query: { q: query, limit },
		}),
		{
			// Totals only: the query text is the analyst's investigation, and
			// the records themselves can name victims, so neither is logged.
			log: (_parsed, result) => ({
				ransomware: result.ransomware?.total ?? 0,
				breaches: result.breaches?.total ?? 0,
				leads: result.leads?.total ?? 0,
				stealers: result.stealers?.total ?? 0,
			}),
		},
	);
