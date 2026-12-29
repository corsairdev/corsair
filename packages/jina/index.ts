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
import { jinaEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JinaSchema } from './schema';

export type JinaPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's Jina key, billed in Corsair credits. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Jina API key, sent as `Authorization: Bearer`. */
	key?: string;
	hooks?: InternalJinaPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jinaEndpointsNested>;
};

export const jinaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type JinaContext = CorsairPluginContext<
	typeof JinaSchema,
	JinaPluginOptions,
	undefined,
	typeof jinaAuthConfig
>;

export type JinaKeyBuilderContext = KeyBuilderContext<
	JinaPluginOptions,
	typeof jinaAuthConfig
>;

const ids = [
	'reader.read',
	'search.search',
	'embeddings.create',
	'rerank.create',
	'models.list',
	'models.get',
] as const;

export const jinaEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof jinaEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const jinaEndpointMeta = {
	'reader.read': read('Read a URL and return its title and page text'),
	'search.search': read(
		'Search the web and return titles, links, and page text',
	),
	'embeddings.create': read('Embed one string and return the vector'),
	'rerank.create': read('Score documents against a query and return the order'),
	'models.list': read('List Jina model ids'),
	'models.get': read('Read one Jina model by id'),
} as const satisfies RequiredPluginEndpointMeta<typeof jinaEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;
const jinaManagedPricingCache = createManagedPricingCredentialCache();

export type BaseJinaPlugin<T extends JinaPluginOptions> = CorsairPlugin<
	'jina',
	typeof JinaSchema,
	typeof jinaEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof jinaAuthConfig
>;

export type InternalJinaPlugin = BaseJinaPlugin<JinaPluginOptions>;
export type ExternalJinaPlugin<T extends JinaPluginOptions> = BaseJinaPlugin<T>;

export function jina<const T extends JinaPluginOptions>(
	// `{}` satisfies every option, all optional; the cast only adds the caller's
	// literal type T, which TypeScript can't infer for a default value.
	incomingOptions: JinaPluginOptions & T = {} as JinaPluginOptions & T,
): ExternalJinaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"jina: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Jina key. Drop `key`, or use authType 'api_key' to call Jina with your own key.",
		);
	}
	return {
		id: 'jina',
		authConfig: jinaAuthConfig,
		schema: JinaSchema,
		options,
		hooks: options.hooks,
		endpoints: jinaEndpointsNested,
		webhooks: {},
		endpointMeta: jinaEndpointMeta,
		endpointSchemas: jinaEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: JinaKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'jina',
					cache: jinaManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('jina', 'api_key');
		},
	} satisfies InternalJinaPlugin;
}
