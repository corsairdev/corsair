import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { LeadfeederContext } from '..';
import {
	accountId,
	day,
	ipAddress,
	leadfeederRequest,
	projectAccounts,
	projectCompany,
	projectFeeds,
	projectTracker,
	projectVisits,
} from '../client';
import {
	AccountInput,
	AccountsOutput,
	CompanyOutput,
	EmptyInput,
	EnrichInput,
	FeedsOutput,
	TrackerOutput,
	VisitsInput,
	VisitsOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	LeadfeederContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: LeadfeederContext,
	args: Omit<Parameters<typeof leadfeederRequest<T>>[0], 'key' | 'base'>,
): Promise<T> {
	return leadfeederRequest<T>({
		...args,
		key: ctx.key,
		base: 'https://api.leadfeeder.com',
	});
}

const listAccounts: Endpoint<typeof EmptyInput, typeof AccountsOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/v1/accounts',
	});
	return AccountsOutput.parse(projectAccounts(body));
};

const getAccount: Endpoint<typeof AccountInput, typeof AccountsOutput> = async (
	ctx,
	raw,
) => {
	const parsed = AccountInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/v1/accounts',
		query: { account_id: accountId(parsed.account_id) },
	});
	return AccountsOutput.parse(projectAccounts(body));
};

const searchVisits: Endpoint<typeof VisitsInput, typeof VisitsOutput> = async (
	ctx,
	raw,
) => {
	const parsed = VisitsInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: '/v1/web-visits',
		query: {
			account_id: accountId(parsed.account_id),
			...(parsed.page === undefined
				? {}
				: { 'page[num]': String(parsed.page) }),
			...(parsed.page_size === undefined
				? {}
				: { 'page[size]': String(parsed.page_size) }),
		},
		body: {
			start_date: day(parsed.start_date, 'start_date'),
			end_date: day(parsed.end_date, 'end_date'),
		},
	});
	return VisitsOutput.parse(projectVisits(body));
};

const enrichCompany: Endpoint<
	typeof EnrichInput,
	typeof CompanyOutput
> = async (ctx, raw) => {
	const parsed = EnrichInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/v1/ip/enrich',
		query: {
			account_id: accountId(parsed.account_id),
			ip: ipAddress(parsed.ip),
		},
	});
	return CompanyOutput.parse(projectCompany(body));
};

const listFeeds: Endpoint<typeof AccountInput, typeof FeedsOutput> = async (
	ctx,
	raw,
) => {
	const parsed = AccountInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/v1/web-visits/custom-feeds',
		query: { account_id: accountId(parsed.account_id) },
	});
	return FeedsOutput.parse(projectFeeds(body));
};

const getTracker: Endpoint<typeof AccountInput, typeof TrackerOutput> = async (
	ctx,
	raw,
) => {
	const parsed = AccountInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/v1/web-visits/tracker',
		query: { account_id: accountId(parsed.account_id) },
	});
	return TrackerOutput.parse(projectTracker(body));
};

export const leadfeederEndpointsNested = {
	accounts: { list: listAccounts, get: getAccount },
	visits: { search: searchVisits },
	companies: { enrich: enrichCompany },
	feeds: { list: listFeeds },
	tracker: { get: getTracker },
} as const;
