import type {
	BindEndpoints,
	CorsairEndpoint,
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
import { Account, Drafts, Jobs, Posts, SocialSets } from './endpoints';
import type {
	SupabirdEndpointInputs,
	SupabirdEndpointOutputs,
} from './endpoints/types';
import {
	SupabirdEndpointInputSchemas,
	SupabirdEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SupabirdSchema } from './schema';

export type SupabirdPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A SupaBird API key, from Profile > API & Apps. */
	key?: string;
	hooks?: InternalSupabirdPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof supabirdEndpointsNested>;
};

export type SupabirdContext = CorsairPluginContext<
	typeof SupabirdSchema,
	SupabirdPluginOptions
>;

export type SupabirdBoundEndpoints = BindEndpoints<
	typeof supabirdEndpointsNested
>;

type SupabirdEndpoint<K extends keyof SupabirdEndpointOutputs> =
	CorsairEndpoint<
		SupabirdContext,
		SupabirdEndpointInputs[K],
		SupabirdEndpointOutputs[K]
	>;

export type SupabirdEndpoints = {
	accountGet: SupabirdEndpoint<'accountGet'>;
	socialSetsList: SupabirdEndpoint<'socialSetsList'>;
	postsListScheduled: SupabirdEndpoint<'postsListScheduled'>;
	postsListPublished: SupabirdEndpoint<'postsListPublished'>;
	postsGet: SupabirdEndpoint<'postsGet'>;
	postsSchedule: SupabirdEndpoint<'postsSchedule'>;
	postsUnschedule: SupabirdEndpoint<'postsUnschedule'>;
	draftsList: SupabirdEndpoint<'draftsList'>;
	draftsCreate: SupabirdEndpoint<'draftsCreate'>;
	draftsSchedule: SupabirdEndpoint<'draftsSchedule'>;
	jobsGet: SupabirdEndpoint<'jobsGet'>;
};

const supabirdEndpointsNested = {
	account: Account,
	socialSets: SocialSets,
	posts: Posts,
	drafts: Drafts,
	jobs: Jobs,
} as const;

export const supabirdEndpointSchemas = {
	'account.get': {
		input: SupabirdEndpointInputSchemas.accountGet,
		output: SupabirdEndpointOutputSchemas.accountGet,
	},
	'socialSets.list': {
		input: SupabirdEndpointInputSchemas.socialSetsList,
		output: SupabirdEndpointOutputSchemas.socialSetsList,
	},
	'posts.listScheduled': {
		input: SupabirdEndpointInputSchemas.postsListScheduled,
		output: SupabirdEndpointOutputSchemas.postsListScheduled,
	},
	'posts.listPublished': {
		input: SupabirdEndpointInputSchemas.postsListPublished,
		output: SupabirdEndpointOutputSchemas.postsListPublished,
	},
	'posts.get': {
		input: SupabirdEndpointInputSchemas.postsGet,
		output: SupabirdEndpointOutputSchemas.postsGet,
	},
	'posts.schedule': {
		input: SupabirdEndpointInputSchemas.postsSchedule,
		output: SupabirdEndpointOutputSchemas.postsSchedule,
	},
	'posts.unschedule': {
		input: SupabirdEndpointInputSchemas.postsUnschedule,
		output: SupabirdEndpointOutputSchemas.postsUnschedule,
	},
	'drafts.list': {
		input: SupabirdEndpointInputSchemas.draftsList,
		output: SupabirdEndpointOutputSchemas.draftsList,
	},
	'drafts.create': {
		input: SupabirdEndpointInputSchemas.draftsCreate,
		output: SupabirdEndpointOutputSchemas.draftsCreate,
	},
	'drafts.schedule': {
		input: SupabirdEndpointInputSchemas.draftsSchedule,
		output: SupabirdEndpointOutputSchemas.draftsSchedule,
	},
	'jobs.get': {
		input: SupabirdEndpointInputSchemas.jobsGet,
		output: SupabirdEndpointOutputSchemas.jobsGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof supabirdEndpointsNested
>;

const supabirdEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Check the connection: the SupaBird account behind the API key.',
	},
	'socialSets.list': {
		riskLevel: 'read',
		description: 'List social sets and the social accounts connected to each.',
	},
	'posts.listScheduled': {
		riskLevel: 'read',
		description: 'List posts waiting to be published.',
	},
	'posts.listPublished': {
		riskLevel: 'read',
		description: 'List published posts with their public URLs.',
	},
	'posts.get': {
		riskLevel: 'read',
		description:
			'Get one post with its status and its public URL on every network.',
	},
	'posts.schedule': {
		riskLevel: 'destructive',
		description:
			'Schedule a new post to be published publicly at a time or the next free slot. Use drafts.create unless the user asked to schedule. A long call returns a job_id for jobs.get.',
	},
	'posts.unschedule': {
		riskLevel: 'write',
		description:
			'Cancel a scheduled post. A post that has not gone out moves back to drafts; a scheduled repost is cancelled.',
	},
	'drafts.list': {
		riskLevel: 'read',
		description: 'List drafts that are not scheduled.',
	},
	'drafts.create': {
		riskLevel: 'write',
		description: 'Save a draft. Nothing is published or scheduled.',
	},
	'drafts.schedule': {
		riskLevel: 'destructive',
		description:
			'Schedule an existing draft to be published publicly, on the networks saved with it unless networks is given. A long call returns a job_id for jobs.get.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Check a job that a scheduling call returned. Jobs are kept for one hour.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof supabirdEndpointsNested>;

export const supabirdAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseSupabirdPlugin<T extends SupabirdPluginOptions> = CorsairPlugin<
	'supabird',
	typeof SupabirdSchema,
	typeof supabirdEndpointsNested,
	{},
	T,
	'api_key'
>;

export type InternalSupabirdPlugin = BaseSupabirdPlugin<SupabirdPluginOptions>;

export type ExternalSupabirdPlugin<T extends SupabirdPluginOptions> =
	BaseSupabirdPlugin<T>;

export function supabird<const T extends SupabirdPluginOptions>(
	incomingOptions: SupabirdPluginOptions & T = {} as SupabirdPluginOptions & T,
): ExternalSupabirdPlugin<T> {
	const options = { ...incomingOptions, authType: 'api_key' as const };
	return {
		id: 'supabird',
		authConfig: supabirdAuthConfig,
		schema: SupabirdSchema,
		options,
		hooks: options.hooks,
		endpoints: supabirdEndpointsNested,
		webhooks: {},
		endpointMeta: supabirdEndpointMeta,
		endpointSchemas: supabirdEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<SupabirdPluginOptions>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			// The configured key belongs to the default login. Another tenant, or an
			// account named in the call, uses its own stored key or none.
			const isDefaultLogin =
				ctx.tenantId === 'default' && !ctx.hasExplicitAccount;
			// Without a database there is no key manager.
			const key =
				(isDefaultLogin && options.key) || (await ctx.keys?.get_api_key());
			if (!key) throw new AuthMissingError('supabird', 'api_key');
			return key;
		},
	} satisfies InternalSupabirdPlugin;
}

export type {
	SupabirdEndpointInputs,
	SupabirdEndpointOutputs,
} from './endpoints/types';
