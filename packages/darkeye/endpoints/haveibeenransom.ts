import type { DarkEyeEndpoints } from '..';
import { HAVEIBEENRANSOM_API_BASE, segment } from '../client';
import { call } from './call';
import {
	DarkEyeEndpointInputSchemas as Inputs,
	DarkEyeEndpointOutputSchemas as Outputs,
} from './types';

/**
 * Which breaches and ransomware leaks cite a domain, one page at a time.
 * The page rides in the path (`/api/metadata/domain/<domain>/<page>`) and
 * the dataset in the query; the provider answers 20 sources per page and
 * says in `pagination` whether another page exists.
 */
export const domainLookup: DarkEyeEndpoints['haveibeenransomDomainLookup'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'haveibeenransom.domainLookup',
			input: Inputs.haveibeenransomDomainLookup,
			output: Outputs.haveibeenransomDomainLookup,
		},
		input,
		({ domain, page, dataset }) => ({
			base: HAVEIBEENRANSOM_API_BASE,
			method: 'GET',
			path: `/api/metadata/domain/${segment(domain)}/${page ?? 1}`,
			query: { dataset },
		}),
		{
			log: (parsed, result) => ({
				domain: parsed.domain,
				page: result.pagination?.current_page ?? parsed.page ?? 1,
				dataset: parsed.dataset ?? result.dataset ?? 'all',
				sources: result.pagination?.total_sources ?? 0,
				results: result.results?.length ?? 0,
			}),
		},
	);
