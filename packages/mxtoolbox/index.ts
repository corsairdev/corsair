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
	lookupBimi,
	lookupBlacklist,
	lookupDkim,
	lookupDmarc,
	lookupDns,
	lookupHttp,
	lookupMtaSts,
	lookupMx,
	lookupPing,
	lookupSmtp,
	lookupSpf,
	monitorStatus,
	usageGet,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MxtoolboxSchema } from './schema';
export type { MxtoolboxContext };
const mxtoolboxEndpointsNested = {
	usage: { get: usageGet },
	monitor: { status: monitorStatus },
	lookup: {
		http: lookupHttp,
		bimi: lookupBimi,
		blacklist: lookupBlacklist,
		dkim: lookupDkim,
		dmarc: lookupDmarc,
		dns: lookupDns,
		mtaSts: lookupMtaSts,
		mx: lookupMx,
		spf: lookupSpf,
		ping: lookupPing,
		smtp: lookupSmtp,
	},
} as const;
const mxtoolboxWebhooksNested = {} as const;
export const mxtoolboxEndpointSchemas = {
	'usage.get': {
		input: EndpointInputSchemas['usage.get'],
		output: EndpointOutputSchemas['usage.get'],
	},
	'monitor.status': {
		input: EndpointInputSchemas['monitor.status'],
		output: EndpointOutputSchemas['monitor.status'],
	},
	'lookup.http': {
		input: EndpointInputSchemas['lookup.http'],
		output: EndpointOutputSchemas['lookup.http'],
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
	'lookup.mtaSts': {
		input: EndpointInputSchemas['lookup.mtaSts'],
		output: EndpointOutputSchemas['lookup.mtaSts'],
	},
	'lookup.mx': {
		input: EndpointInputSchemas['lookup.mx'],
		output: EndpointOutputSchemas['lookup.mx'],
	},
	'lookup.spf': {
		input: EndpointInputSchemas['lookup.spf'],
		output: EndpointOutputSchemas['lookup.spf'],
	},
	'lookup.ping': {
		input: EndpointInputSchemas['lookup.ping'],
		output: EndpointOutputSchemas['lookup.ping'],
	},
	'lookup.smtp': {
		input: EndpointInputSchemas['lookup.smtp'],
		output: EndpointOutputSchemas['lookup.smtp'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof mxtoolboxEndpointsNested
>;
const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const mxtoolboxEndpointMeta = {
	'usage.get': read('Check API usage. Check details are not stored.'),
	'monitor.status': read('Read monitor status. Check details are not stored.'),
	'lookup.http': read('Look up HTTP for a host. Check details are not stored.'),
	'lookup.bimi': read('Look up a BIMI record. Check details are not stored.'),
	'lookup.blacklist': read(
		'Look up blacklist status. Check details are not stored.',
	),
	'lookup.dkim': read(
		'Look up DKIM. Pass the argument as domain:selector. Check details are not stored.',
	),
	'lookup.dmarc': read('Look up a DMARC record. Check details are not stored.'),
	'lookup.dns': read('Look up DNS records. Check details are not stored.'),
	'lookup.mtaSts': read(
		'Look up an MTA-STS record. Check details are not stored.',
	),
	'lookup.mx': read('Look up MX records. Check details are not stored.'),
	'lookup.spf': read('Look up an SPF record. Check details are not stored.'),
	'lookup.ping': read('Ping a host. Check details are not stored.'),
	'lookup.smtp': read('Look up SMTP. Check details are not stored.'),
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
