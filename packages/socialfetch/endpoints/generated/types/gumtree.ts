// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Category = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	hasChildren?: boolean | null;
};
export type Listing = {
	id?: string | null;
	title?: string | null;
	url?: string | null;
	price?: {
		amount?: number | null;
		currency?: 'GBP' | (string & {}) | null;
		text?: string | null;
	} | null;
	description?: string | null;
	postedAt?: string | null;
	postedAgo?: string | null;
	location?: string | null;
	postcodeDistrict?: string | null;
	locationId?: string | null;
	coordinates?: {
		latitude?: number | null;
		longitude?: number | null;
	} | null;
	distance?: string | null;
	imageUrl?: string | null;
	imageUrls?: Array<string> | null;
	imageCount?: number | null;
	hasVideo?: boolean | null;
	categoryId?: string | null;
	categoryIds?: Array<string> | null;
	attributes?: Array<{
		key?: string | null;
		name?: string | null;
		value?: string | null;
		unit?: string | null;
	}> | null;
	sellerId?: string | null;
	sellerUserId?: string | null;
	isTrade?: boolean | null;
	featured?: boolean | null;
	urgent?: boolean | null;
	standout?: boolean | null;
	bumpedUp?: boolean | null;
	favouriteCount?: number | null;
	shippingAvailable?: boolean | null;
	status?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	page?: number | null;
	lastPage?: number | null;
};
export type Rating = {
	average?: number | null;
	total?: number | null;
	breakdown?: {
		'1'?: number | null;
		'2'?: number | null;
		'3'?: number | null;
		'4'?: number | null;
		'5'?: number | null;
	} | null;
	source?: string | null;
};
export type GumtreeInputs = {
	'gumtree.getFilters': {
		category: string;
	};
	'gumtree.getListing': {
		listingId: string | number;
	};
	'gumtree.getSeller': {
		sellerId: string | number;
	};
	'gumtree.listCategories': {
		categoryId?: string | number;
	};
	'gumtree.listLocationAreas': {
		locationId?: string | number;
	};
	'gumtree.listSellerListings': {
		sellerId: string | number;
		cursor?: string;
	};
	'gumtree.listSimilarListings': {
		listingId: string | number;
	};
	'gumtree.listTrendingSearches': {
		locationId?: string | number;
	};
	'gumtree.searchListings': {
		query?: string;
		category?: string;
		location?: string;
		distance?: number;
		minPrice?: number;
		maxPrice?: number;
		sort?:
			| 'relevance'
			| 'date'
			| 'price_lowest_first'
			| 'price_highest_first'
			| 'distance';
		cursor?: string;
	};
	'gumtree.searchLocations': {
		query: string;
	};
	'gumtree.suggestSearches': {
		query: string;
	};
};
export type GumtreeOutputs = {
	'gumtree.getFilters': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		category?: string | null;
		categoryName?: string | null;
		filters?: Array<{
			key?: string | null;
			label?: string | null;
			type?: string | null;
			options?: Array<{
				value?: string | null;
				label?: string | null;
				count?: number | null;
			}> | null;
			minOptions?: Array<{
				value?: string | null;
				label?: string | null;
			}> | null;
			maxOptions?: Array<{
				value?: string | null;
				label?: string | null;
			}> | null;
			minKey?: string | null;
			maxKey?: string | null;
		}> | null;
		sortOptions?: Array<{
			value?: string | null;
			label?: string | null;
		}> | null;
		distanceOptions?: Array<{
			value?: number | null;
			label?: string | null;
		}> | null;
	}>;
	'gumtree.getListing': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		listingId?: string | null;
		listing?: {
			id?: string | null;
			title?: string | null;
			url?: string | null;
			description?: string | null;
			price?: {
				amount?: number | null;
				currency?: 'GBP' | (string & {}) | null;
				text?: string | null;
			} | null;
			postedAt?: string | null;
			postedAgo?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			location?: string | null;
			town?: string | null;
			area?: string | null;
			postcodeDistrict?: string | null;
			locationId?: string | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			categoryId?: string | null;
			categoryName?: string | null;
			categoryPath?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			attributes?: Array<{
				key?: string | null;
				name?: string | null;
				value?: string | null;
				unit?: string | null;
			}> | null;
			historyCheck?: {
				extended?: boolean | null;
				notCategoryAOrB?: boolean | null;
				notCategoryCOrD?: boolean | null;
				notCategorySOrN?: boolean | null;
				notImported?: boolean | null;
				originalNumberPlate?: boolean | null;
				originalColour?: boolean | null;
			} | null;
			images?: Array<string> | null;
			videoUrls?: Array<string> | null;
			favouriteCount?: number | null;
			featured?: boolean | null;
			urgent?: boolean | null;
			standout?: boolean | null;
			bumpedUp?: boolean | null;
			seller?: {
				sellerId?: string | null;
				sellerUserId?: string | null;
				name?: string | null;
				type?: string | null;
				isTrade?: boolean | null;
				postingSince?: string | null;
				replySpeed?: string | null;
				replyRate?: string | null;
				rating?: Rating | null;
				websiteUrl?: string | null;
				skills?: Array<string> | null;
			} | null;
			reviews?: Array<{
				reviewerName?: string | null;
				rating?: number | null;
				date?: string | null;
				text?: string | null;
				source?: string | null;
			}> | null;
			questions?: Array<{
				question?: string | null;
				answer?: string | null;
			}> | null;
			similarListingCount?: number | null;
		} | null;
	}>;
	'gumtree.getSeller': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		sellerId?: string | null;
		seller?: {
			sellerId?: string | null;
			sellerUserId?: string | null;
			url?: string | null;
			name?: string | null;
			postingSince?: string | null;
			lastActiveAt?: string | null;
			itemsPosted?: number | null;
			itemsPostedByCategory?: Array<{
				category?: string | null;
				count?: number | null;
			}> | null;
			liveListings?: number | null;
			rating?: Rating | null;
			reviews?: Array<{
				reviewerName?: string | null;
				reviewerId?: string | null;
				rating?: number | null;
				date?: string | null;
				reviewerRole?: 'buyer' | 'seller' | (string & {}) | null | null;
				category?: string | null;
				feedback?: Array<string> | null;
			}> | null;
			feedbackSummary?: Array<{
				tag?: string | null;
				sentiment?: string | null;
				count?: number | null;
			}> | null;
			badges?: Array<string> | null;
		} | null;
	}>;
	'gumtree.listCategories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		category?: Category | null;
		children?: Array<Category> | null;
	}>;
	'gumtree.listLocationAreas': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		location?: Category | null;
		children?: Array<Category> | null;
	}>;
	'gumtree.listSellerListings': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		sellerId?: string | null;
		totalListings?: number | null;
		listings?: Array<Listing> | null;
		page?: Page | null;
	}>;
	'gumtree.listSimilarListings': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		listingId?: string | null;
		listings?: Array<Listing> | null;
	}>;
	'gumtree.listTrendingSearches': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locationId?: string | null;
		searches?: Array<string> | null;
	}>;
	'gumtree.searchListings': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		category?: string | null;
		location?: string | null;
		totalResults?: number | null;
		listings?: Array<Listing> | null;
		relatedSearches?: Array<string> | null;
		categories?: Array<{
			slug?: string | null;
			name?: string | null;
			count?: number | null;
		}> | null;
		page?: Page | null;
	}>;
	'gumtree.searchLocations': SocialfetchResult<{
		query?: string | null;
		locations?: Array<{
			id?: string | null;
			name?: string | null;
			type?: string | null;
			city?: string | null;
			latitude?: number | null;
			longitude?: number | null;
		}> | null;
	}>;
	'gumtree.suggestSearches': SocialfetchResult<{
		query?: string | null;
		suggestions?: Array<{
			text?: string | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
				slug?: string | null;
			}> | null;
		}> | null;
	}>;
};
