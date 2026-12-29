// Fixtures based on live ipinfo.io responses and IPinfo's official OpenAPI spec.

import type { IpinfoContext, IpinfoKeyBuilderContext } from './index';

function testKeys(stored: string | null) {
	return {
		get_dek: () => Promise.resolve('dek'),
		issue_new_dek: () => Promise.resolve('dek'),
		get_api_key: () => Promise.resolve(stored),
		set_api_key: () => Promise.resolve(),
		get_webhook_signature: () => Promise.resolve(null),
		set_webhook_signature: () => Promise.resolve(),
	};
}

/** An endpoint context whose resolved key is `key`. */
export function ipinfoTestContext(key: string): IpinfoContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('acct'),
		key,
		options: {},
		keys: testKeys(key),
		db: {},
	};
}

/** A key-builder context whose account has `stored` as its api_key. */
export function ipinfoKeyBuilderContext(
	stored: string | null,
): IpinfoKeyBuilderContext {
	return {
		authType: 'api_key',
		options: {},
		tenantId: 'tenant',
		keys: testKeys(stored),
	};
}

export const standardIpv4Response = {
	ip: '8.8.8.8',
	hostname: 'dns.google',
	city: 'Mountain View',
	region: 'California',
	country: 'US',
	loc: '37.4056,-122.0775',
	org: 'AS15169 Google LLC',
	postal: '94043',
	timezone: 'America/Los_Angeles',
	anycast: true,
};

export const standardIpv6Response = {
	ip: '2001:4860:4860::8888',
	city: 'Mountain View',
	region: 'California',
	country: 'US',
	loc: '38.0088,-122.1175',
	org: 'AS15169 Google LLC',
	postal: '94043',
	timezone: 'America/Los_Angeles',
	anycast: true,
};

export const bogonResponse = {
	ip: '127.0.0.1',
	bogon: true,
};

export const liteResponse = {
	ip: '8.8.8.8',
	asn: 'AS15169',
	as_name: 'Google LLC',
	as_domain: 'google.com',
	country_code: 'US',
	country: 'United States',
	continent_code: 'NA',
	continent: 'North America',
};

export const corePlusMaxResponse = {
	ip: '1.1.1.1',
	hostname: 'one.one.one.one',
	geo: {
		city: 'Brisbane',
		region: 'Queensland',
		region_code: 'QLD',
		country: 'Australia',
		country_code: 'AU',
		continent: 'Oceania',
		continent_code: 'OC',
		latitude: -27.48159,
		longitude: 153.0175,
		timezone: 'Australia/Brisbane',
		postal_code: '4101',
		geoname_id: '2174003',
		radius: 10,
		last_changed: '2024-10-20',
	},
	as: {
		asn: 'AS13335',
		name: 'Cloudflare, Inc.',
		domain: 'cloudflare.com',
		type: 'hosting',
		last_changed: '2025-03-09',
	},
	mobile: {},
	anonymous: {
		is_proxy: false,
		is_relay: false,
		is_tor: false,
		is_vpn: false,
	},
	is_anonymous: false,
	is_anycast: true,
	is_hosting: true,
	is_mobile: false,
	is_satellite: false,
};

export const batchResponse = {
	'8.8.8.8': corePlusMaxResponse,
	'lite/8.8.4.4/country': 'United States',
};

export const resproxyResponse = {
	ip: '175.107.211.204',
	last_seen: '2025-06-24',
	percent_days_seen: 14,
	service: 'ipfoxy',
};

export const asnResponse = {
	asn: 'AS15169',
	name: 'Google LLC',
	country: 'US',
	allocated: '2000-03-30',
	registry: 'arin',
	domain: 'google.com',
	num_ips: 13844480,
	type: 'hosting',
	prefixes: [
		{
			netblock: '8.8.8.0/24',
			id: 'LVLT-GOGL-8-8-8',
			name: 'Google LLC',
			country: 'US',
			size: '256',
			status: 'ALLOCATION',
			domain: 'google.com',
			rpki_status: 'valid',
		},
	],
	prefixes6: [
		{
			netblock: '2001:4860::/32',
			id: 'GOOGLE-IPV6',
			name: 'Google LLC',
			country: 'US',
			size: '79228162514264337593543950336',
			status: 'ALLOCATION',
			domain: 'google.com',
			rpki_status: 'valid',
		},
	],
	peers: ['3356', '1299'],
	upstreams: [],
	downstreams: ['36040'],
};

export const hostedDomainsPage0Response = {
	ip: '198.35.26.96',
	page: 0,
	total: 5,
	domains: ['wikipedia.org', 'wikimedia.org', 'wiktionary.org'],
};

export const hostedDomainsLastPageResponse = {
	ip: '198.35.26.96',
	page: 1,
	total: 5,
	domains: ['wikisource.org', 'wikibooks.org'],
};

export const rangesResponse = {
	domain: 'nytimes.com',
	redirects_to: null,
	num_ranges: 2,
	ranges: ['80.4.179.80/28', '2a00:2381:2ebf::/56'],
};

export const meQuotaResponse = {
	token: 'ipinfo-secret-test-token',
	requests: {
		day: 12,
		month: 450,
		limit: 50000,
		remaining: 49550,
	},
	features: {
		core: {
			daily: 50000,
			monthly: 50000,
		},
	},
};

export const errorUnknownTokenStandard = {
	status: 403,
	error: {
		title: 'Unknown token',
		message:
			"Please ensure you've entered your token correctly. Refer to https://ipinfo.io/developers for details, or contact us at support@ipinfo.io for help",
	},
};

export const errorUnknownTokenCustom = {
	error: "Please ensure you've entered your token correctly.",
	title: 'Unknown Token',
};

export const errorPlanForbidden = {
	error: 'Token does not have access to this API.',
};

export const errorPlanUnauthorized = {
	error: 'Token does not have access to this API',
	token: 'ipinfo-secret-test-token',
};

export const errorWrongIp = {
	status: 404,
	error: {
		title: 'Wrong ip',
		message: 'Please provide a valid IP address',
	},
};

export const errorQuotaExceeded = {
	title: 'Rate limit exceeded',
	message:
		'Upgrade to increase your usage limits at https://ipinfo.io/pricing, or contact us via https://ipinfo.io/support',
};
