import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { MxtoolboxContext } from './context';
import {
	lookupA,
	lookupAaaa,
	lookupArin,
	lookupAsn,
	lookupBimi,
	lookupBlacklist,
	lookupDkim,
	lookupDmarc,
	lookupDns,
	lookupHttp,
	lookupHttps,
	lookupMtaSts,
	lookupMx,
	lookupPing,
	lookupPtr,
	lookupRun,
	lookupSmtp,
	lookupSoa,
	lookupSpf,
	lookupTcp,
	lookupTlsrpt,
	lookupTrace,
	lookupTxt,
	monitorsGet,
	monitorsList,
	monitorsListTags,
	usageGet,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MxtoolboxSchema } from './schema';

export type { MxtoolboxContext };

const mxtoolboxEndpointsNested = {
	usage: { get: usageGet },
	monitors: {
		list: monitorsList,
		get: monitorsGet,
		listTags: monitorsListTags,
	},
	lookup: {
		run: lookupRun,
		a: lookupA,
		aaaa: lookupAaaa,
		arin: lookupArin,
		asn: lookupAsn,
		bimi: lookupBimi,
		blacklist: lookupBlacklist,
		dmarc: lookupDmarc,
		dns: lookupDns,
		http: lookupHttp,
		https: lookupHttps,
		mtaSts: lookupMtaSts,
		mx: lookupMx,
		ping: lookupPing,
		ptr: lookupPtr,
		smtp: lookupSmtp,
		soa: lookupSoa,
		spf: lookupSpf,
		tlsrpt: lookupTlsrpt,
		trace: lookupTrace,
		txt: lookupTxt,
		dkim: lookupDkim,
		tcp: lookupTcp,
	},
} as const;

const mxtoolboxWebhooksNested = {} as const;

export const mxtoolboxEndpointSchemas = {
	'usage.get': {
		input: EndpointInputSchemas['usage.get'],
		output: EndpointOutputSchemas['usage.get'],
	},
	'monitors.list': {
		input: EndpointInputSchemas['monitors.list'],
		output: EndpointOutputSchemas['monitors.list'],
	},
	'monitors.get': {
		input: EndpointInputSchemas['monitors.get'],
		output: EndpointOutputSchemas['monitors.get'],
	},
	'monitors.listTags': {
		input: EndpointInputSchemas['monitors.listTags'],
		output: EndpointOutputSchemas['monitors.listTags'],
	},
	'lookup.run': {
		input: EndpointInputSchemas['lookup.run'],
		output: EndpointOutputSchemas['lookup.run'],
	},
	'lookup.a': {
		input: EndpointInputSchemas['lookup.a'],
		output: EndpointOutputSchemas['lookup.a'],
	},
	'lookup.aaaa': {
		input: EndpointInputSchemas['lookup.aaaa'],
		output: EndpointOutputSchemas['lookup.aaaa'],
	},
	'lookup.arin': {
		input: EndpointInputSchemas['lookup.arin'],
		output: EndpointOutputSchemas['lookup.arin'],
	},
	'lookup.asn': {
		input: EndpointInputSchemas['lookup.asn'],
		output: EndpointOutputSchemas['lookup.asn'],
	},
	'lookup.bimi': {
		input: EndpointInputSchemas['lookup.bimi'],
		output: EndpointOutputSchemas['lookup.bimi'],
	},
	'lookup.blacklist': {
		input: EndpointInputSchemas['lookup.blacklist'],
		output: EndpointOutputSchemas['lookup.blacklist'],
	},
	'lookup.dkim': {
		input: EndpointInputSchemas['lookup.dkim'],
		output: EndpointOutputSchemas['lookup.dkim'],
	},
	'lookup.dmarc': {
		input: EndpointInputSchemas['lookup.dmarc'],
		output: EndpointOutputSchemas['lookup.dmarc'],
	},
	'lookup.dns': {
		input: EndpointInputSchemas['lookup.dns'],
		output: EndpointOutputSchemas['lookup.dns'],
	},
	'lookup.http': {
		input: EndpointInputSchemas['lookup.http'],
		output: EndpointOutputSchemas['lookup.http'],
	},
	'lookup.https': {
		input: EndpointInputSchemas['lookup.https'],
		output: EndpointOutputSchemas['lookup.https'],
	},
	'lookup.mtaSts': {
		input: EndpointInputSchemas['lookup.mtaSts'],
		output: EndpointOutputSchemas['lookup.mtaSts'],
	},
	'lookup.mx': {
		input: EndpointInputSchemas['lookup.mx'],
		output: EndpointOutputSchemas['lookup.mx'],
	},
	'lookup.ping': {
		input: EndpointInputSchemas['lookup.ping'],
		output: EndpointOutputSchemas['lookup.ping'],
	},
	'lookup.ptr': {
		input: EndpointInputSchemas['lookup.ptr'],
		output: EndpointOutputSchemas['lookup.ptr'],
	},
	'lookup.smtp': {
		input: EndpointInputSchemas['lookup.smtp'],
		output: EndpointOutputSchemas['lookup.smtp'],
	},
	'lookup.soa': {
		input: EndpointInputSchemas['lookup.soa'],
		output: EndpointOutputSchemas['lookup.soa'],
	},
	'lookup.spf': {
		input: EndpointInputSchemas['lookup.spf'],
		output: EndpointOutputSchemas['lookup.spf'],
	},
	'lookup.tcp': {
		input: EndpointInputSchemas['lookup.tcp'],
		output: EndpointOutputSchemas['lookup.tcp'],
	},
	'lookup.tlsrpt': {
		input: EndpointInputSchemas['lookup.tlsrpt'],
		output: EndpointOutputSchemas['lookup.tlsrpt'],
	},
	'lookup.trace': {
		input: EndpointInputSchemas['lookup.trace'],
		output: EndpointOutputSchemas['lookup.trace'],
	},
	'lookup.txt': {
		input: EndpointInputSchemas['lookup.txt'],
		output: EndpointOutputSchemas['lookup.txt'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof mxtoolboxEndpointsNested
>;

// Lookups only spend the account's daily lookup quota and change nothing: read.
const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

const mxtoolboxEndpointMeta = {
	'usage.get': read(
		'Read how many DNS and network lookups the account has used today and its daily limits.',
	),
	'monitors.list': read(
		'List the monitors on the account with their status, failing checks and tags. Filter by command, monitored name or tag. Paid plans only; Free returns an empty list.',
	),
	'monitors.get': read(
		'Get one monitor by MonitorUID with its status, failing checks and tags.',
	),
	'monitors.listTags': read('List the tags on one monitor.'),
	'lookup.run': read(
		'Run any MXToolbox lookup by command name (a, aaaa, arin, asn, bimi, blacklist, dkim, dmarc, dns, http, https, mta-sts, mx, ping, ptr, smtp, soa, spf, tcp, tlsrpt, trace, txt). DNS commands use the DNS quota, network commands the network quota. dkim takes domain:selector; tcp needs a port.',
	),
	'lookup.a': read(
		'Look up the A (IPv4) records of a domain. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.aaaa': read(
		'Look up the AAAA (IPv6) records of a domain. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.arin': read(
		'Look up the ARIN registration (owner, network block) of an IP address. Refused on the Free plan (Command is not allowed).',
	),
	'lookup.asn': read(
		'Look up the autonomous system (ASN) of a domain or IP address. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.bimi': read(
		'Check the BIMI record of a domain. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.blacklist': read(
		'Check whether a domain or IP address is on major email blacklists. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded).',
	),
	'lookup.dkim': read(
		'Check the DKIM key of a domain for one selector. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.dmarc': read(
		'Check the DMARC policy record of a domain. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.dns': read(
		'Run a DNS health check on a domain: name servers, SOA and propagation. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.http': read(
		'Check that a host answers HTTP. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded).',
	),
	'lookup.https': read(
		'Check that a host answers HTTPS and that its certificate is valid. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded).',
	),
	'lookup.mtaSts': read(
		'Check the MTA-STS (mail transport security) record of a domain. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.mx': read(
		'Look up the mail servers (MX records) of a domain. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.ping': read(
		'Ping a host from MXToolbox servers. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded).',
	),
	'lookup.ptr': read(
		'Reverse DNS: the host name of an IP address (PTR record). Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.smtp': read(
		'Connect to the mail server of a host on port 25 and check its banner and response time. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded).',
	),
	'lookup.soa': read(
		'Read the SOA record of a domain: primary name server and zone serial. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.spf': read(
		'Check the SPF record of a domain. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.tcp': read(
		'Check that a host accepts TCP connections on a port. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded).',
	),
	'lookup.tlsrpt': read(
		'Check the TLS-RPT (RFC 8460) record of a domain. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
	'lookup.trace': read(
		'Traceroute from MXToolbox servers to a host. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded).',
	),
	'lookup.txt': read(
		'List the TXT records of a domain. Uses one DNS request of the daily quota (Free: 64 a day).',
	),
} as const satisfies RequiredPluginEndpointMeta<
	typeof mxtoolboxEndpointsNested
>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;
export const mxtoolboxAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type MxtoolboxPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalMxtoolboxPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mxtoolboxEndpointsNested>;
};
export type MxtoolboxKeyBuilderContext =
	KeyBuilderContext<MxtoolboxPluginOptions>;
export type BaseMxtoolboxPlugin<T extends MxtoolboxPluginOptions> =
	CorsairPlugin<
		'mxtoolbox',
		typeof MxtoolboxSchema,
		typeof mxtoolboxEndpointsNested,
		typeof mxtoolboxWebhooksNested,
		T,
		typeof defaultAuthType
	>;
export type InternalMxtoolboxPlugin =
	BaseMxtoolboxPlugin<MxtoolboxPluginOptions>;
export type ExternalMxtoolboxPlugin<T extends MxtoolboxPluginOptions> =
	BaseMxtoolboxPlugin<T>;
export function mxtoolbox<const T extends MxtoolboxPluginOptions>(
	incomingOptions: MxtoolboxPluginOptions & T = {} as MxtoolboxPluginOptions &
		T,
): ExternalMxtoolboxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mxtoolbox',
		authConfig: mxtoolboxAuthConfig,
		schema: MxtoolboxSchema,
		options,
		hooks: options.hooks,
		endpoints: mxtoolboxEndpointsNested,
		webhooks: mxtoolboxWebhooksNested,
		endpointMeta: mxtoolboxEndpointMeta,
		endpointSchemas: mxtoolboxEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: MxtoolboxKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('mxtoolbox', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('mxtoolbox', 'api_key');
			return '';
		},
	} satisfies InternalMxtoolboxPlugin;
}
