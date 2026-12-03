import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { GistContext } from './context';
import {
	commentsCreate,
	commentsDelete,
	commentsGet,
	commentsList,
	commentsUpdate,
	gistsCheckStar,
	gistsCreate,
	gistsDelete,
	gistsFork,
	gistsGet,
	gistsGetRevision,
	gistsList,
	gistsListCommits,
	gistsListForks,
	gistsListForUser,
	gistsListPublic,
	gistsListStarred,
	gistsStar,
	gistsUnstar,
	gistsUpdate,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GistSchema } from './schema';

export type { GistContext };

const endpointsNested = {
	gists: {
		list: gistsList,
		listPublic: gistsListPublic,
		listStarred: gistsListStarred,
		listForUser: gistsListForUser,
		get: gistsGet,
		getRevision: gistsGetRevision,
		create: gistsCreate,
		update: gistsUpdate,
		delete: gistsDelete,
		listCommits: gistsListCommits,
		fork: gistsFork,
		listForks: gistsListForks,
		checkStar: gistsCheckStar,
		star: gistsStar,
		unstar: gistsUnstar,
	},
	comments: {
		list: commentsList,
		create: commentsCreate,
		get: commentsGet,
		update: commentsUpdate,
		delete: commentsDelete,
	},
} as const;

const webhooksNested = {} as const;

export const endpointSchemas = {
	'gists.list': {
		input: EndpointInputSchemas['gists.list'],
		output: EndpointOutputSchemas['gists.list'],
	},
	'gists.listPublic': {
		input: EndpointInputSchemas['gists.listPublic'],
		output: EndpointOutputSchemas['gists.listPublic'],
	},
	'gists.listStarred': {
		input: EndpointInputSchemas['gists.listStarred'],
		output: EndpointOutputSchemas['gists.listStarred'],
	},
	'gists.listForUser': {
		input: EndpointInputSchemas['gists.listForUser'],
		output: EndpointOutputSchemas['gists.listForUser'],
	},
	'gists.get': {
		input: EndpointInputSchemas['gists.get'],
		output: EndpointOutputSchemas['gists.get'],
	},
	'gists.getRevision': {
		input: EndpointInputSchemas['gists.getRevision'],
		output: EndpointOutputSchemas['gists.getRevision'],
	},
	'gists.create': {
		input: EndpointInputSchemas['gists.create'],
		output: EndpointOutputSchemas['gists.create'],
	},
	'gists.update': {
		input: EndpointInputSchemas['gists.update'],
		output: EndpointOutputSchemas['gists.update'],
	},
	'gists.delete': {
		input: EndpointInputSchemas['gists.delete'],
		output: EndpointOutputSchemas['gists.delete'],
	},
	'gists.listCommits': {
		input: EndpointInputSchemas['gists.listCommits'],
		output: EndpointOutputSchemas['gists.listCommits'],
	},
	'gists.fork': {
		input: EndpointInputSchemas['gists.fork'],
		output: EndpointOutputSchemas['gists.fork'],
	},
	'gists.listForks': {
		input: EndpointInputSchemas['gists.listForks'],
		output: EndpointOutputSchemas['gists.listForks'],
	},
	'gists.checkStar': {
		input: EndpointInputSchemas['gists.checkStar'],
		output: EndpointOutputSchemas['gists.checkStar'],
	},
	'gists.star': {
		input: EndpointInputSchemas['gists.star'],
		output: EndpointOutputSchemas['gists.star'],
	},
	'gists.unstar': {
		input: EndpointInputSchemas['gists.unstar'],
		output: EndpointOutputSchemas['gists.unstar'],
	},
	'comments.list': {
		input: EndpointInputSchemas['comments.list'],
		output: EndpointOutputSchemas['comments.list'],
	},
	'comments.create': {
		input: EndpointInputSchemas['comments.create'],
		output: EndpointOutputSchemas['comments.create'],
	},
	'comments.get': {
		input: EndpointInputSchemas['comments.get'],
		output: EndpointOutputSchemas['comments.get'],
	},
	'comments.update': {
		input: EndpointInputSchemas['comments.update'],
		output: EndpointOutputSchemas['comments.update'],
	},
	'comments.delete': {
		input: EndpointInputSchemas['comments.delete'],
		output: EndpointOutputSchemas['comments.delete'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const endpointMeta = {
	'gists.list': read('List gists for the authenticated user.'),
	'gists.listPublic': read('List public gists.'),
	'gists.listStarred': read('List starred gists for the authenticated user.'),
	'gists.listForUser': read('List public gists for one user.'),
	'gists.get': read('Get one gist by id.'),
	'gists.getRevision': read('Get one gist revision.'),
	'gists.create': write('Create a gist. File contents are not stored.'),
	'gists.update': write('Update a gist. File contents are not stored.'),
	'gists.delete': destructive('Delete a gist.'),
	'gists.listCommits': read('List commits for a gist.'),
	'gists.fork': write('Fork a gist.'),
	'gists.listForks': read('List forks of a gist.'),
	'gists.checkStar': read('Check whether a gist is starred.'),
	'gists.star': write('Star a gist.'),
	'gists.unstar': destructive('Unstar a gist.'),
	'comments.list': read('List comments on a gist. Comment text is not stored.'),
	'comments.create': write(
		'Create a gist comment. Comment text is not stored.',
	),
	'comments.get': read('Get one gist comment. Comment text is not stored.'),
	'comments.update': write(
		'Update a gist comment. Comment text is not stored.',
	),
	'comments.delete': destructive('Delete a gist comment.'),
} as const satisfies RequiredPluginEndpointMeta<typeof endpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const authConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type GistPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalGistPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpointsNested>;
};

export type GistKeyBuilderContext = KeyBuilderContext<GistPluginOptions>;

export type BaseGistPlugin<T extends GistPluginOptions> = CorsairPlugin<
	'gist',
	typeof GistSchema,
	typeof endpointsNested,
	typeof webhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalGistPlugin = BaseGistPlugin<GistPluginOptions>;
export type ExternalGistPlugin<T extends GistPluginOptions> = BaseGistPlugin<T>;

export function gist<const T extends GistPluginOptions>(
	incomingOptions: GistPluginOptions & T = {} as GistPluginOptions & T,
): ExternalGistPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'gist',
		authConfig,
		schema: GistSchema,
		options,
		hooks: options.hooks,
		endpoints: endpointsNested,
		webhooks: webhooksNested,
		endpointMeta,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: GistKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('gist', 'api_key');
				return key;
			}
			if (source === 'endpoint') throw new AuthMissingError('gist', 'api_key');
			return '';
		},
	} satisfies InternalGistPlugin;
}
