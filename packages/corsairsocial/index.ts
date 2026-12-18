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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import {
	creators_findEmails,
	creators_findSocialProfiles,
	creators_posts,
	creators_profile,
	creators_search,
	posts_get,
} from './endpoints';
import * as schemas from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CorsairSocialSchema } from './schema';

export type CorsairSocialPluginOptions = {
	/**
	 * Corsair Social is a Corsair product: every call runs on Corsair's own data account and is billed in Corsair
	 * credits, so `managed_pricing` is its only auth type and there is no key to pass.
	 */
	authType?: PickAuth<'managed_pricing'>;
	hooks?: InternalCorsairSocialPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof corsairSocialEndpointsNested>;
};

export type CorsairSocialContext = CorsairPluginContext<
	typeof CorsairSocialSchema,
	CorsairSocialPluginOptions
>;

export type CorsairSocialKeyBuilderContext =
	KeyBuilderContext<CorsairSocialPluginOptions>;

const corsairSocialEndpointsNested = {
	creators: {
		profile: creators_profile,
		posts: creators_posts,
		search: creators_search,
		findEmails: creators_findEmails,
		findSocialProfiles: creators_findSocialProfiles,
	},
	posts: {
		get: posts_get,
	},
} as const;

export type CorsairSocialBoundEndpoints = BindEndpoints<
	typeof corsairSocialEndpointsNested
>;

export const corsairSocialEndpointSchemas = {
	'creators.profile': {
		input: schemas.creatorsProfileInput,
		output: schemas.creatorsProfileOutput,
	},
	'creators.posts': {
		input: schemas.creatorsPostsInput,
		output: schemas.creatorsPostsOutput,
	},
	'creators.search': {
		input: schemas.creatorsSearchInput,
		output: schemas.creatorsSearchOutput,
	},
	'creators.findEmails': {
		input: schemas.creatorsFindEmailsInput,
		output: schemas.creatorsFindEmailsOutput,
	},
	'creators.findSocialProfiles': {
		input: schemas.creatorsFindSocialProfilesInput,
		output: schemas.creatorsFindSocialProfilesOutput,
	},
	'posts.get': { input: schemas.postsGetInput, output: schemas.postsGetOutput },
} as const satisfies RequiredPluginEndpointSchemas<
	typeof corsairSocialEndpointsNested
>;

// Each call spends credits and changes nothing, so each is a metered `read` (R8).
const corsairSocialEndpointMeta = {
	'creators.profile': {
		riskLevel: 'read',
		description:
			"A creator's public profile on TikTok, Instagram, YouTube, X, Threads, Bluesky or Twitch: bio, follower counts, links",
	},
	'creators.posts': {
		riskLevel: 'read',
		description:
			"A creator's recent posts or videos with their stats, a page at a time",
	},
	'creators.search': {
		riskLevel: 'read',
		description:
			'Find creator accounts on TikTok, Instagram, YouTube or Threads by name, handle or topic',
	},
	'creators.findEmails': {
		riskLevel: 'read',
		description:
			'Publicly listed contact emails for a creator, from their bios, link-in-bio pages and website',
	},
	'creators.findSocialProfiles': {
		riskLevel: 'read',
		description:
			"A creator's accounts on other platforms, from links they publish themselves",
	},
	'posts.get': {
		riskLevel: 'read',
		description: 'One post, video or tweet from its link, with its stats',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof corsairSocialEndpointsNested
>;

export const corsairSocialAuthConfig = {
	managed_pricing: {},
} as const satisfies PluginAuthConfig;

// Short-lived keys Hub mints for Corsair's account, one per metered operation, cached until they expire.
const corsairSocialManagedPricingCache = createManagedPricingCredentialCache();

const defaultAuthType = 'managed_pricing' as const;

export type BaseCorsairSocialPlugin<T extends CorsairSocialPluginOptions> =
	CorsairPlugin<
		'corsairsocial',
		typeof CorsairSocialSchema,
		typeof corsairSocialEndpointsNested,
		Record<string, never>,
		T,
		typeof defaultAuthType,
		typeof corsairSocialAuthConfig
	>;

export type InternalCorsairSocialPlugin =
	BaseCorsairSocialPlugin<CorsairSocialPluginOptions>;

export type ExternalCorsairSocialPlugin<T extends CorsairSocialPluginOptions> =
	BaseCorsairSocialPlugin<T>;

export function corsairsocial<const T extends CorsairSocialPluginOptions>(
	// Safe: every CorsairSocialPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CorsairSocialPluginOptions &
		T = {} as CorsairSocialPluginOptions & T,
): ExternalCorsairSocialPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	const { DEFAULT, ...specificHandlers } = {
		...errorHandlers,
		...options.errorHandlers,
	};
	return {
		id: 'corsairsocial',
		authConfig: corsairSocialAuthConfig,
		schema: CorsairSocialSchema,
		options,
		hooks: options.hooks,
		endpoints: corsairSocialEndpointsNested,
		webhooks: {},
		endpointMeta: corsairSocialEndpointMeta,
		endpointSchemas: corsairSocialEndpointSchemas,
		webhookSchemas: {},
		pluginWebhookMatcher: () => false,
		// DEFAULT matches everything, so it goes last, after any handler a caller adds.
		errorHandlers: { ...specificHandlers, DEFAULT },
		keyBuilder: async (ctx: CorsairSocialKeyBuilderContext, source) => {
			// The plugin has no webhooks.
			if (source !== 'endpoint') return '';
			return resolveManagedPricingApiKey(ctx, {
				plugin: 'corsairsocial',
				cache: corsairSocialManagedPricingCache,
				operation: ctx.meteredOperationId,
			});
		},
	} satisfies InternalCorsairSocialPlugin;
}

export * from './endpoints/types';
