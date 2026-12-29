// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Installment = {
	price?: {
		amount?: number | null;
		currency?: string | null;
	} | null;
	termLength?: number | null;
	interval?: string | null;
	interestRate?: number | null;
	paymentMethod?: string | null;
};
export type Market = {
	country?: string | null;
	siteUrl?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
};
export type Product = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	description?: string | null;
	imageUrl?: string | null;
	category?: {
		id?: string | null;
		name?: string | null;
		url?: string | null;
	} | null;
	brand?: string | null;
	lowestPrice?: {
		amount?: number | null;
		currency?: string | null;
	} | null;
	oldPrice?: {
		amount?: number | null;
		currency?: string | null;
	} | null;
	priceDropPercent?: number | null;
	rating?: number | null;
	reviewCount?: number | null;
	popularityRank?: number | null;
	storeCount?: number | null;
	stores?: Array<{
		id?: string | null;
		name?: string | null;
		logoUrl?: string | null;
	}> | null;
	inStock?: boolean | null;
	condition?: string | null;
	installment?: Installment | null;
	topRated?: boolean | null;
	variantCount?: number | null;
};
export type KlarnaInputs = {
	'klarna.getCategoryFilters': {
		category: string;
		country?: string;
		filterId?: string | number;
	};
	'klarna.getCategoryGuide': {
		category: string;
		country?: string;
	};
	'klarna.getDealFilters': {
		country?: string;
		minDiscount?: '5' | '10' | '25' | '50';
		category?: string;
		brandId?: string | number;
		storeId?: string | number;
	};
	'klarna.getProduct': {
		productId: string | number;
		country?: string;
		language?: string;
	};
	'klarna.getProductOffers': {
		productId: string | number;
		country?: string;
	};
	'klarna.getProductPriceHistory': {
		productId: string | number;
		country?: string;
	};
	'klarna.getProductReviewSummary': {
		productId: string | number;
		country?: string;
	};
	'klarna.getProductReviews': {
		productId: string | number;
		country?: string;
		type?: 'user' | 'pro';
		language?: string;
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'klarna.getSearchSuggestions': {
		query: string;
		country?: string;
	};
	'klarna.getSimilarProducts': {
		productId: string | number;
		country?: string;
		limit?: number;
	};
	'klarna.getStoreProducts': {
		storeId: string | number;
		country?: string;
		minDiscount?: '5' | '10' | '25' | '50';
		category?: string;
		brandId?: string | number;
		sort?:
			| 'popular'
			| 'price_low_to_high'
			| 'price_high_to_low'
			| 'biggest_drop'
			| 'name';
		limit?: number;
		cursor?: string;
	};
	'klarna.listCategoryChildren': {
		category?: string;
		country?: string;
	};
	'klarna.listCategoryKeywords': {
		category: string;
		country?: string;
	};
	'klarna.listCategoryProducts': {
		category: string;
		country?: string;
		subcategory?: string;
		brandId?: string | number;
		filters?: string;
		sort?:
			| 'popular'
			| 'price_low_to_high'
			| 'price_high_to_low'
			| 'biggest_drop'
			| 'rating'
			| 'trending'
			| 'name';
		limit?: number;
		cursor?: string;
	};
	'klarna.listDeals': {
		country?: string;
		minDiscount?: '5' | '10' | '25' | '50';
		category?: string;
		brandId?: string | number;
		storeId?: string | number;
		sort?:
			| 'popular'
			| 'price_low_to_high'
			| 'price_high_to_low'
			| 'biggest_drop'
			| 'name';
		limit?: number;
		cursor?: string;
	};
	'klarna.listStores': {
		country?: string;
		query?: string;
		limit?: number;
		cursor?: string;
	};
	'klarna.searchProducts': {
		query: string;
		country?: string;
		exact?: 'true' | 'false';
		limit?: number;
		cursor?: string;
	};
};
export type KlarnaOutputs = {
	'klarna.getCategoryFilters': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		categoryId?: string | null;
		market?: Market | null;
		filterId?: string | null;
		filters?: Array<{
			id?: string | null;
			name?: string | null;
			group?: string | null;
			type?: string | null;
			unit?: string | null;
			description?: string | null;
		}> | null;
		options?: Array<{
			value?: string | null;
			name?: string | null;
			count?: number | null;
			from?: number | null;
			to?: number | null;
			imageUrl?: string | null;
		}> | null;
		range?: {
			min?: number | null;
			max?: number | null;
		} | null;
		bands?: Array<{
			value?: string | null;
			from?: number | null;
			to?: number | null;
			count?: number | null;
		}> | null;
	}>;
	'klarna.getCategoryGuide': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		categoryId?: string | null;
		market?: Market | null;
		description?: {
			intro?: string | null;
			body?: string | null;
		} | null;
		faq?: {
			title?: string | null;
			questions?: Array<{
				question?: string | null;
				answer?: string | null;
			}> | null;
		} | null;
		buyingTips?: {
			title?: string | null;
			description?: string | null;
			tips?: Array<{
				title?: string | null;
				text?: string | null;
			}> | null;
		} | null;
	}>;
	'klarna.getDealFilters': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		market?: Market | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			count?: number | null;
		}> | null;
		brands?: Array<{
			id?: string | null;
			name?: string | null;
			count?: number | null;
		}> | null;
		stores?: Array<{
			id?: string | null;
			name?: string | null;
			count?: number | null;
		}> | null;
		discounts?: Array<{
			minDiscount?: string | null;
			count?: number | null;
		}> | null;
	}>;
	'klarna.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		market?: Market | null;
		product?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
			description?: string | null;
			article?: string | null;
			label?: string | null;
			brand?: {
				id?: string | null;
				name?: string | null;
				logoUrl?: string | null;
			} | null;
			category?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
			breadcrumbs?: Array<{
				id?: string | null;
				name?: string | null;
				url?: string | null;
			}> | null;
			categoryRank?: number | null;
			rating?: number | null;
			reviewCount?: number | null;
			storeCount?: number | null;
			lowestPrice?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			installment?: Installment | null;
			images?: Array<{
				url?: string | null;
				description?: string | null;
			}> | null;
			variantAttribute?: string | null;
			variants?: Array<{
				id?: string | null;
				name?: string | null;
				url?: string | null;
				imageUrl?: string | null;
				price?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				values?: Array<string> | null;
				inStock?: boolean | null;
			}> | null;
			specifications?: Array<{
				name?: string | null;
				attributes?: Array<{
					name?: string | null;
					value?: string | null;
					description?: string | null;
				}> | null;
			}> | null;
			faq?: Array<{
				question?: string | null;
				answer?: string | null;
			}> | null;
		} | null;
	}>;
	'klarna.getProductOffers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		market?: Market | null;
		summary?: {
			offerCount?: number | null;
			lowestPrice?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			highestPrice?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			lowestPriceInStock?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			internationalOfferCount?: number | null;
			condition?: string | null;
		} | null;
		offers?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
			store?: {
				id?: string | null;
				name?: string | null;
				logoUrl?: string | null;
			} | null;
			price?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			shippingCost?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			campaignPrice?: {
				amount?: number | null;
				currency?: string | null;
			} | null;
			pricePerUnit?: string | null;
			stockStatus?: string | null;
			availability?: string | null;
			deliveryDaysMin?: number | null;
			deliveryDaysMax?: number | null;
			labels?: Array<string> | null;
			attributes?: Array<{
				name?: string | null;
				value?: string | null;
			}> | null;
			installment?: Installment | null;
			storeSku?: string | null;
			isInternational?: boolean | null;
		}> | null;
		stores?: Array<{
			id?: string | null;
			name?: string | null;
			logoUrl?: string | null;
			url?: string | null;
			country?: string | null;
			labels?: Array<string> | null;
			rating?: number | null;
			paymentMethods?: Array<string> | null;
		}> | null;
	}>;
	'klarna.getProductPriceHistory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		market?: Market | null;
		period?: '3_months' | (string & {}) | null;
		granularity?: 'day' | (string & {}) | null;
		currency?: string | null;
		lowest?: number | null;
		highest?: number | null;
		points?: Array<{
			date?: string | null;
			at?: string | null;
			price?: number | null;
			storeId?: string | null;
			storeName?: string | null;
		}> | null;
		stores?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	}>;
	'klarna.getProductReviewSummary': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		market?: Market | null;
		rating?: number | null;
		ratingCount?: number | null;
		userReviewCount?: number | null;
		proReviewCount?: number | null;
		userRatingDistribution?: Array<{
			rating?: number | null;
			count?: number | null;
		}> | null;
		proRatingDistribution?: Array<{
			rating?: number | null;
			count?: number | null;
		}> | null;
	}>;
	'klarna.getProductReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		market?: Market | null;
		type?: 'user' | 'pro' | (string & {}) | null;
		language?: string | null;
		totalResults?: number | null;
		reviews?: Array<{
			type?: 'user' | 'pro' | (string & {}) | null;
			title?: string | null;
			text?: string | null;
			rating?: number | null;
			ratingMax?: number | null;
			author?: string | null;
			date?: string | null;
			language?: string | null;
			country?: string | null;
			sourceName?: string | null;
			sourceDomain?: string | null;
			sourceLogoUrl?: string | null;
			url?: string | null;
			reviewedProduct?: string | null;
			pros?: string | null;
			cons?: string | null;
			helpfulCount?: number | null;
			notHelpfulCount?: number | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'klarna.getSearchSuggestions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		market?: Market | null;
		products?: Array<Product> | null;
		suggestions?: Array<{
			text?: string | null;
			type?: string | null;
			url?: string | null;
			categoryName?: string | null;
		}> | null;
	}>;
	'klarna.getSimilarProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		market?: Market | null;
		products?: Array<Product> | null;
	}>;
	'klarna.getStoreProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storeId?: string | null;
		store?: {
			id?: string | null;
			name?: string | null;
			logoUrl?: string | null;
			url?: string | null;
			country?: string | null;
		} | null;
		market?: Market | null;
		totalResults?: number | null;
		products?: Array<Product> | null;
		page?: Page | null;
	}>;
	'klarna.listCategoryChildren': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		parent?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
		} | null;
		market?: Market | null;
		categories?: Array<{
			id?: string | null;
			kind?: 'tree' | 'list' | 'subcategory' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			productCount?: number | null;
			children?: Array<{
				id?: string | null;
				kind?: 'tree' | 'list' | 'subcategory' | (string & {}) | null;
				name?: string | null;
				url?: string | null;
				imageUrl?: string | null;
				productCount?: number | null;
			}> | null;
		}> | null;
	}>;
	'klarna.listCategoryKeywords': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		categoryId?: string | null;
		market?: Market | null;
		keywords?: Array<{
			text?: string | null;
			url?: string | null;
		}> | null;
	}>;
	'klarna.listCategoryProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		categoryId?: string | null;
		category?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
			path?: Array<{
				id?: string | null;
				name?: string | null;
				url?: string | null;
			}> | null;
			hasSubcategories?: boolean | null;
		} | null;
		market?: Market | null;
		totalResults?: number | null;
		products?: Array<Product> | null;
		page?: Page | null;
	}>;
	'klarna.listDeals': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		market?: Market | null;
		totalResults?: number | null;
		products?: Array<Product> | null;
		page?: Page | null;
	}>;
	'klarna.listStores': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		market?: Market | null;
		totalResults?: number | null;
		stores?: Array<{
			id?: string | null;
			name?: string | null;
			dealCount?: number | null;
		}> | null;
		page?: Page | null;
	}>;
	'klarna.searchProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		market?: Market | null;
		totalResults?: number | null;
		interpretedAs?: {
			text?: string | null;
			category?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
			subcategory?: {
				id?: string | null;
				name?: string | null;
			} | null;
			path?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			filters?: Array<{
				id?: string | null;
				name?: string | null;
				options?: Array<{
					value?: string | null;
					name?: string | null;
				}> | null;
			}> | null;
		} | null;
		spellingSuggestion?: string | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
			imageUrl?: string | null;
		}> | null;
		quickFilters?: Array<{
			id?: string | null;
			name?: string | null;
			unit?: string | null;
			options?: Array<{
				value?: string | null;
				name?: string | null;
				imageUrl?: string | null;
			}> | null;
		}> | null;
		products?: Array<Product> | null;
		page?: Page | null;
	}>;
};
