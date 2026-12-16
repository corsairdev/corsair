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
import { planyoEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PlanyoSchema } from './schema';

export type PlanyoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Planyo API key. Sent as the api_key query parameter. */
	key?: string;
	hooks?: InternalPlanyoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof planyoEndpointsNested>;
};

export const planyoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PlanyoContext = CorsairPluginContext<
	typeof PlanyoSchema,
	PlanyoPluginOptions,
	undefined,
	typeof planyoAuthConfig
>;

export type PlanyoKeyBuilderContext = KeyBuilderContext<
	PlanyoPluginOptions,
	typeof planyoAuthConfig
>;

const ids = [
	'reservations.create',
	'users.create',
	'addons.list',
	'coupons.list',
	'availability.get',
	'blackouts.list',
	'reviews.list',
] as const;

export const planyoEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof planyoEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const planyoEndpointMeta = {
	'reservations.create': {
		riskLevel: 'write',
		description: 'Create a Planyo reservation',
	},
	'users.create': {
		riskLevel: 'write',
		description: 'Create a Planyo user',
	},
	'addons.list': read('List Planyo add-on products'),
	'coupons.list': read('List Planyo coupon ids'),
	'availability.get': read('Check whether a Planyo resource is available'),
	'blackouts.list': read('List Planyo resource vacations'),
	'reviews.list': read('List Planyo review ratings'),
} as const satisfies RequiredPluginEndpointMeta<typeof planyoEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BasePlanyoPlugin<T extends PlanyoPluginOptions> = CorsairPlugin<
	'planyo',
	typeof PlanyoSchema,
	typeof planyoEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof planyoAuthConfig
>;

export type InternalPlanyoPlugin = BasePlanyoPlugin<PlanyoPluginOptions>;
export type ExternalPlanyoPlugin<T extends PlanyoPluginOptions> =
	BasePlanyoPlugin<T>;

export function planyo<const T extends PlanyoPluginOptions>(
	incomingOptions: PlanyoPluginOptions & T = {} as PlanyoPluginOptions & T,
): ExternalPlanyoPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'planyo',
		authConfig: planyoAuthConfig,
		schema: PlanyoSchema,
		options,
		hooks: options.hooks,
		endpoints: planyoEndpointsNested,
		webhooks: {},
		endpointMeta: planyoEndpointMeta,
		endpointSchemas: planyoEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: PlanyoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('planyo', 'api_key');
		},
	} satisfies InternalPlanyoPlugin;
}
