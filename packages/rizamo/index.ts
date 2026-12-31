import type {
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Accounts, Analytics, Media, Posts, Profiles } from './endpoints';
import type {
	RizamoEndpointInputs,
	RizamoEndpointOutputs,
} from './endpoints/types';
import {
	RizamoEndpointInputSchemas,
	RizamoEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { RizamoSchema } from './schema';
import {
	matchRizamoWebhook,
	rizamoWebhookContract,
	rizamoWebhookSchemas,
	rizamoWebhooks,
} from './webhooks';

export type RizamoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An API key (`rz_live_…`) for the default tenant. Without it, and for every other tenant, the stored one is used. */
	key?: string;
	/** The signing secret (`whsec_…`) of the webhook endpoint in Rizamo, for the default tenant. Without it, and for every other tenant, the stored webhook signature is used. */
	webhookSecret?: string;
	hooks?: InternalRizamoPlugin['hooks'];
	webhookHooks?: InternalRizamoPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof rizamoEndpointsNested>;
};

export type RizamoContext = CorsairPluginContext<
	typeof RizamoSchema,
	RizamoPluginOptions
>;

export type RizamoKeyBuilderContext = KeyBuilderContext<RizamoPluginOptions>;

export type RizamoBoundEndpoints = BindEndpoints<typeof rizamoEndpointsNested>;

export type RizamoBoundWebhooks = BindWebhooks<typeof rizamoWebhooks>;

export type RizamoEndpoints = {
	[K in keyof RizamoEndpointOutputs]: CorsairEndpoint<
		RizamoContext,
		RizamoEndpointInputs[K],
		RizamoEndpointOutputs[K]
	>;
};

const rizamoEndpointsNested = {
	profiles: {
		list: Profiles.list,
		getQueue: Profiles.getQueue,
	},
	accounts: {
		list: Accounts.list,
		getTiktokCreatorInfo: Accounts.getTiktokCreatorInfo,
		listDiscordChannels: Accounts.listDiscordChannels,
	},
	media: {
		create: Media.create,
		get: Media.get,
	},
	posts: {
		list: Posts.list,
		get: Posts.get,
		validate: Posts.validate,
		create: Posts.create,
		update: Posts.update,
		publish: Posts.publish,
		delete: Posts.remove,
	},
	analytics: {
		getOverview: Analytics.getOverview,
		listPosts: Analytics.listPosts,
	},
} as const;

const schemasOf = <K extends keyof RizamoEndpointOutputs>(name: K) => ({
	input: RizamoEndpointInputSchemas[name],
	output: RizamoEndpointOutputSchemas[name],
});

export const rizamoEndpointSchemas = {
	'profiles.list': schemasOf('profilesList'),
	'profiles.getQueue': schemasOf('profilesGetQueue'),
	'accounts.list': schemasOf('accountsList'),
	'accounts.getTiktokCreatorInfo': schemasOf('accountsGetTiktokCreatorInfo'),
	'accounts.listDiscordChannels': schemasOf('accountsListDiscordChannels'),
	'media.create': schemasOf('mediaCreate'),
	'media.get': schemasOf('mediaGet'),
	'posts.list': schemasOf('postsList'),
	'posts.get': schemasOf('postsGet'),
	'posts.validate': schemasOf('postsValidate'),
	'posts.create': schemasOf('postsCreate'),
	'posts.update': schemasOf('postsUpdate'),
	'posts.publish': schemasOf('postsPublish'),
	'posts.delete': schemasOf('postsDelete'),
	'analytics.getOverview': schemasOf('analyticsGetOverview'),
	'analytics.listPosts': schemasOf('analyticsListPosts'),
} as const satisfies RequiredPluginEndpointSchemas<
	typeof rizamoEndpointsNested
>;

export const rizamoEndpointMeta = {
	'profiles.list': {
		riskLevel: 'read',
		description:
			'List the profiles: one per brand or client, each with its own accounts, queue and time zone.',
	},
	'profiles.getQueue': {
		riskLevel: 'read',
		description:
			"Read a profile's weekly posting times, its next free ones and the posts already queued.",
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'List the connected social accounts, with the network, status and post formats of each.',
	},
	'accounts.getTiktokCreatorInfo': {
		riskLevel: 'read',
		description:
			'Read what a TikTok account allows. TikTok wants the person to choose who sees the post and whether to allow comments, Duet and Stitch before every post.',
	},
	'accounts.listDiscordChannels': {
		riskLevel: 'read',
		description:
			"List a Discord account's channels and whether a post can go to each. A Discord post names one in `options.discord.channelId`.",
	},
	'media.create': {
		riskLevel: 'write',
		description:
			'Add an image, video or PDF to put on a post, from a public link or as an upload. Files no post uses are deleted after 7 days.',
	},
	'media.get': {
		riskLevel: 'read',
		description: 'Read a file and whether it is ready to go on a post.',
	},
	'posts.list': {
		riskLevel: 'read',
		description:
			'List posts by status, profile, account, time or text, a page at a time.',
	},
	'posts.get': {
		riskLevel: 'read',
		description:
			'Read a post with the status, link and error of each account it goes to.',
	},
	'posts.validate': {
		riskLevel: 'read',
		description:
			'Check a post against the rules of every network it goes to, without creating it.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		description:
			'Create a post for one or more accounts: a draft, or scheduled for a time or the next free time in the queue. A scheduled post publishes on its own. An X post is paid from the prepaid balance.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		description:
			'Change a post, schedule a draft or move a scheduled post back to draft. With `applyToPublished` it also edits posts already live.',
	},
	'posts.publish': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Publish a post now, to every account where it is not live yet. Networks work in the background: follow it with `posts.get`.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a post, and take it off the networks that allow it. Rizamo keeps its copy for 30 days, but what left a network does not come back.',
	},
	'analytics.getOverview': {
		riskLevel: 'read',
		description:
			'Read views, reach, engagements and followers for a period against the one before, by day and by network, with the top posts.',
	},
	'analytics.listPosts': {
		riskLevel: 'read',
		description:
			'List how each post of a period did, sorted by views, reach, engagements, engagement rate or date.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof rizamoEndpointsNested>;

const defaultAuthType = 'api_key' as const;

export type BaseRizamoPlugin<T extends RizamoPluginOptions> = CorsairPlugin<
	'rizamo',
	typeof RizamoSchema,
	typeof rizamoEndpointsNested,
	typeof rizamoWebhooks,
	T,
	typeof defaultAuthType
>;

export type InternalRizamoPlugin = BaseRizamoPlugin<RizamoPluginOptions>;

export type ExternalRizamoPlugin<T extends RizamoPluginOptions> =
	BaseRizamoPlugin<T>;

export function rizamo<const T extends RizamoPluginOptions>(
	incomingOptions: RizamoPluginOptions & T = {} as RizamoPluginOptions & T,
): ExternalRizamoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'rizamo',
		schema: RizamoSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: rizamoEndpointsNested,
		webhooks: rizamoWebhooks,
		endpointMeta: rizamoEndpointMeta,
		endpointSchemas: rizamoEndpointSchemas,
		webhookSchemas: rizamoWebhookSchemas satisfies RequiredPluginWebhookSchemas<
			typeof rizamoWebhooks
		>,
		webhookContract: rizamoWebhookContract,
		pluginWebhookMatcher: matchRizamoWebhook,
		// A delivery names no team, so with several tenants its URL has to (`?tenantId=`).
		pluginTenantWebhookMatcher: () => null,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: RizamoKeyBuilderContext, source) => {
			// The options hold one login: the default tenant's. Another tenant, or an
			// account named in the call, uses what is stored for it or nothing.
			const own =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				return (
					(own && options.webhookSecret) ||
					(await ctx.keys?.get_webhook_signature()) ||
					''
				);
			}
			// Without a database there is no key manager.
			const key = (own && options.key) || (await ctx.keys?.get_api_key());
			if (!key) throw new AuthMissingError('rizamo', 'api_key');
			return key;
		},
	} satisfies InternalRizamoPlugin;
}

export type {
	RizamoEndpointInputs,
	RizamoEndpointOutputs,
} from './endpoints/types';
export type {
	RizamoAccount,
	RizamoPost,
	RizamoProfile,
} from './schema/database';
export type {
	PostFailedEvent,
	PostPublishedEvent,
	WebhookTestEvent,
} from './webhooks';
export { verifyRizamoSignature } from './webhooks';
