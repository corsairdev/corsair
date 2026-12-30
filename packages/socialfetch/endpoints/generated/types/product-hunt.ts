// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Hunter = {
	id?: string | null;
	username?: string | null;
	name?: string | null;
	headline?: string | null;
	avatarUrl?: string | null;
};
export type Launche = {
	id?: string | null;
	slug?: string | null;
	name?: string | null;
	tagline?: string | null;
	featuredAt?: string | null;
	createdAt?: string | null;
	scheduledAt?: string | null;
	dailyRank?: string | null;
	weeklyRank?: string | null;
	monthlyRank?: string | null;
	latestScore?: number | null;
	launchDayScore?: number | null;
	commentsCount?: number | null;
	hideVotesCount?: boolean | null;
	pricingType?: string | null;
	thumbnailImageUuid?: string | null;
	shortenedUrl?: string | null;
	topics?: Array<{
		id?: string | null;
		slug?: string | null;
		name?: string | null;
	}> | null;
	topicsTotalCount?: number | null;
	product?: {
		id?: string | null;
		slug?: string | null;
		name?: string | null;
	} | null;
};
export type MadePost = {
	totalCount?: number | null;
	posts?: Array<{
		id?: string | null;
		slug?: string | null;
		name?: string | null;
	}> | null;
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Page2 = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
};
export type Period = {
	kind?: 'day' | (string & {}) | null;
	year?: number | null;
	month?: number | null;
	day?: number | null;
};
export type Period2 = {
	kind?: 'week' | (string & {}) | null;
	year?: number | null;
	week?: number | null;
};
export type Period3 = {
	kind?: 'month' | (string & {}) | null;
	year?: number | null;
	month?: number | null;
};
export type Period4 = {
	kind?: 'year' | (string & {}) | null;
	year?: number | null;
};
export type Topic = {
	id?: string | null;
	slug?: string | null;
	name?: string | null;
	description?: string | null;
	followersCount?: number | null;
};
export type ProductHuntInputs = {
	'productHunt.getCategory': {
		slug: string;
		cursor?: string;
	};
	'productHunt.getPost': {
		slug: string;
	};
	'productHunt.getProduct': {
		slug: string;
	};
	'productHunt.getTopic': {
		slug: string;
	};
	'productHunt.getUser': {
		username: string;
	};
	'productHunt.listLaunches': {
		today?: boolean;
		year?: number;
		month?: number;
		week?: number;
		day?: number;
		cursor?: string;
	};
	'productHunt.listLeaderboard': {
		year?: number;
		month?: number;
		week?: number;
		day?: number;
		cursor?: string;
	};
	'productHunt.listPostComments': {
		slug: string;
		cursor?: string;
		labels?: boolean;
	};
	'productHunt.listPosts': {
		topic?: string;
	};
	'productHunt.listProductReviews': {
		slug: string;
		order?:
			| 'customers'
			| 'highest_rated'
			| 'informative'
			| 'latest_launch'
			| 'lowest_rated'
			| 'newest'
			| 'oldest';
		cursor?: string;
	};
	'productHunt.listTopicPosts': {
		slug: string;
		order?:
			| 'DAILY_RANK'
			| 'WEEKLY_RANK'
			| 'MONTHLY_RANK'
			| 'YEARLY_RANK'
			| 'SCORE'
			| 'VOTES';
		cursor?: string;
	};
	'productHunt.listTopics': {
		cursor?: string;
	};
	'productHunt.listUserPosts': {
		username: string;
		kind: 'made' | 'submitted' | 'voted';
		cursor?: string;
	};
	'productHunt.search': {
		query: string;
		type?: 'all' | 'product' | 'user' | 'post' | 'topic' | 'category';
		cursor?: string;
	};
};
export type ProductHuntOutputs = {
	'productHunt.getCategory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		category?: {
			id?: string | null;
			name?: string | null;
			slug?: string | null;
			path?: string | null;
			description?: string | null;
			subCategories?: Array<{
				id?: string | null;
				slug?: string | null;
				name?: string | null;
			}> | null;
			subCategoriesTotalCount?: number | null;
		} | null;
		products?: Array<{
			id?: string | null;
			slug?: string | null;
			name?: string | null;
			tagline?: string | null;
			reviewsRating?: number | null;
			reviewsCount?: number | null;
			followersCount?: number | null;
			logoUuid?: string | null;
			websiteUrl?: string | null;
			isNoLongerOnline?: boolean | null;
		}> | null;
		productTotalCount?: number | null;
		page?: Page | null;
	}>;
	'productHunt.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			id?: string | null;
			slug?: string | null;
			name?: string | null;
			tagline?: string | null;
			featuredAt?: string | null;
			createdAt?: string | null;
			scheduledAt?: string | null;
			dailyRank?: string | null;
			weeklyRank?: string | null;
			monthlyRank?: string | null;
			latestScore?: number | null;
			launchDayScore?: number | null;
			commentsCount?: number | null;
			hideVotesCount?: boolean | null;
			pricingType?: string | null;
			thumbnailImageUuid?: string | null;
			shortenedUrl?: string | null;
			topics?: Array<{
				id?: string | null;
				slug?: string | null;
				name?: string | null;
			}> | null;
			topicsTotalCount?: number | null;
			product?: {
				id?: string | null;
				slug?: string | null;
				name?: string | null;
			} | null;
			description?: string | null;
			isArchived?: boolean | null;
			updatedAt?: string | null;
			productState?: string | null;
			launchState?: string | null;
			primaryLink?: {
				url?: string | null;
			} | null;
			hunter?: Hunter | null;
			makers?: Array<Hunter> | null;
			media?: Array<{
				id?: string | null;
				imageUuid?: string | null;
				mediaType?: string | null;
				videoUrl?: string | null;
				platform?: string | null;
				videoId?: string | null;
			}> | null;
			links?: Array<{
				id?: string | null;
				redirectPath?: string | null;
				storeName?: string | null;
				websiteName?: string | null;
				devices?: Array<string> | null;
			}> | null;
			badges?: Array<{
				type?: string | null;
				position?: number | null;
				period?: string | null;
				date?: string | null;
			}> | null;
			redirectToProduct?: {
				id?: string | null;
				slug?: string | null;
			} | null;
			promo?: {
				text?: string | null;
				code?: string | null;
			} | null;
		} | null;
	}>;
	'productHunt.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		product?: {
			id?: string | null;
			slug?: string | null;
			name?: string | null;
			tagline?: string | null;
			description?: string | null;
			reviewsRating?: number | null;
			reviewsCount?: number | null;
			founderReviewsCount?: number | null;
			followersCount?: number | null;
			logoUuid?: string | null;
			websiteUrl?: string | null;
			websiteDomain?: string | null;
			isNoLongerOnline?: boolean | null;
			isClaimed?: boolean | null;
			isTopProduct?: boolean | null;
			firstLaunch?: boolean | null;
			postsCount?: number | null;
			categoriesCount?: number | null;
			iosUrl?: string | null;
			androidUrl?: string | null;
			githubUrl?: string | null;
			twitterUrl?: string | null;
			facebookUrl?: string | null;
			instagramUrl?: string | null;
			linkedinUrl?: string | null;
			angellistUrl?: string | null;
			threadsUrl?: string | null;
			mediumUrl?: string | null;
			employeeSize?: string | null;
			fundingAmount?: string | null;
			wasInYCombinator?: boolean | null;
			categories?: Array<{
				slug?: string | null;
				name?: string | null;
				path?: string | null;
			}> | null;
			alternatives?: {
				totalCount?: number | null;
				products?: Array<{
					id?: string | null;
					slug?: string | null;
					name?: string | null;
					tagline?: string | null;
					reviewsRating?: number | null;
					reviewsCount?: number | null;
				}> | null;
			} | null;
			proConTags?: Array<{
				name?: string | null;
				type?: string | null;
				count?: number | null;
			}> | null;
			latestLaunch?: {
				id?: string | null;
				slug?: string | null;
			} | null;
		} | null;
	}>;
	'productHunt.getTopic': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		topic?: Topic | null;
	}>;
	'productHunt.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: {
			id?: string | null;
			username?: string | null;
			name?: string | null;
			headline?: string | null;
			about?: string | null;
			createdAt?: string | null;
			avatarUrl?: string | null;
			followersCount?: number | null;
			followingsCount?: number | null;
			votesCount?: number | null;
			twitterUrl?: string | null;
			linkedInUrl?: string | null;
			isAccountVerified?: boolean | null;
			canCrawl?: boolean | null;
			madePosts?: MadePost | null;
			submittedPosts?: MadePost | null;
			votedPosts?: MadePost | null;
		} | null;
	}>;
	'productHunt.listLaunches': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		order?:
			| 'DAILY_RANK'
			| 'WEEKLY_RANK'
			| 'MONTHLY_RANK'
			| 'YEARLY_RANK'
			| (string & {})
			| null;
		period?:
			| {
					kind?: 'today' | (string & {}) | null;
			  }
			| Period
			| Period2
			| Period3
			| Period4
			| null;
		launches?: Array<Launche> | null;
		totalCount?: number | null;
		page?: Page2 | null;
	}>;
	'productHunt.listLeaderboard': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		order?:
			| 'DAILY_RANK'
			| 'WEEKLY_RANK'
			| 'MONTHLY_RANK'
			| 'YEARLY_RANK'
			| (string & {})
			| null;
		period?:
			| {
					kind?: 'today' | (string & {}) | null;
			  }
			| Period
			| Period2
			| Period3
			| Period4
			| null;
		posts?: Array<Launche> | null;
		totalCount?: number | null;
		page?: Page2 | null;
	}>;
	'productHunt.listPostComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		postSlug?: string | null;
		comments?: Array<{
			id?: string | null;
			bodyText?: string | null;
			createdAt?: string | null;
			votesCount?: number | null;
			user?: {
				username?: string | null;
				name?: string | null;
			} | null;
			repliesCount?: number | null;
			repliesHasMore?: boolean | null;
			replies?: Array<{
				id?: string | null;
				bodyText?: string | null;
				createdAt?: string | null;
				votesCount?: number | null;
				user?: {
					username?: string | null;
					name?: string | null;
				} | null;
			}> | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		totalCount?: number | null;
		page?: Page | null;
	}>;
	'productHunt.listPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		topic?: string | null;
		posts?: Array<{
			id?: string | null;
			name?: string | null;
			tagline?: string | null;
			url?: string | null;
			productSlug?: string | null;
			author?: {
				name?: string | null;
			} | null;
			publishedAt?: string | null;
			lastActivityAt?: string | null;
			websiteRedirectUrl?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'productHunt.listProductReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productSlug?: string | null;
		order?:
			| 'customers'
			| 'highest_rated'
			| 'informative'
			| 'latest_launch'
			| 'lowest_rated'
			| 'newest'
			| 'oldest'
			| (string & {})
			| null;
		reviews?: Array<{
			id?: string | null;
			overallRating?: number | null;
			overallExperience?: string | null;
			easeOfUseRating?: number | null;
			customizationRating?: number | null;
			reliabilityRating?: number | null;
			valueForMoneyRating?: number | null;
			positiveFeedback?: string | null;
			negativeFeedback?: string | null;
			alternativesFeedback?: string | null;
			reviewType?: string | null;
			origin?: string | null;
			createdAt?: string | null;
			selectedPros?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
			selectedCons?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
			questionAnswers?: Array<{
				answer?: string | null;
				question?: {
					question?: string | null;
				} | null;
			}> | null;
			alternativeProducts?: Array<{
				slug?: string | null;
				name?: string | null;
			}> | null;
			fromPost?: {
				slug?: string | null;
			} | null;
			user?: {
				username?: string | null;
				name?: string | null;
				headline?: string | null;
			} | null;
		}> | null;
		totalCount?: number | null;
		page?: Page | null;
	}>;
	'productHunt.listTopicPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		topic?: string | null;
		order?: string | null;
		posts?: Array<Launche> | null;
		totalCount?: number | null;
		page?: Page2 | null;
	}>;
	'productHunt.listTopics': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		topics?: Array<Topic> | null;
		totalCount?: number | null;
		page?: Page | null;
	}>;
	'productHunt.listUserPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		username?: string | null;
		kind?: 'made' | 'submitted' | 'voted' | (string & {}) | null;
		posts?: Array<{
			id?: string | null;
			slug?: string | null;
			name?: string | null;
		}> | null;
		totalCount?: number | null;
		page?: Page | null;
	}>;
	'productHunt.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		type?:
			| 'all'
			| 'product'
			| 'user'
			| 'post'
			| 'topic'
			| 'category'
			| (string & {})
			| null;
		results?: Array<{
			type?: string | null;
			id?: string | null;
			slug?: string | null;
			name?: string | null;
			tagline?: string | null;
			username?: string | null;
			headline?: string | null;
			followersCount?: number | null;
			createdAt?: string | null;
			reviewsRating?: number | null;
			reviewsCount?: number | null;
			isNoLongerOnline?: boolean | null;
		}> | null;
		totalCount?: number | null;
		page?: Page | null;
	}>;
};
