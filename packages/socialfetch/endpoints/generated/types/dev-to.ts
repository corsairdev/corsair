// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Article = {
	id?: number | null;
	url?: string | null;
	slug?: string | null;
	title?: string | null;
	description?: string | null;
	tags?: Array<string> | null;
	language?: string | null;
	publishedAt?: string | null;
	republishedAt?: string | null;
	createdAt?: string | null;
	editedAt?: string | null;
	crosspostedAt?: string | null;
	lastCommentAt?: string | null;
	readingTimeMinutes?: number | null;
	reactionsCount?: number | null;
	commentsCount?: number | null;
	coverImage?: string | null;
	socialImage?: string | null;
	canonicalUrl?: string | null;
	seriesId?: number | null;
	communityId?: number | null;
	aiDisclosure?: string | null;
	flareTag?: {
		name?: string | null;
		backgroundColor?: string | null;
		textColor?: string | null;
	} | null;
	author?: Author | null;
	organization?: {
		name?: string | null;
		username?: string | null;
		avatarUrl?: string | null;
	} | null;
};
export type Author = {
	id?: number | null;
	username?: string | null;
	name?: string | null;
	avatarUrl?: string | null;
	websiteUrl?: string | null;
	twitterUsername?: string | null;
	githubUsername?: string | null;
};
export type Page = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
};
export type Replie = {
	id?: string | null;
	parentId?: string | null;
	depth?: number | null;
	createdAt?: string | null;
	bodyHtml?: string | null;
	aiDisclosure?: string | null;
	author?: Author | null;
};
export type User = {
	id?: number | null;
	username?: string | null;
	name?: string | null;
	bio?: string | null;
	location?: string | null;
	websiteUrl?: string | null;
	twitterUsername?: string | null;
	githubUsername?: string | null;
	joinedOn?: string | null;
	avatarUrl?: string | null;
};
export type DevToInputs = {
	'devTo.getArticle': {
		id?: number | string;
		url?: string;
	};
	'devTo.getArticleDetails': {
		id?: number | string;
		url?: string;
	};
	'devTo.getComment': {
		id: string | number;
	};
	'devTo.getOrganization': {
		username: string;
	};
	'devTo.getPodcastEpisode': {
		path: string;
	};
	'devTo.getTag': {
		name: string;
	};
	'devTo.getTrend': {
		id?: number | string;
		slug?: string;
		include?: 'articles';
		page?: number;
		limit?: number;
	};
	'devTo.getUser': {
		username?: string;
		id?: number | string;
	};
	'devTo.getUserProfile': {
		username: string;
	};
	'devTo.listArticleComments': {
		articleId?: number | string;
		podcastEpisodeId?: number | string;
		page?: number;
		limit?: number;
	};
	'devTo.listArticles': {
		sort?: 'popular' | 'latest';
		tag?: string;
		username?: string;
		top?: number;
		state?: 'fresh' | 'rising';
		seriesId?: number | string;
		page?: number;
		limit?: number;
	};
	'devTo.listCommunities': Record<string, never>;
	'devTo.listEvents': {
		type?: 'challenge' | 'live_stream' | 'takeover' | 'other';
	};
	'devTo.listFeed': {
		window?: 'home' | 'latest' | 'week' | 'month' | 'year' | 'infinity';
		page?: number;
	};
	'devTo.listOrganizationMembers': {
		username: string;
		page?: number;
		limit?: number;
	};
	'devTo.listOrganizations': {
		page?: number;
		limit?: number;
	};
	'devTo.listPodcastEpisodes': {
		podcast: string;
		page?: number;
		limit?: number;
	};
	'devTo.listTags': {
		page?: number;
		limit?: number;
	};
	'devTo.listTrends': {
		page?: number;
		limit?: number;
	};
	'devTo.listVideos': {
		page?: number;
		limit?: number;
	};
	'devTo.searchArticles': {
		query: string;
		top?: number;
		page?: number;
		limit?: number;
	};
};
export type DevToOutputs = {
	'devTo.getArticle': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		article?: {
			id?: number | null;
			url?: string | null;
			slug?: string | null;
			title?: string | null;
			description?: string | null;
			tags?: Array<string> | null;
			language?: string | null;
			publishedAt?: string | null;
			republishedAt?: string | null;
			createdAt?: string | null;
			editedAt?: string | null;
			crosspostedAt?: string | null;
			lastCommentAt?: string | null;
			readingTimeMinutes?: number | null;
			reactionsCount?: number | null;
			commentsCount?: number | null;
			coverImage?: string | null;
			socialImage?: string | null;
			canonicalUrl?: string | null;
			seriesId?: number | null;
			communityId?: number | null;
			aiDisclosure?: string | null;
			flareTag?: {
				name?: string | null;
				backgroundColor?: string | null;
				textColor?: string | null;
			} | null;
			author?: Author | null;
			organization?: {
				name?: string | null;
				username?: string | null;
				avatarUrl?: string | null;
			} | null;
			bodyHtml?: string | null;
			bodyMarkdown?: string | null;
		} | null;
	}>;
	'devTo.getArticleDetails': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		listedOnSite?: boolean | null;
		details?: {
			articleId?: number | null;
			url?: string | null;
			isPublished?: boolean | null;
			isScheduled?: boolean | null;
			coAuthorIds?: Array<number> | null;
			series?: {
				id?: number | null;
				title?: string | null;
				url?: string | null;
				partsCount?: number | null;
				parts?: Array<{
					position?: number | null;
					title?: string | null;
					url?: string | null;
				}> | null;
			} | null;
			commentsOnPage?: Array<{
				id?: string | null;
				numericId?: number | null;
				reactionsCount?: number | null;
			}> | null;
		} | null;
	}>;
	'devTo.getComment': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		comment?: {
			id?: string | null;
			parentId?: string | null;
			depth?: number | null;
			createdAt?: string | null;
			bodyHtml?: string | null;
			aiDisclosure?: string | null;
			author?: Author | null;
		} | null;
		replies?: Array<Replie> | null;
	}>;
	'devTo.getOrganization': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		organization?: {
			id?: number | null;
			username?: string | null;
			name?: string | null;
			description?: string | null;
			tagline?: string | null;
			techStack?: string | null;
			story?: string | null;
			location?: string | null;
			websiteUrl?: string | null;
			twitterUsername?: string | null;
			githubUsername?: string | null;
			avatarUrl?: string | null;
			joinedAt?: string | null;
			postsPublished?: number | null;
			memberCount?: number | null;
			isVerified?: boolean | null;
			contactEmail?: string | null;
		} | null;
	}>;
	'devTo.getPodcastEpisode': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		episode?: {
			id?: number | null;
			title?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			publishedAt?: string | null;
			audioUrl?: string | null;
			descriptionHtml?: string | null;
			podcast?: {
				slug?: string | null;
				title?: string | null;
				imageUrl?: string | null;
			} | null;
		} | null;
	}>;
	'devTo.getTag': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tag?: {
			id?: number | null;
			name?: string | null;
			summary?: string | null;
			backgroundColor?: string | null;
			textColor?: string | null;
			logoUrl?: string | null;
			guidelinesHtml?: string | null;
			aboutHtml?: string | null;
			lastPage?: number | null;
		} | null;
	}>;
	'devTo.getTrend': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		trend?: {
			id?: number | null;
			name?: string | null;
			slug?: string | null;
			description?: string | null;
			keyQuestions?: Array<string> | null;
			score?: number | null;
			articlesCount?: number | null;
			coverImage?: string | null;
			firstObservedAt?: string | null;
			lastObservedAt?: string | null;
			topArticles?: Array<{
				id?: number | null;
				title?: string | null;
				slug?: string | null;
				score?: number | null;
				publishedAt?: string | null;
			}> | null;
		} | null;
		articles?: Array<Article> | null;
		page?: Page | null;
	}>;
	'devTo.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: User | null;
	}>;
	'devTo.getUserProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		listedOnSite?: boolean | null;
		profile?: {
			id?: number | null;
			username?: string | null;
			name?: string | null;
			bio?: string | null;
			location?: string | null;
			avatarUrl?: string | null;
			joinedAt?: string | null;
			pronouns?: string | null;
			work?: string | null;
			education?: string | null;
			skills?: string | null;
			currentlyLearning?: string | null;
			currentlyHackingOn?: string | null;
			availableFor?: string | null;
			postsPublished?: number | null;
			commentsWritten?: number | null;
			tagsFollowed?: number | null;
			isSubscriber?: boolean | null;
			isCommunityCurator?: boolean | null;
			links?: Array<{
				label?: string | null;
				url?: string | null;
			}> | null;
			organizations?: Array<{
				username?: string | null;
				name?: string | null;
			}> | null;
			githubRepositories?: Array<{
				name?: string | null;
				url?: string | null;
				description?: string | null;
				language?: string | null;
				stars?: number | null;
			}> | null;
			badges?: Array<{
				title?: string | null;
				timesAwarded?: number | null;
				description?: string | null;
				imageUrl?: string | null;
			}> | null;
			pinnedPosts?: Array<{
				id?: number | null;
				title?: string | null;
				url?: string | null;
				publishedAt?: string | null;
				tags?: Array<string> | null;
				reactionsCount?: number | null;
				commentsCount?: number | null;
				readingTimeMinutes?: number | null;
			}> | null;
		} | null;
	}>;
	'devTo.listArticleComments': SocialfetchResult<{
		comments?: Array<Replie> | null;
		topLevelCount?: number | null;
		page?: Page | null;
	}>;
	'devTo.listArticles': SocialfetchResult<{
		articles?: Array<Article> | null;
		page?: Page | null;
	}>;
	'devTo.listCommunities': SocialfetchResult<{
		communities?: Array<{
			id?: number | null;
			name?: string | null;
			domain?: string | null;
			description?: string | null;
			isRoot?: boolean | null;
			logoUrl?: string | null;
			coverImageUrl?: string | null;
		}> | null;
	}>;
	'devTo.listEvents': SocialfetchResult<{
		events?: Array<{
			id?: number | null;
			title?: string | null;
			description?: string | null;
			type?: string | null;
			slug?: string | null;
			variationSlug?: string | null;
			startsAt?: string | null;
			endsAt?: string | null;
			broadcastEndedAt?: string | null;
			streamUrl?: string | null;
			chatUrl?: string | null;
			details?: string | null;
			coverImage?: string | null;
			backgroundColor?: string | null;
			tags?: Array<string> | null;
			createdAt?: string | null;
			updatedAt?: string | null;
		}> | null;
		total?: number | null;
	}>;
	'devTo.listFeed': SocialfetchResult<{
		window?: string | null;
		cards?: Array<{
			id?: number | null;
			url?: string | null;
			slug?: string | null;
			title?: string | null;
			tags?: Array<string> | null;
			publishedAt?: string | null;
			editedAt?: string | null;
			readingTimeMinutes?: number | null;
			reactionsCount?: number | null;
			commentsCount?: number | null;
			coverImage?: string | null;
			videoUrl?: string | null;
			communityId?: number | null;
			aiDisclosure?: string | null;
			isPinned?: boolean | null;
			experienceLevel?: number | null;
			experienceLevelVotes?: number | null;
			contextNote?: string | null;
			flareTag?: {
				name?: string | null;
				backgroundColor?: string | null;
				textColor?: string | null;
			} | null;
			author?: {
				id?: number | null;
				username?: string | null;
				name?: string | null;
				avatarUrl?: string | null;
				isSubscriber?: boolean | null;
				isCommunityCurator?: boolean | null;
			} | null;
			organization?: {
				name?: string | null;
				username?: string | null;
				avatarUrl?: string | null;
				id?: number | null;
			} | null;
			topComments?: Array<{
				commentId?: number | null;
				id?: string | null;
				url?: string | null;
				createdAt?: string | null;
				bodyHtml?: string | null;
				author?: {
					id?: number | null;
					username?: string | null;
					name?: string | null;
					avatarUrl?: string | null;
				} | null;
			}> | null;
		}> | null;
		page?: Page | null;
	}>;
	'devTo.listOrganizationMembers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		members?: Array<User> | null;
		page?: Page | null;
	}>;
	'devTo.listOrganizations': SocialfetchResult<{
		organizations?: Array<{
			id?: number | null;
			username?: string | null;
			name?: string | null;
			description?: string | null;
			tagline?: string | null;
			websiteUrl?: string | null;
			avatarUrl?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'devTo.listPodcastEpisodes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		episodes?: Array<{
			id?: number | null;
			title?: string | null;
			path?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			podcast?: {
				slug?: string | null;
				title?: string | null;
				imageUrl?: string | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'devTo.listTags': SocialfetchResult<{
		tags?: Array<{
			id?: number | null;
			name?: string | null;
			summary?: string | null;
			backgroundColor?: string | null;
			textColor?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'devTo.listTrends': SocialfetchResult<{
		trends?: Array<{
			id?: number | null;
			name?: string | null;
			slug?: string | null;
			description?: string | null;
			keyQuestions?: Array<string> | null;
			score?: number | null;
			articlesCount?: number | null;
			coverImage?: string | null;
			firstObservedAt?: string | null;
			lastObservedAt?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'devTo.listVideos': SocialfetchResult<{
		videos?: Array<{
			id?: number | null;
			title?: string | null;
			path?: string | null;
			url?: string | null;
			videoUrl?: string | null;
			embedUrl?: string | null;
			authorId?: number | null;
			authorName?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'devTo.searchArticles': SocialfetchResult<{
		query?: string | null;
		articles?: Array<Article> | null;
		page?: Page | null;
	}>;
};
