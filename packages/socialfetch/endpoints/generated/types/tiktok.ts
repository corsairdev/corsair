// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Author = {
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	platformUserId?: string | null;
	secUid?: string | null;
};
export type Author2 = {
	id?: string | null;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	verified?: boolean | null;
};
export type Ctr = {
	metric?: string | null;
	analysis?: Array<{
		second?: number | null;
		value?: number | null;
	}> | null;
	duration?: number | null;
	highlight?: Array<number> | null;
	percentile?: number | null;
};
export type Data = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	video?: {
		id?: string | null;
		url?: string | null;
		caption?: string | null;
		createdAt?: string | null;
		region?: string | null;
		durationMs?: number | null;
		mediaType?: 'video' | 'slideshow' | (string & {}) | null;
		isAd?: boolean | null;
	} | null;
	author?: {
		platformUserId?: string | null;
		secUid?: string | null;
		handle?: string | null;
		nickname?: string | null;
		verified?: boolean | null;
		avatarUrl?: string | null;
		signature?: string | null;
		region?: string | null;
		privateAccount?: boolean | null;
	} | null;
	music?: {
		id?: string | null;
		title?: string | null;
		author?: string | null;
		playUrl?: string | null;
		coverUrl?: string | null;
		durationSec?: number | null;
		isOriginal?: boolean | null;
	} | null;
	metrics?: Metric | null;
	media?: {
		downloadUrl?: string | null;
		downloadWithoutWatermarkUrl?: string | null;
		thumbnailUrl?: string | null;
		dimensions?: {
			width?: number | null;
			height?: number | null;
		} | null;
		slideshowImages?: Array<string> | null;
	} | null;
	transcript?: {
		format?: 'webvtt' | (string & {}) | null;
		content?: string | null;
	} | null;
	downloads?: Array<{
		postId?: string | null;
		originalUrl?: string | null;
		cdnUrl?: string | null;
		type?: 'video' | 'image' | (string & {}) | null;
	}> | null;
	shopProducts?: Array<{
		id?: string | null;
		title?: string | null;
		sellerId?: string | null;
		currency?: string | null;
		price?: number | null;
		url?: string | null;
		imageUrl?: string | null;
	}> | null;
	details?: Record<string, unknown> | null;
};
export type Image = {
	width?: number | null;
	height?: number | null;
	url?: string | unknown | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Media = {
	downloadUrl?: string | null;
	downloadWithoutWatermarkUrl?: string | null;
};
export type Metric = {
	views?: number | null;
	likes?: number | null;
	comments?: number | null;
	shares?: number | null;
	saves?: number | null;
};
export type Metric2 = {
	sold?: number | null;
	reviews?: number | null;
	rating?: number | null;
};
export type Moderation = {
	auditStatus?: string | null;
	rejectionReason?: string | null;
};
export type Page = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
};
export type Page2 = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Price = {
	currencyCode?: string | null;
	currencySymbol?: string | null;
	current?: string | null;
	original?: string | null;
	discountText?: string | null;
	savingText?: string | null;
};
export type Stat = {
	views?: number | null;
	likes?: number | null;
	comments?: number | null;
	shares?: number | null;
	saves?: number | null;
};
export type Video = {
	id?: string | null;
	durationSeconds?: number | null;
	coverUrl?: string | null;
	width?: number | null;
	height?: number | null;
	urls?: {
		p360?: string | null;
		p480?: string | null;
		p540?: string | null;
		p720?: string | null;
		p1080?: string | null;
	} | null;
};
export type Video2 = {
	id?: string | null;
	caption?: string | null;
	createdAt?: string | null;
	url?: string | null;
	thumbnailUrl?: string | null;
	durationMs?: number | null;
	pinned?: boolean | null;
	isAd?: boolean | null;
	stats?: Stat | null;
	media?: Media | null;
	details?: Record<string, unknown> | null;
	labels?: Label | null;
};
export type TiktokInputs = {
	'tiktok.getAdLibraryAd': {
		adId?: string | number;
		url?: string;
	};
	'tiktok.getLiveInfo': {
		roomId: string | number;
		userId: string | number;
	};
	'tiktok.getProduct': {
		url: string;
		region?: 'US';
	};
	'tiktok.getProductReviews': {
		url?: string;
		productId?: string | number;
		region?:
			| (
					| 'US'
					| 'GB'
					| 'DE'
					| 'FR'
					| 'IT'
					| 'ID'
					| 'MY'
					| 'MX'
					| 'PH'
					| 'SG'
					| 'ES'
					| 'TH'
					| 'VN'
					| 'BR'
					| 'JP'
					| 'IE'
			  )
			| string;
		page?: number;
		labels?: boolean;
	};
	'tiktok.getProfile': {
		handle: string;
	};
	'tiktok.getProfileAudience': {
		handle: string;
	};
	'tiktok.getProfileEngagement': {
		handle: string;
	};
	'tiktok.getProfileFollowers': {
		handle: string;
		cursor?: string;
		userId?: string | number;
		trim?: boolean;
	};
	'tiktok.getProfileFollowing': {
		handle: string;
		cursor?: string;
		trim?: boolean;
	};
	'tiktok.getProfileLive': {
		handle: string;
	};
	'tiktok.getProfileRegion': {
		handle: string;
	};
	'tiktok.getProfileShowcaseProducts': {
		handle: string;
		cursor?: string;
		region?: string;
	};
	'tiktok.getProfileVideos': {
		handle: string;
		sortBy?: 'latest' | 'popular';
		cursor?: string;
		userId?: string | number;
		region?: string;
		trim?: boolean;
		includePinned?: boolean;
		hostMedia?: boolean;
		labels?: boolean;
	};
	'tiktok.getSong': {
		id: string | number;
	};
	'tiktok.getVideo': {
		url: string;
		region?: string;
		trim?: boolean;
		downloadMedia?: boolean;
		getTranscript?: boolean;
	};
	'tiktok.getVideoCommentReplies': {
		commentId: string | number;
		url: string;
		cursor?: string;
		labels?: boolean;
	};
	'tiktok.getVideoComments': {
		url: string;
		cursor?: string;
		trim?: boolean;
		labels?: boolean;
	};
	'tiktok.getVideoDownload': {
		url: string;
		region?: string;
	};
	'tiktok.getVideoTranscript': {
		url: string;
		language?: string;
		useAiFallback?: boolean;
		allowLongTranscription?: boolean;
	};
	'tiktok.listCollectionVideos': {
		url: string;
		cursor?: string;
		labels?: boolean;
	};
	'tiktok.listMusicVideos': {
		clipId: string | number;
		cursor?: string;
		labels?: boolean;
	};
	'tiktok.listShopProducts': {
		url: string;
		cursor?: string;
		region?:
			| (
					| 'US'
					| 'GB'
					| 'DE'
					| 'FR'
					| 'IT'
					| 'ID'
					| 'MY'
					| 'MX'
					| 'PH'
					| 'SG'
					| 'ES'
					| 'TH'
					| 'VN'
					| 'BR'
					| 'JP'
					| 'IE'
			  )
			| string;
		sortBy?: 'top' | 'new-releases';
	};
	'tiktok.listTrendingFeed': {
		region: string;
		trim?: boolean;
	};
	'tiktok.searchAdLibraryAds': {
		query?: string;
		advertiserName?: string;
		advertiserBusinessId?: string | number;
		country?:
			| (
					| 'ALL'
					| 'AT'
					| 'BE'
					| 'BG'
					| 'BR'
					| 'CH'
					| 'CY'
					| 'CZ'
					| 'DE'
					| 'DK'
					| 'EE'
					| 'ES'
					| 'FI'
					| 'FR'
					| 'GB'
					| 'GR'
					| 'HR'
					| 'HU'
					| 'IE'
					| 'IS'
					| 'IT'
					| 'LI'
					| 'LT'
					| 'LU'
					| 'LV'
					| 'MT'
					| 'NL'
					| 'NO'
					| 'PL'
					| 'PT'
					| 'RO'
					| 'SE'
					| 'SI'
					| 'SK'
					| 'TR'
			  )
			| string;
		startDate?: string;
		endDate?: string;
		sortBy?: 'relevance' | 'last-shown';
		format?: 'all' | 'video' | 'image' | 'text';
		status?: 'active' | 'inactive' | 'all';
		ageRanges?: string;
		reach?: string;
		gender?: 'all' | 'female' | 'male';
		keywordOnly?: boolean;
		cursor?: string;
	};
	'tiktok.searchHashtags': {
		hashtag: string;
		region?: string;
		cursor?: string;
		trim?: boolean | null;
		labels?: boolean;
	};
	'tiktok.searchLive': {
		query: string;
		region?: string;
		maxViewers?: number | null;
		maxLikes?: number | null;
	};
	'tiktok.searchShopProducts': {
		query: string;
		page?: number;
		region?:
			| (
					| 'US'
					| 'GB'
					| 'DE'
					| 'FR'
					| 'IT'
					| 'ID'
					| 'MY'
					| 'MX'
					| 'PH'
					| 'SG'
					| 'ES'
					| 'TH'
					| 'VN'
					| 'BR'
					| 'JP'
					| 'IE'
			  )
			| string;
	};
	'tiktok.searchSuggestions': {
		query: string;
		region?: string;
	};
	'tiktok.searchTop': {
		query: string;
		datePosted?:
			| 'yesterday'
			| 'this-week'
			| 'this-month'
			| 'last-3-months'
			| 'last-6-months'
			| 'all-time';
		sortBy?: 'relevance' | 'most-liked' | 'date-posted';
		region?: string;
		cursor?: string;
		labels?: boolean;
	};
	'tiktok.searchUsers': {
		query: string;
		cursor?: string;
	};
	'tiktok.searchVideos': {
		query: string;
		datePosted?:
			| 'yesterday'
			| 'this-week'
			| 'this-month'
			| 'last-3-months'
			| 'last-6-months'
			| 'all-time';
		sortBy?: 'relevance' | 'most-liked' | 'date-posted';
		region?: string;
		cursor?: string;
		trim?: boolean;
		labels?: boolean;
	};
};
export type TiktokOutputs = {
	'tiktok.getAdLibraryAd': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		ad?: {
			id?: string | null;
			title?: string | null;
			brandName?: string | null;
			cost?: number | null;
			ctr?: number | null;
			likeCount?: number | null;
			industryKey?: string | null;
			objective?: string | null;
			url?: string | null;
			firstShownAt?: string | null;
			lastShownAt?: string | null;
			estimatedAudience?: string | null;
			video?: Video | null;
			advertiserAccount?: {
				platformUserId?: string | null;
				handle?: string | null;
				displayName?: string | null;
				avatarUrl?: string | null;
				followerCountText?: string | null;
				profileUrl?: string | null;
				accountType?: string | null;
			} | null;
			commentCount?: number | null;
			shareCount?: number | null;
			impressionsByCountry?: {
				totalCountries?: number | null;
				totalImpressions?: string | null;
				countries?: Array<{
					country?: string | null;
					impressions?: string | null;
					breakdown?: Array<{
						ageRange?: string | null;
						gender?: 'male' | 'female' | 'unknown' | (string & {}) | null;
						impressions?: string | null;
					}> | null;
				}> | null;
			} | null;
			targeting?: {
				audienceSize?: string | null;
				countries?: Array<{
					country?: string | null;
					ageRanges?: Array<
						| '13-17'
						| '18-24'
						| '25-34'
						| '35-44'
						| '45-54'
						| '55+'
						| (string & {})
					> | null;
					genders?: Array<'male' | 'female' | 'unknown' | (string & {})> | null;
				}> | null;
				languages?: Array<string> | null;
				customAudience?: boolean | null;
				excludedAudience?: boolean | null;
				highSpendingPower?: boolean | null;
			} | null;
			countries?: Array<string> | null;
			landingPageUrl?: string | null;
			keywords?: Array<string> | null;
			objectives?: Array<{
				label?: string | null;
				value?: number | null;
			}> | null;
			patterns?: Array<string> | null;
			source?: string | null;
			hasVoiceOver?: boolean | null;
			detailUrl?: string | null;
			interactiveAnalysis?: {
				ctr?: Ctr | null;
				cvr?: Ctr | null;
				clicks?: Ctr | null;
				conversion?: Ctr | null;
				remain?: Ctr | null;
			} | null;
			relatedAds?: Array<{
				id?: string | null;
				title?: string | null;
				brandName?: string | null;
				cost?: number | null;
				ctr?: number | null;
				likeCount?: number | null;
				industryKey?: string | null;
				objective?: string | null;
				url?: string | null;
				firstShownAt?: string | null;
				lastShownAt?: string | null;
				estimatedAudience?: string | null;
				video?: Video | null;
			}> | null;
			advertiserBusinessId?: string | null;
			format?: 'video' | 'images' | (string & {}) | null | null;
			videos?: Array<Video> | null;
			imageUrls?: Array<string> | null;
			category?: string | null;
			moderation?: Moderation | null;
			isUnavailable?: boolean | null;
		} | null;
	}>;
	'tiktok.getLiveInfo': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		live?: {
			roomId?: string | null;
			likeCount?: number | null;
			viewerCount?: number | null;
			status?: string | null;
			title?: string | null;
			coverUrl?: string | null;
			owner?: {
				platformUserId?: string | null;
				handle?: string | null;
				displayName?: string | null;
			} | null;
		} | null;
	}>;
	'tiktok.getProduct': SocialfetchResult<{
		product?: Record<string, unknown> | null;
		reviewSummary?: {
			shop?: {
				rating?: number | null;
				reviewCount?: number | null;
				starCounts?: {
					fiveStar?: number | null;
					fourStar?: number | null;
					threeStar?: number | null;
					twoStar?: number | null;
					oneStar?: number | null;
					oneAndTwoStarCombined?: number | null;
				} | null;
				starCountsSource?:
					| 'shop_review_entry'
					| 'unavailable'
					| (string & {})
					| null;
				derivedFields?: Array<'oneAndTwoStarCombined' | (string & {})> | null;
			} | null;
			product?: {
				rating?: number | null;
				reviewCount?: number | null;
				source?: 'product_detail_review' | 'unavailable' | (string & {}) | null;
			} | null;
		} | null;
		partial?: boolean | null;
		partialReasons?: Array<
			| 'review_total_regressed'
			| 'product_reviews_zeroed'
			| 'star_sum_exceeds_total'
			| (string & {})
		> | null;
	}>;
	'tiktok.getProductReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		reviews?: Array<{
			id?: string | null;
			productId?: string | null;
			skuId?: string | null;
			rating?: number | null;
			text?: string | null;
			createdAt?: string | null;
			verifiedPurchase?: boolean | null;
			incentivized?: boolean | null;
			reviewer?: {
				id?: string | null;
				name?: string | null;
				avatarUrl?: string | null;
			} | null;
			media?: {
				displayImageUrl?: string | null;
				imageUrls?: Array<string> | null;
			} | null;
			variant?: string | null;
			country?: string | null;
			labels?: Label | null;
		}> | null;
		summary?: {
			totalReviews?: number | null;
			averageRating?: number | null;
			ratingDistribution?: {
				oneStar?: number | null;
				twoStar?: number | null;
				threeStar?: number | null;
				fourStar?: number | null;
				fiveStar?: number | null;
			} | null;
		} | null;
		page?: {
			currentPage?: number | null;
			nextPage?: number | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'tiktok.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'tiktok' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
			profileUrl?: string | null;
			privateAccount?: boolean | null;
			platformUserId?: string | null;
			secUid?: string | null;
			accountCreatedAt?: string | null;
			avatarUrls?: {
				large?: string | null;
				medium?: string | null;
				thumb?: string | null;
			} | null;
			bioLink?: {
				url?: string | null;
				riskLevel?: number | null;
			} | null;
			language?: string | null;
			isCommerceUser?: boolean | null;
			businessCategory?: string | null;
			isSeller?: boolean | null;
			openFavorite?: boolean | null;
			isAdVirtual?: boolean | null;
			isEmbedBanned?: boolean | null;
			canExpandPlaylist?: boolean | null;
			profileEmbedPermission?: number | null;
			followingVisibility?: number | null;
			roomId?: string | null;
			contentSettings?: {
				comment?: number | null;
				duet?: number | null;
				stitch?: number | null;
				download?: number | null;
			} | null;
			profileTabs?: {
				showMusicTab?: boolean | null;
				showQuestionTab?: boolean | null;
				showPlayListTab?: boolean | null;
			} | null;
		} | null;
		metrics?: {
			followers?: number | null;
			following?: number | null;
			likes?: number | null;
			posts?: number | null;
			friends?: number | null;
			diggs?: number | null;
		} | null;
	}>;
	'tiktok.getProfileAudience': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'tiktok' | (string & {}) | null;
			handle?: string | null;
			profileUrl?: string | null;
		} | null;
		audienceLocations?: Array<{
			country?: string | null;
			countryCode?: string | null;
			count?: number | null;
			percentage?: string | null;
		}> | null;
	}>;
	'tiktok.getProfileEngagement': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		canCalculateEngagement?: boolean | null;
		profile?: {
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
			profileUrl?: string | null;
			privateAccount?: boolean | null;
		} | null;
		metrics?: {
			followers?: number | null;
			averageEngagementRatePercent?: number | null;
			medianEngagementRatePercent?: number | null;
			averageLikesPerVideo?: number | null;
			averageCommentsPerVideo?: number | null;
			averageSharesPerVideo?: number | null;
			averageViewsPerVideo?: number | null;
			commentToLikeRatio?: number | null;
			engagementVolatilityPercent?: number | null;
			bestVideoId?: string | null;
			worstVideoId?: string | null;
			qualityLabel?:
				| 'excellent'
				| 'strong'
				| 'moderate'
				| 'low'
				| 'directional'
				| (string & {})
				| null
				| null;
			qualityLabelNote?: string | null;
		} | null;
		videos?: Array<{
			id?: string | null;
			caption?: string | null;
			createdAt?: string | null;
			likeCount?: number | null;
			commentCount?: number | null;
			shareCount?: number | null;
			saveCount?: number | null;
			viewCount?: number | null;
			engagementRatePercent?: number | null;
			isOutlierHigh?: boolean | null;
			isOutlierLow?: boolean | null;
			skipReason?: string | null;
			videoUrl?: string | null;
			pinned?: boolean | null;
		}> | null;
		sampleCoverage?: {
			totalRecentVideos?: number | null;
			usableVideos?: number | null;
			skippedVideos?: number | null;
			skippedReasons?: {
				missingLikes?: number | null;
				missingComments?: number | null;
				missingShares?: number | null;
				missingMultiple?: number | null;
			} | null;
		} | null;
		formulaDescription?: string | null;
		dataFreshnessNote?: string | null;
		insight?: {
			headlineInsight?: string | null;
			engagementAssessment?: string | null;
			contentPatternObservations?: Array<string> | null;
			risksAndCaveats?: Array<string> | null;
			recommendedExperiments?: Array<string> | null;
			apiUseCaseTeaser?: string | null;
		} | null;
	}>;
	'tiktok.getProfileFollowers': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'hidden'
			| 'private'
			| 'not_found'
			| (string & {})
			| null;
		followers?: Array<{
			handle?: string | null;
			displayName?: string | null;
			avatarUrl?: string | null;
			avatarUrls?: {
				large?: string | null;
				medium?: string | null;
				thumb?: string | null;
			} | null;
			platformUserId?: string | null;
			secUid?: string | null;
			bio?: string | null;
			verified?: boolean | null;
			privateAccount?: boolean | null;
			region?: string | null;
			language?: string | null;
			accountCreatedAt?: string | null;
			metrics?: {
				followers?: number | null;
				following?: number | null;
				posts?: number | null;
				likes?: number | null;
			} | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
		totalFollowers?: number | null;
	}>;
	'tiktok.getProfileFollowing': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'hidden'
			| 'private'
			| 'not_found'
			| (string & {})
			| null;
		accounts?: Array<{
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			platformUserId?: string | null;
			secUid?: string | null;
			verified?: boolean | null;
			privateAccount?: boolean | null;
			region?: string | null;
			language?: string | null;
			accountCreatedAt?: string | null;
			metrics?: {
				followers?: number | null;
				following?: number | null;
				posts?: number | null;
				likes?: number | null;
			} | null;
			details?: Record<string, unknown> | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
		totalAccounts?: number | null;
	}>;
	'tiktok.getProfileLive': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		liveStatus?: 'live' | 'offline' | (string & {}) | null | null;
		profile?: {
			platform?: 'tiktok' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
			profileUrl?: string | null;
			platformUserId?: string | null;
			secUid?: string | null;
			followerCount?: number | null;
			followingCount?: number | null;
			bio?: string | null;
		} | null;
		live?: {
			roomId?: string | null;
			title?: string | null;
			coverUrl?: string | null;
			startedAt?: string | null;
			viewerCount?: number | null;
			enterCount?: number | null;
			streamId?: string | null;
			streams?: Array<{
				codecFamily?: 'h264' | 'h265' | (string & {}) | null;
				source?: 'primary' | 'hevc' | (string & {}) | null;
				qualityKey?: string | null;
				qualityLabel?: string | null;
				flvUrl?: string | null;
				hlsUrl?: string | null;
				cmafUrl?: string | null;
				resolution?: string | null;
				bitrate?: number | null;
			}> | null;
		} | null;
	}>;
	'tiktok.getProfileRegion': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'tiktok' | (string & {}) | null;
			handle?: string | null;
			profileUrl?: string | null;
		} | null;
		region?: string | null;
	}>;
	'tiktok.getProfileShowcaseProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		products?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			image?: {
				url?: string | null;
				urls?: Array<string> | null;
				width?: number | null;
				height?: number | null;
			} | null;
			price?: {
				currencyCode?: string | null;
				currencySymbol?: string | null;
				salePrice?: string | null;
				originalPrice?: string | null;
				discountPercent?: string | null;
			} | null;
			rating?: {
				score?: number | null;
				reviewCount?: number | null;
			} | null;
			sales?: {
				soldCount?: number | null;
			} | null;
			seller?: {
				id?: string | null;
			} | null;
			details?: Record<string, unknown> | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'tiktok.getProfileVideos': SocialfetchResult<{
		lookupStatus?: 'found' | 'private' | 'not_found' | (string & {}) | null;
		videos?: Array<{
			id?: string | null;
			caption?: string | null;
			createdAt?: string | null;
			url?: string | null;
			thumbnailUrl?: string | null;
			durationMs?: number | null;
			pinned?: boolean | null;
			isAd?: boolean | null;
			stats?: Stat | null;
			media?: Media | null;
			details?: Record<string, unknown> | null;
			hostedMedia?: Array<{
				status?: 'stored' | 'failed' | (string & {}) | null;
				type?: 'image' | 'video' | (string & {}) | null;
				role?: 'display' | 'thumbnail' | 'video' | (string & {}) | null;
				originalUrl?: string | null;
				url?: string | null;
				expiresAt?: string | null;
				retainedUntil?: string | null;
				mime?: string | null;
				bytes?: number | null;
				width?: number | null;
				height?: number | null;
				entityId?: string | null;
				postId?: string | null;
				errorCode?: string | null;
				errorMessage?: string | null;
			}> | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
	'tiktok.getSong': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		song?: {
			id?: string | null;
			title?: string | null;
			author?: string | null;
			album?: string | null;
			playUrl?: string | null;
			coverUrl?: string | null;
			durationSec?: number | null;
			videoCount?: number | null;
			isOriginal?: boolean | null;
			isArtist?: boolean | null;
			shareUrl?: string | null;
			artists?: Array<{
				handle?: string | null;
				displayName?: string | null;
				platformUserId?: string | null;
				secUid?: string | null;
				verified?: boolean | null;
				avatarUrl?: string | null;
			}> | null;
		} | null;
	}>;
	'tiktok.getVideo': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: {
			id?: string | null;
			url?: string | null;
			caption?: string | null;
			createdAt?: string | null;
			region?: string | null;
			durationMs?: number | null;
			mediaType?: 'video' | 'slideshow' | (string & {}) | null;
			isAd?: boolean | null;
		} | null;
		author?: {
			platformUserId?: string | null;
			secUid?: string | null;
			handle?: string | null;
			nickname?: string | null;
			verified?: boolean | null;
			avatarUrl?: string | null;
			signature?: string | null;
			region?: string | null;
			privateAccount?: boolean | null;
		} | null;
		music?: {
			id?: string | null;
			title?: string | null;
			author?: string | null;
			playUrl?: string | null;
			coverUrl?: string | null;
			durationSec?: number | null;
			isOriginal?: boolean | null;
		} | null;
		metrics?: Metric | null;
		media?: {
			downloadUrl?: string | null;
			downloadWithoutWatermarkUrl?: string | null;
			thumbnailUrl?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			slideshowImages?: Array<string> | null;
		} | null;
		transcript?: {
			format?: 'webvtt' | (string & {}) | null;
			content?: string | null;
		} | null;
		downloads?: Array<{
			postId?: string | null;
			originalUrl?: string | null;
			cdnUrl?: string | null;
			type?: 'video' | 'image' | (string & {}) | null;
		}> | null;
		shopProducts?: Array<{
			id?: string | null;
			title?: string | null;
			sellerId?: string | null;
			currency?: string | null;
			price?: number | null;
			url?: string | null;
			imageUrl?: string | null;
		}> | null;
		details?: Record<string, unknown> | null;
	}>;
	'tiktok.getVideoCommentReplies': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		replies?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			likes?: number | null;
			replyCount?: number | null;
			language?: string | null;
			author?: Author | null;
			likedByCreator?: boolean | null;
			images?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			videoId?: string | null;
			parentCommentId?: string | null;
			replyTo?: {
				replyId?: string | null;
				handle?: string | null;
				displayName?: string | null;
				platformUserId?: string | null;
			} | null;
			labels?: Label | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
		totalReplies?: number | null;
	}>;
	'tiktok.getVideoComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			createdAt?: string | null;
			likes?: number | null;
			replyCount?: number | null;
			language?: string | null;
			author?: Author | null;
			likedByCreator?: boolean | null;
			images?: Array<{
				url?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			videoId?: string | null;
			pinnedByCreator?: boolean | null;
			labels?: Label | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
		totalComments?: number | null;
	}>;
	'tiktok.getVideoDownload': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: {
			id?: string | null;
			url?: string | null;
			caption?: string | null;
			createdAt?: string | null;
			region?: string | null;
			durationMs?: number | null;
			mediaType?: 'video' | 'slideshow' | (string & {}) | null;
			isAd?: boolean | null;
		} | null;
		author?: {
			platformUserId?: string | null;
			secUid?: string | null;
			handle?: string | null;
			nickname?: string | null;
			verified?: boolean | null;
			avatarUrl?: string | null;
			signature?: string | null;
			region?: string | null;
			privateAccount?: boolean | null;
		} | null;
		music?: {
			id?: string | null;
			title?: string | null;
			author?: string | null;
			playUrl?: string | null;
			coverUrl?: string | null;
			durationSec?: number | null;
			isOriginal?: boolean | null;
		} | null;
		metrics?: Metric | null;
		media?: {
			downloadUrl?: string | null;
			downloadWithoutWatermarkUrl?: string | null;
			thumbnailUrl?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			slideshowImages?: Array<string> | null;
		} | null;
		transcript?: {
			format?: 'webvtt' | (string & {}) | null;
			content?: string | null;
		} | null;
		downloads?: Array<{
			postId?: string | null;
			originalUrl?: string | null;
			cdnUrl?: string | null;
			type?: 'video' | 'image' | (string & {}) | null;
		}> | null;
		shopProducts?: Array<{
			id?: string | null;
			title?: string | null;
			sellerId?: string | null;
			currency?: string | null;
			price?: number | null;
			url?: string | null;
			imageUrl?: string | null;
		}> | null;
		details?: Record<string, unknown> | null;
	}>;
	'tiktok.getVideoTranscript': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		video?: {
			id?: string | null;
			url?: string | null;
		} | null;
		transcript?: {
			format?: 'webvtt' | 'text' | (string & {}) | null;
			content?: string | null;
			segments?: Array<{
				text?: string | null;
				startMs?: number | null;
				endMs?: number | null;
			}> | null;
		} | null;
	}>;
	'tiktok.listCollectionVideos': SocialfetchResult<{
		collectionId?: string | null;
		videos?: Array<Video2> | null;
		page?: Page2 | null;
	}>;
	'tiktok.listMusicVideos': SocialfetchResult<{
		clipId?: string | null;
		videos?: Array<Video2> | null;
		page?: Page | null;
	}>;
	'tiktok.listShopProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		shop?: {
			id?: string | null;
			name?: string | null;
			logoUrl?: string | null;
			storeUrl?: string | null;
			region?: string | null;
			rating?: number | null;
			soldCount?: number | null;
			reviewCount?: number | null;
			onSellProductCount?: number | null;
			followerCount?: number | null;
			videoCount?: number | null;
		} | null;
		products?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			image?: Image | null;
			shipFrom?: string | null;
			trustLabel?: string | null;
			labels?: Array<{
				text?: string | null;
				type?: number | null;
			}> | null;
			price?: Price | null;
			metrics?: Metric2 | null;
			shop?: {
				id?: string | null;
				name?: string | null;
				logoUrl?: string | null;
			} | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'tiktok.listTrendingFeed': SocialfetchResult<{
		items?: Array<{
			video?: {
				id?: string | null;
				url?: string | null;
				caption?: string | null;
				createdAt?: string | null;
				region?: string | null;
				durationMs?: number | null;
				mediaType?: 'video' | 'slideshow' | (string & {}) | null;
				isAd?: boolean | null;
			} | null;
			author?: {
				platformUserId?: string | null;
				secUid?: string | null;
				handle?: string | null;
				nickname?: string | null;
				verified?: boolean | null;
				avatarUrl?: string | null;
				signature?: string | null;
				region?: string | null;
			} | null;
			metrics?: Stat | null;
			media?: {
				thumbnailUrl?: string | null;
				downloadUrl?: string | null;
				downloadWithoutWatermarkUrl?: string | null;
				slideshowImages?: Array<string> | null;
			} | null;
			details?: Record<string, unknown> | null;
		}> | null;
		totalResults?: number | null;
	}>;
	'tiktok.searchAdLibraryAds': SocialfetchResult<{
		query?: string | null;
		advertiserName?: string | null;
		resolvedAdvertiserName?: string | null;
		advertiserMatches?: Array<{
			name?: string | null;
			businessId?: string | null;
		}> | null;
		source?: 'tiktok_ads_library' | 'top_ads' | (string & {}) | null | null;
		ads?: Array<{
			id?: string | null;
			title?: string | null;
			brandName?: string | null;
			cost?: number | null;
			ctr?: number | null;
			likeCount?: number | null;
			industryKey?: string | null;
			objective?: string | null;
			url?: string | null;
			firstShownAt?: string | null;
			lastShownAt?: string | null;
			estimatedAudience?: string | null;
			video?: Video | null;
			advertiserBusinessId?: string | null;
			format?: 'video' | 'images' | (string & {}) | null | null;
			videos?: Array<Video> | null;
			imageUrls?: Array<string> | null;
			category?: string | null;
			moderation?: Moderation | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
			totalResultsEstimate?: number | null;
		} | null;
	}>;
	'tiktok.searchHashtags': SocialfetchResult<{
		hashtag?: string | null;
		region?: string | null;
		videos?: Array<{
			id?: string | null;
			caption?: string | null;
			createdAt?: string | null;
			url?: string | null;
			thumbnailUrl?: string | null;
			durationMs?: number | null;
			pinned?: boolean | null;
			isAd?: boolean | null;
			stats?: Stat | null;
			media?: Media | null;
			details?: Record<string, unknown> | null;
			author?: Author2 | null;
			labels?: Label | null;
		}> | null;
		totalVideos?: number | null;
		page?: Page | null;
	}>;
	'tiktok.searchLive': SocialfetchResult<{
		query?: string | null;
		region?: string | null;
		rooms?: Array<{
			roomId?: string | null;
			title?: string | null;
			viewerCount?: number | null;
			likeCount?: number | null;
			startedAt?: string | null;
			hashtag?: string | null;
			game?: string | null;
			owner?: {
				id?: string | null;
				handle?: string | null;
				displayName?: string | null;
				avatarUrl?: string | null;
				followerCount?: number | null;
			} | null;
			url?: string | null;
		}> | null;
		totalRooms?: number | null;
	}>;
	'tiktok.searchShopProducts': SocialfetchResult<{
		query?: string | null;
		products?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			image?: Image | null;
			shipFrom?: string | null;
			trustLabel?: string | null;
			labels?: Array<{
				text?: string | null;
				type?: number | null;
			}> | null;
			price?: Price | null;
			metrics?: Metric2 | null;
			shop?: {
				id?: string | null;
				name?: string | null;
				logoUrl?: string | null;
			} | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
				level?: number | null;
			}> | null;
			video?: {
				id?: string | null;
				url?: string | null;
				caption?: string | null;
				createdAt?: string | null;
				durationMs?: number | null;
				author?: {
					platformUserId?: string | null;
					secUid?: string | null;
					handle?: string | null;
					nickname?: string | null;
					followerCount?: number | null;
				} | null;
				metrics?: Metric | null;
			} | null;
		}> | null;
		totalProducts?: number | null;
		page?: {
			currentPage?: number | null;
			nextPage?: number | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'tiktok.searchSuggestions': SocialfetchResult<{
		query?: string | null;
		suggestions?: Array<{
			text?: string | null;
			position?: number | null;
			language?: string | null;
			score?: number | null;
		}> | null;
		totalSuggestions?: number | null;
	}>;
	'tiktok.searchTop': SocialfetchResult<{
		query?: string | null;
		items?: Array<{
			id?: string | null;
			caption?: string | null;
			createdAt?: string | null;
			url?: string | null;
			thumbnailUrl?: string | null;
			durationMs?: number | null;
			mediaType?: 'video' | 'slideshow' | (string & {}) | null;
			pinned?: boolean | null;
			isAd?: boolean | null;
			stats?: Stat | null;
			media?: {
				downloadUrl?: string | null;
				downloadWithoutWatermarkUrl?: string | null;
				slideshowImages?: Array<string> | null;
			} | null;
			author?: Author2 | null;
			details?: Record<string, unknown> | null;
			labels?: Label | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'tiktok.searchUsers': SocialfetchResult<{
		query?: string | null;
		users?: Array<{
			platform?: 'tiktok' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			verified?: boolean | null;
			profileUrl?: string | null;
			privateAccount?: boolean | null;
			platformUserId?: string | null;
			secUid?: string | null;
			metrics?: {
				followers?: number | null;
				following?: number | null;
				likes?: number | null;
				posts?: number | null;
			} | null;
		}> | null;
		totalUsers?: number | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'tiktok.searchVideos': SocialfetchResult<{
		query?: string | null;
		videos?: Array<Video2> | null;
		page?: Page | null;
	}>;
};
