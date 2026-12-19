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
import { sidetrackerEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SidetrackerSchema } from './schema';

export type SidetrackerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Sidetracker API key. Sent as Authorization: Token <key>. */
	key?: string;
	hooks?: InternalSidetrackerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sidetrackerEndpointsNested>;
};

export const sidetrackerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SidetrackerContext = CorsairPluginContext<
	typeof SidetrackerSchema,
	SidetrackerPluginOptions,
	undefined,
	typeof sidetrackerAuthConfig
>;

export type SidetrackerKeyBuilderContext = KeyBuilderContext<
	SidetrackerPluginOptions,
	typeof sidetrackerAuthConfig
>;

const ids = ['lists.list', 'lists.get', 'qrcodes.create'] as const;

export const sidetrackerEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof sidetrackerEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const sidetrackerEndpointMeta = {
	'lists.list': read('List Sidetracker lists'),
	'lists.get': read('Get one Sidetracker list'),
	'qrcodes.create': {
		riskLevel: 'write',
		description: 'Generate a Sidetracker QR code',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sidetrackerEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseSidetrackerPlugin<T extends SidetrackerPluginOptions> =
	CorsairPlugin<
		'sidetracker',
		typeof SidetrackerSchema,
		typeof sidetrackerEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof sidetrackerAuthConfig
	>;

export type InternalSidetrackerPlugin =
	BaseSidetrackerPlugin<SidetrackerPluginOptions>;
export type ExternalSidetrackerPlugin<T extends SidetrackerPluginOptions> =
	BaseSidetrackerPlugin<T>;

export function sidetracker<const T extends SidetrackerPluginOptions>(
	incomingOptions: SidetrackerPluginOptions &
		T = {} as SidetrackerPluginOptions & T,
): ExternalSidetrackerPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'sidetracker',
		authConfig: sidetrackerAuthConfig,
		schema: SidetrackerSchema,
		options,
		hooks: options.hooks,
		endpoints: sidetrackerEndpointsNested,
		webhooks: {},
		endpointMeta: sidetrackerEndpointMeta,
		endpointSchemas: sidetrackerEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: SidetrackerKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('sidetracker', 'api_key');
		},
	} satisfies InternalSidetrackerPlugin;
}
