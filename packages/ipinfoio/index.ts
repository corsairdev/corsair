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
import { Core, Lite, Max, Plus } from './endpoints';
import type {
	IpinfoIoEndpointInputs,
	IpinfoIoEndpointOutputs,
} from './endpoints/types';
import {
	IpinfoIoEndpointInputSchemas,
	IpinfoIoEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { IpinfoIoSchema } from './schema';

export type IpinfoIoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalIpinfoIoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ipinfoIoEndpointsNested>;
};

export type IpinfoIoContext = CorsairPluginContext<
	typeof IpinfoIoSchema,
	IpinfoIoPluginOptions
>;

export type IpinfoIoKeyBuilderContext =
	KeyBuilderContext<IpinfoIoPluginOptions>;

export type IpinfoIoBoundEndpoints = BindEndpoints<
	typeof ipinfoIoEndpointsNested
>;

type IpinfoIoEndpoint<K extends keyof IpinfoIoEndpointOutputs> =
	CorsairEndpoint<
		IpinfoIoContext,
		IpinfoIoEndpointInputs[K],
		IpinfoIoEndpointOutputs[K]
	>;

export type IpinfoIoEndpoints = {
	liteLookup: IpinfoIoEndpoint<'liteLookup'>;
	liteField: IpinfoIoEndpoint<'liteField'>;
	liteBatch: IpinfoIoEndpoint<'liteBatch'>;
	coreLookup: IpinfoIoEndpoint<'coreLookup'>;
	plusLookup: IpinfoIoEndpoint<'plusLookup'>;
	maxLookup: IpinfoIoEndpoint<'maxLookup'>;
};

const ipinfoIoEndpointsNested = {
	lite: {
		lookup: Lite.lookup,
		field: Lite.field,
		batch: Lite.batch,
	},
	core: {
		lookup: Core.lookup,
	},
	plus: {
		lookup: Plus.lookup,
	},
	max: {
		lookup: Max.lookup,
	},
} as const;

export const ipinfoIoEndpointSchemas = {
	'lite.lookup': {
		input: IpinfoIoEndpointInputSchemas.liteLookup,
		output: IpinfoIoEndpointOutputSchemas.liteLookup,
	},
	'lite.field': {
		input: IpinfoIoEndpointInputSchemas.liteField,
		output: IpinfoIoEndpointOutputSchemas.liteField,
	},
	'lite.batch': {
		input: IpinfoIoEndpointInputSchemas.liteBatch,
		output: IpinfoIoEndpointOutputSchemas.liteBatch,
	},
	'core.lookup': {
		input: IpinfoIoEndpointInputSchemas.coreLookup,
		output: IpinfoIoEndpointOutputSchemas.coreLookup,
	},
	'plus.lookup': {
		input: IpinfoIoEndpointInputSchemas.plusLookup,
		output: IpinfoIoEndpointOutputSchemas.plusLookup,
	},
	'max.lookup': {
		input: IpinfoIoEndpointInputSchemas.maxLookup,
		output: IpinfoIoEndpointOutputSchemas.maxLookup,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof ipinfoIoEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const ipinfoIoEndpointMeta = {
	'lite.lookup': {
		riskLevel: 'read',
		description: 'Look up country, continent, and ASN data with IPinfo Lite',
	},
	'lite.field': {
		riskLevel: 'read',
		description: 'Read one documented field from the IPinfo Lite response',
	},
	'lite.batch': {
		riskLevel: 'read',
		description: 'Batch up to 1000 IPinfo Lite lookups in one request',
	},
	'core.lookup': {
		riskLevel: 'read',
		description:
			'Look up an IP address using the IPinfo Core response contract',
	},
	'plus.lookup': {
		riskLevel: 'read',
		description:
			'Look up an IP address using the IPinfo Plus response contract',
	},
	'max.lookup': {
		riskLevel: 'read',
		description: 'Look up an IP address using the IPinfo Max response contract',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ipinfoIoEndpointsNested>;

export const ipinfoIoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseIpinfoIoPlugin<T extends IpinfoIoPluginOptions> = CorsairPlugin<
	'ipinfoio',
	typeof IpinfoIoSchema,
	typeof ipinfoIoEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;

export type InternalIpinfoIoPlugin = BaseIpinfoIoPlugin<IpinfoIoPluginOptions>;

export type ExternalIpinfoIoPlugin<T extends IpinfoIoPluginOptions> =
	BaseIpinfoIoPlugin<T>;

export function ipinfoio<const T extends IpinfoIoPluginOptions>(
	incomingOptions: IpinfoIoPluginOptions & T = {} as IpinfoIoPluginOptions & T,
): ExternalIpinfoIoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};

	return {
		id: 'ipinfoio',
		authConfig: ipinfoIoAuthConfig,
		schema: IpinfoIoSchema,
		options,
		hooks: options.hooks,
		endpoints: ipinfoIoEndpointsNested,
		// IPinfo documents no inbound webhook contract for these lookup APIs.
		webhooks: {},
		endpointMeta: ipinfoIoEndpointMeta,
		endpointSchemas: ipinfoIoEndpointSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: IpinfoIoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('ipinfoio', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey) throw new AuthMissingError('ipinfoio', 'api_key');
			return apiKey;
		},
	} satisfies InternalIpinfoIoPlugin;
}

export type {
	CoreLookupResponse,
	IpinfoIoEndpointInputs,
	IpinfoIoEndpointOutputs,
	IpLookupInput,
	LiteBatchInput,
	LiteBatchResponse,
	LiteFieldInput,
	LiteLookupResponse,
	MaxLookupResponse,
	PlusLookupResponse,
} from './endpoints/types';
