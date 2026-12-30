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
import { algodocsEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AlgodocsSchema } from './schema';

export type AlgodocsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Secret API key. */
	key?: string;
	hooks?: InternalAlgodocsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof algodocsEndpointsNested>;
};

export const algodocsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AlgodocsContext = CorsairPluginContext<
	typeof AlgodocsSchema,
	AlgodocsPluginOptions,
	undefined,
	typeof algodocsAuthConfig
>;

export type AlgodocsKeyBuilderContext = KeyBuilderContext<
	AlgodocsPluginOptions,
	typeof algodocsAuthConfig
>;

const ids = ['account.get', 'extractors.list', 'folders.list'] as const;

export const algodocsEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof algodocsEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const algodocsEndpointMeta = {
	'account.get': read('Read the current account name and email'),
	'extractors.list': read('List document extractors'),
	'folders.list': read('List document folders'),
} as const satisfies RequiredPluginEndpointMeta<typeof algodocsEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseAlgodocsPlugin<T extends AlgodocsPluginOptions> = CorsairPlugin<
	'algodocs',
	typeof AlgodocsSchema,
	typeof algodocsEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof algodocsAuthConfig
>;

export type InternalAlgodocsPlugin = BaseAlgodocsPlugin<AlgodocsPluginOptions>;
export type ExternalAlgodocsPlugin<T extends AlgodocsPluginOptions> =
	BaseAlgodocsPlugin<T>;

export function algodocs<const T extends AlgodocsPluginOptions>(
	incomingOptions: AlgodocsPluginOptions & T = {} as AlgodocsPluginOptions & T,
): ExternalAlgodocsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'algodocs',
		authConfig: algodocsAuthConfig,
		schema: AlgodocsSchema,
		options,
		hooks: options.hooks,
		endpoints: algodocsEndpointsNested,
		webhooks: {},
		endpointMeta: algodocsEndpointMeta,
		endpointSchemas: algodocsEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: AlgodocsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('algodocs', 'api_key');
		},
	} satisfies InternalAlgodocsPlugin;
}
