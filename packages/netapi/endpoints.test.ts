import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import type { NetapiContext } from './context';
import {
	checkCompromised,
	getDomainRank,
	lookupDomain,
	lookupIp,
} from './endpoints/lookups';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});
jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);
const mockLog = jest.mocked(logEventFromContext);

function context(key?: string): NetapiContext {
	// unknown: a partial context with only the field these endpoints read.
	return { key } as unknown as NetapiContext;
}

// Answers as the NetAPI JSON API returns them (https://netapi.com/help/api/).
const listedDomain = {
	value: 'secure.djervvekstnaden.com',
	type: 'domain',
	listed_now: true,
	listed_ever: true,
	matched_value: 'djervvekstnaden.com',
	first_seen: '2026-11-21',
	last_seen: '2026-12-17 16:11:39 UTC',
	block_reason: 'NetAPI: related to a listed phishing domain',
	threat_type: 'related-phishing',
	registrar: {
		id: 1519,
		name: 'NETIM SAS',
		brand_name: 'Netim',
		page: 'https://netapi.com/whois-netim-sas/',
	},
	note: 'In the current compromised domain list.',
	lists: {
		page: 'https://netapi.com/compromised-urls/',
		current: 'https://netapi.com/api2/?method=compromised&dataset_type=url',
		all_time:
			'https://netapi.com/api2/?method=compromised&dataset_type=url-all',
	},
	source: 'NetAPI compromised feed, updated daily (CC BY 4.0)',
};

const cleanIp = {
	value: '1.2.3.4',
	type: 'ip',
	listed_now: false,
	listed_ever: false,
	matched_value: null,
	first_seen: null,
	last_seen: null,
	block_reason: null,
	threat_type: null,
	registrar: null,
	note: 'Not in the compromised IP feed (live list or the last 30 days).',
};

const rank = {
	domain: 'github.com',
	in_top_1m: true,
	rank: 11,
	snapshot_date: '2026-12-17',
	tld: 'com',
	rank_in_tld: 10,
	tld_sites_in_top_1m: 421805,
	note: 'Rank 1 = most popular.',
	links: {
		top_1m: 'https://netapi.com/top-1-mln-websites/',
		csv: 'https://netapi.com/netapi_top1mln.csv',
	},
};

const domainFound = {
	domain: 'github.com',
	tld: 'com',
	found: true,
	dns: ['dns1.p08.nsone.net', 'dns2.p08.nsone.net'],
	dns_provider: {
		name: 'IBM NS1',
		page: 'https://netapi.com/dns-ibm-ns-1/',
		domains: 3556040,
	},
	hostname: 'lb-140-82-121-3-fra.github.com',
	ip: '140.82.121.3',
	ip_country: 'DE',
	network: { asn: 36459, name: 'GitHub, Inc.' },
	ip_domains: 7964,
	registered_on: '2007-10-09',
	expires_on: '2028-10-09',
	registrar: {
		id: 292,
		name: 'MarkMonitor Inc.',
		brand_name: 'MarkMonitor',
		page: 'https://netapi.com/whois-markmonitor-inc/',
	},
	whois_checked_on: '2026-11-17',
	last_seen: '2026-12-01',
	in_compromised_feed: false,
	top1m_rank: 11,
	adult_list: null,
	zone_page: 'https://netapi.com/com-domains/',
};

const ipAnswer = {
	ip: '107.180.56.148',
	found: true,
	total: 431,
	limit: 1,
	page: 1,
	pages: 431,
	order: 'popularity',
	network: { asn: 26496, name: 'GoDaddy.com, LLC' },
	country: 'US',
	subnet: {
		network: '107.180.56.0/24',
		domains: 6493,
		domains_capped: false,
		addresses: 36,
	},
	domains: [
		{
			domain: 'auctollo.com',
			hostname: '148.56.180.107.host.secureserver.net',
			dns: ['ns-1064.awsdns-05.org', 'ns-1860.awsdns-40.co.uk'],
			registrar: 'eNom',
			registered_on: '2009-08-30',
			expires_on: '2027-08-30',
			top1m_rank: 3979,
			in_compromised_feed: false,
			last_checked_on: '2026-11-24',
		},
	],
	note: 'Up to 1,000 domains per address, 100 per call by default.',
};

function apiError(status: number, code: string): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/api-json/' },
		{
			url: 'https://netapi.com/api-json/',
			ok: false,
			status,
			statusText: code,
			body: { error: { code, message: code } },
		},
		code,
	);
}

describe('netapi endpoints', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('checks a value without a key and sends no Authorization header', async () => {
		mockRequest.mockResolvedValue(listedDomain);
		const result = await checkCompromised(context(), {
			value: ' http://secure.djervvekstnaden.com/login ',
		});
		expect(result.listed_now).toBe(true);
		expect(result.threat_type).toBe('related-phishing');
		expect(result.registrar?.brand_name).toBe('Netim');
		const [config, options] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://netapi.com');
		expect(config?.HEADERS).not.toHaveProperty('Authorization');
		expect(options?.url).toBe('/api-json/');
		expect(options?.query).toEqual({
			method: 'compromised-check',
			value: 'http://secure.djervvekstnaden.com/login',
		});
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'netapi.compromised.check',
			{ count: 1 },
			'completed',
		);
	});

	it('keeps the documented nulls of an IP that is not listed', async () => {
		mockRequest.mockResolvedValue(cleanIp);
		const result = await checkCompromised(context('tok'), { value: '1.2.3.4' });
		expect(result.type).toBe('ip');
		expect(result.listed_ever).toBe(false);
		expect(result.threat_type).toBeNull();
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual(
			expect.objectContaining({ Authorization: 'Bearer tok' }),
		);
	});

	it('rejects an empty value before any request', async () => {
		await expect(
			checkCompromised(context(), { value: '  ' }),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('reads the Top 1M rank', async () => {
		mockRequest.mockResolvedValue(rank);
		const result = await getDomainRank(context(), { domain: 'github.com' });
		expect(result.rank).toBe(11);
		expect(result.rank_in_tld).toBe(10);
		expect(mockRequest.mock.calls[0]?.[1]?.query).toEqual({
			method: 'domain-rank',
			domain: 'github.com',
		});
	});

	it('returns a null rank for a domain outside the list', async () => {
		mockRequest.mockResolvedValue({
			...rank,
			domain: 'example.org',
			in_top_1m: false,
			rank: null,
			rank_in_tld: null,
		});
		const result = await getDomainRank(context(), { domain: 'example.org' });
		expect(result.in_top_1m).toBe(false);
		expect(result.rank).toBeNull();
	});

	it('throws on a malformed answer instead of returning a default', async () => {
		mockRequest.mockResolvedValue({ domain: 'github.com' });
		await expect(
			getDomainRank(context(), { domain: 'github.com' }),
		).rejects.toThrow('Unexpected NetAPI domain-rank response');
		expect(mockLog).not.toHaveBeenCalled();
	});

	it('looks up a domain with the token', async () => {
		mockRequest.mockResolvedValue(domainFound);
		const result = await lookupDomain(context('tok'), { domain: 'github.com' });
		expect(result.found).toBe(true);
		expect(result.network?.asn).toBe(36459);
		expect(result.registrar?.id).toBe(292);
		expect(result.top1m_rank).toBe(11);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual(
			expect.objectContaining({ Authorization: 'Bearer tok' }),
		);
		expect(mockRequest.mock.calls[0]?.[1]?.query).toEqual({
			method: 'lookup-domain',
			domain: 'github.com',
		});
	});

	it('keeps the adult website list a domain is on', async () => {
		mockRequest.mockResolvedValue({ ...domainFound, adult_list: 'strict' });
		const result = await lookupDomain(context('tok'), { domain: 'github.com' });
		expect(result.adult_list).toBe('strict');
	});

	it('returns the short answer of a domain NetAPI does not know', async () => {
		mockRequest.mockResolvedValue({
			domain: 'nothing-here-123.com',
			tld: 'com',
			found: false,
			note: 'The domain is not in the current NetAPI data for this zone.',
			zone_page: 'https://netapi.com/com-domains/',
		});
		const result = await lookupDomain(context('tok'), {
			domain: 'nothing-here-123.com',
		});
		expect(result.found).toBe(false);
		expect(result.dns).toBeUndefined();
	});

	it('raises AuthMissingError for a domain lookup without a key', async () => {
		await expect(
			lookupDomain(context(), { domain: 'github.com' }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('lists the domains on an IP with paging', async () => {
		mockRequest.mockResolvedValue(ipAnswer);
		const result = await lookupIp(context('tok'), {
			ip: '107.180.56.148',
			limit: 1,
			page: 1,
		});
		expect(result.total).toBe(431);
		expect(result.subnet?.network).toBe('107.180.56.0/24');
		expect(result.domains[0]?.domain).toBe('auctollo.com');
		expect(mockRequest.mock.calls[0]?.[1]?.query).toEqual({
			method: 'lookup-ip',
			ip: '107.180.56.148',
			limit: 1,
			page: 1,
		});
	});

	it('rejects an IPv6 address and a limit above 1000 before any request', async () => {
		await expect(
			lookupIp(context('tok'), { ip: '2001:db8::1' }),
		).rejects.toThrow();
		await expect(
			lookupIp(context('tok'), { ip: '107.180.56.148', limit: 1001 }),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('raises AuthMissingError for an IP lookup without a key', async () => {
		await expect(
			lookupIp(context(''), { ip: '107.180.56.148' }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('passes a 401 from NetAPI through unchanged', async () => {
		const error = apiError(401, 'missing_token');
		mockRequest.mockRejectedValue(error);
		await expect(
			lookupDomain(context('expired'), { domain: 'github.com' }),
		).rejects.toBe(error);
	});

	it('passes a 429 through with its status', async () => {
		mockRequest.mockRejectedValue(apiError(429, 'rate_limited'));
		await expect(
			checkCompromised(context(), { value: 'example.com' }),
		).rejects.toMatchObject({ status: 429 });
	});
});
