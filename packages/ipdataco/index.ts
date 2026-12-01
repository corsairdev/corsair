import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Asn, Free, Ip } from './endpoints';
import type {
	IpdataCoEndpointInputs,
	IpdataCoEndpointOutputs,
} from './endpoints/types';
import {
	IpdataCoEndpointInputSchemas,
	IpdataCoEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { IpdataCoSchema } from './schema';

export type IpdataCoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalIpdataCoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ipdataCoEndpointsNested>;
};

export type IpdataCoContext = CorsairPluginContext<
	typeof IpdataCoSchema,
	IpdataCoPluginOptions
>;

export type IpdataCoKeyBuilderContext =
	KeyBuilderContext<IpdataCoPluginOptions>;

export type IpdataCoBoundEndpoints = BindEndpoints<
	typeof ipdataCoEndpointsNested
>;

type IpdataCoEndpoint<K extends keyof IpdataCoEndpointOutputs> =
	CorsairEndpoint<
		IpdataCoContext,
		IpdataCoEndpointInputs[K],
		IpdataCoEndpointOutputs[K]
	>;

export type IpdataCoEndpoints = {
	ipLookup: IpdataCoEndpoint<'ipLookup'>;
	asnLookup: IpdataCoEndpoint<'asnLookup'>;
	freeLookup: IpdataCoEndpoint<'freeLookup'>;
};

const ipdataCoEndpointsNested = {
	ip: { lookup: Ip.lookup },
	asn: { lookup: Asn.lookup },
	free: { lookup: Free.lookup },
} as const;

export const ipdataCoEndpointSchemas = {
	'ip.lookup': {
		input: IpdataCoEndpointInputSchemas.ipLookup,
		output: IpdataCoEndpointOutputSchemas.ipLookup,
	},
	'asn.lookup': {
		input: IpdataCoEndpointInputSchemas.asnLookup,
		output: IpdataCoEndpointOutputSchemas.asnLookup,
	},
	'free.lookup': {
		input: IpdataCoEndpointInputSchemas.freeLookup,
		output: IpdataCoEndpointOutputSchemas.freeLookup,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof ipdataCoEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const ipdataCoEndpointMeta = {
	'ip.lookup': {
		riskLevel: 'read',
		description:
			'Look up documented geolocation and network data for an IP address',
	},
	'asn.lookup': {
		riskLevel: 'read',
		description:
			'Look up documented advanced network data for an autonomous system',
	},
	'free.lookup': {
		riskLevel: 'read',
		description:
			'Look up IP location and network data on IPdata.co’s keyless free tier',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ipdataCoEndpointsNested>;

export const ipdataCoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseIpdataCoPlugin<T extends IpdataCoPluginOptions> = CorsairPlugin<
	'ipdataco',
	typeof IpdataCoSchema,
	typeof ipdataCoEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;

export type InternalIpdataCoPlugin = BaseIpdataCoPlugin<IpdataCoPluginOptions>;

export type ExternalIpdataCoPlugin<T extends IpdataCoPluginOptions> =
	BaseIpdataCoPlugin<T>;

export function ipdataco<const T extends IpdataCoPluginOptions>(
	incomingOptions: IpdataCoPluginOptions & T = {} as IpdataCoPluginOptions & T,
): ExternalIpdataCoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};

	return {
		id: 'ipdataco',
		authConfig: ipdataCoAuthConfig,
		schema: IpdataCoSchema,
		options,
		hooks: options.hooks,
		endpoints: ipdataCoEndpointsNested,
		webhooks: {},
		endpointMeta: ipdataCoEndpointMeta,
		endpointSchemas: ipdataCoEndpointSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: IpdataCoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.meteredOperationId === 'free.lookup') return '';
			if (options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('ipdataco', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey) throw new AuthMissingError('ipdataco', 'api_key');
			return apiKey;
		},
	} satisfies InternalIpdataCoPlugin;
}

export type {
	AsnLookupInput,
	AsnLookupResponse,
	FreeIpLookupInput,
	FreeIpLookupResponse,
	IpdataCoEndpointInputs,
	IpdataCoEndpointOutputs,
	IpLookupInput,
	IpLookupResponse,
} from './endpoints/types';
