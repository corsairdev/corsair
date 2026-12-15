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
import { lmntEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LmntSchema } from './schema';

export type LmntPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** LMNT API key. Sent in the X-API-Key header. */
	key?: string;
	hooks?: InternalLmntPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lmntEndpointsNested>;
};

export const lmntAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LmntContext = CorsairPluginContext<
	typeof LmntSchema,
	LmntPluginOptions,
	undefined,
	typeof lmntAuthConfig
>;

export type LmntKeyBuilderContext = KeyBuilderContext<
	LmntPluginOptions,
	typeof lmntAuthConfig
>;

const ids = [
	'voices.list',
	'voices.get',
	'voices.create',
	'voices.update',
	'voices.delete',
	'speech.synthesize',
	'speech.detailed',
	'account.get',
] as const;

export const lmntEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof lmntEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const gone = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const lmntEndpointMeta = {
	'voices.list': read('List LMNT voices'),
	'voices.get': read('Read one LMNT voice'),
	'voices.create': write('Create an LMNT voice from a short audio sample'),
	'voices.update': write('Rename an LMNT voice'),
	'voices.delete': gone('Delete an LMNT voice'),
	'speech.synthesize': write(
		'Synthesize speech and confirm audio was returned',
	),
	'speech.detailed': write('Synthesize speech and return timing metadata'),
	'account.get': read('Read the LMNT plan and character usage'),
} as const satisfies RequiredPluginEndpointMeta<typeof lmntEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseLmntPlugin<T extends LmntPluginOptions> = CorsairPlugin<
	'lmnt',
	typeof LmntSchema,
	typeof lmntEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof lmntAuthConfig
>;

export type InternalLmntPlugin = BaseLmntPlugin<LmntPluginOptions>;
export type ExternalLmntPlugin<T extends LmntPluginOptions> = BaseLmntPlugin<T>;

export function lmnt<const T extends LmntPluginOptions>(
	incomingOptions: LmntPluginOptions & T = {} as LmntPluginOptions & T,
): ExternalLmntPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'lmnt',
		authConfig: lmntAuthConfig,
		schema: LmntSchema,
		options,
		hooks: options.hooks,
		endpoints: lmntEndpointsNested,
		webhooks: {},
		endpointMeta: lmntEndpointMeta,
		endpointSchemas: lmntEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: LmntKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key.trim();
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('lmnt', 'api_key');
		},
	} satisfies InternalLmntPlugin;
}
