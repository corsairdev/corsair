// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type App = {
	id?: number | null;
	bundleId?: string | null;
	name?: string | null;
	url?: string | null;
	platforms?: Array<'ios' | 'mac' | (string & {})> | null;
	deviceFamilies?: Array<'iphone' | 'ipad' | 'ipod' | (string & {})> | null;
	developer?: {
		id?: number | null;
		name?: string | null;
		url?: string | null;
	} | null;
	seller?: {
		name?: string | null;
		url?: string | null;
	} | null;
	price?: {
		amount?: number | null;
		currency?: string | null;
		formatted?: string | null;
	} | null;
	ratings?: {
		average?: number | null;
		count?: number | null;
		currentVersion?: {
			average?: number | null;
			count?: number | null;
		} | null;
	} | null;
	ageRating?: string | null;
	contentAdvisories?: Array<string> | null;
	genres?: Array<{
		id?: number | null;
		name?: string | null;
	}> | null;
	primaryGenre?: {
		id?: number | null;
		name?: string | null;
	} | null;
	currentVersion?: {
		version?: string | null;
		releasedAt?: string | null;
		notes?: string | null;
	} | null;
	releasedAt?: string | null;
	minimumOsVersion?: string | null;
	fileSizeBytes?: number | null;
	languages?: Array<string> | null;
	features?: Array<string> | null;
	gameCenter?: boolean | null;
	supportsDeviceLicensing?: boolean | null;
	description?: string | null;
	icon?: {
		url60?: string | null;
		url100?: string | null;
		url512?: string | null;
	} | null;
	screenshots?: {
		iphone?: Array<string> | null;
		ipad?: Array<string> | null;
		appleTv?: Array<string> | null;
		mac?: Array<string> | null;
	} | null;
};
export type AppStore = {
	chart?: string | null;
	genreId?: number | null;
	genre?: string | null;
	rank?: number | null;
};
export type Page = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
};
export type Purpose = {
	id?: string | null;
	title?: string | null;
	categories?: Array<{
		id?: string | null;
		title?: string | null;
		dataTypes?: Array<string> | null;
	}> | null;
};
export type Rating = {
	average?: number | null;
	count?: number | null;
	histogram?: {
		five?: number | null;
		four?: number | null;
		three?: number | null;
		two?: number | null;
		one?: number | null;
	} | null;
};
export type SimilarApp = {
	id?: number | null;
	bundleId?: string | null;
	name?: string | null;
	subtitle?: string | null;
	developerName?: string | null;
	rating?: number | null;
	ratingCountText?: string | null;
	ageRating?: string | null;
	url?: string | null;
};
export type AppleAppStoreInputs = {
	'appleAppStore.getApp': {
		appId: string | number;
		country?: string;
		language?: string;
	};
	'appleAppStore.getAppDetails': {
		appId: string | number;
		country?: string;
	};
	'appleAppStore.getApps': {
		url: Array<string> | string;
		country?: string;
		language?: string;
	};
	'appleAppStore.getDeveloper': {
		developerId: string | number;
		country?: string;
		language?: string;
	};
	'appleAppStore.listCharts': {
		country?: string;
		chart?:
			| 'top-free'
			| 'top-paid'
			| 'top-grossing'
			| 'new'
			| 'new-free'
			| 'new-paid';
		platform?: 'iphone' | 'ipad' | 'mac';
		genre?: number;
		limit?: number;
	};
	'appleAppStore.listInAppPurchases': {
		appId: string | number;
		country?: string;
		page?: number;
	};
	'appleAppStore.listReviews': {
		appId: string | number;
		country?: string;
		sort?: 'recent' | 'helpful' | 'favorable' | 'critical';
		page?: number;
		labels?: boolean;
	};
	'appleAppStore.searchApps': {
		query: string;
		country?: string;
		language?: string;
		platform?: 'iphone' | 'ipad' | 'mac';
		limit?: number;
	};
};
export type AppleAppStoreOutputs = {
	'appleAppStore.getApp': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storefront?: string | null;
		app?: App | null;
	}>;
	'appleAppStore.getAppDetails': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storefront?: string | null;
		sources?: {
			page?: 'ok' | 'failed' | 'skipped' | (string & {}) | null;
			catalogue?: 'ok' | 'failed' | 'skipped' | (string & {}) | null;
		} | null;
		details?: {
			id?: number | null;
			bundleId?: string | null;
			name?: string | null;
			subtitle?: string | null;
			url?: string | null;
			developer?: {
				id?: number | null;
				name?: string | null;
				url?: string | null;
			} | null;
			platforms?: Array<
				'ios' | 'mac' | 'tv' | 'watch' | 'vision' | 'messages' | (string & {})
			> | null;
			isEditorsChoice?: boolean | null;
			editorsChoiceNote?: string | null;
			ratings?: Rating | null;
			chartPosition?: {
				rank?: number | null;
				category?: string | null;
			} | null;
			ageRating?: string | null;
			ageRatingDetails?: Array<string> | null;
			hasInAppPurchases?: boolean | null;
			inAppPurchases?: Array<{
				name?: string | null;
				price?: string | null;
			}> | null;
			topInAppPurchases?: Array<{
				id?: number | null;
				productId?: string | null;
				name?: string | null;
				description?: string | null;
				isSubscription?: boolean | null;
			}> | null;
			currentVersion?: {
				version?: string | null;
				releasedAt?: string | null;
				notes?: string | null;
			} | null;
			versionHistory?: Array<{
				version?: string | null;
				releasedAt?: string | null;
				notes?: string | null;
			}> | null;
			privacy?: {
				policyUrl?: string | null;
				types?: Array<{
					id?: string | null;
					title?: string | null;
					description?: string | null;
					categories?: Array<{
						id?: string | null;
						title?: string | null;
						dataTypes?: Array<string> | null;
					}> | null;
					purposes?: Array<Purpose> | null;
				}> | null;
			} | null;
			developerLinks?: Array<{
				type?: 'website' | 'support' | 'other' | (string & {}) | null;
				label?: string | null;
				url?: string | null;
			}> | null;
			compatibility?: Array<{
				device?: string | null;
				requirement?: string | null;
			}> | null;
			capabilities?: Array<{
				type?: string | null;
				title?: string | null;
				description?: string | null;
			}> | null;
			accessibilityFeatures?: Array<string> | null;
			accessibilityUrl?: string | null;
			copyright?: string | null;
			events?: Array<{
				id?: string | null;
				title?: string | null;
				subtitle?: string | null;
				detail?: string | null;
				kind?: string | null;
				startAt?: string | null;
				endAt?: string | null;
			}> | null;
			featuredReviews?: Array<{
				id?: string | null;
				title?: string | null;
				body?: string | null;
				rating?: number | null;
				author?: {
					name?: string | null;
				} | null;
				postedAt?: string | null;
				developerReply?: {
					id?: string | null;
					body?: string | null;
					postedAt?: string | null;
				} | null;
			}> | null;
			similarApps?: Array<SimilarApp> | null;
			developerApps?: Array<SimilarApp> | null;
			featuredIn?: Array<{
				title?: string | null;
				heading?: string | null;
				url?: string | null;
			}> | null;
			bundleParents?: Array<SimilarApp> | null;
			screenshots?: {
				iphone?: Array<string> | null;
				ipad?: Array<string> | null;
				mac?: Array<string> | null;
				appleTv?: Array<string> | null;
				watch?: Array<string> | null;
				vision?: Array<string> | null;
				messages?: Array<string> | null;
			} | null;
			previewVideos?: Array<{
				platform?:
					| 'iphone'
					| 'ipad'
					| 'mac'
					| 'tv'
					| 'watch'
					| 'vision'
					| 'other'
					| (string & {})
					| null;
				url?: string | null;
				posterUrl?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
		} | null;
		catalogue?: {
			ratings?: Rating | null;
			ageRating?: {
				label?: string | null;
				value?: number | null;
				description?: string | null;
				descriptors?: Array<string> | null;
			} | null;
			chartPositions?: {
				appStore?: AppStore | null;
				messages?: AppStore | null;
			} | null;
			privacy?: {
				managePrivacyChoicesUrl?: string | null;
				types?: Array<{
					id?: string | null;
					title?: string | null;
					description?: string | null;
					categories?: Array<{
						id?: string | null;
						title?: string | null;
						dataTypes?: Array<string> | null;
					}> | null;
					purposes?: Array<Purpose> | null;
				}> | null;
			} | null;
			requirements?: Array<{
				deviceFamily?: string | null;
				text?: string | null;
			}> | null;
			accessibility?: Record<string, Array<string>> | null;
			distributionKind?: string | null;
			isAppleArcade?: boolean | null;
			isPreorder?: boolean | null;
			gameCenterFeatures?: Array<string> | null;
			macCompatible?: boolean | null;
			genres?: Array<{
				id?: number | null;
				name?: string | null;
				parentId?: number | null;
			}> | null;
			tags?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			developer?: {
				id?: number | null;
				name?: string | null;
				url?: string | null;
				hasApps?: boolean | null;
				hasGames?: boolean | null;
			} | null;
			events?: Array<{
				id?: string | null;
				name?: string | null;
				subtitle?: string | null;
				description?: string | null;
				kind?: string | null;
				startAt?: string | null;
				endAt?: string | null;
				promotedAt?: string | null;
				url?: string | null;
				deepLink?: string | null;
				requirement?: string | null;
			}> | null;
			platforms?: Array<{
				platform?:
					| 'ios'
					| 'mac'
					| 'tv'
					| 'watch'
					| 'vision'
					| (string & {})
					| null;
				bundleId?: string | null;
				seller?: string | null;
				subtitle?: string | null;
				copyright?: string | null;
				releasedAt?: string | null;
				description?: string | null;
				price?: {
					amount?: number | null;
					formatted?: string | null;
					currency?: string | null;
					type?: string | null;
				} | null;
				downloadSizeBytes?: number | null;
				minimumOsVersion?: string | null;
				requirementsText?: string | null;
				languages?: Array<{
					name?: string | null;
					tag?: string | null;
				}> | null;
				currentVersionBuildId?: number | null;
				versionHistory?: Array<{
					version?: string | null;
					releasedAt?: string | null;
					notes?: string | null;
					buildId?: number | null;
				}> | null;
				developerLinks?: {
					website?: string | null;
					support?: string | null;
					privacyPolicy?: string | null;
				} | null;
				hasInAppPurchases?: boolean | null;
				capabilities?: Record<string, boolean> | null;
				icon?: string | null;
				screenshots?: Record<string, Array<string>> | null;
				previewVideos?: Array<{
					bucket?: string | null;
					videoUrl?: string | null;
					posterUrl?: string | null;
				}> | null;
				editorial?: {
					tagline?: string | null;
					short?: string | null;
					standard?: string | null;
				} | null;
				editorialBadge?: string | null;
				mac?: {
					runsOnAppleSilicon?: boolean | null;
					runsOnIntel?: boolean | null;
					requiresRosetta?: boolean | null;
				} | null;
			}> | null;
		} | null;
	}>;
	'appleAppStore.getApps': SocialfetchResult<{
		storefront?: string | null;
		results?: Array<{
			input?: string | null;
			requestedAs?: 'id' | 'bundle_id' | (string & {}) | null;
			lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
			app?: App | null;
		}> | null;
		summary?: {
			requested?: number | null;
			found?: number | null;
			notFound?: number | null;
		} | null;
	}>;
	'appleAppStore.getDeveloper': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storefront?: string | null;
		developer?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			primaryGenre?: {
				id?: number | null;
				name?: string | null;
			} | null;
		} | null;
		apps?: Array<App> | null;
		truncated?: boolean | null;
	}>;
	'appleAppStore.listCharts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storefront?: string | null;
		chart?:
			| 'top-free'
			| 'top-paid'
			| 'top-grossing'
			| 'new'
			| 'new-free'
			| 'new-paid'
			| (string & {})
			| null;
		platform?: 'iphone' | 'ipad' | 'mac' | (string & {}) | null;
		genreId?: number | null;
		entries?: Array<{
			rank?: number | null;
			id?: number | null;
			app?: App | null;
		}> | null;
	}>;
	'appleAppStore.listInAppPurchases': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storefront?: string | null;
		appId?: number | null;
		items?: Array<{
			id?: string | null;
			productId?: string | null;
			name?: string | null;
			description?: string | null;
			price?: {
				amount?: number | null;
				formatted?: string | null;
				currency?: string | null;
			} | null;
			isSubscription?: boolean | null;
			recurringPeriod?: string | null;
			introOffers?: Array<{
				type?: string | null;
				mode?: string | null;
				price?: number | null;
				formatted?: string | null;
				period?: string | null;
			}> | null;
			familyShareable?: boolean | null;
			subscriptionFamily?: {
				id?: string | null;
				name?: string | null;
				rank?: number | null;
			} | null;
			url?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'appleAppStore.listReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storefront?: string | null;
		appId?: number | null;
		sort?:
			| 'recent'
			| 'helpful'
			| 'favorable'
			| 'critical'
			| (string & {})
			| null;
		reviews?: Array<{
			id?: string | null;
			title?: string | null;
			body?: string | null;
			rating?: number | null;
			postedAt?: string | null;
			isEdited?: boolean | null;
			author?: {
				name?: string | null;
			} | null;
			developerReply?: {
				id?: string | null;
				body?: string | null;
				postedAt?: string | null;
			} | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		depthLimited?: boolean | null;
		page?: Page | null;
	}>;
	'appleAppStore.searchApps': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		storefront?: string | null;
		query?: string | null;
		platform?: 'iphone' | 'ipad' | 'mac' | (string & {}) | null;
		results?: Array<App> | null;
		page?: Page | null;
	}>;
};
