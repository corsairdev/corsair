// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type GoogleShoppingInputs = {
	'googleShopping.getProduct': {
		productId: string | number;
	};
	'googleShopping.getProductPriceHistory': {
		productId: string | number;
	};
	'googleShopping.getProductReviews': {
		productId: string | number;
	};
	'googleShopping.getProductSellers': {
		productId: string | number;
	};
	'googleShopping.search': {
		query: string;
		country?: string;
		language?: string;
		cursor?: string;
	};
};
export type GoogleShoppingOutputs = {
	'googleShopping.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		catalogId?: string | null;
		title?: string | null;
		googleProductId?: string | null;
		brand?: string | null;
		description?: string | null;
		rating?: number | null;
		reviewCount?: number | null;
		images?: Array<string> | null;
		highlights?: Array<string> | null;
		specifications?: Array<{
			name?: string | null;
			value?: string | null;
		}> | null;
		lowestPrice?: number | null;
		typicalPriceLow?: number | null;
		typicalPriceHigh?: number | null;
		currency?: string | null;
		sellerCount?: number | null;
	}>;
	'googleShopping.getProductPriceHistory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		catalogId?: string | null;
		title?: string | null;
		currency?: string | null;
		typicalPriceLow?: number | null;
		typicalPriceHigh?: number | null;
		points?: Array<{
			date?: string | null;
			price?: number | null;
			priceText?: string | null;
		}> | null;
	}>;
	'googleShopping.getProductReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		catalogId?: string | null;
		title?: string | null;
		rating?: number | null;
		reviewCount?: number | null;
		distribution?: Array<{
			stars?: number | null;
			count?: number | null;
			percent?: number | null;
		}> | null;
		reviews?: Array<{
			title?: string | null;
			text?: string | null;
			rating?: number | null;
			author?: string | null;
			source?: string | null;
			dateText?: string | null;
			url?: string | null;
		}> | null;
		truncated?: boolean | null;
	}>;
	'googleShopping.getProductSellers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		catalogId?: string | null;
		title?: string | null;
		sellers?: Array<{
			merchant?: string | null;
			merchantId?: string | null;
			offerId?: string | null;
			title?: string | null;
			price?: number | null;
			priceText?: string | null;
			originalPrice?: number | null;
			originalPriceText?: string | null;
			currency?: string | null;
			discountText?: string | null;
			condition?: string | null;
			delivery?: string | null;
			returns?: string | null;
			availability?: string | null;
			merchantRating?: number | null;
			merchantReviewCount?: number | null;
			url?: string | null;
		}> | null;
		truncated?: boolean | null;
	}>;
	'googleShopping.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		country?: string | null;
		language?: string | null;
		products?: Array<{
			position?: number | null;
			productId?: string | null;
			catalogId?: string | null;
			offerId?: string | null;
			title?: string | null;
			price?: number | null;
			priceText?: string | null;
			originalPrice?: number | null;
			originalPriceText?: string | null;
			currency?: string | null;
			groupId?: string | null;
			tag?: string | null;
			condition?: string | null;
			merchant?: string | null;
			moreMerchants?: boolean | null;
			details?: Array<string> | null;
			rating?: number | null;
			reviewCount?: number | null;
			thumbnail?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
			truncated?: boolean | null;
		} | null;
	}>;
};
