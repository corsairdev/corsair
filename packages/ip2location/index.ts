import type {
	AuthTypes,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import type { Ip2locationContext } from './context';
import { Ip } from './endpoints';
import {
	BulkLookupInputSchema,
	BulkLookupResponseSchema,
	LookupInputSchema,
	LookupResponseSchema,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { Ip2locationSchema } from './schema';

export type { Ip2locationContext };

export type Ip2locationPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalIp2locationPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ip2locationEndpointsNested>;
};

export type Ip2locationKeyBuilderContext =
	KeyBuilderContext<Ip2locationPluginOptions>;

const ip2locationEndpointsNested = {
	ip: Ip,
} as const;

const ip2locationWebhooksNested = {} as const;

export type Ip2locationBoundEndpoints = BindEndpoints<
	typeof ip2locationEndpointsNested
>;

export const ip2locationEndpointSchemas = {
	'ip.lookup': {
		input: LookupInputSchema,
		output: LookupResponseSchema,
	},
	'ip.lookupBulk': {
		input: BulkLookupInputSchema,
		output: BulkLookupResponseSchema,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof ip2locationEndpointsNested
>;

const ip2locationEndpointMeta = {
	'ip.lookup': {
		// Metered (one query from the keyless allowance or the plan's quota), but it
		// only returns data, so it stays `read`, like the Ahrefs plugin's metered reads.
		riskLevel: 'read',
		description:
			'Look up the location, network and proxy data for an IPv4 or IPv6 address, or for the caller if no address is given. Works without an API key (1,000 lookups a day).',
	},
	'ip.lookupBulk': {
		// Metered read, like ip.lookup. Needs a paid plan.
		riskLevel: 'read',
		description:
			'Look up up to 1,000 IP addresses in one call. Needs an API key on a paid plan.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof ip2locationEndpointsNested
>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const ip2locationAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseIp2locationPlugin<T extends Ip2locationPluginOptions> =
	CorsairPlugin<
		'ip2location',
		typeof Ip2locationSchema,
		typeof ip2locationEndpointsNested,
		typeof ip2locationWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalIp2locationPlugin =
	BaseIp2locationPlugin<Ip2locationPluginOptions>;

export type ExternalIp2locationPlugin<T extends Ip2locationPluginOptions> =
	BaseIp2locationPlugin<T>;

export function ip2location<const T extends Ip2locationPluginOptions>(
	incomingOptions: Ip2locationPluginOptions &
		T = {} as Ip2locationPluginOptions & T,
): ExternalIp2locationPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};

	return {
		id: 'ip2location',
		authConfig: ip2locationAuthConfig,
		schema: Ip2locationSchema,
		options,
		hooks: options.hooks,
		endpoints: ip2locationEndpointsNested,
		webhooks: ip2locationWebhooksNested,
		endpointMeta: ip2locationEndpointMeta,
		endpointSchemas: ip2locationEndpointSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: Ip2locationKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			// No key is allowed: ip.lookup then runs keyless (1,000 a day), so an
			// empty string is returned instead of raising AuthMissingError. ip.lookupBulk
			// raises it itself.
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				return key ?? '';
			}

			return '';
		},
	} satisfies InternalIp2locationPlugin;
}
