// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Page = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
};
export type RedditInputs = {
	'reddit.getPost': {
		url: string;
	};
	'reddit.getPostTranscript': {
		url: string;
		language?: string;
	};
	'reddit.getSubreddit': {
		subreddit?: string;
		url?: string;
	};
	'reddit.listPostComments': {
		url: string;
		cursor?: string;
		trim?: boolean;
		labels?: boolean;
	};
	'reddit.listSubredditPosts': {
		subreddit: string;
		sort?: 'best' | 'hot' | 'new' | 'top' | 'rising';
		timeframe?: 'all' | 'day' | 'week' | 'month' | 'year';
		cursor?: string;
		labels?: boolean;
	};
	'reddit.search': {
		query: string;
		type?: 'posts' | 'comments';
		sortBy?: 'relevance' | 'new' | 'top' | 'comment-count';
		timeframe?: 'all' | 'day' | 'week' | 'month' | 'year';
		cursor?: string;
		trim?: boolean;
		labels?: boolean;
	};
	'reddit.searchSubreddit': {
		subreddit: string;
		query?: string;
		sort?: 'relevance' | 'hot' | 'top' | 'new' | 'comments';
		timeframe?: 'all' | 'year' | 'month' | 'week' | 'day' | 'hour';
		cursor?: string;
	};
};
export type RedditOutputs = {
	'reddit.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			id?: string | null;
			fullId?: string | null;
			title?: string | null;
			text?: string | null;
			url?: string | null;
			permalink?: string | null;
			subreddit?: string | null;
			subredditNamePrefixed?: string | null;
			author?: string | null;
			subredditSubscribers?: number | null;
			score?: number | null;
			upvoteRatio?: number | null;
			commentCount?: number | null;
			awardCount?: number | null;
			createdAt?: string | null;
			isVideo?: boolean | null;
			archived?: boolean | null;
			locked?: boolean | null;
			over18?: boolean | null;
			spoiler?: boolean | null;
		} | null;
	}>;
	'reddit.getPostTranscript': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'lookup_failed'
			| (string & {})
			| null;
		post?: {
			id?: string | null;
			url?: string | null;
			videoId?: string | null;
		} | null;
		transcript?: {
			plainText?: string | null;
			language?: string | null;
			segments?: Array<{
				text?: string | null;
				startMs?: number | null;
				endMs?: number | null;
			}> | null;
		} | null;
	}>;
	'reddit.getSubreddit': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		subreddit?: {
			platform?: 'reddit' | (string & {}) | null;
			name?: string | null;
			subredditId?: string | null;
			url?: string | null;
			description?: string | null;
			rules?: string | null;
			iconUrl?: string | null;
			bannerUrl?: string | null;
			advertiserCategory?: string | null;
			submitText?: string | null;
			createdAt?: string | null;
		} | null;
		metrics?: {
			subscribers?: number | null;
			weeklyActiveUsers?: number | null;
			weeklyContributions?: number | null;
		} | null;
	}>;
	'reddit.listPostComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			id?: string | null;
			title?: string | null;
			text?: string | null;
			url?: string | null;
			permalink?: string | null;
			subreddit?: string | null;
			subredditNamePrefixed?: string | null;
			author?: string | null;
			score?: number | null;
			upvoteRatio?: number | null;
			commentCount?: number | null;
			createdAt?: string | null;
			over18?: boolean | null;
			locked?: boolean | null;
			stickied?: boolean | null;
		} | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
		comments?: Array<{
			id?: string | null;
			url?: string | null;
			permalink?: string | null;
			parentId?: string | null;
			author?: string | null;
			text?: string | null;
			renderedHtml?: string | null;
			score?: number | null;
			upvotes?: number | null;
			createdAt?: string | null;
			depth?: number | null;
			isSubmitter?: boolean | null;
			stickied?: boolean | null;
			locked?: boolean | null;
			distinguished?: string | null;
			replies?: {
				items?: Array<{
					id?: string | null;
					url?: string | null;
					permalink?: string | null;
					parentId?: string | null;
					author?: string | null;
					text?: string | null;
					renderedHtml?: string | null;
					score?: number | null;
					upvotes?: number | null;
					createdAt?: string | null;
					depth?: number | null;
					isSubmitter?: boolean | null;
					stickied?: boolean | null;
					locked?: boolean | null;
					distinguished?: string | null;
					replies?: {
						items?: Array<unknown> | null;
						page?: {
							nextCursor?: string | null;
							hasMore?: boolean | null;
						} | null;
					} | null;
				}> | null;
				page?: {
					nextCursor?: string | null;
					hasMore?: boolean | null;
				} | null;
			} | null;
			labels?: Label | null;
		}> | null;
	}>;
	'reddit.listSubredditPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		posts?: Array<{
			id?: string | null;
			fullId?: string | null;
			subreddit?: string | null;
			title?: string | null;
			text?: string | null;
			author?: {
				username?: string | null;
				id?: string | null;
			} | null;
			url?: string | null;
			permalinkUrl?: string | null;
			publishedAt?: string | null;
			metrics?: {
				score?: number | null;
				upvotes?: number | null;
				upvoteRatio?: number | null;
				commentCount?: number | null;
				crosspostCount?: number | null;
				subredditSubscribers?: number | null;
			} | null;
			flags?: {
				isVideo?: boolean | null;
				isPinned?: boolean | null;
				isLocked?: boolean | null;
				isSpoiler?: boolean | null;
				isOver18?: boolean | null;
				isOriginalContent?: boolean | null;
			} | null;
			flair?: string | null;
			postType?: string | null;
			domain?: string | null;
			labels?: Label | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'reddit.search': SocialfetchResult<{
		query?: string | null;
		posts?: Array<{
			id?: string | null;
			name?: string | null;
			title?: string | null;
			author?: string | null;
			subreddit?: string | null;
			subredditPrefixedName?: string | null;
			url?: string | null;
			permalink?: string | null;
			bodyText?: string | null;
			score?: number | null;
			upvotes?: number | null;
			upvoteRatio?: number | null;
			commentCount?: number | null;
			createdAt?: string | null;
			isVideo?: boolean | null;
			subredditSubscriberCount?: number | null;
			labels?: Label | null;
		}> | null;
		comments?: Array<{
			id?: string | null;
			url?: string | null;
			permalink?: string | null;
			parentId?: string | null;
			author?: string | null;
			text?: string | null;
			score?: number | null;
			createdAt?: string | null;
			subreddit?: string | null;
			post?: {
				id?: string | null;
				title?: string | null;
				url?: string | null;
				score?: number | null;
				commentCount?: number | null;
				createdAt?: string | null;
			} | null;
			labels?: Label | null;
		}> | null;
		totalResults?: number | null;
		page?: Page | null;
	}>;
	'reddit.searchSubreddit': SocialfetchResult<{
		subreddit?: string | null;
		query?: string | null;
		sort?:
			| 'relevance'
			| 'hot'
			| 'top'
			| 'new'
			| 'comments'
			| (string & {})
			| null;
		timeframe?:
			| 'all'
			| 'year'
			| 'month'
			| 'week'
			| 'day'
			| 'hour'
			| (string & {})
			| null;
		posts?: Array<{
			id?: string | null;
			postId?: string | null;
			title?: string | null;
			url?: string | null;
			permalink?: string | null;
			nsfw?: boolean | null;
			spoiler?: boolean | null;
			crosspost?: boolean | null;
			author?: {
				username?: string | null;
				id?: string | null;
			} | null;
			text?: string | null;
			subreddit?: {
				id?: string | null;
				name?: string | null;
				nsfw?: boolean | null;
				quarantined?: boolean | null;
				iconUrl?: string | null;
				bannerUrl?: string | null;
				description?: string | null;
				weeklyVisitors?: number | null;
				weeklyContributions?: number | null;
			} | null;
			metrics?: {
				votes?: number | null;
				comments?: number | null;
				upvoteRatio?: number | null;
			} | null;
			createdAt?: string | null;
			thumbnailUrl?: string | null;
			thumbnailBlurred?: boolean | null;
			position?: number | null;
			relativePosition?: number | null;
		}> | null;
		totalResults?: number | null;
		page?: Page | null;
	}>;
};
