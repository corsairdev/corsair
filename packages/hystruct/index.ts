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
import { hystructEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HystructSchema } from './schema';

export type HystructPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key. */
	key?: string;
	hooks?: InternalHystructPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hystructEndpointsNested>;
};

export const hystructAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HystructContext = CorsairPluginContext<
	typeof HystructSchema,
	HystructPluginOptions,
	undefined,
	typeof hystructAuthConfig
>;

export type HystructKeyBuilderContext = KeyBuilderContext<
	HystructPluginOptions,
	typeof hystructAuthConfig
>;

const ids = ['webhooks.list'] as const;

export const hystructEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof hystructEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const hystructEndpointMeta = {
	'webhooks.list': read('List webhook ids and callback URLs'),
} as const satisfies RequiredPluginEndpointMeta<typeof hystructEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseHystructPlugin<T extends HystructPluginOptions> = CorsairPlugin<
	'hystruct',
	typeof HystructSchema,
	typeof hystructEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof hystructAuthConfig
>;

export type InternalHystructPlugin = BaseHystructPlugin<HystructPluginOptions>;
export type ExternalHystructPlugin<T extends HystructPluginOptions> =
	BaseHystructPlugin<T>;

export function hystruct<const T extends HystructPluginOptions>(
	incomingOptions: HystructPluginOptions & T = {} as HystructPluginOptions & T,
): ExternalHystructPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'hystruct',
		authConfig: hystructAuthConfig,
		schema: HystructSchema,
		options,
		hooks: options.hooks,
		endpoints: hystructEndpointsNested,
		webhooks: {},
		endpointMeta: hystructEndpointMeta,
		endpointSchemas: hystructEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: HystructKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The inline key belongs to the default tenant; a named tenant uses its own stored key.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key?.trim())
				return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('hystruct', 'api_key');
		},
	} satisfies InternalHystructPlugin;
}
