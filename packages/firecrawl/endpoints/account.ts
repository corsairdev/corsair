import { logEventFromContext } from 'corsair/core';
import { makeFirecrawlRequest } from '../client';
import type { FirecrawlEndpoints } from '../index';
import type { AccountCreditUsageResponse } from './types';

export const creditUsage: FirecrawlEndpoints['accountCreditUsage'] = async (
	ctx,
	input,
) => {
	const response = await makeFirecrawlRequest<AccountCreditUsageResponse>(
		'v2/team/credit-usage',
		ctx.key,
	);

	await logEventFromContext(
		ctx,
		'firecrawl.account.creditUsage',
		{ ...input },
		'completed',
	);
	return response;
};
