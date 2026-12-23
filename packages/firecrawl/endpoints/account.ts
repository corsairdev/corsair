import { logEventFromContext } from 'corsair/core';
import { makeFirecrawlRequest } from '../client';
import type { FirecrawlEndpoints } from '../index';
import type { AccountCreditUsageResponse } from './types';

export const creditUsage: FirecrawlEndpoints['accountCreditUsage'] = async (
	ctx,
	input,
) => {
	// The balance belongs to the account behind the key: under managed pricing
	// that is Corsair's Firecrawl account, not the caller's.
	if (ctx.options.authType === 'managed_pricing') {
		throw new Error(
			"firecrawl: account.creditUsage reads the Firecrawl account behind the key, so it isn't available with authType 'managed_pricing'. Use your own key (authType 'api_key') to read your balance.",
		);
	}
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
