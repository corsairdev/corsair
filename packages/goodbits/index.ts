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
import { goodbitsEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GoodbitsSchema } from './schema';

export type GoodbitsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Newsletter API token, sent as the Authorization header. */
	key?: string;
	hooks?: InternalGoodbitsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof goodbitsEndpointsNested>;
};

export const goodbitsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GoodbitsContext = CorsairPluginContext<
	typeof GoodbitsSchema,
	GoodbitsPluginOptions,
	undefined,
	typeof goodbitsAuthConfig
>;

export type GoodbitsKeyBuilderContext = KeyBuilderContext<
	GoodbitsPluginOptions,
	typeof goodbitsAuthConfig
>;

const ids = [
	'newsletter.get',
	'subscribers.create',
	'subscribers.update',
	'subscribers.delete',
	'links.create',
] as const;

export const goodbitsEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof goodbitsEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const goodbitsEndpointMeta = {
	'newsletter.get': read('Read the newsletter id and name'),
	'subscribers.create': write('Add a subscriber email'),
	'subscribers.update': destructive(
		'Unsubscribe or delete a subscriber; the API cannot set them active again',
	),
	'subscribers.delete': destructive('Mark a subscriber deleted'),
	'links.create': write('Save an article URL in the content library'),
} as const satisfies RequiredPluginEndpointMeta<typeof goodbitsEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseGoodbitsPlugin<T extends GoodbitsPluginOptions> = CorsairPlugin<
	'goodbits',
	typeof GoodbitsSchema,
	typeof goodbitsEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof goodbitsAuthConfig
>;

export type InternalGoodbitsPlugin = BaseGoodbitsPlugin<GoodbitsPluginOptions>;
export type ExternalGoodbitsPlugin<T extends GoodbitsPluginOptions> =
	BaseGoodbitsPlugin<T>;

export function goodbits<const T extends GoodbitsPluginOptions>(
	incomingOptions: GoodbitsPluginOptions & T = {} as GoodbitsPluginOptions & T,
): ExternalGoodbitsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'goodbits',
		authConfig: goodbitsAuthConfig,
		schema: GoodbitsSchema,
		options,
		hooks: options.hooks,
		endpoints: goodbitsEndpointsNested,
		webhooks: {},
		endpointMeta: goodbitsEndpointMeta,
		endpointSchemas: goodbitsEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: GoodbitsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The inline key belongs to the default tenant; a named tenant uses its own stored key.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key?.trim())
				return options.key;
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('goodbits', 'api_key');
		},
	} satisfies InternalGoodbitsPlugin;
}
