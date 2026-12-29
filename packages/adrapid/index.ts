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
import { adrapidEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AdrapidSchema } from './schema';

export type AdrapidPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Adrapid API token. Sent as a Bearer token. */
	key?: string;
	hooks?: InternalAdrapidPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof adrapidEndpointsNested>;
};

export const adrapidAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AdrapidContext = CorsairPluginContext<
	typeof AdrapidSchema,
	AdrapidPluginOptions,
	undefined,
	typeof adrapidAuthConfig
>;

export type AdrapidKeyBuilderContext = KeyBuilderContext<
	AdrapidPluginOptions,
	typeof adrapidAuthConfig
>;

const ids = ['system.info', 'system.me', 'banners.list'] as const;

export const adrapidEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	// Object.fromEntries loses the per-id key types. Each entry pairs Inputs[id]
	// with Outputs[id] for the same id, so restoring the mapped type is safe.
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof adrapidEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const adrapidEndpointMeta = {
	'system.info': read('Read the Adrapid API version'),
	'system.me': read('Read the signed-in Adrapid user id and API versions'),
	'banners.list': read('List Adrapid banner ids and statuses'),
} as const satisfies RequiredPluginEndpointMeta<typeof adrapidEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseAdrapidPlugin<T extends AdrapidPluginOptions> = CorsairPlugin<
	'adrapid',
	typeof AdrapidSchema,
	typeof adrapidEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof adrapidAuthConfig
>;

export type InternalAdrapidPlugin = BaseAdrapidPlugin<AdrapidPluginOptions>;
export type ExternalAdrapidPlugin<T extends AdrapidPluginOptions> =
	BaseAdrapidPlugin<T>;

export function adrapid<const T extends AdrapidPluginOptions>(
	incomingOptions: AdrapidPluginOptions & T = {} as AdrapidPluginOptions & T,
): ExternalAdrapidPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'adrapid',
		authConfig: adrapidAuthConfig,
		schema: AdrapidSchema,
		options,
		hooks: options.hooks,
		endpoints: adrapidEndpointsNested,
		webhooks: {},
		endpointMeta: adrapidEndpointMeta,
		endpointSchemas: adrapidEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: AdrapidKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';

			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			if (
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				options.key?.trim()
			)
				return options.key.trim();
			throw new AuthMissingError('adrapid', 'api_key');
		},
	} satisfies InternalAdrapidPlugin;
}
