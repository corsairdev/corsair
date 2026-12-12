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
import { mobbinEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MobbinSchema } from './schema';

export type MobbinPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * Mobbin workspace API key (Settings > API keys, Team and Enterprise plans),
	 * sent as `Authorization: Bearer`.
	 */
	key?: string;
	hooks?: InternalMobbinPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mobbinEndpointsNested>;
};

export const mobbinAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MobbinContext = CorsairPluginContext<
	typeof MobbinSchema,
	MobbinPluginOptions,
	undefined,
	typeof mobbinAuthConfig
>;

export type MobbinKeyBuilderContext = KeyBuilderContext<
	MobbinPluginOptions,
	typeof mobbinAuthConfig
>;

const ids = ['screens.search'] as const;

export const mobbinEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof mobbinEndpointsNested>;

export const mobbinEndpointMeta = {
	// A search only reads Mobbin's library. Deep mode spends Mobbin AI
	// credits, which R8 still counts as a metered read.
	'screens.search': {
		riskLevel: 'read',
		description:
			'Search Mobbin for app and web screens matching a plain-language description; returns image URLs, app names and Mobbin links',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof mobbinEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseMobbinPlugin<T extends MobbinPluginOptions> = CorsairPlugin<
	'mobbin',
	typeof MobbinSchema,
	typeof mobbinEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof mobbinAuthConfig
>;

export type InternalMobbinPlugin = BaseMobbinPlugin<MobbinPluginOptions>;
export type ExternalMobbinPlugin<T extends MobbinPluginOptions> =
	BaseMobbinPlugin<T>;

export function mobbin<const T extends MobbinPluginOptions>(
	// `{}` satisfies every option, all optional; the cast only adds the caller's
	// literal type T, which TypeScript can't infer for a default value.
	incomingOptions: MobbinPluginOptions & T = {} as MobbinPluginOptions & T,
): ExternalMobbinPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mobbin',
		authConfig: mobbinAuthConfig,
		schema: MobbinSchema,
		options,
		hooks: options.hooks,
		endpoints: mobbinEndpointsNested,
		webhooks: {},
		endpointMeta: mobbinEndpointMeta,
		endpointSchemas: mobbinEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: MobbinKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key;
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('mobbin', 'api_key');
		},
	} satisfies InternalMobbinPlugin;
}
