// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Listing = {
	listingId?: string | null;
	title?: string | null;
	url?: string | null;
	imageUrl?: string | null;
	price?: number | null;
	originalPrice?: number | null;
	currency?: string | null;
	shopId?: string | null;
	shopName?: string | null;
	isAd?: boolean | null;
	freeShipping?: boolean | null;
};
export type EtsyInputs = {
	'etsy.getListing': {
		listing: string;
	};
	'etsy.listSearchSuggestions': {
		query: string;
	};
	'etsy.listShopListings': {
		shop: string;
		sort?: 'custom' | 'newest' | 'price_asc' | 'price_desc';
		cursor?: string;
	};
	'etsy.listSimilarListings': {
		listing: string;
	};
};
export type EtsyOutputs = {
	'etsy.getListing': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		listingId?: string | null;
		listing?: {
			listingId?: string | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			price?: number | null;
			originalPrice?: number | null;
			currency?: string | null;
			minPrice?: number | null;
			maxPrice?: number | null;
			availability?: string | null;
			quantity?: number | null;
			images?: Array<{
				url?: string | null;
				thumbnailUrl?: string | null;
			}> | null;
			videoUrl?: string | null;
			categoryPath?: Array<string> | null;
			material?: string | null;
			shop?: {
				shopId?: string | null;
				name?: string | null;
				url?: string | null;
				logoUrl?: string | null;
			} | null;
			rating?: number | null;
			reviewCount?: number | null;
			reviews?: Array<{
				rating?: number | null;
				date?: string | null;
				text?: string | null;
				author?: string | null;
			}> | null;
			shipsFrom?: {
				country?: string | null;
				region?: string | null;
			} | null;
			shippingPrice?: number | null;
			faqs?: Array<{
				question?: string | null;
				answer?: string | null;
			}> | null;
		} | null;
	}>;
	'etsy.listSearchSuggestions': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		query?: string | null;
		suggestions?: Array<{
			query?: string | null;
		}> | null;
	}>;
	'etsy.listShopListings': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		shopName?: string | null;
		shop?: {
			shopId?: string | null;
			name?: string | null;
			url?: string | null;
			headline?: string | null;
			location?: string | null;
			logoUrl?: string | null;
			bannerUrl?: string | null;
			owners?: Array<string> | null;
			rating?: number | null;
			reviewCount?: number | null;
			salesCount?: number | null;
		} | null;
		listings?: Array<Listing> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
			totalListings?: number | null;
		} | null;
		truncated?: boolean | null;
	}>;
	'etsy.listSimilarListings': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		listingId?: string | null;
		listings?: Array<Listing> | null;
	}>;
};
