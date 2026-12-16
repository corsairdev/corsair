import type {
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
import { definitions, metaviewEndpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { MetaviewSchema } from './schema';

export type MetaviewPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalMetaviewPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof metaviewEndpoints>;
};

export const metaviewAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MetaviewContext = CorsairPluginContext<
	typeof MetaviewSchema,
	MetaviewPluginOptions,
	undefined,
	typeof metaviewAuthConfig
>;
export type MetaviewBoundEndpoints = BindEndpoints<typeof metaviewEndpoints>;
type BaseMetaviewPlugin<T extends MetaviewPluginOptions> = CorsairPlugin<
	'metaview',
	typeof MetaviewSchema,
	typeof metaviewEndpoints,
	{},
	T,
	'api_key',
	typeof metaviewAuthConfig
>;
type InternalMetaviewPlugin = BaseMetaviewPlugin<MetaviewPluginOptions>;

export const metaviewEndpointSchemas = {
	'workspace.getContext': definitions['workspace.getContext'],
	'fields.list': definitions['fields.list'],
	'fields.listValues': definitions['fields.listValues'],
	'conversations.search': definitions['conversations.search'],
	'conversations.group': definitions['conversations.group'],
	'conversations.chart': definitions['conversations.chart'],
	'reports.create': definitions['reports.create'],
	'noteTemplates.listGroups': definitions['noteTemplates.listGroups'],
	'applicationReviews.list': definitions['applicationReviews.list'],
	'sourcing.listSearches': definitions['sourcing.listSearches'],
	'sourcing.getSearch': definitions['sourcing.getSearch'],
	'sourcing.getMessages': definitions['sourcing.getMessages'],
} satisfies RequiredPluginEndpointSchemas<typeof metaviewEndpoints>;

const endpointMeta = {
	'workspace.getContext': definitions['workspace.getContext'],
	'fields.list': definitions['fields.list'],
	'fields.listValues': definitions['fields.listValues'],
	'conversations.search': definitions['conversations.search'],
	'conversations.group': definitions['conversations.group'],
	'conversations.chart': definitions['conversations.chart'],
	'reports.create': definitions['reports.create'],
	'noteTemplates.listGroups': definitions['noteTemplates.listGroups'],
	'applicationReviews.list': definitions['applicationReviews.list'],
	'sourcing.listSearches': definitions['sourcing.listSearches'],
	'sourcing.getSearch': definitions['sourcing.getSearch'],
	'sourcing.getMessages': definitions['sourcing.getMessages'],
} satisfies RequiredPluginEndpointMeta<typeof metaviewEndpoints>;

async function storedKey(
	ctx: KeyBuilderContext<MetaviewPluginOptions, typeof metaviewAuthConfig>,
) {
	try {
		return (await ctx.keys?.get_api_key?.()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function metaview<const T extends MetaviewPluginOptions>(
	incoming: MetaviewPluginOptions & T = {} as MetaviewPluginOptions & T,
): BaseMetaviewPlugin<T> {
	const options = { ...incoming, authType: incoming.authType ?? 'api_key' };
	return {
		id: 'metaview',
		schema: MetaviewSchema,
		options,
		hooks: options.hooks,
		errorHandlers: options.errorHandlers ?? errorHandlers,
		authConfig: metaviewAuthConfig,
		endpoints: metaviewEndpoints,
		endpointMeta,
		endpointSchemas: metaviewEndpointSchemas,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		keyBuilder: async (ctx, source) => {
			if (source !== 'endpoint') return '';
			const key =
				(await storedKey(ctx)) ??
				(ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('metaview', 'api_key');
			return key;
		},
	} satisfies InternalMetaviewPlugin;
}
export type {
	MetaviewEndpointInputs,
	MetaviewEndpointOutputs,
} from './endpoints/types';
