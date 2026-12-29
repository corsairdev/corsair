// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Company = {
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
	parentOrganization?: ParentOrganization | null;
	relations?: {
		affiliatedByEmployees?: Array<ParentOrganization> | null;
		affiliatedByJobs?: Array<ParentOrganization> | null;
		affiliatedByShowcases?: Array<ParentOrganization> | null;
		peopleAlsoFollow?: Array<ParentOrganization> | null;
	} | null;
};
export type Contributor = {
	entityId?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	handle?: string | null;
	headline?: string | null;
	profilePictureUrl?: string | null;
};
export type CurrentPosition = {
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
	durationParsed?: {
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
	} | null;
	organization?: Organization | null;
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
export type Data = {
	sourceFamily?: 'data' | (string & {}) | null;
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	people?: Array<People> | null;
	page?: Page | null;
	reportedTotal?: number | null;
};
export type Geo = {
	city?: string | null;
	full?: string | null;
	country?: string | null;
	countryCode?: string | null;
};
export type Group = {
	key?: string | null;
	months?: Array<{
		month?: string | null;
		headcount?: number | null;
		hires?: number | null;
		departures?: number | null;
		preliminary?: boolean | null;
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
export type Institution = {
	id?: string | null;
	name?: string | null;
	normalizedName?: string | null;
	url?: string | null;
};
export type Organization = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	logoUrl?: string | null;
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
export type ParentOrganization = {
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
export type People = {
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
	geo?: Geo | null;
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
	currentPositions?: Array<CurrentPosition> | null;
	positions?: Array<CurrentPosition> | null;
	fullPositions?: Array<CurrentPosition> | null;
	allPositions?: Array<CurrentPosition> | null;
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
		organization?: Organization | null;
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
export type Skill = {
	id?: string | null;
	name?: string | null;
	normalizedName?: string | null;
};
export type LinkedinDataInputs = {
	'linkedinData.getCompany': {
		slug?: string;
		id?: string | number;
	};
	'linkedinData.getCompanyEmployees': {
		cursor?: string;
		limit?: number;
		slug?: string;
		companyId?: string | number;
		currentOnly?: boolean;
		title?: string;
		geoCountryCode?: string;
		geoCity?: string;
		startYear?: number;
		startMonth?: number;
		sort?: 'newest' | 'oldest' | 'recently_left';
	};
	'linkedinData.getCompanyHeadcount': {
		id?: string | number;
		slug?: string;
		by?: 'total' | 'department' | 'seniority' | 'country';
		keys?: string;
		from?: string;
		to?: string;
	};
	'linkedinData.getCompanyTalentFlows': {
		id?: string | number;
		slug?: string;
		direction?: 'out' | 'in';
		fromYear?: number;
		toYear?: number;
		department?:
			| 'engineering'
			| 'research_science'
			| 'data_ml'
			| 'product'
			| 'design'
			| 'it_security'
			| 'sales'
			| 'marketing'
			| 'customer_success_support'
			| 'consulting_services'
			| 'operations'
			| 'finance'
			| 'legal'
			| 'people_hr'
			| 'education'
			| 'healthcare'
			| 'retail_hospitality'
			| 'skilled_trades_manufacturing'
			| 'other'
			| 'unclassified';
		seniority?:
			| 'intern'
			| 'junior'
			| 'mid'
			| 'senior_ic'
			| 'manager'
			| 'director'
			| 'vp'
			| 'c_suite'
			| 'unclassified';
		limit?: number;
	};
	'linkedinData.getCompanyWorkforce': {
		id?: string | number;
		slug?: string;
	};
	'linkedinData.getInstitution': {
		normalizedName: string;
	};
	'linkedinData.getInstitutionAlumni': {
		page?: number;
		limit?: number;
		cursor?: string;
		institutionId?: string | number;
		normalizedName?: string;
		currentOnly?: boolean;
		degree?: string;
		fieldOfStudy?: string;
		geoCity?: string;
		geoCountryCode?: string;
		startYearMin?: number;
		startYearMax?: number;
		endYearMin?: number;
		endYearMax?: number;
		sort?: 'newest' | 'oldest' | 'recently_graduated';
	};
	'linkedinData.getProfile': {
		handle?: string;
		id?: string | number;
	};
	'linkedinData.getSkill': {
		id: string | number;
	};
	'linkedinData.getWorkforceIndex': {
		country?: string;
		industry?: string;
		list?: 'countries' | 'industries';
		by?: 'total' | 'department' | 'seniority' | 'country';
		keys?: string;
		from?: string;
		to?: string;
	};
	'linkedinData.getWorkforceRankings': {
		board: 'growing' | 'shrinking' | 'layoffs' | 'magnets' | 'hirers';
		country?: string;
		limit?: number;
	};
	'linkedinData.listWorkforceCompanies': {
		minStaff?: number;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'linkedinData.searchCompanies': {
		cursor?: string;
		limit?: number;
		name?: string;
		website?: string;
		staffCountMin?: number;
		staffCountMax?: number;
		followerCountMin?: number;
		followerCountMax?: number;
		industries?: string;
		industriesV2?: string;
		hqCity?: string;
		hqCountryCode?: string;
		founded?: number;
	};
	'linkedinData.searchInstitutions': {
		page?: number;
		limit?: number;
		cursor?: string;
		name: string;
	};
	'linkedinData.searchJobChanges': {
		page?: number;
		limit?: number;
		cursor?: string;
		eventType?: 'joined' | 'left' | 'title_change';
		organizationIds?: string | number;
		geoCity?: string;
		geoCountryCode?: string;
		title?: string;
		daysAgo?: number;
	};
	'linkedinData.searchPeople': {
		cursor?: string;
		limit?: number;
		firstName?: string;
		lastName?: string;
		headline?: string;
		summary?: string;
		geoCity?: string;
		title?: string;
		geoCountryCode?: string;
		isCreator?: boolean;
		isPremium?: boolean;
		primaryLanguage?: string;
		skills?: string;
		skillsMatch?: 'any' | 'all';
		organizationSlugs?: string;
		currentOnly?: boolean;
		institutionIds?: string | number;
		certifications?: string;
		certificationAuthority?: string;
		lastChangeWithinDays?: number;
		lastChangeType?: 'joined' | 'left' | 'title_change';
		tenureMinYears?: number;
		tenureMaxYears?: number;
		companyCountMin?: number;
		companyCountMax?: number;
		currentCompanyCountMin?: number;
		isBoomerang?: boolean;
		educationLevel?: 'phd' | 'master' | 'bachelor' | 'associate';
		degree?: string;
		fieldOfStudy?: string;
		skillCountMin?: number;
		skillCountMax?: number;
		speaksLanguage?: string;
		followerCountMin?: number;
		companySizeMin?: number;
		companySizeMax?: number;
		industry?: string;
		experienceMinYears?: number;
		function?: string;
		functionMinYears?: number;
		description?: string;
		excludeTitles?: string;
		excludeOrganizationSlugs?: string;
		excludeIndustries?: string;
	};
	'linkedinData.searchSkills': {
		page?: number;
		limit?: number;
		cursor?: string;
		name: string;
	};
};
export type LinkedinDataOutputs = {
	'linkedinData.getCompany': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		company?: Company | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getCompanyEmployees': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		people?: Array<People> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getCompanyHeadcount': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		headcount?: {
			organizationId?: string | null;
			by?:
				| 'total'
				| 'department'
				| 'seniority'
				| 'country'
				| (string & {})
				| null;
			groups?: Array<Group> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getCompanyTalentFlows': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		talentFlows?: {
			organizationId?: string | null;
			direction?: 'out' | 'in' | (string & {}) | null;
			fromYear?: number | null;
			toYear?: number | null;
			companies?: Array<{
				id?: string | null;
				name?: string | null;
				slug?: string | null;
				logoUrl?: string | null;
				people?: number | null;
			}> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getCompanyWorkforce': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		workforce?: {
			organizationId?: string | null;
			dataMonth?: string | null;
			period12m?: {
				from?: string | null;
				to?: string | null;
			} | null;
			lastYear?: number | null;
			metrics?: {
				staff?: number | null;
				coverage?: number | null;
				sideJobPct?: number | null;
				sideGig?: boolean | null;
				growth12mPct?: number | null;
				hires12m?: number | null;
				departures12m?: number | null;
				attrition12mPct?: number | null;
				layoffRatio?: number | null;
				execDepartures12m?: number | null;
				joinedLast12m?: number | null;
				retention6mPct?: number | null;
				retention12mPct?: number | null;
				retention24mPct?: number | null;
				rehires12m?: number | null;
				rehirePct?: number | null;
				promotions12m?: number | null;
				promotionRatePct?: number | null;
				movedInLastYear?: number | null;
				movedOutLastYear?: number | null;
				netFlowLastYear?: number | null;
				tenureMedianMonths?: number | null;
				experienceMedianYears?: number | null;
				ageMedian?: number | null;
				ageKnown?: number | null;
				eduKnown?: number | null;
				bachelor?: number | null;
				master?: number | null;
				doctorate?: number | null;
				mba?: number | null;
				stemKnown?: number | null;
				stem?: number | null;
				aiCorePeople?: number | null;
				aiAnyPeople?: number | null;
				aiTitlePeople?: number | null;
				aiCoursePeople?: number | null;
			} | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getInstitution': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		institution?: Institution | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getInstitutionAlumni': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		alumni?: Array<{
			dataId?: string | null;
			entityId?: string | null;
			url?: string | null;
			handle?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			isCreator?: boolean | null;
			isPremium?: boolean | null;
			isInfluencer?: boolean | null;
			isOpenToWork?: boolean | null;
			isHiring?: boolean | null;
			followerCount?: number | null;
			connectionsCount?: number | null;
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
			headline?: string | null;
			geo?: Geo | null;
			updatedAt?: string | null;
			geoCity?: string | null;
			geoFull?: string | null;
			geoCountry?: string | null;
			geoCountryCode?: string | null;
			summary?: string | null;
			languages?: Array<{
				name?: string | null;
				proficiency?: string | null;
			}> | null;
			primaryLanguage?: string | null;
			education?: {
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
				url?: string | null;
				logo?: Array<{
					url?: string | null;
					width?: number | null;
					height?: number | null;
				}> | null;
				grade?: string | null;
				degree?: string | null;
				schoolId?: string | null;
				schoolIdV2?: string | null;
				activities?: string | null;
				schoolName?: string | null;
				description?: string | null;
				fieldOfStudy?: string | null;
			} | null;
		}> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getProfile': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: People | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getSkill': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		skill?: Skill | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getWorkforceIndex': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		index?: {
			scope?: 'world' | 'country' | 'industry' | (string & {}) | null | null;
			name?: string | null;
			by?:
				| 'total'
				| 'department'
				| 'seniority'
				| 'country'
				| (string & {})
				| null
				| null;
			groups?: Array<Group> | null;
			names?: Array<string> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.getWorkforceRankings': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		ranking?: {
			board?:
				| 'growing'
				| 'shrinking'
				| 'layoffs'
				| 'magnets'
				| 'hirers'
				| (string & {})
				| null;
			country?: string | null;
			companies?: Array<{
				id?: string | null;
				name?: string | null;
				slug?: string | null;
				logoUrl?: string | null;
				rank?: number | null;
				staff?: number | null;
				value?: number | null;
			}> | null;
		} | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.listWorkforceCompanies': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		companies?: Array<{
			id?: string | null;
			name?: string | null;
			slug?: string | null;
		}> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.searchCompanies': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		companies?: Array<Company> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.searchInstitutions': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		institutions?: Array<Institution> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.searchJobChanges': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		changes?: Array<{
			eventType?: string | null;
			title?: string | null;
			previousTitle?: string | null;
			detectedAt?: string | null;
			effectiveDate?: string | null;
			profileId?: string | null;
			organizationId?: string | null;
			profileHandle?: string | null;
			profileFirstName?: string | null;
			profileLastName?: string | null;
			profileHeadline?: string | null;
			profileUrl?: string | null;
			organizationName?: string | null;
			organizationSlug?: string | null;
			detectionLagDays?: number | null;
		}> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.searchPeople': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		people?: Array<People> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
	'linkedinData.searchSkills': SocialfetchResult<{
		sourceFamily?: 'data' | (string & {}) | null;
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		skills?: Array<Skill> | null;
		page?: Page | null;
		reportedTotal?: number | null;
	}>;
};
