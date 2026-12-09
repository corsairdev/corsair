import type { ZeroBounceEndpoints } from '..';
import { mainBase, makeZeroBounceRequest } from '../client';
import { call, domainOf } from './call';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';

// Reference: https://www.zerobounce.net/docs/ai-scoring-api/single-email-scoring
export const score: ZeroBounceEndpoints['scoringScore'] = (ctx, input) =>
	call(
		ctx,
		{ event: 'scoring.score', input: Inputs.score, output: Outputs.score },
		input,
		({ email }) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'form',
				base: mainBase(ctx.options.region),
				path: '/v2/scoring',
				params: { email },
			}),
		({ email }) => ({ domain: domainOf(email) }),
	);

// Reference: https://www.zerobounce.net/docs/activity-data-api
export const getActivity: ZeroBounceEndpoints['activityGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'activity.get',
			input: Inputs.getActivity,
			output: Outputs.getActivity,
		},
		input,
		({ email }) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'form',
				base: mainBase(ctx.options.region),
				path: '/v2/activity',
				params: { email },
			}),
		({ email }, result) => ({ domain: domainOf(email), found: result.found }),
	);

// Email Finder and Domain Search share `/v2/guessformat`: a name makes it the
// finder, a domain or company alone makes it domain search.
// Reference: https://www.zerobounce.net/docs/email-finder-api
export const findEmail: ZeroBounceEndpoints['emailFinderFind'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'emailFinder.find',
			input: Inputs.findEmail,
			output: Outputs.findEmail,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'form',
				base: mainBase(ctx.options.region),
				path: '/v2/guessformat',
				params: {
					domain: parsed.domain,
					company_name: parsed.company_name,
					first_name: parsed.first_name,
					middle_name: parsed.middle_name,
					last_name: parsed.last_name,
				},
			}),
		(parsed, result) => ({
			domain: parsed.domain ?? result.domain ?? undefined,
			found: Boolean(result.email),
			failure_reason: result.failure_reason || undefined,
		}),
	);

// Reference: https://www.zerobounce.net/docs/domain-search-api
export const searchDomain: ZeroBounceEndpoints['domainSearchSearch'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'domainSearch.search',
			input: Inputs.searchDomain,
			output: Outputs.searchDomain,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'form',
				base: mainBase(ctx.options.region),
				path: '/v2/guessformat',
				params: { domain: parsed.domain, company_name: parsed.company_name },
			}),
		(parsed, result) => ({
			domain: parsed.domain ?? result.domain ?? undefined,
			format: result.format ?? undefined,
			failure_reason: result.failure_reason || undefined,
		}),
	);
