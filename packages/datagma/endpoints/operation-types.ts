// Generated from Datagma's OpenAPI spec (https://datagmaapi.readme.io/llms.txt,
// fetched 2026-12-09); datagma-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DatagmaJsonValue =
	| null
	| boolean
	| number
	| string
	| DatagmaJsonValue[]
	| { [key: string]: DatagmaJsonValue | undefined };

export const DATAGMA_OPERATION_IDS = [
	'companies.findSiren',
	'companies.getFunding',
	'companies.getTechStack',
	'companies.getTraffic',
	'credits.get',
	'emails.findWork',
	'emails.resolve',
	'people.checkJobChange',
	'people.search',
	'phones.find',
	'phones.resolve',
	'profiles.enrich',
	'social.resolveByEmail',
] as const;

export type DatagmaOperationId = (typeof DATAGMA_OPERATION_IDS)[number];

export type DatagmaCardsFundingRoundList = {
	moneyRaised?: DatagmaFundingRoundListMoneyRaised | null;
};

export type DatagmaCardsFundingRoundsSummary = {
	fundingTotal?: DatagmaFundingRoundsSummaryFundingTotal | null;
	lastFundingType?: string | null;
	lastFundingAt?: string | null;
	numFundingRounds?: string | null;
};

export type DatagmaCardsIPOSummary = {
	stockLink?: DatagmaIPOSummaryStockLink | null;
	wentPublicOn?: string | null;
};

export type DatagmaCardsOverviewCompanyFields = {
	companyType?: string | null;
};

export type DatagmaCardsOverviewFields = {
	revenueRange?: number | null;
	numEmployeesEnum?: string | null;
	numEmployee?: string | null;
	lastFundingType?: string | null;
	operatingStatus?: string | null;
	foundedOn?: DatagmaOverviewFieldsFoundedOn | null;
	categories?: Array<DatagmaOverviewFieldsCategory> | null;
	legalName?: string | null;
	fundingStage?: string | null;
	locationGroupIdentifiers?: Array<DatagmaOverviewFieldsLocationGroupIdentifiers> | null;
};

export type DatagmaCardsOverviewFields2 = {
	website?: DatagmaOverviewFields2Website | null;
	linkedin?: DatagmaOverviewFields2CrunchbaseLinkedIn | null;
	twitter?: DatagmaOverviewFields2Twitter | null;
	contactEmail?: string | null;
	facebook?: DatagmaOverviewFields2Facebook | null;
};

export type DatagmaCardsSpentSummary = {
	siteItSpend?: DatagmaSpentSummarySiteItSpend | null;
};

export type DatagmaCardsTrafficRankHeadline = {
	visitsLatestMonth?: string | null;
	visitsLastestMonthPrettier?: string | null;
	visitsMomPct?: number | null;
};

export type DatagmaCardsTrafficSummary = {
	globalRank?: string | null;
	globalRankPrettier?: string | null;
	visitsLatestMonth?: string | null;
	visitsLatestMonthPrettier?: string | null;
};

export type DatagmaCompanyYellowPageGeometry = {
	location?: DatagmaCompanyYellowPageGeometryLocation | null;
	viewport?: DatagmaGeometryViewport | null;
};

export type DatagmaCompanyYellowPageGeometryLocation = {
	lat?: number | null;
	lng?: number | null;
};

export type DatagmaDeepTrafficAdNetworks = {
	count?: string | null;
	data?: Array<DatagmaDeepTrafficAdNetworksData> | null;
};

export type DatagmaDeepTrafficAdNetworksData = {
	item?: Array<string> | null;
};

export type DatagmaDeepTrafficSimilarSite = {
	site?: string | null;
	altImage?: string | null;
	imageUrl?: string | null;
	iconUrl?: string | null;
	ellipsiseName?: string | null;
	rank?: string | null;
	isBlackListed?: boolean | null;
};

export type DatagmaDeepTrafficTopCountryShare = {
	item?: Array<number> | null;
};

export type DatagmaDeepTrafficTrafficSources = {
	direct?: number | null;
	referrals?: number | null;
	search?: number | null;
	social?: number | null;
	mail?: number | null;
	paidReferrals?: number | null;
};

export type DatagmaExperiencePosition = {
	title?: string | null;
	meta?: string | null;
};

export type DatagmaFrenchCompanyFinance = {
	annee?: string | null;
	chiffreAffaires?: string | null;
	chiffreAffairesPrettier?: string | null;
	resultat?: string | null;
	resultatPrettier?: string | null;
	effectif?: string | null;
	effectifPrettier?: string | null;
	tauxCroissanceChiffreAffaires?: number | null;
	tauxCroissanceChiffreAffairesPrettier?: string | null;
	effectifGrowthRate?: number | null;
	effectifGrowthRatePrettier?: string | null;
	effectifEvolution?: string | null;
	effectifEvolutionPrettier?: string | null;
};

export type DatagmaFrenchCompanyRepresentant = {
	nomComplet?: string | null;
	dateDeNaissanceFormate?: string | null;
	age?: string | null;
	type?: string | null;
	qualite?: string | null;
};

export type DatagmaFrenchCompanySeige = {
	siret?: string | null;
	adresseLigne1?: string | null;
	codePostal?: string | null;
	ville?: string | null;
};

export type DatagmaFullCompanyCards = {
	fundingRoundsSummary?: DatagmaCardsFundingRoundsSummary | null;
	trafficRankHeadline?: DatagmaCardsTrafficRankHeadline | null;
	spentSummary?: DatagmaCardsSpentSummary | null;
	overviewCompanyFields?: DatagmaCardsOverviewCompanyFields | null;
	overviewFields?: DatagmaCardsOverviewFields | null;
	overviewFields2?: DatagmaCardsOverviewFields2 | null;
	fundingRoundsList?: Array<DatagmaCardsFundingRoundList> | null;
	trafficSummary?: DatagmaCardsTrafficSummary | null;
	ipoSummary?: DatagmaCardsIPOSummary | null;
};

export type DatagmaFullCompanyProperties = {
	revenueRange?: string | null;
	title?: string | null;
	shortDescription?: string | null;
	identifier?: DatagmaPropertiesIdentifier | null;
};

export type DatagmaFundingRoundListMoneyRaised = {
	value?: string | null;
	currency?: string | null;
	valueUsd?: string | null;
	valueUsdPretty?: string | null;
	valueUsdRoundup?: string | null;
};

export type DatagmaFundingRoundsSummaryFundingTotal = {
	valueUsd?: number | null;
	valueUsdPretty?: string | null;
	valueUsdRoundup?: string | null;
};

export type DatagmaGeometryViewport = {
	northeast?: DatagmaCompanyYellowPageGeometryLocation | null;
	southwest?: DatagmaCompanyYellowPageGeometryLocation | null;
};

export type DatagmaIPOSummaryStockLink = {
	label?: string | null;
};

export type DatagmaOverviewFields2CrunchbaseLinkedIn = {
	value?: string | null;
};

export type DatagmaOverviewFields2Facebook = {
	value?: string | null;
};

export type DatagmaOverviewFields2Twitter = {
	value?: string | null;
};

export type DatagmaOverviewFields2Website = {
	value?: string | null;
};

export type DatagmaOverviewFieldsCategory = {
	value?: string | null;
};

export type DatagmaOverviewFieldsFoundedOn = {
	value?: string | null;
};

export type DatagmaOverviewFieldsLocationGroupIdentifiers = {
	value?: string | null;
};

export type DatagmaPersonAddress = {
	valid_since?: string | null;
	last_seen?: string | null;
	type?: string | null;
	country?: string | null;
	city?: string | null;
	display?: string | null;
};

export type DatagmaPersonEmail = {
	valid_since?: string | null;
	last_seen?: string | null;
	type?: string | null;
	email_provider?: boolean | null;
	address?: string | null;
	address_md5?: string | null;
};

export type DatagmaPersonJob = {
	valid_since?: string | null;
	last_seen?: string | null;
	title?: string | null;
	organization?: string | null;
	industry?: string | null;
	display?: string | null;
	date_range?: DatagmaSearchDateRange | null;
};

export type DatagmaPersonLanguage = {
	region?: string | null;
	inferred?: boolean | null;
	language?: string | null;
	display?: string | null;
};

export type DatagmaPersonName = {
	valid_since?: string | null;
	last_seen?: string | null;
	first?: string | null;
	last?: string | null;
	display?: string | null;
};

export type DatagmaPersonOriginCountry = {
	country?: string | null;
};

export type DatagmaPersonPhone = {
	valid_since?: string | null;
	last_seen?: string | null;
	type?: string | null;
	country_code?: number | null;
	number?: number | null;
	display?: string | null;
	display_international?: string | null;
	linkedWhatsapp?: boolean | null;
};

export type DatagmaPersonUrl = {
	source_id?: string | null;
	domain?: string | null;
	name?: string | null;
	category?: string | null;
	url?: string | null;
};

export type DatagmaPersonUserId = {
	valid_since?: string | null;
	content?: string | null;
};

export type DatagmaPremiumCompanySpeciality = {
	value?: string | null;
};

export type DatagmaPremiumCompanySubsidiary = {
	subsidiary?: string | null;
	firstPart?: string | null;
	secondpart?: string | null;
};

export type DatagmaPremiumPersonCertification = {
	title?: string | null;
	subtitle?: string | null;
	meta?: string | null;
};

export type DatagmaPremiumPersonCourse = {
	title?: string | null;
	subtitle?: string | null;
	meta?: string | null;
};

export type DatagmaPremiumPersonCurrentCompany = {
	name?: string | null;
	link?: string | null;
};

export type DatagmaPremiumPersonEducation = {
	title?: string | null;
	subtitle?: string | null;
	meta?: string | null;
};

export type DatagmaPremiumPersonGroup = {
	title?: string | null;
	subtitle?: string | null;
	meta?: string | null;
	img?: string | null;
};

export type DatagmaPremiumPersonLanguage = {
	title?: string | null;
	subtitle?: string | null;
	meta?: string | null;
};

export type DatagmaPremiumPersonPost = {
	image?: string | null;
	title?: string | null;
	attribuion?: string | null;
};

export type DatagmaPropertiesIdentifier = {
	permalink?: string | null;
};

export type DatagmaSearchAddress = {
	country?: string | null;
	state?: string | null;
	display?: string | null;
};

export type DatagmaSearchDOB = {
	date_range?: DatagmaSearchDateRange | null;
	display?: string | null;
};

export type DatagmaSearchDateRange = {
	start?: string | null;
	end?: string | null;
};

export type DatagmaSearchEmail = {
	address?: string | null;
	address_md5?: string | null;
};

export type DatagmaSearchName = {
	first?: string | null;
	middle?: string | null;
	last?: string | null;
	display?: string | null;
};

export type DatagmaSearchPhone = {
	country_code?: number | null;
	number?: number | null;
	display?: string | null;
	displayInternational?: string | null;
};

export type DatagmaSearchPremium = {
	relationships?: number | null;
	usernames?: number | null;
	jobs?: number | null;
	addresses?: number | null;
	ethnicities?: number | null;
	phones?: number | null;
	mobile_phones?: number | null;
	landline_phones?: number | null;
	educations?: number | null;
	languages?: number | null;
	user_ids?: number | null;
	social_profiles?: number | null;
	names?: number | null;
	dobs?: number | null;
	images?: number | null;
	genders?: number | null;
	emails?: number | null;
	origin_countries?: number | null;
};

export type DatagmaSearchUserName = {
	content?: string | null;
};

export type DatagmaSpentSummarySiteItSpend = {
	valueUsd?: number | null;
};

export type DatagmaStellaResponseDataExperience = {
	company?: string | null;
	jobTitle?: string | null;
	duration?: string | null;
};

export type DatagmaFinderGetEmailResponse = {
	status?: string | null;
	email?: string | null;
};

export type DatagmaFinderGetPhoneNumberResponse = {
	workPhones?: Array<DatagmaFinderPhone> | null;
	mobiles?: Array<DatagmaFinderPhone> | null;
};

export type DatagmaFinderPhone = {
	value?: string | null;
};

export type DatagmaIngressAvailableData = {
	premium?: DatagmaSearchPremium | null;
};

export type DatagmaIngressBasicCompany = {
	name?: string | null;
	website?: string | null;
	yearFounded?: string | null;
	industry?: string | null;
	size?: number | null;
	locality?: string | null;
	region?: string | null;
	country?: string | null;
	linkedUrl?: string | null;
};

export type DatagmaIngressBasicPerson = {
	name?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	location?: string | null;
	jobTitle?: string | null;
	company?: string | null;
	linkedInUrl?: string | null;
	extractedRole?: string | null;
	extractedSeniority?: string | null;
	extractedGender?: string | null;
	dateDeNaissanceFormate?: string | null;
	age?: string | null;
	personConfidenceScore?: number | null;
	employeeJobScore?: number | null;
	employeeCompanyScore?: number | null;
};

export type DatagmaIngressBasicPersonWithScore = {
	name?: string | null;
	firstname?: string | null;
	lastName?: string | null;
	location?: string | null;
	jobTitle?: string | null;
	company?: string | null;
	linkedInUrl?: string | null;
	extractedRole?: string | null;
	extractedSeniority?: string | null;
	extractedGender?: string | null;
	person_confidence_score?: number | null;
	employee_jobScore?: number | null;
	employee_companyScore?: number | null;
	email?: DatagmaIngressEmail | null;
};

export type DatagmaIngressCompany = {
	basic?: DatagmaIngressBasicCompany | null;
	french?: DatagmaIngressFrenchCompany | null;
	full?: DatagmaIngressFullCompany | null;
	premium?: DatagmaIngressPremiumCompany | null;
	phone?: DatagmaIngressCompanyYellowPage | null;
	technologies?: Array<string> | null;
	technologiesCategories?: Array<string> | null;
	deepTraffic?: DatagmaIngressDeepTraffic | null;
	employees?: Array<DatagmaIngressBasicPerson> | null;
};

export type DatagmaIngressCompanyYellowPage = {
	formattedPhoneNumber?: string | null;
	formattedAddress?: string | null;
	geometry?: DatagmaCompanyYellowPageGeometry | null;
	vicinity?: string | null;
	score?: number | null;
};

export type DatagmaIngressConvertData = {
	key?: string | null;
	value?: string | null;
};

export type DatagmaIngressDeepTraffic = {
	addNetworks?: DatagmaDeepTrafficAdNetworks | null;
	trafficSources?: DatagmaDeepTrafficTrafficSources | null;
	category?: string | null;
	similarSites?: Array<DatagmaDeepTrafficSimilarSite> | null;
	topCountryShares?: Array<DatagmaDeepTrafficTopCountryShare> | null;
};

export type DatagmaIngressEmail = {
	email?: string | null;
	status?: string | null;
};

export type DatagmaIngressFindPeopleResponse = {
	transferData?: Array<DatagmaIngressConvertData> | null;
	listOfInvalidDataInput?: Array<string> | null;
	listOfValidLinkedInId?: Array<string> | null;
	employees?: Array<DatagmaIngressBasicPersonWithScore> | null;
};

export type DatagmaIngressFrenchCompany = {
	siren?: string | null;
	nomEntreprise?: string | null;
	codeNaf?: string | null;
	libelleCodeNaf?: string | null;
	domaineActivite?: string | null;
	objetSocial?: string | null;
	dateCreationFormate?: string | null;
	entrepriseCessee?: boolean | null;
	effectif?: string | null;
	numeroTvaIntracommunautaire?: string | null;
	siege?: DatagmaFrenchCompanySeige | null;
	representants?: Array<DatagmaFrenchCompanyRepresentant> | null;
	finances?: Array<DatagmaFrenchCompanyFinance> | null;
};

export type DatagmaIngressFullApiResponse = {
	phone?: DatagmaFinderGetPhoneNumberResponse | null;
	email?: DatagmaFinderGetEmailResponse | null;
	person?: DatagmaIngressPerson | null;
	company?: DatagmaIngressCompany | null;
	emailV2?: DatagmaIngressGetEmailV2Response | null;
	creditBurn?: string | null;
};

export type DatagmaIngressFullCompany = {
	properties?: DatagmaFullCompanyProperties | null;
	cards?: DatagmaFullCompanyCards | null;
	fullConfidenceScore?: number | null;
};

export type DatagmaIngressGetEmailV2Response = {
	email?: string | null;
	emailDomain?: string | null;
	status?: string | null;
	patterns?: Array<string> | null;
	mxfound?: boolean | null;
	smtpCheck?: boolean | null;
	cachAll?: boolean | null;
};

export type DatagmaIngressGetTwitterResponse = {
	status?: string | null;
	twitter?: DatagmaIngressTwitter | null;
	other?: DatagmaIngressOther | null;
};

export type DatagmaIngressOther = {
	fullName?: string | null;
	linkedinUrl?: string | null;
	linkedinId?: string | null;
	facebookUrl?: string | null;
	facebookUsername?: string | null;
	facebookId?: string | null;
	githubUrl?: string | null;
	githubUsername?: string | null;
	industry?: string | null;
	skills?: Array<string> | null;
	interests?: Array<string> | null;
	locationName?: string | null;
};

export type DatagmaIngressPerson = {
	basic?: DatagmaIngressBasicPerson | null;
	data?: DatagmaIngressPremiumPerson | null;
};

export type DatagmaIngressPremiumCompany = {
	url?: string | null;
	name?: string | null;
	sphere?: string | null;
	employeesAmountInLinkedin?: string | null;
	about?: string | null;
	headquaterAddr?: string | null;
	headquaterAddrStreet?: string | null;
	headquaterAddrPostalCode?: string | null;
	headquaterAddrLocality?: string | null;
	headquaterAddrRegion?: string | null;
	headquaterAddrCountry?: string | null;
	subsidiary?: Array<DatagmaPremiumCompanySubsidiary> | null;
	numberOfLocation?: string | null;
	website?: string | null;
	industries?: string | null;
	companySize?: string | null;
	headquarters?: string | null;
	type?: string | null;
	founded?: string | null;
	specialties?: string | null;
	specialtiesArr?: Array<DatagmaPremiumCompanySpeciality> | null;
	input?: DatagmaIngressPremiumCompanyInput | null;
	companyId?: string | null;
	locations?: Array<string> | null;
	premiumConfidenceScore?: number | null;
};

export type DatagmaIngressPremiumCompanyInput = {
	url?: string | null;
};

export type DatagmaIngressPremiumPerson = {
	name?: string | null;
	position?: string | null;
	currentCompany?: DatagmaPremiumPersonCurrentCompany | null;
	avatar?: string | null;
	about?: string | null;
	city?: string | null;
	educationsDetails?: string | null;
	posts?: Array<DatagmaPremiumPersonPost> | null;
	experience?: Array<DatagmaIngressPremiumPersonExperience> | null;
	education?: Array<DatagmaPremiumPersonEducation> | null;
	certifications?: Array<DatagmaPremiumPersonCertification> | null;
	courses?: Array<DatagmaPremiumPersonCourse> | null;
	languages?: Array<DatagmaPremiumPersonLanguage> | null;
	groups?: Array<DatagmaPremiumPersonGroup> | null;
	input?: DatagmaIngressPremiumPersonInput | null;
	from?: string | null;
};

export type DatagmaIngressPremiumPersonExperience = {
	company?: string | null;
	duration?: string | null;
	positions?: Array<DatagmaExperiencePosition> | null;
	title?: string | null;
	subtitle?: string | null;
	location?: string | null;
	description?: string | null;
};

export type DatagmaIngressPremiumPersonInput = {
	url?: string | null;
};

export type DatagmaIngressQuerySearch = {
	names?: Array<DatagmaSearchName> | null;
	usernames?: Array<DatagmaSearchUserName> | null;
	emails?: Array<DatagmaSearchEmail> | null;
	phones?: Array<DatagmaSearchPhone> | null;
	dob?: DatagmaSearchDOB | null;
	addresses?: Array<DatagmaSearchAddress> | null;
};

export type DatagmaIngressReverseOutlookResponse = {
	personalInformation?: DatagmaReverseOutlookResponsePersonalInformation | null;
	schools?: DatagmaReverseOutlookResponseSchools | null;
	positions?: DatagmaReverseOutlookResponsePositions | null;
	networkingHighlights?: DatagmaReverseOutlookResponseNetworkingHighlights | null;
	skillsAndEndorsements?: DatagmaReverseOutlookResponseSkillsAndEndorsements | null;
	userGeneratedContents?: DatagmaReverseOutlookResponseUserGeneratedContents | null;
	miscellaneous?: DatagmaReverseOutlookResponseMiscellaneous | null;
};

export type DatagmaIngressReversePhoneLookupResponse = {
	name?: string | null;
	facebookID?: string | null;
	linkedinPubProfileUrl?: string | null;
};

export type DatagmaIngressSearchPerson = {
	match?: number | null;
	names?: Array<DatagmaPersonName> | null;
	phones?: Array<DatagmaPersonPhone> | null;
	languages?: Array<DatagmaPersonLanguage> | null;
	addresses?: Array<DatagmaPersonAddress> | null;
	emails?: Array<DatagmaPersonEmail> | null;
	origin_countries?: Array<DatagmaPersonOriginCountry> | null;
	jobs?: Array<DatagmaPersonJob> | null;
	user_ids?: Array<DatagmaPersonUserId> | null;
	urls?: Array<DatagmaPersonUrl> | null;
};

export type DatagmaIngressSearchResponse = {
	httpStatusCode?: number | null;
	visibleSources?: number | null;
	availableSources?: number | null;
	personsCount?: number | null;
	warnings?: Array<string> | null;
	query?: DatagmaIngressQuerySearch | null;
	availableData?: DatagmaIngressAvailableData | null;
	person?: DatagmaIngressSearchPerson | null;
	possible_persons?: Array<DatagmaIngressSearchPerson> | null;
	creditBurn?: number | null;
};

export type DatagmaIngressStellaResponse = {
	data?: DatagmaIngressStellaResponseData | null;
	status?: string | null;
	companyScore?: number | null;
	creditBurn?: string | null;
};

export type DatagmaIngressStellaResponseData = {
	firstName?: string | null;
	lastName?: string | null;
	name?: string | null;
	linkedIn?: string | null;
	currentCompany?: string | null;
	title?: string | null;
	experiences?: Array<DatagmaStellaResponseDataExperience> | null;
	ableToGetPastExperience?: boolean | null;
	ableToFindCompanyInputInProfile?: boolean | null;
	from?: string | null;
};

export type DatagmaIngressTwitter = {
	email?: string | null;
	username?: string | null;
	user?: string | null;
};

export type DatagmaPersonalInformationLocale = {
	country?: string | null;
	language?: string | null;
};

export type DatagmaReverseOutlookResponseMiscellaneous = {
	isPublic?: boolean | null;
};

export type DatagmaReverseOutlookResponseNetworkingHighlights = {
	birthdayCelebratedOn?: string | null;
};

export type DatagmaReverseOutlookResponsePersonalInformation = {
	displayName?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	emails?: Array<string> | null;
	phoneNumbers?: Array<string> | null;
	headline?: string | null;
	companyName?: string | null;
	location?: string | null;
	photoUrl?: string | null;
	linkedInUrl?: string | null;
	locale?: DatagmaPersonalInformationLocale | null;
	skills?: Array<string> | null;
};

export type DatagmaReverseOutlookResponsePositions = {
	positionsCount?: number | null;
	positionHistory?: Array<DatagmaReverseOutlookResponsePositionsPosition> | null;
};

export type DatagmaReverseOutlookResponsePositionsPosition = {
	title?: string | null;
	company?: string | null;
	location?: string | null;
	duration?: string | null;
	description?: string | null;
};

export type DatagmaReverseOutlookResponseSchools = {
	educationsCount?: number | null;
	educationHistory?: Array<DatagmaSchoolsEducationHistory> | null;
};

export type DatagmaReverseOutlookResponseSkillsAndEndorsements = {
	skillEndorsementsCount?: number | null;
	skillEndorsements?: Array<string> | null;
};

export type DatagmaReverseOutlookResponseUserGeneratedContents = {
	userGeneratedContentCount?: number | null;
	userGeneratedContents?: Array<DatagmaUserGeneratedContentsUserGeneratedContent> | null;
};

export type DatagmaSchoolsEducationHistory = {
	institutionName?: string | null;
	location?: string | null;
	fieldOfStudy?: string | null;
	duration?: string | null;
	degree?: string | null;
};

export type DatagmaUserGeneratedContentsUserGeneratedContent = {
	url?: string | null;
	creationDate?: string | null;
	mediaCategory?: string | null;
};

export type DatagmaOperationInputs = {
	'companies.findSiren': {
		domain?: string;
		companyName?: string;
		companyLinkedinUrl?: string;
		companyLinkedinSalesNavUrl?: string;
		companyLinkedinId?: string;
		companyLinkedinSalesNavId?: string;
	};
	'companies.getFunding': {
		domain: string;
	};
	'companies.getTechStack': {
		domain: string;
	};
	'companies.getTraffic': {
		domain: string;
	};
	'credits.get': Record<string, never>;
	'emails.findWork': {
		/** First Name */
		firstName?: string;
		/** Last Name */
		lastName?: string;
		/** Instead of input firstname, lastname. You can input full name here */
		fullName?: string;
		/** Domain name or Company name */
		company?: string;
		/** Linkedin Company Slug URL. If you do not have the domain, we will extract it for you. (Can be inputed on this format https://www.linkedin.com/company/10625816 or on this format https://www.linkedin.com/company/livestorm/ or on this format https://www.linkedin.com/sales/company/10625816) */
		linkedInSlug?: string;
	};
	'emails.resolve': {
		/** Email address. Can be personnal or profesionnal. */
		email: string;
	};
	'people.checkJobChange': {
		/** The first name of the person whose status you want to check */
		firstName?: string;
		/** The last name of the person whose status you want to check */
		lastName?: string;
		/** Instead of input firstname, lastname. You can input full name here */
		fullName?: string;
		/** The last known company for this person */
		companyName: string;
		/** If you think that more than one person may have the same name in this company, please do not hesitate to give us the last known job title, so that our AI can choose the right person. */
		jobTitle?: string;
	};
	'people.search': {
		/** Current Job Title - You can separate different job titles using 'OR' (e.g., head of OR chief OR CEO). */
		currentJobTitle?: string;
		/** Enter the company's LinkedIn ID if available (e.g., 1441, 2728700…). It is the most accurate input you can use. */
		linkedinId?: string;
		/** Enter the domain name if available (e.g., algolia.com, ubisoft.com…). It is less accurate than the LinkedIn ID, but more accurate than the company name */
		domain?: string;
		/** Enter the company name (e.g., Algolia, Ubisoft…). This is less accurate compared to using the domain or LinkedIn ID */
		currentCompanies?: string;
		/** Country. Please use the country name in minimal letters (e.g., united states, france, germany...) */
		countries?: string;
		/** When set to true, the endpoint performs a fuzzy search, which broadens the scope of the results by allowing approximate matches. This is useful for finding results that may not exactly match the search criteria. However, enabling this parameter can reduce precision, potentially returning more… */
		fuzzy?: boolean;
	};
	'phones.find': {
		/** Email address. You can use the same time, Username & email address to improve the found rate. */
		email?: string;
		/** Can be a Social Media Url. You can't use Sales Navigator URL. You can use the same time, Username & email address to improve the found rate. If you do not have the social URL or the email, please use the Full Enrich endpoint. */
		username?: string;
		/** Minimum match. We suggest to let 1. You can lower the value if you want more results, but less accurate. */
		minimumMatch?: number;
		/** We can verify if the mobile number is linked to aWhatsApp account */
		whatsapp_check?: boolean;
	};
	'phones.resolve': {
		/** country code with + sign (ex:+33) */
		code: string;
		/** phone number */
		number: string;
	};
	'profiles.enrich': {
		/** You can submit a professional email address or a LinkedIn profile URL to get info about a person and his company. A successful person response costs two credits. You can also submit a company name, a website, or a Siren if you only want information about the company with this parameter. Note: If… */
		data?: string;
		/** Company name or domain for a person lookup by name. */
		company?: string;
		/** When you are looking for company informations using the data parameter. If you think several companies with the same name exist, you can submit us a keyword (like a part of the address, the name of the founder, or the industry), and our AI will pick the most probable company. */
		companyKeyword?: string;
		/** Allow you to have accurate results. Indicate to Datagma crawler exactly where to search to reduce the risk of giving a namesake. */
		countryCode?: string;
		/** Replace the data parameter if you don't use it. (Must be used with lastName and company). */
		firstName?: string;
		/** Replace the data parameter if you don't use it. (Must be used with firstName and company). */
		lastName?: string;
		/** Instead of input firstname, lastname. You can input full name here */
		fullName?: string;
		/** To get the LinkedIn information about the enriched person's company. */
		companyPremium?: boolean;
		/** To get financial information about the company of the enriched person. */
		companyFull?: boolean;
		/** To get the information of the SIREN directory if the company is French. */
		companyFrench?: boolean;
		/** To get the full profile of the person(education, past experiences...). */
		personFull?: boolean;
		/** Cell phone number. Please use this endpoint to find phones only if you do not have your prospect's social profile or email. If you have them, please use the Search endpoint instead. */
		phoneFull?: boolean;
		/** Give you information about the website's traffic, (Traffic by country, similar websites, traffic by sources... ) */
		deepTraffic?: boolean;
	};
	'social.resolveByEmail': {
		/** Email */
		email: string;
	};
};

export type DatagmaOperationOutputs = {
	'companies.findSiren':
		| Record<string, DatagmaJsonValue>
		| Array<Record<string, DatagmaJsonValue>>;
	'companies.getFunding':
		| Record<string, DatagmaJsonValue>
		| Array<Record<string, DatagmaJsonValue>>;
	'companies.getTechStack':
		| Record<string, DatagmaJsonValue>
		| Array<Record<string, DatagmaJsonValue>>;
	'companies.getTraffic':
		| Record<string, DatagmaJsonValue>
		| Array<Record<string, DatagmaJsonValue>>;
	'credits.get': {
		id?: (number | string) | null;
		currentCredit?: (number | string) | null;
		plan?: (number | string) | null;
	};
	'emails.findWork': DatagmaIngressGetEmailV2Response;
	'emails.resolve': DatagmaIngressReverseOutlookResponse;
	'people.checkJobChange': DatagmaIngressStellaResponse;
	'people.search': DatagmaIngressFindPeopleResponse;
	'phones.find': DatagmaIngressSearchResponse;
	'phones.resolve': DatagmaIngressReversePhoneLookupResponse;
	'profiles.enrich': DatagmaIngressFullApiResponse;
	'social.resolveByEmail': DatagmaIngressGetTwitterResponse;
};
