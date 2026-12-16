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
	/** Planyo API key. Sent in the form body. */
	key?: string;
	hooks?: InternalPlanyoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof planyoEndpointsNested>;
};

// Preserve the literal auth configuration for credential type inference.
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

// Keep operation names literal so each id selects its own input and output.
const ids = [
	'reservations.create',
	'users.create',
	'addons.list',
	'coupons.list',
	'availability.get',
	'blackouts.list',
	'reviews.list',
] as const;

// Object.fromEntries loses the key-to-schema relationship preserved by the map.
export const planyoEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof planyoEndpointsNested>;

// Preserve the read literal required by the permissions registry.
const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

// Keep each risk level literal for operation-specific permissions.
export const planyoEndpointMeta = {
	'reservations.create': {
		riskLevel: 'destructive',
		description: 'Create a Planyo reservation and send customer notifications',
	},
	'users.create': {
		riskLevel: 'write',
		description: 'Create or update a Planyo user',
	},
	'addons.list': read('List Planyo add-on products'),
	'coupons.list': read('List Planyo coupon ids'),
	'availability.get': read('Check whether a Planyo resource is available'),
	'blackouts.list': read('List Planyo resource vacations'),
	'reviews.list': read('List Planyo review ratings'),
} as const satisfies RequiredPluginEndpointMeta<typeof planyoEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key';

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
	// All options are optional, but TypeScript cannot infer a generic T from an empty default.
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
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			if (
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false &&
				options.key?.trim()
			)
				return options.key.trim();
			throw new AuthMissingError('planyo', 'api_key');
		},
	} satisfies InternalPlanyoPlugin;
}
