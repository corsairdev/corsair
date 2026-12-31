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
import { dictionaryEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DictionarySchema } from './schema';

export type DictionaryPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Collegiate Dictionary API key. */
	key?: string;
	hooks?: InternalDictionaryPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dictionaryEndpointsNested>;
};

export const dictionaryAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DictionaryContext = CorsairPluginContext<
	typeof DictionarySchema,
	DictionaryPluginOptions,
	undefined,
	typeof dictionaryAuthConfig
>;

export type DictionaryKeyBuilderContext = KeyBuilderContext<
	DictionaryPluginOptions,
	typeof dictionaryAuthConfig
>;

const ids = ['words.define'] as const;

export const dictionaryEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof dictionaryEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const dictionaryEndpointMeta = {
	'words.define': read('Look up a word in the Collegiate Dictionary'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof dictionaryEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseDictionaryPlugin<T extends DictionaryPluginOptions> =
	CorsairPlugin<
		'dictionary',
		typeof DictionarySchema,
		typeof dictionaryEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof dictionaryAuthConfig
	>;

export type InternalDictionaryPlugin =
	BaseDictionaryPlugin<DictionaryPluginOptions>;
export type ExternalDictionaryPlugin<T extends DictionaryPluginOptions> =
	BaseDictionaryPlugin<T>;

/**
 * @deprecated Use `merriamwebsterdict()` from `@corsair-dev/merriamwebsterdict`:
 * it calls the same API with the same key and returns more about each word. This
 * plugin stays published so existing connections keep working.
 */
export function dictionary<const T extends DictionaryPluginOptions>(
	incomingOptions: DictionaryPluginOptions & T = {} as DictionaryPluginOptions &
		T,
): ExternalDictionaryPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'dictionary',
		authConfig: dictionaryAuthConfig,
		schema: DictionarySchema,
		options,
		hooks: options.hooks,
		endpoints: dictionaryEndpointsNested,
		webhooks: {},
		endpointMeta: dictionaryEndpointMeta,
		endpointSchemas: dictionaryEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: DictionaryKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The configured key belongs to the default account: a tenant or an
			// explicitly selected account must use its own stored key.
			if (
				(ctx.tenantId ?? 'default') === 'default' &&
				!ctx.hasExplicitAccount &&
				options.key?.trim()
			) {
				return options.key.trim();
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('dictionary', 'api_key');
		},
	} satisfies InternalDictionaryPlugin;
}
