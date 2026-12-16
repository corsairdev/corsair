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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import { serperEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SerperSchema } from './schema';

export type SerperPluginOptions = {
	/** `managed_pricing` runs searches on Corsair's Serper key, billed in Corsair credits. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Serper API key, sent as `X-API-KEY`. */
	key?: string;
	hooks?: InternalSerperPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof serperEndpointsNested>;
};

export const serperAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SerperContext = CorsairPluginContext<
	typeof SerperSchema,
	SerperPluginOptions,
	undefined,
	typeof serperAuthConfig
>;

export type SerperKeyBuilderContext = KeyBuilderContext<
	SerperPluginOptions,
	typeof serperAuthConfig
>;

const ids = [
	'web.search',
	'images.search',
	'videos.search',
	'places.search',
	'maps.search',
	'news.search',
	'shopping.search',
	'scholar.search',
	'autocomplete.search',
] as const;

export const serperEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof serperEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const serperEndpointMeta = {
	'web.search': read('Search the web and return titles, links, and snippets'),
	'images.search': read('Search images and return titles and image links'),
	'videos.search': read('Search videos and return titles and links'),
	'places.search': read('Search places and return titles and links'),
	'maps.search': read('Search maps and return titles and links'),
	'news.search': read('Search news and return titles, links, and snippets'),
	'shopping.search': read(
		'Search shopping results and return titles and links',
	),
	'scholar.search': read('Search scholar results and return titles and links'),
	'autocomplete.search': read('Return query suggestions'),
} as const satisfies RequiredPluginEndpointMeta<typeof serperEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const serperManagedPricingCache = createManagedPricingCredentialCache();

export type BaseSerperPlugin<T extends SerperPluginOptions> = CorsairPlugin<
	'serper',
	typeof SerperSchema,
	typeof serperEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof serperAuthConfig
>;

export type InternalSerperPlugin = BaseSerperPlugin<SerperPluginOptions>;
export type ExternalSerperPlugin<T extends SerperPluginOptions> =
	BaseSerperPlugin<T>;

export function serper<const T extends SerperPluginOptions>(
	// `{}` satisfies every option, all optional; the cast only adds the caller's
	// literal type T, which TypeScript can't infer for a default value.
	incomingOptions: SerperPluginOptions & T = {} as SerperPluginOptions & T,
): ExternalSerperPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"serper: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Serper key. Drop `key`, or use authType 'api_key' to call Serper with your own key.",
		);
	}
	return {
		id: 'serper',
		authConfig: serperAuthConfig,
		schema: SerperSchema,
		options,
		hooks: options.hooks,
		endpoints: serperEndpointsNested,
		webhooks: {},
		endpointMeta: serperEndpointMeta,
		endpointSchemas: serperEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: SerperKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'serper',
					cache: serperManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('serper', 'api_key');
		},
	} satisfies InternalSerperPlugin;
}

export { SERPER_BASE } from './client';
