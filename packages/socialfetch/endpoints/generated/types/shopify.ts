// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Article = {
	id?: string | null;
	gid?: string | null;
	handle?: string | null;
	title?: string | null;
	url?: string | null;
	excerpt?: string | null;
	content?: string | null;
	contentHtml?: string | null;
	publishedAt?: string | null;
	tags?: Array<string> | null;
	seo?: {
		title?: string | null;
		description?: string | null;
	} | null;
	author?: {
		name?: string | null;
		bio?: string | null;
	} | null;
	image?: Image | null;
	comments?: Array<{
		id?: string | null;
		body?: string | null;
		author?: string | null;
	}> | null;
	commentsHasMore?: boolean | null;
};
export type Filter = {
	id?: string | null;
	label?: string | null;
	type?: string | null;
	presentation?: string | null;
	values?: Array<{
		id?: string | null;
		label?: string | null;
		count?: number | null;
		input?: string | null;
		swatch?: {
			color?: string | null;
		} | null;
	}> | null;
};
export type Image = {
	id?: string | null;
	url?: string | null;
	altText?: string | null;
	width?: number | null;
	height?: number | null;
	variantIds?: Array<string> | null;
};
export type Page = {
	id?: string | null;
	gid?: string | null;
	handle?: string | null;
	title?: string | null;
	url?: string | null;
	body?: string | null;
	bodySummary?: string | null;
	seo?: {
		title?: string | null;
		description?: string | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type PriceRange = {
	min?: {
		amount?: number | null;
		currency?: string | null;
	} | null;
	max?: {
		amount?: number | null;
		currency?: string | null;
	} | null;
};
export type Product = {
	id?: string | null;
	gid?: string | null;
	handle?: string | null;
	url?: string | null;
	title?: string | null;
	vendor?: string | null;
	productType?: string | null;
	tags?: Array<string> | null;
	availableForSale?: boolean | null;
	updatedAt?: string | null;
	priceRange?: PriceRange | null;
	compareAtPriceRange?: PriceRange | null;
	featuredImage?: Image | null;
};
export type Review = {
	id?: string | null;
	productId?: string | null;
	productHandle?: string | null;
	rating?: number | null;
	title?: string | null;
	body?: string | null;
	author?: {
		name?: string | null;
		location?: string | null;
		country?: string | null;
	} | null;
	verified?: boolean | null;
	recommended?: boolean | null;
	incentivised?: boolean | null;
	helpfulCount?: number | null;
	unhelpfulCount?: number | null;
	status?: string | null;
	language?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	variant?: string | null;
	sku?: string | null;
	reply?: string | null;
	media?: Array<{
		url?: string | null;
		alt?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	sentiment?: number | null;
	customQuestions?: Array<{
		question?: string | null;
		answer?: string | null;
	}> | null;
};
export type ShopifyInputs = {
	'shopify.getArticle': {
		blogHandle: string;
		handle: string;
		store: string;
		commentLimit?: number;
		cursor?: string;
	};
	'shopify.getCollection': {
		handle: string;
		store: string;
		country?: string;
		language?: string;
	};
	'shopify.getPage': {
		handle: string;
		store: string;
	};
	'shopify.getProduct': {
		handle: string;
		store: string;
		country?: string;
		language?: string;
	};
	'shopify.getProductMetafields': {
		handle: string;
		store: string;
		keys?: Array<string> | string;
	};
	'shopify.getProductReviewSummary': {
		handle: string;
		store: string;
	};
	'shopify.getProductsBatch': {
		store: string;
		handles: Array<string> | string;
		country?: string;
		language?: string;
	};
	'shopify.getStore': {
		store: string;
		country?: string;
	};
	'shopify.getStoreMenu': {
		handle: string;
		store: string;
	};
	'shopify.getStorePolicies': {
		store: string;
		policy?:
			| 'privacy'
			| 'refund'
			| 'shipping'
			| 'terms_of_service'
			| 'terms_of_sale'
			| 'subscription'
			| 'contact'
			| 'legal_notice';
	};
	'shopify.listArticles': {
		blogHandle: string;
		store: string;
		limit?: number;
		cursor?: string;
	};
	'shopify.listBlogs': {
		store: string;
		limit?: number;
		cursor?: string;
	};
	'shopify.listCollectionProducts': {
		handle: string;
		store: string;
		sort?:
			| 'collection_default'
			| 'best_selling'
			| 'created'
			| 'price'
			| 'title';
		reverse?: boolean;
		available?: boolean;
		priceMin?: number;
		priceMax?: number;
		productType?: string;
		vendor?: string;
		tag?: string;
		limit?: number;
		cursor?: string;
		country?: string;
		language?: string;
	};
	'shopify.listCollections': {
		store: string;
		limit?: number;
		cursor?: string;
	};
	'shopify.listPages': {
		store: string;
		limit?: number;
		cursor?: string;
	};
	'shopify.listProductAvailability': {
		handle: string;
		store: string;
		limit?: number;
		cursor?: string;
	};
	'shopify.listProductRecommendations': {
		handle: string;
		store: string;
		intent?: 'related' | 'complementary';
		country?: string;
		language?: string;
	};
	'shopify.listProductReviews': {
		handle: string;
		store: string;
		limit?: number;
		cursor?: string;
		sort?: 'newest' | 'rating' | 'helpful' | 'with_photos';
		rating?: number;
	};
	'shopify.listProducts': {
		store: string;
		query?: string;
		sort?:
			| 'best_selling'
			| 'created'
			| 'updated'
			| 'price'
			| 'title'
			| 'vendor'
			| 'product_type'
			| 'relevance';
		reverse?: boolean;
		available?: boolean;
		createdAfter?: string;
		createdBefore?: string;
		limit?: number;
		cursor?: string;
		country?: string;
		language?: string;
	};
	'shopify.listStoreLocations': {
		store: string;
		limit?: number;
		cursor?: string;
	};
	'shopify.listStoreRedirects': {
		store: string;
		limit?: number;
		cursor?: string;
	};
	'shopify.listStoreReviews': {
		store: string;
		limit?: number;
		cursor?: string;
		sort?: 'newest' | 'rating' | 'helpful' | 'with_photos';
		rating?: number;
	};
	'shopify.listStoreSitemap': {
		store: string;
		type?:
			| 'product'
			| 'collection'
			| 'page'
			| 'blog'
			| 'article'
			| 'metaobject_page'
			| 'agentic_discovery';
		page?: number;
		locale?: string;
		limit?: number;
		cursor?: string;
	};
	'shopify.search': {
		store: string;
		query: string;
		type?: 'product' | 'article' | 'page';
		available?: boolean;
		priceMin?: number;
		priceMax?: number;
		limit?: number;
		cursor?: string;
		country?: string;
		language?: string;
	};
	'shopify.suggestSearch': {
		store: string;
		query: string;
		limit?: number;
		country?: string;
		language?: string;
	};
};
export type ShopifyOutputs = {
	'shopify.getArticle': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		blogHandle?: string | null;
		handle?: string | null;
		article?: Article | null;
		commentsPage?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.getCollection': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		collection?: {
			id?: string | null;
			gid?: string | null;
			handle?: string | null;
			title?: string | null;
			url?: string | null;
			description?: string | null;
			descriptionHtml?: string | null;
			seo?: {
				title?: string | null;
				description?: string | null;
			} | null;
			image?: Image | null;
			updatedAt?: string | null;
			productsCount?: number | null;
			filters?: Array<Filter> | null;
		} | null;
		warnings?: Array<string> | null;
	}>;
	'shopify.getPage': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		page?: Page | null;
	}>;
	'shopify.getProduct': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		product?: {
			id?: string | null;
			gid?: string | null;
			handle?: string | null;
			url?: string | null;
			title?: string | null;
			vendor?: string | null;
			productType?: string | null;
			tags?: Array<string> | null;
			availableForSale?: boolean | null;
			updatedAt?: string | null;
			priceRange?: PriceRange | null;
			compareAtPriceRange?: PriceRange | null;
			featuredImage?: Image | null;
			description?: string | null;
			descriptionHtml?: string | null;
			isGiftCard?: boolean | null;
			createdAt?: string | null;
			publishedAt?: string | null;
			hasOnlyDefaultVariant?: boolean | null;
			category?: {
				id?: string | null;
				name?: string | null;
			} | null;
			seo?: {
				title?: string | null;
				description?: string | null;
			} | null;
			options?: Array<{
				id?: string | null;
				name?: string | null;
				values?: Array<string> | null;
				swatches?: Array<{
					value?: string | null;
					color?: string | null;
				}> | null;
			}> | null;
			variants?: Array<{
				id?: string | null;
				title?: string | null;
				sku?: string | null;
				barcode?: string | null;
				createdAt?: string | null;
				updatedAt?: string | null;
				available?: boolean | null;
				currentlyNotInStock?: boolean | null;
				price?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				compareAtPrice?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				options?: Array<{
					name?: string | null;
					value?: string | null;
				}> | null;
				weight?: {
					value?: number | null;
					unit?: string | null;
				} | null;
				requiresShipping?: boolean | null;
				taxable?: boolean | null;
				inventoryQuantity?: number | null;
				inventoryPolicy?: string | null;
				inventoryManagement?: string | null;
				image?: Image | null;
				quantityRule?: {
					min?: number | null;
					max?: number | null;
					increment?: number | null;
				} | null;
				taxCode?: string | null;
				unitPrice?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				unitPriceMeasurement?: {
					measuredType?: string | null;
					quantityUnit?: string | null;
					quantityValue?: number | null;
					referenceUnit?: string | null;
					referenceValue?: number | null;
				} | null;
				sellingPlanAllocations?: Array<{
					sellingPlan?: {
						id?: string | null;
						name?: string | null;
					} | null;
				}> | null;
			}> | null;
			images?: Array<Image> | null;
			media?: Array<{
				id?: string | null;
				type?: string | null;
				alt?: string | null;
				previewUrl?: string | null;
				width?: number | null;
				height?: number | null;
				position?: number | null;
				sources?: Array<{
					url?: string | null;
					mimeType?: string | null;
				}> | null;
				embedUrl?: string | null;
				host?: string | null;
			}> | null;
			collections?: Array<{
				id?: string | null;
				handle?: string | null;
				title?: string | null;
			}> | null;
			sellingPlanGroups?: Array<{
				id?: string | null;
				name?: string | null;
				options?: Array<{
					name?: string | null;
					position?: number | null;
					values?: Array<string> | null;
				}> | null;
				plans?: Array<{
					id?: string | null;
					name?: string | null;
					description?: string | null;
					recurringDeliveries?: boolean | null;
					options?: Array<{
						name?: string | null;
						position?: number | null;
						value?: string | null;
					}> | null;
				}> | null;
			}> | null;
			requiresSellingPlan?: boolean | null;
			templateSuffix?: string | null;
		} | null;
		variantsTruncated?: boolean | null;
		imagesTruncated?: boolean | null;
		mediaTruncated?: boolean | null;
		stockAvailable?: boolean | null;
		warnings?: Array<string> | null;
	}>;
	'shopify.getProductMetafields': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		handle?: string | null;
		metafieldsAvailable?: boolean | null;
		metafields?: Array<{
			namespace?: string | null;
			key?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
	}>;
	'shopify.getProductReviewSummary': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		handle?: string | null;
		reviewsAvailable?: boolean | null;
		summary?: {
			rating?: number | null;
			ratingCount?: number | null;
			distribution?: {
				one?: number | null;
				two?: number | null;
				three?: number | null;
				four?: number | null;
				five?: number | null;
			} | null;
			recommendedCount?: number | null;
			mediaCount?: number | null;
		} | null;
	}>;
	'shopify.getProductsBatch': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		results?: Array<{
			handle?: string | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			product?: Product | null;
		}> | null;
		summary?: {
			requested?: number | null;
			found?: number | null;
			notFound?: number | null;
		} | null;
		warnings?: Array<string> | null;
	}>;
	'shopify.getStore': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: {
			id?: number | null;
			gid?: string | null;
			name?: string | null;
			description?: string | null;
			domain?: string | null;
			url?: string | null;
			myshopifyDomain?: string | null;
			currency?: string | null;
			moneyFormat?: string | null;
			country?: string | null;
			address?: {
				city?: string | null;
				province?: string | null;
				country?: string | null;
			} | null;
			counts?: {
				products?: number | null;
				collections?: number | null;
			} | null;
			shipsToCountries?: Array<string> | null;
			payment?: {
				cardBrands?: Array<string> | null;
				digitalWallets?: Array<string> | null;
				presentmentCurrencies?: Array<string> | null;
				shopPayInstallments?: boolean | null;
			} | null;
			brand?: {
				logoUrl?: string | null;
				slogan?: string | null;
				shortDescription?: string | null;
			} | null;
			market?: {
				country?: string | null;
				countryName?: string | null;
				language?: string | null;
				languageName?: string | null;
			} | null;
			markets?: Array<{
				code?: string | null;
				name?: string | null;
			}> | null;
			languages?: Array<{
				code?: string | null;
				endonym?: string | null;
			}> | null;
			policies?: Array<{
				type?:
					| 'privacy'
					| 'refund'
					| 'shipping'
					| 'terms_of_service'
					| 'terms_of_sale'
					| 'subscription'
					| 'contact'
					| 'legal_notice'
					| (string & {})
					| null;
				title?: string | null;
				url?: string | null;
			}> | null;
			agentCommerce?: {
				version?: string | null;
				supportedVersions?: Array<string> | null;
				capabilities?: Array<string> | null;
				transports?: Array<string> | null;
			} | null;
		} | null;
	}>;
	'shopify.getStoreMenu': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		handle?: string | null;
		menu?: {
			id?: string | null;
			title?: string | null;
			itemsCount?: number | null;
			truncated?: boolean | null;
			items?: Array<{
				id?: string | null;
				title?: string | null;
				type?: string | null;
				url?: string | null;
				resourceId?: string | null;
				tags?: Array<string> | null;
				items?: Array<{
					id?: string | null;
					title?: string | null;
					type?: string | null;
					url?: string | null;
					resourceId?: string | null;
					tags?: Array<string> | null;
					items?: Array<{
						id?: string | null;
						title?: string | null;
						type?: string | null;
						url?: string | null;
						resourceId?: string | null;
						tags?: Array<string> | null;
						items?: Array<{
							id?: string | null;
							title?: string | null;
							type?: string | null;
							url?: string | null;
							resourceId?: string | null;
							tags?: Array<string> | null;
						}> | null;
					}> | null;
				}> | null;
			}> | null;
		} | null;
	}>;
	'shopify.getStorePolicies': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		policies?: Array<{
			type?:
				| 'privacy'
				| 'refund'
				| 'shipping'
				| 'terms_of_service'
				| 'terms_of_sale'
				| 'subscription'
				| 'contact'
				| 'legal_notice'
				| (string & {})
				| null;
			title?: string | null;
			handle?: string | null;
			id?: string | null;
			url?: string | null;
			body?: string | null;
		}> | null;
	}>;
	'shopify.listArticles': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		blogHandle?: string | null;
		blog?: {
			id?: string | null;
			handle?: string | null;
			title?: string | null;
		} | null;
		articles?: Array<Article> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.listBlogs': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		blogs?: Array<{
			id?: string | null;
			gid?: string | null;
			handle?: string | null;
			title?: string | null;
			url?: string | null;
			seo?: {
				title?: string | null;
				description?: string | null;
			} | null;
			authors?: Array<{
				name?: string | null;
				bio?: string | null;
			}> | null;
			articles?: Array<Article> | null;
			articlesHasMore?: boolean | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.listCollectionProducts': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		collection?: {
			id?: string | null;
			handle?: string | null;
			title?: string | null;
		} | null;
		products?: Array<Product> | null;
		filters?: Array<Filter> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		warnings?: Array<string> | null;
	}>;
	'shopify.listCollections': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		collections?: Array<{
			id?: string | null;
			gid?: string | null;
			handle?: string | null;
			title?: string | null;
			url?: string | null;
			description?: string | null;
			descriptionHtml?: string | null;
			seo?: {
				title?: string | null;
				description?: string | null;
			} | null;
			image?: Image | null;
			updatedAt?: string | null;
			productsCount?: number | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.listPages': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		pages?: Array<Page> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.listProductAvailability': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		handle?: string | null;
		variants?: Array<{
			variantId?: string | null;
			variantTitle?: string | null;
			locations?: Array<{
				name?: string | null;
				available?: boolean | null;
				pickUpTime?: string | null;
			}> | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.listProductRecommendations': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		handle?: string | null;
		intent?: 'related' | 'complementary' | (string & {}) | null;
		products?: Array<Product> | null;
		warnings?: Array<string> | null;
	}>;
	'shopify.listProductReviews': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		handle?: string | null;
		reviewsAvailable?: boolean | null;
		reviews?: Array<Review> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.listProducts': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		products?: Array<Product> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		warnings?: Array<string> | null;
		truncated?: boolean | null;
	}>;
	'shopify.listStoreLocations': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		locations?: Array<{
			id?: string | null;
			name?: string | null;
			address?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				province?: string | null;
				provinceCode?: string | null;
				zip?: string | null;
				country?: string | null;
				countryCode?: string | null;
				latitude?: number | null;
				longitude?: number | null;
				phone?: string | null;
				formatted?: Array<string> | null;
			} | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.listStoreRedirects': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		redirects?: Array<{
			id?: string | null;
			path?: string | null;
			target?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.listStoreReviews': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		reviewsAvailable?: boolean | null;
		reviews?: Array<Review> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.listStoreSitemap': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		type?: string | null;
		sitemaps?: Array<{
			url?: string | null;
			type?: string | null;
			page?: number | null;
			locale?: string | null;
			from?: string | null;
			to?: string | null;
		}> | null;
		entries?: Array<{
			url?: string | null;
			handle?: string | null;
			type?: string | null;
			lastModified?: string | null;
			image?: {
				url?: string | null;
				title?: string | null;
				caption?: string | null;
			} | null;
		}> | null;
		truncated?: boolean | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'shopify.search': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		query?: string | null;
		type?: Array<'product' | 'article' | 'page' | (string & {})> | null;
		totalCount?: number | null;
		totalCountCapped?: boolean | null;
		products?: Array<{
			id?: string | null;
			gid?: string | null;
			handle?: string | null;
			url?: string | null;
			title?: string | null;
			vendor?: string | null;
			productType?: string | null;
			tags?: Array<string> | null;
			availableForSale?: boolean | null;
			updatedAt?: string | null;
			priceRange?: PriceRange | null;
			compareAtPriceRange?: PriceRange | null;
			featuredImage?: Image | null;
		}> | null;
		articles?: Array<{
			id?: string | null;
			handle?: string | null;
			title?: string | null;
			url?: string | null;
			excerpt?: string | null;
			author?: string | null;
			publishedAt?: string | null;
			tags?: Array<string> | null;
			image?: Image | null;
		}> | null;
		pages?: Array<{
			id?: string | null;
			handle?: string | null;
			title?: string | null;
			url?: string | null;
			bodySummary?: string | null;
			updatedAt?: string | null;
		}> | null;
		filters?: Array<Filter> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		warnings?: Array<string> | null;
	}>;
	'shopify.suggestSearch': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'private'
			| 'restricted'
			| (string & {})
			| null;
		store?: string | null;
		query?: string | null;
		products?: Array<{
			id?: string | null;
			gid?: string | null;
			handle?: string | null;
			url?: string | null;
			title?: string | null;
			vendor?: string | null;
			productType?: string | null;
			tags?: Array<string> | null;
			availableForSale?: boolean | null;
			updatedAt?: string | null;
			priceRange?: PriceRange | null;
			compareAtPriceRange?: PriceRange | null;
			featuredImage?: Image | null;
			body?: string | null;
			variants?: Array<{
				id?: string | null;
				title?: string | null;
				price?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
				available?: boolean | null;
				url?: string | null;
				image?: string | null;
			}> | null;
		}> | null;
		collections?: Array<{
			id?: string | null;
			handle?: string | null;
			title?: string | null;
			url?: string | null;
			body?: string | null;
			publishedAt?: string | null;
			image?: Image | null;
		}> | null;
		pages?: Array<{
			id?: string | null;
			handle?: string | null;
			title?: string | null;
			url?: string | null;
			body?: string | null;
			author?: string | null;
			publishedAt?: string | null;
		}> | null;
		articles?: Array<{
			id?: string | null;
			handle?: string | null;
			title?: string | null;
			url?: string | null;
			body?: string | null;
			summaryHtml?: string | null;
			author?: string | null;
			publishedAt?: string | null;
			tags?: Array<string> | null;
			image?: Image | null;
		}> | null;
		queries?: Array<{
			text?: string | null;
			styledText?: string | null;
			url?: string | null;
		}> | null;
		warnings?: Array<string> | null;
	}>;
};
