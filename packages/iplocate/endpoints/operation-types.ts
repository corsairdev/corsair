// Generated from IPLocate's OpenAPI spec (https://stage.iplocate.io/openapi.yaml,
// fetched 2026-12-08); iplocate-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type IPLocateJsonValue =
	| null
	| boolean
	| number
	| string
	| IPLocateJsonValue[]
	| { [key: string]: IPLocateJsonValue | undefined };

export const IPLOCATE_OPERATION_IDS = [
	'ip.filter',
	'ip.filterSelf',
	'ip.lookup',
	'ip.lookupBatch',
	'ip.lookupSelf',
] as const;

export type IPLocateOperationId = (typeof IPLOCATE_OPERATION_IDS)[number];

export type IPLocateBatchLookupResponseError = {
	/** Error message for invalid IP addresses */
	error: string;
};

export type IPLocateLookupResponse = {
	ip?: string | null;
	network?: string | null;
	country?: string | null;
	country_code?: string | null;
	is_eu?: boolean | null;
	city?: string | null;
	continent?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	time_zone?: string | null;
	postal_code?: string | null;
	subdivision?: string | null;
	currency_code?: string | null;
	calling_code?: string | null;
	is_anycast?: boolean | null;
	is_satellite?: boolean | null;
	asn?: {
		asn?: string | null;
		route?: string | null;
		netname?: string | null;
		name?: string | null;
		country_code?: string | null;
		domain?: string | null;
		type?: string | null;
		rir?: string | null;
	} | null;
	privacy?: {
		is_abuser?: boolean | null;
		is_anonymous?: boolean | null;
		is_bogon?: boolean | null;
		is_hosting?: boolean | null;
		is_icloud_relay?: boolean | null;
		is_proxy?: boolean | null;
		is_tor?: boolean | null;
		is_vpn?: boolean | null;
	} | null;
	company?: {
		name?: string | null;
		domain?: string | null;
		country_code?: string | null;
		type?: string | null;
	} | null;
	hosting?: {
		provider?: string | null;
		domain?: string | null;
		network?: string | null;
		region?: string | null;
		service?: string | null;
	} | null;
	abuse?: {
		address?: string | null;
		country_code?: string | null;
		email?: string | null;
		name?: string | null;
		network?: string | null;
		phone?: string | null;
	} | null;
};

export type IPLocateOperationInputs = {
	'ip.filter': {
		/** A single IPv4 or IPv6 IP address. */
		ip: string;
		/** A single filter to apply to the response. **Examples**: `ip`, `asn.asn`, `privacy.is_vpn`, `asn` */
		filter: string;
	};
	'ip.filterSelf': {
		/** A single filter to apply to the response. **Examples**: `ip`, `asn.asn`, `privacy.is_vpn`, `asn` */
		filter: string;
	};
	'ip.lookup': {
		/** A single IPv4 or IPv6 IP address. */
		ip: string;
		/** Comma-separated list of fields to include in the response. Always returns JSON format. **Examples**: `ip`, `asn.asn,privacy.is_vpn`, `asn,company.name` */
		include?: string;
	};
	'ip.lookupBatch': {
		ips: Array<string>;
	};
	'ip.lookupSelf': {
		/** Comma-separated list of fields to include in the response. Always returns JSON format. **Examples**: `ip`, `asn.asn,privacy.is_vpn`, `asn,company.name` */
		include?: string;
	};
};

export type IPLocateOperationOutputs = {
	'ip.filter': IPLocateLookupResponse | string;
	'ip.filterSelf': IPLocateLookupResponse | string;
	'ip.lookup': IPLocateLookupResponse;
	'ip.lookupBatch': Record<
		string,
		IPLocateLookupResponse | IPLocateBatchLookupResponseError
	>;
	'ip.lookupSelf': IPLocateLookupResponse;
};
