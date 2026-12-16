import { ZodError } from 'zod';
import { IpinfoAPIError } from './client';
import { Account, Asn, Domains, Ip } from './endpoints';
import {
	asnResponse,
	batchResponse,
	bogonResponse,
	corePlusMaxResponse,
	errorUnknownTokenStandard,
	hostedDomainsLastPageResponse,
	hostedDomainsPage0Response,
	ipinfoTestContext,
	liteResponse,
	meQuotaResponse,
	rangesResponse,
	resproxyResponse,
	standardIpv4Response,
	standardIpv6Response,
} from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const API_KEY = 'ipinfo-test-token-123';
const ctx = ipinfoTestContext(API_KEY);

let fetchMock: jest.SpyInstance;

// unknown: each test answers with its own fixture shape.
function respond(body: unknown, status = 200) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	fetchMock.mockRestore();
});

describe('ip.lookup', () => {
	it('looks up an IPv4 address on ipinfo.io', async () => {
		respond(standardIpv4Response);

		const result = await Ip.lookup(ctx, { ip: '8.8.8.8' });

		expect(result.ip).toBe('8.8.8.8');
		expect(result.hostname).toBe('dns.google');
		expect(result.anycast).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://ipinfo.io/8.8.8.8`);
		expect(init.method).toBe('GET');
	});

	it('encodes an IPv6 address and parses bogon responses', async () => {
		respond(standardIpv6Response);
		const v6 = await Ip.lookup(ctx, { ip: '2001:4860:4860::8888' });
		expect(v6.ip).toBe('2001:4860:4860::8888');
		const [v6Url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(v6Url).toBe(`https://ipinfo.io/2001%3A4860%3A4860%3A%3A8888`);

		respond(bogonResponse);
		const bogon = await Ip.lookup(ctx, { ip: '127.0.0.1' });
		expect(bogon).toEqual({ ip: '127.0.0.1', bogon: true });
	});

	it('queries root path when ip is omitted for self-lookup', async () => {
		respond(standardIpv4Response);

		await Ip.lookup(ctx, {});

		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://ipinfo.io/`);
	});

	it('rejects invalid IP input without calling fetch', async () => {
		await expect(Ip.lookup(ctx, { ip: 'not-an-ip' })).rejects.toBeInstanceOf(
			ZodError,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('rejects malformed payloads lacking required ip field', async () => {
		respond({ city: 'Mountain View' });

		await expect(Ip.lookup(ctx, { ip: '8.8.8.8' })).rejects.toBeInstanceOf(
			ZodError,
		);
	});
});

describe('ip.lookupLite', () => {
	it('looks up an IP on api.ipinfo.io/lite/{ip}', async () => {
		respond(liteResponse);

		const result = await Ip.lookupLite(ctx, { ip: '8.8.8.8' });

		expect(result.asn).toBe('AS15169');
		expect(result.country_code).toBe('US');
		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://api.ipinfo.io/lite/8.8.8.8`);
	});

	it('queries /lite/me when ip is omitted', async () => {
		respond(liteResponse);

		await Ip.lookupLite(ctx, {});

		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://api.ipinfo.io/lite/me`);
	});

	it('parses bogon responses from Lite API', async () => {
		respond(bogonResponse);

		const result = await Ip.lookupLite(ctx, { ip: '127.0.0.1' });
		expect(result.bogon).toBe(true);
	});

	it('rejects invalid IP without calling fetch', async () => {
		await expect(
			Ip.lookupLite(ctx, { ip: '999.999.999.999' }),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('ip.lookupCore', () => {
	it('looks up an IP on api.ipinfo.io/lookup/{ip}', async () => {
		respond(corePlusMaxResponse);

		const result = await Ip.lookupCore(ctx, { ip: '1.1.1.1' });

		expect(result.geo?.city).toBe('Brisbane');
		expect(result.as?.asn).toBe('AS13335');
		expect(result.is_anycast).toBe(true);
		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://api.ipinfo.io/lookup/1.1.1.1`);
	});

	it('queries /lookup/me when ip is omitted and accepts numeric geoname_id', async () => {
		respond({
			...corePlusMaxResponse,
			geo: { ...corePlusMaxResponse.geo, geoname_id: 2174003 },
		});

		const result = await Ip.lookupCore(ctx, {});

		expect(result.geo?.geoname_id).toBe(2174003);
		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://api.ipinfo.io/lookup/me`);
	});

	it('rejects invalid IP without calling fetch', async () => {
		await expect(
			Ip.lookupCore(ctx, { ip: '../etc/passwd' }),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('ip.batch', () => {
	it('POSTs queries to api.ipinfo.io/batch by default', async () => {
		respond(batchResponse);

		const result = await Ip.batch(ctx, {
			queries: ['8.8.8.8', 'lite/8.8.4.4/country'],
		});

		expect(result.count).toBe(2);
		expect(result.results['lite/8.8.4.4/country']).toBe('United States');
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://api.ipinfo.io/batch`);
		expect(init.method).toBe('POST');
		expect(JSON.parse(String(init.body))).toEqual([
			'8.8.8.8',
			'lite/8.8.4.4/country',
		]);
	});

	it('routes lite tier to api.ipinfo.io/batch/lite and legacy tier to ipinfo.io/batch', async () => {
		respond({ '8.8.8.8': liteResponse });
		await Ip.batch(ctx, { queries: ['8.8.8.8'], tier: 'lite' });
		expect((fetchMock.mock.calls[0] as [string])[0]).toBe(
			`https://api.ipinfo.io/batch/lite`,
		);

		respond({ '8.8.8.8': standardIpv4Response });
		await Ip.batch(ctx, { queries: ['8.8.8.8'], tier: 'legacy' });
		expect((fetchMock.mock.calls[1] as [string])[0]).toBe(
			`https://ipinfo.io/batch`,
		);
	});

	it('throws IpinfoAPIError when batch returns HTTP 200 auth or plan error envelopes', async () => {
		respond({ error: 'API token required' });
		await expect(
			Ip.batch(ctx, { queries: ['8.8.8.8'], tier: 'legacy' }),
		).rejects.toMatchObject({ status: 403, isAuthError: true });

		respond({
			'8.8.8.8': errorUnknownTokenStandard,
			'1.1.1.1': errorUnknownTokenStandard,
		});
		// unknown: a rejection can be any value until the test checks it.
		const authErr = await Ip.batch(ctx, {
			queries: ['8.8.8.8', '1.1.1.1'],
			tier: 'legacy',
		}).catch((e: unknown) => e);
		expect(authErr).toBeInstanceOf(IpinfoAPIError);
		expect(authErr).toMatchObject({ status: 403, isAuthError: true });

		respond({
			'8.8.8.8': { error: 'Token does not have access to this API.' },
			'1.1.1.1': { error: 'Token does not have access to this API.' },
		});
		// unknown: a rejection can be any value until the test checks it.
		const planErr = await Ip.batch(ctx, {
			queries: ['8.8.8.8', '1.1.1.1'],
		}).catch((e: unknown) => e);
		expect(planErr).toBeInstanceOf(IpinfoAPIError);
		expect(planErr).toMatchObject({
			status: 403,
			isPlanError: true,
			isAuthError: false,
		});

		respond({
			'8.8.8.8': liteResponse,
			'not-an-ip': { error: 'Please provide a valid IP address' },
		});
		const partial = await Ip.batch(ctx, {
			queries: ['8.8.8.8', 'not-an-ip'],
			tier: 'lite',
		});
		expect(partial.count).toBe(2);

		respond({
			'not-an-ip': { error: 'Please provide a valid IP address' },
		});
		const invalidOnly = await Ip.batch(ctx, {
			queries: ['not-an-ip'],
			tier: 'lite',
		});
		expect(invalidOnly.count).toBe(1);
	});

	it('enforces 1..1000 batch bounds without calling fetch', async () => {
		await expect(Ip.batch(ctx, { queries: [] })).rejects.toBeInstanceOf(
			ZodError,
		);
		const tooMany = Array.from({ length: 1001 }, () => '8.8.8.8');
		await expect(Ip.batch(ctx, { queries: tooMany })).rejects.toBeInstanceOf(
			ZodError,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('rejects non-object batch responses', async () => {
		respond(['not-a-map']);

		await expect(
			Ip.batch(ctx, { queries: ['8.8.8.8'] }),
		).rejects.toBeInstanceOf(ZodError);
	});
});

describe('ip.getResidentialProxy', () => {
	it('queries /resproxy/{ip} and parses proxy activity', async () => {
		respond(resproxyResponse);

		const result = await Ip.getResidentialProxy(ctx, {
			ip: '175.107.211.204',
		});

		expect(result.service).toBe('ipfoxy');
		expect(result.percent_days_seen).toBe(14);
		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://ipinfo.io/resproxy/175.107.211.204`);
	});

	it('accepts empty object when IP is not a residential proxy', async () => {
		respond({});

		const result = await Ip.getResidentialProxy(ctx, { ip: '8.8.8.8' });
		expect(result).toEqual({});
	});

	it('rejects invalid IP without calling fetch', async () => {
		await expect(
			Ip.getResidentialProxy(ctx, { ip: 'invalid' }),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('asn.get', () => {
	it('normalizes numeric and string ASN inputs to /AS{asn}', async () => {
		respond(asnResponse);
		const byPrefix = await Asn.get(ctx, { asn: 'as15169' });
		expect(byPrefix.asn).toBe('AS15169');
		expect(byPrefix.prefixes?.[0]?.netblock).toBe('8.8.8.0/24');
		expect((fetchMock.mock.calls[0] as [string])[0]).toBe(
			`https://ipinfo.io/AS15169`,
		);

		respond(asnResponse);
		await Asn.get(ctx, { asn: 15169 });
		expect((fetchMock.mock.calls[1] as [string])[0]).toBe(
			`https://ipinfo.io/AS15169`,
		);

		respond(asnResponse);
		await Asn.get(ctx, { asn: '15169' });
		expect((fetchMock.mock.calls[2] as [string])[0]).toBe(
			`https://ipinfo.io/AS15169`,
		);
	});

	it('rejects malformed ASN inputs without calling fetch', async () => {
		await expect(Asn.get(ctx, { asn: 'AS0' })).rejects.toBeInstanceOf(ZodError);
		await expect(Asn.get(ctx, { asn: 'bad' })).rejects.toBeInstanceOf(ZodError);
		await expect(Asn.get(ctx, { asn: -5 })).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('domains.listHosted', () => {
	it('sends page and limit params and computes next_page', async () => {
		respond(hostedDomainsPage0Response);

		const page0 = await Domains.listHosted(ctx, {
			ip: '198.35.26.96',
			page: 0,
			limit: 3,
		});

		expect(page0.domains).toHaveLength(3);
		expect(page0.total).toBe(5);
		expect(page0.next_page).toBe(1);
		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://ipinfo.io/domains/198.35.26.96?page=0&limit=3`);

		respond(hostedDomainsLastPageResponse);

		const page1 = await Domains.listHosted(ctx, {
			ip: '198.35.26.96',
			page: 1,
			limit: 3,
		});
		expect(page1.next_page).toBeNull();
	});

	it('stops paging at the 1,000 domains IPinfo returns per IP', async () => {
		const domains = Array.from({ length: 500 }, (_, i) => `d${i}.example`);
		respond({ ip: '198.35.26.96', page: 0, total: 16596, domains });
		const page0 = await Domains.listHosted(ctx, {
			ip: '198.35.26.96',
			page: 0,
			limit: 500,
		});
		expect(page0.next_page).toBe(1);

		respond({ ip: '198.35.26.96', page: 1, total: 16596, domains });
		const page1 = await Domains.listHosted(ctx, {
			ip: '198.35.26.96',
			page: 1,
			limit: 500,
		});
		expect(page1.next_page).toBeNull();
	});

	it('enforces page >= 0 and limit in 1..1000 without calling fetch', async () => {
		await expect(
			Domains.listHosted(ctx, { ip: '198.35.26.96', page: -1 }),
		).rejects.toBeInstanceOf(ZodError);
		await expect(
			Domains.listHosted(ctx, { ip: '198.35.26.96', limit: 0 }),
		).rejects.toBeInstanceOf(ZodError);
		await expect(
			Domains.listHosted(ctx, { ip: '198.35.26.96', limit: 1001 }),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('domains.getRanges', () => {
	it('queries /ranges/{domain} and accepts numeric or string num_ranges', async () => {
		respond(rangesResponse);

		const result = await Domains.getRanges(ctx, { domain: 'nytimes.com' });

		expect(result.domain).toBe('nytimes.com');
		expect(result.ranges).toHaveLength(2);
		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://ipinfo.io/ranges/nytimes.com`);

		respond({
			domain: 'times.com',
			redirects_to: 'nytimes.com',
			num_ranges: '2',
			ranges: rangesResponse.ranges,
		});
		const redirected = await Domains.getRanges(ctx, { domain: 'times.com' });
		expect(redirected.redirects_to).toBe('nytimes.com');
		expect(redirected.num_ranges).toBe('2');
	});

	it('rejects invalid domain names without calling fetch', async () => {
		await expect(
			Domains.getRanges(ctx, { domain: 'https://nytimes.com' }),
		).rejects.toBeInstanceOf(ZodError);
		await expect(
			Domains.getRanges(ctx, { domain: 'localhost' }),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('account.getQuota', () => {
	it('queries /me and strips the echoed token from output', async () => {
		respond(meQuotaResponse);

		const result = await Account.getQuota(ctx, {});

		expect(result.requests.remaining).toBe(49550);
		expect('token' in result).toBe(false);
		expect(JSON.stringify(result)).not.toContain(meQuotaResponse.token);
		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`https://ipinfo.io/me`);
	});

	it('rejects malformed /me responses missing requests', async () => {
		respond({ token: 'secret' });

		await expect(Account.getQuota(ctx, {})).rejects.toBeInstanceOf(ZodError);
	});
});
