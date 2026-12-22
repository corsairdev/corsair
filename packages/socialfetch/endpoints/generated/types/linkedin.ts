// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Ad = {
	id?: string | null;
	url?: string | null;
	description?: string | null;
	headline?: string | null;
	adType?: string | null;
	creativeType?: string | null;
	poster?: string | null;
	posterTitle?: string | null;
	promotedBy?: string | null;
	advertiser?: {
		name?: string | null;
		pageUrl?: string | null;
		logoUrl?: string | null;
	} | null;
	targeting?: {
		language?: string | null;
		location?: string | null;
		company?: string | null;
		audience?: string | null;
	} | null;
	creative?: {
		imageUrl?: string | null;
		videoUrl?: string | null;
		carouselImageUrls?: Array<string> | null;
		cta?: string | null;
		destinationUrl?: string | null;
	} | null;
	duration?: {
		label?: string | null;
		startedAt?: string | null;
		endedAt?: string | null;
	} | null;
	impressions?: {
		total?: string | null;
		byCountry?: Array<{
			country?: string | null;
			share?: string | null;
		}> | null;
	} | null;
};
export type Author = {
	name?: string | null;
	headline?: string | null;
	entityId?: string | null;
	id?: string | null;
	url?: string | null;
	profilePictureUrl?: string | null;
	type?: string | null;
};
export type Author2 = {
	name?: string | null;
	profileUrl?: string | null;
	avatarUrl?: string | null;
	followers?: number | null;
};
export type Comment = {
	commentId?: string | null;
	commentUrn?: string | null;
	author?: Author | null;
	comment?: string | null;
	createdAt?: number | null;
	permalink?: string | null;
	edited?: boolean | null;
	engagements?: Engagement | null;
	replies?: Array<Replie> | null;
};
export type Comment2 = {
	authorName?: string | null;
	text?: string | null;
	profileUrl?: string | null;
	id?: string | null;
	urn?: string | null;
	publishedAt?: string | null;
	reactions?: number | null;
};
export type Contributor = {
	entityId?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	handle?: string | null;
	headline?: string | null;
	profilePictureUrl?: string | null;
};
export type Data = {
	sourceFamily?: 'live' | (string & {}) | null;
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	relatedOrganizations?: {
		organizations?: Array<Organization> | null;
		count?: number | null;
	} | null;
	page?: Page | null;
	reportedTotal?: number | null;
};
export type Data2 = {
	sourceFamily?: 'live' | (string & {}) | null;
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	activities?: Array<LinkedInV2Activity | null> | null;
	page?: Page | null;
	reportedTotal?: number | null;
};
export type Data3 = {
	sourceFamily?: 'live' | (string & {}) | null;
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	jobs?: Array<Job> | null;
	page?: Page | null;
	reportedTotal?: number | null;
};
export type Data4 = {
	sourceFamily?: 'live' | (string & {}) | null;
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	people?: Array<Profile> | null;
	page?: Page | null;
	reportedTotal?: number | null;
};
export type DurationParsed = {
	start?: {
		day?: number | null;
		month?: number | null;
		year?: number | null;
	} | null;
	end?: {
		day?: number | null;
		month?: number | null;
		year?: number | null;
	} | null;
	period?: string | null;
	present?: boolean | null;
};
export type Engagement = {
	totalReactions?: number | null;
	commentsCount?: number | null;
	repostsCount?: number | null;
	reactions?: Array<{
		reactionType?: string | null;
		reactionCount?: number | null;
	}> | null;
};
export type Headquarter = {
	city?: string | null;
	country?: string | null;
	countryCode?: string | null;
	geographicArea?: string | null;
	line1?: string | null;
	postalCode?: string | null;
	headquarter?: boolean | null;
};
export type Job = {
	liveJobId?: string | null;
	entityId?: string | null;
	jobUrl?: string | null;
	title?: string | null;
	description?: string | null;
	state?: string | null;
	applyUrl?: string | null;
	contractorJob?: boolean | null;
	repostedJob?: boolean | null;
	employmentStatus?: string | null;
	createdAt?: number | null;
	listedAt?: number | null;
	originalListedAt?: number | null;
	expireAt?: number | null;
	closedAt?: number | null;
	postedDate?: string | null;
	exactDate?: string | null;
	isNew?: boolean | null;
	isEasyApply?: boolean | null;
	isPromoted?: boolean | null;
	verified?: boolean | null;
	insightText?: string | null;
	locationText?: string | null;
	location?: {
		id?: string | null;
		abbreviatedLocalizedName?: string | null;
		defaultLocalizedName?: string | null;
		countryIsoCode?: string | null;
	} | null;
	organization?: {
		id?: string | null;
		name?: string | null;
		url?: string | null;
		universalName?: string | null;
		logo?: string | null;
		imageUrl?: string | null;
		organizationId?: string | null;
	} | null;
	role?: {
		id?: string | null;
		name?: string | null;
	} | null;
	jobFunctions?: Array<string | null> | null;
	industries?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	salaryRange?: Array<string | null> | null;
	salary?: {
		min?: number | null;
		max?: number | null;
		currency?: string | null;
		period?: string | null;
		text?: string | null;
	} | null;
	workplaceType?: 'onsite' | 'hybrid' | 'remote' | (string & {}) | null | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Organization = {
	dataId?: string | null;
	liveOrganizationId?: string | null;
	entityId?: string | null;
	name?: string | null;
	url?: string | null;
	website?: string | null;
	slug?: string | null;
	industry?: string | null;
	type?: string | null;
	summary?: string | null;
	location?: string | null;
	followerCount?: number | null;
	followerCountLabel?: string | null;
	logos?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	logoUrl?: string | null;
};
export type Organization2 = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	logoUrl?: string | null;
};
export type Organization3 = {
	sourceFamily?: 'live' | 'data' | (string & {}) | null;
	dataId?: string | null;
	liveOrganizationId?: string | null;
	entityId?: string | null;
	name?: string | null;
	slug?: string | null;
	universalName?: string | null;
	url?: string | null;
	website?: string | null;
	phone?: string | null;
	description?: string | null;
	tagline?: string | null;
	summary?: string | null;
	location?: string | null;
	type?: string | null;
	followerCount?: number | null;
	followerCountLabel?: string | null;
	industry?: string | null;
	staffCount?: number | null;
	headcount?: number | null;
	staffCountRange?: string | null;
	headcountRange?: string | null;
	isClaimable?: boolean | null;
	industriesLegacy?: Array<string | null> | null;
	industriesV2?: Array<string | null> | null;
	specialities?: Array<string | null> | null;
	logos?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	backgroundCoverImages?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	logoUrl?: string | null;
	coverUrl?: string | null;
	images?: {
		logo?: string | null;
		cover?: string | null;
	} | null;
	headquarter?: Headquarter | null;
	hqCity?: string | null;
	hqCountry?: string | null;
	hqCountryCode?: string | null;
	hqGeographicArea?: string | null;
	hqIsHeadquarter?: boolean | null;
	hqLine1?: string | null;
	hqPostalCode?: string | null;
	locations?: Array<Headquarter> | null;
	callToAction?: {
		displayText?: string | null;
		type?: string | null;
		url?: string | null;
		visible?: boolean | null;
	} | null;
	pageVerification?: {
		verified?: boolean | null;
		lastModifiedAt?: number | null;
	} | null;
	availableTabs?: Array<{
		name?: string | null;
		tabType?: string | null;
	}> | null;
	founded?: {
		day?: number | null;
		month?: number | null;
		year?: number | null;
	} | null;
	updatedAt?: string | null;
	parentOrganization?: Organization | null;
	relations?: {
		affiliatedByEmployees?: Array<Organization> | null;
		affiliatedByJobs?: Array<Organization> | null;
		affiliatedByShowcases?: Array<Organization> | null;
		peopleAlsoFollow?: Array<Organization> | null;
	} | null;
};
export type Page = {
	kind?: 'cursor' | 'offset' | 'page' | (string & {}) | null;
	nextCursor?: string | null;
	hasMore?: boolean | null;
	start?: number | null;
	page?: number | null;
	count?: number | null;
	returnedCount?: number | null;
	total?: number | null;
	totalPages?: number | null;
};
export type Position = {
	title?: string | null;
	subtitle?: string | null;
	description?: string | null;
	employmentType?: string | null;
	location?: string | null;
	locationType?: string | null;
	duration?: string | null;
	isCurrent?: boolean | null;
	isMultiPositions?: boolean | null;
	start?: {
		day?: number | null;
		month?: number | null;
		year?: number | null;
	} | null;
	end?: {
		day?: number | null;
		month?: number | null;
		year?: number | null;
	} | null;
	durationParsed?: DurationParsed | null;
	organization?: Organization2 | null;
	organizationId?: string | null;
	organizationName?: string | null;
	organizationUrl?: string | null;
	organizationLogo?: string | null;
	organizationHandle?: string | null;
	organizationSlug?: string | null;
	organizationIndustry?: string | null;
	organizationHeadcountRange?: string | null;
	multiLocaleTitle?: Array<{
		locale?: string | null;
		value?: string | null;
	}> | null;
	multiLocaleOrganizationName?: Array<{
		locale?: string | null;
		value?: string | null;
	}> | null;
	skills?: Array<string | null> | null;
};
export type Post = {
	header?: string | null;
	text?: string | null;
	textAttributes?: Array<{
		length?: number | null;
		text?: string | null;
		type?: string | null;
		entityId?: string | null;
	}> | null;
	url?: string | null;
	entityId?: string | null;
	author?: Author | null;
	postedAt?: {
		timestamp?: number | null;
		fullDate?: string | null;
		relativeDay?: string | null;
	} | null;
	edited?: boolean | null;
	engagements?: Engagement | null;
	mediaContent?: Array<{
		type?: string | null;
		url?: string | null;
		text?: string | null;
	}> | null;
	resharedPostContent?: LinkedInV2Activity | null;
	repostedBy?: Author | null;
	repostedAt?: number | null;
};
export type Profile = {
	sourceFamily?: 'live' | 'data' | (string & {}) | null;
	dataId?: string | null;
	liveNumericId?: string | null;
	entityId?: string | null;
	handle?: string | null;
	profileUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	fullName?: string | null;
	headline?: string | null;
	summary?: string | null;
	profilePictureUrl?: string | null;
	profilePictures?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	backgroundImages?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
	followerCount?: number | null;
	connectionsCount?: number | null;
	isCreator?: boolean | null;
	isPremium?: boolean | null;
	isInfluencer?: boolean | null;
	isOpenToWork?: boolean | null;
	isHiring?: boolean | null;
	geo?: {
		city?: string | null;
		full?: string | null;
		country?: string | null;
		countryCode?: string | null;
	} | null;
	location?: string | null;
	geoCity?: string | null;
	geoFull?: string | null;
	geoCountry?: string | null;
	geoCountryCode?: string | null;
	primaryLanguage?: string | null;
	languages?: Array<{
		name?: string | null;
		proficiency?: string | null;
	}> | null;
	supportedLocales?: Array<{
		language?: string | null;
		country?: string | null;
	}> | null;
	multiLocaleFirstName?: Array<{
		locale?: string | null;
		value?: string | null;
	}> | null;
	multiLocaleLastName?: Array<{
		locale?: string | null;
		value?: string | null;
	}> | null;
	multiLocaleHeadline?: Array<{
		locale?: string | null;
		value?: string | null;
	}> | null;
	industry?: {
		entityId?: string | null;
		name?: string | null;
	} | null;
	updatedAt?: string | null;
	currentPositions?: Array<Position> | null;
	positions?: Array<Position> | null;
	fullPositions?: Array<Position> | null;
	allPositions?: Array<Position> | null;
	education?: Array<{
		schoolName?: string | null;
		schoolUrl?: string | null;
		schoolLogo?: string | null;
		schoolId?: string | null;
		schoolIdV2?: string | null;
		institutionId?: string | null;
		degreeName?: string | null;
		fieldOfStudy?: string | null;
		grade?: string | null;
		activities?: string | null;
		description?: string | null;
		start?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		end?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		multiLocaleSchoolName?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocaleDegreeName?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocaleFieldOfStudy?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
	skills?: Array<{
		name?: string | null;
		normalizedName?: string | null;
		source?: string | null;
		isVerified?: boolean | null;
		passedAssessment?: boolean | null;
	}> | null;
	certifications?: Array<{
		title?: string | null;
		name?: string | null;
		authority?: string | null;
		licenseNumber?: string | null;
		url?: string | null;
		start?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		end?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		organization?: Organization2 | null;
	}> | null;
	publications?: Array<{
		title?: string | null;
		description?: string | null;
		publisher?: string | null;
		url?: string | null;
		publishedOn?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		authors?: Array<string | null> | null;
	}> | null;
	volunteering?: Array<{
		title?: string | null;
		role?: string | null;
		organizationName?: string | null;
		organizationId?: string | null;
		organizationUrl?: string | null;
		organizationLogo?: string | null;
		cause?: string | null;
		description?: string | null;
		start?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		end?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		multiLocaleTitle?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocaleOrganizationName?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocaleDescription?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
	projects?: Array<{
		title?: string | null;
		description?: string | null;
		url?: string | null;
		start?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		end?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		contributors?: Array<Contributor> | null;
		multiLocaleTitle?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocaleDescription?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
	patents?: Array<{
		title?: string | null;
		description?: string | null;
		issuer?: string | null;
		issuerLocale?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocaleTitle?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		patentNumber?: string | null;
		applicationNumber?: string | null;
		url?: string | null;
		pending?: boolean | null;
		filedOn?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		issuedOn?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		inventors?: Array<Contributor> | null;
	}> | null;
	courses?: Array<{
		title?: string | null;
		number?: string | null;
	}> | null;
	honorsAndAwards?: Array<{
		title?: string | null;
		issuer?: string | null;
		date?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		description?: string | null;
		multiLocaleTitle?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocaleIssuer?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocaleDescription?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
	organizations?: Array<{
		name?: string | null;
		position?: string | null;
		description?: string | null;
		start?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		end?: {
			day?: number | null;
			month?: number | null;
			year?: number | null;
		} | null;
		multiLocaleName?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocalePosition?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
		multiLocaleDescription?: Array<{
			locale?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
};
export type Received = {
	text?: string | null;
	caption?: string | null;
	recommendee?: {
		name?: string | null;
		headline?: string | null;
		entityId?: string | null;
		url?: string | null;
		profilePictureUrl?: string | null;
	} | null;
};
export type Replie = {
	commentId?: string | null;
	commentUrn?: string | null;
	author?: Author | null;
	comment?: string | null;
	createdAt?: number | null;
	permalink?: string | null;
	edited?: boolean | null;
	engagements?: Engagement | null;
};
export type LinkedInV2Activity = {
	header?: string | null;
	text?: string | null;
	textAttributes?: Array<{
		length?: number | null;
		text?: string | null;
		type?: string | null;
		entityId?: string | null;
	}> | null;
	url?: string | null;
	entityId?: string | null;
	author?: {
		name?: string | null;
		headline?: string | null;
		entityId?: string | null;
		id?: string | null;
		url?: string | null;
		profilePictureUrl?: string | null;
		type?: string | null;
	} | null;
	postedAt?: {
		timestamp?: number | null;
		fullDate?: string | null;
		relativeDay?: string | null;
	} | null;
	edited?: boolean | null;
	engagements?: {
		totalReactions?: number | null;
		commentsCount?: number | null;
		repostsCount?: number | null;
		reactions?: Array<{
			reactionType?: string | null;
			reactionCount?: number | null;
		}> | null;
	} | null;
	mediaContent?: Array<{
		type?: string | null;
		url?: string | null;
		text?: string | null;
	}> | null;
	resharedPostContent?: LinkedInV2Activity | null;
	repostedBy?: {
		name?: string | null;
		headline?: string | null;
		entityId?: string | null;
		id?: string | null;
		url?: string | null;
		profilePictureUrl?: string | null;
		type?: string | null;
	} | null;
	repostedAt?: number | null;
};
export type LinkedinInputs = {
	'linkedin.findProfileEmail': {
		url: string;
	};
	'linkedin.findProfilePhones': {
		url: string;
	};
	'linkedin.getActivity': {
		activityId: string | number;
	};
	'linkedin.getActivityComments': {
		activityId: string | number;
		start?: number;
		count?: number;
		sortBy?: 'relevance' | 'date_posted';
		cursor?: string;
	};
	'linkedin.getActivityReactions': {
		activityId: string | number;
		start?: number;
		cursor?: string;
	};
	'linkedin.getAdLibraryAd': {
		adId?: string | number;
		url?: string;
	};
	'linkedin.getAffiliatedOrganizations': {
		organizationId: string | number;
	};
	'linkedin.getCommentReplies': {
		url: string;
		cursor?: string;
	};
	'linkedin.getCompany': {
		url: string;
	};
	'linkedin.getEmploymentHistory': {
		entityId: string | number;
	};
	'linkedin.getGroup': {
		groupId: string | number;
	};
	'linkedin.getGroupPosts': {
		groupId: string | number;
		cursor?: string;
	};
	'linkedin.getHiringTeam': {
		jobId: string | number;
	};
	'linkedin.getInterests': {
		entityId: string | number;
	};
	'linkedin.getJob': {
		jobId: string | number;
	};
	'linkedin.getJobs': {
		url: Array<string> | string;
	};
	'linkedin.getOrganization': {
		slug?: string;
		id?: string | number;
	};
	'linkedin.getOrganizationHeadcount': {
		organizationId: string | number;
	};
	'linkedin.getOrganizationInsights': {
		organizationId: string | number;
	};
	'linkedin.getOrganizationJobs': {
		organizationIds: string | number;
		start?: number;
		cursor?: string;
	};
	'linkedin.getOrganizationPosts': {
		organizationId: string | number;
		start?: number;
		cursor?: string;
	};
	'linkedin.getOrganizations': {
		url: Array<string> | string;
	};
	'linkedin.getPost': {
		url: string;
	};
	'linkedin.getPostTranscript': {
		url: string;
	};
	'linkedin.getProfile': {
		handle?: string;
		entityId?: string | number;
	};
	'linkedin.getProfileComments': {
		entityId: string | number;
		cursor?: string;
		start?: number;
	};
	'linkedin.getProfileContact': {
		handle?: string;
		entityId?: string | number;
	};
	'linkedin.getProfileFeatured': {
		handle?: string;
		entityId?: string | number;
	};
	'linkedin.getProfilePosts': {
		entityId: string | number;
		cursor?: string;
		start?: number;
	};
	'linkedin.getProfileReactions': {
		entityId: string | number;
		cursor?: string;
	};
	'linkedin.getProfiles': {
		url: Array<string> | string;
	};
	'linkedin.getRecommendations': {
		entityId: string | number;
	};
	'linkedin.getRelatedJobs': {
		jobId: string | number;
	};
	'linkedin.getSimilarJobs': {
		jobId: string | number;
	};
	'linkedin.getSimilarOrganizations': {
		organizationId: string | number;
	};
	'linkedin.getSimilarPeople': {
		entityId: string | number;
	};
	'linkedin.listCompanyPosts': {
		url: string;
		page?: number;
		labels?: boolean;
	};
	'linkedin.resolveOrganization': {
		slug: string;
	};
	'linkedin.resolvePerson': {
		handle: string;
	};
	'linkedin.searchAdLibraryAds': {
		company?: string;
		keyword?: string;
		companyId?: string | number;
		countries?: string;
		startDate?: string;
		endDate?: string;
		cursor?: string;
	};
	'linkedin.searchJobs': {
		count?: number;
		start?: number;
		cursor?: string;
		keyword?: string;
		sortBy?: 'relevance' | 'date_posted';
		datePosted?: '24h' | '1week' | '1month';
		experience?: string;
		jobTypes?: string;
		workplaceTypes?: string;
		salary?:
			| '20k'
			| '30k'
			| '40k'
			| '50k'
			| '60k'
			| '70k'
			| '80k'
			| '90k'
			| '100k';
		companies?: string;
		industries?: string;
		locations?: string;
		functions?: string;
		titles?: string;
		benefits?: string;
		commitments?: string;
		easyApply?: boolean;
		verifiedJob?: boolean;
		under10Applicants?: boolean;
		fairChance?: boolean;
	};
	'linkedin.searchLocations': {
		keyword: string;
	};
	'linkedin.searchOrganizations': {
		count?: number;
		start?: number;
		cursor?: string;
		keyword: string;
		headcountRange?: string;
		industry?: string;
		geoEntityId?: string | number;
		hasJobs?: boolean;
	};
	'linkedin.searchPeople': {
		count?: number;
		start?: number;
		cursor?: string;
		keyword?: string;
		firstName?: string;
		lastName?: string;
		title?: string;
		currentCompany?: string;
		pastCompany?: string;
		school?: string;
		industry?: string;
		geoEntityId?: string | number;
		profileLanguage?: string;
		serviceCategory?: string;
	};
	'linkedin.searchPosts': {
		query: string;
		datePosted?:
			| 'last-hour'
			| 'last-day'
			| 'last-week'
			| 'last-month'
			| 'last-year';
		cursor?: string;
		labels?: boolean;
	};
	'linkedin.searchSchools': {
		keyword: string;
		cursor?: string;
	};
};
export type LinkedinOutputs = {
	'linkedin.findProfileEmail': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		email?: string | null;
		emailFound?: boolean | null;
		confidence?: 'high' | 'low' | (string & {}) | null | null;
		catchAll?: boolean | null;
		person?: {
			firstName?: string | null;
			lastName?: string | null;
			fullName?: string | null;
			profileUrl?: string | null;
			handle?: string | null;
		} | null;
		company?: {
			name?: string | null;
			domain?: string | null;
		} | null;
	}>;
	'linkedin.findProfilePhones': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		phones?: Array<{
			number?: string | null;
			type?: string | null;
			lineType?: string | null;
			country?: string | null;
			shared?: boolean | null;
		}> | null;
		person?: {
			firstName?: string | null;
			lastName?: string | null;
			fullName?: string | null;
			headline?: string | null;
			location?: string | null;
			profileUrl?: string | null;
			handle?: string | null;
		} | null;
	}>;
	'linkedin.getActivity': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		activity?: {
			post?: Post | null;
			comments?: Array<Comment> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getActivityComments': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		comments?: Array<Comment> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getActivityReactions': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		reactions?: Array<{
			actor?: Author | null;
			reactionType?: string | null;
		}> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getAdLibraryAd': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		ad?: Ad | null;
	}>;
	'linkedin.getAffiliatedOrganizations': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		relatedOrganizations?: {
			organizations?: Array<Organization> | null;
			count?: number | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getCommentReplies': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		replies?: Array<Replie> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getCompany': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		company?: {
			platform?: 'linkedin' | (string & {}) | null;
			id?: string | null;
			handle?: string | null;
			name?: string | null;
			companyUrl?: string | null;
			description?: string | null;
			slogan?: string | null;
			website?: string | null;
			logoUrl?: string | null;
			coverImageUrl?: string | null;
			industry?: string | null;
			companyType?: string | null;
			foundedYear?: number | null;
			headquarters?: string | null;
			employeeRange?: string | null;
			specialties?: Array<string> | null;
			location?: {
				city?: string | null;
				state?: string | null;
				country?: string | null;
			} | null;
		} | null;
		metrics?: {
			followers?: number | null;
			employees?: number | null;
		} | null;
		similarCompanies?: Array<{
			name?: string | null;
			companyUrl?: string | null;
			imageUrl?: string | null;
		}> | null;
		featuredEmployees?: Array<{
			name?: string | null;
			title?: string | null;
			profileUrl?: string | null;
			imageUrl?: string | null;
		}> | null;
		recentPosts?: Array<{
			id?: string | null;
			postUrl?: string | null;
			publishedAt?: string | null;
			text?: string | null;
		}> | null;
		funding?: {
			numberOfRounds?: number | null;
			lastRound?: {
				type?: string | null;
				date?: string | null;
				amount?: string | null;
			} | null;
			investors?: Array<{
				name?: string | null;
				crunchbaseUrl?: string | null;
				imageUrl?: string | null;
			}> | null;
		} | null;
	}>;
	'linkedin.getEmploymentHistory': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		employmentHistory?: {
			employmentHistory?: Array<{
				title?: string | null;
				subtitle?: string | null;
				description?: string | null;
				employmentType?: string | null;
				location?: string | null;
				locationType?: string | null;
				duration?: string | null;
				isCurrent?: boolean | null;
				isMultiPositions?: boolean | null;
				start?: {
					day?: number | null;
					month?: number | null;
					year?: number | null;
				} | null;
				end?: {
					day?: number | null;
					month?: number | null;
					year?: number | null;
				} | null;
				durationParsed?: DurationParsed | null;
				organization?: Organization2 | null;
				organizationId?: string | null;
				organizationName?: string | null;
				organizationUrl?: string | null;
				organizationLogo?: string | null;
				organizationHandle?: string | null;
				organizationSlug?: string | null;
				organizationIndustry?: string | null;
				organizationHeadcountRange?: string | null;
				multiLocaleTitle?: Array<{
					locale?: string | null;
					value?: string | null;
				}> | null;
				multiLocaleOrganizationName?: Array<{
					locale?: string | null;
					value?: string | null;
				}> | null;
				skills?: Array<string | null> | null;
				positions?: Array<Position> | null;
				totalDuration?: string | null;
			}> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getGroup': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		group?: {
			groupId?: string | null;
			name?: string | null;
			url?: string | null;
			description?: string | null;
			rules?: string | null;
			memberCount?: number | null;
			logoUrl?: string | null;
			heroImageUrl?: string | null;
			createdAt?: number | null;
			isPublic?: boolean | null;
			postApprovalRequired?: boolean | null;
			adminCount?: number | null;
			admins?: Array<Author> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getGroupPosts': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		activities?: Array<LinkedInV2Activity | null> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getHiringTeam': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		members?: Array<{
			entityId?: string | null;
			handle?: string | null;
			name?: string | null;
			headline?: string | null;
			role?: string | null;
			profilePictureUrl?: string | null;
			url?: string | null;
		}> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getInterests': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		interests?: {
			interests?: {
				topVoices?: Array<{
					entityId?: string | null;
					firstName?: string | null;
					lastName?: string | null;
					fullName?: string | null;
					handle?: string | null;
					profilePictureUrl?: string | null;
					creator?: boolean | null;
					followerCount?: number | null;
				}> | null;
				companies?: Array<{
					id?: string | null;
					name?: string | null;
					url?: string | null;
					logoUrl?: string | null;
					followerCount?: number | null;
				}> | null;
				groups?: Array<{
					entityId?: string | null;
					name?: string | null;
					logoUrl?: string | null;
				}> | null;
				newsletter?: Array<{
					entityId?: string | null;
					title?: string | null;
					description?: string | null;
					logoUrl?: string | null;
					authorName?: string | null;
					authorProfile?: string | null;
					authorEntityId?: string | null;
					frequency?: string | null;
					newsletterUrl?: string | null;
				}> | null;
				school?: Array<{
					entityId?: string | null;
					name?: string | null;
					logoUrl?: string | null;
					followerCount?: number | null;
					schoolUrl?: string | null;
					organizationUrl?: string | null;
				}> | null;
			} | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getJob': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		job?: Job | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getJobs': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		results?: Array<{
			url?: string | null;
			lookupStatus?: 'found' | 'not_found' | 'error' | (string & {}) | null;
			job?: Job | null;
			error?: {
				code?: string | null;
				message?: string | null;
				retryAfterMs?: number | null;
			} | null;
			creditsCharged?: number | null;
		}> | null;
		summary?: {
			requestedUrls?: number | null;
			found?: number | null;
			notFound?: number | null;
			errored?: number | null;
		} | null;
	}>;
	'linkedin.getOrganization': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		organization?: Organization3 | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getOrganizationHeadcount': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		headcount?: {
			totalResultCount?: number | null;
			groups?: Array<{
				title?: string | null;
				group?: Array<{
					id?: string | null;
					name?: string | null;
					count?: number | null;
				}> | null;
			}> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getOrganizationInsights': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		insights?: {
			organizationId?: string | null;
			url?: string | null;
			locations?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
			schools?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
			functions?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
			skills?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
			serviceCategories?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
			fieldsOfStudy?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getOrganizationJobs': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		jobs?: Array<Job> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getOrganizationPosts': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		activities?: Array<LinkedInV2Activity | null> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getOrganizations': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		results?: Array<{
			url?: string | null;
			lookupStatus?: 'found' | 'not_found' | 'error' | (string & {}) | null;
			organization?: Organization3 | null;
			error?: {
				code?: string | null;
				message?: string | null;
				retryAfterMs?: number | null;
			} | null;
			creditsCharged?: number | null;
		}> | null;
		summary?: {
			requestedUrls?: number | null;
			found?: number | null;
			notFound?: number | null;
			errored?: number | null;
		} | null;
	}>;
	'linkedin.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			contentType?: 'post' | 'article' | (string & {}) | null;
			id?: string | null;
			activityUrn?: string | null;
			contentUrn?: string | null;
			url?: string | null;
			title?: string | null;
			headline?: string | null;
			description?: string | null;
			publishedAt?: string | null;
			imageUrl?: string | null;
			imageUrls?: Array<string> | null;
			videoUrl?: string | null;
			thumbnailUrl?: string | null;
		} | null;
		author?: Author2 | null;
		metrics?: {
			reactions?: number | null;
			comments?: number | null;
		} | null;
		comments?: Array<Comment2> | null;
		relatedArticles?: Array<{
			url?: string | null;
			title?: string | null;
			publishedAtLabel?: string | null;
			description?: string | null;
			reactions?: number | null;
			comments?: number | null;
		}> | null;
	}>;
	'linkedin.getPostTranscript': SocialfetchResult<{
		lookupStatus?:
			| 'found'
			| 'not_found'
			| 'lookup_failed'
			| (string & {})
			| null;
		post?: {
			url?: string | null;
		} | null;
		transcript?: string | null;
	}>;
	'linkedin.getProfile': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: Profile | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getProfileComments': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		comments?: Array<{
			post?: Post | null;
			comment?: Comment | null;
		}> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getProfileContact': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		contact?: {
			handle?: string | null;
			entityId?: string | null;
			profileUrl?: string | null;
			websites?: Array<string> | null;
			links?: Array<{
				label?: string | null;
				url?: string | null;
			}> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getProfileFeatured': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		featured?: {
			handle?: string | null;
			entityId?: string | null;
			profileUrl?: string | null;
			items?: Array<{
				title?: string | null;
				subtitle?: string | null;
				description?: string | null;
				url?: string | null;
				imageUrl?: string | null;
			}> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getProfilePosts': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		activities?: Array<LinkedInV2Activity | null> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getProfileReactions': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		reactions?: Array<{
			reactionType?: string | null;
			target?: 'post' | 'comment' | (string & {}) | null | null;
			reactedAt?: number | null;
			post?: Post | null;
		}> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getProfiles': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		results?: Array<{
			url?: string | null;
			lookupStatus?: 'found' | 'not_found' | 'error' | (string & {}) | null;
			profile?: Profile | null;
			error?: {
				code?: string | null;
				message?: string | null;
				retryAfterMs?: number | null;
			} | null;
			creditsCharged?: number | null;
		}> | null;
		summary?: {
			requestedUrls?: number | null;
			found?: number | null;
			notFound?: number | null;
			errored?: number | null;
		} | null;
	}>;
	'linkedin.getRecommendations': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		recommendations?: {
			received?: Array<Received> | null;
			given?: Array<Received> | null;
			total?: number | null;
			totalGiven?: number | null;
			totalReceived?: number | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getRelatedJobs': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		jobs?: Array<Job> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getSimilarJobs': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		jobs?: Array<Job> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getSimilarOrganizations': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		relatedOrganizations?: {
			organizations?: Array<Organization> | null;
			count?: number | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.getSimilarPeople': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		people?: Array<Profile> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.listCompanyPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		posts?: Array<{
			id?: string | null;
			url?: string | null;
			text?: string | null;
			publishedAt?: string | null;
			labels?: Label | null;
		}> | null;
		page?: {
			currentPage?: number | null;
			nextPage?: number | null;
			hasMore?: boolean | null;
			maxPage?: 7 | null;
		} | null;
	}>;
	'linkedin.resolveOrganization': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		identity?: {
			liveOrganizationId?: string | null;
			universalName?: string | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.resolvePerson': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		identity?: {
			entityId?: string | null;
			handle?: string | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.searchAdLibraryAds': SocialfetchResult<{
		ads?: Array<Ad> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
			totalResults?: number | null;
		} | null;
	}>;
	'linkedin.searchJobs': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		jobs?: Array<Job> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.searchLocations': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		locations?: Array<{
			geoId?: string | null;
			name?: string | null;
		}> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.searchOrganizations': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		organizations?: Array<Organization3> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.searchPeople': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		people?: Array<Profile> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedin.searchPosts': SocialfetchResult<{
		query?: string | null;
		posts?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			text?: string | null;
			publishedAt?: string | null;
			mediaUrl?: string | null;
			imageUrl?: string | null;
			imageUrls?: Array<string> | null;
			thumbnailUrl?: string | null;
			author?: Author2 | null;
			metrics?: {
				reactions?: number | null;
				comments?: number | null;
			} | null;
			comments?: Array<Comment2> | null;
			labels?: Label | null;
		}> | null;
		page?: {
			nextCursor?: string | null;
			hasMore?: boolean | null;
		} | null;
	}>;
	'linkedin.searchSchools': SocialfetchResult<{
		sourceFamily?: 'live' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		schools?: Array<{
			organizationId?: string | null;
			name?: string | null;
			subtitle?: string | null;
			url?: string | null;
			logoUrl?: string | null;
		}> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
};
