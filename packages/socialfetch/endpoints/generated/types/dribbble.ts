// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Author = {
	handle?: string | null;
	name?: string | null;
	userId?: number | null;
	isPro?: boolean | null;
};
export type Page = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
	nextCursor?: string | null;
	totalPages?: number | null;
};
export type Service = {
	id?: number | null;
	slug?: string | null;
	path?: string | null;
	url?: string | null;
	title?: string | null;
	owner?: Author | null;
	priceText?: string | null;
	fromPriceAmount?: number | null;
	currency?: string | null;
	duration?: string | null;
	description?: string | null;
	imageUrl?: string | null;
	imageUrls?: Array<string> | null;
};
export type DribbbleInputs = {
	'dribbble.getBrief': {
		briefId: string | number;
	};
	'dribbble.getCollection': {
		handle: string;
		collectionId: string | number;
		page?: number;
		cursor?: string;
	};
	'dribbble.getJob': {
		jobId: string | number;
	};
	'dribbble.getProfile': {
		handle: string;
	};
	'dribbble.getProfileReviews': {
		handle: string;
		page?: number;
		cursor?: string;
	};
	'dribbble.getService': {
		serviceId: string | number;
	};
	'dribbble.getStory': {
		slug: string;
	};
	'dribbble.listProfileArticles': {
		handle: string;
	};
	'dribbble.listProfileCollections': {
		handle: string;
		page?: number;
		cursor?: string;
	};
	'dribbble.listProfileMembers': {
		handle: string;
		page?: number;
		cursor?: string;
		sort?: 'trending' | 'popular';
	};
	'dribbble.listProfileServices': {
		handle: string;
	};
	'dribbble.listProfileShots': {
		handle: string;
		page?: number;
		cursor?: string;
		sort?: 'recent' | 'popular';
	};
	'dribbble.listStories': {
		category?: string;
		page?: number;
		cursor?: string;
	};
	'dribbble.searchBriefs': {
		categories?:
			| Array<
					| 'logo design'
					| 'branding'
					| 'landing page'
					| 'website design'
					| 'mobile app'
					| 'ui ux design'
					| 'illustration'
					| 'animation'
					| 'icons'
					| 'social media'
					| 'presentation'
					| 'print'
			  >
			| string;
		projectScope?: 'design_only' | 'dev_required';
		timeline?:
			| Array<'few_days' | 'few_weeks' | 'month_or_more' | 'unsure'>
			| string;
		clientType?: Array<'verified' | 'promising' | 'returning'> | string;
	};
	'dribbble.searchDesigners': {
		query?: string;
		category?: string;
		location?: string;
		minimumRating?: number;
		availableForWork?: boolean;
		proOnly?: boolean;
		respondsQuickly?: boolean;
		agenciesOnly?: boolean;
		page?: number;
		cursor?: string;
	};
	'dribbble.searchJobs': {
		query?: string;
		specialtyIds?:
			| Array<'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'>
			| string;
		location?: string;
		anywhere?: boolean;
		fulltime?: boolean;
		freelanceOrContract?: boolean;
		page?: number;
		cursor?: string;
	};
	'dribbble.searchServices': {
		query?: string;
		categories?:
			| Array<
					| 'Branding'
					| 'Web Design'
					| 'Illustration'
					| 'App & Product Design'
					| 'Animation & Motion Graphics'
					| 'Typography'
					| 'Print Design'
			  >
			| string;
		budgetMin?: number;
		budgetMax?: number;
		location?: string;
		minimumRating?: number;
		duration?: ('P3D' | 'P1W' | 'P1M') | string;
		instantCheckout?: boolean;
		proOnly?: boolean;
		agenciesOnly?: boolean;
		respondsQuickly?: boolean;
		page?: number;
		cursor?: string;
	};
};
export type DribbbleOutputs = {
	'dribbble.getBrief': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		brief?: {
			id?: number | null;
			path?: string | null;
			url?: string | null;
			title?: string | null;
			category?: string | null;
			postedAgo?: string | null;
			description?: string | null;
			budgetText?: string | null;
			budgetAmount?: number | null;
			currency?: string | null;
			timeline?: string | null;
			isNew?: boolean | null;
			clientBadges?: Array<string> | null;
			client?: {
				location?: string | null;
				joinedYear?: number | null;
				hireCount?: number | null;
				rating?: number | null;
				description?: string | null;
				verifications?: Array<{
					name?: string | null;
					verified?: boolean | null;
				}> | null;
			} | null;
		} | null;
	}>;
	'dribbble.getCollection': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		collection?: {
			id?: number | null;
			slug?: string | null;
			path?: string | null;
			url?: string | null;
			title?: string | null;
			curator?: {
				handle?: string | null;
				name?: string | null;
			} | null;
			shotsCount?: number | null;
			designersCount?: number | null;
			shots?: Array<{
				id?: number | null;
				slug?: string | null;
				path?: string | null;
				url?: string | null;
				title?: string | null;
				author?: Author | null;
				likesCount?: number | null;
				viewsText?: string | null;
				viewsEstimate?: number | null;
				viewsApproximate?: boolean | null;
				reboundsCount?: number | null;
				thumbnailUrl?: string | null;
				isMotion?: boolean | null;
			}> | null;
		} | null;
		page?: Page | null;
	}>;
	'dribbble.getJob': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		job?: {
			id?: number | null;
			slug?: string | null;
			path?: string | null;
			url?: string | null;
			title?: string | null;
			descriptionHtml?: string | null;
			descriptionText?: string | null;
			datePosted?: string | null;
			validThrough?: string | null;
			employmentType?: string | null;
			remote?: boolean | null;
			locality?: string | null;
			region?: string | null;
			country?: string | null;
			company?: {
				name?: string | null;
				website?: string | null;
				logoUrl?: string | null;
			} | null;
		} | null;
	}>;
	'dribbble.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		profile?: {
			userId?: number | null;
			handle?: string | null;
			name?: string | null;
			tagline?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			bannerUrl?: string | null;
			followers?: number | null;
			following?: number | null;
			likesReceived?: number | null;
			tagsCount?: number | null;
			location?: string | null;
			placeSlug?: string | null;
			memberSince?: string | null;
			isPro?: boolean | null;
			isSelect?: boolean | null;
			isTeam?: boolean | null;
			availableForWork?: boolean | null;
			skills?: Array<string> | null;
			languages?: Array<string> | null;
			expertise?: Array<string> | null;
			topSpecialties?: Array<string> | null;
			specialties?: Array<{
				name?: string | null;
				experience?: string | null;
			}> | null;
			workHistory?: Array<{
				title?: string | null;
				period?: string | null;
			}> | null;
			seeking?: Array<string> | null;
			teams?: Array<{
				handle?: string | null;
				name?: string | null;
			}> | null;
			members?: Array<{
				handle?: string | null;
				name?: string | null;
				avatarUrl?: string | null;
			}> | null;
			featuredOn?: Array<{
				title?: string | null;
				path?: string | null;
				url?: string | null;
			}> | null;
			website?: string | null;
			email?: string | null;
			socialLinks?: Array<{
				network?: string | null;
				url?: string | null;
			}> | null;
			tabs?: {
				work?: boolean | null;
				reviews?: boolean | null;
				collections?: boolean | null;
				likes?: boolean | null;
				articles?: boolean | null;
				about?: boolean | null;
				services?: boolean | null;
				members?: boolean | null;
			} | null;
		} | null;
	}>;
	'dribbble.getProfileReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		handle?: string | null;
		rating?: number | null;
		ratingCount?: number | null;
		reviews?: Array<{
			id?: number | null;
			reviewerName?: string | null;
			reviewerAvatarUrl?: string | null;
			reviewerUserId?: number | null;
			text?: string | null;
			rating?: number | null;
			relativeTime?: string | null;
		}> | null;
		reviewsComplete?: boolean | null;
		page?: Page | null;
	}>;
	'dribbble.getService': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		service?: {
			id?: number | null;
			slug?: string | null;
			path?: string | null;
			url?: string | null;
			title?: string | null;
			owner?: {
				handle?: string | null;
				name?: string | null;
				userId?: number | null;
				isPro?: boolean | null;
				avatarUrl?: string | null;
				location?: string | null;
				responseTime?: string | null;
				servicesCount?: number | null;
				rating?: number | null;
				ratingCount?: number | null;
				projectCount?: number | null;
			} | null;
			descriptionHtml?: string | null;
			descriptionText?: string | null;
			media?: Array<{
				previewUrl?: string | null;
				url?: string | null;
				type?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			priceText?: string | null;
			fromPriceAmount?: number | null;
			currency?: string | null;
			milestones?: Array<{
				title?: string | null;
				priceText?: string | null;
				priceAmount?: number | null;
				dueAtCheckout?: boolean | null;
			}> | null;
			duration?: string | null;
			conceptsAndRevisions?: string | null;
			tags?: Array<string> | null;
			relatedServiceIds?: Array<number> | null;
		} | null;
	}>;
	'dribbble.getStory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		story?: {
			slug?: string | null;
			path?: string | null;
			url?: string | null;
			storyId?: number | null;
			title?: string | null;
			description?: string | null;
			imageUrl?: string | null;
			author?: {
				handle?: string | null;
				name?: string | null;
			} | null;
			category?: {
				slug?: string | null;
				name?: string | null;
			} | null;
			publishedAt?: string | null;
			views?: number | null;
			bodyHtml?: string | null;
			bodyText?: string | null;
		} | null;
	}>;
	'dribbble.listProfileArticles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		handle?: string | null;
		articles?: Array<{
			title?: string | null;
			path?: string | null;
			url?: string | null;
			blurb?: string | null;
			publishedAt?: string | null;
			authorName?: string | null;
			imageUrl?: string | null;
		}> | null;
	}>;
	'dribbble.listProfileCollections': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		handle?: string | null;
		collections?: Array<{
			id?: number | null;
			slug?: string | null;
			path?: string | null;
			url?: string | null;
			title?: string | null;
			shotsCount?: number | null;
			designersCount?: number | null;
			coverUrls?: Array<string> | null;
		}> | null;
		page?: Page | null;
	}>;
	'dribbble.listProfileMembers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		handle?: string | null;
		totalCount?: number | null;
		members?: Array<{
			userId?: number | null;
			handle?: string | null;
			name?: string | null;
			location?: string | null;
			isPro?: boolean | null;
			isProPlus?: boolean | null;
			avatarUrl?: string | null;
			sampleImageUrls?: Array<string> | null;
		}> | null;
		page?: Page | null;
	}>;
	'dribbble.listProfileServices': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		handle?: string | null;
		services?: Array<Service> | null;
	}>;
	'dribbble.listProfileShots': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		handle?: string | null;
		sort?: 'recent' | 'popular' | (string & {}) | null;
		shots?: Array<{
			id?: number | null;
			slug?: string | null;
			path?: string | null;
			url?: string | null;
			title?: string | null;
			altText?: string | null;
			thumbnailUrl?: string | null;
			dominantColor?: string | null;
			isMotion?: boolean | null;
			isRebound?: boolean | null;
			animatedUrl?: string | null;
			videoUrl?: {
				small?: string | null;
				medium?: string | null;
				large?: string | null;
			} | null;
			hasAttachments?: boolean | null;
			reboundCount?: number | null;
			likesCount?: number | null;
			viewsText?: string | null;
			viewsEstimate?: number | null;
			viewsApproximate?: boolean | null;
			publishedAt?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'dribbble.listStories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		stories?: Array<{
			path?: string | null;
			url?: string | null;
			title?: string | null;
			publishedAt?: string | null;
			excerpt?: string | null;
			imageUrl?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'dribbble.searchBriefs': SocialfetchResult<{
		briefs?: Array<{
			id?: number | null;
			path?: string | null;
			url?: string | null;
			title?: string | null;
			category?: string | null;
			postedAgo?: string | null;
			description?: string | null;
			budgetText?: string | null;
			budgetAmount?: number | null;
			currency?: string | null;
			timeline?: string | null;
			isNew?: boolean | null;
			clientBadges?: Array<string> | null;
		}> | null;
	}>;
	'dribbble.searchDesigners': SocialfetchResult<{
		designers?: Array<{
			userId?: number | null;
			handle?: string | null;
			name?: string | null;
			path?: string | null;
			url?: string | null;
			isPro?: boolean | null;
			isProPlus?: boolean | null;
			isSelect?: boolean | null;
			rating?: number | null;
			ratingCount?: number | null;
			projectsCompleted?: number | null;
			fromPriceText?: string | null;
			fromPriceAmount?: number | null;
			currency?: string | null;
			location?: string | null;
			responseTime?: string | null;
			servicesCount?: number | null;
			avatarUrl?: string | null;
			skills?: Array<string> | null;
			badges?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			sampleShots?: Array<{
				id?: number | null;
				slug?: string | null;
				title?: string | null;
				imageUrl?: string | null;
			}> | null;
			sampleImageUrls?: Array<string> | null;
		}> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'dribbble.searchJobs': SocialfetchResult<{
		jobs?: Array<{
			id?: number | null;
			slug?: string | null;
			path?: string | null;
			url?: string | null;
			title?: string | null;
			companyName?: string | null;
			companyLogoUrl?: string | null;
			location?: string | null;
			remote?: boolean | null;
			featured?: boolean | null;
			postedAgo?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'dribbble.searchServices': SocialfetchResult<{
		services?: Array<Service> | null;
		total?: number | null;
		page?: Page | null;
	}>;
};
