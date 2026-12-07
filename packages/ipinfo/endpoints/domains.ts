import { asRecord } from 'corsair/core';
import type { IpinfoEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	IPINFO_DOMAINS_DEFAULT_LIMIT,
	IPINFO_DOMAINS_RETRIEVABLE_CAP,
	IpinfoEndpointInputSchemas,
	IpinfoEndpointOutputSchemas,
} from './types';

export const listHosted: IpinfoEndpoints['domainsListHosted'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'domains.listHosted',
			input: IpinfoEndpointInputSchemas.domainsListHosted,
			output: IpinfoEndpointOutputSchemas.domainsListHosted,
		},
		input,
		(parsed) => ({
			host: 'legacy',
			method: 'GET',
			path: `/domains/${segment(parsed.ip)}`,
			query: {
				page: parsed.page,
				limit: parsed.limit,
			},
		}),
		{
			shape: (raw, parsed) => {
				const record = asRecord(raw);
				if (!record) return raw;
				const currentPage =
					typeof record.page === 'number' ? record.page : (parsed.page ?? 0);
				const effectiveLimit = parsed.limit ?? IPINFO_DOMAINS_DEFAULT_LIMIT;
				const domains = Array.isArray(record.domains)
					? record.domains
					: undefined;
				const total =
					typeof record.total === 'number' ? record.total : undefined;
				const hasMore =
					domains !== undefined &&
					total !== undefined &&
					domains.length >= effectiveLimit &&
					(currentPage + 1) * effectiveLimit <
						Math.min(total, IPINFO_DOMAINS_RETRIEVABLE_CAP);

				return {
					...record,
					next_page: hasMore ? currentPage + 1 : null,
				};
			},
			log: (parsed, result) => ({
				page: parsed.page ?? 0,
				returned: result.domains.length,
				total: result.total,
			}),
		},
	);

export const getRanges: IpinfoEndpoints['domainsGetRanges'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'domains.getRanges',
			input: IpinfoEndpointInputSchemas.domainsGetRanges,
			output: IpinfoEndpointOutputSchemas.domainsGetRanges,
		},
		input,
		(parsed) => ({
			host: 'legacy',
			method: 'GET',
			path: `/ranges/${segment(parsed.domain)}`,
		}),
		{
			log: (_parsed, result) => ({
				domain: result.domain,
				rangeCount: result.ranges.length,
			}),
		},
	);
