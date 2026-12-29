// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Apps = {
	id?: number | null;
	type?:
		| 'game'
		| 'dlc'
		| 'demo'
		| 'software'
		| 'video'
		| 'music'
		| 'hardware'
		| 'mod'
		| 'series'
		| 'advertising'
		| 'unknown'
		| (string & {})
		| null;
	name?: string | null;
	url?: string | null;
	isFree?: boolean | null;
	releaseDate?: string | null;
	comingSoon?: boolean | null;
	developers?: Array<string> | null;
	publishers?: Array<string> | null;
	tagIds?: Array<number> | null;
	reviews?: Review | null;
	price?: Price | null;
	imageUrl?: string | null;
};
export type Image = {
	header?: string | null;
	capsule?: string | null;
	background?: string | null;
	library?: string | null;
	libraryHero?: string | null;
};
export type Language = {
	language?: string | null;
	code?: string | null;
	interface?: boolean | null;
	fullAudio?: boolean | null;
	subtitles?: boolean | null;
};
export type Page = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
};
export type Page2 = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Period = {
	date?: string | null;
	positive?: number | null;
	negative?: number | null;
};
export type Platform = {
	windows?: boolean | null;
	mac?: boolean | null;
	linux?: boolean | null;
	vr?: boolean | null;
	steamDeck?:
		| 'unknown'
		| 'unsupported'
		| 'playable'
		| 'verified'
		| (string & {})
		| null
		| null;
	steamOs?:
		| 'unknown'
		| 'unsupported'
		| 'playable'
		| 'verified'
		| (string & {})
		| null
		| null;
	steamMachine?:
		| 'unknown'
		| 'unsupported'
		| 'playable'
		| 'verified'
		| (string & {})
		| null
		| null;
	steamFrame?:
		| 'unknown'
		| 'unsupported'
		| 'playable'
		| 'verified'
		| (string & {})
		| null
		| null;
};
export type Price = {
	currency?: string | null;
	initial?: number | null;
	final?: number | null;
	discountPercent?: number | null;
	initialFormatted?: string | null;
	finalFormatted?: string | null;
};
export type PurchaseOption = {
	packageId?: number | null;
	bundleId?: number | null;
	name?: string | null;
	price?: Price | null;
	canGift?: boolean | null;
};
export type Review = {
	count?: number | null;
	percentPositive?: number | null;
	score?: number | null;
	label?: string | null;
};
export type Screenshot = {
	thumbnailUrl?: string | null;
	url?: string | null;
	mature?: boolean | null;
};
export type Special = {
	type?: 'app' | 'package' | 'bundle' | (string & {}) | null;
	id?: number | null;
	name?: string | null;
	url?: string | null;
	imageUrl?: string | null;
	capsuleUrl?: string | null;
	discounted?: boolean | null;
	price?: Price | null;
	discountEndsAt?: string | null;
	platforms?: {
		windows?: boolean | null;
		mac?: boolean | null;
		linux?: boolean | null;
	} | null;
	controllerSupport?: string | null;
};
export type Tags = {
	id?: number | null;
	name?: string | null;
	votes?: number | null;
};
export type Trailer = {
	name?: string | null;
	thumbnailUrl?: string | null;
	mp4Url?: string | null;
	webmUrl?: string | null;
	hlsUrl?: string | null;
	dashUrl?: string | null;
	dashAv1Url?: string | null;
	highlight?: boolean | null;
};
export type SteamInputs = {
	'steam.browseApps': {
		type?:
			| 'game'
			| 'dlc'
			| 'demo'
			| 'software'
			| 'video'
			| 'hardware'
			| 'mod'
			| 'series'
			| 'music';
		tags?: Array<number> | string;
		excludeTags?: Array<number> | string;
		status?: 'released' | 'coming_soon' | 'any';
		price?: 'free' | 'paid';
		minDiscount?: number;
		minReviewScore?: number;
		releasedFrom?: string;
		releasedTo?: string;
		contentDescriptors?: Array<number> | string;
		excludeContentDescriptors?: Array<number> | string;
		parentAppId?: number | string;
		sort?: 'popular' | 'name' | 'appid';
		fields?: 'compact' | 'ids';
		country?: string;
		language?: string;
		limit?: number;
		page?: number;
	};
	'steam.getApp': {
		appId: number | string;
		country?: string;
		language?: string;
	};
	'steam.getAppAchievements': {
		appId: number | string;
		language?: string;
	};
	'steam.getAppCommunity': {
		appId: number | string;
	};
	'steam.getAppNews': {
		appId: number | string;
		limit?: number;
		before?: string;
		feeds?: string;
		full?: boolean;
		cursor?: string;
	};
	'steam.getAppPlayers': {
		appId: number | string;
	};
	'steam.getAppReviews': {
		appId: number | string;
		language?: string;
		sort?: 'recent' | 'updated' | 'helpful';
		sentiment?: 'all' | 'positive' | 'negative';
		purchase?: 'all' | 'steam' | 'other';
		minPlaytimeHours?: number | null;
		maxPlaytimeHours?: number | null;
		from?: string;
		to?: string;
		days?: number;
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'steam.getAppReviewsHistogram': {
		appId: number | string;
	};
	'steam.getAppReviewsSummary': {
		appId: number | string;
		language?: string;
		purchase?: 'all' | 'steam' | 'other';
	};
	'steam.getAppsBatch': {
		ids: Array<number | string> | string;
		fields?: 'compact' | 'full';
		country?: string;
		language?: string;
	};
	'steam.getCharts': {
		chart?: 'most_played' | 'daily_peak' | 'top_sellers';
		country?: string;
		week?: string;
		language?: string;
		limit?: number;
	};
	'steam.getFeatured': {
		country?: string;
		language?: string;
	};
	'steam.getGroup': {
		name: string;
	};
	'steam.getHardwareSurvey': Record<string, never>;
	'steam.getMarketItemPrice': {
		appId: number | string;
		name: string;
		currency?: number;
	};
	'steam.listTags': {
		language?: string;
		popular?: boolean;
	};
	'steam.searchApps': {
		query?: string;
		category?:
			| 'games'
			| 'software'
			| 'dlc'
			| 'demos'
			| 'mods'
			| 'hardware'
			| 'videos'
			| 'soundtracks';
		tags?: Array<number> | string;
		developer?: string;
		publisher?: string;
		sort?:
			| 'relevance'
			| 'released'
			| 'name'
			| 'price_low'
			| 'price_high'
			| 'reviews';
		onSale?: boolean;
		os?: 'windows' | 'mac' | 'linux';
		maxPrice?: 'free' | (number | null) | unknown;
		supportedLanguage?: string;
		country?: string;
		language?: string;
		limit?: number;
		page?: number;
	};
	'steam.searchMarketItems': {
		query?: string;
		appId?: number | string;
		page?: number;
	};
	'steam.suggestApps': {
		query: string;
		country?: string;
		language?: string;
	};
};
export type SteamOutputs = {
	'steam.browseApps': SocialfetchResult<{
		country?: string | null;
		total?: number | null;
		fields?: 'compact' | 'ids' | (string & {}) | null;
		ids?: Array<number> | null;
		apps?: Array<Apps> | null;
		page?: Page | null;
	}>;
	'steam.getApp': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		appId?: number | null;
		country?: string | null;
		app?: {
			id?: number | null;
			type?:
				| 'game'
				| 'dlc'
				| 'demo'
				| 'software'
				| 'video'
				| 'music'
				| 'hardware'
				| 'mod'
				| 'series'
				| 'advertising'
				| 'unknown'
				| (string & {})
				| null;
			name?: string | null;
			url?: string | null;
			isFree?: boolean | null;
			releaseDate?: string | null;
			comingSoon?: boolean | null;
			developers?: Array<string> | null;
			publishers?: Array<string> | null;
			tagIds?: Array<number> | null;
			reviews?: Review | null;
			price?: Price | null;
			imageUrl?: string | null;
			shortDescription?: string | null;
			description?: string | null;
			descriptionText?: string | null;
			requiredAge?: number | null;
			website?: string | null;
			support?: {
				url?: string | null;
				email?: string | null;
			} | null;
			franchises?: Array<string> | null;
			parentAppId?: number | null;
			dlcIds?: Array<number> | null;
			demoIds?: Array<number> | null;
			packageIds?: Array<number> | null;
			releaseDateText?: string | null;
			earlyAccess?: boolean | null;
			platforms?: Platform | null;
			categories?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			genres?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			tags?: Array<Tags> | null;
			languages?: Array<Language> | null;
			controllerSupport?: string | null;
			contentDescriptors?: {
				ids?: Array<number> | null;
				notes?: string | null;
			} | null;
			ratings?: Array<{
				agency?: string | null;
				rating?: string | null;
				descriptors?: string | null;
				requiredAge?: number | null;
				generated?: boolean | null;
				banned?: boolean | null;
				interactiveElements?: string | null;
			}> | null;
			metacritic?: {
				score?: number | null;
				url?: string | null;
			} | null;
			recommendationCount?: number | null;
			achievementCount?: number | null;
			requirements?: {
				windows?: {
					minimum?: string | null;
					recommended?: string | null;
				} | null;
				mac?: {
					minimum?: string | null;
					recommended?: string | null;
				} | null;
				linux?: {
					minimum?: string | null;
					recommended?: string | null;
				} | null;
			} | null;
			legal?: {
				notice?: string | null;
				drm?: string | null;
				thirdPartyAccount?: string | null;
			} | null;
			images?: Image | null;
			screenshots?: Array<Screenshot> | null;
			trailers?: Array<Trailer> | null;
			purchaseOptions?: Array<PurchaseOption> | null;
			reviewSummary?: {
				allLanguages?: Review | null;
				requestedLanguage?: Review | null;
			} | null;
			antiCheat?: {
				name?: string | null;
				kernelMode?: boolean | null;
				bootProtection?: string | null;
			} | null;
			aiDisclosure?: string | null;
			links?: Array<{
				type?: number | null;
				platform?: string | null;
				url?: string | null;
				text?: string | null;
			}> | null;
		} | null;
		unavailableInCountry?: boolean | null;
		name?: string | null;
		incomplete?: Array<'store_item' | 'tag_names' | (string & {})> | null;
	}>;
	'steam.getAppAchievements': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		appId?: number | null;
		total?: number | null;
		achievements?: Array<{
			name?: string | null;
			title?: string | null;
			description?: string | null;
			hidden?: boolean | null;
			unlockedPercent?: number | null;
			iconUrl?: string | null;
			iconGrayUrl?: string | null;
		}> | null;
	}>;
	'steam.getAppCommunity': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		appId?: number | null;
		hubAccess?:
			| 'open'
			| 'mature_content_check'
			| 'login_required'
			| 'none'
			| (string & {})
			| null
			| null;
		hubAppId?: number | null;
		name?: string | null;
		url?: string | null;
		inGame?: number | null;
		inGroupChat?: number | null;
	}>;
	'steam.getAppNews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		appId?: number | null;
		itemCount?: number | null;
		news?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			author?: string | null;
			contents?: string | null;
			publishedAt?: string | null;
			feed?: {
				name?: string | null;
				label?: string | null;
				type?: number | null;
			} | null;
			isExternal?: boolean | null;
			tags?: Array<string> | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'steam.getAppPlayers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		appId?: number | null;
		playerCount?: number | null;
	}>;
	'steam.getAppReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		appId?: number | null;
		summary?: {
			totalReviews?: number | null;
			positive?: number | null;
			negative?: number | null;
			score?: number | null;
			scoreLabel?: string | null;
		} | null;
		reviews?: Array<{
			id?: string | null;
			url?: string | null;
			language?: string | null;
			text?: string | null;
			recommended?: boolean | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			helpfulVotes?: number | null;
			funnyVotes?: number | null;
			helpfulScore?: number | null;
			commentCount?: number | null;
			steamPurchase?: boolean | null;
			receivedForFree?: boolean | null;
			earlyAccess?: boolean | null;
			primarilySteamDeck?: boolean | null;
			refunded?: boolean | null;
			reactions?: Array<{
				type?: number | null;
				count?: number | null;
			}> | null;
			hardware?: {
				os?: string | null;
				cpu?: string | null;
				gpu?: string | null;
				ramMb?: number | null;
				vramMb?: number | null;
			} | null;
			developerResponse?: {
				text?: string | null;
				respondedAt?: string | null;
			} | null;
			author?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
				avatarUrl?: string | null;
				gamesOwned?: number | null;
				reviewCount?: number | null;
				playtimeMinutes?: number | null;
				playtimeAtReviewMinutes?: number | null;
				playtimeLastTwoWeeksMinutes?: number | null;
				deckPlaytimeAtReviewMinutes?: number | null;
				lastPlayedAt?: string | null;
			} | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'steam.getAppReviewsHistogram': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		appId?: number | null;
		granularity?: 'month' | 'week' | (string & {}) | null | null;
		periods?: Array<Period> | null;
		recentDays?: Array<Period> | null;
	}>;
	'steam.getAppReviewsSummary': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		appId?: number | null;
		language?: string | null;
		purchase?: 'all' | 'steam' | 'other' | (string & {}) | null;
		summary?: {
			totalReviews?: number | null;
			positive?: number | null;
			negative?: number | null;
			score?: number | null;
			scoreLabel?: string | null;
			percentPositive?: number | null;
		} | null;
	}>;
	'steam.getAppsBatch': SocialfetchResult<{
		country?: string | null;
		fields?: 'compact' | 'full' | (string & {}) | null;
		apps?: Array<{
			appId?: number | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			app?:
				| {
						id?: number | null;
						type?:
							| 'game'
							| 'dlc'
							| 'demo'
							| 'software'
							| 'video'
							| 'music'
							| 'hardware'
							| 'mod'
							| 'series'
							| 'advertising'
							| 'unknown'
							| (string & {})
							| null;
						name?: string | null;
						url?: string | null;
						isFree?: boolean | null;
						releaseDate?: string | null;
						comingSoon?: boolean | null;
						developers?: Array<string> | null;
						publishers?: Array<string> | null;
						tagIds?: Array<number> | null;
						reviews?: Review | null;
						price?: Price | null;
						imageUrl?: string | null;
						shortDescription?: string | null;
						franchises?: Array<string> | null;
						platforms?: Platform | null;
						categoryIds?: Array<number> | null;
						tags?: Array<Tags> | null;
						languages?: Array<Language> | null;
						trailers?: Array<Trailer> | null;
						screenshots?: Array<Screenshot> | null;
						purchaseOptions?: Array<PurchaseOption> | null;
						images?: Image | null;
				  }
				| Apps
				| unknown
				| null;
			unavailableInCountry?: boolean | null;
			name?: string | null;
		}> | null;
	}>;
	'steam.getCharts': SocialfetchResult<{
		chart?: 'most_played' | 'daily_peak' | 'top_sellers' | (string & {}) | null;
		country?: string | null;
		asOf?: string | null;
		entries?: Array<{
			rank?: number | null;
			appId?: number | null;
			name?: string | null;
			url?: string | null;
			isFree?: boolean | null;
			price?: Price | null;
			currentPlayers?: number | null;
			peakPlayers?: number | null;
			lastWeekRank?: number | null;
			consecutiveWeeks?: number | null;
		}> | null;
	}>;
	'steam.getFeatured': SocialfetchResult<{
		country?: string | null;
		specials?: Array<Special> | null;
		comingSoon?: Array<Special> | null;
		topSellers?: Array<Special> | null;
		newReleases?: Array<Special> | null;
	}>;
	'steam.getGroup': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		name?: string | null;
		group?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
			headline?: string | null;
			summary?: string | null;
			avatarUrl?: string | null;
			memberCount?: number | null;
			online?: number | null;
			inGame?: number | null;
			inChat?: number | null;
		} | null;
	}>;
	'steam.getHardwareSurvey': SocialfetchResult<{
		month?: string | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			top?: {
				name?: string | null;
				percent?: number | null;
				change?: number | null;
			} | null;
			items?: Array<{
				name?: string | null;
				percent?: number | null;
				change?: number | null;
				group?: boolean | null;
			}> | null;
		}> | null;
	}>;
	'steam.getMarketItemPrice': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		appId?: number | null;
		name?: string | null;
		currency?: number | null;
		lowestPrice?: string | null;
		medianPrice?: string | null;
		volume?: number | null;
	}>;
	'steam.listTags': SocialfetchResult<{
		language?: string | null;
		popular?: boolean | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
	}>;
	'steam.searchApps': SocialfetchResult<{
		country?: string | null;
		total?: number | null;
		results?: Array<{
			id?: number | null;
			type?: 'app' | 'package' | 'bundle' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			releaseDateText?: string | null;
			platforms?: {
				windows?: boolean | null;
				mac?: boolean | null;
				linux?: boolean | null;
			} | null;
			reviews?: Review | null;
			isFree?: boolean | null;
			price?: Price | null;
			tagIds?: Array<number> | null;
		}> | null;
		page?: Page | null;
	}>;
	'steam.searchMarketItems': SocialfetchResult<{
		total?: number | null;
		items?: Array<{
			name?: string | null;
			hashName?: string | null;
			appId?: number | null;
			appName?: string | null;
			listings?: number | null;
			lowestPriceCents?: number | null;
			lowestPrice?: string | null;
			iconUrl?: string | null;
			type?: string | null;
			tradable?: boolean | null;
		}> | null;
		page?: Page | null;
	}>;
	'steam.suggestApps': SocialfetchResult<{
		query?: string | null;
		country?: string | null;
		results?: Array<{
			id?: number | null;
			type?: 'app' | 'package' | 'bundle' | (string & {}) | null;
			name?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			price?: Price | null;
			metascore?: number | null;
			platforms?: {
				windows?: boolean | null;
				mac?: boolean | null;
				linux?: boolean | null;
			} | null;
			controllerSupport?: string | null;
		}> | null;
	}>;
};
