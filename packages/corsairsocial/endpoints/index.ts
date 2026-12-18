import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { getCorsairSocial } from '../client';
import type { CorsairSocialContext } from '../index';
import type {
	CONTACT_PLATFORMS,
	CorsairSocialEndpointInputs,
	CorsairSocialEndpointOutputs,
	POST_PLATFORMS,
	POSTS_PLATFORMS,
	PROFILE_PLATFORMS,
	SEARCH_PLATFORMS,
} from './types';
import {
	creatorsFindEmailsInput,
	creatorsFindSocialProfilesInput,
	creatorsPostsInput,
	creatorsProfileInput,
	creatorsSearchInput,
	postsGetInput,
} from './types';

type Endpoint<Id extends keyof CorsairSocialEndpointOutputs> = CorsairEndpoint<
	CorsairSocialContext,
	CorsairSocialEndpointInputs[Id],
	CorsairSocialEndpointOutputs[Id]
>;

/** A provider route for one platform: its path, the query field the input goes in, and how it pages. */
type Route = {
	path: string;
	field: string;
	/** The query parameter that takes the next page's cursor; absent where the route has one page. */
	cursorParam?: string;
	/** The result field that holds the next page's cursor. */
	cursorField?: string;
	/** Fixed query parameters. */
	fixed?: Record<string, string>;
};

const PROFILE_ROUTES: Record<(typeof PROFILE_PLATFORMS)[number], Route> = {
	tiktok: { path: '/v1/tiktok/profile', field: 'handle' },
	instagram: { path: '/v1/instagram/profile', field: 'handle' },
	youtube: { path: '/v1/youtube/channel', field: 'handle' },
	twitter: { path: '/v1/twitter/profile', field: 'handle' },
	threads: { path: '/v1/threads/profile', field: 'handle' },
	bluesky: { path: '/v1/bluesky/profile', field: 'handle' },
	twitch: { path: '/v1/twitch/profile', field: 'handle' },
};

const POSTS_ROUTES: Record<(typeof POSTS_PLATFORMS)[number], Route> = {
	tiktok: {
		path: '/v3/tiktok/profile/videos',
		field: 'handle',
		cursorParam: 'max_cursor',
		cursorField: 'max_cursor',
	},
	instagram: {
		path: '/v2/instagram/user/posts',
		field: 'handle',
		cursorParam: 'next_max_id',
		cursorField: 'next_max_id',
	},
	youtube: {
		path: '/v1/youtube/channel-videos',
		field: 'handle',
		cursorParam: 'continuationToken',
		cursorField: 'continuationToken',
	},
	twitter: { path: '/v1/twitter/user-tweets', field: 'handle' },
	threads: { path: '/v1/threads/user/posts', field: 'handle' },
	bluesky: { path: '/v1/bluesky/user/posts', field: 'handle' },
};

const SEARCH_ROUTES: Record<(typeof SEARCH_PLATFORMS)[number], Route> = {
	tiktok: {
		path: '/v1/tiktok/search/users',
		field: 'query',
		cursorParam: 'cursor',
		cursorField: 'cursor',
	},
	instagram: { path: '/v1/instagram/search/profiles', field: 'query' },
	youtube: {
		path: '/v1/youtube/search',
		field: 'query',
		cursorParam: 'continuationToken',
		cursorField: 'continuationToken',
		fixed: { type: 'channels' },
	},
	threads: { path: '/v1/threads/search/users', field: 'query' },
};

/** The next page's cursor, as a string (some routes answer with a number), or null when there is none. */
function nextCursor(
	route: Route,
	data: Record<string, unknown>,
): string | null {
	if (!route.cursorField) return null;
	if (data.has_more === false || data.more_available === false) return null;
	const value = data[route.cursorField];
	if (typeof value === 'string' && value) return value;
	if (typeof value === 'number' && Number.isFinite(value) && value !== 0)
		return String(value);
	return null;
}

async function read(
	ctx: CorsairSocialContext,
	route: Route,
	value: string,
	cursor?: string,
) {
	return getCorsairSocial(ctx.key, route.path, {
		...route.fixed,
		[route.field]: value,
		...(cursor && route.cursorParam ? { [route.cursorParam]: cursor } : {}),
	});
}

// Handles and queries are logged without their values.
const log = (ctx: CorsairSocialContext, id: string) =>
	logEventFromContext(ctx, `corsairsocial.${id}`, {}, 'completed');

export const creators_profile: Endpoint<'creators.profile'> = async (
	ctx,
	input,
) => {
	const args = creatorsProfileInput.parse(input);
	const { body: profile, units } = await read(
		ctx,
		PROFILE_ROUTES[args.platform],
		args.handle,
	);
	await log(ctx, 'creators.profile');
	return { platform: args.platform, profile, usage: { units } };
};

export const creators_posts: Endpoint<'creators.posts'> = async (
	ctx,
	input,
) => {
	const args = creatorsPostsInput.parse(input);
	const route = POSTS_ROUTES[args.platform];
	const { body: result, units } = await read(
		ctx,
		route,
		args.handle,
		args.cursor,
	);
	await log(ctx, 'creators.posts');
	return {
		platform: args.platform,
		result,
		cursor: nextCursor(route, result),
		usage: { units },
	};
};

export const creators_search: Endpoint<'creators.search'> = async (
	ctx,
	input,
) => {
	const args = creatorsSearchInput.parse(input);
	const route = SEARCH_ROUTES[args.platform];
	const { body: result, units } = await read(
		ctx,
		route,
		args.query,
		args.cursor,
	);
	await log(ctx, 'creators.search');
	return {
		platform: args.platform,
		result,
		cursor: nextCursor(route, result),
		usage: { units },
	};
};

async function contactLookup(
	ctx: CorsairSocialContext,
	path: string,
	platform: (typeof CONTACT_PLATFORMS)[number],
	handle: string,
) {
	return getCorsairSocial(ctx.key, path, { platform, handle });
}

export const creators_findEmails: Endpoint<'creators.findEmails'> = async (
	ctx,
	input,
) => {
	const args = creatorsFindEmailsInput.parse(input);
	const { body: result, units } = await contactLookup(
		ctx,
		'/v1/find-creator-emails',
		args.platform,
		args.handle,
	);
	await log(ctx, 'creators.findEmails');
	return { platform: args.platform, result, usage: { units } };
};

export const creators_findSocialProfiles: Endpoint<
	'creators.findSocialProfiles'
> = async (ctx, input) => {
	const args = creatorsFindSocialProfilesInput.parse(input);
	const { body: result, units } = await contactLookup(
		ctx,
		'/v1/find-social-profiles',
		args.platform,
		args.handle,
	);
	await log(ctx, 'creators.findSocialProfiles');
	return { platform: args.platform, result, usage: { units } };
};

const POST_ROUTES: Record<
	(typeof POST_PLATFORMS)[number],
	{ hosts: RegExp; path: string }
> = {
	tiktok: { hosts: /(^|\.)tiktok\.com$/, path: '/v2/tiktok/video' },
	instagram: { hosts: /(^|\.)instagram\.com$/, path: '/v1/instagram/post' },
	youtube: {
		hosts: /(^|\.)(youtube\.com|youtu\.be)$/,
		path: '/v1/youtube/video',
	},
	twitter: { hosts: /(^|\.)(x\.com|twitter\.com)$/, path: '/v1/twitter/tweet' },
	threads: { hosts: /(^|\.)threads\.(net|com)$/, path: '/v1/threads/post' },
};

/** The platform a post link is on, by its host. */
export function platformOfUrl(
	url: string,
): (typeof POST_PLATFORMS)[number] | null {
	const host = new URL(url).hostname.toLowerCase();
	for (const [platform, route] of Object.entries(POST_ROUTES)) {
		if (route.hosts.test(host))
			return platform as (typeof POST_PLATFORMS)[number];
	}
	return null;
}

export const posts_get: Endpoint<'posts.get'> = async (ctx, input) => {
	const args = postsGetInput.parse(input);
	const platform = platformOfUrl(args.url);
	if (!platform) {
		throw new Error(
			'corsairsocial: posts.get takes a TikTok, Instagram, YouTube, X or Threads link.',
		);
	}
	const { body: post, units } = await getCorsairSocial(
		ctx.key,
		POST_ROUTES[platform].path,
		{
			url: args.url,
		},
	);
	await log(ctx, 'posts.get');
	return { platform, post, usage: { units } };
};
