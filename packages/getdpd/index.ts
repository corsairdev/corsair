import type {
	AuthTypes,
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
import { tryGetStoredKey } from './client';
import { getdpdEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GetDpdSchema } from './schema';

export type GetDpdPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** DPD username and API password, joined as username:password. */
	key?: string;
	hooks?: InternalGetDpdPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof getdpdEndpointsNested>;
};

export const getdpdAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GetDpdContext = CorsairPluginContext<
	typeof GetDpdSchema,
	GetDpdPluginOptions,
	undefined,
	typeof getdpdAuthConfig
>;

export type GetDpdKeyBuilderContext = KeyBuilderContext<
	GetDpdPluginOptions,
	typeof getdpdAuthConfig
>;

const ids = [
	'account.ping',
	'notifications.verify',
	'storefronts.list',
	'storefronts.get',
	'customers.list',
	'purchases.list',
	'subscribers.list',
	'subscribers.verify',
] as const;

export const getdpdEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof getdpdEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const getdpdEndpointMeta = {
	'account.ping': read('Check that the DPD API accepts the credentials'),
	'notifications.verify': read('Verify a DPD purchase notification'),
	'storefronts.list': read('List DPD storefronts'),
	'storefronts.get': read('Get a DPD storefront'),
	'customers.list': read('List DPD customers'),
	'purchases.list': read('List DPD purchases'),
	'subscribers.list': read('List subscribers on a storefront'),
	'subscribers.verify': read('Read a subscriber status'),
} as const satisfies RequiredPluginEndpointMeta<typeof getdpdEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseGetDpdPlugin<T extends GetDpdPluginOptions> = CorsairPlugin<
	'getdpd',
	typeof GetDpdSchema,
	typeof getdpdEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof getdpdAuthConfig
>;

export type InternalGetDpdPlugin = BaseGetDpdPlugin<GetDpdPluginOptions>;
export type ExternalGetDpdPlugin<T extends GetDpdPluginOptions> =
	BaseGetDpdPlugin<T>;

export function getdpd<const T extends GetDpdPluginOptions>(
	incomingOptions: GetDpdPluginOptions & T = {} as GetDpdPluginOptions & T,
): ExternalGetDpdPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'getdpd',
		authConfig: getdpdAuthConfig,
		schema: GetDpdSchema,
		options,
		hooks: options.hooks,
		endpoints: getdpdEndpointsNested,
		webhooks: {},
		endpointMeta: getdpdEndpointMeta,
		endpointSchemas: getdpdEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: GetDpdKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (fallback && options.key?.trim()) return options.key.trim();
			throw new AuthMissingError('getdpd', 'api_key');
		},
	} satisfies InternalGetDpdPlugin;
}
