// Generated from Harvestapi's OpenAPI spec (https://docs.harvestapi.io/linkedin-api-reference/openapi.json,
// fetched 2026-12-12); harvestapi-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type HarvestapiJsonValue =
	| null
	| boolean
	| number
	| string
	| HarvestapiJsonValue[]
	| { [key: string]: HarvestapiJsonValue | undefined };

export const HARVESTAPI_OPERATION_IDS = [
	'accounts.getCurrentUser',
	'accounts.getInsights',
	'accounts.getSearchCapacity',
	'accounts.listPrivatePools',
	'accounts.search',
	'ads.get',
	'ads.search',
	'comments.listReactions',
	'comments.listReplies',
	'companies.get',
	'companies.getPeopleStats',
	'companies.listPosts',
	'companies.search',
	'events.get',
	'events.search',
	'groups.get',
	'groups.search',
	'jobs.get',
	'jobs.search',
	'jobs.searchSemantic',
	'leads.search',
	'locations.search',
	'posts.get',
	'posts.listComments',
	'posts.listReactions',
	'posts.search',
	'profiles.get',
	'profiles.getByEmail',
	'profiles.listComments',
	'profiles.listPosts',
	'profiles.listReactions',
	'profiles.search',
	'services.search',
	'suggestions.search',
] as const;

export type HarvestapiOperationId = (typeof HARVESTAPI_OPERATION_IDS)[number];

export type HarvestapiAccountHighlight = {
	/** e.g. "HIRING_ON_LINKEDIN" or "SENIOR_LEADERSHIP_CHANGE" for a company, "RECENTLY_HIRED" or "POSTED_ON_LINKEDIN" for a person */
	id?: string | null;
	label?: string | null;
	header?: string | null;
	message?: string | null;
};

export type HarvestapiAccountInsights = {
	/** LinkedIn company ID */
	id?: string | null;
	/** Company name */
	name?: string | null;
	/** Company page URL */
	linkedinUrl?: string | null;
	/** Company profile */
	company?: {
		description?: string | null;
		industry?: string | null;
		/** Company type, e.g. "Public Company" or "Privately Held" */
		type?: string | null;
		yearFounded?: number | null;
		website?: string | null;
		/** Headquarters location as one line, e.g. "Mountain View, California, United States" */
		location?: string | null;
		/** Headquarters address */
		headquarters?: {
			country?: string | null;
			/** State or region */
			geographicArea?: string | null;
			city?: string | null;
			postalCode?: string | null;
			line1?: string | null;
			line2?: string | null;
		} | null;
		specialties?: Array<string> | null;
		/** Estimated annual revenue range */
		revenueRange?: {
			min?: HarvestapiAccountInsightsMoney | null;
			max?: HarvestapiAccountInsightsMoney | null;
		} | null;
		/** Number of employees on LinkedIn */
		employeeCount?: number | null;
		/** Headcount range, e.g. "10001+" */
		employeeCountRange?: string | null;
		/** Headcount as LinkedIn displays it, e.g. "200K+" */
		employeeDisplayCount?: string | null;
		/** Headcount change over the last six months, year and two years */
		employeeGrowth?: Array<HarvestapiAccountInsightsGrowth> | null;
		logoUrl?: string | null;
		coverUrl?: string | null;
	} | null;
	/** Employee counts of the common searches at the company. Counts are as LinkedIn displays them, e.g. "7.5K+" */
	commonSearches?: {
		/** All employees of the company */
		allEmployees?: {
			count?: number | null;
			displayCount?: string | null;
		} | null;
		/** Employees in decision-making roles */
		decisionMakers?: {
			displayCount?: string | null;
		} | null;
	} | null;
	/** AI-generated summary of the business model, with the latest yearly and quarterly revenue. Null when LinkedIn has no AI summary of the company (mostly smaller companies) */
	howTheyMakeMoney?: {
		/** How the company makes money */
		text?: string | null;
		/** Source URL of the summary */
		source?: string | null;
		annualRevenue?: HarvestapiAccountInsightsRevenue | null;
		quarterRevenue?: HarvestapiAccountInsightsRevenue | null;
	} | null;
	/** AI-generated strategic priorities of the company, each with its source URL. Empty when LinkedIn has no AI summary of the company */
	strategicPriorities?: Array<HarvestapiAccountInsightsSourcedText> | null;
	/** AI-generated business challenges of the company, each with its source URL. Empty when LinkedIn has no AI summary of the company */
	businessChallenges?: Array<HarvestapiAccountInsightsSourcedText> | null;
	/** AI-generated overview of the competition. Null when LinkedIn has no AI summary of the company */
	competitiveLandscape?: {
		/** Overview of the competition */
		text?: string | null;
		source?: string | null;
		/** Main competitors */
		competitors?: Array<HarvestapiAccountInsightsCompanyCard> | null;
		/** Source URLs of the overview */
		sources?: Array<string> | null;
	} | null;
	/** Workforce summaries and the current headcount figures */
	headcountInsights?: {
		/** AI-generated observations about the headcount changes by department */
		summaries?: Array<string> | null;
		employeeCount?: number | null;
		/** Median employee tenure in years */
		medianTenureYears?: number | null;
		growth?: Array<HarvestapiAccountInsightsGrowth> | null;
	} | null;
	/** Key executives of the company */
	keyPeople?: Array<HarvestapiAccountInsightsExecutive> | null;
	/** Recent LinkedIn posts of the company executives. Null when there are none */
	executiveVoices?: {
		summary?: string | null;
		posts?: Array<HarvestapiAccountInsightsExecutivePost> | null;
	} | null;
	/** Recent news about the company */
	relatedNews?: Array<HarvestapiAccountInsightsNewsArticle> | null;
	/** People at the company suggested to reach out to. The suggestions depend on the account used for scraping */
	relationshipExplorer?: {
		/** Number of people found, as LinkedIn displays it */
		totalDisplayCount?: string | null;
		/** Number of people found */
		total?: number | null;
		/** Highlights of the company itself, e.g. "HIRING_ON_LINKEDIN" or "SENIOR_LEADERSHIP_CHANGE" */
		companyHighlights?: Array<HarvestapiAccountHighlight> | null;
		/** Up to 8 of the people found */
		leads?: Array<HarvestapiAccountInsightsLead> | null;
	} | null;
	/** Headcount, hiring and job opening charts */
	growthInsights?: {
		/** Total headcount over time */
		employeeCount?: {
			/** Current headcount */
			total?: number | null;
			/** Headcount change over the whole series (two years), in percent */
			changePercentage?: number | null;
			/** Median employee tenure in years */
			medianTenureYears?: number | null;
			/** Headcount month by month over the last two years */
			monthly?: Array<HarvestapiAccountInsightsMonthlyCount> | null;
		} | null;
		/** Headcount by job function. `total` is the company total over the last year */
		headcountByFunction?: {
			total?: HarvestapiAccountInsightsFunctionHeadcount | null;
			/** Headcount by function over the last three months */
			threeMonths?: Array<HarvestapiAccountInsightsFunctionHeadcount> | null;
			/** Headcount by function over the last six months */
			sixMonths?: Array<HarvestapiAccountInsightsFunctionHeadcount> | null;
			/** Headcount by function over the last year */
			oneYear?: Array<HarvestapiAccountInsightsFunctionHeadcount> | null;
		} | null;
		/** New hires month by month over the last two years */
		newHires?: Array<{
			/** YYYY-MM */
			month?: string | null;
			/** All new hires */
			total?: number | null;
			/** Senior new hires */
			senior?: number | null;
		}> | null;
		/** Job openings and their change over time, in total and by function */
		jobOpenings?: {
			/** YYYY-MM of the latest figures */
			latestQuarter?: string | null;
			total?: HarvestapiAccountInsightsJobOpenings | null;
			byFunction?: Array<HarvestapiAccountInsightsJobOpenings> | null;
		} | null;
	} | null;
	/** Up to 3 latest alerts about the company growth or risks, e.g. employees of another company moving here */
	recentGrowthAlerts?: Array<HarvestapiAccountInsightsAlert> | null;
	/** Similar companies that people also viewed, up to 12 */
	peopleAlsoViewed?: Array<HarvestapiAccountInsightsCompanyCard> | null;
	/** Latest alerts about the company and its employees: company posts, job changes, etc. */
	accountAlerts?: {
		/** Offset of the next page of alerts; null when there are no more */
		nextStart?: number | null;
		/** Up to 20 latest alerts */
		items?: Array<HarvestapiAccountInsightsAlert> | null;
	} | null;
};

export type HarvestapiAccountInsightsAlert = {
	/** Alert ID */
	id?: string | null;
	/** e.g. "ACCOUNT_SHARED_UPDATE", "ACCOUNT_HEADCOUNT_ACCELERATED_FLOW", "LEAD_POSITION_CHANGE_NEW_COMPANY" or "LEAD_POSITION_CHANGE_SAME_COMPANY" */
	type?: string | null;
	/** ISO 8601 date */
	createdAt?: string | null;
	headline?: string | null;
	shortHeadline?: string | null;
	body?: string | null;
	imageUrl?: string | null;
	/** The person the alert is about, for alerts about employees */
	lead?: HarvestapiAccountInsightsPerson | null;
};

export type HarvestapiAccountInsightsCompanyCard = {
	/** LinkedIn company ID */
	id?: string | null;
	name?: string | null;
	industry?: string | null;
	location?: string | null;
	employeeCountRange?: string | null;
	employeeDisplayCount?: string | null;
	employeeGrowth?: Array<HarvestapiAccountInsightsGrowth> | null;
	linkedinUrl?: string | null;
	logoUrl?: string | null;
};

export type HarvestapiAccountInsightsExecutive = {
	/** LinkedIn profile ID */
	id?: string | null;
	/** Full name */
	name?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	linkedinUrl?: string | null;
	pictureUrl?: string | null;
	title?: string | null;
	companyName?: string | null;
	location?: string | null;
	industry?: string | null;
	/** Positions, latest first */
	positions?: Array<HarvestapiAccountInsightsPosition> | null;
};

export type HarvestapiAccountInsightsExecutivePost = {
	/** Post URN */
	id?: string | null;
	/** Post URL */
	url?: string | null;
	text?: string | null;
	/** ISO 8601 date */
	createdAt?: string | null;
	author?: HarvestapiAccountInsightsExecutive | null;
};

export type HarvestapiAccountInsightsFunctionHeadcount = {
	/** Job function, e.g. "Engineering", or "Total" */
	function?: string | null;
	/** Current headcount */
	count?: number | null;
	/** Change over the period, in percent */
	changePercentage?: number | null;
	monthly?: Array<HarvestapiAccountInsightsMonthlyCount> | null;
};

export type HarvestapiAccountInsightsGrowth = {
	/** "SIX_MONTHS", "YEAR" or "TWO_YEAR" */
	timespan?: string | null;
	/** Headcount change over the timespan, in percent */
	percentage?: number | null;
};

export type HarvestapiAccountInsightsJobOpenings = {
	/** Job function, e.g. "Engineering", or "Total" */
	function?: string | null;
	/** Job openings in the latest quarter */
	latestCount?: number | null;
	/** Change over three months, in percent */
	threeMonthPercentage?: number | null;
	/** Change over six months, in percent */
	sixMonthPercentage?: number | null;
	/** Change over one year, in percent */
	oneYearPercentage?: number | null;
};

export type HarvestapiAccountInsightsLead = {
	/** LinkedIn profile ID */
	id?: string | null;
	/** Full name */
	name?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	linkedinUrl?: string | null;
	pictureUrl?: string | null;
	headline?: string | null;
	summary?: string | null;
	location?: string | null;
	premium?: boolean | null;
	openProfile?: boolean | null;
	/** e.g. "CXO" or "Owner / Partner" */
	seniority?: Array<string> | null;
	currentPositions?: Array<HarvestapiAccountInsightsPosition> | null;
	/** Why the person is suggested */
	highlights?: Array<HarvestapiAccountHighlight> | null;
};

/** An amount of money: `amount` of `unit`, e.g. 402.84 BILLION USD */
export type HarvestapiAccountInsightsMoney = {
	amount?: number | null;
	/** e.g. "MILLION" or "BILLION" */
	unit?: string | null;
	/** e.g. "USD" */
	currency?: string | null;
} | null;

export type HarvestapiAccountInsightsMonthlyCount = {
	/** YYYY-MM */
	month?: string | null;
	count?: number | null;
	/** Change against the previous month, in percent */
	changePercentage?: number | null;
};

export type HarvestapiAccountInsightsNewsArticle = {
	title?: string | null;
	url?: string | null;
	description?: string | null;
	imageUrl?: string | null;
};

export type HarvestapiAccountInsightsPerson = {
	/** LinkedIn profile ID */
	id?: string | null;
	/** Full name */
	name?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	linkedinUrl?: string | null;
	pictureUrl?: string | null;
};

export type HarvestapiAccountInsightsPosition = {
	title?: string | null;
	companyName?: string | null;
	/** LinkedIn company ID */
	companyId?: string | null;
	location?: string | null;
	description?: string | null;
	/** YYYY-MM */
	startedOn?: string | null;
	current?: boolean | null;
	/** Time in this position */
	tenureAtPosition?: {
		years?: number | null;
		months?: number | null;
	} | null;
	/** Time at the company */
	tenureAtCompany?: {
		years?: number | null;
		months?: number | null;
	} | null;
};

/** Revenue of a period: the reported figure and the estimated range */
export type HarvestapiAccountInsightsRevenue = {
	/** "2025" for a year, "Q2 2026" for a quarter */
	period?: string | null;
	reported?: HarvestapiAccountInsightsMoney | null;
	estimatedMin?: HarvestapiAccountInsightsMoney | null;
	estimatedMax?: HarvestapiAccountInsightsMoney | null;
	/** Source URL */
	source?: string | null;
} | null;

export type HarvestapiAccountInsightsSourcedText = {
	title?: string | null;
	description?: string | null;
	/** Source URL */
	source?: string | null;
};

export type HarvestapiAccountShort = {
	/** LinkedIn company ID */
	id?: string | null;
	name?: string | null;
	linkedinUrl?: string | null;
	description?: string | null;
	industry?: string | null;
	/** Company size as stated on its page, in the form of the `companyHeadcount` values: 1-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10000, 10001+ */
	employeeCountRange?: string | null;
	/** Employees on LinkedIn, as LinkedIn displays the number, e.g. "220K+" */
	employeeDisplayCount?: string | null;
	logoUrl?: string | null;
	/** Signals about the company: "HIRING_ON_LINKEDIN" (hiring on LinkedIn), "SENIOR_LEADERSHIP_CHANGE" (senior leadership hires in the last 90 days) or "AIQ_STRATEGIC_PRIORITIES" (one of its strategic priorities, in `label`) */
	highlights?: Array<HarvestapiAccountHighlight> | null;
};

export type HarvestapiAction = {
	label?: string | null;
	url?: string | null;
};

export type HarvestapiAffiliatedPage = {
	id?: string | null;
	universalName?: string | null;
	linkedinUrl?: string | null;
	name?: string | null;
	logo?: string | null;
	followerCount?: number | null;
	description?: string | null;
	industries?: Array<HarvestapiIndustry> | null;
	logos?: Array<HarvestapiImageResource> | null;
	showcase?: boolean | null;
	paidCompany?: boolean | null;
};

export type HarvestapiCertification = {
	title?: string | null;
	issuedAt?: string | null;
	link?: string | null;
	issuedBy?: string | null;
	issuedByLink?: string | null;
	issuedByLogo?: HarvestapiImageObject | null;
};

export type HarvestapiCompany = {
	id?: string | null;
	universalName?: string | null;
	linkedinUrl?: string | null;
	name?: string | null;
	tagline?: string | null;
	website?: string | null;
	logo?: string | null;
	foundedOn?: HarvestapiFoundedOnDate | null;
	employeeCount?: number | null;
	employeeCountRange?: HarvestapiEmployeeCountRange | null;
	followerCount?: number | null;
	description?: string | null;
	companyType?: string | null;
	locations?: Array<HarvestapiCompanyLocation> | null;
	specialities?: Array<string> | null;
	industries?: Array<HarvestapiIndustry> | null;
	logos?: Array<HarvestapiImageResource> | null;
	backgroundCover?: string | null;
	backgroundCovers?: Array<HarvestapiImageResource> | null;
	active?: boolean | null;
	jobSearchUrl?: string | null;
	pageVerified?: boolean | null;
	pageType?: string | null;
	showcase?: boolean | null;
	paidCompany?: boolean | null;
	autoGenerated?: boolean | null;
	callToActionUrl?: string | null;
	similarOrganizations?: Array<HarvestapiSimilarOrganization> | null;
	affiliatedPages?: Array<HarvestapiAffiliatedPage> | null;
};

export type HarvestapiCompanyLocation = {
	country?: string | null;
	city?: string | null;
	geographicArea?: string | null;
	line1?: string | null;
	line2?: string | null;
	postalCode?: string | null;
	headquarter?: boolean | null;
	description?: string | null;
	parsed?: HarvestapiParsedLocation | null;
};

export type HarvestapiCompanyPeopleStat = {
	/** Name of the group: "Locations", "School", "Current Function", "Skill Explicit", "Service categories" or "Field of Study" */
	statTitle?: string | null;
	values?: Array<{
		/** Value within the group, e.g. "United States" for Locations */
		title?: string | null;
		/** Number of the company employees matching the value */
		count?: number | null;
	}> | null;
};

export type HarvestapiCompanyPeopleStats = {
	/** LinkedIn company ID */
	id?: string | null;
	/** Universal name of the company (the last part of its URL). Null when the company was requested by ID */
	universalName?: string | null;
	linkedinUrl?: string | null;
	/** One entry per "People" tab group, always in this order: Locations, School, Current Function, Skill Explicit, Service categories, Field of Study. Each group holds up to 15 values sorted by count, largest first; a group without data has an empty values list */
	peopleStats?: Array<HarvestapiCompanyPeopleStat> | null;
};

export type HarvestapiCompanyShort = {
	id?: string | null;
	name?: string | null;
	industries?: string | null;
	location?: {
		linkedinText?: string | null;
	} | null;
	followers?: string | null;
	summary?: string | null;
	logo?: string | null;
	linkedinUrl?: string | null;
	universalName?: string | null;
};

export type HarvestapiCompanyWebsite = Record<string, HarvestapiJsonValue>;

export type HarvestapiCourse = {
	title?: string | null;
	associatedWith?: string | null;
	associatedWithLink?: string | null;
};

export type HarvestapiDateObject = {
	month?: string | null;
	year?: number | null;
	text?: string | null;
};

export type HarvestapiEducation = {
	schoolName?: string | null;
	schoolLinkedinUrl?: string | null;
	schoolId?: string | null;
	degree?: string | null;
	fieldOfStudy?: string | null;
	/** The grade the member gave for this education (LinkedIn's "Grade" field, "Note" in German), as written; null when none is given. On profiles with more than one language, the English one, else the one in the profile's primary language. */
	grade?: string | null;
	skills?: Array<string> | null;
	startDate?: HarvestapiDateObject | null;
	endDate?: HarvestapiDateObject | null;
	period?: string | null;
	schoolLogo?: HarvestapiImageObject | null;
	/** The school name the member wrote per language, when the languages differ. */
	multiLocaleSchoolName?: Array<{
		schoolName?: string | null;
		locale?: string | null;
	}> | null;
	/** The degree in every language the member wrote it in, on profiles with more than one language; absent for a single language. `degree` is the English one, else the one in the profile's primary language. */
	multiLocaleDegree?: Array<{
		degree?: string | null;
		locale?: string | null;
	}> | null;
	/** The field of study in every language the member wrote it in, as `multiLocaleDegree`. */
	multiLocaleFieldOfStudy?: Array<{
		fieldOfStudy?: string | null;
		locale?: string | null;
	}> | null;
	/** The description in every language the member wrote it in, as `multiLocaleDegree`. */
	multiLocaleDescription?: Array<{
		description?: string | null;
		locale?: string | null;
	}> | null;
	/** The grade in every language the member wrote it in, as `multiLocaleDegree`. */
	multiLocaleGrade?: Array<{
		grade?: string | null;
		locale?: string | null;
	}> | null;
	/** The grade and the activities and societies in every language the member wrote either in, as `multiLocaleDegree`. */
	multiLocaleInsights?: Array<{
		insights?: string | null;
		locale?: string | null;
	}> | null;
};

export type HarvestapiEmailDetail = {
	email?: string | null;
	deliverable?: boolean | null;
	catchAllDomain?: boolean | null;
	validEmailServer?: boolean | null;
	free?: boolean | null;
	status?: string | null;
	qualityScore?: number | null;
};

export type HarvestapiEmployeeCountRange = {
	start?: number | null;
	end?: number | null;
};

export type HarvestapiEvent = {
	/** ID of the LinkedIn event */
	id?: string | null;
	/** URL of the event */
	linkedinUrl?: string | null;
	/** The event's vanity name, its other URL: `https://www.linkedin.com/events/<vanityName>/` */
	vanityName?: string | null;
	/** Name of the event */
	name?: string | null;
	/** The event's description */
	description?: string | null;
	/** When the event starts */
	startsAt?: {
		date?: string | null;
		/** Milliseconds since the epoch */
		timestamp?: number | null;
	} | null;
	/** When the event ends; null when the organizer set no end time */
	endsAt?: {
		date?: string | null;
		/** Milliseconds since the epoch */
		timestamp?: number | null;
	} | null;
	/** The event's time zone as LinkedIn names it, e.g. `AMERICA_CHICAGO` or `ETC_UTC` */
	timeZone?: string | null;
	/** The event's time as LinkedIn displays it, e.g. `Oct 21, 2026, 6:00 PM - 8:00 PM CDT`. The time zone shown is not necessarily the event's: `startsAt` and `endsAt` are exact */
	displayTime?: string | null;
	/** Whether the event is upcoming, happening now or over */
	status?: string | null;
	cancelled?: boolean | null;
	privateEvent?: boolean | null;
	/** How the event is streamed on LinkedIn; null for an event held in person or elsewhere online */
	broadcastTool?: string | null;
	/** Link of an event held outside LinkedIn */
	externalUrl?: string | null;
	/** Where an in-person event takes place */
	address?: {
		line1?: string | null;
		line2?: string | null;
		line3?: string | null;
		line4?: string | null;
		city?: string | null;
		geographicArea?: string | null;
		postalCode?: string | null;
		/** Country code, e.g. `US` */
		country?: string | null;
	} | null;
	/** The venue as the organizer describes it */
	venueDetails?: string | null;
	/** The attendee count as LinkedIn displays it, e.g. `22 attendees` */
	attendees?: string | null;
	/** The organizer: a company (`type` is `company`) or a member (`type` is `profile`) */
	organizer?: {
		type?: string | null;
		/** The company's ID, or the member's profile ID */
		id?: string | null;
		linkedinUrl?: string | null;
		/** The company's name. Companies only */
		name?: string | null;
		/** URL of the company's logo. Companies only */
		logo?: string | null;
		/** Members only */
		firstName?: string | null;
		/** Members only */
		lastName?: string | null;
		/** Members only */
		headline?: string | null;
		/** URL of the member's photo. Members only */
		picture?: string | null;
	} | null;
	speakers?: Array<HarvestapiEventProfile> | null;
	/** URL of the event's cover image */
	image?: string | null;
	/** The LinkedIn post that announces the event */
	post?: {
		urn?: string | null;
		/** URL of the post, which [Get post](/linkedin-api-reference/post/get-post) accepts */
		linkedinUrl?: string | null;
		text?: string | null;
		likes?: number | null;
		comments?: number | null;
		shares?: number | null;
	} | null;
};

/** A member the event names: its organizer or a speaker */
export type HarvestapiEventProfile = {
	/** The member's profile ID, which [Get profile](/linkedin-api-reference/profile/get) accepts as `query` */
	id?: string | null;
	linkedinUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	headline?: string | null;
	/** URL of the member's photo */
	picture?: string | null;
};

export type HarvestapiEventShort = {
	/** ID of the LinkedIn event */
	id?: string | null;
	/** URL of the event */
	linkedinUrl?: string | null;
	/** Name of the event */
	name?: string | null;
	/** When the event starts, as LinkedIn displays it, e.g. `Wed, Oct 21, 6:00 PM CDT` or `Tomorrow, 9:00 AM UTC`. The time zone shown is not necessarily the event's: [Get event](/linkedin-api-reference/event/get) returns the exact time */
	date?: string | null;
	/** `Online`, or the venue's name and address */
	location?: string | null;
	/** Name of the organizer, a company or a member */
	organizer?: string | null;
	/** The attendee count as LinkedIn displays it, e.g. `22 attendees` */
	attendees?: string | null;
	/** The event's description */
	summary?: string | null;
	/** URL of the event's cover image */
	image?: string | null;
};

export type HarvestapiExperience = {
	position?: string | null;
	location?: string | null;
	/** LinkedIn geo id of the position's location, the id the search endpoints take as `geoId`; null when the position has none. */
	geoId?: string | null;
	employmentType?: string | null;
	workplaceType?: string | null;
	companyName?: string | null;
	companyLinkedinUrl?: string | null;
	companyId?: string | null;
	duration?: string | null;
	description?: string | null;
	skills?: Array<string> | null;
	experienceGroupId?: string | null;
	/** LinkedIn's id of the position, the number in its `urn:li:fsd_profilePosition` urn; null when the profile's data does not name it. A full profile names every position; with `main=true`, only the current top position and the positions that list skills or media carry it. */
	positionId?: string | null;
	startDate?: HarvestapiDateObject | null;
	endDate?: HarvestapiDateObject | null;
	companyLogo?: HarvestapiImageObject | null;
	companyUniversalName?: string | null;
	/** The title in every language the member wrote it in, on profiles with more than one language; absent when the title has one language. `position` is the English title, else the one in the profile's primary language. */
	multiLocalePosition?: Array<{
		position?: string | null;
		locale?: string | null;
	}> | null;
	/** The description in every language the member wrote it in; absent for a single language. `description` is the English one, else the one in the profile's primary language. */
	multiLocaleDescription?: Array<{
		description?: string | null;
		locale?: string | null;
	}> | null;
	/** The company name the member wrote per language, when the languages differ. */
	multiLocaleCompanyName?: Array<{
		companyName?: string | null;
		locale?: string | null;
	}> | null;
	/** The location the member wrote per language, when the languages differ. */
	multiLocaleLocation?: Array<{
		location?: string | null;
		locale?: string | null;
	}> | null;
};

export type HarvestapiFeatured = {
	images?: Array<Record<string, HarvestapiJsonValue>> | null;
	link?: string | null;
	title?: string | null;
	subtitle?: string | null;
	slides?: Array<HarvestapiFeaturedSlide> | null;
};

export type HarvestapiFeaturedSlide = {
	title?: string | null;
	subtitle?: string | null;
	description?: string | null;
	url?: string | null;
	image?: {
		url?: string | null;
	} | null;
};

export type HarvestapiFoundedOnDate = {
	month?: number | null;
	year?: number | null;
	day?: number | null;
};

export type HarvestapiGroup = {
	/** Unique identifier for the LinkedIn group. */
	id?: string | null;
	/** URL of the LinkedIn group. */
	linkedinUrl?: string | null;
	/** Name of the LinkedIn group. */
	name?: string | null;
	/** Number of members in the group. */
	memberCount?: number | null;
	/** Details about the group's logo. */
	logo?: {
		/** URL of the group's logo. */
		url?: string | null;
		/** Width of the logo image. */
		width?: number | null;
		/** Height of the logo image. */
		height?: number | null;
		/** Timestamp when the logo URL expires. */
		expiresAt?: number | null;
	} | null;
	/** Details about the group's hero image. */
	heroImage?: {
		/** URL of the group's hero image. */
		url?: string | null;
		/** Width of the hero image. */
		width?: number | null;
		/** Height of the hero image. */
		height?: number | null;
		/** Timestamp when the hero image URL expires. */
		expiresAt?: number | null;
	} | null;
	/** Description of the LinkedIn group. */
	description?: string | null;
	/** Rules of the LinkedIn group. */
	rules?: string | null;
	/** Creation timestamp and date of the group. */
	createdAt?: {
		/** Creation date of the group in string format. */
		date?: string | null;
		/** Creation date of the group as a Unix timestamp. */
		timestamp?: number | null;
	} | null;
	/** Indicates if Group Plus status is active. */
	groupPlusStatusActive?: boolean | null;
	/** Indicates if post approval is enabled for the group. */
	postApprovalEnabled?: boolean | null;
	/** Level of invitation required for the group (e.g., 'Anyone', 'ByInvitation'). */
	invitationLevel?: string | null;
	/** Welcome note for new members. */
	welcomeNote?: string | null;
	/** Indicates if automated welcome note is enabled. */
	automatedWelcomeNoteEnabled?: boolean | null;
	/** Indicates if the group is publicly visible. */
	publicVisibility?: boolean | null;
	/** Information about the group administrators. */
	admins?: {
		/** Total count of administrators. */
		totalCount?: number | null;
		/** Text representation of administrators (e.g., "John Doe and 2 others"). */
		text?: string | null;
		/** List of admin profiles. */
		profiles?: Array<{
			/** Unique identifier for the admin profile. */
			id?: string | null;
			/** URL of the admin's LinkedIn profile. */
			linkedinUrl?: string | null;
			/** First name of the admin. */
			firstName?: string | null;
			/** Last name of the admin. */
			lastName?: string | null;
			/** Headline of the admin's LinkedIn profile. */
			headline?: string | null;
			/** URL of the admin's profile picture. */
			picture?: string | null;
		}> | null;
	} | null;
};

export type HarvestapiGroupShort = {
	/** Unique identifier for the LinkedIn group. */
	id?: string | null;
	/** URL of the LinkedIn group. */
	linkedinUrl?: string | null;
	/** Name of the LinkedIn group. */
	name?: string | null;
	/** Text representation of the member count (e.g., '10,000+ members'). */
	members?: string | null;
	/** Short summary or description of the group. */
	summary?: string | null;
	/** URL of the group's profile picture. */
	picture?: string | null;
	/** List of primary actions related to the group. */
	primaryActions?: Array<{
		/** Label for the action (e.g., 'Join', 'View'). */
		label?: string | null;
		/** Value associated with the action (e.g., a URL or action ID). */
		value?: string | null;
	}> | null;
};

export type HarvestapiHonorAward = {
	title?: string | null;
	issuedBy?: string | null;
	issuedAt?: string | null;
	description?: string | null;
	/** The media attached to the honor, as the profile shows them: a single attachment with its title and a link to LinkedIn's media viewer, several as thumbnails linking the attachments themselves (a link's page). Only the honors on the profile card (its first two or three) carry their media; null for… */
	media?: Array<{
		title?: string | null;
		description?: string | null;
		url?: string | null;
		/** The preview image. */
		thumbnail?: string | null;
	}> | null;
	associatedWith?: string | null;
	associatedWithLink?: string | null;
};

export type HarvestapiImageObject = {
	url?: string | null;
	sizes?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
	}> | null;
};

export type HarvestapiImageResource = {
	url?: string | null;
	width?: number | null;
	height?: number | null;
};

export type HarvestapiIndustry = {
	id?: string | null;
	name?: string | null;
	urn?: string | null;
	title?: string | null;
	hierarchy?: string | null;
};

export type HarvestapiInterestGroup = {
	interestName?: string | null;
	elements?: Array<{
		title?: string | null;
		subtitle?: string | null;
		link?: string | null;
		caption?: string | null;
		image?: {
			url?: string | null;
		} | null;
	}> | null;
};

export type HarvestapiJob = {
	id?: string | null;
	title?: string | null;
	linkedinUrl?: string | null;
	jobState?: string | null;
	postedDate?: string | null;
	descriptionText?: string | null;
	descriptionHtml?: string | null;
	location?: {
		linkedinText?: string | null;
		postalAddress?: string | null;
		parsed?: {
			text?: string | null;
			countryCode?: string | null;
			regionCode?: string | null;
			country?: string | null;
			countryFull?: string | null;
			state?: string | null;
			city?: string | null;
		} | null;
	} | null;
	employmentType?: string | null;
	workplaceType?: string | null;
	workRemoteAllowed?: boolean | null;
	easyApplyUrl?: string | null;
	applicants?: number | null;
	companyName?: string | null;
	companyLogo?: string | null;
	companyLink?: string | null;
	companyUniversalName?: string | null;
	salary?: {
		min?: string | null;
		max?: string | null;
		currency?: string | null;
		text?: string | null;
	} | null;
	views?: number | null;
	expireAt?: string | null;
	new?: boolean | null;
	jobApplicationLimitReached?: boolean | null;
	applicantTrackingSystem?: string | null;
};

export type HarvestapiJobShort = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	postedDate?: string | null;
	company?: {
		name?: string | null;
		universalName?: string | null;
		linkedinUrl?: string | null;
	} | null;
	location?: {
		linkedinText?: string | null;
	} | null;
	easyApply?: boolean | null;
};

export type HarvestapiJobShortV2 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	/** The company's name and logo. Its page is in the job's details (/linkedin/job) */
	company?: {
		name?: string | null;
		/** URL of the company logo */
		logo?: string | null;
	} | null;
	location?: {
		/** The location as LinkedIn shows it, e.g. 'Boston, MA (Remote)' */
		linkedinText?: string | null;
	} | null;
	/** From the label after the location; null without one */
	workplaceType?: string | null;
	/** When the job was posted, as LinkedIn shows it, e.g. '3 weeks ago'. The exact time is in the job's details (/linkedin/job) */
	postedAgo?: string | null;
	/** The pay range LinkedIn shows, e.g. '$125K/yr - $222K/yr' */
	salary?: string | null;
	/** The benefits LinkedIn shows, e.g. 'Medical, Vision, Dental, 401(k)' */
	benefits?: string | null;
	easyApply?: boolean | null;
	/** LinkedIn's 'Be an early applicant' */
	earlyApplicant?: boolean | null;
	/** LinkedIn marks the job as verified */
	verified?: boolean | null;
	/** LinkedIn's other notes on the job, e.g. 'Actively reviewing applicants' */
	insights?: Array<string> | null;
};

export type HarvestapiLeadSearchCapacity = {
	/** The current hour (UTC) */
	hour?: {
		/** Share of this hour's capacity already used, rounded down. 100 means nothing is left this hour */
		usedPercent?: number | null;
	} | null;
	/** The current day (UTC) */
	day?: {
		/** Share of today's capacity already used, rounded down. 100 means nothing is left today */
		usedPercent?: number | null;
	} | null;
};

export type HarvestapiLeadShort = {
	id?: string | null;
	linkedinUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	openProfile?: boolean | null;
	premium?: boolean | null;
	location?: {
		linkedinText?: string | null;
	} | null;
	pictureUrl?: string | null;
	currentPositions?: Array<{
		companyName?: string | null;
		title?: string | null;
		description?: string | null;
		startedOn?: {
			month?: string | null;
			year?: number | null;
		} | null;
		companyId?: string | null;
		companyLinkedinUrl?: string | null;
		tenureAtPosition?: {
			numYears?: string | null;
			numMonths?: string | null;
		} | null;
		tenureAtCompany?: {
			numYears?: string | null;
			numMonths?: string | null;
		} | null;
	}> | null;
};

export type HarvestapiLinkedInAd = {
	id?: string | null;
	variants?: Array<{
		advertiser?: {
			name?: string | null;
			linkedinUrl?: string | null;
			imageUrl?: string | null;
			headline?: string | null;
		} | null;
		content?: {
			description?: string | null;
			imageUrl?: string | null;
			videoThumbnailUrl?: string | null;
			videoSource?: HarvestapiJsonValue | null;
			targetUrl?: string | null;
			headline?: string | null;
			ctaLabel?: string | null;
			slides?: Array<{
				imageUrl?: string | null;
				targetUrl?: string | null;
				title?: string | null;
			}> | null;
		} | null;
		creativeType?: string | null;
	}> | null;
	about?: {
		format?: string | null;
		advertiserName?: string | null;
		advertiserUrl?: string | null;
		paidBy?: string | null;
		ranFrom?: string | null;
		ranTo?: string | null;
	} | null;
	impressions?: {
		total?: string | null;
		byCountry?: Array<{
			name?: string | null;
			percentage?: string | null;
		}> | null;
	} | null;
	targeting?: {
		segments?: Array<{
			name?: string | null;
			includes?: Array<string> | null;
			excludes?: Array<string> | null;
		}> | null;
		parameters?: Array<{
			name?: string | null;
			targeted?: boolean | null;
			excluded?: boolean | null;
		}> | null;
	} | null;
};

export type HarvestapiLinkedInAdShort = Record<string, HarvestapiJsonValue>;

export type HarvestapiLinkedProfile = {
	id?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	position?: string | null;
	publicIdentifier?: string | null;
	linkedinUrl?: string | null;
};

export type HarvestapiLocale = {
	country?: string | null;
	language?: string | null;
};

export type HarvestapiLocation = {
	linkedinText?: string | null;
	countryCode?: string | null;
	parsed?: {
		text?: string | null;
		countryCode?: string | null;
		regionCode?: string | null;
		country?: string | null;
		countryFull?: string | null;
		state?: string | null;
		city?: string | null;
	} | null;
};

export type HarvestapiOrganization = {
	name?: string | null;
	positionHeld?: string | null;
	description?: string | null;
	startDate?: HarvestapiDateObject | null;
	endDate?: HarvestapiDateObject | null;
	companyLinkedinUrl?: string | null;
	logo?: string | null;
};

export type HarvestapiPagination = {
	totalPages?: number | null;
	totalElements?: number | null;
	pageNumber?: number | null;
	previousElements?: number | null;
	pageSize?: number | null;
	paginationToken?: string | null;
};

export type HarvestapiParsedLocation = {
	text?: string | null;
	countryCode?: string | null;
	regionCode?: string | null;
	country?: string | null;
	countryFull?: string | null;
	state?: string | null;
	city?: string | null;
};

export type HarvestapiPatent = {
	title?: string | null;
	number?: string | null;
	issuedAt?: string | null;
	description?: string | null;
	url?: string | null;
};

export type HarvestapiPostCollaborator = {
	/** Profile ID (`ACoAA…`) of a person, numeric ID of a company or showcase page */
	id?: string | null;
	/** Numeric member ID of a person, numeric organization ID of a page */
	urn?: string | null;
	type?: string | null;
	name?: string | null;
	/** Public identifier of a person */
	publicIdentifier?: string | null;
	/** Universal name of a company or showcase page */
	universalName?: string | null;
	linkedinUrl?: string | null;
	/** Headline of a person, follower count of a page */
	info?: string | null;
	avatar?: {
		url?: string | null;
		width?: number | null;
		height?: number | null;
	} | null;
};

export type HarvestapiPostComment = {
	/** The unique identifier for the comment. */
	id?: string | null;
	/** The direct URL to the comment on LinkedIn. */
	linkedinUrl?: string | null;
	/** The text content of the comment. */
	commentary?: string | null;
	/** The ISO 8601 timestamp of when the comment was created. */
	createdAt?: string | null;
	/** The number of replies to this comment. */
	numComments?: number | null;
	/** The number of times this comment has been shared (often null for comments). */
	numShares?: number | null;
	/** The number of impressions for this comment (often null). */
	numImpressions?: number | null;
	/** A list of reaction types and their counts for this comment. */
	reactionTypeCounts?: Array<{
		/** The type of reaction. */
		type?: string | null;
		/** The number of this type of reaction. */
		count?: number | null;
	}> | null;
	/** The ID of the post to which this comment belongs. */
	postId?: string | null;
	actor?: {
		/** The unique identifier for the actor who made the comment. */
		id?: string | null;
		/** The name of the actor. */
		name?: string | null;
		/** The LinkedIn profile URL of the actor. */
		linkedinUrl?: string | null;
		/** The current position or headline of the actor. */
		position?: string | null;
		/** The URL of the actor's profile picture. */
		pictureUrl?: string | null;
		picture?: {
			/** The URL of the picture. */
			url?: string | null;
			/** The width of the picture in pixels. */
			width?: number | null;
			/** The height of the picture in pixels. */
			height?: number | null;
			/** The expiration timestamp of the picture URL in milliseconds since epoch. */
			expiresAt?: number | null;
		} | null;
		/** Indicates if the actor is the original author of the parent post. */
		author?: boolean | null;
	} | null;
	/** The timestamp of when the comment was created, in milliseconds since epoch. */
	createdAtTimestamp?: number | null;
	/** Indicates if the comment is pinned. */
	pinned?: boolean | null;
	/** Indicates if the actor is a contributor to the content (e.g., a group admin or page role). */
	contributed?: boolean | null;
	/** Indicates if the comment has been edited. */
	edited?: boolean | null;
};

export type HarvestapiPostDetail = HarvestapiPostShort & {
	/** Whether the post was published together with other profiles or pages (a collaborative post); `null` when it could not be determined */
	isCollaborative?: boolean | null;
	/** The profiles and pages the post was published with, the author not included; empty for a post that is not collaborative, `null` when they could not be determined */
	collaborators?: Array<HarvestapiPostCollaborator> | null;
	postVideo?: {
		thumbnailUrl?: string | null;
		/** The video as an MP4 file; the HLS playlist when no MP4 could be found */
		videoUrl?: string | null;
		/** The HLS playlist of the same video, for streaming; `null` when LinkedIn gave none */
		hlsUrl?: string | null;
	} | null;
};

export type HarvestapiPostReaction = {
	/** The unique identifier for the reaction. */
	id?: string | null;
	/** The type of reaction. */
	reactionType?: string | null;
	/** The ID of the post that was reacted to. */
	postId?: string | null;
	actor?: {
		/** The unique identifier for the actor. */
		id?: string | null;
		/** The name of the actor. */
		name?: string | null;
		/** The LinkedIn profile URL of the actor. */
		linkedinUrl?: string | null;
		/** The current position of the actor. */
		position?: string | null;
		/** The URL of the actor's profile picture. */
		pictureUrl?: string | null;
		picture?: {
			/** The URL of the picture. */
			url?: string | null;
			/** The width of the picture in pixels. */
			width?: number | null;
			/** The height of the picture in pixels. */
			height?: number | null;
			/** The expiration timestamp of the picture URL in milliseconds since epoch. */
			expiresAt?: number | null;
		} | null;
	} | null;
};

export type HarvestapiPostShort = {
	id?: string | null;
	content?: string | null;
	linkedinUrl?: string | null;
	author?: {
		id?: string | null;
		urn?: string | null;
		publicIdentifier?: string | null;
		universalName?: string | null;
		name?: string | null;
		linkedinUrl?: string | null;
		type?: boolean | null;
		info?: boolean | null;
		website?: boolean | null;
		websiteLabel?: boolean | null;
		avatar?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
			expiresAt?: number | null;
		} | null;
	} | null;
	postedAt?: {
		timestamp?: number | null;
		date?: string | null;
		postedAgoShort?: string | null;
		postedAgoText?: string | null;
	} | null;
	postImages?: Array<{
		url?: string | null;
		width?: number | null;
		height?: number | null;
		expiresAt?: number | null;
	}> | null;
	postVideo?: {
		thumbnailUrl?: string | null;
		videoUrl?: string | null;
	} | null;
	article?: {
		title?: string | null;
		subtitle?: string | null;
		link?: string | null;
		linkLabel?: string | null;
		description?: string | null;
		image?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
			expiresAt?: number | null;
		} | null;
	} | null;
	repostId?: string | null;
	repost?: Record<string, HarvestapiJsonValue> | null;
	repostedBy?: {
		publicIdentifier?: string | null;
		name?: string | null;
		linkedinUrl?: string | null;
	} | null;
	newsletterUrl?: string | null;
	newsletterTitle?: string | null;
	socialContent?: {
		hideCommentsCount?: boolean | null;
		hideReactionsCount?: boolean | null;
		hideSocialActivityCounts?: boolean | null;
		hideShareAction?: boolean | null;
		hideSendAction?: boolean | null;
		hideRepostsCount?: boolean | null;
		hideViewsCount?: boolean | null;
		hideReactAction?: boolean | null;
		hideCommentAction?: boolean | null;
		shareUrl?: string | null;
		showContributionExperience?: boolean | null;
		showSocialDetail?: boolean | null;
	} | null;
	engagement?: {
		likes?: number | null;
		comments?: number | null;
		shares?: number | null;
		reactions?: Array<{
			type?: string | null;
			count?: number | null;
		}> | null;
	} | null;
};

export type HarvestapiProfile = {
	id?: string | null;
	publicIdentifier?: string | null;
	linkedinUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	/** The member's pronouns as shown on the profile, e.g. "he/him"; null when not set. */
	pronoun?: string | null;
	emails?: Array<HarvestapiEmailDetail> | null;
	websites?: Array<string> | null;
	companyWebsites?: Array<HarvestapiCompanyWebsite> | null;
	headline?: string | null;
	openToWork?: boolean | null;
	/** The profile's "Open to work" card, when it shows one to everyone. Its job titles, other locations and start date are only on LinkedIn's details page and are not returned. */
	openToWorkCard?: {
		visibility?: string | null;
		/** The locations the card names (the first preferred one). */
		locations?: Array<string> | null;
		/** How many more preferred locations there are ("+2 more"). */
		moreLocations?: number | null;
		workplaceTypes?: Array<string> | null;
		detailsUrl?: string | null;
		/** The card's text as shown. */
		description?: string | null;
	} | null;
	hiring?: boolean | null;
	/** The profile's "Hiring" card: the role the member hires for. */
	hiringCard?: {
		jobTitle?: string | null;
		companyName?: string | null;
		location?: string | null;
		workplaceType?: string | null;
		/** How long ago the job was posted, as the card says it. */
		postedAgo?: string | null;
		jobUrl?: string | null;
		jobId?: string | null;
		/** The card's text as shown. */
		description?: string | null;
	} | null;
	/** Every "Open to" card the profile shows, as shown: open to work, hiring, providing services and the other kinds LinkedIn has (`openToWorkCard` and `hiringCard` break the first two down). Empty when the profile shows none; null when they could not be read. */
	openToCards?: Array<{
		/** LinkedIn's type of the card: `CAREER_INTEREST` (open to work), `HIRING_MANAGER` (hiring), `SERVICE_PROVIDER` (providing services), `VOLUNTEERING`, … */
		type?: string | null;
		title?: string | null;
		description?: string | null;
		/** The page the card opens: its details, or the job. */
		url?: string | null;
	}> | null;
	premium?: boolean | null;
	influencer?: boolean | null;
	memorialized?: boolean | null;
	creator?: boolean | null;
	location?: HarvestapiLocation | null;
	objectUrn?: string | null;
	registeredAt?: string | null;
	topSkills?: Array<string> | null;
	connectionsCount?: number | null;
	followerCount?: number | null;
	verified?: boolean | null;
	about?: string | null;
	currentPosition?: Array<HarvestapiExperience> | null;
	profileTopEducation?: Array<HarvestapiEducation> | null;
	profileActions?: Array<HarvestapiAction> | null;
	profilePicture?: HarvestapiImageObject | null;
	coverPicture?: HarvestapiImageObject | null;
	photo?: string | null;
	profileLocales?: Array<HarvestapiLocale> | null;
	primaryLocale?: HarvestapiLocale | null;
	multiLocaleHeadline?: Array<{
		headline?: string | null;
		locale?: string | null;
	}> | null;
	/** The About text in the profile's primary language and in English, when the member wrote both and they differ; `about` is the English one. Other language versions of the About section are not returned. */
	multiLocaleAbout?: Array<{
		about?: string | null;
		locale?: string | null;
	}> | null;
	services?: HarvestapiServices | null;
	featured?: HarvestapiFeatured | null;
	experience?: Array<HarvestapiExperience> | null;
	education?: Array<HarvestapiEducation> | null;
	certifications?: Array<HarvestapiCertification> | null;
	/** Apps the member connected to the profile (Duolingo, LinkedIn Recruiter, …), which LinkedIn shows with the licenses & certifications; they are not part of `certifications`. */
	connectedApps?: Array<{
		name?: string | null;
		sourcedFrom?: string | null;
		/** The month shown next to the source. */
		sourcedAt?: string | null;
		companyLinkedinUrl?: string | null;
		companyLogo?: HarvestapiImageObject | null;
	}> | null;
	projects?: Array<HarvestapiProject> | null;
	volunteering?: Array<HarvestapiVolunteerExperience> | null;
	receivedRecommendations?: Array<Record<string, HarvestapiJsonValue>> | null;
	/** Recommendations the member wrote for others: the first entries the profile shows, up to the first 20 when the profile has many received recommendations. `sectionTotals.givenRecommendations` holds their total. */
	givenRecommendations?: Array<{
		givenTo?: string | null;
		givenToLink?: string | null;
		givenToHeadline?: string | null;
		givenToPicture?: HarvestapiImageObject | null;
		givenAt?: string | null;
		description?: string | null;
	}> | null;
	skills?: Array<HarvestapiSkill> | null;
	publications?: Array<HarvestapiPublication> | null;
	courses?: Array<HarvestapiCourse> | null;
	patents?: Array<HarvestapiPatent> | null;
	honorsAndAwards?: Array<HarvestapiHonorAward> | null;
	languages?: Array<{
		name?: string | null;
		proficiency?: string | null;
	}> | null;
	organizations?: Array<HarvestapiOrganization> | null;
	causes?: Array<string> | null;
	composeOptionType?: string | null;
	moreProfiles?: Array<HarvestapiLinkedProfile> | null;
	interests?: Array<HarvestapiInterestGroup> | null;
};

export type HarvestapiProfileShort = {
	id?: string | null;
	publicIdentifier?: string | null;
	name?: string | null;
	position?: string | null;
	location?: {
		linkedinText?: string | null;
	} | null;
	linkedinUrl?: string | null;
	photo?: string | null;
	hidden?: boolean | null;
};

export type HarvestapiProject = {
	title?: string | null;
	duration?: string | null;
	startDate?: HarvestapiDateObject | null;
	endDate?: HarvestapiDateObject | null;
	associatedWith?: string | null;
	associatedWithLink?: string | null;
	description?: string | null;
	contributors?: Array<{
		linkedinUrl?: string | null;
	}> | null;
};

export type HarvestapiPublication = {
	title?: string | null;
	publishedAt?: string | null;
	description?: string | null;
	link?: string | null;
};

export type HarvestapiServices = {
	description?: string | null;
	media?: Array<{
		title?: string | null;
		subtitle?: string | null;
		url?: string | null;
		image?: HarvestapiImageObject | null;
	}> | null;
	servicesList?: Array<string> | null;
	rating?: string | null;
	requestUrl?: string | null;
};

export type HarvestapiSimilarOrganization = {
	id?: string | null;
	universalName?: string | null;
	linkedinUrl?: string | null;
	name?: string | null;
	logo?: string | null;
	employeeCountRange?: HarvestapiEmployeeCountRange | null;
	followerCount?: number | null;
	description?: string | null;
	industries?: Array<HarvestapiIndustry> | null;
	backgroundCover?: string | null;
};

export type HarvestapiSkill = {
	name?: string | null;
	positions?: Array<string> | null;
	endorsements?: string | null;
};

/** A suggestion of LinkedIn's search bar: an entity (a company, school or member) or a suggested search */
export type HarvestapiTypeaheadSuggestion = {
	/** `query` for a suggested search; for an entity `company`, `school` or `profile` */
	type?: string | null;
	/** The suggested search, or the entity's name: in lower case among the search bar's own suggestions, as written with `type` */
	title?: string | null;
	/** What LinkedIn shows under the title: `Company • IT Services and IT Consulting`, `School • US`, a member's headline, `in Jobs` for a suggested job search */
	subtitle?: string | null;
	/** The entity's ID: the company ID of a company or school, the profile ID of a member. [Get company](/linkedin-api-reference/company/get) accepts a company's as `query`, [Get profile](/linkedin-api-reference/profile/get) a member's */
	id?: string | null;
	/** The entity's URN: `urn:li:company:…` for a company, `urn:li:organization:…` for a school, `urn:li:member:…` for a member */
	urn?: string | null;
	/** URL of the company or school page, or of the member's profile: by profile ID when LinkedIn gives no public identifier, as always with `type` */
	linkedinUrl?: string | null;
	/** URL of the entity's logo or photo */
	image?: string | null;
};

export type HarvestapiVolunteerExperience = {
	role?: string | null;
	organizationName?: string | null;
	duration?: string | null;
	startDate?: HarvestapiDateObject | null;
	endDate?: HarvestapiDateObject | null;
};

export type HarvestapiOperationInputs = {
	'accounts.getCurrentUser': Record<string, never>;
	'accounts.getInsights': {
		/** URL or universal name or company ID of the LinkedIn company. A company ID skips the company lookup and answers faster */
		query: string;
	};
	'accounts.getSearchCapacity': Record<string, never>;
	'accounts.listPrivatePools': Record<string, never>;
	'accounts.search': {
		/** Search query. Fuzzy search, supports LinkedIn's search operators */
		search?: string;
		/** Filter by headquarters location text. Comma-separated (max 70) */
		headquarterLocations?: string;
		/** Filter by headquarters LinkedIn Geo ID. Comma-separated (max 70). Use /linkedin/geo-id-search to find IDs */
		headquarterGeoIds?: string;
		/** Filter by industry IDs. Comma-separated (max 70). Full list: https://github.com/HarvestAPI/linkedin-industry-codes-v2/blob/main/linkedin_industry_code_v2_all_eng_with_header.csv */
		industryIds?: string;
		/** Filter by company headcount. Comma-separated. Available values: 1-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10000, 10001+ */
		companyHeadcount?: string;
		/** Filter by company headcount growth in percent, as `min-max`. Example: `1-100` */
		companyHeadcountGrowth?: string;
		/** Filter by annual revenue in millions, as `min-max;currency` (USD by default). Examples: `1-10;USD`, `0.5-1000` */
		annualRevenue?: string;
		/** Filter by number of followers. Comma-separated. Available values: 1-50, 51-100, 101-1000, 1001-5000, 5001+ */
		numOfFollowers?: string;
		/** Filter by the headcount of a department, as `min-max;department`. Example: `10-100;Engineering`. Departments: Accounting, Administrative, Arts and Design, Business Development, Community and Social Services, Consulting, Education, Engineering, Entrepreneurship, Finance, Healthcare Services,… */
		departmentHeadcount?: string;
		/** Filter by the headcount growth of a department in percent, as `min-max;department`. Example: `5-50;Sales`. Same departments as `departmentHeadcount` */
		departmentHeadcountGrowth?: string;
		/** Set to `HIRING_ON_LINKEDIN` to find companies that are hiring on LinkedIn */
		jobOpportunities?: string;
		/** Filter by recent company activities. Comma-separated. Available values: SENIOR_LEADERSHIP_CHANGES_LAST_3_MONTHS, FUNDING_EVENTS_PAST_12_MONTHS */
		accountActivities?: string;
		/** Filter by Fortune 500 rank. Comma-separated. Available values: 50 (Fortune 50), 51_100, 101_250, 251_500 */
		fortune?: string;
		/** Headquarters locations to exclude. Comma-separated (max 70) */
		excludeHeadquarterLocations?: string;
		/** Headquarters Geo IDs to exclude. Comma-separated (max 70) */
		excludeHeadquarterGeoIds?: string;
		/** Industry IDs to exclude. Comma-separated (max 70) */
		excludeIndustryIds?: string;
		/** Company headcounts to exclude. Comma-separated. Same values as `companyHeadcount` */
		excludeCompanyHeadcount?: string;
		/** Page number for pagination (clamped at 100). 25 results per page */
		page?: number;
		/** Session ID to use for the search. See https://docs.harvestapi.io/linkedin-api-reference/leads/search-leads#session-id for details. */
		sessionId?: string;
	};
	'ads.get': {
		/** The unique identifier of the LinkedIn Ad. */
		adId?: string;
		/** The URL of the LinkedIn Ad. */
		url?: string;
	};
	'ads.search': {
		/** Scrape Ad Library search URL, for example: https://www.linkedin.com/ad-library/search?accountOwner=test&keyword=test&dateOption=custom-date-range&startdate=2025-07-07&enddate=2025-08-21 */
		searchUrl?: string;
		/** Search by keyword */
		keyword?: string;
		/** Search by company or advertiser name */
		accountOwner?: string;
		/** One or comma separated list of country codes to filter ads by country. Eg. 'US,GB,FR'. Supports "ALL" value to search in all countries. */
		countries?: string;
		/** One of the following options to filter ads by date: 'last-30-days', 'current-month', 'current-year', 'last-year', 'custom-date-range' */
		dateOption?:
			| 'last-30-days'
			| 'current-month'
			| 'current-year'
			| 'last-year'
			| 'custom-date-range';
		/** Start date for 'custom-date-range' filter in 'YYYY-MM-DD' format */
		startdate?: string;
		/** End date for 'custom-date-range' filter in 'YYYY-MM-DD' format */
		enddate?: string;
		/** Pagination token from the previous response for fetching the next page */
		paginationToken?: string;
	};
	'comments.listReactions': {
		/** URL of the LinkedIn comment (required) */
		url: string;
		/** Page number for pagination. Default is 1 */
		page?: number;
	};
	'comments.listReplies': {
		/** URL of the LinkedIn comment (required) */
		url: string;
		/** Use this token from the previous page response. */
		paginationToken?: string;
	};
	'companies.get': {
		/** URL or universal name or company ID of the LinkedIn company */
		query: string;
	};
	'companies.getPeopleStats': {
		/** URL or universal name or company ID of the LinkedIn company. A company ID skips the company lookup and answers faster */
		query: string;
	};
	'companies.listPosts': {
		/** Filter posts by this company URL or universal name or company ID */
		company: string;
		/** Post-Filter posts by maximum posted date. Supported values: '1h', '24h', 'week','month', '3months', '6months', 'year'. This parameter will be applied after receiving results from LinkedIn, the filtering will be done on our side */
		scrapePostedLimit?:
			| '1h'
			| '24h'
			| 'week'
			| 'month'
			| '3months'
			| '6months'
			| 'year';
		/** Page number for pagination */
		page?: number;
		/** Required if it was returned by the previous page. Otherwise the page will always be 1 (on LinkedIn side). Doesn't apply for all queries, usually profile posts return this token */
		paginationToken?: string;
	};
	'companies.search': {
		/** Keywords to search for in company names. */
		search?: string;
		/** Filter companies by location. */
		location?: string;
		/** Filter by location as LinkedIn Geo ID. Overrides the location query param. Use the /linkedin/geo-id-search endpoint to find the Geo ID */
		geoId?: string;
		/** Filter by company size. One value or multiple comma-separated. Supported values: '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+' */
		companySize?: Array<
			| '1-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
		>;
		/** Filter by industry ID. One value or multiple comma-separated industry IDs. Full list of IDs: https://github.com/HarvestAPI/linkedin-industry-codes-v2/blob/main/linkedin_industry_code_v2_all_eng.csv */
		industryId?: string;
		/** Page number for pagination. */
		page?: number;
	};
	'events.get': {
		/** URL of the event, with its ID or its vanity name, e.g. `https://www.linkedin.com/events/7523060148135907328/` */
		url?: string;
		/** ID of the event, e.g. `7523060148135907328` */
		eventId?: string;
	};
	'events.search': {
		/** Keywords to search events for */
		search: string;
		/** Page number for pagination, 50 events a page */
		page?: number;
	};
	'groups.get': {
		/** URL of the LinkedIn group (optional) */
		url?: string;
		/** ID of the LinkedIn group (optional) */
		groupId?: string;
	};
	'groups.search': {
		/** Keywords to search for. */
		search: string;
		/** Page number for pagination. */
		page?: number;
	};
	'jobs.get': {
		/** ID of the LinkedIn job (optional) */
		jobId?: string;
		/** URL of the LinkedIn job (optional) */
		url?: string;
	};
	'jobs.search': {
		/** Search jobs by title */
		search?: string;
		/** Filter by company ID. One value or multiple comma-separated. */
		companyId?: string;
		/** Filter by location text */
		location?: string;
		/** Filter by location as LinkedIn Geo ID. Overrides the location query param. Use the /linkedin/geo-id-search endpoint to find the Geo ID */
		geoId?: string;
		/** Sort by field. Supported values: 'relevance', 'date' */
		sortBy?: 'relevance' | 'date';
		/** Filter by workplace type. One or multiple values comma-separated. Supported values: 'office', 'hybrid', 'remote' */
		workplaceType?: Array<'office' | 'hybrid' | 'remote'>;
		/** Filter by employment type. One or multiple values comma-separated. Supported values: 'full-time', 'part-time', 'contract', 'temporary', 'internship' */
		employmentType?: Array<
			'full-time' | 'part-time' | 'contract' | 'temporary' | 'internship'
		>;
		/** Filter by salary range. Supported values: '40k+', '60k+', '80k+', '100k+', '120k+', '140k+', '160k+', '180k+', '200k+' */
		salary?:
			| '40k+'
			| '60k+'
			| '80k+'
			| '100k+'
			| '120k+'
			| '140k+'
			| '160k+'
			| '180k+'
			| '200k+';
		/** Filter posts by maximum posted date. Supported values: '24h', 'week', 'month' */
		postedLimit?: '24h' | 'week' | 'month';
		/** Filter by experience level. One or multiple values comma-separated. Supported values: 'internship', 'entry', 'associate', 'mid-senior', 'director', 'executive' */
		experienceLevel?: Array<
			| 'internship'
			| 'entry'
			| 'associate'
			| 'mid-senior'
			| 'director'
			| 'executive'
		>;
		/** Filter by industry ID. One value or multiple comma-separated industry IDs. Full list of IDs: https://github.com/HarvestAPI/linkedin-industry-codes-v2/blob/main/linkedin_industry_code_v2_all_eng.csv */
		industryId?: string;
		/** Filter by job function. One or multiple values comma-separated. Supported values: 'acct' (Accounting / Auditing), 'adm' (Administrative), 'advr' (Advertising), 'anls' (Analyst), 'art' (Art / Creative), 'bd' (Business Development), 'cnsl' (Consulting), 'cust' (Customer Service), 'dist'… */
		functionId?: Array<
			| 'acct'
			| 'adm'
			| 'advr'
			| 'anls'
			| 'art'
			| 'bd'
			| 'cnsl'
			| 'cust'
			| 'dist'
			| 'dsgn'
			| 'edu'
			| 'eng'
			| 'fin'
			| 'genb'
			| 'hcpr'
			| 'hr'
			| 'it'
			| 'lgl'
			| 'mgmt'
			| 'mnfc'
			| 'mrkt'
			| 'othr'
			| 'pr'
			| 'prch'
			| 'prdm'
			| 'prjm'
			| 'prod'
			| 'qa'
			| 'rsch'
			| 'sale'
			| 'sci'
			| 'stra'
			| 'supl'
			| 'trng'
			| 'wrt'
		>;
		/** Include this parameter to filter jobs with under 10 applicants */
		under10Applicants?: boolean;
		/** Set this parameter to 'true' filter jobs with Easy Apply option or 'false' to exclude. Values can be 'true' or 'false' */
		easyApply?: boolean;
		/** Page number for pagination, from 1 to 40, 25 jobs a page. LinkedIn now returns at most about 250 jobs per search, so `pagination.totalPages` is about 10. */
		page?: number;
	};
	'jobs.searchSemantic': {
		/** Keywords, up to 500 characters. LinkedIn matches them by meaning: results include related job titles, and quoted phrases are not matched exactly */
		search: string;
		/** Location as text, e.g. 'United States' or 'Berlin'. A location (this or `geoId`) is required: the search does not search worldwide */
		location?: string;
		/** Location as LinkedIn Geo ID. Overrides the location query param. Use the /linkedin/geo-id-search endpoint to find the Geo ID. Worldwide (92000000) is not supported */
		geoId?: string;
		/** Filter by company ID. One value or multiple comma-separated */
		companyId?: string;
		/** Filter by company page URL, company ID or company name (a name is matched to a company). One value or multiple comma-separated */
		company?: string;
		/** Filter by workplace type. One or multiple values comma-separated. Supported values: 'office', 'hybrid', 'remote' */
		workplaceType?: Array<'office' | 'hybrid' | 'remote'>;
		/** Filter by employment type. One or multiple values comma-separated. Supported values: 'full-time', 'part-time', 'contract', 'internship', 'volunteer' */
		employmentType?: Array<
			'full-time' | 'part-time' | 'contract' | 'internship' | 'volunteer'
		>;
		/** Filter by experience level. One or multiple values comma-separated. Supported values: 'entry', 'senior', 'manager', 'director', 'executive' */
		experienceLevel?: Array<
			'entry' | 'senior' | 'manager' | 'director' | 'executive'
		>;
		/** Filter jobs by maximum posted date. Supported values: '24h', 'week', 'month' */
		postedLimit?: '24h' | 'week' | 'month';
		/** Set to 'true' to get jobs with under 10 applicants only */
		under10Applicants?: boolean;
		/** Set to 'true' to get Easy Apply jobs only. There is no filter for jobs without Easy Apply: 'false' is answered with status 400 */
		easyApply?: true;
		/** Page number from 1 to 40, 25 jobs a page. A page with fewer than 25 jobs is the last; `pagination.hasNextPage` says whether there are more */
		page?: number;
		/** A string of your choice (e.g. a UUID), the same for every page of one search: its pages then continue one LinkedIn results list and neither repeat nor skip jobs. Without it each page is searched anew, and later pages can repeat jobs of earlier ones. See… */
		sessionId?: string;
	};
	'leads.search': {
		/** Search query. Fuzzy search, supports LinkedIn's search operators */
		search?: string;
		/** Filter by current company IDs or URLs. Comma-separated (max 50) */
		currentCompanies?: string;
		/** Filter by past company IDs or URLs. Comma-separated (max 50) */
		pastCompanies?: string;
		/** Filter by location text. Comma-separated (max 70) */
		locations?: string;
		/** Filter by LinkedIn Geo ID. Comma-separated. Overrides location param. Use /linkedin/geo-id-search to find IDs */
		geoIds?: string;
		/** Filter by school IDs or URLs. Comma-separated (max 50) */
		schools?: string;
		/** Filter by current job titles. Comma-separated (max 70) */
		currentJobTitles?: string;
		/** Filter by past job titles. Comma-separated (max 70) */
		pastJobTitles?: string;
		/** Filter by first names. Comma-separated (max 70) */
		firstNames?: string;
		/** Filter by last names. Comma-separated (max 70) */
		lastNames?: string;
		/** Filter by industry IDs. Comma-separated (max 70). Full list: https://github.com/HarvestAPI/linkedin-industry-codes-v2/blob/main/linkedin_industry_code_v2_all_eng_with_header.csv */
		industryIds?: string;
		/** Filter by years at current company IDs. Comma-separated. https://github.com/HarvestAPI/harvestapi-sdk/blob/main/packages/scraper/README.md#yearsatcurrentcompanyids */
		yearsAtCurrentCompanyIds?: string;
		/** Filter by years of experience IDs. Comma-separated. https://github.com/HarvestAPI/harvestapi-sdk/blob/main/packages/scraper/README.md#yearsofexperienceids */
		yearsOfExperienceIds?: string;
		/** Filter by seniority level IDs. Comma-separated. https://github.com/HarvestAPI/harvestapi-sdk/blob/main/packages/scraper/README.md#senioritylevelids */
		seniorityLevelIds?: string;
		/** Filter by job function IDs. Comma-separated. https://github.com/HarvestAPI/harvestapi-sdk/blob/main/packages/scraper/README.md#functionids */
		functionIds?: string;
		/** Filter leads who recently changed jobs in the last 90 days. */
		recentlyChangedJobs?: boolean;
		/** Filter leads who posted on LinkedIn in the last 30 days */
		postedOnLinkedin?: boolean;
		/** Filter by profile languages. Comma-separated. https://github.com/HarvestAPI/harvestapi-sdk/blob/main/packages/scraper/README.md#profilelanguages */
		profileLanguages?: string;
		/** Filter by company headcount. Comma-separated. https://github.com/HarvestAPI/harvestapi-sdk/blob/main/packages/scraper/README.md#companyheadcount */
		companyHeadcount?: string;
		/** Filter by company headquarter location text. Comma-separated (max 70) */
		companyHeadquarterLocations?: string;
		/** Locations to exclude from search. Comma-separated (max 70) */
		excludeLocations?: string;
		/** Geo IDs to exclude from search. Comma-separated (max 70) */
		excludeGeoIds?: string;
		/** Current companies to exclude. Comma-separated (max 50) */
		excludeCurrentCompanies?: string;
		/** Past companies to exclude. Comma-separated (max 50) */
		excludePastCompanies?: string;
		/** Schools to exclude. Comma-separated (max 50) */
		excludeSchools?: string;
		/** Current job titles to exclude. Comma-separated (max 70) */
		excludeCurrentJobTitles?: string;
		/** Past job titles to exclude. Comma-separated (max 70) */
		excludePastJobTitles?: string;
		/** Industry IDs to exclude. Comma-separated (max 70) */
		excludeIndustryIds?: string;
		/** Seniority level IDs to exclude. Comma-separated (max 20) */
		excludeSeniorityLevelIds?: string;
		/** Function IDs to exclude. Comma-separated (max 30) */
		excludeFunctionIds?: string;
		/** Company headquarter locations to exclude from search. Comma-separated (max 70) */
		excludeCompanyHeadquarterLocations?: string;
		/** LinkedIn Sales Navigator search URL to use for the search. This will override all other search parameters, except the `page` parameter. For pagination, please pass the `page` query parameter separately. Note: the scraper doesn't scrape the URL directly, it will parse the URL, sanitize and… */
		salesNavUrl?: string;
		/** Page number for pagination (clamped at 100) */
		page?: number;
		/** Session ID to use for the search. See https://docs.harvestapi.io/linkedin-api-reference/leads/search-leads#session-id for details. */
		sessionId?: string;
		/** Set to true to use your private pool of resources (if available) */
		usePrivatePool?: boolean;
		/** If we provide you a private pool of accounts, you can use this parameter to specify which account should be used for this request. */
		requiredAccountId?: string;
	};
	'locations.search': {
		/** Location text to search for Geo ID (required) */
		search: string;
	};
	'posts.get': {
		/** URL of the LinkedIn post (required) */
		url: string;
	};
	'posts.listComments': {
		/** URL of the LinkedIn post (required) */
		post: string;
		/** Sort comments by field. Supported values: 'relevance', 'date' */
		sortBy?: 'relevance' | 'date';
		/** Page number for pagination. Default is 1 */
		page?: number;
		/** Required only if sortBy is 'relevance' and page > 1. Use this token from the previous page response. */
		paginationToken?: string;
	};
	'posts.listReactions': {
		/** URL of the LinkedIn post (required) */
		post: string;
		/** Sort comments by field. Supported values: 'relevance', 'date' */
		sortBy?: 'relevance' | 'date';
		/** Page number for pagination. Default is 1 */
		page?: number;
	};
	'posts.search': {
		/** Keywords to search for in posts */
		search?: string;
		/** Filter posts by author's profile URL(s) or public identifier(s) or profile ID(s) (comma-separated). Note: LinkedIn returns fewer results per profile when using post search. To extract all posts by a profile, use the /linkedin/profile-posts endpoint */
		profile?: string;
		/** Filter posts by this company URL(s) or company ID(s) (comma-separated). Note: LinkedIn returns fewer results per company when using post search. To extract all posts by a company, use the /linkedin/company-posts endpoint */
		company?: string;
		/** List of LinkedIn companies where authors of posts work (comma-separated). It supports company URLs and IDs. */
		authorsCompany?: string;
		/** List of LinkedIn industry IDs of authors' companies (comma-separated). It supports industry IDs. Full list of industry IDs: https://github.com/HarvestAPI/linkedin-industry-codes-v2/blob/main/linkedin_industry_code_v2_all_eng.csv */
		authorsIndustryId?: string;
		/** Filter posts mentioning this LinkedIn profile URL or ID (comma-separated). It supports profile URLs and IDs. */
		mentioningMember?: string;
		/** Filter posts mentioning this LinkedIn company URL or ID (comma-separated). It supports company URLs and IDs. */
		mentioningCompany?: string;
		/** Filter by content type. Supported values: 'videos', 'images', 'live_videos', 'documents', 'collaborative_articles', 'jobs' */
		contentType?:
			| 'videos'
			| 'images'
			| 'live_videos'
			| 'documents'
			| 'collaborative_articles'
			| 'jobs';
		/** Filter by keywords in authors' profiles */
		authorKeywords?: string;
		/** Group LinkedIn URL or Group ID */
		group?: string;
		/** Filter posts by maximum posted date. Supported values: '24h', 'week', 'month'. This parameter will be sent to LinkedIn, the filtering will be done on their side */
		postedLimit?: '24h' | 'week' | 'month';
		/** Post-Filter posts by maximum posted date. Supported values: '1h', '24h', 'week','month', '3months', '6months', 'year'. This parameter will be applied after receiving results from LinkedIn, the filtering will be done on our side */
		scrapePostedLimit?:
			| '1h'
			| '24h'
			| 'week'
			| 'month'
			| '3months'
			| '6months'
			| 'year';
		/** Sort by field. Supported values: 'relevance', 'date' */
		sortBy?: 'relevance' | 'date';
		/** Page number for pagination */
		page?: number;
		/** Required if it was returned by the previous page. Otherwise the page will always be 1 (on LinkedIn side). Doesn't apply for all queries, usually profile posts return this token */
		paginationToken?: string;
	};
	'profiles.get': {
		/** URL or public identifier or profile ID of the LinkedIn profile */
		query: string;
		/** Set this parameter to 'true' to return only main version of the profile that you can see on LinkedIn without expanding profile sections - up to 5 experiences, 2 educations, 2 skills, etc. This version charges fewer credits */
		main?: boolean;
		/** Include this parameter to find the email of the profile. It will perform SMTP verifications to ensure deliverability. It will also output emails for catch-all domains and mark them as `risky` (deliverability is unknown). This version charges more credits. */
		findEmail?: boolean;
	};
	'profiles.getByEmail': {
		/** The work email address to look up, e.g. `john.smith@acme.com` */
		email: string;
		/** The person's first name, if you know it. Replaces the first name read from the email address */
		firstName?: string;
		/** The person's last name, if you know it. Replaces the last name read from the email address */
		lastName?: string;
	};
	'profiles.listComments': {
		/** URL of the LinkedIn profile or public identifier or profile ID */
		profile: string;
		/** Filter posts by maximum posted date. Supported values: '24h', 'week', 'month' */
		postedLimit?: '24h' | 'week' | 'month';
		/** Page number for pagination. Default is 1 */
		page?: number;
		/** Required for pages > 1. Use this token from the previous page response. */
		paginationToken?: string;
	};
	'profiles.listPosts': {
		/** Filter posts by author's profile URL or public identifier or profile ID. */
		profile: string;
		/** Post-Filter posts by maximum posted date. Supported values: '1h', '24h', 'week','month', '3months', '6months', 'year'. This parameter will be applied after receiving results from LinkedIn, the filtering will be done on our side */
		scrapePostedLimit?:
			| '1h'
			| '24h'
			| 'week'
			| 'month'
			| '3months'
			| '6months'
			| 'year';
		/** Page number for pagination */
		page?: number;
		/** Required if it was returned by the previous page. Otherwise the page will always be 1 (on LinkedIn side). Doesn't apply for all queries, usually profile posts return this token */
		paginationToken?: string;
	};
	'profiles.listReactions': {
		/** URL of the LinkedIn profile or public identifier or profile ID. */
		profile: string;
		/** Page number for pagination. Default is 1 */
		page?: number;
		/** Required for pages > 1. Use this token from the previous page response. */
		paginationToken?: string;
	};
	'profiles.search': {
		/** Search profiles by name */
		search?: string;
		/** Filter by company ID or Company URL. One value or multiple comma-separated */
		currentCompany?: string;
		/** Filter by past company ID or Company URL. One value or multiple comma-separated */
		pastCompany?: string;
		/** Filter by school ID or School URL. One value or multiple comma-separated */
		school?: string;
		/** Filter by first name */
		firstName?: string;
		/** Filter by last name */
		lastName?: string;
		/** Filter by title */
		title?: string;
		/** Filter by location text */
		location?: string;
		/** Filter by location as LinkedIn Geo ID. Overrides the location query param. Use the /linkedin/geo-id-search endpoint to find the Geo ID */
		geoId?: string;
		/** Filter by industry ID. One value or multiple comma-separated */
		industryId?: string;
		/** Filter by keywords in company name */
		keywordsCompany?: string;
		/** Filter by keywords in school name */
		keywordsSchool?: string;
		/** Filter profiles that are followers of a LinkedIn profile. Provide the profile URL or ID. One value or multiple comma-separated */
		followerOf?: string;
		/** Page number, use for pagination */
		page?: number;
	};
	'services.search': {
		/** Search profiles by name */
		search: string;
		/** Filter by location text */
		location?: string;
		/** Filter by location as LinkedIn Geo ID. Overrides the location query param. Use the /linkedin/geo-id-search endpoint to find the Geo ID */
		geoId?: string;
		/** Page number, use for pagination */
		page?: number;
	};
	'suggestions.search': {
		/** The text typed into the search bar, up to 100 characters */
		search: string;
		/** Suggestions of one type only, 100 a page. Without it, the search bar's own suggestions: up to 8 of every type, suggested searches included, in one page */
		type?: 'company' | 'school' | 'profile';
		/** Page number of one type's suggestions, from 1 to 20; only 1 without `type`. A page with fewer than 100 suggestions is the last */
		page?: number;
	};
};

export type HarvestapiOperationOutputs = {
	'accounts.getCurrentUser': Record<string, HarvestapiJsonValue>;
	'accounts.getInsights': {
		element?: HarvestapiAccountInsights | null;
		status?: number | null;
		error?: string | null;
	};
	'accounts.getSearchCapacity': HarvestapiLeadSearchCapacity;
	'accounts.listPrivatePools': Record<string, HarvestapiJsonValue>;
	'accounts.search': {
		elements?: Array<HarvestapiAccountShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'ads.get': HarvestapiLinkedInAd;
	'ads.search': {
		elements?: Array<HarvestapiLinkedInAdShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: (string | number) | null;
		/** Error message, if any. */
		error?: string | null;
	};
	'comments.listReactions': {
		elements?: Array<HarvestapiPostReaction> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'comments.listReplies': {
		elements?: Array<HarvestapiPostComment> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'companies.get': {
		element?: HarvestapiCompany | null;
		status?: number | null;
		error?: string | null;
	};
	'companies.getPeopleStats': {
		element?: HarvestapiCompanyPeopleStats | null;
		status?: number | null;
		error?: string | null;
	};
	'companies.listPosts': {
		elements?: Array<HarvestapiPostShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'companies.search': {
		elements?: Array<HarvestapiCompanyShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: (string | number) | null;
		/** Error message, if any. */
		error?: string | null;
	};
	'events.get': {
		element?: HarvestapiEvent | null;
		status?: number | null;
		error?: string | null;
	};
	'events.search': {
		elements?: Array<HarvestapiEventShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'groups.get': {
		element?: HarvestapiGroup | null;
		status?: number | null;
		error?: string | null;
	};
	'groups.search': {
		elements?: Array<HarvestapiGroupShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: (string | number) | null;
		/** Error message, if any. */
		error?: string | null;
	};
	'jobs.get': {
		element?: HarvestapiJob | null;
		status?: number | null;
		error?: string | null;
	};
	'jobs.search': {
		elements?: Array<HarvestapiJobShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'jobs.searchSemantic': {
		elements?: Array<HarvestapiJobShortV2> | null;
		pagination?: {
			totalPages?: number | null;
			totalElements?: number | null;
			pageNumber?: number | null;
			previousElements?: number | null;
			pageSize?: number | null;
			paginationToken?: string | null;
			/** Whether another page exists when totals are unavailable. */
			hasNextPage?: boolean | null;
		} | null;
		status?: number | null;
		error?: string | null;
	};
	'leads.search': {
		elements?: Array<HarvestapiLeadShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'locations.search': {
		entityId?: string | null;
		status?: number | null;
		error?: string | null;
		elements?: Array<{
			geoId?: string | null;
			title?: string | null;
		}> | null;
	};
	'posts.get': {
		element?: HarvestapiPostDetail | null;
		status?: number | null;
		error?: string | null;
	};
	'posts.listComments': {
		elements?: Array<HarvestapiPostComment> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'posts.listReactions': {
		elements?: Array<HarvestapiPostReaction> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'posts.search': {
		elements?: Array<HarvestapiPostShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'profiles.get': {
		element?: HarvestapiProfile | null;
		status?: number | null;
		error?: string | null;
	};
	'profiles.getByEmail': {
		element?: HarvestapiProfile | null;
		status?: number | null;
		error?: string | null;
	};
	'profiles.listComments': {
		elements?: Array<HarvestapiPostComment> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'profiles.listPosts': {
		elements?: Array<HarvestapiPostShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'profiles.listReactions': {
		elements?: Array<HarvestapiPostReaction> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'profiles.search': {
		elements?: Array<HarvestapiProfileShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'services.search': {
		elements?: Array<HarvestapiProfileShort> | null;
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
	'suggestions.search': {
		elements?: Array<HarvestapiTypeaheadSuggestion> | null;
		/** With `type`: the page. LinkedIn gives no total, so `totalElements` and `totalPages` are 0. Null without `type` */
		pagination?: HarvestapiPagination | null;
		status?: number | null;
		error?: string | null;
	};
};
