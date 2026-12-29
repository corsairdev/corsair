// Generated from JobDiva's OpenAPI spec (https://api.jobdiva.com/swagger?group=Version%202,
// fetched 2026-12-12); jobdiva-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type JobDivaJsonValue =
	| null
	| boolean
	| number
	| string
	| JobDivaJsonValue[]
	| { [key: string]: JobDivaJsonValue | undefined };

export const JOBDIVA_OPERATION_IDS = [
	'activities.createOrUpdateCandidateScreener',
	'activities.deleteActivity',
	'activities.screenerQuestions',
	'activities.updateActivityStartStatus',
	'applications.createWithResume',
	'candidates.addCandidateNoteAction',
	'candidates.addCandidatePreferredLocations',
	'candidates.addCandidateReferences',
	'candidates.addCandidatesToHotlist',
	'candidates.addCertificationToCandidate',
	'candidates.candidateApplicationsList',
	'candidates.candidateDynamicHotlist',
	'candidates.candidatesApplicationsList',
	'candidates.create',
	'candidates.createCandidateHotlist',
	'candidates.createCandidateNote',
	'candidates.deleteCandidateNotes',
	'candidates.deleteCandidateResume',
	'candidates.deletedCandidatesFromHotlist',
	'candidates.insertCandidateEmailMerge',
	'candidates.markCandidateAsInterested',
	'candidates.pinUnPinCandidateNotes',
	'candidates.quickCandidateProfileSearch',
	'candidates.rejectApplicant',
	'candidates.rejectInterestedCandidate',
	'candidates.removeCandidatesFromHotlist',
	'candidates.search',
	'candidates.talentSearch',
	'candidates.unassignCandidateQualifications',
	'candidates.undoCandidateApplicationRejection',
	'candidates.undoRequirementAcceptance',
	'candidates.update',
	'candidates.updateCandidateAttachment',
	'candidates.updateCandidateAttribute',
	'candidates.updateCandidateEmailCampaign',
	'candidates.updateCandidateEmailMerge',
	'candidates.updateCandidateLicenses',
	'candidates.updateCandidateQualifications',
	'candidates.updateCandidateReferences',
	'candidates.updateCandidateSNLinks',
	'candidates.updateCandidateUserfields',
	'candidates.updateCertificationExpiry',
	'candidates.updateTextingOptInOut',
	'candidates.uploadCandidateAttachment',
	'candidates.uploadCertificationAttachments',
	'candidates.uploadLicenseAttachments',
	'candidates.uploadResume',
	'companies.addCompanyNote',
	'companies.create',
	'companies.deleteCompanyNote',
	'companies.getCompanyCurrentEmployeeList',
	'companies.mergeCompany',
	'companies.search',
	'companies.update',
	'contacts.addContactNoteAction',
	'contacts.addContactToHotlist',
	'contacts.addContactsToHotlist',
	'contacts.addListValuesToContactUDF',
	'contacts.create',
	'contacts.createContactHotlist',
	'contacts.createContactNote',
	'contacts.createContacts',
	'contacts.deleteContact',
	'contacts.deleteContactNotes',
	'contacts.deleteContactsEmail',
	'contacts.deleteListValueFromContactUDF',
	'contacts.deletedContactsFromHotlists',
	'contacts.get',
	'contacts.getSocialNetworkTypes',
	'contacts.mergeContact',
	'contacts.quickContactProfileSearch',
	'contacts.removeContactsFromHotlist',
	'contacts.search',
	'contacts.update',
	'contacts.updateContactSNLinks',
	'contacts.updateContacts',
	'divisions.getDivisionGroups',
	'divisions.getDivisions',
	'divisions.getJobSectors',
	'divisions.getPortals',
	'divisions.updateDivision',
	'divisions.updateDivisionGroup',
	'jobs.cloneJob',
	'jobs.create',
	'jobs.createJobNote',
	'jobs.deleteJobCatalog',
	'jobs.getJobCatalogs',
	'jobs.jobAgentSearch',
	'jobs.postUnpostJob',
	'jobs.quickJobSearch',
	'jobs.search',
	'jobs.update',
	'jobs.updateJobCatalog',
	'jobs.uploadJobAttachment',
	'leads.approveLead',
	'leads.create',
	'leads.deleteLead',
	'leads.get',
	'leads.rejectLead',
	'leads.undoRejectLead',
	'leads.update',
	'opportunities.create',
	'reference.addListValuesToUDF',
	'reference.addResumeSource',
	'reference.apiLimits',
	'reference.createJobApplication',
	'reference.deleteListValueFromUDF',
	'reference.getCountries',
	'reference.getCountriesWithStates',
	'reference.getTimezones',
	'reference.saveEmail',
	'reference.updateCoddlerStatus',
	'reference.updateUDFNames',
	'reference.userfieldsList',
	'starts.cancelStart',
	'starts.create',
	'starts.createSubmittal',
	'starts.search',
	'starts.searchSubmittal',
	'starts.setStart',
	'starts.terminateStart',
	'starts.update',
	'starts.updateSubmittal',
	'users.updateEmailSignature',
	'users.updateUserProfile',
	'users.updateUserUDFs',
] as const;

export type JobDivaOperationId = (typeof JOBDIVA_OPERATION_IDS)[number];

export type JobDivaAlternateTalentSearchSkillInput = {
	keyword?: string;
	recent?: boolean;
	withoutMapping?: boolean;
	years?: number;
};

export type JobDivaAssignmentFilterInput = {
	approved?: boolean;
	billingContactId?: number;
	company?: string;
	division?: string;
	endDateFrom?: string;
	endDateTo?: string;
	startDateFrom?: string;
	startDateTo?: string;
	status?: string;
	workingCity?: string;
	workingCountry?: string;
	workingState?: string;
};

export type JobDivaAttachmentInput = {
	description?: string;
	entityId?: number;
	expenseRecordId?: number;
	fileData?: string;
	fileId?: number;
	fileName?: string;
	fileType?: string;
	invoiceId?: number;
};

export type JobDivaCandidateEducationInput = {
	degree?: string;
	major?: string;
	school?: string;
	year?: number;
};

export type JobDivaCandidateLicenseInput = {
	candidateId?: number;
	country?: string;
	expirationDate?: string;
	licenceNo?: string;
	licenseId?: number;
	state?: string;
};

export type JobDivaCandidateProfSpecInput = {
	professions?: Record<string, Array<number>>;
};

export type JobDivaCandidateQualInput = {
	catId?: number;
	dcatNames?: string;
};

export type JobDivaCertificateInput = {
	expiryDate?: string;
	id?: number;
	licenceNo?: string;
};

export type JobDivaCompanyAddressInput = {
	action?: number;
	address1?: string;
	address2?: string;
	addressId?: number;
	city?: string;
	countryid?: string;
	defaultAddress?: boolean;
	email?: string;
	fax?: string;
	phone?: string;
	state?: string;
	url?: string;
	zipcode?: string;
};

export type JobDivaContactAddressInput = {
	action?: number;
	address1?: string;
	address2?: string;
	city?: string;
	countryId?: string;
	defaultAddress?: boolean;
	deleted?: boolean;
	freeText?: string;
	id?: number;
	state?: string;
	zipCode?: string;
};

export type JobDivaContactRoleTypeInput = {
	action?: number;
	contactId?: number;
	roleId?: number;
	showOnJob?: boolean;
};

export type JobDivaCreateContactDefInput = {
	addresses?: Array<JobDivaContactAddressInput>;
	alternateemail?: string;
	assistantemail?: string;
	assistantname?: string;
	assistantphone?: string;
	assistantphoneextension?: string;
	backgroundcheck?: boolean;
	company?: string;
	department?: string;
	drugtest?: boolean;
	email?: string;
	firstname: string;
	lastname: string;
	maxsubmittals?: number;
	owners?: Array<JobDivaOwnerInput>;
	phones?: Array<JobDivaPhoneTypeInput>;
	primary?: boolean;
	references?: boolean;
	reportsto?: number;
	salesPipeLines?: Array<JobDivaSalesPipeLineInput>;
	securityclearance?: boolean;
	socialnetworks?: Array<JobDivaSocialNetworkTypeInput>;
	subguidelines?: string;
	title?: string;
	types: Array<string>;
	userfields?: Array<JobDivaUserfieldInput>;
};

export type JobDivaFinancialsTypeInput = {
	billingUnit?:
		| 'RESET'
		| 'HOURLY'
		| 'DAILY_BASED_ON_HOURS'
		| 'DAILY_HALF_DAY'
		| 'DAILY_HALF_DAY_OT'
		| 'DAILY_BILL_WHOLE_DAY'
		| 'DAILY_BILL_WHOLE_DAY_OT'
		| 'WEEKLY'
		| 'MOUNTHLY';
	frequency?:
		| 'RESET'
		| 'BI_WEEKLY'
		| 'MONTHLY'
		| 'SEMI_MONTHLY'
		| 'WEEKLY'
		| 'WHOLE_PROJECT'
		| 'MONTHLY_ENDING_WEEKEND';
	groupInvoiceByType?: 'RESET' | 'JOB' | 'COMPANY' | 'PO_NUMBER';
	hours?: number;
	invoicecomment?: string;
	paymentterms?: number;
	showOnInvoiceType?: 'RESET' | 'ADDRESS' | 'EMAIL' | 'DO_NOT_SEND';
	timesheetentryformat?:
		| 'RESET'
		| 'MINUTE'
		| 'QUARTER'
		| 'TIME_IN_TIME_OUT'
		| 'DEFAULT_WHEN_BILLING_UNIT_IS_DAILY';
	weekending?:
		| 'RESET'
		| 'SATURDAY'
		| 'SUNDAY'
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY';
};

export type JobDivaHealthCareFixedCostInput = {
	amount?: number;
	checkno?: string;
	dateCost?: string;
	endDate?: string;
	label?: string;
	payee?: string;
	recurrent?: number;
	repeats?: string;
	startDate?: string;
};

export type JobDivaHealthCarePerdiemInput = {
	endDate?: string;
	id?: number;
	rate?: number;
	startDate?: string;
	type?: number;
};

export type JobDivaHealthCareProfSpecInput = {
	professionId?: number;
	specialties?: Array<number>;
};

export type JobDivaIndustriesInput = {
	add?: Array<number>;
	delete?: Array<number>;
};

export type JobDivaJobHealthCareDefInput = {
	duration?: number;
	durationUnit?: string;
	empCategory?: string;
	fixedCosts?: Array<JobDivaHealthCareFixedCostInput>;
	hourPerDay?: number;
	nbWorkingDays?: number;
	overheads?: Array<number>;
	perDiems?: Array<JobDivaHealthCarePerdiemInput>;
	professionSpecialities?: JobDivaHealthCareProfSpecInput;
	shiftEnd?: string;
	shiftStart?: string;
	shiftType?: number;
	stipends?: Array<number>;
	timeType?: number;
	workersCompCode?: number;
	workingDays?: number;
};

export type JobDivaLicenseAttachmentInput = {
	attachment?: string;
	candidateId?: number;
	description?: string;
	fileName?: string;
	id?: number;
	licenseId?: number;
};

export type JobDivaOwnerInput = {
	action?: number;
	firstName?: string;
	lastName?: string;
	ownerId?: number;
	primary?: boolean;
};

export type JobDivaPhoneTypeInput = {
	action?: number;
	ext?: string;
	phone?: string;
	type?: string;
};

export type JobDivaPortalInfoInput = {
	portalId?: number;
	portalType?: 'MAINPORTAL' | 'CLIENT_PORTAL' | 'SHIFTMARKETPLACE_PORTAL';
	postMode?: boolean;
};

export type JobDivaPreferredLocationInput = {
	city?: string;
	country?: string;
	county?: string;
	state?: string;
	zipCode?: string;
};

export type JobDivaQualificationTypeInput = {
	qualificationTypeId?: number;
	qualificationValue?: string;
	subValue?: string;
};

export type JobDivaSalesPipeLineInput = {
	id?: number;
	tabId?: number;
};

export type JobDivaScreeningAnswerInput = {
	answer?: string;
	note?: string;
	questionId?: number;
};

export type JobDivaSearchUserfieldInput = {
	udfName?: string;
	udfValue?: string;
};

export type JobDivaSkillInput = {
	skillType?: string;
};

export type JobDivaSocialNetworkTypeInput = {
	link?: string;
	name?: string;
};

export type JobDivaStartUserDefInput = {
	roleId?: number;
	userId?: number;
};

export type JobDivaTalentSearchQualificationInput = {
	id?: number;
	inclusiveResult?: boolean;
	items?: Array<JobDivaTalentSearchQualificationItemInput>;
	requireAllResults?: boolean;
};

export type JobDivaTalentSearchQualificationItemInput = {
	id?: number;
	operator?: 'EQUAL_TO' | 'GREATER_THAN' | 'LESS_THAN' | 'BETWEEN_INCLUSIVE';
	value1?: number;
	value2?: number;
};

export type JobDivaTalentSearchSkillInput = {
	alternateSkills?: Array<JobDivaAlternateTalentSearchSkillInput>;
	keyword?: string;
	recent?: boolean;
	withoutMapping?: boolean;
	years?: number;
};

export type JobDivaTitleSkillCertificationInput = {
	endDate?: string;
	startDate?: string;
	titleskillcertification?: string;
	years?: number;
};

export type JobDivaUdfListValueInput = {
	active?: boolean;
	id?: number;
	value?: string;
};

export type JobDivaUpdateContactDefInput = {
	active?: boolean;
	addresses?: Array<JobDivaContactAddressInput>;
	alternateemail?: string;
	assistantemail?: string;
	assistantname?: string;
	assistantphone?: string;
	assistantphoneextension?: string;
	backgroundcheck?: boolean;
	companyid?: number;
	contactid: number;
	department?: string;
	drugtest?: boolean;
	email?: string;
	firstname?: string;
	lastname?: string;
	maxsubmittals?: number;
	owners?: Array<JobDivaOwnerInput>;
	phones?: Array<JobDivaPhoneTypeInput>;
	primary?: boolean;
	references?: boolean;
	reportsto?: number;
	salesPipeLines?: Array<JobDivaSalesPipeLineInput>;
	securityclearance?: boolean;
	socialnetworks?: Array<JobDivaSocialNetworkTypeInput>;
	subguidelines?: string;
	title?: string;
	types?: Array<string>;
	userfields?: Array<JobDivaUserfieldInput>;
};

export type JobDivaUserRoleInput = {
	action?: number;
	role?: string;
	userId?: number;
};

export type JobDivaUserfieldInput = {
	userfieldId?: number;
	userfieldValue?: string;
};

export type JobDivaActivity = {
	'agreed pay rate'?: number | null;
	'bill rate currency/unit'?: string | null;
	'candidate address'?: string | null;
	'candidate email'?: string | null;
	'candidate first name'?: string | null;
	'candidate id'?: number | null;
	'candidate last name'?: string | null;
	'candidate name'?: string | null;
	'candidate phones'?: string | null;
	candidateRedacted?: number | null;
	companyName?: string | null;
	corpToCorp?: boolean | null;
	'crop to crop'?: boolean | null;
	'customer id'?: number | null;
	'customer name'?: string | null;
	'date interview'?: string | null;
	'date rejected'?: string | null;
	dateCreated?: string | null;
	'end date'?: string | null;
	'entred by id'?: number | null;
	'entred by name'?: string | null;
	extDateRejected?: string | null;
	extRejectId?: number | null;
	extRejectedBy?: number | null;
	'final bill rate'?: number | null;
	'final bill rate currency'?: number | null;
	'final bill rate unit'?: string | null;
	'hire date'?: string | null;
	'hired timezone id'?: string | null;
	'hourly currency'?: number | null;
	'hourly unit'?: string | null;
	id?: number | null;
	'internal notes'?: string | null;
	'interview date'?: string | null;
	'interview schedule date'?: string | null;
	'interview timezone id'?: string | null;
	'is internal'?: boolean | null;
	'job contact id'?: number | null;
	'job contact name'?: string | null;
	'job id'?: number | null;
	jobRefNo?: string | null;
	optionalRefNumber?: string | null;
	'pay agreed date'?: string | null;
	'pay rate currency/unit'?: string | null;
	'position type'?: string | null;
	'primary sale name'?: string | null;
	'primary sales id'?: number | null;
	'quoted bill rate'?: number | null;
	'recruited by'?: string | null;
	'recruiter id'?: number | null;
	'recruiter name'?: string | null;
	'rejected date'?: string | null;
	'rejection comment'?: string | null;
	'rejection reason id'?: number | null;
	'start date'?: string | null;
	startStatus?: string | null;
	'submittal date'?: string | null;
	'submittal timezone id'?: string | null;
	'submittals date'?: string | null;
	'submitted to'?: string | null;
};

export type JobDivaApiLimit = {
	api?: string | null;
	requestsPerDay?: number | null;
	requestsPerMinute?: number | null;
};

export type JobDivaCandidate = {
	address1?: string | null;
	address2?: string | null;
	'alternate email'?: string | null;
	available?: boolean | null;
	city?: string | null;
	country?: string | null;
	email?: string | null;
	'first name'?: string | null;
	id?: number | null;
	'last name'?: string | null;
	'middle initial'?: string | null;
	'phone 1'?: string | null;
	'phone 2'?: string | null;
	'phone 3'?: string | null;
	'phone 4'?: string | null;
	qualifications?: Array<JobDivaCandidateQualification> | null;
	redacted?: number | null;
	state?: string | null;
	status?: number | null;
	udfs?: Record<string, string> | null;
	zipcode?: string | null;
};

export type JobDivaCandidateQualification = {
	qualificationId?: number | null;
	qualificationName?: string | null;
	qualificationValue?: string | null;
	userid?: number | null;
};

export type JobDivaCharacter = Record<string, JobDivaJsonValue>;

export type JobDivaCompany = {
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	'company owners'?: string | null;
	'company types'?: string | null;
	country?: string | null;
	email?: string | null;
	fax?: string | null;
	id?: number | null;
	name?: string | null;
	notClearedForNewJobs?: boolean | null;
	'parent company id'?: number | null;
	'parent company name'?: string | null;
	phone?: string | null;
	'primary contacts'?: string | null;
	'sales pipeline'?: string | null;
	state?: string | null;
	url?: string | null;
	zipcode?: string | null;
};

export type JobDivaContact = {
	'address 1'?: string | null;
	'address 2'?: string | null;
	'alternate email'?: string | null;
	'assistant email'?: string | null;
	'assistant name'?: string | null;
	'assistant phone'?: string | null;
	city?: string | null;
	'company id'?: number | null;
	'company name'?: string | null;
	'contact type'?: string | null;
	country?: string | null;
	'department name'?: string | null;
	email?: string | null;
	'first name'?: string | null;
	id?: number | null;
	'last name'?: string | null;
	'phone 1'?: string | null;
	'phone 2'?: string | null;
	'phone 3'?: string | null;
	'phone 4'?: string | null;
	'reports to'?: string | null;
	state?: string | null;
	title?: string | null;
	'zip code'?: string | null;
};

export type JobDivaCountry = {
	abbreviation?: string | null;
	name?: string | null;
};

export type JobDivaDivisionGroup = {
	divisions?: Array<number> | null;
	id?: number | null;
	name?: string | null;
};

export type JobDivaDivisionInfo = {
	active?: boolean | null;
	address1?: string | null;
	address2?: string | null;
	city?: string | null;
	email?: string | null;
	facebookURL?: string | null;
	fax?: string | null;
	id?: number | null;
	imageURL?: string | null;
	jobSector?: string | null;
	jobSectorId?: number | null;
	name?: string | null;
	phone?: string | null;
	portalId?: number | null;
	portalName?: string | null;
	state?: string | null;
	url?: string | null;
	zipCode?: string | null;
};

export type JobDivaFixedCost = {
	AMOUNT?: string | null;
	CHECKNO?: string | null;
	DATE_COST?: string | null;
	END_DATE?: string | null;
	LABEL?: string | null;
	PAYEE?: string | null;
	RECURRENT?: string | null;
	REPEATS?: string | null;
	START_DATE?: string | null;
};

export type JobDivaHealthCareInfo = {
	AVERAGE_COMPENSATION?: JobDivaWeeklyCompensation | null;
	DISCOUNT?: string | null;
	DISCOUNT_PER?: string | null;
	DURATION?: string | null;
	DURATION_UNIT?: string | null;
	EMPCATEGORY?: string | null;
	FIXEDCOSTS?: Array<JobDivaFixedCost> | null;
	HOURPERDAY?: string | null;
	NBWORKINGDAYS?: string | null;
	OVERHEADS?: Array<number> | null;
	PERDIEMS?: Array<JobDivaPerdiem> | null;
	PROFESSION_SPECIALTY?: Record<string, Array<string>> | null;
	SHIFTEND?: string | null;
	SHIFTSTART?: string | null;
	SHIFTTYPE?: string | null;
	STIPENDS?: Array<JobDivaStipend> | null;
	TIMETYPE?: string | null;
	TOTAL_HOURS_PER_WEEK?: string | null;
	TOTAL_WEEKLY_COMPENSATION?: Array<JobDivaWeeklyCompensation> | null;
	WORKERSCOMPCODEID?: string | null;
	WORKINGDAYS?: string | null;
};

export type JobDivaJob = {
	address1?: string | null;
	address2?: string | null;
	'bill rate currency'?: number | null;
	'bill rate per'?: JobDivaCharacter | null;
	city?: string | null;
	company?: string | null;
	'company id'?: number | null;
	'contact id'?: number | null;
	country?: string | null;
	department?: string | null;
	divisionId?: number | null;
	'end date'?: string | null;
	experienceLevel?: string | null;
	facility?: string | null;
	'first name'?: string | null;
	healthCare?: JobDivaHealthCareInfo | null;
	id?: number | null;
	'issue date'?: string | null;
	'job description'?: string | null;
	'job priority'?: number | null;
	'job status'?: string | null;
	'job title'?: string | null;
	'job type'?: string | null;
	'last name'?: string | null;
	'maximum bill rate'?: number | null;
	'maximum rate'?: number | null;
	'minimum bill rate'?: number | null;
	'minimum rate'?: number | null;
	onSiteRemote?: string | null;
	'optional reference'?: string | null;
	'pay rate currency'?: number | null;
	positions?: number | null;
	postUpdated?: string | null;
	'posting description'?: string | null;
	'posting title'?: string | null;
	postingDate?: string | null;
	posttoportal?: boolean | null;
	priority?: string | null;
	'rate per'?: JobDivaCharacter | null;
	'reference #'?: string | null;
	'start date'?: string | null;
	state?: string | null;
	'user fields'?: Record<string, string> | null;
	'users(last name | first name | role(s))'?: string | null;
	vmsWebSite?: string | null;
	zipcode?: string | null;
};

export type JobDivaJobCatalog = {
	active?: boolean | null;
	effective?: string | null;
	expires?: string | null;
	id?: number | null;
	notes?: string | null;
	refno?: string | null;
	title?: string | null;
};

export type JobDivaLeadInfo = {
	assignedToIds?: Array<number> | null;
	assignedToNames?: Array<string> | null;
	companyAddress1?: string | null;
	companyAddress2?: string | null;
	companyCity?: string | null;
	companyCountry?: string | null;
	companyDivisionId?: number | null;
	companyFax?: string | null;
	companyIndustry?: string | null;
	companyName?: string | null;
	companyParentCompanyName?: string | null;
	companyPhone?: string | null;
	companyState?: string | null;
	companyType?: string | null;
	companyUrl?: string | null;
	companyZipCode?: string | null;
	contactAddress1?: string | null;
	contactAddress2?: string | null;
	contactAlternateEmail?: string | null;
	contactCellPhone?: string | null;
	contactCity?: string | null;
	contactCompanyName?: string | null;
	contactContactFax?: string | null;
	contactCountry?: string | null;
	contactDepartmentName?: string | null;
	contactEmail?: string | null;
	contactFirstName?: string | null;
	contactHomePhone?: string | null;
	contactLastName?: string | null;
	contactState?: string | null;
	contactTitle?: string | null;
	contactType?: string | null;
	contactWorkPhone?: string | null;
	contactWorkPhoneExt?: string | null;
	contactZipCode?: string | null;
	createdDate?: string | null;
	created_by?: number | null;
	id?: number | null;
	initNote?: string | null;
	note?: string | null;
	rejectedDate?: string | null;
	type?: string | null;
};

export type JobDivaPerdiem = {
	END?: string | null;
	ID?: string | null;
	RATE?: string | null;
	START?: string | null;
	TYPE?: string | null;
};

export type JobDivaPerdiemInfo = {
	END_DATE?: string | null;
	RATE?: string | null;
	START_DATE?: string | null;
};

export type JobDivaRecord = Record<string, Record<string, JobDivaJsonValue>>;

export type JobDivaSaveEmailResult = {
	duplicate?: boolean | null;
	emailId?: number | null;
	linkedCandidates?: number | null;
	linkedContacts?: number | null;
	message?: string | null;
	status?: boolean | null;
};

export type JobDivaScreeningQuestion = {
	companies?: Record<string, string> | null;
	defaulted?: boolean | null;
	displayCompanyNames?: string | null;
	displayDivisionNames?: string | null;
	divisions?: Record<string, string> | null;
	forAllJobs?: boolean | null;
	id?: number | null;
	jobId?: number | null;
	mandatory?: boolean | null;
	options?: Array<JobDivaScreeningQuestionOption> | null;
	publicQuestion?: boolean | null;
	questOrder?: number | null;
	question?: string | null;
	questionFormat?: string | null;
	readBack?: boolean | null;
	readBackQualificationId?: number | null;
	readBackQualificationName?: string | null;
	readBackUdf?: JobDivaUserFieldDef | null;
};

export type JobDivaScreeningQuestionOption = {
	id?: number | null;
	knockOut?: boolean | null;
	option?: string | null;
};

export type JobDivaState = {
	countryAbbreviation?: string | null;
	countryName?: string | null;
	stateCode?: string | null;
	stateName?: string | null;
};

export type JobDivaStipend = {
	BILLABLE?: string | null;
	CATEGORY?: Array<string> | null;
	HOURS_TO_QUALIFY?: string | null;
	ID?: string | null;
	NAME?: string | null;
	PAYABLE?: string | null;
	PER_DIEMS?: Array<JobDivaPerdiemInfo> | null;
	UNIT?: string | null;
};

export type JobDivaSubmittal = {
	'agreed pay rate'?: number | null;
	'bill rate currency/unit'?: string | null;
	'candidate city'?: string | null;
	'candidate email'?: string | null;
	'candidate first name'?: string | null;
	'candidate id in jd'?: number | null;
	'candidate last name'?: string | null;
	'candidate phone'?: string | null;
	'candidate state'?: string | null;
	'end date'?: string | null;
	'final bill rate'?: number | null;
	'internal notes'?: string | null;
	'interview date'?: string | null;
	'job id in jd'?: number | null;
	'pay rate currency/unit'?: string | null;
	'position type'?: string | null;
	'primary sales id'?: number | null;
	'recruited by id'?: number | null;
	'recruiter email'?: string | null;
	'start date'?: string | null;
	'submit to id'?: number | null;
	'submittal date'?: string | null;
	'submittal id'?: number | null;
	'submittal status'?: string | null;
};

export type JobDivaUserFieldDef = {
	fieldfor?: string | null;
	fieldname?: string | null;
	fieldsize?: number | null;
	fieldtype?: string | null;
	id?: number | null;
	listvalues?: Record<string, string> | null;
	mandatory?: string | null;
	tabname?: string | null;
};

export type JobDivaWeeklyCompensation = {
	COMPENSATION?: string | null;
	COMPENSATION_HIGH?: string | null;
	COMPENSATION_LOW?: string | null;
	END_DATE?: string | null;
	START_DATE?: string | null;
};

export type JobDivaOperationInputs = {
	'activities.createOrUpdateCandidateScreener': {
		candidateId?: number;
		jobId?: number;
		note?: string;
		recruiterId?: number;
		screenerAnswers?: Array<JobDivaScreeningAnswerInput>;
	};
	'activities.deleteActivity': {
		/** Candidate Id */
		candidateId: number;
		/** Activity Id */
		activityId: number;
		/** Candidate Status */
		candidateStatus:
			| 'CURRENT_EMPLOYEE'
			| 'PAST_EMPLOYEE'
			| 'DIRECT_PLACEMENT'
			| 'NONE_OF_THE_ABOVE';
		/** Mark Candidate Available Now */
		markCandidateAvailableNow: boolean;
	};
	'activities.screenerQuestions': Record<string, never>;
	'activities.updateActivityStartStatus': {
		startId?: number;
		startStatus?: string;
	};
	'applications.createWithResume': {
		filecontent?: string;
		filename: string;
		jobid: number;
		recruiterid?: number;
		resumeDate?: string;
		resumesource: number;
		textfile: string;
	};
	'candidates.addCandidateNoteAction': {
		/** Type Name */
		typeName: string;
	};
	'candidates.addCandidatePreferredLocations': {
		candidateId?: number;
		preferredLocations?: Array<JobDivaPreferredLocationInput>;
	};
	'candidates.addCandidateReferences': {
		address1?: string;
		address2?: string;
		assignedTo?: Array<number>;
		candidateId: number;
		cellPhone?: string;
		city?: string;
		company?: string;
		companyId?: number;
		contactId?: number;
		country?: string;
		dateChecked?: string;
		department?: string;
		email?: string;
		fax?: string;
		firstName: string;
		homePhone?: string;
		jobTitle?: string;
		lastName: string;
		notes?: string;
		standardReferenceQuestions?: string;
		state?: string;
		workPhone?: string;
		workPhoneExt?: string;
		zipCode?: string;
	};
	'candidates.addCandidatesToHotlist': {
		candidateIds: Array<number>;
		hotListid: number;
	};
	'candidates.addCertificationToCandidate': {
		candidateId?: number;
		certificates?: Array<JobDivaCertificateInput>;
	};
	'candidates.candidateApplicationsList': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.candidateDynamicHotlist': {
		/** hotListId */
		hotListId: number;
		/** resumeCount */
		resumeCount: number;
		/** From Date Format(MM/dd/yyyy HH:mm:ss) */
		fromDate?: string;
	};
	'candidates.candidatesApplicationsList': {
		/** Candidate Id(s) */
		candidateIds: Array<number>;
	};
	'candidates.create': {
		address1?: string;
		address2?: string;
		alternateemail?: string;
		cellphone?: string;
		city?: string;
		countryid?: string;
		currentsalary?: number;
		currentsalaryunit?: string;
		educations?: Array<JobDivaCandidateEducationInput>;
		email?: string;
		enddate?: string;
		fax?: string;
		firstName: string;
		homephone?: string;
		lastName: string;
		narrative?: string;
		owner?: number;
		preferredsalary?: number;
		preferredsalaryunit?: string;
		professionsSpecialties?: JobDivaCandidateProfSpecInput;
		resumeSource?: number;
		startdate?: string;
		state?: string;
		titleskillcertification?: string;
		titleskillcertifications?: Array<JobDivaTitleSkillCertificationInput>;
		userfields?: Array<JobDivaUserfieldInput>;
		workphone?: string;
		years?: number;
		zipCode?: string;
	};
	'candidates.createCandidateHotlist': {
		description: string;
		divisionIds?: Array<number>;
		groupIds?: Array<number>;
		linkToHiringManagerId?: number;
		linkToJobId?: number;
		name: string;
		userIds?: Array<number>;
	};
	'candidates.createCandidateNote': {
		action?: string;
		actionDate?: string;
		actionId?: number;
		candidateid: number;
		link2AContact?: number;
		link2AnOpenJob?: number;
		note: string;
		recruiterid?: number;
		setAsAuto?: boolean;
	};
	'candidates.deleteCandidateNotes': {
		/** JobDiva internal ID (s) */
		candidateNoteIds: Array<number>;
	};
	'candidates.deleteCandidateResume': {
		/** Resume ID */
		resumeId: string;
	};
	'candidates.deletedCandidatesFromHotlist': {
		/** Hotlist Id */
		hotListid: number;
	};
	'candidates.insertCandidateEmailMerge': {
		candidateIds?: Array<number>;
		content?: string;
		jobId?: number;
	};
	'candidates.markCandidateAsInterested': {
		/** Candidate Id */
		candidateId: number;
		/** Job Id */
		jobId: number;
	};
	'candidates.pinUnPinCandidateNotes': {
		/** Candidate Note Id(s) */
		candidateNoteIds: Array<number>;
		/** isPinned */
		isPinned?: boolean;
	};
	'candidates.quickCandidateProfileSearch': {
		/** Search using any of the following parameters: First Name, Last Name, Email, Alternate Email, Work Phone, Home Phone, Cell Phone, Fax, Address 1 & Address 2 */
		value: string;
		/** Maximum number of returned results */
		maxReturned?: number;
	};
	'candidates.rejectApplicant': {
		/** Candidate Id */
		candidateId: number;
		/** Job Id */
		jobId: number;
		/** Reason Id */
		reasonId: number;
	};
	'candidates.rejectInterestedCandidate': {
		candidateId?: number;
		jobId?: number;
		reasonId?: number;
	};
	'candidates.removeCandidatesFromHotlist': {
		candidateIds: Array<number>;
		hotListid: number;
	};
	'candidates.search': {
		address?: string;
		assignmentFilter?: JobDivaAssignmentFilterInput;
		candidateQuals?: Array<JobDivaCandidateQualInput>;
		city?: string;
		country?: string;
		createdDate?: string;
		email?: string;
		firstName?: string;
		includeUdfs?: Array<string>;
		lastName?: string;
		linkedinProfile?: string;
		maxreturned?: number;
		offset?: number;
		phone?: string;
		searchForUdfs?: Array<JobDivaSearchUserfieldInput>;
		state?: string;
		zipCode?: string;
	};
	'candidates.talentSearch': {
		advancedSkills?: Array<JobDivaTalentSearchSkillInput>;
		countries?: Array<string>;
		fromDate?: string;
		location?: string;
		outsideMiles?: number;
		pageNumber?: number;
		pageSize?: number;
		qualifications?: Array<JobDivaTalentSearchQualificationInput>;
		resumeCount?: number;
		skills?: Array<string>;
		states?: Array<string>;
		titleSearch?: string;
		titles?: Array<JobDivaTalentSearchSkillInput>;
		withinMiles?: number;
		zipCode?: string;
	};
	'candidates.unassignCandidateQualifications': {
		/** Candidate Id */
		candidateId: number;
		/** Qualification ID(s) */
		qualificationIds: Array<number>;
	};
	'candidates.undoCandidateApplicationRejection': {
		/** Candidate Id */
		candidateId: number;
		/** Job Id */
		jobId: number;
	};
	'candidates.undoRequirementAcceptance': {
		/** Assinged Document Id */
		assignedDocumentId: number;
	};
	'candidates.update': {
		address1?: string;
		address2?: string;
		alternateemail?: string;
		candidateid: number;
		city?: string;
		countryid?: string;
		currentsalary?: number;
		currentsalaryunit?: string;
		email?: string;
		firstName?: string;
		lastName?: string;
		phones?: Array<JobDivaPhoneTypeInput>;
		preferredsalary?: number;
		preferredsalaryunit?: string;
		professionsSpecialties?: JobDivaCandidateProfSpecInput;
		state?: string;
		zipCode?: string;
	};
	'candidates.updateCandidateAttachment': {
		attachmentId: number;
		attachmenttype: number;
		description?: string;
		name: string;
	};
	'candidates.updateCandidateAttribute': {
		candidateId: number;
		text: string;
	};
	'candidates.updateCandidateEmailCampaign': {
		backonemailcampaign?: boolean;
		candidateid: number;
		reason?: string;
		requestoffemailindef?: boolean;
		requestoffemailuntil?: boolean;
		requestoffemailuntildate?: string;
	};
	'candidates.updateCandidateEmailMerge': {
		backonemailmerge?: boolean;
		candidateid: number;
		reason?: string;
		requestoffemailindef?: boolean;
		requestoffemailuntil?: boolean;
		requestoffemailuntildate?: string;
	};
	'candidates.updateCandidateLicenses': {
		data: Array<JobDivaCandidateLicenseInput>;
	};
	'candidates.updateCandidateQualifications': {
		candidateid: number;
		overwrite: boolean;
		qualifications?: Array<JobDivaQualificationTypeInput>;
	};
	'candidates.updateCandidateReferences': {
		dateChecked?: string;
		id: number;
		notes?: string;
		standardReferenceQuestions?: string;
	};
	'candidates.updateCandidateSNLinks': {
		id: number;
		socialnetworks: Array<JobDivaSocialNetworkTypeInput>;
	};
	'candidates.updateCandidateUserfields': {
		candidateid: number;
		overwrite: boolean;
		userfields: Array<JobDivaUserfieldInput>;
	};
	'candidates.updateCertificationExpiry': {
		/** Candidate Id */
		candidateId: number;
		/** Certification Id */
		certificationId: number;
		/** To Date Format(MM/dd/yyyy HH:mm:ss) */
		expiryDate: string;
	};
	'candidates.updateTextingOptInOut': {
		candidateId: number;
		note?: string;
		optType: 'OPT_IN' | 'OPT_OUT';
		phoneNumber: string;
	};
	'candidates.uploadCandidateAttachment': {
		attachmenttype: number;
		candidateid: number;
		description?: string;
		filecontent: string;
		filename: string;
		name: string;
	};
	'candidates.uploadCertificationAttachments': {
		candidateId?: number;
		certificationId?: number;
		description?: string;
		fileContent?: string;
		fileName?: string;
	};
	'candidates.uploadLicenseAttachments': {
		data: Array<JobDivaLicenseAttachmentInput>;
	};
	'candidates.uploadResume': {
		candidateid?: number;
		filecontent?: string;
		filename: string;
		recruiterid?: number;
		resumeDate?: string;
		resumesource: number;
		textfile: string;
	};
	'companies.addCompanyNote': {
		companyId: number;
		note: string;
		opportunityId?: number;
		userId?: number;
	};
	'companies.create': {
		address1?: string;
		address2?: string;
		businessUnitId?: number;
		city?: string;
		companyname: string;
		companytypes?: Array<string>;
		country?: string;
		email?: string;
		fax?: string;
		owners?: Array<JobDivaOwnerInput>;
		parentcompany?: string;
		phone?: string;
		salesPipeLines?: Array<JobDivaSalesPipeLineInput>;
		salespipeline?: string;
		state?: string;
		url?: string;
		userfields?: Array<JobDivaUserfieldInput>;
		zipcode?: string;
	};
	'companies.deleteCompanyNote': {
		/** Note ID */
		noteId: number;
	};
	'companies.getCompanyCurrentEmployeeList': {
		/** Company ID */
		companyid: number;
	};
	'companies.mergeCompany': {
		/** Main Company - The Company that will remain as the Primary Record */
		mainCompanyId: number;
		/** Merge Company - All Contacts and other information from the selected Company will be merged into the Main Company. */
		mergedCompanyId: number;
	};
	'companies.search': {
		address?: string;
		city?: string;
		company?: string;
		companyid?: number;
		country?: string;
		division?: string;
		fax?: string;
		maxReturned?: number;
		offset?: number;
		ownerids?: number;
		parentcompany?: string;
		phone?: string;
		salespipeline?: string;
		showall?: boolean;
		state?: string;
		types?: Array<string>;
		udfs?: Array<JobDivaSearchUserfieldInput>;
		url?: string;
		zip?: string;
	};
	'companies.update': {
		addresses?: Array<JobDivaCompanyAddressInput>;
		backgroundcheck?: boolean;
		businessUnitId?: number;
		companyid: number;
		companytypes?: Array<string>;
		discount?: number;
		discountper?: string;
		drugtest?: boolean;
		financials?: JobDivaFinancialsTypeInput;
		industries?: JobDivaIndustriesInput;
		maxsubmittals?: number;
		name?: string;
		owners?: Array<JobDivaOwnerInput>;
		parentcompanyid?: number;
		percentagediscount?: number;
		references?: boolean;
		salesPipeLines?: Array<JobDivaSalesPipeLineInput>;
		salespipeline?: string;
		securityclearance?: boolean;
		subguidelines?: string;
		udfs?: Array<JobDivaUserfieldInput>;
	};
	'contacts.addContactNoteAction': {
		/** Type Name */
		typeName: string;
	};
	'contacts.addContactToHotlist': {
		contactId: number;
		hotListid: number;
	};
	'contacts.addContactsToHotlist': {
		contactIds: Array<number>;
		hotListid: number;
	};
	'contacts.addListValuesToContactUDF': {
		udfId?: number;
		values?: Array<JobDivaUdfListValueInput>;
	};
	'contacts.create': {
		addresses?: Array<JobDivaContactAddressInput>;
		alternateemail?: string;
		assistantemail?: string;
		assistantname?: string;
		assistantphone?: string;
		assistantphoneextension?: string;
		backgroundcheck?: boolean;
		company?: string;
		department?: string;
		drugtest?: boolean;
		email?: string;
		firstname: string;
		lastname: string;
		maxsubmittals?: number;
		owners?: Array<JobDivaOwnerInput>;
		phones?: Array<JobDivaPhoneTypeInput>;
		primary?: boolean;
		references?: boolean;
		reportsto?: number;
		salesPipeLines?: Array<JobDivaSalesPipeLineInput>;
		securityclearance?: boolean;
		socialnetworks?: Array<JobDivaSocialNetworkTypeInput>;
		subguidelines?: string;
		title?: string;
		types: Array<string>;
		userfields?: Array<JobDivaUserfieldInput>;
	};
	'contacts.createContactHotlist': {
		active?: boolean;
		description?: string;
		isPrivate?: boolean;
		name: string;
		sharedWithIds?: Array<number>;
	};
	'contacts.createContactNote': {
		action?: string;
		actionDate?: string;
		actionId?: number;
		contactid: number;
		link2ACandidate?: number;
		link2AnOpenJob?: number;
		note: string;
		recruiterid?: number;
		userfields?: Array<JobDivaUserfieldInput>;
	};
	'contacts.createContacts': {
		data: Array<JobDivaCreateContactDefInput>;
	};
	'contacts.deleteContact': {
		/** contactId : Contact Id */
		contactId: number;
	};
	'contacts.deleteContactNotes': {
		/** JobDiva internal ID (s) */
		contactNoteIds: Array<number>;
	};
	'contacts.deleteContactsEmail': {
		/** JobDiva internal ID (s) */
		contactIds: Array<number>;
		/** deleteAlternateEmail */
		deleteAlternateEmail?: boolean;
	};
	'contacts.deleteListValueFromContactUDF': {
		/** Contac UDF Id */
		contactUdfId: number;
		/** UDF List Value Id(s) */
		listValueIds: Array<number>;
	};
	'contacts.deletedContactsFromHotlists': {
		/** Hotlist Id */
		hotListid: number;
	};
	'contacts.get': {
		/** contactId */
		contactId: number;
	};
	'contacts.getSocialNetworkTypes': Record<string, never>;
	'contacts.mergeContact': {
		/** Main Contact - The Contact that will remain as the Primary Record */
		mainContactId: number;
		/** Merge Contact - All the activities, notes and other information from the selected contact will be merged into Main Contact. */
		mergedContactId: number;
	};
	'contacts.quickContactProfileSearch': {
		/** Search using any of the following parameters: First Name, Last Name, Email, Alternate Email, Work Phone, Home Phone, Cell Phone, Fax, Address 1 & Address 2 */
		value: string;
		/** Maximum number of returned results */
		maxReturned?: number;
	};
	'contacts.removeContactsFromHotlist': {
		contactIds: Array<number>;
		hotListid: number;
	};
	'contacts.search': {
		address?: string;
		city?: string;
		company?: string;
		contactId?: number;
		country?: string;
		division?: string;
		email?: string;
		firstname?: string;
		lastname?: string;
		maxreturned?: number;
		offset?: number;
		ownerIds?: number;
		phone?: string;
		searchForUdfs?: Array<JobDivaSearchUserfieldInput>;
		showInactive?: boolean;
		showPrimary?: boolean;
		state?: string;
		title?: string;
		types?: Array<string>;
		zipCode?: string;
	};
	'contacts.update': {
		active?: boolean;
		addresses?: Array<JobDivaContactAddressInput>;
		alternateemail?: string;
		assistantemail?: string;
		assistantname?: string;
		assistantphone?: string;
		assistantphoneextension?: string;
		backgroundcheck?: boolean;
		companyid?: number;
		contactid: number;
		department?: string;
		drugtest?: boolean;
		email?: string;
		firstname?: string;
		lastname?: string;
		maxsubmittals?: number;
		owners?: Array<JobDivaOwnerInput>;
		phones?: Array<JobDivaPhoneTypeInput>;
		primary?: boolean;
		references?: boolean;
		reportsto?: number;
		salesPipeLines?: Array<JobDivaSalesPipeLineInput>;
		securityclearance?: boolean;
		socialnetworks?: Array<JobDivaSocialNetworkTypeInput>;
		subguidelines?: string;
		title?: string;
		types?: Array<string>;
		userfields?: Array<JobDivaUserfieldInput>;
	};
	'contacts.updateContactSNLinks': {
		id: number;
		socialnetworks: Array<JobDivaSocialNetworkTypeInput>;
	};
	'contacts.updateContacts': {
		data: Array<JobDivaUpdateContactDefInput>;
	};
	'divisions.getDivisionGroups': Record<string, never>;
	'divisions.getDivisions': Record<string, never>;
	'divisions.getJobSectors': Record<string, never>;
	'divisions.getPortals': Record<string, never>;
	'divisions.updateDivision': {
		active?: boolean;
		address1?: string;
		address2?: string;
		city?: string;
		email?: string;
		facebookURL?: string;
		fax?: string;
		id?: number;
		imageURL?: string;
		jobSectorId?: number;
		name?: string;
		phone?: string;
		portalId?: number;
		state?: string;
		url?: string;
		zipCode?: string;
	};
	'divisions.updateDivisionGroup': {
		divisions?: Array<number>;
		id?: number;
		name?: string;
	};
	'jobs.cloneJob': {
		/** jobId */
		jobId: number;
	};
	'jobs.create': {
		Userfields?: Array<JobDivaUserfieldInput>;
		address1?: string;
		address2?: string;
		attachments?: Array<JobDivaAttachmentInput>;
		backgroundcheck?: boolean;
		billratecurrency?: string;
		billrateunit?: string;
		city?: string;
		companyid?: number;
		contactfirstname?: string;
		contactlastname?: string;
		contacts?: Array<JobDivaContactRoleTypeInput>;
		countryid?: string;
		department?: string;
		description?: string;
		divisionid?: number;
		drugtest?: boolean;
		enddate?: string;
		excludedskills?: Array<JobDivaSkillInput>;
		experience?: number;
		fills?: number;
		harvest?: string;
		healthCare?: JobDivaJobHealthCareDefInput;
		hidemeandmycompany?: boolean;
		hidemyclient?: boolean;
		hidemyclientaddress?: boolean;
		jobtype?: string;
		maxbillrate?: number;
		maxpayrate?: number;
		maxsubmittals?: number;
		minbillrate?: number;
		minpayrate?: number;
		onsiteFlexibility?: number;
		openings?: number;
		optionalref?: string;
		overtime?: boolean;
		payratecurrency?: string;
		payrateunit?: string;
		priority?: string;
		reference?: boolean;
		remarks?: string;
		requireLocation?: string;
		requireMaxPayRate?: number;
		requireMinPayRate?: number;
		requirePayPer?: string;
		resumes?: number;
		securityclearance?: boolean;
		skillcountries?: Array<string>;
		skills?: Array<JobDivaSkillInput>;
		skillstates?: Array<string>;
		skillzipcode?: string;
		skillzipcodemiles?: number;
		startdate?: string;
		state?: string;
		status?: number;
		submittalDue?: string;
		submittalinstruction?: string;
		title: string;
		travel?: boolean;
		userfields?: Array<JobDivaUserfieldInput>;
		users?: Array<JobDivaUserRoleInput>;
		zipcode?: string;
	};
	'jobs.createJobNote': {
		actionDate?: string;
		candidateAction?: string;
		contactAction?: string;
		jobAction?: string;
		jobId?: number;
		link2Candidate?: number;
		link2Contact?: number;
		note: string;
		recruiterid?: number;
	};
	'jobs.deleteJobCatalog': {
		/** id */
		id: number;
	};
	'jobs.getJobCatalogs': Record<string, never>;
	'jobs.jobAgentSearch': {
		/** jobId */
		jobId: number;
		/** resumeCount */
		resumeCount: number;
		/** From Date Format(MM/dd/yyyy HH:mm:ss) */
		fromDate?: string;
	};
	'jobs.postUnpostJob': {
		jobId?: number;
		portal?: Array<JobDivaPortalInfoInput>;
	};
	'jobs.quickJobSearch': {
		/** Search using any of the following parameters: Internal JobDiva ID, JobDiva Reference Number, Optional Reference Number, Department & Title */
		value: string;
		/** Maximum number of returned results */
		maxReturned?: number;
	};
	'jobs.search': {
		city?: string;
		companyId?: number;
		companyname?: string;
		contactid?: number;
		countryId?: string;
		divisionId?: number;
		divisionIds?: Array<number>;
		experience?: number;
		ismyjob?: boolean;
		issuedatefrom?: string;
		issuedateto?: string;
		jobId?: number;
		jobdivaref?: string;
		jobtype?: Array<string>;
		maxReturned?: number;
		offset?: number;
		onlyHealthcareJob?: boolean;
		onlyMyPrimaryJobs?: boolean;
		optionalref?: string;
		portalId?: number;
		searchForUdfs?: Array<JobDivaSearchUserfieldInput>;
		showAllOpenJobs?: boolean;
		startdatefrom?: string;
		startdateto?: string;
		state?: Array<string>;
		status?: number;
		statuses?: Array<number>;
		title?: string;
		zipcode?: string;
		zipcodeRadius?: number;
	};
	'jobs.update': {
		Userfields?: Array<JobDivaUserfieldInput>;
		address1?: string;
		address2?: string;
		backgroundcheck?: boolean;
		city?: string;
		companyid?: number;
		contacts?: Array<JobDivaContactRoleTypeInput>;
		countryid?: string;
		description?: string;
		divisionid?: number;
		drugtest?: boolean;
		enddate?: string;
		excludedskills?: Array<JobDivaSkillInput>;
		experience?: number;
		fills?: number;
		harvest?: string;
		healthCare?: JobDivaJobHealthCareDefInput;
		hidemeandmycompany?: boolean;
		hidemyclient?: boolean;
		hidemyclientaddress?: boolean;
		jobid: number;
		jobtype?: string;
		maxbillrate?: number;
		maxpayrate?: number;
		maxsubmittals?: number;
		minbillrate?: number;
		minpayrate?: number;
		onsiteFlexibility?: number;
		openings?: number;
		optionalref?: string;
		overtime?: boolean;
		postingdescription?: string;
		postingtitle?: string;
		priority?: string;
		reference?: boolean;
		remarks?: string;
		resumes?: number;
		secondaryDivisionId?: number;
		securityclearance?: boolean;
		skillcountries?: Array<string>;
		skills?: Array<JobDivaSkillInput>;
		skillstates?: Array<string>;
		skillzipcode?: string;
		skillzipcodemiles?: number;
		startdate?: string;
		state?: string;
		status?: number;
		submittalDue?: string;
		submittalinstruction?: string;
		title?: string;
		travel?: boolean;
		userfields?: Array<JobDivaUserfieldInput>;
		users?: Array<JobDivaUserRoleInput>;
		zipcode?: string;
	};
	'jobs.updateJobCatalog': {
		active?: boolean;
		effective?: string;
		expires?: string;
		id?: number;
		notes?: string;
		refno?: string;
		title?: string;
	};
	'jobs.uploadJobAttachment': {
		attachmentType?: number;
		fileName?: string;
		filecontent?: string;
		jobId?: number;
		name?: string;
	};
	'leads.approveLead': {
		/** leadId */
		leadId: number;
	};
	'leads.create': {
		assignedToIds?: Array<number>;
		companyAddress1?: string;
		companyAddress2?: string;
		companyCity?: string;
		companyCountry?: string;
		companyDivisionId?: number;
		companyFax?: string;
		companyIndustry?: string;
		companyName?: string;
		companyParentCompanyName?: string;
		companyPhone?: string;
		companyState?: string;
		companyType?: string;
		companyUrl?: string;
		companyZipCode?: string;
		contactAddress1?: string;
		contactAddress2?: string;
		contactAlternateEmail?: string;
		contactCellPhone?: string;
		contactCity?: string;
		contactCompanyName?: string;
		contactContactFax?: string;
		contactCountry?: string;
		contactDepartmentName?: string;
		contactEmail?: string;
		contactFirstName?: string;
		contactHomePhone?: string;
		contactLastName?: string;
		contactState?: string;
		contactTitle?: string;
		contactType?: string;
		contactWorkPhone?: string;
		contactWorkPhoneExt?: string;
		contactZipCode?: string;
		created_by?: number;
		id?: number;
		initNote?: string;
		note?: string;
		type?: string;
	};
	'leads.deleteLead': {
		/** leadId */
		leadId: number;
	};
	'leads.get': {
		/** leadId */
		leadId: number;
	};
	'leads.rejectLead': {
		/** leadId */
		leadId: number;
	};
	'leads.undoRejectLead': {
		/** leadId */
		leadId: number;
	};
	'leads.update': {
		assignedToIds?: Array<number>;
		companyAddress1?: string;
		companyAddress2?: string;
		companyCity?: string;
		companyCountry?: string;
		companyDivisionId?: number;
		companyFax?: string;
		companyIndustry?: string;
		companyName?: string;
		companyParentCompanyName?: string;
		companyPhone?: string;
		companyState?: string;
		companyType?: string;
		companyUrl?: string;
		companyZipCode?: string;
		contactAddress1?: string;
		contactAddress2?: string;
		contactAlternateEmail?: string;
		contactCellPhone?: string;
		contactCity?: string;
		contactCompanyName?: string;
		contactContactFax?: string;
		contactCountry?: string;
		contactDepartmentName?: string;
		contactEmail?: string;
		contactFirstName?: string;
		contactHomePhone?: string;
		contactLastName?: string;
		contactState?: string;
		contactTitle?: string;
		contactType?: string;
		contactWorkPhone?: string;
		contactWorkPhoneExt?: string;
		contactZipCode?: string;
		created_by?: number;
		id?: number;
		initNote?: string;
		note?: string;
		type?: string;
	};
	'opportunities.create': {
		clientId?: number;
		closeDate?: string;
		contacts?: Array<number>;
		description?: string;
		endDate?: string;
		owners?: Array<number>;
		potentialRevenue?: number;
		potentialRevenueDuration?: string;
		priority?: number;
		ref?: string;
		stage?: number;
		startDate?: string;
		title?: string;
	};
	'reference.addListValuesToUDF': {
		udfId?: number;
		values?: Array<JobDivaUdfListValueInput>;
	};
	'reference.addResumeSource': {
		/** Source */
		source: string;
	};
	'reference.apiLimits': Record<string, never>;
	'reference.createJobApplication': {
		candidateid: number;
		dateapplied?: string;
		globalid?: string;
		jobid: number;
		resumesource?: number;
	};
	'reference.deleteListValueFromUDF': {
		/** UDF Id */
		udfId: number;
		/** UDF List Value Id(s) */
		listValueIds: Array<number>;
	};
	'reference.getCountries': Record<string, never>;
	'reference.getCountriesWithStates': Record<string, never>;
	'reference.getTimezones': Record<string, never>;
	'reference.saveEmail': {
		mimeBase64?: string;
		receivedTime?: string;
	};
	'reference.updateCoddlerStatus': {
		expenses?: boolean;
		jobs?: boolean;
		milestone?: boolean;
		name?: string;
		sow?: boolean;
		submittlas?: boolean;
		timesheets?: boolean;
	};
	'reference.updateUDFNames': { udfs: Record<string, string> };
	'reference.userfieldsList': Record<string, never>;
	'starts.cancelStart': {
		cancellationDate?: string;
		cancellationReasonId?: number;
		candidateId?: number;
		candidateStatus?:
			| 'CURRENT_EMPLOYEE'
			| 'PAST_EMPLOYEE'
			| 'DIRECT_PLACEMENT'
			| 'NONE_OF_THE_ABOVE';
		markCandidateAvailableNow?: boolean;
		notes?: string;
		startId?: number;
	};
	'starts.create': {
		agreedPayRate?: number;
		agreedPayRateCurency?: string;
		agreedPayRatePer?: string;
		billRate?: number;
		billRateCurency?: string;
		billRatePer?: string;
		candidateId?: number;
		clientContactId?: number;
		corpToCorp?: boolean;
		endDate?: string;
		enteredById?: number;
		fee?: number;
		feeType?: number;
		internalNotes?: string;
		jobId?: number;
		pimaryRecruiterId?: number;
		positionTypeId?: number;
		primarySalesId?: number;
		salaryRate?: number;
		salaryRateCurency?: string;
		salaryRatePer?: string;
		startDate?: string;
		startStatusId?: number;
		timezone?: string;
		userfields?: Array<JobDivaUserfieldInput>;
		users?: Array<JobDivaStartUserDefInput>;
	};
	'starts.createSubmittal': {
		agreedbillrate?: number;
		agreedon?: string;
		billrateCurrency?: string;
		billrateUnit?: string;
		candidateid?: number;
		corp2corp?: boolean;
		fee?: number;
		feetype?: number;
		filecontent?: string;
		filename?: string;
		internalnotes?: string;
		jobid?: number;
		payrate?: number;
		payratecurrency?: string;
		payrateunit?: string;
		positiontype?: string;
		primarysalesid?: number;
		quotedbillrate?: number;
		recruitedbyid?: number;
		salary?: number;
		status?: string;
		submit2id?: number;
		submittaldate?: string;
		textfile?: string;
		userfields?: Array<JobDivaUserfieldInput>;
	};
	'starts.search': {
		candidateemail?: string;
		candidatefirstname?: string;
		candidateid?: number;
		candidatelastname?: string;
		jobId?: number;
		jobdivaref?: string;
		maxreturned?: number;
		offset?: number;
		optionalref?: string;
		searchForUdfs?: Array<JobDivaSearchUserfieldInput>;
		startDateFrom?: string;
	};
	'starts.searchSubmittal': {
		candidatecity?: string;
		candidateemail?: string;
		candidatefirstname?: string;
		candidateid?: number;
		candidatelastname?: string;
		candidatephone?: string;
		candidatestate?: string;
		companyname?: string;
		jobid?: number;
		joboptionalref?: string;
		submittalid?: number;
	};
	'starts.setStart': {
		endDate?: string;
		internalnotes?: string;
		recruiterid?: number;
		startDate?: string;
		submittalid?: number;
		timezone:
			| '(GMT-10:00) Hawaii'
			| '(GMT-09:00) Alaska'
			| '(GMT-08:00) Tijuana, Baja California'
			| '(GMT-08:00) Pacific Time (US & Canada)'
			| '(GMT-07:00) Mountain Time (US & Canada)'
			| '(GMT-07:00) Arizona'
			| '(GMT-06:00) Central Time (US & Canada)'
			| '(GMT-05:00) Eastern Time (US & Canada)'
			| '(GMT-04:00) Atlantic Standard Time (Puerto Rico)'
			| '(GMT-04:00) Brazil'
			| '(GMT+00:00) Greenwich Mean Time : London'
			| '(GMT+00:00) Dublin, Edinburgh, Lisbon, London'
			| '(GMT+01:00) Brussels, Copenhagen, Madrid, Paris'
			| '(GMT+02:00) Beirut'
			| '(GMT+03:00) Moscow, St. Petersburg, Volgograd'
			| '(GMT+04:00) Abu Dhabi, Muscat'
			| '(GMT+05:00) Islamabad, Karachi'
			| '(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi'
			| '(GMT+06:00) Astana, Dhaka'
			| '(GMT+06:30) Yangon (Rangoon)'
			| '(GMT+07:00) Bangkok, Hanoi, Jakarta'
			| '(GMT+08:00) Beijing, Chongqing, Hong Kong, Taiwan'
			| '(GMT+08:00) Perth'
			| '(GMT+08:45) Eucla'
			| '(GMT+09:00) Osaka, Sapporo, Tokyo, Seoul'
			| '(GMT+09:30) Adelaide'
			| '(GMT+10:00) Hobart';
	};
	'starts.terminateStart': {
		candidateid?: number;
		jobId?: number;
		markasavailable?: boolean;
		markaspastemployee?: boolean;
		notes?: string;
		performancecode?: number;
		reason?: number;
		startid: number;
		terminationdate?: string;
	};
	'starts.update': {
		Userfields?: Array<JobDivaUserfieldInput>;
		billrate?: number;
		billratecurrency?: string;
		billrateunit?: string;
		endDate?: string;
		overwrite?: boolean;
		payrate?: number;
		payratecurrency?: string;
		payrateunit?: string;
		positiontype?: string;
		startDate?: string;
		startid?: number;
	};
	'starts.updateSubmittal': {
		agreedbillrate?: number;
		agreedon?: string;
		billRateCurrency?: string;
		billRateUnit?: string;
		corp2corp?: boolean;
		externalrejectdate?: string;
		fee?: number;
		feetype?: number;
		internalnotes?: string;
		internalrejectdate?: string;
		interviewdate?: string;
		payrate?: number;
		payratecurrency?: string;
		payrateunit?: string;
		quotedbillrate?: number;
		reasonId?: number;
		salary?: number;
		status?: string;
		submittalid?: number;
		timezone?: string;
		userfields?: Array<JobDivaUserfieldInput>;
	};
	'users.updateEmailSignature': {
		signature: string;
		userId: number;
	};
	'users.updateUserProfile': {
		address: string;
		addressLine2?: string;
		alternateEmail?: string;
		cell?: string;
		city: string;
		country: string;
		division?: number;
		email: string;
		fax?: string;
		firstName: string;
		homePhone?: string;
		jobTitle: string;
		lastName: string;
		phoneExt?: string;
		state: string;
		userId: number;
		workPhone: string;
		zipCode: string;
	};
	'users.updateUserUDFs': {
		overwrite: boolean;
		userId: number;
		userfields: Array<JobDivaUserfieldInput>;
	};
};

export type JobDivaOperationOutputs = {
	'activities.createOrUpdateCandidateScreener':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'activities.deleteActivity':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'activities.screenerQuestions': Array<JobDivaScreeningQuestion>;
	'activities.updateActivityStartStatus':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'applications.createWithResume':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.addCandidateNoteAction':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.addCandidatePreferredLocations':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.addCandidateReferences':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.addCandidatesToHotlist':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.addCertificationToCandidate':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.candidateApplicationsList': Array<JobDivaRecord>;
	'candidates.candidateDynamicHotlist':
		| Array<JobDivaRecord>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.candidatesApplicationsList': Array<JobDivaRecord>;
	'candidates.create':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.createCandidateHotlist':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.createCandidateNote':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.deleteCandidateNotes':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.deleteCandidateResume':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.deletedCandidatesFromHotlist':
		| Array<number>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.insertCandidateEmailMerge':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.markCandidateAsInterested': boolean;
	'candidates.pinUnPinCandidateNotes': boolean;
	'candidates.quickCandidateProfileSearch': Array<JobDivaCandidate>;
	'candidates.rejectApplicant':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.rejectInterestedCandidate':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.removeCandidatesFromHotlist':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.search':
		| Array<JobDivaCandidate>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.talentSearch':
		| Array<JobDivaRecord>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.unassignCandidateQualifications':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.undoCandidateApplicationRejection':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.undoRequirementAcceptance':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.update':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCandidateAttachment':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCandidateAttribute':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCandidateEmailCampaign':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCandidateEmailMerge':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCandidateLicenses':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCandidateQualifications':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCandidateReferences':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCandidateSNLinks':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCandidateUserfields':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateCertificationExpiry':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.updateTextingOptInOut':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.uploadCandidateAttachment':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.uploadCertificationAttachments':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.uploadLicenseAttachments':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.uploadResume':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'companies.addCompanyNote':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'companies.create':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'companies.deleteCompanyNote':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'companies.getCompanyCurrentEmployeeList': Array<JobDivaRecord>;
	'companies.mergeCompany':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'companies.search':
		| Array<JobDivaCompany>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'companies.update':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.addContactNoteAction':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.addContactToHotlist':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.addContactsToHotlist':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.addListValuesToContactUDF':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.create':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.createContactHotlist':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.createContactNote':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.createContacts':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.deleteContact':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.deleteContactNotes':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.deleteContactsEmail':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.deleteListValueFromContactUDF':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.deletedContactsFromHotlists':
		| Array<number>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.get': JobDivaContact;
	'contacts.getSocialNetworkTypes': Array<string>;
	'contacts.mergeContact':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.quickContactProfileSearch': Array<JobDivaContact>;
	'contacts.removeContactsFromHotlist':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.search':
		| Array<JobDivaContact>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.update':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.updateContactSNLinks':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.updateContacts':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'divisions.getDivisionGroups': Array<JobDivaDivisionGroup>;
	'divisions.getDivisions': Array<JobDivaDivisionInfo>;
	'divisions.getJobSectors': Record<string, string>;
	'divisions.getPortals': Record<string, string>;
	'divisions.updateDivision':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'divisions.updateDivisionGroup':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.cloneJob':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.create':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.createJobNote':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.deleteJobCatalog':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.getJobCatalogs': Array<JobDivaJobCatalog>;
	'jobs.jobAgentSearch': Array<JobDivaRecord>;
	'jobs.postUnpostJob':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.quickJobSearch': Array<JobDivaJob>;
	'jobs.search':
		| Array<JobDivaJob>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.update':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.updateJobCatalog':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'jobs.uploadJobAttachment':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'leads.approveLead':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'leads.create':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'leads.deleteLead':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'leads.get': JobDivaLeadInfo;
	'leads.rejectLead':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'leads.undoRejectLead':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'leads.update':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'opportunities.create':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'reference.addListValuesToUDF':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'reference.addResumeSource':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'reference.apiLimits': Array<JobDivaApiLimit>;
	'reference.createJobApplication':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'reference.deleteListValueFromUDF':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'reference.getCountries': Array<JobDivaCountry>;
	'reference.getCountriesWithStates': Array<JobDivaState>;
	'reference.getTimezones': Array<string>;
	'reference.saveEmail':
		| JobDivaSaveEmailResult
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'reference.updateCoddlerStatus':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'reference.updateUDFNames':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'reference.userfieldsList': Array<JobDivaUserFieldDef>;
	'starts.cancelStart':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'starts.create':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'starts.createSubmittal':
		| number
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'starts.search':
		| Array<JobDivaActivity>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'starts.searchSubmittal':
		| Array<JobDivaSubmittal>
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'starts.setStart':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'starts.terminateStart':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'starts.update':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'starts.updateSubmittal':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'users.updateEmailSignature':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'users.updateUserProfile':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
	'users.updateUserUDFs':
		| boolean
		| {
				/** JobDiva accepted the call; it answered with no body. */ success: true;
		  };
};
