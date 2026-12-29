import type {
	AuthTypes,
	BindEndpoints,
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
import {
	nozbeTeamsEndpointMeta,
	nozbeTeamsEndpointSchemas,
	nozbeTeamsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NozbeTeamsSchema } from './schema';

export type NozbeTeamsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalNozbeTeamsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nozbeTeamsEndpoints>;
};

export type NozbeTeamsContext = CorsairPluginContext<
	typeof NozbeTeamsSchema,
	NozbeTeamsPluginOptions
>;

export type NozbeTeamsKeyBuilderContext =
	KeyBuilderContext<NozbeTeamsPluginOptions>;

export type NozbeTeamsBoundEndpoints = BindEndpoints<
	typeof nozbeTeamsEndpoints
>;

const defaultAuthType: AuthTypes = 'api_key';

export const nozbeTeamsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseNozbeTeamsPlugin<T extends NozbeTeamsPluginOptions> =
	CorsairPlugin<
		'nozbeteams',
		typeof NozbeTeamsSchema,
		typeof nozbeTeamsEndpoints,
		Record<string, never>,
		T,
		typeof defaultAuthType
	>;

export type InternalNozbeTeamsPlugin =
	BaseNozbeTeamsPlugin<NozbeTeamsPluginOptions>;

export type ExternalNozbeTeamsPlugin<T extends NozbeTeamsPluginOptions> =
	BaseNozbeTeamsPlugin<T>;

export function nozbeteams<const T extends NozbeTeamsPluginOptions>(
	incomingOptions: NozbeTeamsPluginOptions & T = {} as NozbeTeamsPluginOptions &
		T,
): ExternalNozbeTeamsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: builtInDefault, ...builtInHandlers } = errorHandlers;
	const { DEFAULT: callerDefault, ...callerHandlers } =
		options.errorHandlers ?? {};

	return {
		id: 'nozbeteams',
		authConfig: nozbeTeamsAuthConfig,
		schema: NozbeTeamsSchema,
		options,
		hooks: options.hooks,
		endpoints: nozbeTeamsEndpoints,
		webhooks: {},
		endpointMeta: nozbeTeamsEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof nozbeTeamsEndpoints
		>,
		endpointSchemas:
			nozbeTeamsEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof nozbeTeamsEndpoints
			>,
		errorHandlers: {
			...callerHandlers,
			...builtInHandlers,
			...callerHandlers,
			DEFAULT: callerDefault ?? builtInDefault,
		},
		keyBuilder: async (ctx: NozbeTeamsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('nozbeteams', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey) throw new AuthMissingError('nozbeteams', 'api_key');
			return apiKey;
		},
	} satisfies InternalNozbeTeamsPlugin;
}

export type {
	NozbeTeamsEndpointInputs,
	NozbeTeamsEndpointOutputs,
} from './endpoints/types';
