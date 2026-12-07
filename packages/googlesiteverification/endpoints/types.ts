// Generated from Google Discovery documents.

export type GoogleSiteVerificationEndpointInputs = {
	'webResource.delete': { id: string };
	'webResource.get': { id: string };
	'webResource.getToken': {
		body: {
			site: {
				type: 'ANDROID_APP' | 'INET_DOMAIN' | 'SITE';
				identifier: string;
			};
			verificationMethod:
				| 'ANALYTICS'
				| 'DNS'
				| 'DNS_CNAME'
				| 'DNS_TXT'
				| 'FILE'
				| 'META'
				| 'TAG_MANAGER';
		};
	};
	'webResource.insert': {
		verificationMethod:
			| 'ANALYTICS'
			| 'DNS'
			| 'DNS_CNAME'
			| 'DNS_TXT'
			| 'FILE'
			| 'META'
			| 'TAG_MANAGER';
		body: {
			site: {
				type: 'ANDROID_APP' | 'INET_DOMAIN' | 'SITE';
				identifier: string;
			};
			owners?: Array<string>;
		};
	};
	'webResource.list': Record<string, never>;
	'webResource.patch': {
		id: string;
		body: {
			site?: {
				type: 'ANDROID_APP' | 'INET_DOMAIN' | 'SITE';
				identifier: string;
			};
			owners: Array<string>;
			id?: string;
		};
	};
	'webResource.update': {
		id: string;
		body: {
			site?: {
				type: 'ANDROID_APP' | 'INET_DOMAIN' | 'SITE';
				identifier: string;
			};
			owners: Array<string>;
			id?: string;
		};
	};
};

export type Out_siteVerification_SiteVerificationWebResourceGettokenResponse = {
	token?: string | null;
	method?: string | null;
	[key: string]: unknown;
};
export type Out_siteVerification_SiteVerificationWebResourceListResponse = {
	items?: Array<Out_siteVerification_SiteVerificationWebResourceResource | null> | null;
	[key: string]: unknown;
};
export type Out_siteVerification_SiteVerificationWebResourceResource = {
	site?: {
		type?: string | null;
		identifier?: string | null;
		[key: string]: unknown;
	} | null;
	owners?: Array<string | null> | null;
	id?: string | null;
	[key: string]: unknown;
};

export type GoogleSiteVerificationEndpointOutputs = {
	'webResource.delete': { [key: string]: unknown };
	'webResource.get': Out_siteVerification_SiteVerificationWebResourceResource | null;
	'webResource.getToken': Out_siteVerification_SiteVerificationWebResourceGettokenResponse | null;
	'webResource.insert': Out_siteVerification_SiteVerificationWebResourceResource | null;
	'webResource.list': Out_siteVerification_SiteVerificationWebResourceListResponse | null;
	'webResource.patch': Out_siteVerification_SiteVerificationWebResourceResource | null;
	'webResource.update': Out_siteVerification_SiteVerificationWebResourceResource | null;
};

export type OperationId = keyof GoogleSiteVerificationEndpointInputs;
export {
	inputSchemas as GoogleSiteVerificationEndpointInputSchemas,
	outputSchemas as GoogleSiteVerificationEndpointOutputSchemas,
} from './schemas';
