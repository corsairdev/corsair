// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Blog = {
	rank?: number | null;
	title?: string | null;
	url?: string | null;
	blogId?: string | null;
	postId?: string | null;
	snippet?: string | null;
	blogName?: string | null;
	blogUrl?: string | null;
	blogImageUrl?: string | null;
	publishedAt?: string | null;
	publishedText?: string | null;
	imageUrls?: Array<string> | null;
	imageCount?: number | null;
	isAd?: boolean | null;
};
export type Cafe = {
	rank?: number | null;
	title?: string | null;
	url?: string | null;
	cafeId?: string | null;
	articleId?: string | null;
	snippet?: string | null;
	cafeName?: string | null;
	cafeUrl?: string | null;
	publishedAt?: string | null;
	publishedText?: string | null;
	thumbnailUrl?: string | null;
};
export type Kin = {
	rank?: number | null;
	title?: string | null;
	url?: string | null;
	questionId?: string | null;
	directoryId?: string | null;
	snippet?: string | null;
	category?: Array<string> | null;
	tags?: Array<string> | null;
	answerCount?: number | null;
	upvotes?: number | null;
	answeredBy?: string | null;
	publishedAt?: string | null;
	publishedText?: string | null;
};
export type News = {
	rank?: number | null;
	title?: string | null;
	url?: string | null;
	naverNewsUrl?: string | null;
	snippet?: string | null;
	press?: {
		name?: string | null;
		url?: string | null;
		logoUrl?: string | null;
	} | null;
	publishedAt?: string | null;
	publishedText?: string | null;
	pageLabel?: string | null;
	thumbnailUrl?: string | null;
	related?: Array<{
		title?: string | null;
		url?: string | null;
		naverNewsUrl?: string | null;
		pressName?: string | null;
		publishedAt?: string | null;
		publishedText?: string | null;
	}> | null;
};
export type Page = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
};
export type Point = {
	date?: string | null;
	value?: number | null;
};
export type Web = {
	rank?: number | null;
	title?: string | null;
	url?: string | null;
	snippet?: string | null;
	siteName?: string | null;
	siteUrl?: string | null;
	displayUrl?: string | null;
	faviconUrl?: string | null;
	imageUrl?: string | null;
	notice?: string | null;
};
export type NaverInputs = {
	'naver.checkAdultTerm': {
		query: string;
	};
	'naver.checkTypo': {
		query: string;
	};
	'naver.getBlog': {
		blogId: string | number;
	};
	'naver.getPlace': {
		placeId: string | number;
	};
	'naver.getPlaceRank': {
		placeId: string | number;
		query: Array<string> | string;
		depth?: number;
		list?: 'mobile' | 'desktop';
		latitude?: number;
		longitude?: number;
	};
	'naver.getSearchBrief': {
		query: string;
		limit?: number;
	};
	'naver.getSearchTrend': {
		query: Array<string> | string;
		startDate?: string;
		endDate?: string;
		timeUnit?: 'date' | 'week' | 'month';
		device?: 'pc' | 'mobile';
		gender?: 'female' | 'male';
		ages?:
			| Array<
					| '0-12'
					| '13-18'
					| '19-24'
					| '25-29'
					| '30-34'
					| '35-39'
					| '40-44'
					| '45-49'
					| '50-54'
					| '55-59'
					| '60+'
			  >
			| string;
	};
	'naver.getShoppingCategoryTrend': {
		category: string;
		startDate?: string;
		endDate?: string;
		timeUnit?: 'date' | 'week' | 'month';
		device?: 'pc' | 'mobile';
		gender?: 'female' | 'male';
		ages?: Array<'10s' | '20s' | '30s' | '40s' | '50s' | '60s'> | string;
	};
	'naver.getShoppingKeywordTrend': {
		category: string;
		startDate?: string;
		endDate?: string;
		timeUnit?: 'date' | 'week' | 'month';
		device?: 'pc' | 'mobile';
		gender?: 'female' | 'male';
		ages?: Array<'10s' | '20s' | '30s' | '40s' | '50s' | '60s'> | string;
		query: Array<string> | string;
	};
	'naver.listBlogPosts': {
		blogId: string | number;
		page?: number;
		limit?: number;
		categoryId?: (number | null) | string;
	};
	'naver.listPlaceReviews': {
		placeId: string | number;
		cursor?: string;
		limit?: number;
		sort?: 'recent' | 'relevance';
		labels?: boolean;
	};
	'naver.listShoppingCategories': {
		parent?: string;
	};
	'naver.searchBlogs': {
		query: string;
		page?: number;
		sort?: 'relevance' | 'date';
	};
	'naver.searchCafes': {
		query: string;
		page?: number;
		sort?: 'relevance' | 'date';
	};
	'naver.searchEncyclopedia': {
		query: string;
	};
	'naver.searchImages': {
		query: string;
		page?: number;
	};
	'naver.searchKin': {
		query: string;
		page?: number;
		sort?: 'relevance' | 'date';
	};
	'naver.searchNews': {
		query: string;
		page?: number;
		sort?: 'relevance' | 'date';
	};
	'naver.searchPlaces': {
		query: string;
		page?: number;
		limit?: number;
		latitude?: number;
		longitude?: number;
	};
	'naver.searchWeb': {
		query: string;
	};
};
export type NaverOutputs = {
	'naver.checkAdultTerm': SocialfetchResult<{
		query?: string | null;
		isAdult?: boolean | null;
	}>;
	'naver.checkTypo': SocialfetchResult<{
		query?: string | null;
		corrected?: boolean | null;
		correctedQuery?: string | null;
	}>;
	'naver.getBlog': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		blog?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
			description?: string | null;
			imageUrl?: string | null;
			language?: string | null;
			lastPublishedAt?: string | null;
			visitorsTotalRecent?: number | null;
			visitors?: Array<{
				date?: string | null;
				visitors?: number | null;
			}> | null;
			recentPosts?: Array<{
				postId?: string | null;
				title?: string | null;
				url?: string | null;
				category?: string | null;
				tags?: Array<string> | null;
				summary?: string | null;
				thumbnailUrl?: string | null;
				publishedAt?: string | null;
			}> | null;
		} | null;
	}>;
	'naver.getPlace': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		place?: {
			id?: string | null;
			name?: string | null;
			category?: string | null;
			categoryCodes?: Array<string> | null;
			businessType?: string | null;
			description?: string | null;
			address?: string | null;
			roadAddress?: string | null;
			directions?: string | null;
			phone?: string | null;
			isVirtualPhone?: boolean | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			conveniences?: Array<string> | null;
			facilities?: Array<string> | null;
			keywords?: Array<string> | null;
			homepages?: Array<{
				url?: string | null;
				type?: string | null;
			}> | null;
			hours?: Array<{
				day?: string | null;
				open?: string | null;
				close?: string | null;
				breaks?: Array<string> | null;
				lastOrder?: string | null;
				note?: string | null;
			}> | null;
			status?: string | null;
			statusNote?: string | null;
			rating?: number | null;
			visitorReviewCount?: number | null;
			blogReviewCount?: number | null;
			imageCount?: number | null;
			imageUrls?: Array<string> | null;
			menuImageUrls?: Array<string> | null;
			menu?: Array<{
				name?: string | null;
				price?: string | null;
				description?: string | null;
				imageUrl?: string | null;
				isRecommended?: boolean | null;
			}> | null;
			reviewThemes?: Array<{
				label?: string | null;
				count?: number | null;
			}> | null;
			reviewKeywords?: Array<{
				label?: string | null;
				count?: number | null;
			}> | null;
			blogReviews?: Array<{
				title?: string | null;
				url?: string | null;
				authorName?: string | null;
				source?: string | null;
				excerpt?: string | null;
			}> | null;
			bookingUrl?: string | null;
			microReviews?: Array<string> | null;
			url?: string | null;
		} | null;
	}>;
	'naver.getPlaceRank': SocialfetchResult<{
		placeId?: string | null;
		placeName?: string | null;
		coordinates?: {
			latitude?: number | null;
			longitude?: number | null;
		} | null;
		list?: 'mobile' | 'desktop' | (string & {}) | null;
		keywords?: Array<{
			query?: string | null;
			status?: 'ranked' | 'not_ranked' | 'unavailable' | (string & {}) | null;
			rank?: number | null;
			total?: number | null;
			scanned?: number | null;
		}> | null;
	}>;
	'naver.getSearchBrief': SocialfetchResult<{
		query?: string | null;
		sections?: {
			blogs?: 'included' | 'unavailable' | (string & {}) | null;
			news?: 'included' | 'unavailable' | (string & {}) | null;
			cafes?: 'included' | 'unavailable' | (string & {}) | null;
			kin?: 'included' | 'unavailable' | (string & {}) | null;
			web?: 'included' | 'unavailable' | (string & {}) | null;
		} | null;
		blogs?: Array<Blog> | null;
		news?: Array<News> | null;
		cafes?: Array<Cafe> | null;
		kin?: Array<Kin> | null;
		web?: Array<Web> | null;
		newestAt?: string | null;
	}>;
	'naver.getSearchTrend': SocialfetchResult<{
		lookupStatus?: 'found' | 'no_data' | (string & {}) | null;
		startDate?: string | null;
		endDate?: string | null;
		timeUnit?: 'date' | 'week' | 'month' | (string & {}) | null;
		series?: Array<{
			query?: string | null;
			points?: Array<Point> | null;
		}> | null;
	}>;
	'naver.getShoppingCategoryTrend': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'no_data' | (string & {}) | null;
		category?: {
			id?: string | null;
			name?: string | null;
			path?: string | null;
		} | null;
		startDate?: string | null;
		endDate?: string | null;
		timeUnit?: 'date' | 'week' | 'month' | (string & {}) | null;
		points?: Array<Point> | null;
	}>;
	'naver.getShoppingKeywordTrend': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'no_data' | (string & {}) | null;
		category?: {
			id?: string | null;
			name?: string | null;
			path?: string | null;
		} | null;
		startDate?: string | null;
		endDate?: string | null;
		timeUnit?: 'date' | 'week' | 'month' | (string & {}) | null;
		series?: Array<{
			query?: string | null;
			points?: Array<{
				date?: string | null;
				value?: number | null;
			}> | null;
		}> | null;
	}>;
	'naver.listBlogPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		blogId?: string | null;
		total?: number | null;
		posts?: Array<{
			postId?: string | null;
			title?: string | null;
			url?: string | null;
			categoryId?: number | null;
			parentCategoryId?: number | null;
			commentCount?: number | null;
			publishedAt?: string | null;
			publishedText?: string | null;
			isPublic?: boolean | null;
		}> | null;
		page?: Page | null;
	}>;
	'naver.listPlaceReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		placeId?: string | null;
		rating?: number | null;
		total?: number | null;
		reviews?: Array<{
			id?: string | null;
			rating?: number | null;
			body?: string | null;
			author?: {
				id?: string | null;
				nickname?: string | null;
				imageUrl?: string | null;
				profileUrl?: string | null;
				reviewCount?: number | null;
				photoCount?: number | null;
				averageRating?: number | null;
			} | null;
			visitedOn?: string | null;
			createdOn?: string | null;
			visitedText?: string | null;
			visitCount?: number | null;
			viewCount?: number | null;
			verification?: string | null;
			orderedItem?: string | null;
			keywords?: Array<string> | null;
			mediaUrls?: Array<string> | null;
			reply?: {
				body?: string | null;
				repliedOn?: string | null;
			} | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'naver.listShoppingCategories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		parent?: {
			id?: string | null;
			name?: string | null;
			path?: string | null;
		} | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			path?: string | null;
			hasChildren?: boolean | null;
		}> | null;
	}>;
	'naver.searchBlogs': SocialfetchResult<{
		query?: string | null;
		sort?: 'relevance' | 'date' | (string & {}) | null;
		posts?: Array<Blog> | null;
		ads?: Array<{
			rank?: number | null;
			title?: string | null;
			url?: string | null;
			blogId?: string | null;
			postId?: string | null;
			snippet?: string | null;
			blogName?: string | null;
			blogUrl?: string | null;
			blogImageUrl?: string | null;
			publishedAt?: string | null;
			publishedText?: string | null;
			imageUrls?: Array<string> | null;
			imageCount?: number | null;
			isAd?: boolean | null;
			afterPostRank?: number | null;
		}> | null;
		page?: Page | null;
	}>;
	'naver.searchCafes': SocialfetchResult<{
		query?: string | null;
		sort?: 'relevance' | 'date' | (string & {}) | null;
		articles?: Array<Cafe> | null;
		page?: Page | null;
	}>;
	'naver.searchEncyclopedia': SocialfetchResult<{
		query?: string | null;
		entries?: Array<{
			rank?: number | null;
			id?: string | null;
			title?: string | null;
			url?: string | null;
			otherTitles?: Array<{
				language?: string | null;
				text?: string | null;
			}> | null;
			summary?: string | null;
			category?: string | null;
			source?: {
				id?: string | null;
				name?: string | null;
			} | null;
			contentType?: string | null;
			videoDuration?: string | null;
			thumbnailUrl?: string | null;
			likeCount?: number | null;
		}> | null;
		hasMore?: boolean | null;
	}>;
	'naver.searchImages': SocialfetchResult<{
		query?: string | null;
		images?: Array<{
			rank?: number | null;
			id?: string | null;
			title?: string | null;
			imageUrl?: string | null;
			thumbnailUrl?: string | null;
			pageUrl?: string | null;
			sourceName?: string | null;
			sourceDomain?: string | null;
			section?: string | null;
			width?: number | null;
			height?: number | null;
			isGif?: boolean | null;
			publishedAt?: string | null;
			publishedText?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'naver.searchKin': SocialfetchResult<{
		query?: string | null;
		sort?: 'relevance' | 'date' | (string & {}) | null;
		questions?: Array<Kin> | null;
		page?: Page | null;
	}>;
	'naver.searchNews': SocialfetchResult<{
		query?: string | null;
		sort?: 'relevance' | 'date' | (string & {}) | null;
		articles?: Array<News> | null;
		page?: Page | null;
	}>;
	'naver.searchPlaces': SocialfetchResult<{
		query?: string | null;
		total?: number | null;
		places?: Array<{
			rank?: number | null;
			id?: string | null;
			name?: string | null;
			category?: string | null;
			businessType?: string | null;
			address?: string | null;
			roadAddress?: string | null;
			fullAddress?: string | null;
			phone?: string | null;
			virtualPhone?: string | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			distance?: string | null;
			imageUrl?: string | null;
			imageCount?: number | null;
			rating?: number | null;
			visitorReviewCount?: number | null;
			blogReviewCount?: number | null;
			bookingUrl?: string | null;
			hasBooking?: boolean | null;
			isDelivery?: boolean | null;
			isTakeOut?: boolean | null;
			isNewOpening?: boolean | null;
			url?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'naver.searchWeb': SocialfetchResult<{
		query?: string | null;
		documents?: Array<Web> | null;
	}>;
};
