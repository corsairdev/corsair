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
import { dpd2EndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { Dpd2Schema } from './schema';

export type Dpd2PluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** DPD username and API password, joined as username:password. */
	key?: string;
	hooks?: InternalDpd2Plugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dpd2EndpointsNested>;
};

export const dpd2AuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type Dpd2Context = CorsairPluginContext<
	typeof Dpd2Schema,
	Dpd2PluginOptions,
	undefined,
	typeof dpd2AuthConfig
>;

export type Dpd2KeyBuilderContext = KeyBuilderContext<
	Dpd2PluginOptions,
	typeof dpd2AuthConfig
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

export const dpd2EndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof dpd2EndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const dpd2EndpointMeta = {
	'account.ping': read('Check that the DPD API accepts the credentials'),
	'notifications.verify': read('Verify a DPD purchase notification'),
	'storefronts.list': read('List DPD storefronts'),
	'storefronts.get': read('Get a DPD storefront'),
	'customers.list': read('List DPD customers'),
	'purchases.list': read('List DPD purchases'),
	'subscribers.list': read('List subscribers on a storefront'),
	'subscribers.verify': read('Read a subscriber status'),
} as const satisfies RequiredPluginEndpointMeta<typeof dpd2EndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseDpd2Plugin<T extends Dpd2PluginOptions> = CorsairPlugin<
	'dpd2',
	typeof Dpd2Schema,
	typeof dpd2EndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof dpd2AuthConfig
>;

export type InternalDpd2Plugin = BaseDpd2Plugin<Dpd2PluginOptions>;
export type ExternalDpd2Plugin<T extends Dpd2PluginOptions> = BaseDpd2Plugin<T>;

export function dpd2<const T extends Dpd2PluginOptions>(
	incomingOptions: Dpd2PluginOptions & T = {} as Dpd2PluginOptions & T,
): ExternalDpd2Plugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'dpd2',
		authConfig: dpd2AuthConfig,
		schema: Dpd2Schema,
		options,
		hooks: options.hooks,
		endpoints: dpd2EndpointsNested,
		webhooks: {},
		endpointMeta: dpd2EndpointMeta,
		endpointSchemas: dpd2EndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: Dpd2KeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (fallback && options.key?.trim()) return options.key.trim();
			throw new AuthMissingError('dpd2', 'api_key');
		},
	} satisfies InternalDpd2Plugin;
}
