// Generated from Vincere's OpenAPI spec (https://api.vincere.io/vapi.yaml,
// fetched 2026-12-11); vincere-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type VincereJsonValue =
	| null
	| boolean
	| number
	| string
	| VincereJsonValue[]
	| { [key: string]: VincereJsonValue | undefined };

export const VINCERE_OPERATION_IDS = [
	'activities.activities.create',
	'activities.activities.createStatistics',
	'activities.activities.get',
	'activities.comment.create',
	'activities.comment.createFiles',
	'activities.comment.get',
	'activities.comment.listCandidates',
	'activities.comment.listCategories',
	'activities.comment.listCompanies',
	'activities.comment.listContacts',
	'activities.comment.listFiles',
	'activities.comment.listNotifyees',
	'activities.comment.listPositions',
	'activities.comment.patch',
	'activities.meeting.create',
	'activities.meeting.createFiles',
	'activities.meeting.delete',
	'activities.meeting.get',
	'activities.meeting.listAttendees',
	'activities.meeting.listCandidates',
	'activities.meeting.listCategories',
	'activities.meeting.listCompanies',
	'activities.meeting.listContacts',
	'activities.meeting.listFiles',
	'activities.meeting.listListRange',
	'activities.meeting.listNotifyees',
	'activities.meeting.listPositions',
	'activities.meeting.update',
	'activities.meeting.updateStatus',
	'activities.search.search',
	'activities.task.create',
	'activities.task.createFiles',
	'activities.task.delete',
	'activities.task.get',
	'activities.task.listCandidates',
	'activities.task.listCategories',
	'activities.task.listCompanies',
	'activities.task.listContacts',
	'activities.task.listFiles',
	'activities.task.listFollowers',
	'activities.task.listListRange',
	'activities.task.listNotifyees',
	'activities.task.listPositions',
	'activities.task.patch',
	'activities.task.update',
	'activities.task.updateStatus',
	'applications.actions.create',
	'applications.bulk.create',
	'applications.create',
	'applications.delete',
	'applications.file.createOnboarding',
	'applications.filter.countCount',
	'applications.filter.search',
	'applications.get',
	'applications.log.listList',
	'applications.log.listListRange',
	'applications.rating.createSave',
	'applications.rating.listList',
	'applications.rejectionReasons.list',
	'applications.renewals.list',
	'applications.stage.createNextInterview',
	'applications.stage.createNextOffered',
	'applications.stage.createNextSent',
	'applications.stage.createNextShortlisted',
	'applications.stage.createReject',
	'applications.substatus.list',
	'applications.substatus.update',
	'candidates.activities.create',
	'candidates.application.countStageCount',
	'candidates.application.createStageList',
	'candidates.application.listActive',
	'candidates.applications.list',
	'candidates.applications.listStatus',
	'candidates.archive',
	'candidates.branches.list',
	'candidates.branches.update',
	'candidates.brands.list',
	'candidates.brands.update',
	'candidates.candidatesourcecontact.list',
	'candidates.candidatesourcecontact.update',
	'candidates.candidatestatus.list',
	'candidates.candidatestatus.update',
	'candidates.candidateworkingstate.list',
	'candidates.candidateworkingstate.update',
	'candidates.companylocation.list',
	'candidates.companylocation.update',
	'candidates.compliance.list',
	'candidates.compliancedata.list',
	'candidates.corefields.list',
	'candidates.corefields.update',
	'candidates.create',
	'candidates.currentlocation.list',
	'candidates.currentlocation.update',
	'candidates.customfields.list',
	'candidates.customfields.patch',
	'candidates.customfields.update',
	'candidates.desiredJobTypes.create',
	'candidates.desiredJobTypes.list',
	'candidates.desiredJobTypes.update',
	'candidates.desiredfunctionalexpertises.list',
	'candidates.desiredfunctionalexpertises.update',
	'candidates.desiredindustries.list',
	'candidates.desiredindustries.update',
	'candidates.desiredsubindustries.update',
	'candidates.document.searchFilter',
	'candidates.educationdetails.create',
	'candidates.educationdetails.list',
	'candidates.educationdetails.update',
	'candidates.emailActivity.list',
	'candidates.file.create',
	'candidates.file.createUrl',
	'candidates.file.delete',
	'candidates.file.deleteUrl',
	'candidates.file.get',
	'candidates.file.update',
	'candidates.files.list',
	'candidates.files.listCustomerPortal',
	'candidates.functionalexpertise.listSubfunctionalexpertises',
	'candidates.functionalexpertise.updateSubfunctionalexpertises',
	'candidates.functionalexpertises.list',
	'candidates.functionalexpertises.update',
	'candidates.functionalexpertises.updateSubfunctionalexpertises',
	'candidates.gdpr.listDetails',
	'candidates.gdpr.listDetailsGetBulkCandidateGdprDetails',
	'candidates.gdpr.updateDetails',
	'candidates.get',
	'candidates.getEncodeDecodeId.list',
	'candidates.hotperiod.update',
	'candidates.industries.list',
	'candidates.industries.update',
	'candidates.languageskills.list',
	'candidates.languageskills.update',
	'candidates.notes.create',
	'candidates.notes.delete',
	'candidates.notes.list',
	'candidates.notes.update',
	'candidates.owners.create',
	'candidates.owners.list',
	'candidates.owners.update',
	'candidates.personallocation.list',
	'candidates.personallocation.update',
	'candidates.photo.create',
	'candidates.placementstatus.list',
	'candidates.replace',
	'candidates.search.search',
	'candidates.subindustries.list',
	'candidates.subindustries.update',
	'candidates.update',
	'candidates.visaRestriction.update',
	'candidates.webapp.listUrl',
	'candidates.workexperiences.create',
	'candidates.workexperiences.list',
	'candidates.workexperiences.update',
	'companies.activities.create',
	'companies.branches.list',
	'companies.branches.update',
	'companies.brands.list',
	'companies.brands.update',
	'companies.companystatus.list',
	'companies.companystatus.update',
	'companies.create',
	'companies.customfields.list',
	'companies.customfields.update',
	'companies.deals.list',
	'companies.delete',
	'companies.file.create',
	'companies.file.delete',
	'companies.file.get',
	'companies.files.list',
	'companies.firstlocation.list',
	'companies.get',
	'companies.industries.list',
	'companies.industries.update',
	'companies.location.create',
	'companies.location.delete',
	'companies.location.get',
	'companies.location.update',
	'companies.locations.create',
	'companies.locations.list',
	'companies.logo.list',
	'companies.logo.update',
	'companies.search.search',
	'companies.subindustries.list',
	'companies.subindustries.update',
	'companies.update',
	'contacts.activities.create',
	'contacts.branches.list',
	'contacts.branches.update',
	'contacts.brands.list',
	'contacts.brands.update',
	'contacts.contactstatus.list',
	'contacts.contactstatus.update',
	'contacts.create',
	'contacts.customfields.list',
	'contacts.customfields.update',
	'contacts.deals.list',
	'contacts.delete',
	'contacts.emailActivity.list',
	'contacts.externalmap.update',
	'contacts.file.create',
	'contacts.file.delete',
	'contacts.file.get',
	'contacts.files.list',
	'contacts.firstlocation.update',
	'contacts.functionalexpertise.listSubfunctionalexpertises',
	'contacts.functionalexpertise.updateSubfunctionalexpertises',
	'contacts.functionalexpertises.list',
	'contacts.functionalexpertises.update',
	'contacts.functionalexpertises.updateSubfunctionalexpertises',
	'contacts.get',
	'contacts.hotperiod.update',
	'contacts.industries.list',
	'contacts.industries.update',
	'contacts.jobs.list',
	'contacts.patch',
	'contacts.personallocation.list',
	'contacts.personallocation.update',
	'contacts.photo.list',
	'contacts.photo.update',
	'contacts.search.search',
	'contacts.subindustries.list',
	'contacts.subindustries.update',
	'contacts.update',
	'contacts.webapp.listUrl',
	'contacts.worklocations.create',
	'contacts.worklocations.list',
	'contacts.worklocations.update',
	'distributionLists.contact.getUser',
	'distributionLists.contact.updateUser',
	'distributionLists.getContacts.create',
	'distributionLists.user.get',
	'distributionLists.user.listContacts',
	'emailSubscriptions.subscription.update',
	'files.converter.createHtml',
	'files.parse.create',
	'invoices.documents.list',
	'invoices.filter.countCount',
	'invoices.filter.search',
	'invoices.get',
	'invoices.info.list',
	'invoices.items.list',
	'jobs.activities.create',
	'jobs.application.countStageCount',
	'jobs.application.createStageList',
	'jobs.applications.list',
	'jobs.branches.list',
	'jobs.branches.update',
	'jobs.brands.list',
	'jobs.brands.update',
	'jobs.compensation.list',
	'jobs.compensation.update',
	'jobs.create',
	'jobs.customfields.list',
	'jobs.customfields.update',
	'jobs.file.create',
	'jobs.file.delete',
	'jobs.file.get',
	'jobs.files.list',
	'jobs.functionalexpertise.listSubfunctionalexpertises',
	'jobs.functionalexpertise.updateSubfunctionalexpertises',
	'jobs.functionalexpertises.list',
	'jobs.functionalexpertises.update',
	'jobs.functionalexpertises.updateSubfunctionalexpertises',
	'jobs.get',
	'jobs.logo.list',
	'jobs.onboarding.listRequireddocuments',
	'jobs.owners.list',
	'jobs.owners.update',
	'jobs.placements.list',
	'jobs.positionstatus.list',
	'jobs.positionstatus.update',
	'jobs.ratingskill.update',
	'jobs.ratingskills.list',
	'jobs.ratingskills.update',
	'jobs.screeningquestion.update',
	'jobs.screeningquestions.list',
	'jobs.screeningquestions.update',
	'jobs.search.search',
	'jobs.subindustries.list',
	'jobs.subindustries.update',
	'jobs.unlinkDeal.update',
	'jobs.update',
	'placements.acceptoffer.create',
	'placements.branches.list',
	'placements.branches.update',
	'placements.candidatedetail.list',
	'placements.candidatedetail.update',
	'placements.companydetail.list',
	'placements.companydetail.update',
	'placements.costofsales.list',
	'placements.costofsales.update',
	'placements.customfields.list',
	'placements.customfields.update',
	'placements.get',
	'placements.invoices.list',
	'placements.jobsite.list',
	'placements.myob.list',
	'placements.myob.update',
	'placements.otherinvoiceitems.list',
	'placements.otherinvoiceitems.update',
	'placements.placementinvoicedetail.list',
	'placements.placementinvoicedetail.update',
	'placements.profitsplits.list',
	'placements.profitsplits.update',
	'placements.rejectoffer.create',
	'placements.renewaldate.update',
	'placements.timesheet.list',
	'placements.yourcompanydetail.list',
	'placements.yourcompanydetail.update',
	'reference.list',
	'reference.listActivityCategories',
	'reference.listActivityKpis',
	'reference.listActivityMeetingRemindertimetypes',
	'reference.listActivityNames',
	'reference.listActivityTaskRemindertimetypes',
	'reference.listAmendmentReason',
	'reference.listAstutepayperiods',
	'reference.listAstuterates',
	'reference.listAstuterules',
	'reference.listBranches',
	'reference.listBrands',
	'reference.listCalculatecharges',
	'reference.listCandidateDocumenttypes',
	'reference.listCandidatefield',
	'reference.listCompanyfield',
	'reference.listCompanystages',
	'reference.listComplianceConditions',
	'reference.listComplianceStatuses',
	'reference.listConsentToKeep',
	'reference.listContactfield',
	'reference.listContactstages',
	'reference.listContractlengthtypes',
	'reference.listCountries',
	'reference.listCurrencies',
	'reference.listCustomStatusJob',
	'reference.listDealAutoUpdateStatusTypes',
	'reference.listDealForecastFeeTypes',
	'reference.listDealStatuses',
	'reference.listDealfield',
	'reference.listDivisions',
	'reference.listEducationlevels',
	'reference.listEmploymenttypes',
	'reference.listExpires',
	'reference.listExplicitConsent',
	'reference.listFeemodeltypes',
	'reference.listGenders',
	'reference.listGetContactsources',
	'reference.listGetFunctionalexpertises',
	'reference.listGetIndustries',
	'reference.listGetSubfunctionalexpertises',
	'reference.listGetSubindustries',
	'reference.listInvoicePaymentstatuses',
	'reference.listInvoiceStatuses',
	'reference.listInvoiceTypes',
	'reference.listJobstatus',
	'reference.listJobsubtypes',
	'reference.listJobtypes',
	'reference.listKpiMainentitytypes',
	'reference.listLanguagelevels',
	'reference.listLanguages',
	'reference.listLocations',
	'reference.listMaritalstatuses',
	'reference.listMeetingstatuses',
	'reference.listNationalities',
	'reference.listObtainedThrough',
	'reference.listPaycalculations',
	'reference.listPayintervals',
	'reference.listPaymethods',
	'reference.listPersonInformedHowToExerciseTheirRights',
	'reference.listPlacementfield',
	'reference.listPositionfield',
	'reference.listProfitSplitModes',
	'reference.listRelocations',
	'reference.listRequestThrough',
	'reference.listRightToRepresent',
	'reference.listSalarytypes',
	'reference.listStages',
	'reference.listStatusCandidate',
	'reference.listStatusCompany',
	'reference.listStatusContact',
	'reference.listSubfunctionalexpertises',
	'reference.listSubindustries',
	'reference.listTeams',
	'reference.listTimetypes',
	'reference.listUserDocumenttypes',
	'reports.statistics.list',
	'reports.statistics.listFilters',
	'settings.offerapproval.list',
	'talentPools.candidate.getUser',
	'talentPools.candidate.updateUser',
	'talentPools.getCandidates.create',
	'talentPools.user.get',
	'talentPools.user.listCandidates',
	'timesheets.filter.search',
	'umbrellaCompanies.get',
	'umbrellaCompanies.umbrellacompanies.list',
	'users.activities.create',
	'users.approvers.list',
	'users.exists.list',
	'users.list',
	'users.me.list',
	'users.photo.create',
	'users.search.search',
	'users.summaries.list',
	'users.summaries.listActive',
	'users.summaries.listAdministrator',
	'users.summaries.listAll',
	'visaSettings.filter.list',
	'webhooks.consumeFailedDeliveries',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.list',
	'webhooks.update',
] as const;

export type VincereOperationId = (typeof VINCERE_OPERATION_IDS)[number];

/** Sub-status ID */
export type VincereApplicationIdSubstatusPutReqInput = number;

export type VincereCandidateBranchesRequestInput = Array<number>;

export type VincereCandidateBrandsRequestInput = Array<number>;

export type VincereCandidateDesiredindustriesArrayInput = Array<{
	/** Industry id. Please refer to reference section of industry. */
	id?: number | null;
	/** The sub-industry id. Please refer to reference section of sub-industry. */
	subId?: number | null;
}>;

export type VincereCandidateDesiredindustriesIdArrayInput = Array<number>;

export type VincereCandidateDesiredjobtypesArrayInput =
	Array<VincereCandidateDesiredjobtypesRequestInput>;

/** Job Type. [Please refer to reference section of job types for possible values](#operation/getJobTypes). */
export type VincereCandidateDesiredjobtypesRequestInput =
	| 'PERMANENT'
	| 'PART_TIME'
	| 'TEMPORARY'
	| 'CONTRACT'
	| 'TEMP_TO_PERM'
	| null;

export type VincereCandidateEducationdetailsArrayInput =
	Array<VincereCandidateEducationdetailsRequestInput>;

export type VincereCandidateEducationdetailsRequestInput = {
	course?: string | null;
	degree_name?: string | null;
	department?: string | null;
	/** a description. */
	description?: string | null;
	/** Please refer to the reference section of education levels */
	education_level?: string | null;
	gpa?: string | null;
	grade?: string | null;
	/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
	graduation_date?: string | null;
	honorific?: string | null;
	honors?: string | null;
	institution_address?: string | null;
	institution_name?: string | null;
	major?: string | null;
	minor?: string | null;
	qualification?: string | null;
	school_name?: string | null;
	school_address?: string | null;
	/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
	start_date?: string | null;
	thesis?: string | null;
	training?: string | null;
	/** School Logo */
	school_logo?: string | null;
};

export type VincereCandidateFunctionalexpertisesArrayInput = Array<{
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	id?: number | null;
	/** ID of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
	subId?: number | null;
}>;

export type VincereCandidateIdApplicationStageCountPostReqInput = Array<
	| 'APPLICATION'
	| 'SHORTLISTED'
	| 'SENT'
	| 'FIRST_INTERVIEW'
	| 'SECOND_INTERVIEW'
	| 'THIRD_INTERVIEW'
	| 'FOURTH_INTERVIEW'
	| 'FIFTH_INTERVIEW'
	| 'SIXTH_INTERVIEW'
	| 'SEVENTH_INTERVIEW'
	| 'EIGHT_INTERVIEW'
	| 'NINTH_INTERVIEW'
	| 'TENTH_INTERVIEW'
	| 'ELEVENTH_INTERVIEW'
	| 'TWELFTH_INTERVIEW'
	| 'THIRTEENTH_INTERVIEW'
	| 'FOURTEENTH_INTERVIEW'
	| 'FIFTEENTH_INTERVIEW'
	| 'SIXTEENTH_INTERVIEW'
	| 'SEVENTEENTH_INTERVIEW'
	| 'EIGHTEENTH_INTERVIEW'
	| 'NINETEENTH_INTERVIEW'
	| 'LAST_INTERVIEW_ROUND'
	| 'OFFERED'
	| 'PLACED'
	| 'PLACEMENT_PERMANENT'
	| 'PLACEMENT_CONTRACT'
	| 'PLACEMENT_TEMP'
	| 'INVOICED'
	| null
>;

export type VincereCandidateIdApplicationStageListPostReqInput = Array<
	| 'APPLICATION'
	| 'SHORTLISTED'
	| 'SENT'
	| 'FIRST_INTERVIEW'
	| 'SECOND_INTERVIEW'
	| 'THIRD_INTERVIEW'
	| 'FOURTH_INTERVIEW'
	| 'FIFTH_INTERVIEW'
	| 'SIXTH_INTERVIEW'
	| 'SEVENTH_INTERVIEW'
	| 'EIGHT_INTERVIEW'
	| 'NINTH_INTERVIEW'
	| 'TENTH_INTERVIEW'
	| 'ELEVENTH_INTERVIEW'
	| 'TWELFTH_INTERVIEW'
	| 'THIRTEENTH_INTERVIEW'
	| 'FOURTEENTH_INTERVIEW'
	| 'FIFTEENTH_INTERVIEW'
	| 'SIXTEENTH_INTERVIEW'
	| 'SEVENTEENTH_INTERVIEW'
	| 'EIGHTEENTH_INTERVIEW'
	| 'NINETEENTH_INTERVIEW'
	| 'LAST_INTERVIEW_ROUND'
	| 'OFFERED'
	| 'PLACED'
	| 'PLACEMENT_PERMANENT'
	| 'PLACEMENT_CONTRACT'
	| 'PLACEMENT_TEMP'
	| 'INVOICED'
	| null
>;

export type VincereCandidateLanguageskillsArrayInput = Array<{
	/** Language code. Refer to all language codes <a href="#tag/references/paths/~1def~1languages/get">here</a> */
	code?: string | null;
	/** Language level */
	level?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'FLUENT' | 'NATIVE' | null;
}>;

export type VincereCandidateLinkFuncExpertisesRequestInput = Array<
	number | null
>;

export type VincereCandidateLinkFunctionalSubfunctionalRequestInput = Array<{
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	func_id?: number | null;
	/** List of sub-functional expertise ids. */
	sub_func_ids?: Array<number>;
}>;

export type VincereCandidateLinkIndustriesRequestInput = Array<number | null>;

export type VincereCandidateLinkSubindustriesRequestInput = Array<{
	/** Sub-industry’s parent industry id. Please refer to reference section of industry. */
	parent_id?: number | null;
	/** List of sub-industry ids. Please refer to the reference section for sub-industries for possible values. */
	ids?: Array<number>;
}>;

export type VincereCandidateOwnersArrayInput = Array<{
	/** ID of user in vincere */
	owner_id?: number | null;
	/** Name of user in vincere */
	owner_name?: string | null;
	/** Percentage of ownership. Default is 100 if this is the only one owner for candidate. */
	ownership?: number | null;
	/** True if the owner is primary. Otherwise, false. */
	primary?: boolean | null;
}>;

export type VincereCandidateWorkexperiencesArrayInput =
	Array<VincereCandidateWorkexperiencesRequestInput>;

export type VincereCandidateWorkexperiencesRequestInput = {
	/** Address of the location */
	address?: string | null;
	/** Company Name */
	company_name?: string | null;
	/** True if candidate is currently working for this company. Otherwise, it should be false. */
	current_employer?: boolean | null;
	experience_in_company?: string | null;
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	functional_expertise_id?: number | null;
	/** Industry id. Please refer to reference section of industry. */
	industry_id?: number | null;
	/** The sub-industry id. Please refer to reference section of sub-industry. */
	sub_industry_id?: number | null;
	/** Job Title */
	job_title?: string | null;
	/** ID of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
	sub_function_id?: number | null;
	/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
	work_from?: string | null;
	/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
	work_to?: string | null;
	/** Company Logo */
	company_logo?: string | null;
};

export type VincereCompanyIdBranchesPutReqInput = Array<number | null>;

export type VincereCompanyIdBrandsPutReqInput = Array<number | null>;

export type VincereCompanyIdIndustriesPutReqInput = Array<number | null>;

export type VincereCompanyIdSubindustriesPutReqInput = Array<{
	/** Industry id. Please refer to reference section of industry. */
	parent_id?: number | null;
	ids?: Array<number | null>;
}>;

export type VincereContactBranchesIdsPutInput = Array<number | null>;

export type VincereContactBrandsIdsPutInput = Array<number | null>;

export type VincereContactWorkLocInput = {
	/** ID of location in Vincere */
	id?: number | null;
	/** Location name */
	location_name?: string | null;
	/** Address of the location */
	address?: string | null;
	/** Address line 1 of the location */
	address_line1?: string | null;
	/** Address line 2 of the location */
	address_line2?: string | null;
	/** District name */
	district?: string | null;
	/** City name */
	city?: string | null;
	post_code?: string | null;
	/** Code of country */
	country_code?: string | null;
	/** Ex USA, Please refer to country reference section */
	country?: string | null;
	state?: string | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	longitude?: number | null;
	latitude?: number | null;
	company_number?: string | null;
	/** Trading name */
	trading_name?: string | null;
	/** Billing group name */
	billing_group_name?: string | null;
	/** Business number */
	business_number?: string | null;
	/** General PO number */
	general_PO_number?: string | null;
	tax_exempt?: true | false | null;
	/** Company payment term */
	company_payment_term?: string | null;
	location_types?: Array<
		| 'WORKPLACE'
		| 'MAILING_ADDRESS'
		| 'BILLING_ADDRESS'
		| 'CURRENT_ADDRESS'
		| 'PERSONAL_ADDRESS'
		| 'HEADQUARTER'
		| null
	>;
	/** Indicate this is a primary billing address */
	primary_billing_address?: boolean | null;
	/** Billing account code */
	billing_account_code?: string | null;
};

export type VincereContactWorkLocIdsInput = Array<number | null>;

/** Array of distribution list ids contain the contact.<br> If it's an empty array, the contact is removed from the distribution lists which are visible to the user described by user_id parameter. */
export type VincereDistributionlistsContactContactIdUserUserIdPutReqInput =
	Array<number | null>;

/** Functional expertise id and its sub-functional expertise ids. */
export type VincereFeIdSfeIdsInput = {
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	func_id?: number | null;
	/** List of sub functional expertise ids */
	sub_func_ids?: Array<number | null>;
};

export type VincerePlacementIdBranchesPutReqInput = Array<number>;

export type VincerePlacementIdCostofsalesPutReqInput = Array<{
	/** a description. */
	description?: string | null;
	/** This is double number */
	quantity?: number | null;
	/** This is double number */
	rate?: number | null;
	amount?: number | null;
}>;

export type VincerePlacementIdOtherinvoiceitemsPutReqInput = Array<{
	/** a description. */
	description?: string | null;
	/** This is double number */
	quantity?: number | null;
	/** This is double number */
	charge?: number | null;
}>;

export type VincerePlacementIdProfitsplitsPutReqInput = Array<{
	/** ID of an user in Vincere */
	user_id?: number | null;
	/** Mode have two value 1 or 2, all profi split placement is same mode. */
	profit_split_mode?: number | null;
	share_percentage?: number | null;
	amount?: number | null;
	/** ID of astute value when option Time Management is Astute Payroll on Job Contract */
	astute_user_id?: string | null;
}>;

export type VincerePositionIdApplicationStageCountPostReqInput = Array<
	| 'APPLICATION'
	| 'SHORTLISTED'
	| 'SENT'
	| 'FIRST_INTERVIEW'
	| 'SECOND_INTERVIEW'
	| 'THIRD_INTERVIEW'
	| 'FOURTH_INTERVIEW'
	| 'FIFTH_INTERVIEW'
	| 'SIXTH_INTERVIEW'
	| 'SEVENTH_INTERVIEW'
	| 'EIGHT_INTERVIEW'
	| 'NINTH_INTERVIEW'
	| 'TENTH_INTERVIEW'
	| 'ELEVENTH_INTERVIEW'
	| 'TWELFTH_INTERVIEW'
	| 'THIRTEENTH_INTERVIEW'
	| 'FOURTEENTH_INTERVIEW'
	| 'FIFTEENTH_INTERVIEW'
	| 'SIXTEENTH_INTERVIEW'
	| 'SEVENTEENTH_INTERVIEW'
	| 'EIGHTEENTH_INTERVIEW'
	| 'NINETEENTH_INTERVIEW'
	| 'LAST_INTERVIEW_ROUND'
	| 'OFFERED'
	| 'PLACED'
	| 'PLACEMENT_PERMANENT'
	| 'PLACEMENT_CONTRACT'
	| 'PLACEMENT_TEMP'
	| 'INVOICED'
	| null
>;

export type VincerePositionIdApplicationStageListPostReqInput = Array<
	| 'APPLICATION'
	| 'SHORTLISTED'
	| 'SENT'
	| 'FIRST_INTERVIEW'
	| 'SECOND_INTERVIEW'
	| 'THIRD_INTERVIEW'
	| 'FOURTH_INTERVIEW'
	| 'FIFTH_INTERVIEW'
	| 'SIXTH_INTERVIEW'
	| 'SEVENTH_INTERVIEW'
	| 'EIGHT_INTERVIEW'
	| 'NINTH_INTERVIEW'
	| 'TENTH_INTERVIEW'
	| 'ELEVENTH_INTERVIEW'
	| 'TWELFTH_INTERVIEW'
	| 'THIRTEENTH_INTERVIEW'
	| 'FOURTEENTH_INTERVIEW'
	| 'FIFTEENTH_INTERVIEW'
	| 'SIXTEENTH_INTERVIEW'
	| 'SEVENTEENTH_INTERVIEW'
	| 'EIGHTEENTH_INTERVIEW'
	| 'NINETEENTH_INTERVIEW'
	| 'LAST_INTERVIEW_ROUND'
	| 'OFFERED'
	| 'PLACED'
	| 'PLACEMENT_PERMANENT'
	| 'PLACEMENT_CONTRACT'
	| 'PLACEMENT_TEMP'
	| 'INVOICED'
	| null
>;

export type VincerePositionIdBranchesPutReqInput = Array<number | null>;

export type VincerePositionIdBrandsPutReqInput = Array<number | null>;

export type VincerePositionIdFunctionalexpertisesSubfunctionalexpertisesPutReqInput =
	Array<{
		/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
		func_id?: number | null;
		/** List of sub functional expertise ids */
		sub_func_ids?: Array<number | null>;
	}>;

export type VincerePositionIdOwnersPutReqInput = Array<number | null>;

export type VincerePositionIdRatingskillsPutReqInput = Array<{
	/** A skill for job */
	skill?: string | null;
}>;

export type VincerePositionIdScreeningquestionsPutReqInput = Array<{
	/** Question text */
	question?: string | null;
	/** Yes or no */
	success_answer?: 'yes' | 'no' | null;
	/** Yes or no */
	fail_answer?: 'yes' | 'no' | null;
}>;

export type VincerePositionIdSubindustriesPutReqInput = Array<{
	/** Industry id. Please refer to reference section of industry. */
	parent_id?: number | null;
	ids?: Array<number | null>;
}>;

export type VincereSubIndIdsInput = Array<{
	/** Industry id. Please refer to reference section of industry. */
	parent_id?: number | null;
	/** List of sub industry ids */
	ids?: Array<number | null>;
}>;

/** Array of talent pool ids contain the candidate.<br> If it's an empty array, the candidate is removed from the talent pools which are visible to the user described by user_id parameter. */
export type VincereTalentpoolsCandidateCandidateIdUserUserIdPutReqInput = Array<
	number | null
>;

export type VincereActivitiesIdGetRes = {
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
	/** Category of Activity. */
	category?: string | null;
	/** String representing original ID of Email, SMS, Comment, Task, Meeting, Application or Placement activity. */
	category_original_id?: string | null;
	/** Entity type. */
	entity_type?: string | null;
	/** ID */
	entity_id?: number | null;
	/** The name. */
	entity_name?: string | null;
	/** A text. */
	subject?: string | null;
	/** A text. */
	summary?: string | null;
	/** ID of an user in Vincere */
	created_by_id?: number | null;
	/** User name */
	created_by_name?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	created_date?: string | null;
	/** Email folder of Email Activity. */
	mail_label?: string | null;
	/** Email/SMS "From" field. */
	from?: string | null;
	/** Email/SMS/Placement/Application status. */
	status?: string | null;
	/** Feedback score of Comment Activity. */
	feedback_score?: number | null;
	/** Name of the Activity, which may linked to a specific KPI action. Please refer to reference section for Activity names. */
	activity_name?: string | null;
	/** Indicates if main entity of the Activity is existed in the system or not. */
	existed_entity?: boolean | null;
	to?: Array<string | null> | null;
	cc?: Array<string | null> | null;
	bcc?: Array<string | null> | null;
	/** Content or the description of a comment. */
	content?: string | null;
	/** Attachments of Activity. */
	attachments?: Array<{
		/** A text. */
		name?: string | null;
		link?: string | null;
	}> | null;
	/** A text. */
	comment_type?: string | null;
	jobs?: Array<{
		/** ID of position */
		id?: number | null;
		/** Job name */
		name?: string | null;
	}> | null;
	job_leads?: Array<{
		/** ID of position */
		id?: number | null;
		/** Job name */
		name?: string | null;
	}> | null;
	companies?: Array<{
		/** Company id */
		id?: number | null;
		/** Company Name */
		name?: string | null;
	}> | null;
	contacts?: Array<{
		/** Contact id */
		id?: number | null;
		/** Contact name */
		name?: string | null;
	}> | null;
	candidates?: Array<{
		/** Candidate id */
		id?: number | null;
		/** The name. */
		name?: string | null;
	}> | null;
	deals?: Array<{
		/** Deal ID */
		id?: number | null;
		/** Deal name */
		name?: string | null;
	}> | null;
	notifiers?: Array<{
		/** ID of an user in Vincere */
		id?: number | null;
		/** User name */
		name?: string | null;
	}> | null;
	followers?: Array<{
		/** ID of an user in Vincere */
		id?: number | null;
		/** User name */
		name?: string | null;
	}> | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	due_date?: string | null;
	task_labels?: Array<{
		/** Hex Code */
		color?: string | null;
		/** A text. */
		name?: string | null;
	}> | null;
	/** ID of an user in Vincere */
	assignee_id?: number | null;
	/** User name */
	assignee_name?: string | null;
	internal_attendees?: Array<{
		/** ID of an user in Vincere */
		id?: number | null;
		/** User name */
		name?: string | null;
	}> | null;
	external_attendees?: Array<string | null> | null;
	/** Location name */
	meeting_location?: string | null;
	/** Meeting room. */
	meeting_room?: string | null;
	/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
	stage?: string | null;
	/** Placement action. */
	placement_action?: string | null;
};

export type VincereActivitiesPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** ID of the activity: Comment, Task or Meeting. */
		id?: number | null;
		/** Category of Activity. */
		category?: string | null;
		/** String representing original ID of Email, SMS, Comment, Task, Meeting, Application or Placement activity. */
		category_original_id?: string | null;
		/** Entity type. */
		entity_type?: string | null;
		/** ID */
		entity_id?: number | null;
		/** The name. */
		entity_name?: string | null;
		/** A text. */
		subject?: string | null;
		/** A text. */
		summary?: string | null;
		/** ID of an user in Vincere */
		created_by_id?: number | null;
		/** User name */
		created_by_name?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		created_date?: string | null;
		/** Email folder of Email Activity. */
		mail_label?: string | null;
		/** Email/SMS "From" field. */
		from?: string | null;
		/** Email/SMS/Placement/Application status. */
		status?: string | null;
		/** Feedback score of Comment Activity. */
		feedback_score?: number | null;
		/** Name of the Activity, which may linked to a specific KPI action. Please refer to reference section for Activity names. */
		activity_name?: string | null;
		/** Indicates if main entity of the Activity is existed in the system or not. */
		existed_entity?: boolean | null;
		/** Tagging activity for classification and filtering purposes. Start with letter and contain only letters, numbers, hyphens and underscores (A-Z, a-z, 0-9, _, -) */
		immutable_tag?: string | null;
	}> | null;
};

export type VincereActivitiesStatisticsPostRes = {
	/** Total number of candidates associated with activities. */
	candidates?: number | null;
	/** Total number of contacts associated with activities. */
	contacts?: number | null;
	/** Total number of jobs associated with activities. */
	jobs?: number | null;
	/** Total number of companies associated with activities. */
	companies?: number | null;
	/** Total number of deals associated with activities. */
	deals?: number | null;
	/** Total number of users associated with activities. */
	users?: number | null;
	/** Total number of activities. */
	total?: number | null;
	/** Average number of activities per user. */
	average_per_user?: number | null;
};

export type VincereActivityCommentIdCandidatesGetRes =
	Array<VincereCandidateFullResponse>;

export type VincereActivityCommentIdCategoriesGetRes = Array<{
	/** Hex Code */
	background_color?: string | null;
	/** ID of the activity category in Vincere. */
	id?: number | null;
	/** Name of the activity category in Vincere. */
	label_name?: string | null;
	/** Hex Code */
	text_color?: string | null;
}>;

export type VincereActivityCommentIdCompaniesGetRes =
	Array<VincereCompanyIdGetRes>;

export type VincereActivityCommentIdContactsGetRes =
	Array<VincereContactDetail>;

export type VincereActivityCommentIdFilesGetRes = Array<{
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** External Reference id */
	external_id?: string | null;
}>;

export type VincereActivityCommentIdFilesPostRes = {
	/** Document ID. */
	id?: number | null;
};

export type VincereActivityCommentIdGetRes = {
	/** Content or the description of a comment. */
	content?: string | null;
	creator?: {
		/** Email */
		email?: string | null;
		/** Name */
		full_name?: string | null;
		/** ID of an user in Vincere */
		id?: number | null;
	} | null;
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
	/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	insert_timestamp?: string | null;
	/** The ID of the kpi action in Vincere. */
	kpi_action_id?: number | null;
	/** Entity type. */
	main_entity_type?: string | null;
	link_to?: Array<{
		/** Name of the entity. */
		name?: string | null;
		/** ID of the entity. */
		entity_id?: number | null;
		entity_type?: string | null;
	}> | null;
};

export type VincereActivityCommentIdNotifyeesGetRes = Array<{
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
}>;

export type VincereActivityCommentIdPositionsGetRes =
	Array<VincerePositionIdGetRes>;

export type VincereActivityCommentPostRes = {
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
};

export type VincereActivityMeetingIdAttendeesGetRes = Array<{
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
}>;

export type VincereActivityMeetingIdCandidatesGetRes =
	Array<VincereCandidateFullResponse>;

export type VincereActivityMeetingIdCategoriesGetRes = Array<{
	/** Hex Code */
	background_color?: string | null;
	/** ID of the activity category in Vincere. */
	id?: number | null;
	/** Name of the activity category in Vincere. */
	label_name?: string | null;
	/** Hex Code */
	text_color?: string | null;
}>;

export type VincereActivityMeetingIdCompaniesGetRes =
	Array<VincereCompanyIdGetRes>;

export type VincereActivityMeetingIdContactsGetRes =
	Array<VincereContactDetail>;

export type VincereActivityMeetingIdDeleteRes = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincereActivityMeetingIdFilesGetRes = Array<{
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** External Reference id */
	external_id?: string | null;
}>;

export type VincereActivityMeetingIdFilesPostRes = {
	/** Document ID. */
	id?: number | null;
};

export type VincereActivityMeetingIdGetRes = {
	/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
	completed?: boolean | null;
	/** Content or the description of a comment. */
	content?: string | null;
	creator?: {
		/** Email */
		email?: string | null;
		/** Name */
		full_name?: string | null;
		/** ID of an user in Vincere */
		id?: number | null;
	} | null;
	/** Use this field to set value if the main_entity_type is not a known Contact, Candidate, Job. */
	custom_name?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	due_date_start?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	due_date_end?: string | null;
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
	/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	insert_timestamp?: string | null;
	/** The ID of the kpi action in Vincere. */
	kpi_action_id?: number | null;
	/** Entity type. */
	main_entity_type?: string | null;
	/** Location name */
	meeting_location?: string | null;
	/** Meeting room. */
	meeting_room?: string | null;
	/** A comma-separated string of emails. */
	other_attendee?: string | null;
	/** Subject */
	subject?: string | null;
	assignee?: {
		/** Email */
		email?: string | null;
		/** Name */
		full_name?: string | null;
		/** ID of an user in Vincere */
		id?: number | null;
	} | null;
	link_to?: Array<{
		/** Name of the entity. */
		name?: string | null;
		/** ID of the entity. */
		entity_id?: number | null;
		entity_type?: string | null;
	}> | null;
};

export type VincereActivityMeetingIdNotifyeesGetRes = Array<{
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
}>;

export type VincereActivityMeetingIdPositionsGetRes =
	Array<VincerePositionIdGetRes>;

export type VincereActivityMeetingIdPutRes = {
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
};

export type VincereActivityMeetingIdStatusPutRes = {
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
};

export type VincereActivityMeetingListRangeGetRes =
	Array<VincereActivityMeetingIdGetRes>;

export type VincereActivityMeetingPostRes = {
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
};

export type VincereActivitySearchPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The ID of the kpi action in Vincere. */
		action_id?: number | null;
		/** This field is used to differentiate if the activity is Comment, Task or Meeting. */
		activity_type?: string | null;
		assignee?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		categories?: Array<{
			/** Hex Code */
			background_color?: string | null;
			/** ID of the activity category in Vincere. */
			id?: number | null;
			/** Name of the activity category in Vincere. */
			label_name?: string | null;
			/** Hex Code */
			text_color?: string | null;
		}> | null;
		/** Company Name */
		company_name?: string | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** First Name */
		contact_first_name?: string | null;
		/** Last Name */
		contact_last_name?: string | null;
		/** Middle Name */
		contact_middle_name?: string | null;
		/** Content or the description of a comment. */
		content?: string | null;
		creator?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		/** ID of the activity: Comment, Task or Meeting. */
		id?: number | null;
		/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		insert_timestamp?: string | null;
		/** Job Title */
		job_title?: string | null;
		/** Candidate id */
		main_candidate_id?: number | null;
		/** Company id */
		main_company_id?: number | null;
		/** Contact id */
		main_contact_id?: number | null;
		/** Entity type. */
		main_entity_type?: string | null;
		/** Job id */
		main_position_id?: number | null;
		/** Subject */
		subject?: string | null;
		/** Count. */
		attachment_count?: number | null;
	}> | null;
};

export type VincereActivityTaskIdCandidatesGetRes =
	Array<VincereCandidateFullResponse>;

export type VincereActivityTaskIdCategoriesGetRes = Array<{
	/** Hex Code */
	background_color?: string | null;
	/** ID of the activity category in Vincere. */
	id?: number | null;
	/** Name of the activity category in Vincere. */
	label_name?: string | null;
	/** Hex Code */
	text_color?: string | null;
}>;

export type VincereActivityTaskIdCompaniesGetRes =
	Array<VincereCompanyIdGetRes>;

export type VincereActivityTaskIdContactsGetRes = Array<VincereContactDetail>;

export type VincereActivityTaskIdDeleteRes = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincereActivityTaskIdFilesGetRes = Array<{
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** External Reference id */
	external_id?: string | null;
}>;

export type VincereActivityTaskIdFilesPostRes = {
	/** Document ID. */
	id?: number | null;
};

export type VincereActivityTaskIdFollowersGetRes = Array<{
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
}>;

export type VincereActivityTaskIdGetRes = {
	/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
	completed?: boolean | null;
	/** Content or the description of a comment. */
	content?: string | null;
	creator?: {
		/** Email */
		email?: string | null;
		/** Name */
		full_name?: string | null;
		/** ID of an user in Vincere */
		id?: number | null;
	} | null;
	/** Use this field to set value if the main_entity_type is not a known Contact, Candidate, Job. */
	custom_name?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	due_date_start?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	due_date_end?: string | null;
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
	/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	insert_timestamp?: string | null;
	/** The ID of the kpi action in Vincere. */
	kpi_action_id?: number | null;
	/** Entity type. */
	main_entity_type?: string | null;
	/** Subject */
	subject?: string | null;
	assignee?: {
		/** Email */
		email?: string | null;
		/** Name */
		full_name?: string | null;
		/** ID of an user in Vincere */
		id?: number | null;
	} | null;
	link_to?: Array<{
		/** Name of the entity. */
		name?: string | null;
		/** ID of the entity. */
		entity_id?: number | null;
		entity_type?: string | null;
	}> | null;
};

export type VincereActivityTaskIdNotifyeesGetRes = Array<{
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
}>;

export type VincereActivityTaskIdPositionsGetRes =
	Array<VincerePositionIdGetRes>;

export type VincereActivityTaskIdPutRes = {
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
};

export type VincereActivityTaskIdStatusPutRes = {
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
};

export type VincereActivityTaskListRangeGetRes =
	Array<VincereActivityTaskIdGetRes>;

export type VincereActivityTaskPostRes = {
	/** ID of the activity: Comment, Task or Meeting. */
	id?: number | null;
};

export type VincereApplicationActionsPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Application id */
		id?: number | null;
		/** External Reference id */
		external_id?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		/** ID of position */
		job_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		job_type?: VincereCandidateDesiredjobtypesRequest | null;
		/** The category of job. */
		job_category?: string | null;
		/** Company Name */
		company_name?: string | null;
		/** Company id */
		company_id?: number | null;
		/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
		stage?: string | null;
		/** The status of the job in the corresponding stage. */
		status?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** The date time when the candidate is added to the job. If not specified, and the application is created with stage APPLICATION, it will default to the current time. If not specified, and the application is created with stage SHORTLISTED, it will default to take the same value as… */
		application_stage_associated_date?: string | null;
		/** The date time when the candidate is shortlisted to the job. If not specified, and the application is created with stage SHORTLISTED, it will default to the current time. If not specified, and the application is created with stage SENT, it will default to take the same value as… */
		shortlisted_stage_associated_date?: string | null;
		/** The date time when the candidate's CV is sent to the company. This field is only taken into account if the application is created with stage SENT. It will default to the current time if not specified. Date time must be is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		cv_sent_stage_associated_date?: string | null;
		/** The date time when the schedule for the first interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_1_stage_associated_date?: string | null;
		/** The date time when the schedule for the second or later interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_2_plus_stage_associated_date?: string | null;
		/** The date time when the offer is created. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		offer_stage_associated_date?: string | null;
		/** The date time when the candidate is placed for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		placed_stage_associated_date?: string | null;
		/** The date time when the candidate starts working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_start_date?: string | null;
		/** The date time when the candidate ends working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_end_date?: string | null;
		/** The date time when the invoice is created for this job application. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_stage_associated_date?: string | null;
		/** The date time when the record was rejected. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		rejected_date?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		substatus?: {
			/** ID */
			id?: number | null;
			/** The name. */
			name?: string | null;
			/** Hex Code */
			color_code?: string | null;
		} | null;
		valid_move_forward_stages?: Array<string | null> | null;
		/** Number of candidate's documents shared to customer portal. */
		customer_portal_document_count?: number | null;
		/** The date time when the record was last modified. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		modified_date?: string | null;
		candidate_status?: string | null;
		/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
		candidate_status_id?: number | null;
		/** Total amount of profit */
		profit?: number | null;
		/** Formatted profit rate */
		formatted_profit?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** Placement id */
		placement_id?: number | null;
		/** The application source id. [Please refer to reference section of application source](#operation/getCandidatesources). */
		application_source_id?: number | null;
		/** ID of user in vincere */
		application_user_id?: number | null;
		/** ID of user in vincere */
		shortlisted_user_id?: number | null;
		/** URL of the offer PDF sent to candidate */
		offer_pdf_url?: string | null;
		work_address?: {
			/** ID of location in Vincere */
			id?: number | null;
			/** Location name */
			location_name?: string | null;
			/** Address of the location */
			address?: string | null;
			/** Address line 1 of the location */
			address_line1?: string | null;
			/** Address line 2 of the location */
			address_line2?: string | null;
			district_suburb?: string | null;
			town_city?: string | null;
			/** postal code */
			zip_postal_code?: string | null;
			/** Ex USA, Please refer to country reference section */
			country?: string | null;
			state?: string | null;
			/** The nearest train station */
			nearest_train_stn?: string | null;
			/** A list of the enum values separated by comma. */
			types?: string | null;
			/** Phone number */
			phone_number?: string | null;
			/** Note */
			note?: string | null;
		} | null;
		/** ID */
		action_id?: number | null;
		/** ID of an user in Vincere */
		action_user_id?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		timestamp?: string | null;
		/** Date of the first interview. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		first_interview_date?: string | null;
		/** Date of subsequent interviews. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		second_plus_interview_date?: string | null;
	}> | null;
};

export type VincereApplicationBulkPostRes = Array<{
	/** Application id */
	id?: number | null;
}>;

/** Application count */
export type VincereApplicationFilterCountPostRes = number;

export type VincereApplicationFilterPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Application id */
		id?: number | null;
		/** External Reference id */
		external_id?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		/** ID of position */
		job_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		job_type?: VincereCandidateDesiredjobtypesRequest | null;
		/** The category of job. */
		job_category?: string | null;
		/** Company Name */
		company_name?: string | null;
		/** Company id */
		company_id?: number | null;
		/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
		stage?: string | null;
		/** The status of the job in the corresponding stage. */
		status?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** The date time when the candidate is added to the job. If not specified, and the application is created with stage APPLICATION, it will default to the current time. If not specified, and the application is created with stage SHORTLISTED, it will default to take the same value as… */
		application_stage_associated_date?: string | null;
		/** The date time when the candidate is shortlisted to the job. If not specified, and the application is created with stage SHORTLISTED, it will default to the current time. If not specified, and the application is created with stage SENT, it will default to take the same value as… */
		shortlisted_stage_associated_date?: string | null;
		/** The date time when the candidate's CV is sent to the company. This field is only taken into account if the application is created with stage SENT. It will default to the current time if not specified. Date time must be is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		cv_sent_stage_associated_date?: string | null;
		/** The date time when the schedule for the first interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_1_stage_associated_date?: string | null;
		/** The date time when the schedule for the second or later interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_2_plus_stage_associated_date?: string | null;
		/** The date time when the offer is created. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		offer_stage_associated_date?: string | null;
		/** The date time when the candidate is placed for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		placed_stage_associated_date?: string | null;
		/** The date time when the candidate starts working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_start_date?: string | null;
		/** The date time when the candidate ends working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_end_date?: string | null;
		/** The date time when the invoice is created for this job application. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_stage_associated_date?: string | null;
		/** The date time when the record was rejected. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		rejected_date?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		substatus?: {
			/** ID */
			id?: number | null;
			/** The name. */
			name?: string | null;
			/** Hex Code */
			color_code?: string | null;
		} | null;
		valid_move_forward_stages?: Array<string | null> | null;
		/** Number of candidate's documents shared to customer portal. */
		customer_portal_document_count?: number | null;
		/** The date time when the record was last modified. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		modified_date?: string | null;
		/** Candidate status. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatus). */
		candidate_status?: string | null;
		/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
		candidate_status_id?: number | null;
		/** Total amount of profit */
		profit?: number | null;
		/** Formatted profit rate */
		formatted_profit?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** Placement id */
		placement_id?: number | null;
		/** The application source id. [Please refer to reference section of application source](#operation/getCandidatesources). */
		application_source_id?: number | null;
		/** ID of user in vincere */
		application_user_id?: number | null;
		/** ID of user in vincere */
		shortlisted_user_id?: number | null;
		/** URL of the offer PDF sent to candidate */
		offer_pdf_url?: string | null;
		work_address?: {
			/** ID of location in Vincere */
			id?: number | null;
			/** Location name */
			location_name?: string | null;
			/** Address of the location */
			address?: string | null;
			/** Address line 1 of the location */
			address_line1?: string | null;
			/** Address line 2 of the location */
			address_line2?: string | null;
			district_suburb?: string | null;
			town_city?: string | null;
			/** postal code */
			zip_postal_code?: string | null;
			/** Ex USA, Please refer to country reference section */
			country?: string | null;
			state?: string | null;
			/** The nearest train station */
			nearest_train_stn?: string | null;
			/** A list of the enum values separated by comma. */
			types?: string | null;
			/** Phone number */
			phone_number?: string | null;
			/** Note */
			note?: string | null;
		} | null;
		/** Date of the first interview. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		first_interview_date?: string | null;
		/** Date of subsequent interviews. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		second_plus_interview_date?: string | null;
	}> | null;
};

export type VincereApplicationIdDeleteRes = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincereApplicationIdFileOnboardingPostRes = {
	/** Document ID. */
	document_id?: number | null;
	/** Overall percentage complete of uploaded files on required onboarding documents, e.g. 66.67 (2 uploaded files on 3 required documents). */
	progress?: number | null;
};

export type VincereApplicationIdGetRes = {
	/** Application id */
	id?: number | null;
	/** External Reference id */
	external_id?: string | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** First Name */
	candidate_first_name?: string | null;
	/** Last Name */
	candidate_last_name?: string | null;
	/** Middle Name */
	candidate_middle_name?: string | null;
	/** Primary Email */
	candidate_primary_email?: string | null;
	/** ID of position */
	job_id?: number | null;
	/** Job Title */
	job_title?: string | null;
	job_type?: VincereCandidateDesiredjobtypesRequest | null;
	/** The category of job. */
	job_category?: string | null;
	/** Company Name */
	company_name?: string | null;
	/** Company id */
	company_id?: number | null;
	/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
	stage?: string | null;
	/** The status of the job in the corresponding stage. */
	status?: string | null;
	/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	registration_date?: string | null;
	/** The date time when the candidate is added to the job. If not specified, and the application is created with stage APPLICATION, it will default to the current time. If not specified, and the application is created with stage SHORTLISTED, it will default to take the same value as… */
	application_stage_associated_date?: string | null;
	/** The date time when the candidate is shortlisted to the job. If not specified, and the application is created with stage SHORTLISTED, it will default to the current time. If not specified, and the application is created with stage SENT, it will default to take the same value as… */
	shortlisted_stage_associated_date?: string | null;
	/** The date time when the candidate's CV is sent to the company. This field is only taken into account if the application is created with stage SENT. It will default to the current time if not specified. Date time must be is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	cv_sent_stage_associated_date?: string | null;
	/** The date time when the schedule for the first interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	interview_1_stage_associated_date?: string | null;
	/** The date time when the schedule for the second or later interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	interview_2_plus_stage_associated_date?: string | null;
	/** The date time when the offer is created. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	offer_stage_associated_date?: string | null;
	/** The date time when the candidate is placed for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	placed_stage_associated_date?: string | null;
	/** The date time when the candidate starts working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	work_start_date?: string | null;
	/** The date time when the candidate ends working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	work_end_date?: string | null;
	/** The date time when the invoice is created for this job application. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	invoice_stage_associated_date?: string | null;
	/** The date time when the record was rejected. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	rejected_date?: string | null;
	/** ID of an user in Vincere */
	creator_id?: number | null;
	substatus?: {
		/** ID */
		id?: number | null;
		/** The name. */
		name?: string | null;
		/** Hex Code */
		color_code?: string | null;
	} | null;
	valid_move_forward_stages?: Array<string | null> | null;
	/** Number of candidate's documents shared to customer portal. */
	customer_portal_document_count?: number | null;
	/** The date time when the record was last modified. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	modified_date?: string | null;
	/** Candidate status. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatus). */
	candidate_status?: string | null;
	/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
	candidate_status_id?: number | null;
	/** Total amount of profit */
	profit?: number | null;
	/** Formatted profit rate */
	formatted_profit?: string | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency?: string | null;
	/** Placement id */
	placement_id?: number | null;
	/** The application source id. [Please refer to reference section of application source](#operation/getCandidatesources). */
	application_source_id?: number | null;
	/** ID of user in vincere */
	application_user_id?: number | null;
	/** ID of user in vincere */
	shortlisted_user_id?: number | null;
	/** URL of the offer PDF sent to candidate */
	offer_pdf_url?: string | null;
	work_address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		/** Phone number */
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
	/** Date of the first interview. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	first_interview_date?: string | null;
	/** Date of subsequent interviews. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	second_plus_interview_date?: string | null;
};

export type VincereApplicationIdLogListGetRes = Array<{
	/** Action type of moving application is moved next stage */
	action_type?: string | null;
	/** ID of an user in Vincere */
	user_id?: number | null;
	/** User name */
	user_name?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	log_date?: string | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** ID of position */
	job_id?: number | null;
	/** Configurable stage ID */
	configurable_stage_id?: number | null;
	/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
	stage?: string | null;
	/** Configurable stage name */
	configurable_stage_name?: string | null;
}>;

export type VincereApplicationIdRatingListGetRes = {
	/** Application id */
	id?: number | null;
	candidate_rating_list?: Array<{
		/** ID */
		id?: number | null;
		/** Name of the user who rated */
		agency_consultant?: string | null;
		/** Application status code */
		stage?: number | null;
		/** Rating score */
		average_rating_score?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		rating_date?: string | null;
		/** Content of comment */
		rating_comment?: string | null;
		/** Contact id */
		contact_id?: number | null;
		/** ID of an user in Vincere */
		user_id?: number | null;
		/** Application id */
		position_candidate_id?: number | null;
		/** Share rating */
		share_rating?: number | null;
		rating_details?: Array<{
			/** ID */
			rating_id?: number | null;
			/** ID */
			skill_id?: number | null;
			/** A skill for job */
			skill?: string | null;
			/** Rating score */
			rating_score?: number | null;
		}> | null;
	}> | null;
	/** Rating score */
	overall_rating_score?: number | null;
	/** True or false */
	is_rejected_candidate?: boolean | null;
	/** True or false */
	has_questions?: boolean | null;
};

export type VincereApplicationIdRatingSavePostRes = {
	/** Application id */
	id?: number | null;
	candidate_rating_list?: Array<{
		/** ID */
		id?: number | null;
		/** Name of the user who rated */
		agency_consultant?: string | null;
		/** Application status code */
		stage?: number | null;
		/** Rating score */
		average_rating_score?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		rating_date?: string | null;
		/** Content of comment */
		rating_comment?: string | null;
		/** Contact id */
		contact_id?: number | null;
		/** ID of an user in Vincere */
		user_id?: number | null;
		/** Application id */
		position_candidate_id?: number | null;
		/** Share rating */
		share_rating?: number | null;
		rating_details?: Array<{
			/** ID */
			rating_id?: number | null;
			/** ID */
			skill_id?: number | null;
			/** A skill for job */
			skill?: string | null;
			/** Rating score */
			rating_score?: number | null;
		}> | null;
	}> | null;
	/** Rating score */
	overall_rating_score?: number | null;
	/** True or false */
	is_rejected_candidate?: boolean | null;
	/** True or false */
	has_questions?: boolean | null;
};

export type VincereApplicationIdRenewalsGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Placement id */
		placement_id?: number | null;
		renewal_no?: number | null;
		/** Status id */
		status_id?: number | null;
		/** Status name */
		status_name?: string | null;
		/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date?: string | null;
		/** Placement end date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		end_date?: string | null;
		/** Placement effective date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		effective_date?: string | null;
		/** Amendment reason id. [Please refer to the list for the reason values.](#operation/getAmendmentReasons) */
		amendment_reason_id?: number | null;
		/** Is latest renewal placement */
		is_latest?: number | null;
	}> | null;
};

export type VincereApplicationIdStageNextInterviewPostRes = {
	/** Application id */
	id?: number | null;
};

export type VincereApplicationIdStageNextOfferedPostRes = {
	/** Application id */
	id?: number | null;
};

export type VincereApplicationIdStageNextSentPostRes = {
	/** Application id */
	id?: number | null;
};

export type VincereApplicationIdStageNextShortlistedPostRes = {
	/** Application id */
	id?: number | null;
};

export type VincereApplicationIdStageRejectPostRes = {
	/** Application id */
	id?: number | null;
};

export type VincereApplicationIdSubstatusPutRes = {
	/** Application id */
	id?: number | null;
};

export type VincereApplicationLogListRangeGetRes = Array<{
	/** Action type of moving application is moved next stage */
	action_type?: string | null;
	/** ID of an user in Vincere */
	user_id?: number | null;
	/** User name */
	user_name?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	log_date?: string | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** ID of position */
	job_id?: number | null;
	/** Configurable stage ID */
	configurable_stage_id?: number | null;
	/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
	stage?: string | null;
	/** Configurable stage name */
	configurable_stage_name?: string | null;
}>;

export type VincereApplicationPostRes = {
	/** Application id */
	id?: number | null;
};

export type VincereApplicationRejectionReasonsGetRes = Array<{
	/** ID */
	id?: number | null;
	/** Reason */
	reason?: string | null;
	/** ID of an user in Vincere */
	createdBy?: number | null;
}>;

export type VincereApplicationSubstatusGetRes = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
	/** Hex Code */
	color_code?: string | null;
}>;

export type VincereCandidateActivitiesPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The ID of the kpi action in Vincere. */
		action_id?: number | null;
		/** This field is used to differentiate if the activity is Comment, Task or Meeting. */
		activity_type?: string | null;
		assignee?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		categories?: Array<{
			/** Hex Code */
			background_color?: string | null;
			/** ID of the activity category in Vincere. */
			id?: number | null;
			/** Name of the activity category in Vincere. */
			label_name?: string | null;
			/** Hex Code */
			text_color?: string | null;
		}> | null;
		/** Company Name */
		company_name?: string | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** First Name */
		contact_first_name?: string | null;
		/** Last Name */
		contact_last_name?: string | null;
		/** Middle Name */
		contact_middle_name?: string | null;
		/** Content or the description of a comment. */
		content?: string | null;
		creator?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		/** ID of the activity: Comment, Task or Meeting. */
		id?: number | null;
		/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		insert_timestamp?: string | null;
		/** Job Title */
		job_title?: string | null;
		/** Candidate id */
		main_candidate_id?: number | null;
		/** Company id */
		main_company_id?: number | null;
		/** Contact id */
		main_contact_id?: number | null;
		/** Entity type. */
		main_entity_type?: string | null;
		/** Job id */
		main_position_id?: number | null;
		/** Subject */
		subject?: string | null;
		/** Count. */
		attachment_count?: number | null;
	}> | null;
};

export type VincereCandidateBranchesResponse = Array<{
	/** The id of branch. Please see reference list for branch */
	id?: number | null;
	/** Branch name */
	name?: string | null;
}>;

export type VincereCandidateBrandsResponse = Array<{
	/** The id of brand. Please see reference list for brand */
	id?: number | null;
	/** Brand name */
	name?: string | null;
}>;

export type VincereCandidateComplianceSettingResponse = {
	content?: {
		/** elements in compliance setting */
		layouts?: Array<{
			/** Label of element */
			label?: string | null;
			/** Index */
			index?: number | null;
			/** Entity of objects */
			entity?: string | null;
			/** Tab_id of tab on layout setting */
			tab_id?: number | null;
			layout_elements?: Array<{
				/** field element in compliance setting */
				field?: {
					/** Position x */
					x?: number | null;
					/** Position y */
					y?: number | null;
					/** Element width */
					w?: number | null;
					/** Element height */
					h?: number | null;
					/** Required field */
					required?: boolean | null;
					/** Label of element */
					label?: string | null;
					/** Category of fields */
					category?: string | null;
					/** Category of core fields */
					category_core?: string | null;
					/** Status of field edit or none edit */
					editable?: boolean | null;
					/** Entity of objects */
					entity?: string | null;
					/** ID of custom field */
					configurable_form_field_id?: number | null;
					/** ID of core field */
					core_field_id?: number | null;
					/** Type of field */
					layout_field_type?: string | null;
					/** Code of label of element */
					label_language_code?: string | null;
					/** Parent ID */
					parent_id?: number | null;
					/** ID of sud heading for layout */
					sub_heading_id?: number | null;
					/** Key of element of custom field */
					field_key?: string | null;
					/** Key of element of core field */
					field_key_core?: string | null;
					/** Support suggestion */
					suggestion_needed?: boolean | null;
				} | null;
				children?: Array<{
					/** Position x */
					x?: number | null;
					/** Position y */
					y?: number | null;
					/** Element width */
					w?: number | null;
					/** Element height */
					h?: number | null;
					/** Required field */
					required?: boolean | null;
					/** Label of element */
					label?: string | null;
					/** Category of fields */
					category?: string | null;
					/** Category of core fields */
					category_core?: string | null;
					/** Status of field edit or none edit */
					editable?: boolean | null;
					/** Entity of objects */
					entity?: string | null;
					/** ID of custom field */
					configurable_form_field_id?: number | null;
					/** ID of core field */
					core_field_id?: number | null;
					/** Type of field */
					layout_field_type?: string | null;
					/** Code of label of element */
					label_language_code?: string | null;
					/** Parent ID */
					parent_id?: number | null;
					/** ID of sud heading for layout */
					sub_heading_id?: number | null;
					/** Key of element of custom field */
					field_key?: string | null;
					/** Key of element of core field */
					field_key_core?: string | null;
					/** Support suggestion */
					suggestion_needed?: boolean | null;
				}> | null;
			}> | null;
			layout_core_elements?: Array<{
				/** field element in compliance setting */
				field?: {
					/** Position x */
					x?: number | null;
					/** Position y */
					y?: number | null;
					/** Element width */
					w?: number | null;
					/** Element height */
					h?: number | null;
					/** Required field */
					required?: boolean | null;
					/** Label of element */
					label?: string | null;
					/** Category of fields */
					category?: string | null;
					/** Category of core fields */
					category_core?: string | null;
					/** Status of field edit or none edit */
					editable?: boolean | null;
					/** Entity of objects */
					entity?: string | null;
					/** ID of custom field */
					configurable_form_field_id?: number | null;
					/** ID of core field */
					core_field_id?: number | null;
					/** Type of field */
					layout_field_type?: string | null;
					/** Code of label of element */
					label_language_code?: string | null;
					/** Parent ID */
					parent_id?: number | null;
					/** ID of sud heading for layout */
					sub_heading_id?: number | null;
					/** Key of element of custom field */
					field_key?: string | null;
					/** Key of element of core field */
					field_key_core?: string | null;
					/** Support suggestion */
					suggestion_needed?: boolean | null;
				} | null;
				children?: Array<{
					/** Position x */
					x?: number | null;
					/** Position y */
					y?: number | null;
					/** Element width */
					w?: number | null;
					/** Element height */
					h?: number | null;
					/** Required field */
					required?: boolean | null;
					/** Label of element */
					label?: string | null;
					/** Category of fields */
					category?: string | null;
					/** Category of core fields */
					category_core?: string | null;
					/** Status of field edit or none edit */
					editable?: boolean | null;
					/** Entity of objects */
					entity?: string | null;
					/** ID of custom field */
					configurable_form_field_id?: number | null;
					/** ID of core field */
					core_field_id?: number | null;
					/** Type of field */
					layout_field_type?: string | null;
					/** Code of label of element */
					label_language_code?: string | null;
					/** Parent ID */
					parent_id?: number | null;
					/** ID of sud heading for layout */
					sub_heading_id?: number | null;
					/** Key of element of custom field */
					field_key?: string | null;
					/** Key of element of core field */
					field_key_core?: string | null;
					/** Support suggestion */
					suggestion_needed?: boolean | null;
				}> | null;
			}> | null;
		}> | null;
		/** Sample of suggestion */
		suggestions?: Array<{
			/** Key of suggestion */
			key?: string | null;
			/** Value of suggestion */
			value?: string | null;
		}> | null;
		/** Data of custom fields */
		data?: {
			/** Candidate id */
			id?: number | null;
			dynamicData?: {
				/** ID of custom fields and value of candidate */
				'1767'?: string | null;
			} | null;
			/** Data of custom fields */
			dynamic_tables?: {
				/** ID of table */
				'1672'?: {
					/** row of objects */
					rows?: Array<{
						/** entity of object */
						type?: string | null;
						/** ID of custom field */
						id?: number | null;
						/** data of assigned to custom field */
						data?: string | null;
						/** index of item in list */
						index?: number | null;
						/** entity_id of entity, this case be id of candidate */
						entity_id?: number | null;
						/** parent id, this case id of table to contain custom fields */
						parent_id?: number | null;
						/** ID of suggest custom field */
						children_id?: number | null;
					}> | null;
				} | null;
			} | null;
		} | null;
		/** Code of country */
		country_code?: string | null;
	} | null;
};

export type VincereCandidateCoreFieldsResponse = Array<{
	/** The name of the core field in Vincere. Please refer to the reference section for core field. */
	field_name?: string | null;
	/** Field type. */
	type?: string | null;
	/** This property is taken into account if the core field is all of type (TEXT_BOX, TEXT_AREA, MULTIPLE_SELECTION ...) */
	field_value?: string | null;
	field_id?: number | null;
}>;

export type VincereCandidateCustomFieldsResponse = Array<{
	/** The unique key to identify the custom field in Vincere */
	key?: string | null;
	/** Field type. */
	type?: string | null;
	/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
	date_value?: string | null;
	element_value_groups?: Array<
		Array<{
			/** The unique key to identify the custom field in Vincere */
			key?: string | null;
			/** Field type. */
			type?: string | null;
			/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
			date_value?: string | null;
			/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
			field_value?: string | null;
			/** Please use field_values instead. */
			field_value_ids?: Array<number | null> | null;
			/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
			field_values?: Array<number | null> | null;
		}>
	> | null;
	/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
	field_value?: string | null;
	/** Please use field_values instead. */
	field_value_ids?: Array<number | null> | null;
	/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
	field_values?: Array<number | null> | null;
}>;

export type VincereCandidateDesiredindustriesArray = Array<{
	/** Industry id. Please refer to reference section of industry. */
	id?: number | null;
	/** The sub-industry id. Please refer to reference section of sub-industry. */
	subId?: number | null;
}>;

export type VincereCandidateDesiredjobtypesArray =
	Array<VincereCandidateDesiredjobtypesRequest>;

/** Job Type. [Please refer to reference section of job types for possible values](#operation/getJobTypes). */
export type VincereCandidateDesiredjobtypesRequest = string | null;

export type VincereCandidateDocumentFilterPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Document type ID. */
		document_type_id?: number | null;
		/** External Reference id */
		external_id?: string | null;
		/** Name of the document. */
		file_name?: string | null;
		/** Document ID. */
		id?: number | null;
		/** If true, this new document will be set as original CV. */
		original_cv?: boolean | null;
		/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
		url?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		uploaded_date?: string | null;
		/** The compliance status id. */
		compliance_status_id?: number | null;
		/** The compliance status id. */
		compliance_condition_id?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		expiry_date?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		issued_date?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
	}> | null;
};

export type VincereCandidateEducationdetailsArray =
	Array<VincereCandidateEducationdetailsRequest>;

export type VincereCandidateEducationdetailsRequest = {
	course?: string | null;
	degree_name?: string | null;
	department?: string | null;
	/** a description. */
	description?: string | null;
	/** Please refer to the reference section of education levels */
	education_level?: string | null;
	gpa?: string | null;
	grade?: string | null;
	/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
	graduation_date?: string | null;
	honorific?: string | null;
	honors?: string | null;
	institution_address?: string | null;
	institution_name?: string | null;
	major?: string | null;
	minor?: string | null;
	qualification?: string | null;
	school_name?: string | null;
	school_address?: string | null;
	/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
	start_date?: string | null;
	thesis?: string | null;
	training?: string | null;
	/** School Logo */
	school_logo?: string | null;
};

export type VincereCandidateEmailActivityResponse = {
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_received_email_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_sent_email_date?: string | null;
};

export type VincereCandidateEncodeOrDecodeIdResponse = {
	/** Based on input this will be decoded or encoded result */
	content?: string | null;
};

export type VincereCandidateFullResponse = {
	/** Affiliations */
	affiliations?: string | null;
	/** The candidate availability for job application. */
	availability?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	availability_start?: string | null;
	/** ID of candidate source in Vincere. [Please refer to the reference section for candidate source](#get-/candidatesources). */
	candidate_source_id?: number | null;
	/** Candidate source in Vincere. [Please refer to the reference section for candidate source](#get-/candidatesources). */
	candidate_source_name?: string | null;
	/** Job Title */
	job_title?: string | null;
	/** The number of previous employers */
	company_count?: number | null;
	/** Company Name */
	company_name?: string | null;
	company_number?: string | null;
	/** Contract Interval. */
	contract_interval?: string | null;
	/** Pay rate */
	contract_rate?: number | null;
	/** Please refer to reference section of countries */
	country_of_domicile?: string | null;
	/** ID of an user in Vincere */
	creator_id?: number | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency_type?: string | null;
	/** Amount of money */
	current_bonus?: number | null;
	/** Amount of money */
	current_salary?: number | null;
	/** Date of Birth. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	date_of_birth?: string | null;
	/** Amount of money */
	desired_bonus?: number | null;
	/** Pay rate */
	desired_contract_rate?: number | null;
	/** Amount of money */
	desired_salary?: number | null;
	/** Amount of money */
	desired_salary_monthly?: number | null;
	/** Driving License Number */
	driving_license_number?: string | null;
	/** Driving License Type */
	driving_license_type?: string | null;
	/** Education Summary */
	education_summary?: string | null;
	/** Email */
	email?: string | null;
	/** Employment Type. Please refer to reference section of employment type for possible values. */
	employment_type?: string | null;
	/** Experience */
	experience?: string | null;
	/** External Reference id */
	external_id?: string | null;
	/** Emergency Name */
	emergency_name?: string | null;
	/** Emergency Phone */
	emergency_phone?: string | null;
	/** Emergency Relationship */
	emergency_relationship?: string | null;
	/** Emergency Email */
	emergency_email?: string | null;
	/** Facebook Url */
	facebook?: string | null;
	/** First Name */
	first_name?: string | null;
	/** First Name Kana */
	first_name_kana?: string | null;
	/** Gender */
	gender?: string | null;
	/** accepted gender title. Expected values are: Mr., Mrs., Ms., Miss., Dr., Captain */
	gender_title?: string | null;
	/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
	highest_job_application_stage?: string | null;
	/** Home phone */
	home_phone?: string | null;
	/** Candidate id */
	id?: number | null;
	/** IELTS Score */
	ielts_score?: number | null;
	/** Keywords. Multiple keywords should be separated by commas */
	keyword?: string | null;
	/** Last Name */
	last_name?: string | null;
	/** Last Name Kana */
	last_name_kana?: string | null;
	/** Contact id */
	linked_contact_id?: number | null;
	/** LinkedIn Url */
	linked_in?: string | null;
	/** Marital Status. Please refer to reference section for Marital Status */
	marital_status?: string | null;
	/** Please refer to reference section of meetingstatuses. */
	met_status?: string | null;
	/** Middle Name */
	middle_name?: string | null;
	/** Middle Name Kana */
	middle_name_kana?: string | null;
	/** Mobile */
	mobile?: string | null;
	/** Nationality. Please refer to reference section for nationality */
	nationality?: string | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	/** Note */
	note?: string | null;
	/** ID of an user in Vincere */
	note_by?: number | null;
	/** Date Time for last modification of the note. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	note_on?: string | null;
	/** Notice period (in days) */
	notice_days?: number | null;
	/** Objective */
	objective?: string | null;
	/** Other benefits */
	other_benefits?: string | null;
	/** Candidate payment type, including PAYG, PAYE or LTD_CO (Ltd Co. or corporation) */
	payment_type?: string | null;
	/** Candidate payslip email. It's unique. */
	payslip_email?: string | null;
	/** Passport Number */
	passport_no?: string | null;
	/** Personal Statements */
	personal_statements?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Phone number */
	photo_url?: string | null;
	/** Place of Birth */
	place_of_birth?: string | null;
	/** Please refer to reference section of languages */
	preferred_language?: string | null;
	/** Rate */
	present_salary_rate?: number | null;
	/** Publications */
	publications?: string | null;
	/** Reference */
	reference?: string | null;
	/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	registration_date?: string | null;
	relocate?: boolean | null;
	/** Number of months per year */
	salary_months_per_year?: number | null;
	/** Salary type */
	salary_type?: string | null;
	/** A skill for job */
	skills?: string | null;
	/** Skype */
	skype?: string | null;
	/** Statements */
	statements?: string | null;
	/** Summary */
	summary?: string | null;
	/** TOEIC Score */
	toeic_score?: number | null;
	/** Total gross compensation per year */
	total_gross?: number | null;
	/** Twitter Url */
	twitter?: string | null;
	/** Variant */
	variant?: string | null;
	visa_note?: string | null;
	visa_number?: string | null;
	/** Visa renewal Date Time for the job. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	visa_renewal_date?: string | null;
	visa_status?: string | null;
	visa_type?: string | null;
	/** Website */
	website?: string | null;
	/** Work Email */
	work_email?: string | null;
	/** Work Phone */
	work_phone?: string | null;
	/** Xing Url */
	xing?: string | null;
	/** Last update date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	updated_timestamp?: string | null;
	/** Nickname (or preferred name) */
	nickname?: string | null;
	/** That "true" is subscribed, "false" is unsubscribed */
	email_subscribed?: boolean | null;
	/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
	status_id?: number | null;
	candidate_company_address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		/** Phone number */
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
	candidate_current_address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		/** Phone number */
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
	candidate_company_email?: string | null;
	candidate_representative_name?: string | null;
	/** Company bank name. */
	company_bank_name?: string | null;
	/** Company bank branch. */
	company_bank_branch?: string | null;
	/** Company bank account number. */
	company_bank_account_number?: string | null;
	/** Company bank account name. */
	company_bank_account_name?: string | null;
	/** Company bank account swift code. */
	company_bank_account_swift_code?: string | null;
	/** Company bank sort code. */
	company_bank_sort_code?: string | null;
	/** Company BSB number. */
	company_bsb_number?: string | null;
	/** Company default sale tax. */
	company_default_sale_tax_id?: number | null;
	/** Company default sale tax rate. */
	company_default_sale_tax_rate?: string | null;
	/** Company default sale tax number. */
	company_default_sale_tax_number?: string | null;
	/** Company default sale tax registered. */
	company_sale_tax_registered?: number | null;
	/** Company default payment terms. */
	candidate_company_default_payment_terms?: number | null;
	/** ID of umbrella company in Vincere */
	umbrella_company_id?: number | null;
	/** FastTrack360 Candidate Fields */
	ft_candidate?: {
		/** FastTrack360 Candidate's Office Code */
		office_code?: string | null;
		/** FastTrack360 Candidate's Status */
		status?: string | null;
		/** FastTrack360 Candidate's Skill Group */
		skill_group?: string | null;
		/** FastTrack360 Candidate's Position */
		position?: string | null;
	} | null;
	/** returns the URL of the availability page */
	availability_url?: string | null;
	/** Indicate the date when this candidate was deleted/archived in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	archived_timestamp?: string | null;
	/** Indicate the reason for deleting/archiving this candidate */
	archived_reason?: string | null;
	/** Indicate the user who deleted this candidate */
	archived_by?: number | null;
	/** Indicate if the candidate has CV or not. */
	cv_exists?: boolean | null;
	/** Indicate the expiry date of the CV. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	cv_expiry_date?: string | null;
	/** Last Activity Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
	last_activity_date?: string | null;
	/** Compliance status of the candidate. `1` means compliant, `0` means non-compliant. Defaults to `1` when omitted on creation. When the Candidate Compliance setting is enabled, a non-compliant candidate cannot be offered or placed. */
	compliance?: number | null;
};

export type VincereCandidateFuncExpertisesArrayResponse = Array<{
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	id?: number | null;
	/** Functional expertise name */
	name?: string | null;
}>;

export type VincereCandidateFunctionalexpertisesArray = Array<{
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	id?: number | null;
	/** ID of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
	subId?: number | null;
}>;

export type VincereCandidateGdprDetailsBulkResponse =
	Array<VincereCandidateGdprDetailsResponse>;

export type VincereCandidateGdprDetailsResponse = {
	consent_to_keep?: {
		/** Consent to keep status */
		consent_to_keep?: string | null;
		/** Explicit consent */
		explicit_consent?: string | null;
		/** Person informed how to exercise their rights */
		person_informed_how_to_exercise_their_rights?: string | null;
		/** Request through */
		request_through?: string | null;
		/** Request through date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when request_through is not null */
		request_through_date?: string | null;
		/** Obtained through */
		obtained_through?: string | null;
		/** Obtained through date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when obtained_through is not null */
		obtained_through_date?: string | null;
		/** ID of users in system. Who's sent consent request to candidate. */
		obtained_by?: number | null;
		/** Expires */
		expires?: string | null;
		/** Expires date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when expires is YES */
		expires_date?: string | null;
	} | null;
	right_to_represent?: {
		/** Right to represent status */
		right_to_represent?: string | null;
		/** Request through */
		request_through?: string | null;
		/** Request through date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when request_through is not null */
		request_through_date?: string | null;
		/** Obtained through */
		obtained_through?: string | null;
		/** Obtained through date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when obtained_through is not null */
		obtained_through_date?: string | null;
		/** ID of users in system. Who's sent consent request to candidate. */
		obtained_by?: number | null;
		/** Expires */
		expires?: string | null;
		/** Expires date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when expires is YES */
		expires_date?: string | null;
		/** Note */
		note?: string | null;
	} | null;
};

/** Application count */
export type VincereCandidateIdApplicationStageCountPostRes = number;

export type VincereCandidateIdApplicationStageListPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Application id */
		id?: number | null;
		/** External Reference id */
		external_id?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		/** ID of position */
		job_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		job_type?: VincereCandidateDesiredjobtypesRequest | null;
		/** The category of job. */
		job_category?: string | null;
		/** Company Name */
		company_name?: string | null;
		/** Company id */
		company_id?: number | null;
		/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
		stage?: string | null;
		/** The status of the job in the corresponding stage. */
		status?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** The date time when the candidate is added to the job. If not specified, and the application is created with stage APPLICATION, it will default to the current time. If not specified, and the application is created with stage SHORTLISTED, it will default to take the same value as… */
		application_stage_associated_date?: string | null;
		/** The date time when the candidate is shortlisted to the job. If not specified, and the application is created with stage SHORTLISTED, it will default to the current time. If not specified, and the application is created with stage SENT, it will default to take the same value as… */
		shortlisted_stage_associated_date?: string | null;
		/** The date time when the candidate's CV is sent to the company. This field is only taken into account if the application is created with stage SENT. It will default to the current time if not specified. Date time must be is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		cv_sent_stage_associated_date?: string | null;
		/** The date time when the schedule for the first interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_1_stage_associated_date?: string | null;
		/** The date time when the schedule for the second or later interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_2_plus_stage_associated_date?: string | null;
		/** The date time when the offer is created. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		offer_stage_associated_date?: string | null;
		/** The date time when the candidate is placed for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		placed_stage_associated_date?: string | null;
		/** The date time when the candidate starts working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_start_date?: string | null;
		/** The date time when the candidate ends working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_end_date?: string | null;
		/** The date time when the invoice is created for this job application. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_stage_associated_date?: string | null;
		/** The date time when the record was rejected. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		rejected_date?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		substatus?: {
			/** ID */
			id?: number | null;
			/** The name. */
			name?: string | null;
			/** Hex Code */
			color_code?: string | null;
		} | null;
		valid_move_forward_stages?: Array<string | null> | null;
		/** Number of candidate's documents shared to customer portal. */
		customer_portal_document_count?: number | null;
		/** The date time when the record was last modified. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		modified_date?: string | null;
		candidate_status?: string | null;
		/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
		candidate_status_id?: number | null;
		/** Total amount of profit */
		profit?: number | null;
		/** Formatted profit rate */
		formatted_profit?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** Placement id */
		placement_id?: number | null;
		/** The application source id. [Please refer to reference section of application source](#operation/getCandidatesources). */
		application_source_id?: number | null;
		/** ID of user in vincere */
		application_user_id?: number | null;
		/** ID of user in vincere */
		shortlisted_user_id?: number | null;
		/** URL of the offer PDF sent to candidate */
		offer_pdf_url?: string | null;
		work_address?: {
			/** ID of location in Vincere */
			id?: number | null;
			/** Location name */
			location_name?: string | null;
			/** Address of the location */
			address?: string | null;
			/** Address line 1 of the location */
			address_line1?: string | null;
			/** Address line 2 of the location */
			address_line2?: string | null;
			district_suburb?: string | null;
			town_city?: string | null;
			/** postal code */
			zip_postal_code?: string | null;
			/** Ex USA, Please refer to country reference section */
			country?: string | null;
			state?: string | null;
			/** The nearest train station */
			nearest_train_stn?: string | null;
			/** A list of the enum values separated by comma. */
			types?: string | null;
			/** Phone number */
			phone_number?: string | null;
			/** Note */
			note?: string | null;
		} | null;
		/** Date of the first interview. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		first_interview_date?: string | null;
		/** Date of subsequent interviews. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		second_plus_interview_date?: string | null;
	}> | null;
};

export type VincereCandidateIdApplicationsGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Application id */
		id?: number | null;
		/** External Reference id */
		external_id?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		/** ID of position */
		job_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		job_type?: VincereCandidateDesiredjobtypesRequest | null;
		/** The category of job. */
		job_category?: string | null;
		/** Company Name */
		company_name?: string | null;
		/** Company id */
		company_id?: number | null;
		/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
		stage?: string | null;
		/** The status of the job in the corresponding stage. */
		status?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** The date time when the candidate is added to the job. If not specified, and the application is created with stage APPLICATION, it will default to the current time. If not specified, and the application is created with stage SHORTLISTED, it will default to take the same value as… */
		application_stage_associated_date?: string | null;
		/** The date time when the candidate is shortlisted to the job. If not specified, and the application is created with stage SHORTLISTED, it will default to the current time. If not specified, and the application is created with stage SENT, it will default to take the same value as… */
		shortlisted_stage_associated_date?: string | null;
		/** The date time when the candidate's CV is sent to the company. This field is only taken into account if the application is created with stage SENT. It will default to the current time if not specified. Date time must be is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		cv_sent_stage_associated_date?: string | null;
		/** The date time when the schedule for the first interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_1_stage_associated_date?: string | null;
		/** The date time when the schedule for the second or later interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_2_plus_stage_associated_date?: string | null;
		/** The date time when the offer is created. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		offer_stage_associated_date?: string | null;
		/** The date time when the candidate is placed for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		placed_stage_associated_date?: string | null;
		/** The date time when the candidate starts working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_start_date?: string | null;
		/** The date time when the candidate ends working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_end_date?: string | null;
		/** The date time when the invoice is created for this job application. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_stage_associated_date?: string | null;
		/** The date time when the record was rejected. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		rejected_date?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		substatus?: {
			/** ID */
			id?: number | null;
			/** The name. */
			name?: string | null;
			/** Hex Code */
			color_code?: string | null;
		} | null;
		valid_move_forward_stages?: Array<string | null> | null;
		/** Number of candidate's documents shared to customer portal. */
		customer_portal_document_count?: number | null;
		/** The date time when the record was last modified. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		modified_date?: string | null;
		candidate_status?: string | null;
		/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
		candidate_status_id?: number | null;
		/** Total amount of profit */
		profit?: number | null;
		/** Formatted profit rate */
		formatted_profit?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** Placement id */
		placement_id?: number | null;
		/** The application source id. [Please refer to reference section of application source](#operation/getCandidatesources). */
		application_source_id?: number | null;
		/** ID of user in vincere */
		application_user_id?: number | null;
		/** ID of user in vincere */
		shortlisted_user_id?: number | null;
		/** URL of the offer PDF sent to candidate */
		offer_pdf_url?: string | null;
		work_address?: {
			/** ID of location in Vincere */
			id?: number | null;
			/** Location name */
			location_name?: string | null;
			/** Address of the location */
			address?: string | null;
			/** Address line 1 of the location */
			address_line1?: string | null;
			/** Address line 2 of the location */
			address_line2?: string | null;
			district_suburb?: string | null;
			town_city?: string | null;
			/** postal code */
			zip_postal_code?: string | null;
			/** Ex USA, Please refer to country reference section */
			country?: string | null;
			state?: string | null;
			/** The nearest train station */
			nearest_train_stn?: string | null;
			/** A list of the enum values separated by comma. */
			types?: string | null;
			/** Phone number */
			phone_number?: string | null;
			/** Note */
			note?: string | null;
		} | null;
		/** Date of the first interview. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		first_interview_date?: string | null;
		/** Date of subsequent interviews. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		second_plus_interview_date?: string | null;
	}> | null;
};

export type VincereCandidateIdApplicationsStatusGetRes = Array<{
	/** Application id */
	application_id?: number | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** ID of position */
	job_id?: number | null;
	/** Job name */
	job_name?: string | null;
	/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
	stage?: string | null;
	/** Company's City */
	company_city?: string | null;
	/** Company's Country */
	company_country?: string | null;
	/** The status of this application. */
	status?: string | null;
	/** The consent status of an application */
	consent_status?: string | null;
	/** ID of user in vincere */
	shortlisted_user_id?: number | null;
	/** ID of user in vincere */
	application_user_id?: number | null;
}>;

export type VincereCandidateIdFileDocIdDeleteRes = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincereCandidateIdFileDocIdGetRes = {
	/** Document type ID. */
	document_type_id?: number | null;
	/** External Reference id */
	external_id?: string | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** If true, this new document will be set as original CV. */
	original_cv?: boolean | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** The compliance status id. */
	compliance_status_id?: number | null;
	/** The compliance status id. */
	compliance_condition_id?: number | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	expiry_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	issued_date?: string | null;
	/** Candidate id */
	candidate_id?: number | null;
};

export type VincereCandidateIdFileDocIdPutRes = {
	/** Candidate id */
	id?: number | null;
};

export type VincereCandidateIdFilePostRes = {
	/** Document ID. */
	id?: number | null;
};

export type VincereCandidateIdFileUrlDeleteRes = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincereCandidateIdFileUrlPostRes = {
	/** Document ID. */
	id?: number | null;
};

export type VincereCandidateIdFilesCustomerPortalGetRes = Array<{
	/** Document type ID. */
	document_type_id?: number | null;
	/** External Reference id */
	external_id?: string | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** If true, this new document will be set as original CV. */
	original_cv?: boolean | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** The compliance status id. */
	compliance_status_id?: number | null;
	/** The compliance status id. */
	compliance_condition_id?: number | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	expiry_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	issued_date?: string | null;
	/** Candidate id */
	candidate_id?: number | null;
}>;

export type VincereCandidateIdFilesGetRes = Array<{
	/** Document type ID. */
	document_type_id?: number | null;
	/** External Reference id */
	external_id?: string | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** If true, this new document will be set as original CV. */
	original_cv?: boolean | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** The compliance status id. */
	compliance_status_id?: number | null;
	/** The compliance status id. */
	compliance_condition_id?: number | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	expiry_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	issued_date?: string | null;
	/** Candidate id */
	candidate_id?: number | null;
}>;

export type VincereCandidateIdPhotoPostRes = {
	/** Document ID. */
	id?: number | null;
};

export type VincereCandidateIdResponse = {
	/** Candidate id */
	id?: number | null;
};

export type VincereCandidateIndustriesArrayResponse = Array<{
	/** Industry id. Please refer to reference section of industry. */
	id?: number | null;
	/** Industry name */
	name?: string | null;
}>;

export type VincereCandidateLanguageskillsArray = Array<{
	/** Language code. Refer to all language codes <a href="#tag/references/paths/~1def~1languages/get">here</a> */
	code?: string | null;
	/** Language level */
	level?: string | null;
}>;

export type VincereCandidateListApplicationActiveResponse = Array<{
	/** Candidate id */
	candidate_id?: number | null;
	/** ID of position */
	job_id?: number | null;
	/** Job Title */
	job_title?: string | null;
	/** Company id */
	company_id?: number | null;
	/** Company Name */
	company_name?: string | null;
	/** Application id */
	application_id?: number | null;
	/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
	stage?: string | null;
	/** Last stage date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_stage_date?: string | null;
}>;

export type VincereCandidateNotesResponse = Array<{
	/** Note id */
	id?: number | null;
	/** Note title */
	title?: string | null;
	/** Note content */
	content?: string | null;
}>;

export type VincereCandidateOwnersArray = Array<{
	/** ID of user in vincere */
	owner_id?: number | null;
	/** Name of user in vincere */
	owner_name?: string | null;
	/** Percentage of ownership. Default is 100 if this is the only one owner for candidate. */
	ownership?: number | null;
	/** True if the owner is primary. Otherwise, false. */
	primary?: boolean | null;
}>;

export type VincereCandidatePlacementStatusResponse = {
	/** Application id */
	application_id?: number | null;
	/** Start date of the closest active application. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	start_date?: string | null;
	/** End date of the closest active application. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	end_date?: string | null;
	job_type?: VincereCandidateDesiredjobtypesRequest | null;
};

export type VincereCandidateSearchMatrixVarsGetRes = {
	/** Entity of objects */
	category?: string | null;
	result?: {
		/** An integer. */
		start?: number | null;
		/** An integer. */
		total?: number | null;
		items?: Array<{
			/** Employment type. */
			employment_type?: string | null;
			/** Gender */
			gender?: string | null;
			/** Last Name */
			last_name?: string | null;
			/** A text. */
			candidate_status?: string | null;
			/** True or false */
			email_subscription?: boolean | null;
			candidate_source?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** 0 or 1 */
			deleted?: number | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			last_update?: string | null;
			/** An integer. */
			no_of_positions?: number | null;
			/** A text. */
			name?: string | null;
			/** Email */
			primary_email?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			created_date?: string | null;
			/** ID */
			id?: number | null;
			/** First Name */
			first_name?: string | null;
			/** Please refer to reference section of meetingstatuses. */
			met_status?: string | null;
			/** Obtained through */
			privacy_obtained_through?: string | null;
			/** Person informed how to exercise their rights */
			person_informed_how_to_exercise_their_rights?: string | null;
			/** Consent to keep status */
			consent_to_keep?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			privacy_expires_date?: string | null;
			/** Request through */
			privacy_request_through?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			privacy_request_through_date?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			privacy_obtained_through_date?: string | null;
			/** Explicit consent */
			explicit_consent?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			last_activity_date?: string | null;
			/** Expires */
			privacy_expires?: string | null;
			industry?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** Mobile */
			mobile?: string | null;
			brands?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			owners?: Array<{
				/** ID of an user in Vincere */
				id?: number | null;
				/** User name */
				name?: string | null;
				/** Email */
				email?: string | null;
			}> | null;
			created_by?: {
				/** ID of an user in Vincere */
				id?: number | null;
				/** User name */
				name?: string | null;
				/** Email */
				email?: string | null;
			} | null;
			/** Phone number */
			phone?: string | null;
			current_employer_obj?: {
				/** Company id */
				id?: number | null;
				/** Company Name */
				name?: string | null;
				/** Company Logo */
				logo?: string | null;
				/** Count. */
				contactCount?: number | null;
			} | null;
			/** Job Title */
			current_job_title?: string | null;
			job_titles?: Array<string | null> | null;
			/** Company Name */
			current_employer?: string | null;
			/** Request through */
			consent_to_keep_request_through?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			consent_to_keep_request_through_date?: string | null;
			/** Obtained through */
			consent_to_keep_obtained_through?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			consent_to_keep_obtained_through_date?: string | null;
			/** Expires */
			consent_to_keep_expires?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			consent_to_keep_expiry_date?: string | null;
			/** ID of an user in Vincere */
			consent_to_keep_obtained_by?: number | null;
			/** A text. */
			consent_to_keep_note?: string | null;
			/** Request through */
			right_to_represent_request_through?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			right_to_represent_request_through_date?: string | null;
			/** Obtained through */
			right_to_represent_obtained_through?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			right_to_represent_obtained_through_date?: string | null;
			/** Expires */
			right_to_represent_expires?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			right_to_represent_expires_date?: string | null;
			/** ID of an user in Vincere */
			right_to_represent_obtained_by?: number | null;
			/** Right to represent status */
			right_to_represent?: string | null;
			/** External Reference id */
			external_id?: string | null;
		}> | null;
	} | null;
};

export type VincereCandidateSourceContactResponse = {
	/** The Vincere user email */
	email?: string | null;
	/** The user's fullname */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
};

export type VincereCandidateStatus = {
	/** Candidate status. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatus). */
	status?: string | null;
	/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
	status_id?: number | null;
};

export type VincereCandidateSubfuncExpertisesArrayResponse = Array<{
	/** ID of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
	id?: number | null;
	/** Sub-functional expertise name */
	name?: string | null;
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	functional_expertise_id?: number | null;
}>;

export type VincereCandidateSubindustriesArrayResponse = Array<{
	/** The sub-industry id. Please refer to reference section of sub-industry. */
	id?: number | null;
	/** Sub-industry name */
	name?: string | null;
	/** Sub-industry’s parent industry id. Please refer to reference section of industry. */
	parent_id?: number | null;
}>;

export type VincereCandidateVisaRestrictionResponse = {
	/** Candidate ID */
	candidate_id?: number | null;
	/** ID of the assigned visa type template */
	visa_type_id?: number | null;
	/** Indicates whether the candidate visa restriction was changed */
	changed?: boolean | null;
};

export type VincereCandidateWebappUrlResponse = {
	request_method?: string | null;
	url?: string | null;
};

export type VincereCandidateWorkexperiencesArray =
	Array<VincereCandidateWorkexperiencesRequest>;

export type VincereCandidateWorkexperiencesRequest = {
	/** Address of the location */
	address?: string | null;
	/** Company Name */
	company_name?: string | null;
	/** True if candidate is currently working for this company. Otherwise, it should be false. */
	current_employer?: boolean | null;
	experience_in_company?: string | null;
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	functional_expertise_id?: number | null;
	/** Industry id. Please refer to reference section of industry. */
	industry_id?: number | null;
	/** The sub-industry id. Please refer to reference section of sub-industry. */
	sub_industry_id?: number | null;
	/** Job Title */
	job_title?: string | null;
	/** ID of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
	sub_function_id?: number | null;
	/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
	work_from?: string | null;
	/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
	work_to?: string | null;
	/** Company Logo */
	company_logo?: string | null;
};

export type VincereCandidateWorkingState = {
	/** Candidate working state */
	status?: string | null;
};

export type VincereCandidatesourcesGetRes = Array<{
	/** String ID for this candidate source. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
	/** The type of this candidate source. */
	source_type?: string | null;
	/** If the value is <code>true</code>, the candidate source is available in the Vincere Engagement Hub. */
	show_careersite?: boolean | null;
	/** if the value is <code>true</code>, the candidate source is available for candidates in Vincere. */
	show_candidate?: boolean | null;
}>;

export type VincereCompanyActivitiesPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The ID of the kpi action in Vincere. */
		action_id?: number | null;
		/** This field is used to differentiate if the activity is Comment, Task or Meeting. */
		activity_type?: string | null;
		assignee?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		categories?: Array<{
			/** Hex Code */
			background_color?: string | null;
			/** ID of the activity category in Vincere. */
			id?: number | null;
			/** Name of the activity category in Vincere. */
			label_name?: string | null;
			/** Hex Code */
			text_color?: string | null;
		}> | null;
		/** Company Name */
		company_name?: string | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** First Name */
		contact_first_name?: string | null;
		/** Last Name */
		contact_last_name?: string | null;
		/** Middle Name */
		contact_middle_name?: string | null;
		/** Content or the description of a comment. */
		content?: string | null;
		creator?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		/** ID of the activity: Comment, Task or Meeting. */
		id?: number | null;
		/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		insert_timestamp?: string | null;
		/** Job Title */
		job_title?: string | null;
		/** Candidate id */
		main_candidate_id?: number | null;
		/** Company id */
		main_company_id?: number | null;
		/** Contact id */
		main_contact_id?: number | null;
		/** Entity type. */
		main_entity_type?: string | null;
		/** Job id */
		main_position_id?: number | null;
		/** Subject */
		subject?: string | null;
		/** Count. */
		attachment_count?: number | null;
	}> | null;
};

export type VincereCompanyIdBranchesGetRes = Array<{
	/** The id of branch. Please see reference list for branch */
	id?: number | null;
	/** Branch name */
	name?: string | null;
}>;

export type VincereCompanyIdBranchesPutRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanyIdBrandsGetRes = Array<{
	/** The id of brand. Please see reference list for brand */
	id?: number | null;
	/** Brand name */
	name?: string | null;
}>;

export type VincereCompanyIdBrandsPutRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanyIdCompanystatusGetRes = {
	/** Status id */
	status_id?: number | null;
};

export type VincereCompanyIdCompanystatusPutRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanyIdCustomfieldsGetRes = Array<{
	/** The unique key to identify the custom field in Vincere */
	key?: string | null;
	/** Field type. */
	type?: string | null;
	/** Please use field_values instead. */
	field_value_ids?: Array<number | null> | null;
	/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
	field_values?: Array<number | null> | null;
	/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
	field_value?: string | null;
	/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
	date_value?: string | null;
	element_value_groups?: string | null;
}>;

export type VincereCompanyIdCustomfieldsPutRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanyIdDealsGetRes = Array<{
	/** Deal ID */
	id?: number | null;
	/** Deal name */
	name?: string | null;
	/** Computed forecast fee. - If forecast_fee_type = 1, forecast_fee = deal value * fee forecast percentage - Otherwise, value = total forecast fee of linked jobs */
	forecast_fee?: number | null;
	/** Forecast fee currency. [Please refer to reference list for the currency values.](#operation/getCurrencies) */
	forecast_fee_currency?: string | null;
	/** Contact name */
	contact_name?: string | null;
	/** comma-separated owner names */
	owner_names?: string | null;
	/** To determinate if position and deal is linked */
	link_status?: boolean | null;
}>;

export type VincereCompanyIdDeleteRes = {
	/** The status of data response. */
	status?: string | null;
	/** The message content */
	message?: string | null;
};

export type VincereCompanyIdFileDocIdDeleteRes = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincereCompanyIdFileDocIdGetRes = {
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** Company id */
	company_id?: number | null;
};

export type VincereCompanyIdFilePostRes = {
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** Company id */
	company_id?: number | null;
};

export type VincereCompanyIdFilesGetRes = Array<{
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** Company id */
	company_id?: number | null;
}>;

export type VincereCompanyIdFirstlocationGetRes = {
	/** ID of location in Vincere */
	id?: number | null;
	/** Address of the location */
	address?: string | null;
	/** District name */
	district?: string | null;
	/** City name */
	city?: string | null;
	state?: string | null;
	/** Location name */
	location_name?: string | null;
	/** Address line 1 of the location */
	address_line1?: string | null;
	/** Address line 2 of the location */
	address_line2?: string | null;
	post_code?: string | null;
	/** Code of country */
	country_code?: string | null;
	/** Ex USA, Please refer to country reference section */
	country?: string | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	longitude?: number | null;
	latitude?: number | null;
	location_types?: Array<string | null> | null;
	/** Billing group name */
	billing_group_name?: string | null;
	/** Trading name */
	trading_name?: string | null;
	general_po_number?: string | null;
	tax_exempt?: boolean | null;
	company_number?: string | null;
	/** Business number */
	business_number?: string | null;
	/** Company payment term */
	company_payment_term?: string | null;
	/** Indicate this is a primary billing address */
	primary_billing_address?: boolean | null;
	/** Billing account code */
	billing_account_code?: string | null;
};

export type VincereCompanyIdGetRes = {
	/** Billing group name */
	billing_group_name?: string | null;
	/** Business number */
	business_number?: string | null;
	/** Career Site URL */
	careersite_url?: string | null;
	/** Company Name */
	company_name?: string | null;
	company_number?: string | null;
	/** List of owners id */
	company_owners?: Array<number | null> | null;
	/** Contact id */
	contact_in_company?: number | null;
	/** ID of an user in Vincere */
	creator_id?: number | null;
	/** Employee's number. */
	employees_number?: number | null;
	/** External Reference id */
	external_id?: string | null;
	/** Facebook URL */
	facebook_url?: string | null;
	/** Fax */
	fax?: string | null;
	/** General PO number */
	general_PO_number?: string | null;
	/** Headquarters address */
	head_quarter?: string | null;
	/** Company id */
	id?: number | null;
	/** LinkedIn Url */
	linkedin_url?: string | null;
	/** Note */
	note?: string | null;
	/** Parent Company */
	parent_id?: number | null;
	/** Phone number */
	phone?: string | null;
	/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	registration_date?: string | null;
	/** RSS Urls */
	rss_urls?: string | null;
	/** Switch Board number */
	switch_board?: string | null;
	tax_exempt?: boolean | null;
	/** Trading name */
	trading_name?: string | null;
	/** Website */
	website?: string | null;
	/** Last update date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	updated_timestamp?: string | null;
	/** Company stage. Please refer to the reference section for Company stage */
	stage?: string | null;
	/** The status of the current stage assigned to the contact. */
	stage_status?: string | null;
	/** Status id */
	status_id?: number | null;
};

export type VincereCompanyIdIndustriesGetRes = Array<{
	/** Industry id. Please refer to reference section of industry. */
	id?: number | null;
	/** Industry name. */
	name?: string | null;
}>;

export type VincereCompanyIdIndustriesPutRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanyIdLocationPostRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanyIdLocationsGetRes = Array<{
	/** ID of location in Vincere */
	id?: number | null;
	/** Address of the location */
	address?: string | null;
	/** District name */
	district?: string | null;
	/** City name */
	city?: string | null;
	state?: string | null;
	/** Location name */
	location_name?: string | null;
	/** Address line 1 of the location */
	address_line1?: string | null;
	/** Address line 2 of the location */
	address_line2?: string | null;
	post_code?: string | null;
	/** Code of country */
	country_code?: string | null;
	/** Ex USA, Please refer to country reference section */
	country?: string | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	longitude?: number | null;
	latitude?: number | null;
	location_types?: Array<string | null> | null;
	/** Billing group name */
	billing_group_name?: string | null;
	/** Trading name */
	trading_name?: string | null;
	general_po_number?: string | null;
	tax_exempt?: boolean | null;
	company_number?: string | null;
	/** Business number */
	business_number?: string | null;
	/** Company payment term */
	company_payment_term?: string | null;
	/** Indicate this is a primary billing address */
	primary_billing_address?: boolean | null;
	/** Billing account code */
	billing_account_code?: string | null;
}>;

export type VincereCompanyIdLogoGetRes = {
	/** Name of the document. */
	file_name?: string | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
};

export type VincereCompanyIdLogoPutRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanyIdPutRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanyIdSubindustriesGetRes = Array<{
	/** The sub-industry id. Please refer to reference section of sub-industry. */
	id?: number | null;
	/** The sub-industry name. */
	name?: string | null;
	/** Industry id. Please refer to reference section of industry. */
	parent_id?: number | null;
}>;

export type VincereCompanyIdSubindustriesPutRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanyLocationLocIdDeleteRes = {
	/** The status of data response. */
	status?: string | null;
	/** The message content */
	message?: string | null;
};

export type VincereCompanyLocationLocIdGetRes = {
	/** ID of location in Vincere */
	id?: number | null;
	/** Address of the location */
	address?: string | null;
	/** District name */
	district?: string | null;
	/** City name */
	city?: string | null;
	state?: string | null;
	/** Location name */
	location_name?: string | null;
	/** Address line 1 of the location */
	address_line1?: string | null;
	/** Address line 2 of the location */
	address_line2?: string | null;
	post_code?: string | null;
	/** Code of country */
	country_code?: string | null;
	/** Ex USA, Please refer to country reference section */
	country?: string | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	longitude?: number | null;
	latitude?: number | null;
	location_types?: Array<string | null> | null;
	/** Billing group name */
	billing_group_name?: string | null;
	/** Trading name */
	trading_name?: string | null;
	general_po_number?: string | null;
	tax_exempt?: boolean | null;
	company_number?: string | null;
	/** Business number */
	business_number?: string | null;
	/** Company payment term */
	company_payment_term?: string | null;
	/** Indicate this is a primary billing address */
	primary_billing_address?: boolean | null;
	/** Billing account code */
	billing_account_code?: string | null;
};

export type VincereCompanyLocationLocIdPutRes = {
	/** ID of location in Vincere */
	id?: number | null;
};

export type VincereCompanyPostRes = {
	/** Company id */
	id?: number | null;
};

export type VincereCompanySearchMatrixVarsGetRes = {
	/** Entity of objects */
	category?: string | null;
	result?: {
		/** From the set of matched results, return record numbers start from. */
		start?: number | null;
		/** Total matched results. */
		total?: number | null;
		items?: Array<{
			brands?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			last_update?: string | null;
			/** Company Name */
			name?: string | null;
			/** An integer. */
			no_of_positions?: number | null;
			location?: Array<{
				/** ID of location in Vincere */
				id?: number | null;
				/** Address of the location */
				address?: string | null;
				/** District name */
				district?: string | null;
				/** City name */
				city?: string | null;
				state?: string | null;
				/** Location name */
				location_name?: string | null;
				/** Address line 1 of the location */
				address_line1?: string | null;
				/** Address line 2 of the location */
				address_line2?: string | null;
				post_code?: string | null;
				/** Code of country */
				country_code?: string | null;
				/** Ex USA, Please refer to country reference section */
				country?: string | null;
				/** Nearest Train Station */
				nearest_train_station?: string | null;
				longitude?: number | null;
				latitude?: number | null;
				location_types?: Array<string | null> | null;
				/** Billing group name */
				billing_group_name?: string | null;
				/** Trading name */
				trading_name?: string | null;
				general_po_number?: string | null;
				tax_exempt?: boolean | null;
				company_number?: string | null;
				/** Business number */
				business_number?: string | null;
				/** Company payment term */
				company_payment_term?: string | null;
				/** Indicate this is a primary billing address */
				primary_billing_address?: boolean | null;
				/** Billing account code */
				billing_account_code?: string | null;
			}> | null;
			/** An integer. */
			no_of_contacts?: number | null;
			owners?: Array<{
				/** ID of an user in Vincere */
				id?: number | null;
				/** User name */
				name?: string | null;
				/** Email */
				email?: string | null;
			}> | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			created_date?: string | null;
			/** Company id */
			id?: number | null;
			created_by?: {
				/** ID of an user in Vincere */
				id?: number | null;
				/** User name */
				name?: string | null;
				/** Email */
				email?: string | null;
			} | null;
			/** A text. */
			board?: string | null;
			/** A text. */
			status?: string | null;
			/** A text. */
			note?: string | null;
			/** A text. */
			website?: string | null;
			industry?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** A text. */
			linkedin?: string | null;
			sub_industry?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** External Reference id */
			external_id?: string | null;
		}> | null;
	} | null;
};

export type VincereConfigurablefieldCandidatefieldGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The unique key to identify the custom field in Vincere */
		key?: string | null;
		/** Field type. */
		type?: string | null;
		translations?: Array<{
			/** Supported languages in system. */
			language?: string | null;
			/** Label of element */
			label?: string | null;
		}> | null;
		values?: Array<{
			/** ID */
			id?: number | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			/** A text. */
			value_search?: string | null;
			/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
			field_value?: number | null;
		}> | null;
		/** True or false */
		in_layout?: boolean | null;
		child_fields?: Array<{
			/** The unique key to identify the custom field in Vincere */
			key?: string | null;
			/** Field type. */
			type?: string | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			values?: Array<{
				/** ID */
				id?: number | null;
				translations?: Array<{
					/** Supported languages in system. */
					language?: string | null;
					/** Label of element */
					label?: string | null;
				}> | null;
				/** A text. */
				value_search?: string | null;
				/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
				field_value?: number | null;
			}> | null;
			/** True or false */
			in_layout?: boolean | null;
			child_fields?: Array<VincereJsonValue> | null;
		}> | null;
	}> | null;
};

export type VincereConfigurablefieldCompanyfieldGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The unique key to identify the custom field in Vincere */
		key?: string | null;
		/** Field type. */
		type?: string | null;
		translations?: Array<{
			/** Supported languages in system. */
			language?: string | null;
			/** Label of element */
			label?: string | null;
		}> | null;
		values?: Array<{
			/** ID */
			id?: number | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			/** A text. */
			value_search?: string | null;
			/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
			field_value?: number | null;
		}> | null;
		/** True or false */
		in_layout?: boolean | null;
		child_fields?: Array<{
			/** The unique key to identify the custom field in Vincere */
			key?: string | null;
			/** Field type. */
			type?: string | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			values?: Array<{
				/** ID */
				id?: number | null;
				translations?: Array<{
					/** Supported languages in system. */
					language?: string | null;
					/** Label of element */
					label?: string | null;
				}> | null;
				/** A text. */
				value_search?: string | null;
				/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
				field_value?: number | null;
			}> | null;
			/** True or false */
			in_layout?: boolean | null;
			child_fields?: Array<VincereJsonValue> | null;
		}> | null;
	}> | null;
};

export type VincereConfigurablefieldContactfieldGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The unique key to identify the custom field in Vincere */
		key?: string | null;
		/** Field type. */
		type?: string | null;
		translations?: Array<{
			/** Supported languages in system. */
			language?: string | null;
			/** Label of element */
			label?: string | null;
		}> | null;
		values?: Array<{
			/** ID */
			id?: number | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			/** A text. */
			value_search?: string | null;
			/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
			field_value?: number | null;
		}> | null;
		/** True or false */
		in_layout?: boolean | null;
		child_fields?: Array<{
			/** The unique key to identify the custom field in Vincere */
			key?: string | null;
			/** Field type. */
			type?: string | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			values?: Array<{
				/** ID */
				id?: number | null;
				translations?: Array<{
					/** Supported languages in system. */
					language?: string | null;
					/** Label of element */
					label?: string | null;
				}> | null;
				/** A text. */
				value_search?: string | null;
				/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
				field_value?: number | null;
			}> | null;
			/** True or false */
			in_layout?: boolean | null;
			child_fields?: Array<VincereJsonValue> | null;
		}> | null;
	}> | null;
};

export type VincereConfigurablefieldDealfieldGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The unique key to identify the custom field in Vincere */
		key?: string | null;
		/** Field type. */
		type?: string | null;
		translations?: Array<{
			/** Supported languages in system. */
			language?: string | null;
			/** Label of element */
			label?: string | null;
		}> | null;
		values?: Array<{
			/** ID */
			id?: number | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			/** A text. */
			value_search?: string | null;
			/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
			field_value?: number | null;
		}> | null;
		/** True or false */
		in_layout?: boolean | null;
		child_fields?: Array<{
			/** The unique key to identify the custom field in Vincere */
			key?: string | null;
			/** Field type. */
			type?: string | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			values?: Array<{
				/** ID */
				id?: number | null;
				translations?: Array<{
					/** Supported languages in system. */
					language?: string | null;
					/** Label of element */
					label?: string | null;
				}> | null;
				/** A text. */
				value_search?: string | null;
				/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
				field_value?: number | null;
			}> | null;
			/** True or false */
			in_layout?: boolean | null;
			child_fields?: Array<VincereJsonValue> | null;
		}> | null;
	}> | null;
};

export type VincereConfigurablefieldPlacementfieldGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The unique key to identify the custom field in Vincere */
		key?: string | null;
		/** Field type. */
		type?: string | null;
		translations?: Array<{
			/** Supported languages in system. */
			language?: string | null;
			/** Label of element */
			label?: string | null;
		}> | null;
		values?: Array<{
			/** ID */
			id?: number | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			/** A text. */
			value_search?: string | null;
			/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
			field_value?: number | null;
		}> | null;
		/** True or false */
		in_layout?: boolean | null;
		child_fields?: Array<{
			/** The unique key to identify the custom field in Vincere */
			key?: string | null;
			/** Field type. */
			type?: string | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			values?: Array<{
				/** ID */
				id?: number | null;
				translations?: Array<{
					/** Supported languages in system. */
					language?: string | null;
					/** Label of element */
					label?: string | null;
				}> | null;
				/** A text. */
				value_search?: string | null;
				/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
				field_value?: number | null;
			}> | null;
			/** True or false */
			in_layout?: boolean | null;
			child_fields?: Array<VincereJsonValue> | null;
		}> | null;
	}> | null;
};

export type VincereConfigurablefieldPositionfieldGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The unique key to identify the custom field in Vincere */
		key?: string | null;
		/** Field type. */
		type?: string | null;
		translations?: Array<{
			/** Supported languages in system. */
			language?: string | null;
			/** Label of element */
			label?: string | null;
		}> | null;
		values?: Array<{
			/** ID */
			id?: number | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			/** A text. */
			value_search?: string | null;
			/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
			field_value?: number | null;
		}> | null;
		/** True or false */
		in_layout?: boolean | null;
		child_fields?: Array<{
			/** The unique key to identify the custom field in Vincere */
			key?: string | null;
			/** Field type. */
			type?: string | null;
			translations?: Array<{
				/** Supported languages in system. */
				language?: string | null;
				/** Label of element */
				label?: string | null;
			}> | null;
			values?: Array<{
				/** ID */
				id?: number | null;
				translations?: Array<{
					/** Supported languages in system. */
					language?: string | null;
					/** Label of element */
					label?: string | null;
				}> | null;
				/** A text. */
				value_search?: string | null;
				/** Value of the custom field selectable option.<br> Only custom field of type CHECK_BOX, COMBO_BOX, RADIO_BUTTON, or MULTIPLE_SELECTION can have predefined field values. */
				field_value?: number | null;
			}> | null;
			/** True or false */
			in_layout?: boolean | null;
			child_fields?: Array<VincereJsonValue> | null;
		}> | null;
	}> | null;
};

export type VincereContactActivitiesPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The ID of the kpi action in Vincere. */
		action_id?: number | null;
		/** This field is used to differentiate if the activity is Comment, Task or Meeting. */
		activity_type?: string | null;
		assignee?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		categories?: Array<{
			/** Hex Code */
			background_color?: string | null;
			/** ID of the activity category in Vincere. */
			id?: number | null;
			/** Name of the activity category in Vincere. */
			label_name?: string | null;
			/** Hex Code */
			text_color?: string | null;
		}> | null;
		/** Company Name */
		company_name?: string | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** First Name */
		contact_first_name?: string | null;
		/** Last Name */
		contact_last_name?: string | null;
		/** Middle Name */
		contact_middle_name?: string | null;
		/** Content or the description of a comment. */
		content?: string | null;
		creator?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		/** ID of the activity: Comment, Task or Meeting. */
		id?: number | null;
		/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		insert_timestamp?: string | null;
		/** Job Title */
		job_title?: string | null;
		/** Candidate id */
		main_candidate_id?: number | null;
		/** Company id */
		main_company_id?: number | null;
		/** Contact id */
		main_contact_id?: number | null;
		/** Entity type. */
		main_entity_type?: string | null;
		/** Job id */
		main_position_id?: number | null;
		/** Subject */
		subject?: string | null;
		/** Count. */
		attachment_count?: number | null;
	}> | null;
};

export type VincereContactBranchesGet = Array<{
	/** The id of branch. Please see reference list for branch */
	id?: number | null;
	/** Branch name */
	name?: string | null;
}>;

export type VincereContactBranchesPut = {
	/** The id of branch. Please see reference list for branch */
	id?: number | null;
};

export type VincereContactBrandsGet = Array<{
	/** The id of brand. Please see reference list for brand */
	id?: number | null;
	/** Brand name */
	name?: string | null;
}>;

export type VincereContactBrandsPut = {
	/** The id of brand. Please see reference list for brand */
	id?: number | null;
};

export type VincereContactCustomFieldsGet = Array<{
	/** The unique key to identify the custom field in Vincere */
	key?: string | null;
	/** Field type. */
	type?: string | null;
	/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
	date_value?: string | null;
	/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
	field_value?: string | null;
	/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
	field_values?: Array<number | null> | null;
}>;

export type VincereContactDealsGet = Array<{
	/** Deal ID */
	id?: number | null;
	/** Deal name */
	name?: string | null;
	/** Computed forecast fee. - If forecast_fee_type = 1, forecast_fee = deal value * fee forecast percentage - Otherwise, value = total forecast fee of linked jobs */
	forecast_fee?: number | null;
	/** Forecast fee currency. [Please refer to reference list for the currency values.](#operation/getCurrencies) */
	forecast_fee_currency?: string | null;
	/** Contact name */
	contact_name?: string | null;
	/** comma-separated owner names */
	owner_names?: string | null;
	/** To determinate if position and deal is linked */
	link_status?: boolean | null;
}>;

export type VincereContactDetail = {
	/** true or false */
	admin_time_temp?: boolean | null;
	/** ID of contact source in Vincere. Please refer to the reference section for contact source. */
	contact_source_id?: number | null;
	/** Company id */
	company_id?: number | null;
	/** list of owners id in string format */
	contact_owners?: Array<number | null> | null;
	/** ID of an user in Vincere */
	creator_id?: number | null;
	customer_probability?: number | null;
	/** Date of Birth. Must be in format \yyyy-MM-dd'T'HH:mm:ss.SSS'Z'\ */
	date_of_birth?: string | null;
	department?: string | null;
	/** Email */
	email?: string | null;
	/** External Reference id */
	external_id?: string | null;
	/** Facebook Url */
	facebook?: string | null;
	/** First Name */
	first_name?: string | null;
	/** First Name Kana */
	first_name_kana?: string | null;
	gender?: (string | VincereJsonValue) | null;
	/** accepted gender title. Expected values are: Mr., Mrs., Ms., Miss., Dr., Captain */
	gender_title?: string | null;
	/** Home phone */
	home_phone?: string | null;
	/** true or false */
	is_assistant?: boolean | null;
	job_level?: string | null;
	job_level_hierarchy?: number | null;
	/** Job Title */
	job_title?: string | null;
	/** Last Name */
	last_name?: string | null;
	/** Last Name Kana */
	last_name_kana?: string | null;
	/** LinkedIn Url */
	linkedin?: string | null;
	/** Middle Name */
	middle_name?: string | null;
	/** Middle Name Kana */
	middle_name_kana?: string | null;
	/** This is name of preferred */
	preferred_name?: string | null;
	/** Note */
	note?: string | null;
	/** phone number */
	mobile_phone?: string | null;
	/** Phone number */
	phone?: string | null;
	preferred_contact_method?: string | null;
	/** Must be in format \HH:mm\ */
	preferred_time_from?: string | null;
	/** Must be in format \HH:mm\ */
	preferred_time_to?: string | null;
	/** email */
	personal_email?: string | null;
	/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	registration_date?: string | null;
	/** contact id */
	report_to_contact_id?: number | null;
	/** Skill Summary, skills are deliminated by comma, i.e. \,\ */
	skills?: string | null;
	/** Skype */
	skype?: string | null;
	/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	start_date?: string | null;
	/** Switch Board number */
	switchboard_phone?: string | null;
	/** Switch Board extension */
	switchboard_phone_ext?: string | null;
	/** Twitter Url */
	twitter?: string | null;
	/** Xing Url */
	xing?: string | null;
	/** Candidate ID to link to the contact. */
	linked_candidate_id?: number | null;
	/** Last Activity Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
	last_activity_date?: string | null;
};

export type VincereContactEmailActivityResponse = {
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_received_email_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_sent_email_date?: string | null;
};

/** Functional expertises of a contact. */
export type VincereContactFes = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
}>;

export type VincereContactFirstLocPut = {
	/** ID of location in Vincere */
	id?: number | null;
	/** Location name */
	location_name?: string | null;
	/** Address of the location */
	address?: string | null;
	/** Address line 1 of the location */
	address_line1?: string | null;
	/** Address line 2 of the location */
	address_line2?: string | null;
	/** City name */
	city?: string | null;
	post_code?: string | null;
	/** Code of country */
	country_code?: string | null;
	/** Ex USA, Please refer to country reference section */
	country?: string | null;
	state?: string | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	longitude?: number | null;
	latitude?: number | null;
	company_number?: string | null;
	/** Trading name */
	trading_name?: string | null;
	/** Billing group name */
	billing_group_name?: string | null;
	/** Business number */
	business_number?: string | null;
	/** General PO number */
	general_PO_number?: string | null;
	tax_exempt?: boolean | null;
	/** Company payment term */
	company_payment_term?: string | null;
	location_types?: Array<string | null> | null;
	/** Indicate this is a primary billing address */
	primary_billing_address?: boolean | null;
	/** Billing account code */
	billing_account_code?: string | null;
};

export type VincereContactId = {
	/** Contact id */
	id?: number | null;
};

export type VincereContactIdFileDocIdDeleteRes = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincereContactIdFileDocIdGetRes = {
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** Contact id */
	contact_id?: number | null;
};

export type VincereContactIdFilePostRes = {
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** Contact id */
	contact_id?: number | null;
};

export type VincereContactIdFilesGetRes = Array<{
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** Contact id */
	contact_id?: number | null;
}>;

export type VincereContactIdPhotoGetRes = {
	/** Name of the document. */
	file_name?: string | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
};

export type VincereContactIdPhotoPutRes = {
	/** Contact id */
	id?: number | null;
};

/** Industries of a contact. */
export type VincereContactInds = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
}>;

export type VincereContactJobs = VincereSlice & {
	/** The jobs of the contact. */
	content?: Array<VincereJob> | null;
};

export type VincereContactPerLoc = {
	/** Address of the location */
	address?: string | null;
	/** Address line 1 of the location */
	address_line1?: string | null;
	/** Address line 2 of the location */
	address_line2?: string | null;
	/** City name */
	city?: string | null;
	/** Ex USA, Please refer to country reference section */
	country?: string | null;
	/** Code of country */
	country_code?: string | null;
	/** District name */
	district?: string | null;
	latitude?: number | null;
	/** Location name */
	location_name?: string | null;
	longitude?: number | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	post_code?: string | null;
	state?: string | null;
};

export type VincereContactSearchMatrixVarsGetRes = {
	/** Entity of objects */
	category?: string | null;
	result?: {
		/** From the set of matched results, return record numbers start from. */
		start?: number | null;
		/** Total matched results. */
		total?: number | null;
		items?: Array<{
			brands?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** A text. */
			company_id?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			last_update?: string | null;
			/** A text. */
			photo?: string | null;
			owners?: Array<{
				/** ID of an user in Vincere */
				id?: number | null;
				/** User name */
				name?: string | null;
				/** Email */
				email?: string | null;
			}> | null;
			company?: {
				/** Company id */
				id?: number | null;
				/** Company Name */
				name?: string | null;
			} | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			created_date?: string | null;
			/** Contact id */
			id?: number | null;
			created_by?: {
				/** ID of an user in Vincere */
				id?: number | null;
				/** User name */
				name?: string | null;
				/** Email */
				email?: string | null;
			} | null;
			/** A text. */
			job_title?: string | null;
			sfe?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			fe?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** External Reference id */
			external_id?: string | null;
		}> | null;
	} | null;
};

/** Sub-functional expertises of a contact. */
export type VincereContactSfes = Array<{
	/** ID of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
	id?: number | null;
	/** Name of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
	name?: string | null;
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	functional_expertise_id?: number | null;
}>;

export type VincereContactStatusGet = {
	/** Contact status id. [Please refer to the reference section for contact statuses](#operation/getListContactStatuses). */
	status_id?: number | null;
};

/** Array of sub-industries */
export type VincereContactSubInds = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
	/** Industry id. Please refer to reference section of industry. */
	parent_id?: number | null;
}>;

export type VincereContactWebappUrlGet = {
	request_method?: string | null;
	url?: string | null;
};

export type VincereContactWorkLoc = {
	/** ID of location in Vincere */
	id?: number | null;
	/** Location name */
	location_name?: string | null;
	/** Address of the location */
	address?: string | null;
	/** Address line 1 of the location */
	address_line1?: string | null;
	/** Address line 2 of the location */
	address_line2?: string | null;
	/** District name */
	district?: string | null;
	/** City name */
	city?: string | null;
	post_code?: string | null;
	/** Code of country */
	country_code?: string | null;
	/** Ex USA, Please refer to country reference section */
	country?: string | null;
	state?: string | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	longitude?: number | null;
	latitude?: number | null;
	company_number?: string | null;
	/** Trading name */
	trading_name?: string | null;
	/** Billing group name */
	billing_group_name?: string | null;
	/** Business number */
	business_number?: string | null;
	/** General PO number */
	general_PO_number?: string | null;
	tax_exempt?: boolean | null;
	/** Company payment term */
	company_payment_term?: string | null;
	location_types?: Array<string | null> | null;
	/** Indicate this is a primary billing address */
	primary_billing_address?: boolean | null;
	/** Billing account code */
	billing_account_code?: string | null;
};

export type VincereContactsourcesGetRes = Array<{
	/** String ID for this candidate source. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
	/** The type of this candidate source. */
	source_type?: string | null;
	/** If the value is <code>true</code>, the candidate source is available in the Vincere Engagement Hub. */
	show_careersite?: boolean | null;
	/** if the value is <code>true</code>, the candidate source is available for candidates in Vincere. */
	show_candidate?: boolean | null;
}>;

export type VincereDefActivityCategoriesGetRes = Array<{
	/** Hex Code */
	background_color?: string | null;
	/** ID of the activity category in Vincere. */
	id?: number | null;
	/** Name of the activity category in Vincere. */
	label_name?: string | null;
	/** Hex Code */
	text_color?: string | null;
}>;

export type VincereDefActivityKpisGetRes = Array<{
	/** String ID of the document type. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
	/** Goal name of the KPI action in the given language (English is default) */
	kpi_name?: string | null;
}>;

export type VincereDefActivityMeetingRemindertimetypesGetRes = Array<{
	/** String enumeration of the reminder type's */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefActivityNamesGetRes = Array<{
	/** Fixed string representing the Activity name. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefActivityTaskRemindertimetypesGetRes = Array<{
	/** String enumeration of the reminder type's */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefAstutepayperiodsGetRes = Array<{
	/** String enumeration for this response */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefAstuteratesGetRes = Array<{
	/** String enumeration for this response */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefAstuterulesGetRes = Array<{
	/** String enumeration for this response */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefBranchesGetRes = Array<{
	/** String value of Branch */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefBrandsGetRes = Array<{
	/** String value of Brand */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefCalculatechargesGetRes = Array<{
	/** String enumeration for this response. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefCandidateDocumenttypesGetRes = Array<{
	/** String ID of the document type. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefCompanystagesGetRes = Array<{
	/** Code for the stage */
	code?: string | null;
	/** Translation of the company stage in the requested language if available otherwise the default translation will be provided. */
	translation?: string | null;
}>;

export type VincereDefComplianceConditionsGetRes = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
}>;

export type VincereDefComplianceStatusesGetRes = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
	/** Hex Code */
	color_code?: string | null;
	/** Type of the status. 0 is system defined status, 1 is user defined status. */
	type?: number | null;
}>;

export type VincereDefConsentToKeepGetRes = Array<{
	/** The value of consent to keep */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefContactstagesGetRes = Array<{
	/** Code for the stage */
	code?: string | null;
	/** Translation of the contact stage. If the translation is not defined in the language sent by request, the default translation is returned. */
	translation?: string | null;
}>;

export type VincereDefContractlengthtypesGetRes = Array<{
	/** String enumeration for this response */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefCountriesGetRes = Array<{
	/** Two character uppercase ISO code for this country. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefCurrenciesGetRes = Array<{
	/** Three character lowercase ISO code for this currency. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefCustomStatusJobGetRes = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
	/** Hex Code */
	color_code?: string | null;
	/** Type of the status. 0 is system defined status, 1 is user defined status. */
	type?: number | null;
}>;

export type VincereDefDealAutoUpdateStatusTypesGetRes = Array<{
	/** The value of Deal auto update status type */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefDealForecastFeeTypesGetRes = Array<{
	/** The value of Deal status */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefDealStatusesGetRes = Array<{
	/** The value of Deal status */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefDivisionsGetRes = Array<{
	/** String value of Division */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefEducationlevelsGetRes = Array<{
	/** String enumeration for this Education Level. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefEmploymenttypesGetRes = Array<{
	/** String enumeration for this Employment Type. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefExpiresGetRes = Array<{
	/** The value of expires */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefExplicitConsentGetRes = Array<{
	/** The value of explicit consent. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefFeemodeltypesGetRes = Array<{
	/** String enumeration for this response */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefGendersGetRes = Array<{
	/** String enumeration for this Gender. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefInvoicePaymentstatusesGetRes = Array<{
	/** Fixed string representing the Invoice payment status. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefInvoiceStatusesGetRes = Array<{
	/** Fixed string representing the Invoice status. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefInvoiceTypesGetRes = Array<{
	/** Fixed string representing the Invoice type. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefJobstatusGetRes = Array<{
	/** String enumeration of the job's status. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefJobsubtypesGetRes = Array<{
	/** String enumeration for this Job Subtype. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefJobtypesGetRes = Array<{
	/** String enumeration for this Job Type. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefKpiMainentitytypesGetRes = Array<{
	/** String enumeration of the Main Entity Type. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefLanguageGetRes = Array<{
	/** Two character ISO code for language. */
	value?: string | null;
	/** a description. */
	description?: string | null;
}>;

export type VincereDefLanguagelevelsGetRes = Array<{
	/** Fixed string representing this level. */
	value?: string | null;
	/** a description. */
	description?: string | null;
}>;

export type VincereDefLocationsGetRes = Array<{
	/** String value of Location */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefMaritalstatusesGetRes = Array<{
	/** Fixed string representing this type of marital status. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefMeetingstatusesGetRes = Array<{
	/** String enumeration for the Meeting Status for a Candidate with the Recruiter. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefNationalitiesGetRes = Array<{
	/** Two character ISO code for the country of this nationality. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefObtainedThroughGetRes = Array<{
	/** The value of obtained through */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefPaycalculationsGetRes = Array<{
	/** String enumeration for this response. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefPayintervalsGetRes = Array<{
	/** Fixed string representing this type of pay interval. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefPaymethodsGetRes = Array<{
	/** String enumeration for this response */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefPersonInformedHowToExerciseTheirRightsGetRes = Array<{
	/** The value of exercise rights */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefProfitSplitModesGetRes = Array<{
	/** The value of Profit split modes */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefRelocationsGetRes = Array<{
	/** Fixed string representing the relocation ability of the candidate. */
	value?: string | null;
	/** a description. */
	description?: string | null;
}>;

export type VincereDefRequestThroughGetRes = Array<{
	/** The value of request through */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefRightToRepresentGetRes = Array<{
	/** The value of right to represent */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefSalarytypesGetRes = Array<{
	/** Fixed string representing this type of salary type. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefStagesGetRes = Array<{
	/** String enumeration for this Candidate Job Application Stage. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefStatusCandidateGetRes = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
	/** Hex Code */
	color_code?: string | null;
	/** Type of the status. 0 is system defined status, 1 is user defined status. */
	type?: number | null;
}>;

export type VincereDefStatusCompanyGetRes = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
	/** Hex Code */
	color_code?: string | null;
	/** Type of the status. 0 is system defined status, 1 is user defined status. */
	type?: number | null;
}>;

export type VincereDefStatusContactGetRes = Array<{
	/** ID */
	id?: number | null;
	/** The name. */
	name?: string | null;
	/** Hex Code */
	color_code?: string | null;
	/** Type of the status. 0 is system defined status, 1 is user defined status. */
	type?: number | null;
}>;

export type VincereDefTeamsGetRes = Array<{
	/** String value of Team */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefTimetypesGetRes = Array<{
	/** String enumeration for this response. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDefUserDocumenttypesGetRes = Array<{
	/** String ID of the document type. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID used for search */
	value_search?: string | null;
}>;

export type VincereDeleteResponse = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincereDistributionlistDistributionlistIdUserUserIdContactsGetRes =
	{
		/** Index of the slice, start at 0 and increase by 1 */
		slice_index?: number | null;
		/** The number of elements of the slice */
		num_of_elements?: number | null;
		/** Indicate that this slice is latest or not */
		last?: boolean | null;
		content?: Array<VincereContactDetail> | null;
	};

export type VincereDistributionlistsContactContactIdUserUserIdGetRes = Array<{
	/** Distribution list ID. */
	id?: number | null;
	/** Distribution list name. */
	name?: string | null;
	/** Last updated date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_updated_date?: string | null;
}>;

export type VincereDistributionlistsContactContactIdUserUserIdPutRes = {
	/** Contact id */
	id?: number | null;
};

export type VincereDistributionlistsIdContactsPostRes = {
	/** Object list. */
	content?: Array<VincereJsonValue> | null;
	/** Pageable object */
	pageable?: {
		/** Sort object */
		sort?: {
			sorted?: boolean | null;
			unsorted?: boolean | null;
			empty?: boolean | null;
		} | null;
		pageNumber?: number | null;
		pageSize?: number | null;
		offset?: number | null;
		paged?: boolean | null;
		unpaged?: boolean | null;
	} | null;
	/** Total number of pages */
	totalPages?: number | null;
	/** Total number of elements */
	totalElements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	/** If true, this is the first page */
	first?: boolean | null;
	/** Sort object */
	sort?: {
		sorted?: boolean | null;
		unsorted?: boolean | null;
		empty?: boolean | null;
	} | null;
	/** Number of elements */
	numberOfElements?: number | null;
	/** Size of the page */
	size?: number | null;
	/** Number of the page */
	number?: number | null;
	/** If true, the page is empty */
	empty?: boolean | null;
};

export type VincereDistributionlistsUserUserIdGetRes = Array<{
	/** Distribution list ID. */
	id?: number | null;
	/** Distribution list name. */
	name?: string | null;
	/** Last updated date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_updated_date?: string | null;
}>;

export type VincereEmailSubscriptionUpdateStatus = {
	/** The target email address to update the subscription for */
	email?: string | null;
	/** That "true" is subscribed, "false" is unsubscribed */
	status?: boolean | null;
};

export type VincereFileConverterHtmlPostRes = {
	/** Content in converted format */
	data?: string | null;
	/** Status of the conversion progress */
	status?: string | null;
};

export type VincereFunctionalexpertiseIdSubfunctionalexpertisesGetRes = Array<{
	/** String ID used for search */
	value_search?: string | null;
	/** String ID for this Sub-Functional Expertise. */
	value?: string | null;
	/** a description. */
	description?: string | null;
}>;

export type VincereFunctionalexpertisesGetRes = Array<{
	/** String ID used for search */
	value_search?: string | null;
	/** String ID for this Functional Expertise. */
	value?: string | null;
	/** a description. */
	description?: string | null;
}>;

export type VincereIndustriesGetRes = Array<{
	/** String ID used for search */
	value_search?: string | null;
	/** String ID for this Industry. */
	value?: string | null;
	/** a description. */
	description?: string | null;
}>;

export type VincereIndustryIdSubindustriesGetRes = Array<{
	/** String ID used for search */
	value_search?: string | null;
	/** String ID for this Sub-Industry. */
	value?: string | null;
	/** a description. */
	description?: string | null;
}>;

export type VincereInvoiceFilterCountPostRes = number;

export type VincereInvoiceFilterPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Invoice ID */
		id?: number | null;
		/** Invoice string ID */
		invoice_id?: string | null;
		/** Invoice types. Please refer to reference section for Invoice types. */
		invoice_type?: string | null;
		/** Invoice status. Please refer to reference section for Invoice statuses. */
		invoice_status?: string | null;
		payment_status?: (string | VincereJsonValue) | null;
		/** ID of position */
		job_id?: number | null;
		/** Job name */
		job_name?: string | null;
		/** Contact id */
		contact_id?: number | null;
		/** First Name */
		contact_firstname?: string | null;
		/** Middle Name */
		contact_middlename?: string | null;
		/** Last Name */
		contact_lastname?: string | null;
		/** First Name Kana */
		contact_firstname_kana?: string | null;
		/** Last Name Kana */
		contact_lastname_kana?: string | null;
		/** Contact name */
		contact_name?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** First Name */
		candidate_firstname?: string | null;
		/** Middle Name */
		candidate_middlename?: string | null;
		/** Last Name */
		candidate_lastname?: string | null;
		/** First Name Kana */
		candidate_firstname_kana?: string | null;
		/** Last Name Kana */
		candidate_lastname_kana?: string | null;
		/** Candidate name */
		candidate_name?: string | null;
		/** Company id */
		company_id?: number | null;
		/** Company Name */
		company_name?: string | null;
		/** Invoice fee model date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_date?: string | null;
		/** Last update date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		updated_date?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** An double. */
		amount_due?: number | null;
		/** A text. */
		formatted_amount_due?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date?: string | null;
		/** An integer. */
		overdue_by?: number | null;
		/** A text. */
		po_number?: string | null;
		/** A text. */
		timesheet_id?: string | null;
	}> | null;
};

export type VincereInvoiceIdDocumentsGetRes = Array<{
	/** Name of the document. */
	file_name?: string | null;
	/** Document type ID. */
	document_type_id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** If true, this new document will be set as original CV. */
	original_cv?: boolean | null;
	/** A text. */
	verify_status?: string | null;
	/** Content of comment */
	verify_comment?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	verify_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	issued_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	expiry_date?: string | null;
	/** The compliance status id. */
	compliance_status_id?: number | null;
	/** The compliance status id. */
	compliance_condition_id?: number | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** Document ID. */
	id?: number | null;
	/** External Reference id */
	external_id?: string | null;
}>;

export type VincereInvoiceIdGetRes = {
	/** Invoice ID */
	id?: number | null;
	/** Invoice string ID */
	invoice_id?: string | null;
	/** Invoice types. Please refer to reference section for Invoice types. */
	invoice_type?: string | null;
	/** Invoice status. Please refer to reference section for Invoice statuses. */
	invoice_status?: string | null;
	payment_status?: (string | VincereJsonValue) | null;
	/** ID of position */
	job_id?: number | null;
	/** Job name */
	job_name?: string | null;
	/** Contact id */
	contact_id?: number | null;
	/** First Name */
	contact_firstname?: string | null;
	/** Middle Name */
	contact_middlename?: string | null;
	/** Last Name */
	contact_lastname?: string | null;
	/** First Name Kana */
	contact_firstname_kana?: string | null;
	/** Last Name Kana */
	contact_lastname_kana?: string | null;
	/** Contact name */
	contact_name?: string | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** First Name */
	candidate_firstname?: string | null;
	/** Middle Name */
	candidate_middlename?: string | null;
	/** Last Name */
	candidate_lastname?: string | null;
	/** First Name Kana */
	candidate_firstname_kana?: string | null;
	/** Last Name Kana */
	candidate_lastname_kana?: string | null;
	/** Candidate name */
	candidate_name?: string | null;
	/** Company id */
	company_id?: number | null;
	/** Company Name */
	company_name?: string | null;
	/** Invoice fee model date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	invoice_date?: string | null;
	/** Last update date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	updated_date?: string | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency?: string | null;
	/** An double. */
	amount_due?: number | null;
	/** A text. */
	formatted_amount_due?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	due_date?: string | null;
	/** An integer. */
	overdue_by?: number | null;
	/** A text. */
	po_number?: string | null;
	/** A text. */
	timesheet_id?: string | null;
	/** Offer ID */
	offer_id?: number | null;
	/** Reference */
	reference?: string | null;
	/** The invoice term in days. */
	term?: number | null;
	/** Invoice tax type */
	tax_inclusive?: string | null;
	/** An double. */
	discount_amount?: number | null;
	/** An double. */
	total_amount?: number | null;
	/** An double. */
	sub_total_amount?: number | null;
	/** An double. */
	tax_amount?: number | null;
	/** An double. */
	amount_paid?: number | null;
	/** Parent ID */
	parent_id?: number | null;
	/** An double. */
	alloc_amount?: number | null;
	location?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Address of the location */
		address?: string | null;
		district?: string | null;
		city?: string | null;
		state?: string | null;
		/** Location name */
		location_name?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		/** Address of the location */
		post_code?: string | null;
		/** Code of country */
		country_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		longitude?: number | null;
		latitude?: number | null;
		location_types?: Array<string | null> | null;
		/** Billing group name */
		billing_group_name?: string | null;
		/** Trading name */
		trading_name?: string | null;
		general_po_number?: string | null;
		tax_exempt?: boolean | null;
		company_number?: string | null;
		/** Business number */
		business_number?: string | null;
		/** Company payment term */
		company_payment_term?: string | null;
		/** Indicate this is a primary billing address */
		primary_billing_address?: boolean | null;
		/** Billing account code */
		billing_account_code?: string | null;
	} | null;
	invoice_sub_type?: (string | null | VincereJsonValue) | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	home_currency?: string | null;
	/** An integer. */
	bank_spot_rate?: number | null;
	/** An integer. */
	conversion_total?: number | null;
	profit_split?: Array<{
		/** ID of an user in Vincere */
		user_id?: number | null;
		/** First Name */
		user_firstname?: string | null;
		/** Last Name */
		user_lastname?: string | null;
		/** An double. */
		profit_value?: number | null;
		/** An double. */
		profit_amount?: number | null;
		/** Percentage or Numerically */
		split_mode?: string | null;
	}> | null;
	/** Start of the billed service period. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". For PERM placements this is the job created date when linked to a placement, otherwise null. For Non-PERM placements this is the timesheet start date. */
	service_period_start?: string | null;
	/** End of the billed service period. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". For PERM placements this is the placement placed date when linked, otherwise the invoice created date. For Non-PERM placements this is the timesheet end date. */
	service_period_end?: string | null;
};

export type VincereInvoiceIdInfoGetRes = {
	/** Invoice ID */
	id?: number | null;
	/** Invoice string ID */
	invoice_id?: string | null;
	/** Invoice types. Please refer to reference section for Invoice types. */
	invoice_type?: string | null;
	/** Invoice status. Please refer to reference section for Invoice statuses. */
	invoice_status?: string | null;
	payment_status?: (string | VincereJsonValue) | null;
	/** ID of position */
	job_id?: number | null;
	/** Job name */
	job_name?: string | null;
	/** Contact id */
	contact_id?: number | null;
	/** First Name */
	contact_firstname?: string | null;
	/** Middle Name */
	contact_middlename?: string | null;
	/** Last Name */
	contact_lastname?: string | null;
	/** First Name Kana */
	contact_firstname_kana?: string | null;
	/** Last Name Kana */
	contact_lastname_kana?: string | null;
	/** Contact name */
	contact_name?: string | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** First Name */
	candidate_firstname?: string | null;
	/** Middle Name */
	candidate_middlename?: string | null;
	/** Last Name */
	candidate_lastname?: string | null;
	/** First Name Kana */
	candidate_firstname_kana?: string | null;
	/** Last Name Kana */
	candidate_lastname_kana?: string | null;
	/** Candidate name */
	candidate_name?: string | null;
	/** Company id */
	company_id?: number | null;
	/** Company Name */
	company_name?: string | null;
	/** Invoice fee model date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	invoice_date?: string | null;
	/** Last update date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	updated_date?: string | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency?: string | null;
	/** An double. */
	amount_due?: number | null;
	/** A text. */
	formatted_amount_due?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	due_date?: string | null;
	/** An integer. */
	overdue_by?: number | null;
	/** A text. */
	po_number?: string | null;
	/** A text. */
	timesheet_id?: string | null;
	/** Offer ID */
	offer_id?: number | null;
	/** Reference */
	reference?: string | null;
	/** The invoice term in days. */
	term?: number | null;
	/** Invoice tax type */
	tax_inclusive?: string | null;
	/** An double. */
	discount_amount?: number | null;
	/** An double. */
	total_amount?: number | null;
	/** An double. */
	sub_total_amount?: number | null;
	/** An double. */
	tax_amount?: number | null;
	/** An double. */
	amount_paid?: number | null;
	/** Parent ID */
	parent_id?: number | null;
	/** An double. */
	alloc_amount?: number | null;
	location?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Address of the location */
		address?: string | null;
		district?: string | null;
		city?: string | null;
		state?: string | null;
		/** Location name */
		location_name?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		/** Address of the location */
		post_code?: string | null;
		/** Code of country */
		country_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		longitude?: number | null;
		latitude?: number | null;
		location_types?: Array<string | null> | null;
		/** Billing group name */
		billing_group_name?: string | null;
		/** Trading name */
		trading_name?: string | null;
		general_po_number?: string | null;
		tax_exempt?: boolean | null;
		company_number?: string | null;
		/** Business number */
		business_number?: string | null;
		/** Company payment term */
		company_payment_term?: string | null;
		/** Indicate this is a primary billing address */
		primary_billing_address?: boolean | null;
		/** Billing account code */
		billing_account_code?: string | null;
	} | null;
	invoice_sub_type?: (string | null | VincereJsonValue) | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	home_currency?: string | null;
	/** An integer. */
	bank_spot_rate?: number | null;
	/** An integer. */
	conversion_total?: number | null;
	profit_split?: Array<{
		/** ID of an user in Vincere */
		user_id?: number | null;
		/** First Name */
		user_firstname?: string | null;
		/** Last Name */
		user_lastname?: string | null;
		/** An double. */
		profit_value?: number | null;
		/** An double. */
		profit_amount?: number | null;
		/** Percentage or Numerically */
		split_mode?: string | null;
	}> | null;
	documents?: Array<{
		/** Name of the document. */
		file_name?: string | null;
		/** Document type ID. */
		document_type_id?: number | null;
		/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
		url?: string | null;
		/** If true, this new document will be set as original CV. */
		original_cv?: boolean | null;
		/** A text. */
		verify_status?: string | null;
		/** Content of comment */
		verify_comment?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		verify_date?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		uploaded_date?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		issued_date?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		expiry_date?: string | null;
		/** The compliance status id. */
		compliance_status_id?: number | null;
		/** The compliance status id. */
		compliance_condition_id?: number | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** Document ID. */
		id?: number | null;
		/** External Reference id */
		external_id?: string | null;
	}> | null;
	items?: Array<{
		/** A text. */
		item_name?: string | null;
		/** An double. */
		quantity?: number | null;
		/** An double. */
		rate?: number | null;
		/** An double. */
		discount?: number | null;
		/** A text. */
		account_name?: string | null;
		/** A text. */
		tax_name?: string | null;
		/** An double. */
		tax?: number | null;
		/** An double. */
		total_amount?: number | null;
		/** Invoice string ID */
		invoice_id?: string | null;
		/** ID */
		ref_id?: number | null;
	}> | null;
};

export type VincereInvoiceIdItemsGetRes = Array<{
	/** A text. */
	item_name?: string | null;
	/** An double. */
	quantity?: number | null;
	/** An double. */
	rate?: number | null;
	/** An double. */
	discount?: number | null;
	/** A text. */
	account_name?: string | null;
	/** A text. */
	tax_name?: string | null;
	/** An double. */
	tax?: number | null;
	/** An double. */
	total_amount?: number | null;
	/** Invoice string ID */
	invoice_id?: string | null;
	/** ID */
	ref_id?: number | null;
}>;

export type VincereJob = {
	/** Close Date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	close_date?: string | null;
	/** Employment Type. Please refer to reference section of employment type for possible values. */
	employment_type?: string | null;
	/** External Reference id */
	external_id?: string | null;
	/** True if this is a floated job. */
	floated_job?: boolean | null;
	/** Head count */
	head_count?: number | null;
	/** Job id */
	position_id?: number | null;
	/** Job Title */
	job_title?: string | null;
	job_type?: VincereCandidateDesiredjobtypesRequest | null;
	/** Open Date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	open_date?: string | null;
};

export type VincereLocationResponse = {
	/** Address of the location */
	address?: string | null;
	/** Address line 1 of the location */
	address_line1?: string | null;
	/** Address line 2 of the location */
	address_line2?: string | null;
	city?: string | null;
	/** Ex USA, Please refer to country reference section */
	country?: string | null;
	/** Code of country */
	country_code?: string | null;
	district?: string | null;
	latitude?: number | null;
	/** Location name */
	location_name?: string | null;
	longitude?: number | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	/** Address of the location */
	post_code?: string | null;
	state?: string | null;
};

export type VincerePlacementAcceptofferPostRes = {
	/** Application id */
	application_id?: number | null;
	/** Offer ID */
	offer_id?: number | null;
	/** Returns status of the offer based on several validations. */
	status?: string | null;
	/** True or false */
	sign_in_request?: boolean | null;
	/** Job Title */
	job_title?: string | null;
	/** The status of data response. */
	data_status?: string | null;
};

export type VincerePlacementAmendmentReasonGetRes = Array<{
	/** ID */
	id?: number | null;
	/** Reason */
	reason?: string | null;
	/** a description. */
	description?: string | null;
}>;

export type VincerePlacementIdBranchesGetRes = Array<{
	/** The id of branch. Please see reference list for branch */
	id?: number | null;
	/** Branch name */
	name?: string | null;
}>;

export type VincerePlacementIdBranchesPutRes = {
	/** Placement id */
	id?: number | null;
};

export type VincerePlacementIdCandidatedetailGetRes = {
	/** This is title must be one of enum */
	title?: string | null;
	/** First Name */
	first_name?: string | null;
	/** Last Name */
	last_name?: string | null;
	/** Middle Name */
	middle_name?: string | null;
	/** This is name of preferred */
	preferred_name?: string | null;
	/** Gender */
	gender?: string | null;
	/** This is timezone name */
	time_zone?: string | null;
	/** Home phone */
	home_phone?: string | null;
	/** Primary Phone */
	primary_phone?: string | null;
	/** Date of Birth. Must be in format \yyyy-MM-dd'T'HH:mm:ss.SSS'Z'\ */
	date_of_birth?: string | null;
	/** Email */
	candidate_email?: string | null;
	/** Candidate payslip email. It's unique. */
	payslip_email?: string | null;
	notice_period?: number | null;
	current_address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** Location type */
		type?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
	candidate_company_name?: string | null;
	candidate_company_number?: string | null;
	candidate_company_email?: string | null;
	candidate_representative_name?: string | null;
	candidate_company_address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** Location type */
		type?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
	candidate_status_id?: number | null;
};

export type VincerePlacementIdCandidatedetailPutRes = {
	/** This is title must be one of enum */
	title?: string | null;
	/** First Name */
	first_name?: string | null;
	/** Last Name */
	last_name?: string | null;
	/** Middle Name */
	middle_name?: string | null;
	/** This is name of preferred */
	preferred_name?: string | null;
	/** Gender */
	gender?: string | null;
	/** This is timezone name */
	time_zone?: string | null;
	/** Home phone */
	home_phone?: string | null;
	/** Primary Phone */
	primary_phone?: string | null;
	/** Date of Birth. Must be in format \yyyy-MM-dd'T'HH:mm:ss.SSS'Z'\ */
	date_of_birth?: string | null;
	/** Email */
	candidate_email?: string | null;
	/** Candidate payslip email. It's unique. */
	payslip_email?: string | null;
	notice_period?: number | null;
	current_address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** Location type */
		type?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
	candidate_company_name?: string | null;
	candidate_company_number?: string | null;
	candidate_company_email?: string | null;
	candidate_representative_name?: string | null;
	candidate_company_address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** Location type */
		type?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
	candidate_status_id?: number | null;
};

export type VincerePlacementIdCompanydetailGetRes = {
	/** Company id */
	company_id?: number | null;
	/** Company Name */
	company_name?: string | null;
	/** Trading name */
	trading_name?: string | null;
	company_number?: string | null;
	/** Business number */
	business_number?: string | null;
	/** Contact id */
	contact_name_billing_id?: number | null;
	contact_name_billing?: string | null;
	department?: string | null;
	/** Email */
	contact_email_billing?: string | null;
	/** Phone number */
	contact_phone_billing?: string | null;
	cost_center?: string | null;
	general_po_number?: string | null;
	/** A text. */
	purchase_order_number?: string | null;
	tax_exempt?: boolean | null;
	address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** Location type */
		type?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
};

export type VincerePlacementIdCompanydetailPutRes = {
	/** Company id */
	company_id?: number | null;
	/** Company Name */
	company_name?: string | null;
	/** Trading name */
	trading_name?: string | null;
	company_number?: string | null;
	/** Business number */
	business_number?: string | null;
	/** Contact id */
	contact_name_billing_id?: number | null;
	contact_name_billing?: string | null;
	department?: string | null;
	/** Email */
	contact_email_billing?: string | null;
	/** Phone number */
	contact_phone_billing?: string | null;
	cost_center?: string | null;
	general_po_number?: string | null;
	/** A text. */
	purchase_order_number?: string | null;
	tax_exempt?: boolean | null;
	address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** Location type */
		type?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
};

export type VincerePlacementIdCostofsalesGetRes = Array<{
	/** a description. */
	description?: string | null;
	/** This is double number */
	quantity?: number | null;
	/** This is double number */
	rate?: number | null;
	amount?: number | null;
}>;

export type VincerePlacementIdCostofsalesPutRes = Array<{
	/** a description. */
	description?: string | null;
	/** This is double number */
	quantity?: number | null;
	/** This is double number */
	rate?: number | null;
	amount?: number | null;
}>;

export type VincerePlacementIdCustomfieldsGetRes = Array<{
	/** The unique key to identify the custom field in Vincere */
	key?: string | null;
	/** Field type. */
	type?: string | null;
	field_value_ids?: (Array<number | null> | VincereJsonValue) | null;
	field_values?: (Array<number | null> | VincereJsonValue) | null;
	/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
	field_value?: string | null;
	/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
	date_value?: string | null;
	element_value_groups?: string | null;
}>;

export type VincerePlacementIdCustomfieldsPutRes = {
	/** Placement id */
	id?: number | null;
};

export type VincerePlacementIdGetRes = {
	/** Contract Length */
	contract_length?: number | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency?: string | null;
	/** Formatted Pay Rate (e.g. USD $55,000.00) */
	formatted_pay_rate?: string | null;
	/** Formatted Salary Range From */
	formatted_salary_from?: string | null;
	/** Formatted Salary Range To */
	formatted_salary_to?: string | null;
	/** ID of compensation */
	id?: number | null;
	/** Pay rate */
	pay_rate?: number | null;
	/** Salary Range From */
	salary_from?: number | null;
	/** Salary Range To */
	salary_to?: number | null;
	/** Salary type */
	salary_type?: string | null;
	/** This is check use quick fee forecast */
	use_quick_fee_forecast?: boolean | null;
	/** Total percentage fee */
	quick_fee?: number | null;
	/** Total amount of profit */
	profit?: number | null;
	/** Total amount of profit per hour */
	profit_per_hour?: number | null;
	/** Total amount of profit per day */
	profit_per_day?: number | null;
	/** Total amount of profit per week */
	profit_per_week?: number | null;
	/** Total amount of profit per month */
	profit_per_month?: number | null;
	/** Total amount of profit per year */
	profit_per_year?: number | null;
	/** Formatted profit rate per hour */
	formatted_profit_per_hour?: string | null;
	/** Formatted profit rate per day */
	formatted_profit_per_day?: string | null;
	/** Formatted profit rate per week */
	formatted_profit_per_week?: string | null;
	/** Formatted profit rate per month */
	formatted_profit_per_month?: string | null;
	/** Formatted profit rate per year */
	formatted_profit_per_year?: string | null;
	/** Total cost of pay rate. */
	total_cost?: number | null;
	/** Formatted with currency symbol. */
	formatted_total_cost?: string | null;
	/** Is excluding deduction from rate or not. */
	excluding_deduction?: boolean | null;
	deductions?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
	}> | null;
	loadings?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		/** List of index that used to calculate */
		calc_links?: Array<number | null> | null;
		/** List of rate id which this cost is applied to */
		apply_to_pay?: Array<number | null> | null;
	}> | null;
	allowance_statutory?: VincereJsonValue | null;
	job_type?: VincereCandidateDesiredjobtypesRequest | null;
	/** Employment Type. Please refer to reference section of employment type for possible values. */
	employment_type?: string | null;
	/** The length of contract */
	mths_year?: number | null;
	/** Salary per month */
	salary_rate_per_month?: number | null;
	/** Formatted Salary rate per month */
	formatted_salary_rate_per_month?: string | null;
	/** Total salary per year */
	annual_salary?: number | null;
	/** Formatted Salary rate per year */
	formatted_annual_salary?: string | null;
	/** Total salary include tax */
	gross_annual_salary?: number | null;
	/** Formatted gross salary annual */
	formatted_gross_annual_salary?: string | null;
	/** Formatted profit rate */
	formatted_profit?: string | null;
	incentives?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		/** a description. */
		description?: string | null;
	}> | null;
	exempt_incentives?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		/** a description. */
		description?: string | null;
		/** Pay rate with include tax and allowances */
		charge_rate?: number | null;
		threshold?: boolean | null;
		budget_by?: string | null;
	}> | null;
	optional_factors?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		add_to_margin?: boolean | null;
		add_to_charge_rate?: boolean | null;
		add_to_pay_rate?: boolean | null;
		/** Index */
		index?: number | null;
		/** List of index that used to calculate */
		calc_links?: Array<number | null> | null;
		threshold?: boolean | null;
		/** List of rate id which this cost is applied to */
		apply_to_pay?: Array<number | null> | null;
	}> | null;
	stat_gov_taxes?: Array<{
		/** The name. */
		name?: string | null;
		/** This same tax name */
		type_of_taxes?: string | null;
		employer_contribution_percentage?: number | null;
		employee_contribution_percentage?: number | null;
		employer_contribution_amount?: number | null;
		employee_contribution_amount?: number | null;
	}> | null;
	/** Number of paid holiday */
	annual_paid_holidays?: number | null;
	/** Number of working hours per day */
	working_hours_per_day?: number | null;
	/** Number of working hours per week */
	working_hours_per_week?: number | null;
	/** Number of working day per month */
	working_days_per_month?: number | null;
	/** Number of paid sick day per yeary */
	annual_paid_sick_days?: number | null;
	/** Number of working day per week */
	working_days_per_week?: number | null;
	/** Number of working day per month */
	working_weeks_per_month?: number | null;
	/** Fee model name only for permanent job */
	fee_model_name?: string | null;
	/** Fee model type only for permanent job */
	fee_model_type?: string | null;
	/** This is same job type */
	fee_model_detail_job_type?: string | null;
	/** This is fee rate only on fee model */
	fee_model_fee_rate?: number | null;
	/** Append gross annual salary on fee model */
	fee_model_gross_annual_salary?: boolean | null;
	/** Append incentives guarantee on fee model */
	fee_model_incentives_guarantee?: boolean | null;
	/** Append exempt incentives */
	fee_model_exempt_incentives?: boolean | null;
	/** Append stat gov taxes on fee model */
	fee_model_stat_gov_taxes?: boolean | null;
	/** Append optional factor on fee model */
	fee_model_optional_factor?: boolean | null;
	/** True if have fee model comment */
	fee_model_comment?: boolean | null;
	/** Check fixed period or no fixed period */
	fee_model_contract_period?: string | null;
	/** Start date fee model. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	fee_model_start_date?: string | null;
	/** Start date fee model. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	fee_model_invoice_date?: string | null;
	/** Invoice payment term */
	fee_model_invoice_payment_term?: number | null;
	/** Same currency of job */
	fee_model_fixed_fee_currency?: string | null;
	/** Only on fee model retainer */
	fee_model_fixed_fee_amount?: number | null;
	/** Only on fee model retainer */
	formatted_fee_model_fixed_fee_amount?: string | null;
	/** Content of fee model comment */
	fee_model_fixed_fee_comment?: string | null;
	/** Same job currency */
	fee_model_retainer_currency?: string | null;
	/** Only on fee model retainer */
	fee_model_retainer_comment?: string | null;
	fee_model_retainer_details?: Array<{
		amount?: number | null;
		/** Invoice fee model date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_date?: string | null;
		/** a description. */
		description?: string | null;
	}> | null;
	/** Total fee model retainer amount */
	fee_model_retainer_total_amount?: number | null;
	/** This comment content when check no feemodel payable */
	fee_model_no_fee_payable_description?: string | null;
	/** This is number of base pay on Monthy, Daily, Yearly */
	interval_base_pay?: number | null;
	formatted_interval_base_pay?: string | null;
	/** This is number of base charge on Monthy, Daily, Yearly */
	interval_base_charge?: number | null;
	formatted_interval_base_charge?: string | null;
	/** This is number of base profit on Monthy, Daily, Yearly */
	interval_base_profit?: number | null;
	formatted_interval_base_profit?: string | null;
	/** This is number of total contract pay */
	total_contract_pay?: number | null;
	formatted_total_contract_pay?: string | null;
	/** This is number of total contract charge */
	total_contract_charge?: number | null;
	formatted_total_contract_charge?: string | null;
	/** This is number of total contract profit */
	total_contract_profit?: number | null;
	formatted_total_contract_profit?: string | null;
	/** This is get from job with three value */
	time_management?: string | null;
	/** This is pay interval, HOURLY, WEEEKLY, MONTHY,...[Please reference the list of contract pay intervals](#operation/getPayintervals) */
	pay_interval?: string | null;
	/** This is the unit type for the contract length. [Please reference the list of contract length types](#operation/getContractlengthtypes) */
	contract_length_type?: string | null;
	/** Minium of pay salary */
	pay_range_from?: number | null;
	/** Maxium of pay salary */
	pay_range_to?: number | null;
	formatted_pay_range_from?: string | null;
	formatted_pay_range_to?: string | null;
	/** Pay rate with not contain tax and allowances */
	base_pay_rate?: number | null;
	formatted_base_pay_rate?: string | null;
	/** Cost number */
	on_costs_number?: number | null;
	formatted_on_costs_number?: string | null;
	/** Cost number in percentage */
	on_costs_percentage_in_decimal?: number | null;
	/** Pay rate with include tax and allowances */
	total_pay_rate?: number | null;
	formatted_total_pay_rate?: string | null;
	/** Profit and margin percentage */
	margin_percentage_in_decimal?: number | null;
	/** Profit and margin percentage */
	markup_percentage_in_decimal?: number | null;
	/** Profit and margin percentage */
	profit_margin?: number | null;
	formatted_profit_margin?: string | null;
	/** Pay rate with include tax and allowances */
	charge_rate?: number | null;
	formatted_charge_rate?: string | null;
	/** Select pay type */
	total_pay_calculation?: string | null;
	/** Select charge type. [Please refer to reference section for charge types](#operation/getCalculatecharges). */
	calculate_charge_using?: string | null;
	/** Start day working of week */
	start_of_week?: string | null;
	/** Pay period */
	pay_cycle?: string | null;
	/** Astute rate only on time managerment Astute Payroll */
	astute_pay_cycle_id?: number | null;
	/** Astute rule only on time managerment Astute Payroll */
	astute_rule_group_id?: number | null;
	/** Astute rate only on time managerment Astute Payroll */
	astute_rate_card_id?: number | null;
	/** Only on Pay cycle Semi-monthy */
	first_half_of_month?: number | null;
	/** Only on Pay cycle Semi-monthy */
	second_half_of_month?: number | null;
	pay_and_charge_incl_overtimes?: Array<{
		/** The name. */
		pay_name?: string | null;
		/** Pay rate */
		pay_rate?: number | null;
		/** Formatted Pay Rate (e.g. USD $55,000.00) */
		formatted_pay_rate?: string | null;
		/** Cost number */
		on_costs_number?: number | null;
		formatted_on_costs_number?: string | null;
		/** Pay rate with include tax and allowances */
		total_pay_rate?: number | null;
		formatted_total_pay_rate?: string | null;
		/** Pay rate with include tax and allowances */
		charge_rate?: number | null;
		formatted_charge_rate?: string | null;
		/** Profit and margin percentage */
		profit_margin?: number | null;
		formatted_profit_margin?: string | null;
		/** Timetemp pay level */
		pay_level?: number | null;
		/** Total cost of pay rate. */
		total_cost?: number | null;
		/** Formatted with currency symbol. */
		formatted_total_cost?: string | null;
		deduction?: number | null;
		formatted_deduction?: string | null;
		loadings?: number | null;
		formatted_loadings?: string | null;
		/** Percentage of base pay rate. */
		multiplier_percent?: number | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** Index */
		index?: number | null;
	}> | null;
	allowances_subject_to_stat_govt_taxes?: Array<{
		/** The name. */
		name?: string | null;
		percentage_in_decimal?: number | null;
		/** a description. */
		description?: string | null;
	}> | null;
	allowances_not_subject_to_stat_govt_taxes?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		/** a description. */
		description?: string | null;
	}> | null;
	contract_based_optional_factors?: Array<{
		enter_item_here?: string | null;
		percentage_in_decimal?: number | null;
		/** a description. */
		description?: string | null;
	}> | null;
	pto_paid_time_off_in_hours?: Array<{
		code_name?: string | null;
		code_type?: string | null;
		accrual_tracking?: boolean | null;
		charge_to_client?: boolean | null;
		paid_hours?: number | null;
	}> | null;
	timesheets_pay_rules?: Array<{
		rules?: string | null;
		hours?: number | null;
		hours_to?: string | null;
		hours_from?: string | null;
		period?: string | null;
		apply_pay_name?: string | null;
	}> | null;
	timesheets_pay_rule_exceptions?: Array<{
		rules?: string | null;
		hours?: number | null;
		hours_to?: string | null;
		hours_from?: string | null;
		period?: string | null;
		apply_pay_name?: string | null;
	}> | null;
	fee_model_invoice_pay_interval?: string | null;
	/** Invoice sent */
	invoice_sent?: number | null;
	/** Invoice balance */
	invoice_balance?: number | null;
};

export type VincerePlacementIdInvoicesGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Invoice ID */
		id?: number | null;
		/** Invoice string ID */
		invoice_id?: string | null;
		/** Invoice types. Please refer to reference section for Invoice types. */
		invoice_type?: string | null;
		/** Invoice status. Please refer to reference section for Invoice statuses. */
		invoice_status?: string | null;
		payment_status?: (string | VincereJsonValue) | null;
		/** ID of position */
		job_id?: number | null;
		/** Job name */
		job_name?: string | null;
		/** Contact id */
		contact_id?: number | null;
		/** First Name */
		contact_firstname?: string | null;
		/** Middle Name */
		contact_middlename?: string | null;
		/** Last Name */
		contact_lastname?: string | null;
		/** First Name Kana */
		contact_firstname_kana?: string | null;
		/** Last Name Kana */
		contact_lastname_kana?: string | null;
		/** Contact name */
		contact_name?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** First Name */
		candidate_firstname?: string | null;
		/** Middle Name */
		candidate_middlename?: string | null;
		/** Last Name */
		candidate_lastname?: string | null;
		/** First Name Kana */
		candidate_firstname_kana?: string | null;
		/** Last Name Kana */
		candidate_lastname_kana?: string | null;
		/** Candidate name */
		candidate_name?: string | null;
		/** Company id */
		company_id?: number | null;
		/** Company Name */
		company_name?: string | null;
		/** Invoice fee model date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_date?: string | null;
		/** Last update date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		updated_date?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** An double. */
		amount_due?: number | null;
		/** A text. */
		formatted_amount_due?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date?: string | null;
		/** An integer. */
		overdue_by?: number | null;
		/** A text. */
		po_number?: string | null;
		/** A text. */
		timesheet_id?: string | null;
	}> | null;
};

export type VincerePlacementIdJobsiteGetRes = {
	/** This is id of site */
	site_manager_report_to_id?: number | null;
	site_manager_report_to_name?: string | null;
	/** Email */
	site_manager_email_address?: string | null;
	/** Phone number */
	site_manager_phone_number?: string | null;
	/** This is site name */
	job_site_name?: string | null;
	/** This is description of site */
	job_site_details?: string | null;
	job_site_location?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** Location type */
		type?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
};

export type VincerePlacementIdMyobGetRes = {
	/** filed_name_1 is name of custom field and value is value on myob */
	filed_name_1?: number | null;
	/** filed_name_2 is name of custom field and value is value on myob */
	filed_name_2?: number | null;
};

export type VincerePlacementIdMyobPutRes = {
	/** filed_name_1 is name of custom field and value is value on myob */
	filed_name_1?: number | null;
	/** filed_name_2 is name of custom field and value is value on myob */
	filed_name_2?: number | null;
};

export type VincerePlacementIdOtherinvoiceitemsGetRes = Array<{
	/** a description. */
	description?: string | null;
	/** This is double number */
	quantity?: number | null;
	/** This is double number */
	charge?: number | null;
}>;

export type VincerePlacementIdOtherinvoiceitemsPutRes = Array<{
	/** a description. */
	description?: string | null;
	/** This is double number */
	quantity?: number | null;
	/** This is double number */
	charge?: number | null;
}>;

export type VincerePlacementIdPlacementinvoicedetailGetRes = {
	/** This is Export data to accounting system must tobe one in enums */
	accounting_system?: string | null;
	/** Payment method must to be one in enums */
	pay_method?: string | null;
	/** Consolidation code. */
	consolidation_method?: string | null;
	/** Consolidation code. */
	consolidation_code?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	offer_date?: string | null;
	/** This is date working Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	placement_date?: string | null;
	/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	start_date?: string | null;
	/** Placement end date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	end_date?: string | null;
	/** Invoice fee model date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	invoice_date?: string | null;
	/** An integer. */
	terms_days?: number | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	invoice_due_date?: string | null;
	/** An double. */
	net_total?: number | null;
	/** True or false */
	use_profit_for_net_total?: boolean | null;
	/** An double. */
	other_invoice_items_total?: number | null;
	/** An double. */
	invoice_total?: number | null;
	/** Invoice no. */
	invoice_no?: string | null;
	/** Invoice code */
	invoice_name?: string | null;
	/** Invoice code */
	invoice_code?: string | null;
	/** An double. */
	sale_tax_gst_vat?: number | null;
	/** Select pay type */
	total_pay_calculation?: string | null;
	/** Pay period */
	pay_cycle?: string | null;
	/** Astute rate only on time managerment Astute Payroll */
	astute_pay_cycle_id?: number | null;
	/** This is pay interval, HOURLY, WEEEKLY, MONTHY,...[Please reference the list of contract pay intervals](#operation/getPayintervals) */
	pay_interval?: string | null;
	/** Total amount of profit */
	profit?: number | null;
	/** Pay rate with include tax and allowances */
	charge_rate?: number | null;
	/** Pay rate with include tax and allowances */
	total_pay_rate?: number | null;
	/** Cost number in percentage */
	on_costs_percentage?: number | null;
	/** Cost number */
	on_costs_number?: number | null;
	/** This is return list of email recipients */
	other_invoice_recipients?: string | null;
	/** Note */
	internal_note?: string | null;
	/** Note */
	invoice_description?: string | null;
};

export type VincerePlacementIdPlacementinvoicedetailPutRes = {
	/** This is Export data to accounting system must tobe one in enums */
	accounting_system?: string | null;
	/** Payment method must to be one in enums */
	pay_method?: string | null;
	/** Consolidation code. */
	consolidation_method?: string | null;
	/** Consolidation code. */
	consolidation_code?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	offer_date?: string | null;
	/** This is date working Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	placement_date?: string | null;
	/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	start_date?: string | null;
	/** Placement end date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	end_date?: string | null;
	/** Invoice fee model date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	invoice_date?: string | null;
	/** An integer. */
	terms_days?: number | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	invoice_due_date?: string | null;
	/** An double. */
	net_total?: number | null;
	/** True or false */
	use_profit_for_net_total?: boolean | null;
	/** An double. */
	other_invoice_items_total?: number | null;
	/** An double. */
	invoice_total?: number | null;
	/** Invoice no. */
	invoice_no?: string | null;
	/** Invoice code */
	invoice_name?: string | null;
	/** Invoice code */
	invoice_code?: string | null;
	/** An double. */
	sale_tax_gst_vat?: number | null;
	/** Select pay type */
	total_pay_calculation?: string | null;
	/** Pay period */
	pay_cycle?: string | null;
	/** Astute rate only on time managerment Astute Payroll */
	astute_pay_cycle_id?: number | null;
	/** This is pay interval, HOURLY, WEEEKLY, MONTHY,...[Please reference the list of contract pay intervals](#operation/getPayintervals) */
	pay_interval?: string | null;
	/** Total amount of profit */
	profit?: number | null;
	/** Pay rate with include tax and allowances */
	charge_rate?: number | null;
	/** Pay rate with include tax and allowances */
	total_pay_rate?: number | null;
	/** Cost number in percentage */
	on_costs_percentage?: number | null;
	/** Cost number */
	on_costs_number?: number | null;
	/** This is return list of email recipients */
	other_invoice_recipients?: string | null;
	/** Note */
	internal_note?: string | null;
	/** Note */
	invoice_description?: string | null;
};

export type VincerePlacementIdProfitsplitsGetRes = Array<{
	/** String ID of a Vincere user. */
	user_id?: string | null;
	/** A text. */
	name?: string | null;
	share_percentage?: number | null;
	amount?: number | null;
	/** ID of astute value when option Time Management is Astute Payroll on Job Contract */
	astute_user_id?: string | null;
}>;

export type VincerePlacementIdProfitsplitsPutRes = Array<{
	/** String ID of a Vincere user. */
	user_id?: string | null;
	/** A text. */
	name?: string | null;
	share_percentage?: number | null;
	amount?: number | null;
	/** ID of astute value when option Time Management is Astute Payroll on Job Contract */
	astute_user_id?: string | null;
}>;

export type VincerePlacementIdRenewaldatePutRes = {
	/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	start_date?: string | null;
	/** Placement end date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	end_date?: string | null;
	/** Placement effective date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	effective_date?: string | null;
	/** Amendment reason id. [Please refer to the list for the reason values.](#operation/getAmendmentReasons) */
	amendment_reason_id?: number | null;
};

export type VincerePlacementIdTimesheetGetRes = {
	/** When choose option Time Management Astute Payroll, primary_approver_id is string "harry.bubble2" or "123" */
	primary_approver_id?: string | null;
	/** User name */
	primary_approver_name?: string | null;
	/** The Vincere user email */
	primary_approver_email?: string | null;
	/** When choose option Time Management Astute Payroll, primary_approver_id is string "harry.bubble2" or "123" */
	secondary_approver_id?: string | null;
	/** User name */
	secondary_approver_name?: string | null;
	/** The Vincere user email */
	secondary_approver_email?: string | null;
	/** This return value of approval_required_mode and when save on database 1 is ONE_OF_THE_APPROVERS and 2 is */
	approval_required_mode?: string | null;
	/** True or false */
	use_timesheet_for_payroll?: boolean | null;
	/** True or false */
	use_timesheet_for_invoicing?: boolean | null;
	/** True or false */
	use_timesheet_for_expenses?: boolean | null;
	/** True or false */
	fixed_timesheet?: boolean | null;
};

export type VincerePlacementIdYourcompanydetailGetRes = {
	bill_through_entity?: string | null;
	pay_through_entity?: string | null;
	/** Branch name */
	branch?: string | null;
	division_branch?: string | null;
	/** Billing group name */
	billing_group_name?: string | null;
	/** ID */
	offer_letter_signatory_id?: number | null;
	/** The name. */
	offer_letter_signatory_name?: string | null;
	/** ID of astute value when option Time Management is Astute Payroll on Job Contract */
	astute_bill_through_id?: number | null;
	/** ID of astute value when option Time Management is Astute Payroll on Job Contract */
	astute_pay_through_id?: number | null;
	/** ID of astute value when option Time Management is Astute Payroll on Job Contract */
	astute_billing_group_id?: number | null;
};

export type VincerePlacementIdYourcompanydetailPutRes = {
	bill_through_entity?: string | null;
	pay_through_entity?: string | null;
	/** Branch name */
	branch?: string | null;
	division_branch?: string | null;
	/** Billing group name */
	billing_group_name?: string | null;
	/** ID */
	offer_letter_signatory_id?: number | null;
	/** The name. */
	offer_letter_signatory_name?: string | null;
	/** ID of astute value when option Time Management is Astute Payroll on Job Contract */
	astute_bill_through_id?: number | null;
	/** ID of astute value when option Time Management is Astute Payroll on Job Contract */
	astute_pay_through_id?: number | null;
	/** ID of astute value when option Time Management is Astute Payroll on Job Contract */
	astute_billing_group_id?: number | null;
};

export type VincerePlacementRejectofferPostRes = {
	/** Application id */
	application_id?: number | null;
	/** Offer ID */
	offer_id?: number | null;
	/** Returns status of the offer based on several validations. */
	status?: string | null;
	/** True or false */
	sign_in_request?: boolean | null;
	/** Job Title */
	job_title?: string | null;
	/** The status of data response. */
	data_status?: string | null;
};

export type VincerePositionActivitiesPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The ID of the kpi action in Vincere. */
		action_id?: number | null;
		/** This field is used to differentiate if the activity is Comment, Task or Meeting. */
		activity_type?: string | null;
		assignee?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		categories?: Array<{
			/** Hex Code */
			background_color?: string | null;
			/** ID of the activity category in Vincere. */
			id?: number | null;
			/** Name of the activity category in Vincere. */
			label_name?: string | null;
			/** Hex Code */
			text_color?: string | null;
		}> | null;
		/** Company Name */
		company_name?: string | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** First Name */
		contact_first_name?: string | null;
		/** Last Name */
		contact_last_name?: string | null;
		/** Middle Name */
		contact_middle_name?: string | null;
		/** Content or the description of a comment. */
		content?: string | null;
		creator?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		/** ID of the activity: Comment, Task or Meeting. */
		id?: number | null;
		/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		insert_timestamp?: string | null;
		/** Job Title */
		job_title?: string | null;
		/** Candidate id */
		main_candidate_id?: number | null;
		/** Company id */
		main_company_id?: number | null;
		/** Contact id */
		main_contact_id?: number | null;
		/** Entity type. */
		main_entity_type?: string | null;
		/** Job id */
		main_position_id?: number | null;
		/** Subject */
		subject?: string | null;
		/** Count. */
		attachment_count?: number | null;
	}> | null;
};

/** Application count */
export type VincerePositionIdApplicationStageCountPostRes = number;

export type VincerePositionIdApplicationStageListPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Application id */
		id?: number | null;
		/** External Reference id */
		external_id?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		/** ID of position */
		job_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		job_type?: VincereCandidateDesiredjobtypesRequest | null;
		/** The category of job. */
		job_category?: string | null;
		/** Company Name */
		company_name?: string | null;
		/** Company id */
		company_id?: number | null;
		/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
		stage?: string | null;
		/** The status of the job in the corresponding stage. */
		status?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** The date time when the candidate is added to the job. If not specified, and the application is created with stage APPLICATION, it will default to the current time. If not specified, and the application is created with stage SHORTLISTED, it will default to take the same value as… */
		application_stage_associated_date?: string | null;
		/** The date time when the candidate is shortlisted to the job. If not specified, and the application is created with stage SHORTLISTED, it will default to the current time. If not specified, and the application is created with stage SENT, it will default to take the same value as… */
		shortlisted_stage_associated_date?: string | null;
		/** The date time when the candidate's CV is sent to the company. This field is only taken into account if the application is created with stage SENT. It will default to the current time if not specified. Date time must be is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		cv_sent_stage_associated_date?: string | null;
		/** The date time when the schedule for the first interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_1_stage_associated_date?: string | null;
		/** The date time when the schedule for the second or later interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_2_plus_stage_associated_date?: string | null;
		/** The date time when the offer is created. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		offer_stage_associated_date?: string | null;
		/** The date time when the candidate is placed for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		placed_stage_associated_date?: string | null;
		/** The date time when the candidate starts working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_start_date?: string | null;
		/** The date time when the candidate ends working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_end_date?: string | null;
		/** The date time when the invoice is created for this job application. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_stage_associated_date?: string | null;
		/** The date time when the record was rejected. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		rejected_date?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		substatus?: {
			/** ID */
			id?: number | null;
			/** The name. */
			name?: string | null;
			/** Hex Code */
			color_code?: string | null;
		} | null;
		valid_move_forward_stages?: Array<string | null> | null;
		/** Number of candidate's documents shared to customer portal. */
		customer_portal_document_count?: number | null;
		/** The date time when the record was last modified. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		modified_date?: string | null;
		candidate_status?: string | null;
		/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
		candidate_status_id?: number | null;
		/** Total amount of profit */
		profit?: number | null;
		/** Formatted profit rate */
		formatted_profit?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** Placement id */
		placement_id?: number | null;
		/** The application source id. [Please refer to reference section of application source](#operation/getCandidatesources). */
		application_source_id?: number | null;
		/** ID of user in vincere */
		application_user_id?: number | null;
		/** ID of user in vincere */
		shortlisted_user_id?: number | null;
		/** URL of the offer PDF sent to candidate */
		offer_pdf_url?: string | null;
		work_address?: {
			/** ID of location in Vincere */
			id?: number | null;
			/** Location name */
			location_name?: string | null;
			/** Address of the location */
			address?: string | null;
			/** Address line 1 of the location */
			address_line1?: string | null;
			/** Address line 2 of the location */
			address_line2?: string | null;
			district_suburb?: string | null;
			town_city?: string | null;
			/** postal code */
			zip_postal_code?: string | null;
			/** Ex USA, Please refer to country reference section */
			country?: string | null;
			state?: string | null;
			/** The nearest train station */
			nearest_train_stn?: string | null;
			/** A list of the enum values separated by comma. */
			types?: string | null;
			/** Phone number */
			phone_number?: string | null;
			/** Note */
			note?: string | null;
		} | null;
		/** Date of the first interview. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		first_interview_date?: string | null;
		/** Date of subsequent interviews. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		second_plus_interview_date?: string | null;
	}> | null;
};

export type VincerePositionIdApplicationsGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Application id */
		id?: number | null;
		/** External Reference id */
		external_id?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		/** ID of position */
		job_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		job_type?: VincereCandidateDesiredjobtypesRequest | null;
		/** The category of job. */
		job_category?: string | null;
		/** Company Name */
		company_name?: string | null;
		/** Company id */
		company_id?: number | null;
		/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
		stage?: string | null;
		/** The status of the job in the corresponding stage. */
		status?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** The date time when the candidate is added to the job. If not specified, and the application is created with stage APPLICATION, it will default to the current time. If not specified, and the application is created with stage SHORTLISTED, it will default to take the same value as… */
		application_stage_associated_date?: string | null;
		/** The date time when the candidate is shortlisted to the job. If not specified, and the application is created with stage SHORTLISTED, it will default to the current time. If not specified, and the application is created with stage SENT, it will default to take the same value as… */
		shortlisted_stage_associated_date?: string | null;
		/** The date time when the candidate's CV is sent to the company. This field is only taken into account if the application is created with stage SENT. It will default to the current time if not specified. Date time must be is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		cv_sent_stage_associated_date?: string | null;
		/** The date time when the schedule for the first interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_1_stage_associated_date?: string | null;
		/** The date time when the schedule for the second or later interview is sent. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		interview_2_plus_stage_associated_date?: string | null;
		/** The date time when the offer is created. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		offer_stage_associated_date?: string | null;
		/** The date time when the candidate is placed for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		placed_stage_associated_date?: string | null;
		/** The date time when the candidate starts working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_start_date?: string | null;
		/** The date time when the candidate ends working for the job. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_end_date?: string | null;
		/** The date time when the invoice is created for this job application. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_stage_associated_date?: string | null;
		/** The date time when the record was rejected. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		rejected_date?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		substatus?: {
			/** ID */
			id?: number | null;
			/** The name. */
			name?: string | null;
			/** Hex Code */
			color_code?: string | null;
		} | null;
		valid_move_forward_stages?: Array<string | null> | null;
		/** Number of candidate's documents shared to customer portal. */
		customer_portal_document_count?: number | null;
		/** The date time when the record was last modified. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		modified_date?: string | null;
		candidate_status?: string | null;
		/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
		candidate_status_id?: number | null;
		/** Total amount of profit */
		profit?: number | null;
		/** Formatted profit rate */
		formatted_profit?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** Placement id */
		placement_id?: number | null;
		/** The application source id. [Please refer to reference section of application source](#operation/getCandidatesources). */
		application_source_id?: number | null;
		/** ID of user in vincere */
		application_user_id?: number | null;
		/** ID of user in vincere */
		shortlisted_user_id?: number | null;
		/** URL of the offer PDF sent to candidate */
		offer_pdf_url?: string | null;
		work_address?: {
			/** ID of location in Vincere */
			id?: number | null;
			/** Location name */
			location_name?: string | null;
			/** Address of the location */
			address?: string | null;
			/** Address line 1 of the location */
			address_line1?: string | null;
			/** Address line 2 of the location */
			address_line2?: string | null;
			district_suburb?: string | null;
			town_city?: string | null;
			/** postal code */
			zip_postal_code?: string | null;
			/** Ex USA, Please refer to country reference section */
			country?: string | null;
			state?: string | null;
			/** The nearest train station */
			nearest_train_stn?: string | null;
			/** A list of the enum values separated by comma. */
			types?: string | null;
			/** Phone number */
			phone_number?: string | null;
			/** Note */
			note?: string | null;
		} | null;
		/** Date of the first interview. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		first_interview_date?: string | null;
		/** Date of subsequent interviews. Format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		second_plus_interview_date?: string | null;
	}> | null;
};

export type VincerePositionIdBranchesGetRes = Array<{
	/** The id of branch. Please see reference list for branch */
	id?: number | null;
	/** Branch name */
	name?: string | null;
}>;

export type VincerePositionIdBranchesPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdBrandsGetRes = Array<{
	/** The id of brand. Please see reference list for brand */
	id?: number | null;
	/** Brand name */
	name?: string | null;
}>;

export type VincerePositionIdBrandsPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdCompensationGetRes = {
	/** Contract Length */
	contract_length?: number | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency?: string | null;
	/** Formatted Pay Rate (e.g. USD $55,000.00) */
	formatted_pay_rate?: string | null;
	/** Formatted Salary Range From */
	formatted_salary_from?: string | null;
	/** Formatted Salary Range To */
	formatted_salary_to?: string | null;
	/** ID of compensation */
	id?: number | null;
	/** Pay rate */
	pay_rate?: number | null;
	/** Salary Range From */
	salary_from?: number | null;
	/** Salary Range To */
	salary_to?: number | null;
	/** Salary type */
	salary_type?: string | null;
	/** This is check use quick fee forecast */
	use_quick_fee_forecast?: boolean | null;
	/** Total percentage fee */
	quick_fee?: number | null;
	/** Total amount of profit */
	profit?: number | null;
	/** Total amount of profit per hour */
	profit_per_hour?: number | null;
	/** Total amount of profit per day */
	profit_per_day?: number | null;
	/** Total amount of profit per week */
	profit_per_week?: number | null;
	/** Total amount of profit per month */
	profit_per_month?: number | null;
	/** Total amount of profit per year */
	profit_per_year?: number | null;
	/** Formatted profit rate per hour */
	formatted_profit_per_hour?: string | null;
	/** Formatted profit rate per day */
	formatted_profit_per_day?: string | null;
	/** Formatted profit rate per week */
	formatted_profit_per_week?: string | null;
	/** Formatted profit rate per month */
	formatted_profit_per_month?: string | null;
	/** Formatted profit rate per year */
	formatted_profit_per_year?: string | null;
	/** Total cost of pay rate. */
	total_cost?: number | null;
	/** Formatted with currency symbol. */
	formatted_total_cost?: string | null;
	/** Is excluding deduction from rate or not. */
	excluding_deduction?: boolean | null;
	deductions?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
	}> | null;
	loadings?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		/** List of index that used to calculate */
		calc_links?: Array<number | null> | null;
		/** List of rate id which this cost is applied to */
		apply_to_pay?: Array<number | null> | null;
	}> | null;
	allowance_statutory?: VincereJsonValue | null;
	job_type?: VincereCandidateDesiredjobtypesRequest | null;
	/** Employment Type. Please refer to reference section of employment type for possible values. */
	employment_type?: string | null;
	/** The length of contract */
	mths_year?: number | null;
	/** Salary per month */
	salary_rate_per_month?: number | null;
	/** Formatted Salary rate per month */
	formatted_salary_rate_per_month?: string | null;
	/** Total salary per year */
	annual_salary?: number | null;
	/** Formatted Salary rate per year */
	formatted_annual_salary?: string | null;
	/** Total salary include tax */
	gross_annual_salary?: number | null;
	/** Formatted gross salary annual */
	formatted_gross_annual_salary?: string | null;
	/** Formatted profit rate */
	formatted_profit?: string | null;
	incentives?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		/** a description. */
		description?: string | null;
	}> | null;
	exempt_incentives?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		/** a description. */
		description?: string | null;
		/** Pay rate with include tax and allowances */
		charge_rate?: number | null;
		threshold?: boolean | null;
		budget_by?: string | null;
	}> | null;
	optional_factors?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		add_to_margin?: boolean | null;
		add_to_charge_rate?: boolean | null;
		add_to_pay_rate?: boolean | null;
		/** Index */
		index?: number | null;
		/** List of index that used to calculate */
		calc_links?: Array<number | null> | null;
		threshold?: boolean | null;
		/** List of rate id which this cost is applied to */
		apply_to_pay?: Array<number | null> | null;
	}> | null;
	stat_gov_taxes?: Array<{
		/** The name. */
		name?: string | null;
		/** This same tax name */
		type_of_taxes?: string | null;
		employer_contribution_percentage?: number | null;
		employee_contribution_percentage?: number | null;
		employer_contribution_amount?: number | null;
		employee_contribution_amount?: number | null;
	}> | null;
	/** Number of paid holiday */
	annual_paid_holidays?: number | null;
	/** Number of working hours per day */
	working_hours_per_day?: number | null;
	/** Number of working hours per week */
	working_hours_per_week?: number | null;
	/** Number of working day per month */
	working_days_per_month?: number | null;
	/** Number of paid sick day per yeary */
	annual_paid_sick_days?: number | null;
	/** Number of working day per week */
	working_days_per_week?: number | null;
	/** Number of working day per month */
	working_weeks_per_month?: number | null;
	/** Fee model name only for permanent job */
	fee_model_name?: string | null;
	/** Fee model type only for permanent job */
	fee_model_type?: string | null;
	/** This is same job type */
	fee_model_detail_job_type?: string | null;
	/** This is fee rate only on fee model */
	fee_model_fee_rate?: number | null;
	/** Append gross annual salary on fee model */
	fee_model_gross_annual_salary?: boolean | null;
	/** Append incentives guarantee on fee model */
	fee_model_incentives_guarantee?: boolean | null;
	/** Append exempt incentives */
	fee_model_exempt_incentives?: boolean | null;
	/** Append stat gov taxes on fee model */
	fee_model_stat_gov_taxes?: boolean | null;
	/** Append optional factor on fee model */
	fee_model_optional_factor?: boolean | null;
	/** True if have fee model comment */
	fee_model_comment?: boolean | null;
	/** Check fixed period or no fixed period */
	fee_model_contract_period?: string | null;
	/** Start date fee model. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	fee_model_start_date?: string | null;
	/** Start date fee model. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	fee_model_invoice_date?: string | null;
	/** Invoice payment term */
	fee_model_invoice_payment_term?: number | null;
	/** Same currency of job */
	fee_model_fixed_fee_currency?: string | null;
	/** Only on fee model retainer */
	fee_model_fixed_fee_amount?: number | null;
	/** Only on fee model retainer */
	formatted_fee_model_fixed_fee_amount?: string | null;
	/** Content of fee model comment */
	fee_model_fixed_fee_comment?: string | null;
	/** Same job currency */
	fee_model_retainer_currency?: string | null;
	/** Only on fee model retainer */
	fee_model_retainer_comment?: string | null;
	fee_model_retainer_details?: Array<{
		amount?: number | null;
		/** Invoice fee model date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_date?: string | null;
		/** a description. */
		description?: string | null;
	}> | null;
	/** Total fee model retainer amount */
	fee_model_retainer_total_amount?: number | null;
	/** This comment content when check no feemodel payable */
	fee_model_no_fee_payable_description?: string | null;
	/** This is number of base pay on Monthy, Daily, Yearly */
	interval_base_pay?: number | null;
	formatted_interval_base_pay?: string | null;
	/** This is number of base charge on Monthy, Daily, Yearly */
	interval_base_charge?: number | null;
	formatted_interval_base_charge?: string | null;
	/** This is number of base profit on Monthy, Daily, Yearly */
	interval_base_profit?: number | null;
	formatted_interval_base_profit?: string | null;
	/** This is number of total contract pay */
	total_contract_pay?: number | null;
	formatted_total_contract_pay?: string | null;
	/** This is number of total contract charge */
	total_contract_charge?: number | null;
	formatted_total_contract_charge?: string | null;
	/** This is number of total contract profit */
	total_contract_profit?: number | null;
	formatted_total_contract_profit?: string | null;
	/** This is get from job with three value */
	time_management?: string | null;
	/** This is pay interval, HOURLY, WEEEKLY, MONTHY,...[Please reference the list of contract pay intervals](#operation/getPayintervals) */
	pay_interval?: string | null;
	/** This is the unit type for the contract length. [Please reference the list of contract length types](#operation/getContractlengthtypes) */
	contract_length_type?: string | null;
	/** Minium of pay salary */
	pay_range_from?: number | null;
	/** Maxium of pay salary */
	pay_range_to?: number | null;
	formatted_pay_range_from?: string | null;
	formatted_pay_range_to?: string | null;
	/** Pay rate with not contain tax and allowances */
	base_pay_rate?: number | null;
	formatted_base_pay_rate?: string | null;
	/** Cost number */
	on_costs_number?: number | null;
	formatted_on_costs_number?: string | null;
	/** Cost number in percentage */
	on_costs_percentage_in_decimal?: number | null;
	/** Pay rate with include tax and allowances */
	total_pay_rate?: number | null;
	formatted_total_pay_rate?: string | null;
	/** Profit and margin percentage */
	margin_percentage_in_decimal?: number | null;
	/** Profit and margin percentage */
	markup_percentage_in_decimal?: number | null;
	/** Profit and margin percentage */
	profit_margin?: number | null;
	formatted_profit_margin?: string | null;
	/** Pay rate with include tax and allowances */
	charge_rate?: number | null;
	formatted_charge_rate?: string | null;
	/** Select pay type */
	total_pay_calculation?: string | null;
	/** Select charge type. [Please refer to reference section for charge types](#operation/getCalculatecharges). */
	calculate_charge_using?: string | null;
	/** Start day working of week */
	start_of_week?: string | null;
	/** Pay period */
	pay_cycle?: string | null;
	/** Astute rate only on time managerment Astute Payroll */
	astute_pay_cycle_id?: number | null;
	/** Astute rule only on time managerment Astute Payroll */
	astute_rule_group_id?: number | null;
	/** Astute rate only on time managerment Astute Payroll */
	astute_rate_card_id?: number | null;
	/** Only on Pay cycle Semi-monthy */
	first_half_of_month?: number | null;
	/** Only on Pay cycle Semi-monthy */
	second_half_of_month?: number | null;
	pay_and_charge_incl_overtimes?: Array<{
		/** The name. */
		pay_name?: string | null;
		/** Pay rate */
		pay_rate?: number | null;
		/** Formatted Pay Rate (e.g. USD $55,000.00) */
		formatted_pay_rate?: string | null;
		/** Cost number */
		on_costs_number?: number | null;
		formatted_on_costs_number?: string | null;
		/** Pay rate with include tax and allowances */
		total_pay_rate?: number | null;
		formatted_total_pay_rate?: string | null;
		/** Pay rate with include tax and allowances */
		charge_rate?: number | null;
		formatted_charge_rate?: string | null;
		/** Profit and margin percentage */
		profit_margin?: number | null;
		formatted_profit_margin?: string | null;
		/** Timetemp pay level */
		pay_level?: number | null;
		/** Total cost of pay rate. */
		total_cost?: number | null;
		/** Formatted with currency symbol. */
		formatted_total_cost?: string | null;
		deduction?: number | null;
		formatted_deduction?: string | null;
		loadings?: number | null;
		formatted_loadings?: string | null;
		/** Percentage of base pay rate. */
		multiplier_percent?: number | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** Index */
		index?: number | null;
	}> | null;
	allowances_subject_to_stat_govt_taxes?: Array<{
		/** The name. */
		name?: string | null;
		percentage_in_decimal?: number | null;
		/** a description. */
		description?: string | null;
	}> | null;
	allowances_not_subject_to_stat_govt_taxes?: Array<{
		/** The name. */
		name?: string | null;
		/** Type of the value, either an amount of a percentage */
		fixed_or_percentage?: string | null;
		/** This 0.08 formatt when PERCENTAGE or 120.0 formatt when FIXED */
		number_or_percentage?: number | null;
		/** a description. */
		description?: string | null;
	}> | null;
	contract_based_optional_factors?: Array<{
		enter_item_here?: string | null;
		percentage_in_decimal?: number | null;
		/** a description. */
		description?: string | null;
	}> | null;
	pto_paid_time_off_in_hours?: Array<{
		code_name?: string | null;
		code_type?: string | null;
		accrual_tracking?: boolean | null;
		charge_to_client?: boolean | null;
		paid_hours?: number | null;
	}> | null;
	timesheets_pay_rules?: Array<{
		rules?: string | null;
		hours?: number | null;
		hours_to?: string | null;
		hours_from?: string | null;
		period?: string | null;
		apply_pay_name?: string | null;
	}> | null;
	timesheets_pay_rule_exceptions?: Array<{
		rules?: string | null;
		hours?: number | null;
		hours_to?: string | null;
		hours_from?: string | null;
		period?: string | null;
		apply_pay_name?: string | null;
	}> | null;
	fee_model_invoice_pay_interval?: string | null;
	/** Invoice sent */
	invoice_sent?: number | null;
	/** Invoice balance */
	invoice_balance?: number | null;
};

export type VincerePositionIdCompensationPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdCustomfieldsGetRes = Array<{
	/** The unique key to identify the custom field in Vincere */
	key?: string | null;
	/** Field type. */
	type?: string | null;
	/** Please use field_values instead. */
	field_value_ids?: Array<number | null> | null;
	/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
	field_values?: Array<number | null> | null;
	/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
	field_value?: string | null;
	/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
	date_value?: string | null;
	element_value_groups?: string | null;
}>;

export type VincerePositionIdCustomfieldsPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdFileDocIdDeleteRes = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincerePositionIdFileDocIdGetRes = {
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** ID of position */
	job_id?: number | null;
};

export type VincerePositionIdFilePostRes = {
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** ID of position */
	job_id?: number | null;
};

export type VincerePositionIdFilesGetRes = Array<{
	/** Document type ID. */
	document_type_id?: number | null;
	/** Name of the document. */
	file_name?: string | null;
	/** Document ID. */
	id?: number | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	uploaded_date?: string | null;
	/** Contact id */
	contact_id?: number | null;
}>;

export type VincerePositionIdFunctionalexpertiseFuncIdSubfunctionalexpertisesGetRes =
	Array<{
		/** ID of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
		id?: number | null;
		/** Name of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
		name?: string | null;
		/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
		functional_expertise_id?: number | null;
	}>;

export type VincerePositionIdFunctionalexpertiseFuncIdSubfunctionalexpertisesPutRes =
	{
		/** ID of position */
		id?: number | null;
	};

export type VincerePositionIdFunctionalexpertisesGetRes = Array<{
	/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	id?: number | null;
	/** Name of functional expertise in Vincere. Please refer to reference section of functional expertise. */
	name?: string | null;
}>;

export type VincerePositionIdFunctionalexpertisesPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdFunctionalexpertisesSubfunctionalexpertisesPutRes =
	{
		/** ID of position */
		id?: number | null;
	};

export type VincerePositionIdGetRes = {
	/** Summary */
	summary?: string | null;
	/** ID of position */
	id?: number | null;
	/** External Reference id */
	external_id?: string | null;
	/** Job Title */
	job_title?: string | null;
	job_type?: VincereCandidateDesiredjobtypesRequest | null;
	job_sub_type?: (string | null | VincereJsonValue) | null;
	/** The category of job. */
	category?: string | null;
	/** Employment Type. Please refer to reference section of employment type for possible values. */
	employment_type?: string | null;
	/** Head count */
	head_count?: number | null;
	/** Open Date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	open_date?: string | null;
	/** Close Date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	close_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	published_date?: string | null;
	/** Public Description */
	public_description?: string | null;
	/** Internal Description */
	internal_description?: string | null;
	/** Contact id */
	contact_id?: number | null;
	/** Company id */
	company_id?: number | null;
	/** Note */
	note?: string | null;
	/** Industry id. Please refer to reference section of industry. */
	industry_id?: number | null;
	/** Hot End Date Time for the job. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	hot_end_date?: string | null;
	compensation?: {
		/** ID of compensation */
		id?: number | null;
		/** Contract Length */
		contract_length?: number | null;
		/** This is the unit type for the contract length. [Please reference the list of contract length types](#operation/getContractlengthtypes) */
		contract_length_type?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** Salary type */
		salary_type?: string | null;
		/** Pay rate */
		pay_rate?: number | null;
		/** Formatted Pay Rate (e.g. USD $55,000.00) */
		formatted_pay_rate?: string | null;
		/** Salary Range From */
		salary_from?: number | null;
		/** Salary Range To */
		salary_to?: number | null;
		/** Formatted Salary Range From */
		formatted_salary_from?: string | null;
		/** Formatted Salary Range To */
		formatted_salary_to?: string | null;
		/** This is check use quick fee forecast */
		use_quick_fee_forecast?: boolean | null;
		/** Total percentage fee */
		quick_fee?: number | null;
		/** Total amount of profit */
		profit?: number | null;
	} | null;
	/** Company location id. */
	company_location_id?: number | null;
	/** True if this is a floated job. */
	floated_job?: boolean | null;
	auto_submit_candidate?: boolean | null;
	visible_to_all?: boolean | null;
	/** From 1 to 10. */
	sourcing_difficulty?: number | null;
	/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	registration_date?: string | null;
	/** The last date the job is posted in Indeed. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	indeed_published_date?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	updated_timestamp?: string | null;
	/** ID of an user in Vincere */
	update_user_id?: number | null;
	/** ID of an user in Vincere */
	creator_id?: number | null;
	percentage_placement?: number | null;
	/** This is set forecast_annual_fee set for position. */
	forecast_annual_fee?: number | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies) Note: Forecast fee currency is not available for Perm job, sub type = Retained. This should be same as currency of compensation. */
	forecast_annual_fee_currency?: string | null;
	/** Projected placement date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	projected_placement_date?: string | null;
	difficulty_level?: number | null;
	reason_for_difficulty?: string | null;
	hiring_line_manager?: string | null;
	/** Contact id */
	internal_recruiter_contact_id?: number | null;
	/** Contact id */
	site_manager_contact_id?: number | null;
	/** Skill Summary, skills are deliminated by comma, i.e. "," */
	skill_keywords?: string | null;
	private_job?: boolean | null;
	/** Candidate live list url */
	live_list_url?: string | null;
	/** The maximum stage an application has reached for the job. [Please reference the list of stages of an application](#operation/countAppByCandAndStage) */
	max_stage?: string | null;
	/** The number of active candidates that have applied to the job */
	active_candidate_count?: number | null;
	/** Status id */
	status_id?: number | null;
	/** Flag set to true if the job was converted from a job lead */
	from_job_lead_converted?: boolean | null;
	/** Deal ID */
	deal_id?: number | null;
	job_teams?: Array<number | null> | null;
};

export type VincerePositionIdLogoGetRes = {
	/** Name of the document. */
	file_name?: string | null;
	/** Download url of the document. THIS URL IS ONLY AVAILABLE FOR 24h. */
	url?: string | null;
};

export type VincerePositionIdOnboardingRequireddocumentsGetRes = Array<{
	/** Document ID. */
	id?: number | null;
	/** a description. */
	description?: string | null;
	/** ID of position */
	job_id?: number | null;
	/** Document type ID. */
	document_type_id?: number | null;
	/** document type name. */
	document_type_name?: string | null;
}>;

export type VincerePositionIdOwnersGetRes = Array<{
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency?: string | null;
	/** yyyy-MM-dd */
	date_format?: string | null;
	/** True or false */
	deactivated?: boolean | null;
	/** Language code. Refer to all language codes <a href="#tag/references/paths/~1def~1languages/get">here</a> */
	display_language?: string | null;
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
	/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	insert_timestamp?: string | null;
	/** The last update on user's information. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_updated_timestamp?: string | null;
	/** This is timezone name */
	timezone?: string | null;
	/** Location name */
	user_location?: string | null;
	phone_number?: string | null;
	/** The user avatar */
	photo_url?: string | null;
	/** True or false */
	is_primary?: boolean | null;
}>;

export type VincerePositionIdOwnersPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdPlacementsGetRes = Array<{
	/** Placement id */
	placement_id?: number | null;
	/** Candidate id */
	candidate_id?: number | null;
	/** This is date move candidate offer to Placed Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	placed_date?: string | null;
	/** ID of an user in Vincere */
	placed_by?: number | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	offer_date?: string | null;
	/** This is date working Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	placement_date?: string | null;
	/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	start_date?: string | null;
	/** Placement end date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	end_date?: string | null;
	/** This is status of placed */
	status?: string | null;
	/** Application id */
	application_id?: number | null;
}>;

export type VincerePositionIdPositionstatusGetRes = {
	/** Status id */
	status_id?: number | null;
};

export type VincerePositionIdPositionstatusPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdRatingskillRIdPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdRatingskillsGetRes = Array<{
	/** ID */
	id?: number | null;
	/** Job id */
	position_id?: number | null;
	/** The order of the rating skill among the list of skills of the job. */
	order?: number | null;
	/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	registration_date?: string | null;
	/** A skill for job */
	skill?: string | null;
}>;

export type VincerePositionIdRatingskillsPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdScreeningquestionQIdPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdScreeningquestionsGetRes = Array<{
	/** ID */
	id?: number | null;
	/** Job id */
	position_id?: number | null;
	/** Question text */
	question?: string | null;
	/** Yes or no */
	success_answer?: string | null;
	/** Yes or no */
	fail_answer?: string | null;
	/** The order of the question among the list of questions of the job. */
	order?: number | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	registration_date?: string | null;
}>;

export type VincerePositionIdScreeningquestionsPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdSubindustriesGetRes = Array<{
	/** The sub-industry id. Please refer to reference section of sub-industry. */
	id?: number | null;
	/** The sub-industry name. */
	name?: string | null;
	/** Industry id. Please refer to reference section of industry. */
	parent_id?: number | null;
}>;

export type VincerePositionIdSubindustriesPutRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionIdUnlinkDealPutRes = {
	/** Status of action. */
	status?: string | null;
	/** List of errors */
	errors?: Array<VincereJsonValue> | null;
};

export type VincerePositionPostRes = {
	/** ID of position */
	id?: number | null;
};

export type VincerePositionSearchMatrixVarsGetRes = {
	/** Entity of objects */
	category?: string | null;
	result?: {
		/** From the set of matched results, return record numbers start from. */
		start?: number | null;
		/** Total matched results. */
		total?: number | null;
		items?: Array<{
			job_type?: VincereCandidateDesiredjobtypesRequest | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			closed_date?: string | null;
			/** Employment Type. Please refer to reference section of employment type for possible values. */
			employment_type?: string | null;
			/** A text. */
			public_description?: string | null;
			/** A text. */
			formatted_salary_to?: string | null;
			/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
			forecast_annual_fee_currency?: string | null;
			/** 0 or 1 */
			private_job?: number | null;
			/** A text. */
			description?: string | null;
			owners?: Array<{
				/** ID of an user in Vincere */
				id?: number | null;
				/** User name */
				name?: string | null;
				/** Email */
				email?: string | null;
			}> | null;
			/** A text. */
			contact_id?: string | null;
			/** True or false */
			from_job_lead_converted?: boolean | null;
			last_update_by?: {
				/** ID of an user in Vincere */
				id?: number | null;
				/** User name */
				name?: string | null;
				/** Email */
				email?: string | null;
			} | null;
			/** A text. */
			salary_from?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			last_update?: string | null;
			contact?: {
				/** Contact id */
				id?: number | null;
				/** First Name */
				firstName?: string | null;
				/** Last Name */
				lastName?: string | null;
				/** Middle Name */
				middleName?: string | null;
			} | null;
			/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
			currency?: string | null;
			company?: {
				/** Company id */
				id?: number | null;
				/** Company Name */
				name?: string | null;
			} | null;
			/** ID of position */
			id?: number | null;
			/** A text. */
			company_location_id?: string | null;
			/** A text. */
			job_title?: string | null;
			/** A text. */
			internal_description?: string | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			open_date?: string | null;
			brands?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** A text. */
			company_id?: string | null;
			/** An integer. */
			no_of_active_applications?: number | null;
			/** A text. */
			salary_to?: string | null;
			/** A text. */
			forecast_annual_fee?: string | null;
			/** A text. */
			live_list_url?: string | null;
			/** A text. */
			photo?: string | null;
			/** Head count */
			head_count?: number | null;
			created_by?: {
				/** ID of an user in Vincere */
				id?: number | null;
				/** User name */
				name?: string | null;
				/** Email */
				email?: string | null;
			} | null;
			/** A text. */
			formatted_pay_rate?: string | null;
			/** A text. */
			job_status?: string | null;
			sfe?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** A text. */
			formatted_salary_from?: string | null;
			location?: {
				/** ID of location in Vincere */
				id?: number | null;
				/** Address of the location */
				address?: string | null;
				/** District name */
				district?: string | null;
				/** City name */
				city?: string | null;
				state?: string | null;
				/** Location name */
				location_name?: string | null;
				/** Address line 1 of the location */
				address_line1?: string | null;
				/** Address line 2 of the location */
				address_line2?: string | null;
				post_code?: string | null;
				/** Code of country */
				country_code?: string | null;
				/** Ex USA, Please refer to country reference section */
				country?: string | null;
				/** Nearest Train Station */
				nearest_train_station?: string | null;
				longitude?: number | null;
				latitude?: number | null;
				location_types?: Array<string | null> | null;
				/** Billing group name */
				billing_group_name?: string | null;
				/** Trading name */
				trading_name?: string | null;
				general_po_number?: string | null;
				tax_exempt?: boolean | null;
				company_number?: string | null;
				/** Business number */
				business_number?: string | null;
				/** Company payment term */
				company_payment_term?: string | null;
				/** Indicate this is a primary billing address */
				primary_billing_address?: boolean | null;
				/** Billing account code */
				billing_account_code?: string | null;
			} | null;
			/** Created Date */
			created_date?: string | null;
			/** Salary type */
			salary_type?: string | null;
			/** An integer. */
			category?: number | null;
			/** A text. */
			pay_rate?: string | null;
			fe?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** This is pay interval, HOURLY, WEEEKLY, MONTHY,...[Please reference the list of contract pay intervals](#operation/getPayintervals) */
			pay_interval?: string | null;
			/** A text. */
			contract_length?: string | null;
			/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
			max_stage?: string | null;
			/** External Reference id */
			external_id?: string | null;
		}> | null;
	} | null;
};

export type VincereReportStatisticsFiltersGetRes = {
	users?: Array<{
		/** Email */
		email?: string | null;
		/** ID of an user in Vincere */
		id?: number | null;
		/** Name */
		full_name?: string | null;
		/** A text. */
		time_zone?: string | null;
		/** A text. */
		date_format?: string | null;
	}> | null;
};

export type VincereReportStatisticsGetRes = {
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency?: string | null;
	/** An integer. */
	open_job_num?: number | null;
	/** An integer. */
	job_forecast?: number | null;
	/** An integer. */
	interview_num?: number | null;
	/** An integer. */
	interview_forecast?: number | null;
	/** An integer. */
	placement_num?: number | null;
	/** An integer. */
	placement_profit?: number | null;
	/** An integer. */
	new_candidate_num?: number | null;
	/** An integer. */
	shortlisted_num?: number | null;
	/** An integer. */
	sent_num?: number | null;
	/** An integer. */
	floated_num?: number | null;
	/** An integer. */
	candidate_calls_num?: number | null;
	/** An integer. */
	emails_sent_num?: number | null;
	/** An integer. */
	emails_received_num?: number | null;
	/** An integer. */
	contact_meetings_num?: number | null;
	/** An integer. */
	candidate_meetings_num?: number | null;
};

export type VincereResumeParsePostRes = {
	/** Affiliations */
	affiliations?: string | null;
	/** The candidate availability for job application. */
	availability?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	availability_start?: string | null;
	/** ID of candidate source in Vincere. [Please refer to the reference section for candidate source](#get-/candidatesources). */
	candidate_source_id?: number | null;
	/** The number of previous employers */
	company_count?: number | null;
	/** Company Name */
	company_name?: string | null;
	company_number?: string | null;
	/** Contract Interval. */
	contract_interval?: string | null;
	/** Pay rate */
	contract_rate?: number | null;
	/** Please refer to reference section of countries */
	country_of_domicile?: string | null;
	/** ID of an user in Vincere */
	creator_id?: number | null;
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency_type?: string | null;
	/** The bonus. */
	current_bonus?: number | null;
	/** Salary amount */
	current_salary?: number | null;
	/** Date of Birth. Must be in format \yyyy-MM-dd'T'HH:mm:ss.SSS'Z'\ */
	date_of_birth?: string | null;
	/** The desired bonus. */
	desired_bonus?: number | null;
	/** Pay rate */
	desired_contract_rate?: number | null;
	/** Salary amount */
	desired_salary?: number | null;
	/** Salary amount */
	desired_salary_monthly?: number | null;
	/** Driving License Number */
	driving_license_number?: string | null;
	/** Driving License Type */
	driving_license_type?: string | null;
	/** Education Summary */
	education_summary?: string | null;
	/** Email */
	email?: string | null;
	/** Employment type. */
	employment_type?: string | null;
	/** Experience */
	experience?: string | null;
	/** External Reference id */
	external_id?: string | null;
	/** Emergency Name */
	emergency_name?: string | null;
	/** Emergency Phone */
	emergency_phone?: string | null;
	/** Emergency Relationship */
	emergency_relationship?: string | null;
	/** Emergency Email */
	emergency_email?: string | null;
	/** Facebook Url */
	facebook?: string | null;
	/** First Name */
	first_name?: string | null;
	/** First Name Kana */
	first_name_kana?: string | null;
	/** Gender */
	gender?: string | null;
	/** accepted gender title. Expected values are: Mr., Mrs., Ms., Miss., Dr., Captain */
	gender_title?: string | null;
	/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
	highest_job_application_stage?: string | null;
	/** Home phone */
	home_phone?: string | null;
	/** Candidate id */
	id?: number | null;
	/** IELTS Score */
	ielts_score?: number | null;
	/** Keywords. Multiple keywords should be separated by commas */
	keyword?: string | null;
	/** Last Name */
	last_name?: string | null;
	/** Last Name Kana */
	last_name_kana?: string | null;
	/** Contact id */
	linked_contact_id?: number | null;
	/** LinkedIn Url */
	linked_in?: string | null;
	/** Marital Status. Please refer to reference section for Marital Status */
	marital_status?: string | null;
	/** Please refer to reference section of meetingstatuses. */
	met_status?: string | null;
	/** Middle Name */
	middle_name?: string | null;
	/** Middle Name Kana */
	middle_name_kana?: string | null;
	/** Mobile */
	mobile?: string | null;
	/** Nationality. Please refer to reference section for nationality */
	nationality?: string | null;
	/** Nearest Train Station */
	nearest_train_station?: string | null;
	/** Note */
	note?: string | null;
	/** ID of an user in Vincere */
	note_by?: number | null;
	/** Date Time for last modification of the note. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	note_on?: string | null;
	/** Notice period (in days) */
	notice_days?: number | null;
	/** Objective */
	objective?: string | null;
	/** Other benefits */
	other_benefits?: string | null;
	/** Candidate payment type, including PAYG, PAYE or LTD_CO (Ltd Co. or corporation) */
	payment_type?: string | null;
	/** Candidate payslip email. It's unique. */
	payslip_email?: string | null;
	/** Passport Number */
	passport_no?: string | null;
	/** Personal Statements */
	personal_statements?: string | null;
	/** Phone number */
	phone?: string | null;
	/** URL where the photo is stored. THE FILE CONTENT MUST BE LESS THAN 800KB. */
	photo_url?: string | null;
	/** Place of Birth */
	place_of_birth?: string | null;
	/** Please refer to reference section of languages */
	preferred_language?: string | null;
	/** Rate */
	present_salary_rate?: number | null;
	/** Publications */
	publications?: string | null;
	/** Reference */
	reference?: string | null;
	/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
	registration_date?: string | null;
	relocate?: boolean | null;
	/** Number of months per year */
	salary_months_per_year?: number | null;
	/** Salary type */
	salary_type?: string | null;
	/** Skill Summary, skills are deliminated by comma, i.e. \,\ */
	skills?: string | null;
	/** Statements */
	statements?: string | null;
	/** Summary */
	summary?: string | null;
	/** TOEIC Score */
	toeic_score?: number | null;
	/** Total gross compensation per year */
	total_gross?: number | null;
	/** Twitter Url */
	twitter?: string | null;
	/** Variant */
	variant?: string | null;
	visa_note?: string | null;
	visa_number?: string | null;
	/** Visa renewal Date Time for the job. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	visa_renewal_date?: string | null;
	visa_status?: string | null;
	visa_type?: string | null;
	/** Website */
	website?: string | null;
	/** Work Email */
	work_email?: string | null;
	/** Work Phone */
	work_phone?: string | null;
	/** Xing Url */
	xing?: string | null;
	/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	updated_timestamp?: string | null;
	/** Nickname (or preferred name) */
	nickname?: string | null;
	/** That "true" is subscribed, "false" is unsubscribed */
	email_subscribed?: boolean | null;
	/** Status id */
	status_id?: number | null;
	candidate_company_address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
	candidate_current_address?: {
		/** ID of location in Vincere */
		id?: number | null;
		/** Location name */
		location_name?: string | null;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		district_suburb?: string | null;
		town_city?: string | null;
		/** postal code */
		zip_postal_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** The nearest train station */
		nearest_train_stn?: string | null;
		/** A list of the enum values separated by comma. */
		types?: string | null;
		phone_number?: string | null;
		/** Note */
		note?: string | null;
	} | null;
	candidate_company_email?: string | null;
	candidate_representative_name?: string | null;
	/** Company bank name. */
	company_bank_name?: string | null;
	/** Company bank branch. */
	company_bank_branch?: string | null;
	/** Company bank account number. */
	company_bank_account_number?: string | null;
	/** Company bank account name. */
	company_bank_account_name?: string | null;
	/** Company bank account swift code. */
	company_bank_account_swift_code?: string | null;
	/** Company bank sort code. */
	company_bank_sort_code?: string | null;
	/** Company BSB number. */
	company_bsb_number?: string | null;
	/** Company default sale tax. */
	company_default_sale_tax_id?: number | null;
	/** Company default sale tax rate. */
	company_default_sale_tax_rate?: string | null;
	/** Company default sale tax number. */
	company_default_sale_tax_number?: string | null;
	/** Company default sale tax registered. */
	company_sale_tax_registered?: number | null;
	/** Company default payment terms. */
	candidate_company_default_payment_terms?: number | null;
	/** ID of umbrella company in Vincere */
	umbrella_company_id?: number | null;
	ft_candidate?: {
		/** FastTrack360 Candidate's Office Code */
		office_code?: string | null;
		/** FastTrack360 Candidate's Status */
		status?: string | null;
		/** FastTrack360 Candidate's Skill Group */
		skill_group?: string | null;
		/** FastTrack360 Candidate's Position */
		position?: string | null;
	} | null;
	education_details?: Array<{
		course?: string | null;
		degree_name?: string | null;
		department?: string | null;
		/** a description. */
		description?: string | null;
		/** Please refer to the reference section of education levels */
		education_level?: string | null;
		gpa?: string | null;
		grade?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		graduation_date?: string | null;
		honorific?: string | null;
		honors?: string | null;
		institution_address?: string | null;
		institution_name?: string | null;
		major?: string | null;
		minor?: string | null;
		qualification?: string | null;
		school_name?: string | null;
		school_address?: string | null;
		/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date?: string | null;
		thesis?: string | null;
		training?: string | null;
		/** School Logo */
		school_logo?: string | null;
	}> | null;
	work_experiences?: Array<{
		/** Address of the location */
		address?: string | null;
		/** Company Name */
		company_name?: string | null;
		/** True if candidate is currently working for this company. Otherwise, it should be false. */
		current_employer?: boolean | null;
		experience_in_company?: string | null;
		/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
		functional_expertise_id?: number | null;
		/** Industry id. Please refer to reference section of industry. */
		industry_id?: number | null;
		/** The sub-industry id. Please refer to reference section of sub-industry. */
		sub_industry_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		/** ID of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
		sub_function_id?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_from?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		work_to?: string | null;
		/** Company Logo */
		company_logo?: string | null;
	}> | null;
	/** Resume parsing log ID. */
	parsing_log_id?: number | null;
};

export type VincereSettingOfferapprovalGetRes = {
	/** True or false */
	mandatory?: boolean | null;
};

export type VincereSlice = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	/** Object list. */
	content?: Array<VincereJsonValue> | null;
};

export type VincereStatusMessage = {
	/** The status of data response. */
	status?: string | null;
	/** The message content */
	message?: string | null;
};

export type VincereSubfunctionalexpertisesGetRes = Array<{
	/** String ID used for search */
	value_search?: string | null;
	/** String ID for this Sub-Functional Expertise. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** Functional Expertise ID */
	parent_id?: string | null;
}>;

export type VincereSubindustriesGetRes = Array<{
	/** String ID used for search */
	value_search?: string | null;
	/** String ID for this Sub-Industry. */
	value?: string | null;
	/** a description. */
	description?: string | null;
	/** String ID of Industry */
	parent_id?: string | null;
}>;

export type VincereTalentpoolIdUserUserIdCandidatesGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<VincereCandidateFullResponse> | null;
};

export type VincereTalentpoolsCandidateCandidateIdUserUserIdGetRes = Array<{
	/** Talent pool id */
	id?: number | null;
	/** Distribution list name. */
	name?: string | null;
	/** Last updated date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_updated_date?: string | null;
}>;

export type VincereTalentpoolsCandidateCandidateIdUserUserIdPutRes = {
	/** Candidate id */
	id?: number | null;
};

export type VincereTalentpoolsIdCandidatesPostRes = {
	/** Object list. */
	content?: Array<VincereJsonValue> | null;
	/** Pageable object */
	pageable?: {
		/** Sort object */
		sort?: {
			sorted?: boolean | null;
			unsorted?: boolean | null;
			empty?: boolean | null;
		} | null;
		pageNumber?: number | null;
		pageSize?: number | null;
		offset?: number | null;
		paged?: boolean | null;
		unpaged?: boolean | null;
	} | null;
	/** Total number of pages */
	totalPages?: number | null;
	/** Total number of elements */
	totalElements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	/** If true, this is the first page */
	first?: boolean | null;
	/** Sort object */
	sort?: {
		sorted?: boolean | null;
		unsorted?: boolean | null;
		empty?: boolean | null;
	} | null;
	/** Number of elements */
	numberOfElements?: number | null;
	/** Size of the page */
	size?: number | null;
	/** Number of the page */
	number?: number | null;
	/** If true, the page is empty */
	empty?: boolean | null;
};

export type VincereTalentpoolsUserUserIdGetRes = Array<{
	/** Talent pool id */
	id?: number | null;
	/** Distribution list name. */
	name?: string | null;
	/** Last updated date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_updated_date?: string | null;
}>;

export type VincereTimesheetFilterPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Timesheet id */
		id?: number | null;
		/** Application id */
		application_id?: number | null;
		/** Timezone of the timesheet */
		timezone?: string | null;
		/** Start date of the timesheet */
		start_date?: string | null;
		/** End date of the timesheet */
		end_date?: string | null;
		/** Status of the timesheet */
		timesheet_status?: string | null;
		/** Timestamp when the timesheet was created */
		insert_timestamp?: string | null;
		/** Date when the timesheet was approved */
		approved_date?: string | null;
		/** Date when the timesheet was rejected */
		rejected_date?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** Job id */
		position_id?: number | null;
		/** Offer ID */
		offer_id?: number | null;
		timesheet_items?: Array<{
			/** Timesheet item id */
			id?: number | null;
			/** Id of the parent timesheet */
			timesheet_id?: number | null;
			/** The day of the timesheet item */
			day?: string | null;
			/** Start time of the timesheet item */
			start_time?: string | null;
			/** End time of the timesheet item */
			end_time?: string | null;
			/** Break time in minutes */
			break_time?: number | null;
			/** Worked time in hours */
			worked_time?: number | null;
			/** Shift of the timesheet item */
			shift?: string | null;
			/** Day type of the timesheet item */
			day_type?: string | null;
			/** Name of the approver */
			approver_name?: string | null;
			/** User type of the approver */
			approver_user_type?: string | null;
			/** Date when the timesheet item was approved */
			approved_date?: string | null;
			/** Timestamp when the timesheet item was created */
			insert_timestamp?: string | null;
			/** Additional external attributes of the timesheet item */
			external_map?: Record<string, VincereJsonValue> | null;
		}> | null;
	}> | null;
};

export type VincereUmbrellacompanyIdGetRes = {
	/** Company id */
	id?: number | null;
	/** Company Name */
	company_name?: string | null;
	company_number?: string | null;
	company_registered_number?: string | null;
	location?: {
		/** Address of the location */
		address?: string | null;
		/** District name */
		district?: string | null;
		/** City name */
		city?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		state?: string | null;
		/** Location name */
		location_name?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		post_code?: string | null;
		/** Code of country */
		country_code?: string | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		longitude?: number | null;
		latitude?: number | null;
	} | null;
	sales_tax_number?: string | null;
	bank_sort_code?: string | null;
	bank_account_number?: string | null;
	swift_bic?: string | null;
	iban?: string | null;
	company_email?: string | null;
	company_representative?: string | null;
	is_self_billing?: boolean | null;
};

export type VincereUmbrellacompanyUmbrellacompaniesGetRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** Company id */
		id?: number | null;
		/** Company Name */
		company_name?: string | null;
		company_number?: string | null;
		company_registered_number?: string | null;
		location?: {
			/** Address of the location */
			address?: string | null;
			/** District name */
			district?: string | null;
			/** City name */
			city?: string | null;
			/** Ex USA, Please refer to country reference section */
			country?: string | null;
			state?: string | null;
			/** Location name */
			location_name?: string | null;
			/** Address line 1 of the location */
			address_line1?: string | null;
			/** Address line 2 of the location */
			address_line2?: string | null;
			post_code?: string | null;
			/** Code of country */
			country_code?: string | null;
			/** Nearest Train Station */
			nearest_train_station?: string | null;
			longitude?: number | null;
			latitude?: number | null;
		} | null;
		sales_tax_number?: string | null;
		bank_sort_code?: string | null;
		bank_account_number?: string | null;
		swift_bic?: string | null;
		iban?: string | null;
		company_email?: string | null;
		company_representative?: string | null;
		is_self_billing?: boolean | null;
	}> | null;
};

export type VincereUserGetRes = {
	/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
	currency?: string | null;
	/** yyyy-MM-dd */
	date_format?: string | null;
	/** True or false */
	deactivated?: boolean | null;
	/** Supported languages in system. */
	display_language?: string | null;
	/** Email */
	email?: string | null;
	/** True or false */
	email_is_integrated?: boolean | null;
	/** The user's fullname */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
	/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	insert_timestamp?: string | null;
	/** The last update on user's information. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
	last_updated_timestamp?: string | null;
	permission?: Array<string | null> | null;
	responsibility?: Array<string | null> | null;
	/** This is timezone name */
	timezone?: string | null;
	/** Location name */
	user_location?: string | null;
	/** Job Title */
	job_title?: string | null;
	/** URL where the photo is stored. THE FILE CONTENT MUST BE LESS THAN 800KB. */
	photo_url?: string | null;
};

export type VincereUserActivitiesPostRes = {
	/** Index of the slice, start at 0 and increase by 1 */
	slice_index?: number | null;
	/** The number of elements of the slice */
	num_of_elements?: number | null;
	/** Indicate that this slice is latest or not */
	last?: boolean | null;
	content?: Array<{
		/** The ID of the kpi action in Vincere. */
		action_id?: number | null;
		/** This field is used to differentiate if the activity is Comment, Task or Meeting. */
		activity_type?: string | null;
		assignee?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** First Name */
		candidate_first_name?: string | null;
		/** Last Name */
		candidate_last_name?: string | null;
		/** Middle Name */
		candidate_middle_name?: string | null;
		categories?: Array<{
			/** Hex Code */
			background_color?: string | null;
			/** ID of the activity category in Vincere. */
			id?: number | null;
			/** Name of the activity category in Vincere. */
			label_name?: string | null;
			/** Hex Code */
			text_color?: string | null;
		}> | null;
		/** Company Name */
		company_name?: string | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** First Name */
		contact_first_name?: string | null;
		/** Last Name */
		contact_last_name?: string | null;
		/** Middle Name */
		contact_middle_name?: string | null;
		/** Content or the description of a comment. */
		content?: string | null;
		creator?: {
			/** Email */
			email?: string | null;
			/** Name */
			full_name?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
		} | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		/** ID of the activity: Comment, Task or Meeting. */
		id?: number | null;
		/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		insert_timestamp?: string | null;
		/** Job Title */
		job_title?: string | null;
		/** Candidate id */
		main_candidate_id?: number | null;
		/** Company id */
		main_company_id?: number | null;
		/** Contact id */
		main_contact_id?: number | null;
		/** Entity type. */
		main_entity_type?: string | null;
		/** Job id */
		main_position_id?: number | null;
		/** Subject */
		subject?: string | null;
		/** Count. */
		attachment_count?: number | null;
	}> | null;
};

export type VincereUserApproversGetRes = Array<{
	/** Name */
	name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
}>;

export type VincereUserExistsGetRes = boolean;

export type VincereUserIdPhotoPostRes = {
	/** ID of an user in Vincere */
	user_id?: number | null;
	/** URL where the photo is stored. THE FILE CONTENT MUST BE LESS THAN 800KB. */
	photo_url?: string | null;
};

export type VincereUserMeGetRes = {
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
};

export type VincereUserSearchMatrixVarsGetRes = {
	/** Entity of objects */
	category?: string | null;
	result?: {
		/** From the set of matched results, return record numbers start from. */
		start?: number | null;
		/** Total matched results. */
		total?: number | null;
		items?: Array<{
			/** Supported languages in system. */
			display_language?: string | null;
			functional_expertises?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** A text. */
			timezone?: string | null;
			/** An integer. */
			res_consultant?: number | null;
			/** An integer. */
			res_researcher?: number | null;
			/** 0 or 1 */
			deactivated?: number | null;
			/** 0 or 1 */
			email_is_integrated?: number | null;
			divisions?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** 0 or 1 */
			res_system_admin?: number | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			last_updated_timestamp?: string | null;
			/** ID of an user in Vincere */
			id?: number | null;
			/** First Name */
			first_name?: string | null;
			/** Email */
			email?: string | null;
			brands?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			teams?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
			insert_timestamp?: string | null;
			/** 0 or 1 */
			res_director?: number | null;
			/** Last Name */
			last_name?: string | null;
			/** 0 or 1 */
			res_manager?: number | null;
			/** 0 or 1 */
			deleted?: number | null;
			/** Name */
			full_name?: string | null;
			industries?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			primary_brand?: {
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			} | null;
			locations?: Array<{
				/** A text. */
				value?: string | null;
				/** A text. */
				description?: string | null;
				/** A text. */
				value_search?: string | null;
			}> | null;
			/** A text. */
			user_location?: string | null;
		}> | null;
	} | null;
};

export type VincereUserSummariesActiveGetRes = Array<{
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
}>;

export type VincereUserSummariesAdministratorGetRes = Array<{
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
}>;

export type VincereUserSummariesAllGetRes = Array<{
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
}>;

export type VincereUserSummariesGetRes = Array<{
	/** Email */
	email?: string | null;
	/** Name */
	full_name?: string | null;
	/** ID of an user in Vincere */
	id?: number | null;
	/** This is timezone name */
	time_zone?: string | null;
	/** Date format used by the user */
	date_format?: string | null;
	/** Phone number */
	phone?: string | null;
}>;

export type VincereVisaRestrictionFilterResponse = {
	/** Visa restriction templates matching the search, ordered by name then code */
	templates?: Array<{
		/** Visa restriction template ID */
		id?: number | null;
		/** Visa restriction template name */
		name?: string | null;
	}> | null;
	/** Indicates whether more pages are available */
	next_page?: boolean | null;
	/** Total number of matching templates. Only returned when the request sets `total=true`. */
	total?: number | null;
};

export type VincereWebhooksGetRes = Array<{
	/** Webhook ID. */
	id?: string | null;
	/** Entity type that supported by Vincere webhook. */
	webhook_url?: string | null;
	events?: Array<{
		/** Entity type that supported by Vincere webhook. */
		entity_type?: string | null;
		action_types?: Array<string> | null;
	}> | null;
}>;

export type VincereWebhooksIdDlqPostRes = {
	/** An integer. */
	approximate_number_of_messages?: number | null;
	messages?: Array<Record<string, string>> | null;
};

export type VincereWebhooksIdPutRes = {
	/** Webhook ID. */
	id?: string | null;
	/** Entity type that supported by Vincere webhook. */
	webhook_url?: string | null;
	events?: Array<{
		/** Entity type that supported by Vincere webhook. */
		entity_type?: string | null;
		action_types?: Array<string> | null;
	}> | null;
};

export type VincereWebhooksPostRes = {
	/** Webhook ID. */
	id?: string | null;
};

export type VincereOperationInputs = {
	'activities.activities.create': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
		/** Filters activities from the provided list of categories, default to all categories excluding <code>DELETION</code> and <code>SENDGRID_EMAIL</code>. */
		categories?: Array<
			| 'COMMENT'
			| 'TASK'
			| 'MEETING'
			| 'APPLICATION'
			| 'PLACEMENT_NEW'
			| 'PLACEMENT_RENEWAL'
			| 'PLACEMENT_UPDATE'
			| 'PLACEMENT_DELETION'
			| 'EMAIL_SENT'
			| 'EMAIL_RECEIVED'
			| 'NEW_RECORD'
			| 'DELETION'
			| 'TWILIO_SMS'
			| 'SENDGRID_EMAIL'
			| null
		>;
		/** Filters activities from the provided list of entity types, default to all entity types. */
		entity_types?: Array<
			'CANDIDATE' | 'COMPANY' | 'CONTACT' | 'JOB' | 'DEAL' | 'JOB_LEAD' | null
		>;
		/** Filters activities by main entity ID. If specified, it is required that entity_types is set with only 1 type. */
		entity_id?: number | null;
		/** ID of an user in Vincere */
		user_id?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		created_date_from?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		created_date_to?: string | null;
		/** Filters activities by main entity name. */
		text_search?: string | null;
		/** Filters activities by immutable tag. */
		immutable_tag?: string | null;
	};
	'activities.activities.createStatistics': {
		/** ID of an user in Vincere */
		user_id?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		created_date_from?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		created_date_to?: string | null;
	};
	'activities.activities.get': {
		/** ID of activity to get details */
		id: number;
	};
	'activities.comment.create': {
		candidate_ids?: Array<number | null>;
		category_ids?: Array<number | null>;
		company_ids?: Array<number | null>;
		contact_ids?: Array<number | null>;
		deal_ids?: Array<number | null>;
		/** Content or the description of a comment. */
		content: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		insert_timestamp: string | null;
		/** The ID of the kpi action in Vincere. */
		kpi_action_id?: number | null;
		/** Entity type. */
		main_entity_type:
			| 'CANDIDATE'
			| 'COMPANY'
			| 'CONTACT'
			| 'JOB'
			| 'OTHER_MEETING'
			| 'PERSONAL'
			| 'PROJECT'
			| 'DEAL'
			| 'JOB_LEAD'
			| null;
		position_ids?: Array<number | null>;
		notifyee_ids?: Array<number | null>;
		/** Tagging activity for classification and filtering purposes. Start with letter and contain only letters, numbers, hyphens and underscores (A-Z, a-z, 0-9, _, -) */
		immutable_tag?: string | null;
	};
	'activities.comment.createFiles': {
		/** Activity ID (comment, task, ...) */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
	};
	'activities.comment.get': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.comment.listCandidates': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.comment.listCategories': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.comment.listCompanies': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.comment.listContacts': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.comment.listFiles': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.comment.listNotifyees': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.comment.listPositions': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.comment.patch': {
		/** Activity ID (comment, task, ...) */
		id: number;
		/** Content or the description of a comment. */
		content: string | null;
	};
	'activities.meeting.create': {
		/** ID of an user in Vincere */
		assignee_id: number | null;
		attendee_ids?: Array<number | null>;
		candidate_ids?: Array<number | null>;
		category_ids?: Array<number | null>;
		company_ids?: Array<number | null>;
		contact_ids?: Array<number | null>;
		/** Content or the description of a comment. */
		content: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** Use this field to set value if the main_entity_type is not a known Contact, Candidate, Job. */
		custom_name?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		follower_ids?: Array<number | null>;
		/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		insert_timestamp: string | null;
		/** The ID of the kpi action in Vincere. */
		kpi_action_id?: number | null;
		/** Entity type. */
		main_entity_type:
			| 'CANDIDATE'
			| 'COMPANY'
			| 'CONTACT'
			| 'JOB'
			| 'OTHER_MEETING'
			| 'PERSONAL'
			| 'PROJECT'
			| 'DEAL'
			| 'JOB_LEAD'
			| null;
		/** Location name */
		meeting_location?: string | null;
		/** Meeting room. */
		meeting_room?: string | null;
		position_ids?: Array<number | null>;
		/** A comma-separated string of emails. */
		other_attendee?: string | null;
		/** If the value is true and assignee's email is connected to Vincere calendar, an event is added in the assignee's calendar as well as an email is sent to the assignee and attendee. */
		send_invitation?: boolean | null;
		notifyee_ids?: Array<number | null>;
		/** Subject */
		subject: string | null;
		/** The time set reminder to the task to notice before start time. Please refer to reference section for Task reminder types. */
		reminder_at?: string | null;
		/** Tagging activity for classification and filtering purposes. Start with letter and contain only letters, numbers, hyphens and underscores (A-Z, a-z, 0-9, _, -) */
		immutable_tag?: string | null;
	};
	'activities.meeting.createFiles': {
		/** Activity ID (comment, task, ...) */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
	};
	'activities.meeting.delete': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.get': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.listAttendees': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.listCandidates': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.listCategories': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.listCompanies': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.listContacts': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.listFiles': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.listListRange': {
		/** Example: <code>end_date</code>=2018-04-07T00:00:00.000Z<br> The Date end of range. That must to be greater Start Date and must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Ex 2018-04-07T00:00:00.000Z */
		start_date: string;
		/** Example: <code>start_date</code>=2018-04-05T00:00:00.000Z<br> The Date start of range. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Ex 2018-04-05T00:00:00.000Z */
		end_date: string;
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'activities.meeting.listNotifyees': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.listPositions': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.meeting.update': {
		/** Activity ID (comment, task, ...) */
		id: number;
		/** ID of an user in Vincere */
		assignee_id: number | null;
		attendee_ids?: Array<number | null>;
		company_ids?: Array<number | null>;
		contact_ids?: Array<number | null>;
		/** Content or the description of a comment. */
		content: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		/** Location name */
		meeting_location?: string | null;
		/** Meeting room. */
		meeting_room?: string | null;
		position_ids?: Array<number | null>;
		/** A comma-separated string of emails. */
		other_attendee?: string | null;
		/** Subject */
		subject: string | null;
		/** The time set reminder to the task to notice before start time. Please refer to reference section for Task reminder types. */
		reminder_at?: string | null;
	};
	'activities.meeting.updateStatus': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.search.search': {
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		from_date?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		to_date?: string | null;
		/** True or false */
		include_comment?: boolean | null;
		/** True or false */
		include_meeting?: boolean | null;
		/** True or false */
		include_task?: boolean | null;
		/** Index of the slice, start at 0 and increase by 1 */
		index?: number | null;
	};
	'activities.task.create': {
		/** ID of an user in Vincere */
		assignee_id: number | null;
		candidate_ids?: Array<number | null>;
		category_ids?: Array<number | null>;
		company_ids?: Array<number | null>;
		contact_ids?: Array<number | null>;
		deal_ids?: Array<number | null>;
		/** Content or the description of a comment. */
		content: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** Use this field to set value if the main_entity_type is not a known Contact, Candidate, Job. */
		custom_name?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		follower_ids?: Array<number | null>;
		/** The date when user is created. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		insert_timestamp: string | null;
		/** The ID of the kpi action in Vincere. */
		kpi_action_id?: number | null;
		/** Entity type. */
		main_entity_type:
			| 'CANDIDATE'
			| 'COMPANY'
			| 'CONTACT'
			| 'JOB'
			| 'OTHER_MEETING'
			| 'PERSONAL'
			| 'PROJECT'
			| 'DEAL'
			| 'JOB_LEAD'
			| null;
		position_ids?: Array<number | null>;
		notifyee_ids?: Array<number | null>;
		/** Subject */
		subject: string | null;
		/** The time set reminder to the task to notice before start time. Please refer to reference section for Task reminder types. */
		reminder_at?: string | null;
		/** If true, the value cannot be updated, and the task will be synced with the calendar. */
		calendar_sync?: boolean | null;
		/** Tagging activity for classification and filtering purposes. Start with letter and contain only letters, numbers, hyphens and underscores (A-Z, a-z, 0-9, _, -) */
		immutable_tag?: string | null;
	};
	'activities.task.createFiles': {
		/** Activity ID (comment, task, ...) */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
	};
	'activities.task.delete': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.get': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.listCandidates': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.listCategories': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.listCompanies': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.listContacts': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.listFiles': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.listFollowers': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.listListRange': {
		/** Example: <code>end_date</code>=2018-04-07T00:00:00.000Z<br> The Date end of range. That must to be greater Start Date and must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Ex 2018-04-07T00:00:00.000Z */
		start_date: string;
		/** Example: <code>start_date</code>=2018-04-05T00:00:00.000Z<br> The Date start of range. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Ex 2018-04-05T00:00:00.000Z */
		end_date: string;
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'activities.task.listNotifyees': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.listPositions': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'activities.task.patch': {
		/** Activity ID (comment, task, ...) */
		id: number;
		/** List of candidate ids */
		candidate_ids?: Array<number | null>;
	};
	'activities.task.update': {
		/** Activity ID (comment, task, ...) */
		id: number;
		/** ID of an user in Vincere */
		assignee_id?: number | null;
		category_ids?: Array<number | null>;
		company_ids?: Array<number | null>;
		contact_ids?: Array<number | null>;
		/** Content or the description of a comment. */
		content?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_start?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_end?: string | null;
		follower_ids?: Array<number | null>;
		position_ids?: Array<number | null>;
		/** Subject */
		subject?: string | null;
		/** The time set reminder to the task to notice before start time. Please refer to reference section for Task reminder types. */
		reminder_at?: string | null;
		/** If true, the value cannot be updated, and the task will be synced with the calendar. */
		calendar_sync?: boolean | null;
	};
	'activities.task.updateStatus': {
		/** Activity ID (comment, task, ...) */
		id: number;
	};
	'applications.actions.create': {
		/** Index */
		index?: number | null;
		/** Filters record from the provided date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		from_date?: string | null;
		/** Filters record until the provided date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		to_date?: string | null;
	};
	'applications.bulk.create': {
		candidate_ids?: Array<number | null>;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** The date time when the candidate is added to the job. If not specified, and the application is created with stage APPLICATION, it will default to the current time. If not specified, and the application is created with stage SHORTLISTED, it will default to take the same value as… */
		application_stage_associated_date?: string | null;
		/** The date time when the candidate is shortlisted to the job. If not specified, and the application is created with stage SHORTLISTED, it will default to the current time. If not specified, and the application is created with stage SENT, it will default to take the same value as… */
		shortlisted_stage_associated_date?: string | null;
		/** External Reference id */
		external_id?: string | null;
		job_ids?: Array<number | null>;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** The date time when the candidate's CV is sent to the company. This field is only taken into account if the application is created with stage SENT. It will default to the current time if not specified. Date time must be is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		cv_sent_stage_associated_date?: string | null;
		/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
		stage?:
			| 'APPLICATION'
			| 'SHORTLISTED'
			| 'SENT'
			| 'FIRST_INTERVIEW'
			| 'SECOND_INTERVIEW'
			| 'THIRD_INTERVIEW'
			| 'FOURTH_INTERVIEW'
			| 'FIFTH_INTERVIEW'
			| 'SIXTH_INTERVIEW'
			| 'SEVENTH_INTERVIEW'
			| 'EIGHT_INTERVIEW'
			| 'NINTH_INTERVIEW'
			| 'TENTH_INTERVIEW'
			| 'ELEVENTH_INTERVIEW'
			| 'TWELFTH_INTERVIEW'
			| 'THIRTEENTH_INTERVIEW'
			| 'FOURTEENTH_INTERVIEW'
			| 'FIFTEENTH_INTERVIEW'
			| 'SIXTEENTH_INTERVIEW'
			| 'SEVENTEENTH_INTERVIEW'
			| 'EIGHTEENTH_INTERVIEW'
			| 'NINETEENTH_INTERVIEW'
			| 'LAST_INTERVIEW_ROUND'
			| 'OFFERED'
			| 'PLACED'
			| 'PLACEMENT_PERMANENT'
			| 'PLACEMENT_CONTRACT'
			| 'PLACEMENT_TEMP'
			| 'INVOICED'
			| null;
	};
	'applications.create': {
		/** Candidate id */
		candidate_id: number | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** The date time when the candidate is added to the job. If not specified, and the application is created with stage APPLICATION, it will default to the current time. If not specified, and the application is created with stage SHORTLISTED, it will default to take the same value as… */
		application_stage_associated_date?: string | null;
		/** The date time when the candidate is shortlisted to the job. If not specified, and the application is created with stage SHORTLISTED, it will default to the current time. If not specified, and the application is created with stage SENT, it will default to take the same value as… */
		shortlisted_stage_associated_date?: string | null;
		/** External Reference id */
		external_id?: string | null;
		/** ID of candidate source in Vincere. [Please refer to the reference section for candidate source](#get-/candidatesources). */
		application_source_id?: number | null;
		/** ID of position */
		job_id: number | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date: string | null;
		/** The date time when the candidate's CV is sent to the company. This field is only taken into account if the application is created with stage SENT. It will default to the current time if not specified. Date time must be is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		cv_sent_stage_associated_date?: string | null;
		/** The stage this application is at. [Please refer to reference section for application stage](#operation/getApplicationStages). */
		stage:
			| 'APPLICATION'
			| 'SHORTLISTED'
			| 'SENT'
			| 'FIRST_INTERVIEW'
			| 'SECOND_INTERVIEW'
			| 'THIRD_INTERVIEW'
			| 'FOURTH_INTERVIEW'
			| 'FIFTH_INTERVIEW'
			| 'SIXTH_INTERVIEW'
			| 'SEVENTH_INTERVIEW'
			| 'EIGHT_INTERVIEW'
			| 'NINTH_INTERVIEW'
			| 'TENTH_INTERVIEW'
			| 'ELEVENTH_INTERVIEW'
			| 'TWELFTH_INTERVIEW'
			| 'THIRTEENTH_INTERVIEW'
			| 'FOURTEENTH_INTERVIEW'
			| 'FIFTEENTH_INTERVIEW'
			| 'SIXTEENTH_INTERVIEW'
			| 'SEVENTEENTH_INTERVIEW'
			| 'EIGHTEENTH_INTERVIEW'
			| 'NINETEENTH_INTERVIEW'
			| 'LAST_INTERVIEW_ROUND'
			| 'OFFERED'
			| 'PLACED'
			| 'PLACEMENT_PERMANENT'
			| 'PLACEMENT_CONTRACT'
			| 'PLACEMENT_TEMP'
			| 'INVOICED'
			| null;
	};
	'applications.delete': {
		/** Application ID */
		id: number;
	};
	'applications.file.createOnboarding': {
		/** Application ID */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** Document type ID. */
		document_type_id: number | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
	};
	'applications.filter.countCount': {
		/** Filters record from the provided date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		from_date?: string | null;
		/** Filters record until the provided date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		to_date?: string | null;
		/** Company id */
		company_id?: number | null;
		/** Contact id */
		contact_id?: number | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** Job id */
		position_id?: number | null;
		stage?: Array<
			| 'APPLICATION'
			| 'SHORTLISTED'
			| 'SENT'
			| 'FIRST_INTERVIEW'
			| 'SECOND_INTERVIEW'
			| 'THIRD_INTERVIEW'
			| 'FOURTH_INTERVIEW'
			| 'FIFTH_INTERVIEW'
			| 'SIXTH_INTERVIEW'
			| 'SEVENTH_INTERVIEW'
			| 'EIGHT_INTERVIEW'
			| 'NINTH_INTERVIEW'
			| 'TENTH_INTERVIEW'
			| 'ELEVENTH_INTERVIEW'
			| 'TWELFTH_INTERVIEW'
			| 'THIRTEENTH_INTERVIEW'
			| 'FOURTEENTH_INTERVIEW'
			| 'FIFTEENTH_INTERVIEW'
			| 'SIXTEENTH_INTERVIEW'
			| 'SEVENTEENTH_INTERVIEW'
			| 'EIGHTEENTH_INTERVIEW'
			| 'NINETEENTH_INTERVIEW'
			| 'LAST_INTERVIEW_ROUND'
			| 'OFFERED'
			| 'PLACED'
			| 'PLACEMENT_PERMANENT'
			| 'PLACEMENT_CONTRACT'
			| 'PLACEMENT_TEMP'
			| 'INVOICED'
			| null
		>;
		/** Filter on the application's status. Only supported when filtering on a single application stage. */
		status?: 'ALL' | 'REJECTED' | 'PENDING' | 'FORWARD' | null;
		job_type?: VincereCandidateDesiredjobtypesRequestInput;
		/** The date time when the candidate move to stage, required move_to_stage_to_date when this set. Default filter the date shortlisted to the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		move_to_stage_from_date?: string | null;
		/** The date time when the candidate move to stage, required move_to_stage_from_date when this set. Default filter the date shortlisted to the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		move_to_stage_to_date?: string | null;
		/** The category of job. */
		job_category?: 'JOB' | 'JOB_LEAD';
		/** Filter by candidate first_name, last_name. */
		text_search?: string | null;
		/** Job Title */
		job_title?: string | null;
		/** Filter start date from. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date_from?: string | null;
		/** Filter start date to. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date_to?: string | null;
		/** Filter end date from. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		end_date_from?: string | null;
		/** Filter end date to. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		end_date_to?: string | null;
		/** Boolean to indicate whether to filter out applications from deleted candidates or not */
		filter_out_deleted_candidate?: boolean | null;
	};
	'applications.filter.search': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
		/** Filters record from the provided date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		from_date?: string | null;
		/** Filters record until the provided date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		to_date?: string | null;
		/** Company id */
		company_id?: number | null;
		/** Contact id */
		contact_id?: number | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** Job id */
		position_id?: number | null;
		stage?: Array<
			| 'APPLICATION'
			| 'SHORTLISTED'
			| 'SENT'
			| 'FIRST_INTERVIEW'
			| 'SECOND_INTERVIEW'
			| 'THIRD_INTERVIEW'
			| 'FOURTH_INTERVIEW'
			| 'FIFTH_INTERVIEW'
			| 'SIXTH_INTERVIEW'
			| 'SEVENTH_INTERVIEW'
			| 'EIGHT_INTERVIEW'
			| 'NINTH_INTERVIEW'
			| 'TENTH_INTERVIEW'
			| 'ELEVENTH_INTERVIEW'
			| 'TWELFTH_INTERVIEW'
			| 'THIRTEENTH_INTERVIEW'
			| 'FOURTEENTH_INTERVIEW'
			| 'FIFTEENTH_INTERVIEW'
			| 'SIXTEENTH_INTERVIEW'
			| 'SEVENTEENTH_INTERVIEW'
			| 'EIGHTEENTH_INTERVIEW'
			| 'NINETEENTH_INTERVIEW'
			| 'LAST_INTERVIEW_ROUND'
			| 'OFFERED'
			| 'PLACED'
			| 'PLACEMENT_PERMANENT'
			| 'PLACEMENT_CONTRACT'
			| 'PLACEMENT_TEMP'
			| 'INVOICED'
			| null
		>;
		/** Filter on the application's status. Only supported when filtering on a single application stage. */
		status?: 'ALL' | 'REJECTED' | 'PENDING' | 'FORWARD' | null;
		job_type?: VincereCandidateDesiredjobtypesRequestInput;
		/** The date time when the candidate move to stage, required move_to_stage_to_date when this set. Default filter the date shortlisted to the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		move_to_stage_from_date?: string | null;
		/** The date time when the candidate move to stage, required move_to_stage_from_date when this set. Default filter the date shortlisted to the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		move_to_stage_to_date?: string | null;
		/** The category of job. */
		job_category?: 'JOB' | 'JOB_LEAD';
		/** Filter by candidate first_name, last_name. */
		text_search?: string | null;
		/** Job Title */
		job_title?: string | null;
		/** Filter start date from. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date_from?: string | null;
		/** Filter start date to. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date_to?: string | null;
		/** Filter end date from. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		end_date_from?: string | null;
		/** Filter end date to. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		end_date_to?: string | null;
		/** Filter registration date from. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		registration_date_from?: string | null;
		/** Filter registration date to. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		registration_date_to?: string | null;
		/** Boolean to indicate whether to filter out applications from deleted candidates or not */
		filter_out_deleted_candidate?: boolean | null;
	};
	'applications.get': {
		/** Application ID */
		id: number;
	};
	'applications.log.listList': {
		/** Application ID */
		id: number;
	};
	'applications.log.listListRange': {
		/** Example: start_date=2018-04-05T00:00:00.000Z The Date start of range. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Ex 2018-04-05T00:00:00.000Z */
		start_date: string;
		/** Example: end_date=2018-04-07T00:00:00.000Z The Date end of range. That must to be greater Start Date and must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Ex 2018-04-07T00:00:00.000Z */
		end_date: string;
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'applications.rating.createSave': {
		/** Application ID */
		id: number;
		rating_details?: Array<{
			/** ID */
			skill_id?: number | null;
			/** A skill for job */
			skill?: string | null;
			/** Rating score */
			rating_score?: number | null;
		}>;
		/** Content of comment */
		rating_comment?: string | null;
	};
	'applications.rating.listList': {
		/** Application ID */
		id: number;
	};
	'applications.rejectionReasons.list': Record<string, never>;
	'applications.renewals.list': {
		/** Application ID */
		id: number;
		/** The page number, start at 0 */
		page?: number;
		/** The number of results */
		size?: number;
	};
	'applications.stage.createNextInterview': {
		/** Application ID */
		id: number;
		/** The interview stage. [Please refer to reference section for application stage](#operation/getApplicationStages). */
		destination_stage:
			| 'FIRST_INTERVIEW'
			| 'SECOND_INTERVIEW'
			| 'THIRD_INTERVIEW'
			| 'FOURTH_INTERVIEW'
			| 'FIFTH_INTERVIEW'
			| 'SIXTH_INTERVIEW'
			| 'SEVENTH_INTERVIEW'
			| 'EIGHT_INTERVIEW'
			| 'NINTH_INTERVIEW'
			| 'TENTH_INTERVIEW'
			| 'ELEVENTH_INTERVIEW'
			| 'TWELFTH_INTERVIEW'
			| 'THIRTEENTH_INTERVIEW'
			| 'FOURTEENTH_INTERVIEW'
			| 'FIFTEENTH_INTERVIEW'
			| 'SIXTEENTH_INTERVIEW'
			| 'SEVENTEENTH_INTERVIEW'
			| 'EIGHTEENTH_INTERVIEW'
			| 'NINETEENTH_INTERVIEW'
			| 'LAST_INTERVIEW_ROUND'
			| null;
		/** The date time when the application is moved into this stage. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		destination_stage_associated_date: string | null;
	};
	'applications.stage.createNextOffered': {
		/** Application ID */
		id: number;
		/** The date time when the application is moved into this stage. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		destination_stage_associated_date?: string | null;
		permanent_job_offer?: {
			/** Number of paid holiday */
			annual_paid_holiday?: number | null;
			/** Number of paid holiday */
			annual_paid_sick_day?: number | null;
			/** Total salary per year */
			annual_salary?: number | null;
			/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
			currency_type?: string | null;
			exempt_incentives?: Array<{
				amount?: number | null;
				/** a description. */
				description?: string | null;
				/** The name. */
				name?: string | null;
				/** Type of the value, either an amount of a percentage */
				type?: 'FIXED' | 'PERCENTAGE' | null;
			}>;
			guarantee_incentives?: Array<{
				amount?: number | null;
				/** a description. */
				description?: string | null;
				/** The name. */
				name?: string | null;
				/** Type of the value, either an amount of a percentage */
				type?: 'FIXED' | 'PERCENTAGE' | null;
			}>;
			/** Mandatory if salary_type is MONTHLY, but ignored if salary_type is ANNUAL */
			months_per_year?: number | null;
			other_costs?: Array<{
				amount?: number | null;
				/** a description. */
				description?: string | null;
				/** The name. */
				name?: string | null;
			}>;
			/** Percentage of Annual salary use for quick fee forecast */
			percentage_of_annual_salary?: number | null;
			personal_info?: {
				/** Bill group */
				bill_group?: string | null;
				bill_through_entity?: string | null;
				/** Branch name */
				branch?: string | null;
				/** The group name */
				client_billing_group_name?: string | null;
				/** Business number */
				client_business_number?: string | null;
				client_company_number?: string | null;
				/** Email */
				client_contact_email?: string | null;
				/** Phone number */
				client_contact_phone?: string | null;
				client_department?: string | null;
				/** General PO number */
				client_general_PO_number?: string | null;
				/** Purchaser order */
				client_purchaser_order?: string | null;
				/** Invoice code */
				client_invoice_code?: string | null;
				/** Invoice code */
				client_invoice_name?: string | null;
				client_tax_exempt?: true | false | null;
				/** Trading name */
				client_trading_name?: string | null;
				/** Consolidation code. */
				consolidation_code?: string | null;
				/** Date of Birth. Must be in format \yyyy-MM-dd'T'HH:mm:ss.SSS'Z'\ */
				date_of_birth?: string | null;
				division?: string | null;
				/** Placement end date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
				end_date?: string | null;
				/** Email */
				email?: string | null;
				/** This is Export data to accounting system must tobe one in enums */
				export_data_to_accounting_system?:
					| 'VINCERE_INVOICE'
					| 'XERO'
					| 'ASTUTE'
					| 'OTHER'
					| null;
				/** Export schedule. */
				export_data_when?:
					| 'ON_PLACEMENT'
					| 'ONCE_EVERYDAY'
					| 'ONCE_EVERY_MONDAY'
					| 'ONCE_EVERY_TUESDAY'
					| 'ONCE_EVERY_WEDNESDAY'
					| 'ONCE_EVERY_THURSDAY'
					| 'ONCE_EVERY_FRIDAY'
					| 'ONCE_EVERY_SATURDAY'
					| 'ONCE_EVERY_SUNDAY'
					| null;
				/** First Name */
				first_name?: string | null;
				/** Gender */
				gender?: 'MALE' | 'FEMALE' | 'OTHER';
				/** Home phone */
				home_phone?: string | null;
				/** Consolidation method. */
				invoice_consolidation_method?: string | null;
				/** Invoice fee model date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
				invoice_date?: string | null;
				/** Invoice no. */
				invoice_no?: string | null;
				/** Last Name */
				last_name?: string | null;
				/** Middle Name */
				middle_name?: string | null;
				notice_period?: number | null;
				/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
				offer_date?: string | null;
				pay_through_entity?: string | null;
				/** Payment method must to be one in enums */
				payment_method?:
					| 'BANK_TRANSFER'
					| 'CHEQUE'
					| 'CREDIT_CARD'
					| 'GIRO_ACH'
					| 'OTHER'
					| null;
				/** Candidate payslip email. It's unique. */
				payslip_email?: string | null;
				/** Phone number */
				phone?: string | null;
				/** This is date working Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
				placement_date?: string | null;
				/** This is name of preferred */
				preferred_name?: string | null;
				/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
				start_date?: string | null;
				tax_rate?: number | null;
				/** Terms of payment (in day) */
				terms?: number | null;
				/** Title */
				title?: string | null;
			};
			/** Salary Range From */
			salary_from?: number | null;
			/** Salary Range To */
			salary_to?: number | null;
			/** Salary type */
			salary_type?:
				| 'ANNUAL'
				| 'HOURLY'
				| 'DAILY'
				| 'WEEKLY'
				| 'MONTHLY'
				| 'QUATERLY'
				| 'YEARLY'
				| null;
			statutory_govt_tax?: Array<{
				/** a description. */
				description?: string | null;
				/** Either this value is an amount or a percentage is defined by the property "type" */
				employer_contribution?: number | null;
				/** Either this value is an amount or a percentage is defined by the property "type" */
				employee_contribution?: number | null;
				/** Type of the value, either an amount of a percentage */
				type?: 'FIXED' | 'PERCENTAGE' | null;
			}>;
			/** This is check use quick fee forecast */
			use_quick_fee_forecast?: boolean | null;
			/** Number of working day per month */
			working_day_per_month?: number | null;
			/** Number of working day per week */
			working_day_per_week?: number | null;
			/** Number of working hours per day */
			working_hour_per_day?: number | null;
			/** Number of working day per month */
			working_week_per_month?: number | null;
		};
	};
	'applications.stage.createNextSent': {
		/** Application ID */
		id: number;
		/** The date time when the application is moved into this stage. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		destination_stage_associated_date: string | null;
	};
	'applications.stage.createNextShortlisted': {
		/** Application ID */
		id: number;
		/** The date time when the application is moved into this stage. Value is in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		destination_stage_associated_date: string | null;
	};
	'applications.stage.createReject': {
		/** Application ID */
		id: number;
		/** ID */
		reason_id?: number | null;
		/** Reason */
		reason?: string | null;
		/** Content of comment */
		comment?: string | null;
	};
	'applications.substatus.list': Record<string, never>;
	'applications.substatus.update': {
		/** Application ID */
		id: number;
		body: VincereApplicationIdSubstatusPutReqInput;
	};
	'candidates.activities.create': {
		/** Candidate id */
		candidate_id: number | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** The text that is contained (case-insensitive) in the field content or subject of the activity */
		text?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** True or false */
		include_comment?: boolean | null;
		/** True or false */
		include_meeting?: boolean | null;
		/** True or false */
		include_task?: boolean | null;
		/** Index of the slice, start at 0 and increase by 1 */
		index?: number | null;
	};
	'candidates.application.countStageCount': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateIdApplicationStageCountPostReqInput;
	};
	'candidates.application.createStageList': {
		/** The ID of candidate */
		id: number;
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
		body: VincereCandidateIdApplicationStageListPostReqInput;
	};
	'candidates.application.listActive': {
		/** The ID of candidate */
		id: number;
		/** index of the slice to get, start at 0 and increase by 1. */
		index: number;
	};
	'candidates.applications.list': {
		/** The ID of candidate */
		id: number;
		/** Exclude applications for floated jobs when the value is true. Default is false. */
		exclude_floated_job?: boolean;
		/** Exclude applications in "Application" stage when the value is true. Default is false. */
		exclude_application_stage?: boolean;
		index?: number;
	};
	'candidates.applications.listStatus': {
		/** The ID of candidate */
		id: number;
		/** Exclude applications for floated jobs when the value is true. Default is false. */
		exclude_floated_job?: boolean;
	};
	'candidates.archive': {
		/** The ID of candidate */
		id: number;
		/** Reason */
		reason: string | null;
	};
	'candidates.branches.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.branches.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateBranchesRequestInput;
	};
	'candidates.brands.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.brands.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateBrandsRequestInput;
	};
	'candidates.candidatesourcecontact.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.candidatesourcecontact.update': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.candidatestatus.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.candidatestatus.update': {
		/** The ID of candidate */
		id: number;
		/** Candidate status. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatus). */
		status?: 'ACTIVE' | 'PASSIVE' | 'DO_NOT_CONTACT' | 'BLACKLISTED';
		/** Candidate status id. [Please refer to the reference section for candidate statuses](#operation/getListCandidateStatuses). */
		status_id?: number | null;
	};
	'candidates.candidateworkingstate.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.candidateworkingstate.update': {
		/** The ID of candidate */
		id: number;
		/** Candidate working state */
		status?: 'EMPLOYED' | 'NOT_EMPLOYED' | 'AT_SCHOOL' | null;
	};
	'candidates.companylocation.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.companylocation.update': {
		/** The ID of candidate */
		id: number;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		city?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		/** Code of country */
		country_code?: string | null;
		district?: string | null;
		latitude?: number | null;
		/** Location name */
		location_name: string | null;
		longitude?: number | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		/** Address of the location */
		post_code?: string | null;
		state?: string | null;
	};
	'candidates.compliance.list': {
		/** code of country */
		code: string;
		/** Supported languages in system. */
		language: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'candidates.compliancedata.list': {
		/** The ID of candidate */
		id: number;
		/** Supported languages in system. */
		language: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'candidates.corefields.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.corefields.update': {
		/** The ID of candidate */
		id: number;
		/** info for core fields */
		data?: Array<{
			/** The name of the core field in Vincere. Please refer to the reference section for core field. */
			field_name?: string | null;
			/** This property is taken into account if the core field is all of type (TEXT_BOX, TEXT_AREA, MULTIPLE_SELECTION ...) */
			field_value?: string | null;
		}>;
	};
	'candidates.create': {
		/** Affiliations */
		affiliations?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		availability_start?: string | null;
		/** ID of candidate source in Vincere. [Please refer to the reference section for candidate source](#get-/candidatesources). */
		candidate_source_id: number | null;
		/** The number of previous employers */
		company_count?: number | null;
		/** Company Name */
		company_name?: string | null;
		company_number?: string | null;
		/** Contract Interval. */
		contract_interval?:
			| 'HOURLY'
			| 'DAILY'
			| 'WEEKLY'
			| 'MONTHLY'
			| 'YEARLY'
			| null;
		/** Pay rate */
		contract_rate?: number | null;
		/** Please refer to reference section of countries */
		country_of_domicile?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency_type?: string | null;
		/** Amount of money */
		current_bonus?: number | null;
		/** Amount of money */
		current_salary?: number | null;
		/** Date of Birth. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		date_of_birth?: string | null;
		/** Amount of money */
		desired_bonus?: number | null;
		/** Pay rate */
		desired_contract_rate?: number | null;
		/** Amount of money */
		desired_salary?: number | null;
		/** Amount of money */
		desired_salary_monthly?: number | null;
		/** Driving License Number */
		driving_license_number?: string | null;
		/** Driving License Type */
		driving_license_type?: string | null;
		/** Education Summary */
		education_summary?: string | null;
		/** Email */
		email: string | null;
		/** Employment Type. Please refer to reference section of employment type for possible values. */
		employment_type?: string | null;
		/** Experience */
		experience?: string | null;
		/** External Reference id */
		external_id?: string | null;
		/** Emergency Name */
		emergency_name?: string | null;
		/** Emergency Phone */
		emergency_phone?: string | null;
		/** Emergency Relationship */
		emergency_relationship?: string | null;
		/** Emergency Email */
		emergency_email?: string | null;
		/** Facebook Url */
		facebook?: string | null;
		/** First Name */
		first_name: string | null;
		/** First Name Kana */
		first_name_kana?: string | null;
		/** Gender */
		gender?: 'MALE' | 'FEMALE' | 'OTHER';
		/** accepted gender title. Expected values are: Mr., Mrs., Ms., Miss., Dr., Captain */
		gender_title?: string | null;
		/** Home phone */
		home_phone?: string | null;
		/** IELTS Score */
		ielts_score?: number | null;
		/** Keywords. Multiple keywords should be separated by commas */
		keyword?: string | null;
		/** Last Name */
		last_name: string | null;
		/** Last Name Kana */
		last_name_kana?: string | null;
		/** Contact id */
		linked_contact_id?: number | null;
		/** LinkedIn Url */
		linked_in?: string | null;
		/** Marital Status. Please refer to reference section for Marital Status */
		marital_status?: string | null;
		/** Please refer to reference section of meetingstatuses. */
		met_status?: string | null;
		/** Middle Name */
		middle_name?: string | null;
		/** Middle Name Kana */
		middle_name_kana?: string | null;
		/** Mobile */
		mobile?: string | null;
		/** Nationality. Please refer to reference section for nationality */
		nationality?: string | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		/** Note */
		note?: string | null;
		/** ID of an user in Vincere */
		note_by?: number | null;
		/** Date Time for last modification of the note. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		note_on?: string | null;
		/** Notice period (in days) */
		notice_days?: number | null;
		/** Objective */
		objective?: string | null;
		/** Other benefits */
		other_benefits?: string | null;
		/** Candidate payment type, including PAYG, PAYE or LTD_CO (Ltd Co. or corporation) */
		payment_type?: 'PAYG' | 'PAYE' | 'LTD_CO' | null;
		/** Candidate payslip email. It's unique. */
		payslip_email?: string | null;
		/** Passport Number */
		passport_no?: string | null;
		/** Personal Statements */
		personal_statements?: string | null;
		/** Phone number */
		phone?: string | null;
		/** Place of Birth */
		place_of_birth?: string | null;
		/** Please refer to reference section of languages */
		preferred_language?: string | null;
		/** Rate */
		present_salary_rate?: number | null;
		/** Publications */
		publications?: string | null;
		/** Reference */
		reference?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date: string | null;
		relocate?: boolean | null;
		/** Number of months per year */
		salary_months_per_year?: number | null;
		/** Salary type */
		salary_type?:
			| 'ANNUAL'
			| 'HOURLY'
			| 'DAILY'
			| 'WEEKLY'
			| 'MONTHLY'
			| 'QUATERLY'
			| 'YEARLY'
			| null;
		/** A skill for job */
		skills?: string | null;
		/** Skype */
		skype?: string | null;
		/** Statements */
		statements?: string | null;
		/** Summary */
		summary?: string | null;
		/** TOEIC Score */
		toeic_score?: number | null;
		/** Twitter Url */
		twitter?: string | null;
		/** Total gross compensation per year */
		total_gross?: number | null;
		/** Variant */
		variant?: string | null;
		visa_note?: string | null;
		visa_number?: string | null;
		/** Visa renewal Date Time for the job. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		visa_renewal_date?: string | null;
		visa_status?: string | null;
		visa_type?: string | null;
		/** Website */
		website?: string | null;
		/** Work Email */
		work_email?: string | null;
		/** Work Phone */
		work_phone?: string | null;
		/** Xing Url */
		xing?: string | null;
		/** The resume content retrieved from LinkedIn */
		linked_in_resume_content?: string | null;
		/** Nickname (or preferred name) */
		nickname?: string | null;
		/** Resume parsing log ID. */
		parsing_log_id?: number | null;
		/** Company location id. */
		company_location_id?: number | null;
		candidate_company_email?: string | null;
		candidate_representative_name?: string | null;
		/** Company bank name. */
		company_bank_name?: string | null;
		/** Company bank branch. */
		company_bank_branch?: string | null;
		/** Company bank account number. */
		company_bank_account_number?: string | null;
		/** Company bank account name. */
		company_bank_account_name?: string | null;
		/** Company bank account swift code. */
		company_bank_account_swift_code?: string | null;
		/** Company bank sort code. */
		company_bank_sort_code?: string | null;
		/** Company BSB number. */
		company_bsb_number?: string | null;
		/** Company default sale tax. */
		company_default_sale_tax_id?: number | null;
		/** Company default sale tax number. */
		company_default_sale_tax_number?: string | null;
		/** Company default sale tax registered. */
		company_sale_tax_registered?: number | null;
		/** Company default payment terms. */
		candidate_company_default_payment_terms?: number | null;
		/** ID of umbrella company in Vincere */
		umbrella_company_id?: number | null;
		/** Compliance status of the candidate. `1` means compliant, `0` means non-compliant. Defaults to `1` when omitted on creation. When the Candidate Compliance setting is enabled, a non-compliant candidate cannot be offered or placed. */
		compliance?: 0 | 1 | null;
	};
	'candidates.currentlocation.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.currentlocation.update': {
		/** The ID of candidate */
		id: number;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		city?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		/** Code of country */
		country_code?: string | null;
		district?: string | null;
		latitude?: number | null;
		/** Location name */
		location_name: string | null;
		longitude?: number | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		/** Address of the location */
		post_code?: string | null;
		state?: string | null;
	};
	'candidates.customfields.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.customfields.patch': {
		/** The ID of candidate */
		id: number;
		/** info for custom fields */
		data?: Array<{
			/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
			date_value?: string | null;
			/** This property is taken into account if the custom field is of type GROUP. */
			element_value_groups?: Array<
				Array<{
					/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
					date_value?: string | null;
					/** The key of the custom field in Vincere. Please refer to the reference section for custom field. */
					field_key?: string | null;
					/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
					field_value?: string | null;
					/** Please use field_values instead. */
					field_value_ids?: Array<number | null>;
					/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
					field_values?: Array<number | null>;
				}>
			>;
			/** The key of the custom field in Vincere. Please refer to the reference section for custom field. */
			field_key?: string | null;
			/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
			field_value?: string | null;
			/** Please use field_values instead. */
			field_value_ids?: Array<number | null>;
			/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
			field_values?: Array<number | null>;
		}>;
	};
	'candidates.customfields.update': {
		/** The ID of candidate */
		id: number;
		/** info for custom fields */
		data?: Array<{
			/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
			date_value?: string | null;
			/** This property is taken into account if the custom field is of type GROUP. */
			element_value_groups?: Array<
				Array<{
					/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
					date_value?: string | null;
					/** The key of the custom field in Vincere. Please refer to the reference section for custom field. */
					field_key?: string | null;
					/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
					field_value?: string | null;
					/** Please use field_values instead. */
					field_value_ids?: Array<number | null>;
					/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
					field_values?: Array<number | null>;
				}>
			>;
			/** The key of the custom field in Vincere. Please refer to the reference section for custom field. */
			field_key?: string | null;
			/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
			field_value?: string | null;
			/** Please use field_values instead. */
			field_value_ids?: Array<number | null>;
			/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
			field_values?: Array<number | null>;
		}>;
	};
	'candidates.desiredJobTypes.create': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateDesiredjobtypesRequestInput;
	};
	'candidates.desiredJobTypes.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.desiredJobTypes.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateDesiredjobtypesArrayInput;
	};
	'candidates.desiredfunctionalexpertises.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.desiredfunctionalexpertises.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateFunctionalexpertisesArrayInput;
	};
	'candidates.desiredindustries.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.desiredindustries.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateDesiredindustriesIdArrayInput;
	};
	'candidates.desiredsubindustries.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateDesiredindustriesArrayInput;
	};
	'candidates.document.searchFilter': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		expiry_date_from?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		expiry_date_to?: string | null;
	};
	'candidates.educationdetails.create': {
		/** The ID of candidate */
		id: number;
		course?: string | null;
		degree_name?: string | null;
		department?: string | null;
		/** a description. */
		description?: string | null;
		/** Please refer to the reference section of education levels */
		education_level?: string | null;
		gpa?: string | null;
		grade?: string | null;
		/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
		graduation_date?: string | null;
		honorific?: string | null;
		honors?: string | null;
		institution_address?: string | null;
		institution_name?: string | null;
		major?: string | null;
		minor?: string | null;
		qualification?: string | null;
		school_name?: string | null;
		school_address?: string | null;
		/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
		start_date?: string | null;
		thesis?: string | null;
		training?: string | null;
		/** School Logo */
		school_logo?: string | null;
	};
	'candidates.educationdetails.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.educationdetails.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateEducationdetailsArrayInput;
	};
	'candidates.emailActivity.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.file.create': {
		/** The ID of candidate */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** Document type ID. */
		document_type_id: number | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
		/** If true, this new document will be set as original CV. */
		original_cv?: boolean;
		/** Expiry date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
		expiry_date?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
	};
	'candidates.file.createUrl': {
		/** The ID of candidate */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url: string | null;
	};
	'candidates.file.delete': {
		/** The ID of candidate */
		id: number;
		/** Document ID */
		doc_id: number;
	};
	'candidates.file.deleteUrl': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.file.get': {
		/** The ID of candidate */
		id: number;
		/** Document ID */
		doc_id: number;
	};
	'candidates.file.update': {
		/** The ID of candidate */
		id: number;
		/** Document ID */
		doc_id: number;
		/** The compliance status id. */
		compliance_status_id?: number | null;
		/** The compliance status id. */
		compliance_condition_id?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		expiry_date?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		issued_date?: string | null;
	};
	'candidates.files.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.files.listCustomerPortal': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.functionalexpertise.listSubfunctionalexpertises': {
		/** The ID of candidate */
		id: number;
		/** Internal id of functional expertise in Vincere */
		func_id: number;
	};
	'candidates.functionalexpertise.updateSubfunctionalexpertises': {
		/** The ID of candidate */
		id: number;
		/** Internal id of functional expertise in Vincere */
		func_id: number;
		body: VincereCandidateLinkFuncExpertisesRequestInput;
	};
	'candidates.functionalexpertises.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.functionalexpertises.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateLinkFuncExpertisesRequestInput;
	};
	'candidates.functionalexpertises.updateSubfunctionalexpertises': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateLinkFunctionalSubfunctionalRequestInput;
	};
	'candidates.gdpr.listDetails': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.gdpr.listDetailsGetBulkCandidateGdprDetails': {
		/** List of candidate id separated by comma */
		ids: Array<number>;
	};
	'candidates.gdpr.updateDetails': {
		/** The ID of candidate */
		id: number;
		consent_to_keep?: {
			/** Consent to keep status */
			consent_to_keep:
				| 'UNKNOWN'
				| 'CONSENT_GIVEN'
				| 'PENDING'
				| 'TO_BE_FORGOTTEN'
				| 'CONTRACT'
				| 'LEGITIMATE_INTEREST'
				| null;
			/** Explicit consent */
			explicit_consent: 'UNKNOWN' | 'YES' | 'NO' | null;
			/** Person informed how to exercise their rights */
			person_informed_how_to_exercise_their_rights:
				| 'LINK_CANDIDATE_PORTAL_SENT'
				| 'VERBALLY'
				| 'OTHER'
				| null;
			/** Request through */
			request_through?:
				| 'EMAIL'
				| 'ONLINE'
				| 'VERBALLY'
				| 'CANDIDATE_PORTAL'
				| 'WRITTEN'
				| 'OTHER'
				| null;
			/** Request through date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when request_through is not null */
			request_through_date?: string | null;
			/** Obtained through */
			obtained_through?:
				| 'EMAIL'
				| 'ONLINE'
				| 'VERBALLY'
				| 'CANDIDATE_PORTAL'
				| 'WRITTEN'
				| 'OTHER'
				| null;
			/** Obtained through date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when obtained_through is not null */
			obtained_through_date?: string | null;
			/** ID of users in system. Who's sent consent request to candidate. */
			obtained_by?: number | null;
			/** Expires */
			expires?: 'YES' | 'NO' | null;
			/** Expires date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when expires is YES */
			expires_date?: string | null;
			/** Note */
			note?: string | null;
		};
		right_to_represent?: {
			/** Right to represent status */
			right_to_represent:
				| 'UNKNOWN'
				| 'CONSENT_GIVEN'
				| 'PENDING'
				| 'TO_BE_FORGOTTEN'
				| null;
			/** Request through */
			request_through?:
				| 'EMAIL'
				| 'ONLINE'
				| 'VERBALLY'
				| 'CANDIDATE_PORTAL'
				| 'WRITTEN'
				| 'OTHER'
				| null;
			/** Request through date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when request_through is not null */
			request_through_date?: string | null;
			/** Obtained through */
			obtained_through?:
				| 'EMAIL'
				| 'ONLINE'
				| 'VERBALLY'
				| 'CANDIDATE_PORTAL'
				| 'WRITTEN'
				| 'OTHER'
				| null;
			/** Obtained through date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when obtained_through is not null */
			obtained_through_date?: string | null;
			/** ID of users in system. Who's sent consent request to candidate. */
			obtained_by?: number | null;
			/** Expires */
			expires?: 'YES' | 'NO' | null;
			/** Expires date. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". That is required when expires is YES */
			expires_date?: string | null;
			/** Note */
			note?: string | null;
		};
	};
	'candidates.get': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.getEncodeDecodeId.list': {
		/** Candidate id need to be encoded or decoded. */
		id: string;
	};
	'candidates.hotperiod.update': {
		/** The ID of candidate */
		id: number;
		/** Number of hot days. If it is 0, the entity is removed from hot list. */
		length?: number;
	};
	'candidates.industries.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.industries.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateLinkIndustriesRequestInput;
	};
	'candidates.languageskills.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.languageskills.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateLanguageskillsArrayInput;
	};
	'candidates.notes.create': {
		/** The ID of candidate */
		id: number;
		/** Note title */
		title?: string | null;
		/** Note content */
		content?: string | null;
	};
	'candidates.notes.delete': {
		/** The ID of candidate */
		id: number;
		/** Note id */
		noteId: number;
	};
	'candidates.notes.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.notes.update': {
		/** The ID of candidate */
		id: number;
		/** Note id */
		noteId: number;
		/** Note title */
		title?: string | null;
		/** Note content */
		content?: string | null;
	};
	'candidates.owners.create': {
		/** The ID of candidate */
		id: number;
		/** ID of user in vincere */
		owner_id?: number | null;
		/** Percentage of ownership. Default is 100 if this is the only one owner for candidate. */
		ownership?: number | null;
		/** True if the owner is primary. Otherwise, false. */
		primary?: boolean | null;
	};
	'candidates.owners.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.owners.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateOwnersArrayInput;
	};
	'candidates.personallocation.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.personallocation.update': {
		/** The ID of candidate */
		id: number;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		city?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		/** Code of country */
		country_code?: string | null;
		district?: string | null;
		latitude?: number | null;
		/** Location name */
		location_name: string | null;
		longitude?: number | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		/** Address of the location */
		post_code?: string | null;
		state?: string | null;
	};
	'candidates.photo.create': {
		/** The ID of candidate */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** URL where the photo is stored. THE FILE CONTENT MUST BE LESS THAN 800KB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
	};
	'candidates.placementstatus.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.replace': {
		/** The ID of candidate */
		id: number;
		/** Affiliations */
		affiliations?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		availability_start?: string | null;
		/** ID of candidate source in Vincere. [Please refer to the reference section for candidate source](#get-/candidatesources). */
		candidate_source_id: number | null;
		/** The number of previous employers */
		company_count?: number | null;
		/** Company Name */
		company_name?: string | null;
		company_number?: string | null;
		/** Contract Interval. */
		contract_interval?:
			| 'HOURLY'
			| 'DAILY'
			| 'WEEKLY'
			| 'MONTHLY'
			| 'YEARLY'
			| null;
		/** Pay rate */
		contract_rate?: number | null;
		/** Please refer to reference section of countries */
		country_of_domicile?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency_type?: string | null;
		/** Amount of money */
		current_bonus?: number | null;
		/** Amount of money */
		current_salary?: number | null;
		/** Date of Birth. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		date_of_birth?: string | null;
		/** Amount of money */
		desired_bonus?: number | null;
		/** Pay rate */
		desired_contract_rate?: number | null;
		/** Amount of money */
		desired_salary?: number | null;
		/** Amount of money */
		desired_salary_monthly?: number | null;
		/** Driving License Number */
		driving_license_number?: string | null;
		/** Driving License Type */
		driving_license_type?: string | null;
		/** Education Summary */
		education_summary?: string | null;
		/** Email */
		email: string | null;
		/** Employment Type. Please refer to reference section of employment type for possible values. */
		employment_type?: string | null;
		/** Experience */
		experience?: string | null;
		/** External Reference id */
		external_id?: string | null;
		/** Emergency Name */
		emergency_name?: string | null;
		/** Emergency Phone */
		emergency_phone?: string | null;
		/** Emergency Relationship */
		emergency_relationship?: string | null;
		/** Emergency Email */
		emergency_email?: string | null;
		/** Facebook Url */
		facebook?: string | null;
		/** First Name */
		first_name: string | null;
		/** First Name Kana */
		first_name_kana?: string | null;
		/** Gender */
		gender?: 'MALE' | 'FEMALE' | 'OTHER';
		/** accepted gender title. Expected values are: Mr., Mrs., Ms., Miss., Dr., Captain */
		gender_title?: string | null;
		/** Home phone */
		home_phone?: string | null;
		/** IELTS Score */
		ielts_score?: number | null;
		/** Keywords. Multiple keywords should be separated by commas */
		keyword?: string | null;
		/** Last Name */
		last_name: string | null;
		/** Last Name Kana */
		last_name_kana?: string | null;
		/** Contact id */
		linked_contact_id?: number | null;
		/** LinkedIn Url */
		linked_in?: string | null;
		/** Marital Status. Please refer to reference section for Marital Status */
		marital_status?: string | null;
		/** Please refer to reference section of meetingstatuses. */
		met_status?: string | null;
		/** Middle Name */
		middle_name?: string | null;
		/** Middle Name Kana */
		middle_name_kana?: string | null;
		/** Mobile */
		mobile?: string | null;
		/** Nationality. Please refer to reference section for nationality */
		nationality?: string | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		/** Note */
		note?: string | null;
		/** ID of an user in Vincere */
		note_by?: number | null;
		/** Date Time for last modification of the note. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		note_on?: string | null;
		/** Notice period (in days) */
		notice_days?: number | null;
		/** Objective */
		objective?: string | null;
		/** Other benefits */
		other_benefits?: string | null;
		/** Candidate payment type, including PAYG, PAYE or LTD_CO (Ltd Co. or corporation) */
		payment_type?: 'PAYG' | 'PAYE' | 'LTD_CO' | null;
		/** Candidate payslip email. It's unique. */
		payslip_email?: string | null;
		/** Passport Number */
		passport_no?: string | null;
		/** Personal Statements */
		personal_statements?: string | null;
		/** Phone number */
		phone?: string | null;
		/** Place of Birth */
		place_of_birth?: string | null;
		/** Please refer to reference section of languages */
		preferred_language?: string | null;
		/** Rate */
		present_salary_rate?: number | null;
		/** Publications */
		publications?: string | null;
		/** Reference */
		reference?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date: string | null;
		relocate?: boolean | null;
		/** Number of months per year */
		salary_months_per_year?: number | null;
		/** Salary type */
		salary_type?:
			| 'ANNUAL'
			| 'HOURLY'
			| 'DAILY'
			| 'WEEKLY'
			| 'MONTHLY'
			| 'QUATERLY'
			| 'YEARLY'
			| null;
		/** A skill for job */
		skills?: string | null;
		/** Skype */
		skype?: string | null;
		/** Statements */
		statements?: string | null;
		/** Summary */
		summary?: string | null;
		/** TOEIC Score */
		toeic_score?: number | null;
		/** Twitter Url */
		twitter?: string | null;
		/** Total gross compensation per year */
		total_gross?: number | null;
		/** Variant */
		variant?: string | null;
		visa_note?: string | null;
		visa_number?: string | null;
		/** Visa renewal Date Time for the job. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		visa_renewal_date?: string | null;
		visa_status?: string | null;
		visa_type?: string | null;
		/** Website */
		website?: string | null;
		/** Work Email */
		work_email?: string | null;
		/** Work Phone */
		work_phone?: string | null;
		/** Xing Url */
		xing?: string | null;
		/** The resume content retrieved from LinkedIn */
		linked_in_resume_content?: string | null;
		/** Nickname (or preferred name) */
		nickname?: string | null;
		/** Resume parsing log ID. */
		parsing_log_id?: number | null;
		/** Company location id. */
		company_location_id?: number | null;
		candidate_company_email?: string | null;
		candidate_representative_name?: string | null;
		/** Company bank name. */
		company_bank_name?: string | null;
		/** Company bank branch. */
		company_bank_branch?: string | null;
		/** Company bank account number. */
		company_bank_account_number?: string | null;
		/** Company bank account name. */
		company_bank_account_name?: string | null;
		/** Company bank account swift code. */
		company_bank_account_swift_code?: string | null;
		/** Company bank sort code. */
		company_bank_sort_code?: string | null;
		/** Company BSB number. */
		company_bsb_number?: string | null;
		/** Company default sale tax. */
		company_default_sale_tax_id?: number | null;
		/** Company default sale tax number. */
		company_default_sale_tax_number?: string | null;
		/** Company default sale tax registered. */
		company_sale_tax_registered?: number | null;
		/** Company default payment terms. */
		candidate_company_default_payment_terms?: number | null;
		/** ID of umbrella company in Vincere */
		umbrella_company_id?: number | null;
		/** Compliance status of the candidate. `1` means compliant, `0` means non-compliant. Defaults to `1` when omitted on creation. When the Candidate Compliance setting is enabled, a non-compliant candidate cannot be offered or placed. */
		compliance?: 0 | 1 | null;
	};
	'candidates.search.search': {
		/** Matrix variables:<br> Example: <code>fl=id,name,first_name;mlt.fl=first_name,last_name;sort=id desc,created_date asc</code><br> * <code>fl</code>: Returned fields. Example: <code>fl=id,name,first_name</code> * <code>mlt.fl</code>: More-Like-This search fields. Example:… */
		matrix_vars: string;
		/** Search query.<br> * Single search term: <code>q={search field}:{search value}#</code><br> * Multiple search terms: <code>q={search field 1}:{search value 1}# AND ({search field 2}:{search value 2}# OR {...}:{...}#)</code><br> Example: <br> * RAW: <code>q=name:david# AND (currency:singd# OR… */
		q?: string;
		/** Filter query.<br> Example: <br> * RAW: <code>q=name:david# AND (currency:singd# OR last_update:[2023-01-01T00:00:00.000Z TO NOW]#)</code> * ENCODED: <code>q=name%3Adavid%23%20AND%20(currency%3Asingd%23%20OR%20last_update%3A%5B2023-01-01T00%3A00%3A00.000Z%20TO%20NOW%5D%23)</code> Field list: The… */
		fq?: string;
		/** From the set of matched results, return record numbers start from. Default to 0 */
		start?: number;
		/** Limit on the number of records to return. Default to 25, max limit is 100. */
		limit?: number;
		/** Supported languages in system. */
		language?: string;
	};
	'candidates.subindustries.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.subindustries.update': {
		/** The ID of candidate */
		id: number;
		body: VincereCandidateLinkSubindustriesRequestInput;
	};
	'candidates.update': {
		/** The ID of candidate */
		id: number;
		/** Affiliations */
		affiliations?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		availability_start?: string | null;
		/** ID of candidate source in Vincere. [Please refer to the reference section for candidate source](#get-/candidatesources). */
		candidate_source_id?: number | null;
		/** The number of previous employers */
		company_count?: number | null;
		/** Company Name */
		company_name?: string | null;
		company_number?: string | null;
		/** Contract Interval. */
		contract_interval?:
			| 'HOURLY'
			| 'DAILY'
			| 'WEEKLY'
			| 'MONTHLY'
			| 'YEARLY'
			| null;
		/** Pay rate */
		contract_rate?: number | null;
		/** Please refer to reference section of countries */
		country_of_domicile?: string | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency_type?: string | null;
		/** Amount of money */
		current_bonus?: number | null;
		/** Amount of money */
		current_salary?: number | null;
		/** Date of Birth. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		date_of_birth?: string | null;
		/** Amount of money */
		desired_bonus?: number | null;
		/** Pay rate */
		desired_contract_rate?: number | null;
		/** Amount of money */
		desired_salary?: number | null;
		/** Amount of money */
		desired_salary_monthly?: number | null;
		/** Driving License Number */
		driving_license_number?: string | null;
		/** Driving License Type */
		driving_license_type?: string | null;
		/** Education Summary */
		education_summary?: string | null;
		/** Email */
		email?: string | null;
		/** Employment Type. Please refer to reference section of employment type for possible values. */
		employment_type?: string | null;
		/** Experience */
		experience?: string | null;
		/** External Reference id */
		external_id?: string | null;
		/** Emergency Name */
		emergency_name?: string | null;
		/** Emergency Phone */
		emergency_phone?: string | null;
		/** Emergency Relationship */
		emergency_relationship?: string | null;
		/** Emergency Email */
		emergency_email?: string | null;
		/** Facebook Url */
		facebook?: string | null;
		/** First Name */
		first_name?: string | null;
		/** First Name Kana */
		first_name_kana?: string | null;
		/** Gender */
		gender?: 'MALE' | 'FEMALE' | 'OTHER';
		/** accepted gender title. Expected values are: Mr., Mrs., Ms., Miss., Dr., Captain */
		gender_title?: string | null;
		/** Home phone */
		home_phone?: string | null;
		/** Keywords. Multiple keywords should be separated by commas */
		keyword?: string | null;
		/** Last Name */
		last_name?: string | null;
		/** Last Name Kana */
		last_name_kana?: string | null;
		/** Contact id */
		linked_contact_id?: number | null;
		/** LinkedIn Url */
		linked_in?: string | null;
		/** Marital Status. Please refer to reference section for Marital Status */
		marital_status?: string | null;
		/** Please refer to reference section of meetingstatuses. */
		met_status?: string | null;
		/** Middle Name */
		middle_name?: string | null;
		/** Middle Name Kana */
		middle_name_kana?: string | null;
		/** Mobile */
		mobile?: string | null;
		/** Nationality. Please refer to reference section for nationality */
		nationality?: string | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		/** Note */
		note?: string | null;
		/** ID of an user in Vincere */
		note_by?: number | null;
		/** Date Time for last modification of the note. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		note_on?: string | null;
		/** Notice period (in days) */
		notice_days?: number | null;
		/** Objective */
		objective?: string | null;
		/** Other benefits */
		other_benefits?: string | null;
		/** Candidate payment type, including PAYG, PAYE or LTD_CO (Ltd Co. or corporation) */
		payment_type?: 'PAYG' | 'PAYE' | 'LTD_CO' | null;
		/** Candidate payslip email. It's unique. */
		payslip_email?: string | null;
		/** Passport Number */
		passport_no?: string | null;
		/** Personal Statements */
		personal_statements?: string | null;
		/** Phone number */
		phone?: string | null;
		/** Place of Birth */
		place_of_birth?: string | null;
		/** Please refer to reference section of languages */
		preferred_language?: string | null;
		/** Rate */
		present_salary_rate?: number | null;
		/** Publications */
		publications?: string | null;
		/** Reference */
		reference?: string | null;
		relocate?: boolean | null;
		/** Number of months per year */
		salary_months_per_year?: number | null;
		/** Salary type */
		salary_type?:
			| 'ANNUAL'
			| 'HOURLY'
			| 'DAILY'
			| 'WEEKLY'
			| 'MONTHLY'
			| 'QUATERLY'
			| 'YEARLY'
			| null;
		/** A skill for job */
		skills?: string | null;
		/** Skype */
		skype?: string | null;
		/** Statements */
		statements?: string | null;
		/** Summary */
		summary?: string | null;
		/** TOEIC Score */
		toeic_score?: number | null;
		/** Twitter Url */
		twitter?: string | null;
		/** Total gross compensation per year */
		total_gross?: number | null;
		/** Variant */
		variant?: string | null;
		visa_note?: string | null;
		visa_number?: string | null;
		/** Visa renewal Date Time for the job. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		visa_renewal_date?: string | null;
		visa_status?: string | null;
		visa_type?: string | null;
		/** Website */
		website?: string | null;
		/** Work Email */
		work_email?: string | null;
		/** Work Phone */
		work_phone?: string | null;
		/** Xing Url */
		xing?: string | null;
		/** The resume content retrieved from LinkedIn */
		linked_in_resume_content?: string | null;
		/** Nickname (or preferred name) */
		nickname?: string | null;
		/** Company location id. */
		company_location_id?: number | null;
		candidate_company_email?: string | null;
		candidate_representative_name?: string | null;
		/** Company bank name. */
		company_bank_name?: string | null;
		/** Company bank branch. */
		company_bank_branch?: string | null;
		/** Company bank account number. */
		company_bank_account_number?: string | null;
		/** Company bank account name. */
		company_bank_account_name?: string | null;
		/** Company bank account swift code. */
		company_bank_account_swift_code?: string | null;
		/** Company bank sort code. */
		company_bank_sort_code?: string | null;
		/** Company BSB number. */
		company_bsb_number?: string | null;
		/** Company default sale tax. */
		company_default_sale_tax_id?: number | null;
		/** Company default sale tax number. */
		company_default_sale_tax_number?: string | null;
		/** Company default sale tax registered. */
		company_sale_tax_registered?: number | null;
		/** Company default payment terms. */
		candidate_company_default_payment_terms?: number | null;
		/** ID of umbrella company in Vincere */
		umbrella_company_id?: number | null;
		/** Amount of money */
		expected_salary_from?: number | null;
		/** Amount of money */
		expected_salary_to?: number | null;
		/** Compliance status of the candidate. `1` means compliant, `0` means non-compliant. Defaults to `1` when omitted on creation. When the Candidate Compliance setting is enabled, a non-compliant candidate cannot be offered or placed. */
		compliance?: 0 | 1 | null;
	};
	'candidates.visaRestriction.update': {
		/** The ID of candidate */
		id: number;
		/** ID of the visa type template */
		visa_type_id: number;
	};
	'candidates.webapp.listUrl': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.workexperiences.create': {
		/** The ID of candidate */
		id: number;
		/** Resume parsing log ID. */
		parsing_log_id?: number;
		/** Address of the location */
		address?: string | null;
		/** Company Name */
		company_name?: string | null;
		/** True if candidate is currently working for this company. Otherwise, it should be false. */
		current_employer?: boolean | null;
		experience_in_company?: string | null;
		/** ID of functional expertise in Vincere. Please refer to reference section of functional expertise. */
		functional_expertise_id?: number | null;
		/** Industry id. Please refer to reference section of industry. */
		industry_id?: number | null;
		/** The sub-industry id. Please refer to reference section of sub-industry. */
		sub_industry_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		/** ID of subfunctional expertise in Vincere. Please refer to reference section of subfunctional expertise. */
		sub_function_id?: number | null;
		/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
		work_from?: string | null;
		/** Please use the consistent format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" but **the time part will be ignored**. */
		work_to?: string | null;
		/** Company Logo */
		company_logo?: string | null;
	};
	'candidates.workexperiences.list': {
		/** The ID of candidate */
		id: number;
	};
	'candidates.workexperiences.update': {
		/** The ID of candidate */
		id: number;
		/** Resume parsing log ID. */
		parsing_log_id?: number;
		body: VincereCandidateWorkexperiencesArrayInput;
	};
	'companies.activities.create': {
		/** Company id */
		company_id: number | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** The text that is contained (case-insensitive) in the field content or subject of the activity */
		text?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** True or false */
		include_comment?: boolean | null;
		/** True or false */
		include_meeting?: boolean | null;
		/** True or false */
		include_task?: boolean | null;
		/** Index of the slice, start at 0 and increase by 1 */
		index?: number | null;
	};
	'companies.branches.list': {
		/** ID of company */
		id: number;
	};
	'companies.branches.update': {
		/** ID of company */
		id: number;
		body: VincereCompanyIdBranchesPutReqInput;
	};
	'companies.brands.list': {
		/** ID of company */
		id: number;
	};
	'companies.brands.update': {
		/** ID of company */
		id: number;
		body: VincereCompanyIdBrandsPutReqInput;
	};
	'companies.companystatus.list': {
		/** ID of company */
		id: number;
	};
	'companies.companystatus.update': {
		/** ID of company */
		id: number;
		/** Status id */
		status_id?: number | null;
	};
	'companies.create': {
		/** Billing group name */
		billing_group_name?: string | null;
		/** Business number */
		business_number?: string | null;
		/** Career Site URL */
		careersite_url?: string | null;
		/** Company Name */
		company_name?: string | null;
		company_number?: string | null;
		/** List of owners id */
		company_owners?: Array<number | null>;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** Employee's number. */
		employees_number?: number | null;
		/** External Reference id */
		external_id?: string | null;
		/** Facebook URL */
		facebook_url?: string | null;
		/** Fax */
		fax?: string | null;
		/** General PO number */
		general_PO_number?: string | null;
		/** Headquarters address */
		head_quarter?: string | null;
		/** LinkedIn Url */
		linkedin_url?: string | null;
		/** Note */
		note?: string | null;
		/** Company id */
		parent_id?: number | null;
		/** Phone number */
		phone?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** RSS Urls */
		rss_urls?: string | null;
		/** Switch Board number */
		switch_board?: string | null;
		tax_exempt?: true | false | null;
		/** Trading name */
		trading_name?: string | null;
		/** Website */
		website?: string | null;
	};
	'companies.customfields.list': {
		/** ID of company */
		id: number;
	};
	'companies.customfields.update': {
		/** ID of company */
		id: number;
		data?: Array<{
			/** The unique key to identify the custom field in Vincere */
			field_key?: string | null;
			/** Please use field_values instead. */
			field_value_ids?: Array<number | null>;
			/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
			field_values?: Array<number | null>;
			/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
			field_value?: string | null;
			/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
			date_value?: string | null;
		}>;
	};
	'companies.deals.list': {
		/** ID of company */
		id: number;
		/** The number of results */
		size?: number;
		/** The page number, start at 0 */
		page?: number;
		/** Search text for deal name, deal id, pipeline name, and company name */
		summary_search?: string;
	};
	'companies.delete': {
		/** ID of company */
		id: number;
	};
	'companies.file.create': {
		/** ID of company */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** Document type ID. */
		document_type_id: number | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
	};
	'companies.file.delete': {
		/** ID of company */
		id: number;
		/** description */
		doc_id: number;
	};
	'companies.file.get': {
		/** ID of company */
		id: number;
		/** description */
		doc_id: number;
	};
	'companies.files.list': {
		/** ID of company */
		id: number;
	};
	'companies.firstlocation.list': {
		/** ID of company */
		id: number;
		/** code of country */
		country_code?: string;
	};
	'companies.get': {
		/** ID of company */
		id: number;
	};
	'companies.industries.list': {
		/** ID of company */
		id: number;
	};
	'companies.industries.update': {
		/** ID of company */
		id: number;
		body: VincereCompanyIdIndustriesPutReqInput;
	};
	'companies.location.create': {
		/** ID of company */
		id: number;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		/** City name */
		city?: string | null;
		/** Code of country */
		country_code?: string | null;
		/** District name */
		district?: string | null;
		latitude?: number | null;
		/** Location name */
		location_name?: string | null;
		longitude?: number | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		post_code?: string | null;
		state?: string | null;
		location_types?: Array<
			| 'WORKPLACE'
			| 'MAILING_ADDRESS'
			| 'BILLING_ADDRESS'
			| 'CURRENT_ADDRESS'
			| 'PERSONAL_ADDRESS'
			| 'HEADQUARTER'
			| null
		>;
		/** Billing group name */
		billing_group_name?: string | null;
		/** Trading name */
		trading_name?: string | null;
		general_po_number?: string | null;
		tax_exempt?: true | false | null;
		company_number?: string | null;
		/** Business number */
		business_number?: string | null;
		/** Company payment term */
		company_payment_term?: string | null;
		/** Indicate this is a primary billing address */
		primary_billing_address?: boolean | null;
		/** Billing account code */
		billing_account_code?: string | null;
	};
	'companies.location.delete': {
		/** ID of location */
		loc_id: number;
	};
	'companies.location.get': {
		/** ID of location */
		loc_id: number;
	};
	'companies.location.update': {
		/** ID of location */
		loc_id: number;
		/** Address of the location */
		address?: string | null;
		/** District name */
		district?: string | null;
		/** City name */
		city?: string | null;
		state?: string | null;
		/** Location name */
		location_name?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		post_code?: string | null;
		/** Code of country */
		country_code?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		longitude?: number | null;
		latitude?: number | null;
		location_types?: Array<
			| 'WORKPLACE'
			| 'MAILING_ADDRESS'
			| 'BILLING_ADDRESS'
			| 'CURRENT_ADDRESS'
			| 'PERSONAL_ADDRESS'
			| 'HEADQUARTER'
			| null
		>;
		/** Billing group name */
		billing_group_name?: string | null;
		/** Trading name */
		trading_name?: string | null;
		general_po_number?: string | null;
		tax_exempt?: true | false | null;
		company_number?: string | null;
		/** Business number */
		business_number?: string | null;
		/** Company payment term */
		company_payment_term?: string | null;
		/** Indicate this is a primary billing address */
		primary_billing_address?: boolean | null;
		/** Billing account code */
		billing_account_code?: string | null;
	};
	'companies.locations.create': {
		/** Internal ids of the company locations to retrieve. */
		id_list: Array<number | null>;
	};
	'companies.locations.list': {
		/** ID of company */
		id: number;
	};
	'companies.logo.list': {
		/** ID of company */
		id: number;
	};
	'companies.logo.update': {
		/** ID of company */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** URL where the photo is stored. THE FILE CONTENT MUST BE LESS THAN 800KB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
	};
	'companies.search.search': {
		/** Matrix variables:<br> Example: <code>fl=id,name,facebook;mlt.fl=facebook,name;sort=id desc,created_date asc</code><br> * <code>fl</code>: Returned fields. Example: <code>fl=id,name,facebook</code> * <code>mlt.fl</code>: More-Like-This search fields. Example: <code>mlt.fl=name,facebook</code> *… */
		matrix_vars: string;
		/** Search query.<br> * Single search term: <code>q={search field}:{search value}#</code><br> * Multiple search terms: <code>q={search field 1}:{search value 1}# AND ({search field 2}:{search value 2}# OR {...}:{...}#)</code><br> Example: <br> * RAW: <code>q=name:company# AND (note:singd# OR… */
		q?: string;
		/** Filter query.<br> Example: <br> * RAW: <code>q=name:company# AND (note:singd# OR last_update:[2023-01-01T00:00:00.000Z TO NOW]#)</code> * ENCODED: <code>q=name%3Acompany%23%20AND%20(note%3Asingd%23%20OR%20last_update%3A%5B2023-01-01T00%3A00%3A00.000Z%20TO%20NOW%5D%23)</code><br> Field list: The… */
		fq?: string;
		/** From the set of matched results, return record numbers start from. Default to 0 */
		start?: number;
		/** Limit on the number of records to return. Default to 25, max limit is 100. */
		limit?: number;
		/** Supported languages in system. */
		language?: string;
	};
	'companies.subindustries.list': {
		/** ID of company */
		id: number;
	};
	'companies.subindustries.update': {
		/** ID of company */
		id: number;
		body: VincereCompanyIdSubindustriesPutReqInput;
	};
	'companies.update': {
		/** ID of company */
		id: number;
		/** Billing group name */
		billing_group_name?: string | null;
		/** Business number */
		business_number?: string | null;
		/** Career Site URL */
		careersite_url?: string | null;
		/** Company Name */
		company_name?: string | null;
		company_number?: string | null;
		/** List of owners id */
		company_owners?: Array<number | null>;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** Employee's number. */
		employees_number?: number | null;
		/** External Reference id */
		external_id?: string | null;
		/** Facebook URL */
		facebook_url?: string | null;
		/** Fax */
		fax?: string | null;
		/** General PO number */
		general_PO_number?: string | null;
		/** Headquarters address */
		head_quarter?: string | null;
		/** LinkedIn Url */
		linkedin_url?: string | null;
		/** Note */
		note?: string | null;
		/** Company id */
		parent_id?: number | null;
		/** Phone number */
		phone?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** RSS Urls */
		rss_urls?: string | null;
		/** Switch Board number */
		switch_board?: string | null;
		tax_exempt?: true | false | null;
		/** Trading name */
		trading_name?: string | null;
		/** Website */
		website?: string | null;
	};
	'contacts.activities.create': {
		/** Contact id */
		contact_id: number | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** The text that is contained (case-insensitive) in the field content or subject of the activity */
		text?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** True or false */
		include_comment?: boolean | null;
		/** True or false */
		include_meeting?: boolean | null;
		/** True or false */
		include_task?: boolean | null;
		/** Index of the slice, start at 0 and increase by 1 */
		index?: number | null;
	};
	'contacts.branches.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.branches.update': {
		/** The ID of a contact */
		id: number;
		body: VincereContactBranchesIdsPutInput;
	};
	'contacts.brands.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.brands.update': {
		/** The ID of a contact */
		id: number;
		body: VincereContactBrandsIdsPutInput;
	};
	'contacts.contactstatus.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.contactstatus.update': {
		/** The ID of a contact */
		id: number;
		/** Contact status id. [Please refer to the reference section for contact statuses](#operation/getListContactStatuses). */
		status_id?: number | null;
	};
	'contacts.create': {
		/** true or false */
		admin_time_temp?: boolean | null;
		/** ID of contact source in Vincere. Please refer to the reference section for contact source. */
		contact_source_id?: number | null;
		/** Company id */
		company_id: number | null;
		/** list of owners id in string format */
		contact_owners?: Array<number | null>;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		customer_probability?: number | null;
		/** Date of Birth. Must be in format \yyyy-MM-dd'T'HH:mm:ss.SSS'Z'\ */
		date_of_birth?: string | null;
		department?: string | null;
		/** Email */
		email?: string | null;
		/** External Reference id */
		external_id?: string | null;
		/** Facebook Url */
		facebook?: string | null;
		/** First Name */
		first_name?: string | null;
		/** First Name Kana */
		first_name_kana?: string | null;
		gender?: 'MALE' | 'FEMALE' | 'OTHER' | never | null;
		/** accepted gender title. Expected values are: Mr., Mrs., Ms., Miss., Dr., Captain */
		gender_title?: string | null;
		/** Home phone */
		home_phone?: string | null;
		/** true or false */
		is_assistant?: boolean | null;
		job_level?: string | null;
		job_level_hierarchy?: number | null;
		/** Job Title */
		job_title?: string | null;
		/** Last Name */
		last_name: string | null;
		/** Last Name Kana */
		last_name_kana?: string | null;
		/** LinkedIn Url */
		linkedin?: string | null;
		/** Middle Name */
		middle_name?: string | null;
		/** Middle Name Kana */
		middle_name_kana?: string | null;
		/** This is name of preferred */
		preferred_name?: string | null;
		/** Note */
		note?: string | null;
		/** phone number */
		mobile_phone?: string | null;
		/** Phone number */
		phone?: string | null;
		preferred_contact_method?: string | null;
		/** Must be in format \HH:mm\ */
		preferred_time_from?: string | null;
		/** Must be in format \HH:mm\ */
		preferred_time_to?: string | null;
		/** email */
		personal_email?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date: string | null;
		/** contact id */
		report_to_contact_id?: number | null;
		/** Skill Summary, skills are deliminated by comma, i.e. \,\ */
		skills?: string | null;
		/** Skype */
		skype?: string | null;
		/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date?: string | null;
		/** Switch Board number */
		switchboard_phone?: string | null;
		/** Switch Board extension */
		switchboard_phone_ext?: string | null;
		/** Twitter Url */
		twitter?: string | null;
		/** Xing Url */
		xing?: string | null;
		/** Candidate ID to link to the contact. */
		linked_candidate_id?: number | null;
		/** Last Activity Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
		last_activity_date?: string | null;
	};
	'contacts.customfields.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.customfields.update': {
		/** The ID of a contact */
		id: number;
		data?: Array<{
			/** The unique key to identify the custom field in Vincere */
			field_key?: string | null;
			/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
			date_value?: string | null;
			/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
			field_value?: string | null;
			/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
			field_values?: Array<number | null>;
		}>;
	};
	'contacts.deals.list': {
		/** The ID of a contact */
		id: number;
		/** The number of results */
		size?: number;
		/** The page number, start at 0 */
		page?: number;
		/** Search text for deal name, deal id, pipeline name, and company name */
		summary_search?: string;
	};
	'contacts.delete': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.emailActivity.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.externalmap.update': {
		/** The ID of a contact */
		id: number;
		/** The name of Service RATES_CALC or CLOUD_CALL,... */
		external_name?: string | null;
		/** The id of external resource */
		external_id?: number | null;
	};
	'contacts.file.create': {
		/** The ID of a contact */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** Document type ID. */
		document_type_id: number | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
	};
	'contacts.file.delete': {
		/** The ID of a contact */
		id: number;
		/** description */
		doc_id: number;
	};
	'contacts.file.get': {
		/** The ID of a contact */
		id: number;
		/** description */
		doc_id: number;
	};
	'contacts.files.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.firstlocation.update': {
		/** The ID of a contact */
		id: number;
		/** code of country */
		country_code: string;
	};
	'contacts.functionalexpertise.listSubfunctionalexpertises': {
		/** The ID of a contact */
		id: number;
		/** Internal id of functional expertise in Vincere */
		func_id: number;
	};
	'contacts.functionalexpertise.updateSubfunctionalexpertises': {
		/** The ID of a contact */
		id: number;
		/** Internal id of functional expertise in Vincere */
		func_id: number;
		ids: number[];
	};
	'contacts.functionalexpertises.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.functionalexpertises.update': {
		/** The ID of a contact */
		id: number;
		ids: number[];
	};
	'contacts.functionalexpertises.updateSubfunctionalexpertises': {
		/** The ID of a contact */
		id: number;
		body: Array<VincereFeIdSfeIdsInput>;
	};
	'contacts.get': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.hotperiod.update': {
		/** The ID of a contact */
		id: number;
		/** Number of hot days. If it is 0, the entity is removed from hot list. */
		length?: number | null;
	};
	'contacts.industries.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.industries.update': {
		/** The ID of a contact */
		id: number;
		ids: number[];
	};
	'contacts.jobs.list': {
		/** The ID of a contact */
		id: number;
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'contacts.patch': {
		/** The ID of a contact */
		id: number;
		/** Contact stage. Accepted values are COMPANY_CONTACT, LEAD_CONTACT, OPPORTUNITY_CONTACT, ACCOUNT_CONTACT */
		stage?: string | null;
	};
	'contacts.personallocation.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.personallocation.update': {
		/** The ID of a contact */
		id: number;
		/** Address of the location */
		address?: string | null;
		/** Address line 1 of the location */
		address_line1?: string | null;
		/** Address line 2 of the location */
		address_line2?: string | null;
		/** City name */
		city?: string | null;
		/** Ex USA, Please refer to country reference section */
		country?: string | null;
		/** Code of country */
		country_code?: string | null;
		/** District name */
		district?: string | null;
		latitude?: number | null;
		/** Location name */
		location_name?: string | null;
		longitude?: number | null;
		/** Nearest Train Station */
		nearest_train_station?: string | null;
		post_code?: string | null;
		state?: string | null;
	};
	'contacts.photo.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.photo.update': {
		/** The ID of a contact */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** URL where the photo is stored. THE FILE CONTENT MUST BE LESS THAN 800KB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
	};
	'contacts.search.search': {
		/** Matrix variables:<br> Example: <code>fl=id,job_title,email;mlt.fl=email,job_title;sort=id desc,created_date asc</code><br> * <code>fl</code>: Returned fields. Example: <code>fl=id,job_title,email</code> * <code>mlt.fl</code>: More-Like-This search fields. Example:… */
		matrix_vars: string;
		/** Search query.<br> * Single search term: <code>q={search field}:{search value}#</code><br> * Multiple search terms: <code>q={search field 1}:{search value 1}# AND ({search field 2}:{search value 2}# OR {...}:{...}#)</code><br> Example: <br> * RAW: <code>q=job_title:developer# AND (currency:singd#… */
		q?: string;
		/** Filter query.<br> Example: <br> * RAW: <code>q=job_title:developer# AND (currency:singd# OR last_update:[2023-01-01T00:00:00.000Z TO NOW]#)</code> * ENCODED:… */
		fq?: string;
		/** From the set of matched results, return record numbers start from. Default to 0 */
		start?: number;
		/** Limit on the number of records to return. Default to 25, max limit is 100. */
		limit?: number;
		/** Supported languages in system. */
		language?: string;
	};
	'contacts.subindustries.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.subindustries.update': {
		/** The ID of a contact */
		id: number;
		body: VincereSubIndIdsInput;
	};
	'contacts.update': {
		/** The ID of a contact */
		id: number;
		/** true or false */
		admin_time_temp?: boolean | null;
		/** ID of contact source in Vincere. Please refer to the reference section for contact source. */
		contact_source_id?: number | null;
		/** Company id */
		company_id: number | null;
		/** list of owners id in string format */
		contact_owners?: Array<number | null>;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		customer_probability?: number | null;
		/** Date of Birth. Must be in format \yyyy-MM-dd'T'HH:mm:ss.SSS'Z'\ */
		date_of_birth?: string | null;
		department?: string | null;
		/** Email */
		email?: string | null;
		/** External Reference id */
		external_id?: string | null;
		/** Facebook Url */
		facebook?: string | null;
		/** First Name */
		first_name?: string | null;
		/** First Name Kana */
		first_name_kana?: string | null;
		gender?: 'MALE' | 'FEMALE' | 'OTHER' | never | null;
		/** accepted gender title. Expected values are: Mr., Mrs., Ms., Miss., Dr., Captain */
		gender_title?: string | null;
		/** Home phone */
		home_phone?: string | null;
		/** true or false */
		is_assistant?: boolean | null;
		job_level?: string | null;
		job_level_hierarchy?: number | null;
		/** Job Title */
		job_title?: string | null;
		/** Last Name */
		last_name: string | null;
		/** Last Name Kana */
		last_name_kana?: string | null;
		/** LinkedIn Url */
		linkedin?: string | null;
		/** Middle Name */
		middle_name?: string | null;
		/** Middle Name Kana */
		middle_name_kana?: string | null;
		/** This is name of preferred */
		preferred_name?: string | null;
		/** Note */
		note?: string | null;
		/** phone number */
		mobile_phone?: string | null;
		/** Phone number */
		phone?: string | null;
		preferred_contact_method?: string | null;
		/** Must be in format \HH:mm\ */
		preferred_time_from?: string | null;
		/** Must be in format \HH:mm\ */
		preferred_time_to?: string | null;
		/** email */
		personal_email?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date: string | null;
		/** contact id */
		report_to_contact_id?: number | null;
		/** Skill Summary, skills are deliminated by comma, i.e. \,\ */
		skills?: string | null;
		/** Skype */
		skype?: string | null;
		/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date?: string | null;
		/** Switch Board number */
		switchboard_phone?: string | null;
		/** Switch Board extension */
		switchboard_phone_ext?: string | null;
		/** Twitter Url */
		twitter?: string | null;
		/** Xing Url */
		xing?: string | null;
		/** Candidate ID to link to the contact. */
		linked_candidate_id?: number | null;
		/** Last Activity Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
		last_activity_date?: string | null;
	};
	'contacts.webapp.listUrl': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.worklocations.create': {
		/** The ID of a contact */
		id: number;
		locations?: Array<VincereContactWorkLocInput>;
	};
	'contacts.worklocations.list': {
		/** The ID of a contact */
		id: number;
	};
	'contacts.worklocations.update': {
		/** The ID of a contact */
		id: number;
		body: VincereContactWorkLocIdsInput;
	};
	'distributionLists.contact.getUser': {
		/** Contact ID */
		contact_id: number;
		/** User ID */
		user_id: number;
	};
	'distributionLists.contact.updateUser': {
		/** Contact ID */
		contact_id: number;
		/** User ID */
		user_id: number;
		body: VincereDistributionlistsContactContactIdUserUserIdPutReqInput;
	};
	'distributionLists.getContacts.create': {
		/** ID of distribution list */
		distributionlist_id: number;
		returnField?: {
			/** List of fields to be returned in the response. */
			fieldList?: Array<VincereJsonValue>;
		};
		/** The page number, start at 0. Optional, default is 0. */
		page?: number;
		/** The number of records per page. Optional, default is 25. */
		pageSize?: number;
		/** The type of response to be returned in the response. VALUE - return the value of the field, KEY_VALUE - return the key and value of the field Optional, default is KEY_VALUE. */
		responseType?: 'VALUE' | 'KEY_VALUE';
		/** If true, the total number of records will be returned in the response. Optional, default is false. */
		totalRequired?: true | false;
		id: number;
	};
	'distributionLists.user.get': {
		/** User ID */
		user_id: number;
		/** Example: <code>updated_date_from</code>=2018-04-05T00:00:00.000Z<br> The date that the distribution lists have last_updated_date after or equal to. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
		updated_date_from?: string | null;
		/** Example: <code>updated_date_to</code>=2019-04-05T00:00:00.000Z<br> The date that the distribution lists have last_updated_date before or equal to. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
		updated_date_to?: string | null;
	};
	'distributionLists.user.listContacts': {
		/** ID of distribution list */
		distributionlist_id: number;
		/** ID of user */
		user_id: number;
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'emailSubscriptions.subscription.update': {
		/** The target email address to update the subscription for */
		email?: string | null;
		/** That "true" is subscribed, "false" is unsubscribed */
		status?: boolean | null;
	};
	'files.converter.createHtml': {
		/** Name of the document. */
		file_name: string | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
	};
	'files.parse.create': {
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url: string | null;
	};
	'invoices.documents.list': {
		/** Invoice ID */
		id: number;
	};
	'invoices.filter.countCount': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
		/** Filters invoices from the provided invoice date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_date_from?: string | null;
		/** Filters invoices until the provided invoice date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_date_to?: string | null;
		/** Filters invoices from the provided list of invoice types */
		invoice_type?: Array<
			| 'SALE_INVOICE'
			| 'PURCHASE_INVOICE'
			| 'CREDIT_INVOICE'
			| 'CONSOLIDATED_SALES_INVOICE'
			| 'CONSOLIDATED_PURCHASE_INVOICE'
		>;
		/** Filters invoices from the provided list of invoice statuses */
		invoice_status?: Array<
			| 'DRAFT'
			| 'APPROVED_NOT_SENT'
			| 'APPROVED'
			| 'APPROVED_AND_SENT'
			| 'CANCELLED'
		>;
		/** Filters invoices from the provided list of invoice payment statuses */
		payment_status?: Array<'PARTIALLY_PAID' | 'PAID_IN_FULL'>;
		/** Invoice string ID */
		invoice_id?: string | null;
		/** ID of position */
		job_id?: number | null;
		/** Job name */
		job_name?: string | null;
		/** Contact id */
		contact_id?: number | null;
		/** Contact name */
		contact_name?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** Candidate name */
		candidate_name?: string | null;
		/** Placement id */
		placement_id?: number | null;
		/** Filters invoices with the provided amount due */
		amount_due?: number | null;
		/** Filters invoices from the provided amount due */
		amount_due_from?: number | null;
		/** Filters invoices up to the provided amount due */
		amount_due_to?: number | null;
		/** Filters invoices from the provided due date, must be in format <code>yyyy-MM-dd'T'HH:mm:ss.SSS'Z'</code> */
		due_date_from?: string | null;
		/** Filters invoices until the provided due date, must be in format <code>yyyy-MM-dd'T'HH:mm:ss.SSS'Z'</code> */
		due_date_to?: string | null;
		/** Filters invoices with the provided number of days overdue */
		overdue_by?: number | null;
		/** Filters invoices from the provided number of days overdue */
		overdue_by_from?: number | null;
		/** Filters invoices up to the provided number of days overdue */
		overdue_by_to?: number | null;
		/** PO number */
		po_number?: string | null;
		/** Timesheet ID of invoices */
		timesheet_id?: string | null;
		/** Filters invoices with the provided text (case-insensitive) that is included in invoice number or job name or candidate name or PO number or timesheet ID of invoice */
		text?: string | null;
		/** Filters out child invoices that have been consolidated */
		exclude_consolidated_child_invoices?: boolean | null;
	};
	'invoices.filter.search': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
		/** Limit on the number of records to return. Default to 25, max limit is 100. */
		limit?: number;
		/** Filters invoices from the provided invoice date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_date_from?: string | null;
		/** Filters invoices until the provided invoice date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_date_to?: string | null;
		/** Filters invoices from the provided update date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		updated_date_from?: string | null;
		/** Filters invoices until the provided update date, must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		updated_date_to?: string | null;
		/** Filters invoices from the provided list of invoice types */
		invoice_type?: Array<
			| 'SALE_INVOICE'
			| 'PURCHASE_INVOICE'
			| 'CREDIT_INVOICE'
			| 'CONSOLIDATED_SALES_INVOICE'
			| 'CONSOLIDATED_PURCHASE_INVOICE'
		>;
		/** Filters invoices from the provided list of invoice statuses */
		invoice_status?: Array<
			| 'DRAFT'
			| 'APPROVED_NOT_SENT'
			| 'APPROVED'
			| 'APPROVED_AND_SENT'
			| 'CANCELLED'
		>;
		/** Filters invoices from the provided list of invoice payment statuses */
		payment_status?: Array<'PARTIALLY_PAID' | 'PAID_IN_FULL'>;
		/** Invoice string ID */
		invoice_id?: string | null;
		/** ID of position */
		job_id?: number | null;
		/** Job name */
		job_name?: string | null;
		/** Contact id */
		contact_id?: number | null;
		/** Contact name */
		contact_name?: string | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** Candidate name */
		candidate_name?: string | null;
		/** Placement id */
		placement_id?: number | null;
		/** Filters invoices with the provided amount due */
		amount_due?: number | null;
		/** Filters invoices from the provided amount due */
		amount_due_from?: number | null;
		/** Filters invoices up to the provided amount due */
		amount_due_to?: number | null;
		/** Filters invoices from the provided due date, must be in format <code>yyyy-MM-dd'T'HH:mm:ss.SSS'Z'</code> */
		due_date_from?: string | null;
		/** Filters invoices until the provided due date, must be in format <code>yyyy-MM-dd'T'HH:mm:ss.SSS'Z'</code> */
		due_date_to?: string | null;
		/** Filters invoices with the provided number of days overdue */
		overdue_by?: number | null;
		/** Filters invoices from the provided number of days overdue */
		overdue_by_from?: number | null;
		/** Filters invoices up to the provided number of days overdue */
		overdue_by_to?: number | null;
		/** PO number */
		po_number?: string | null;
		/** Timesheet ID of invoices */
		timesheet_id?: string | null;
		/** Filters invoices with the provided text (case-insensitive) that is included in invoice number or job name or candidate name or PO number or timesheet ID of invoice */
		text?: string | null;
		/** Index of the slice to get, start at 0 and increase by 1. */
		index?: number | null;
		/** Filters out child invoices that have been consolidated */
		exclude_consolidated_child_invoices?: boolean | null;
	};
	'invoices.get': {
		/** Invoice ID */
		id: number;
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'invoices.info.list': {
		/** Invoice ID */
		id: number;
	};
	'invoices.items.list': {
		/** Invoice ID */
		id: number;
	};
	'jobs.activities.create': {
		/** ID of position */
		job_id: number | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** The text that is contained (case-insensitive) in the field content or subject of the activity */
		text?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** True or false */
		include_comment?: boolean | null;
		/** True or false */
		include_meeting?: boolean | null;
		/** True or false */
		include_task?: boolean | null;
		/** Index of the slice, start at 0 and increase by 1 */
		index?: number | null;
	};
	'jobs.application.countStageCount': {
		/** Job ID */
		id: number;
		body: VincerePositionIdApplicationStageCountPostReqInput;
	};
	'jobs.application.createStageList': {
		/** Job ID */
		id: number;
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
		body: VincerePositionIdApplicationStageListPostReqInput;
	};
	'jobs.applications.list': {
		/** Job ID */
		id: number;
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'jobs.branches.list': {
		/** Job ID */
		id: number;
	};
	'jobs.branches.update': {
		/** Job ID */
		id: number;
		body: VincerePositionIdBranchesPutReqInput;
	};
	'jobs.brands.list': {
		/** Job ID */
		id: number;
	};
	'jobs.brands.update': {
		/** Job ID */
		id: number;
		body: VincerePositionIdBrandsPutReqInput;
	};
	'jobs.compensation.list': {
		/** Job ID */
		id: number;
	};
	'jobs.compensation.update': {
		/** Job ID */
		id: number;
		/** Salary type */
		salary_type?:
			| 'ANNUAL'
			| 'HOURLY'
			| 'DAILY'
			| 'WEEKLY'
			| 'MONTHLY'
			| 'QUATERLY'
			| 'YEARLY'
			| null;
		/** The length of contract */
		mths_year?: number | null;
		/** Salary per month */
		salary_rate_per_month?: number | null;
		/** Total salary per year */
		annual_salary?: number | null;
		/** This is check use quick fee forecast */
		use_quick_fee_forecast?: boolean | null;
		/** Total percentage fee */
		quick_fee?: number | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
		currency?: string | null;
		/** This is pay interval, HOURLY, WEEEKLY, MONTHY,...[Please reference the list of contract pay intervals](#operation/getPayintervals) */
		pay_interval?: 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY' | null;
		/** Contract Length */
		contract_length?: number | null;
		/** This is the unit type for the contract length. [Please reference the list of contract length types](#operation/getContractlengthtypes) */
		contract_length_type?: 'HOUR' | 'DAY' | 'WEEK' | 'MONTH' | 'YEAR' | null;
		/** Salary Range From */
		salary_from?: number | null;
		/** Salary Range To */
		salary_to?: number | null;
		/** Pay rate */
		pay_rate?: number | null;
		/** Select charge type. [Please refer to reference section for charge types](#operation/getCalculatecharges). */
		calculate_charge_using?:
			| 'PROFIT'
			| 'MARGIN'
			| 'MARKUP'
			| 'CHARGE_RATE'
			| null;
		/** Pay rate with include tax and allowances */
		charge_rate?: number | null;
		/** Profit and margin percentage */
		margin_percentage_in_decimal?: number | null;
		/** Profit and margin percentage */
		markup_percentage_in_decimal?: number | null;
		/** Profit and margin percentage */
		profit_margin?: number | null;
		/** This is set forecast_annual_fee set for position. */
		forecast_annual_fee?: number | null;
	};
	'jobs.create': {
		auto_submit_candidate?: boolean | null;
		/** The category of job. */
		category?: 'JOB' | 'JOB_LEAD';
		/** Close Date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		close_date?: string | null;
		/** Company location id. */
		company_location_id?: number | null;
		compensation?: {
			/** Contract Length */
			contract_length?: number | null;
			/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
			currency?: string | null;
			/** Pay rate */
			pay_rate?: number | null;
		};
		/** Contact id */
		contact_id?: number | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		difficulty_level?: number | null;
		/** Employment Type. Please refer to reference section of employment type for possible values. */
		employment_type?: string | null;
		/** External Reference id */
		external_id?: string | null;
		/** This is set forecast_annual_fee set for position. */
		forecast_annual_fee?: number | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies) Note: Forecast fee currency is not available for Perm job, sub type = Retained. This should be same as currency of compensation. */
		forecast_annual_fee_currency?: string | null;
		/** Head count */
		head_count?: number | null;
		hiring_line_manager?: string | null;
		/** Hot End Date Time for the job. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		hot_end_date?: string | null;
		/** Industry id. Please refer to reference section of industry. */
		industry_id?: number | null;
		/** Internal Description */
		internal_description?: string | null;
		/** Contact id */
		internal_recruiter_contact_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		job_type?: VincereCandidateDesiredjobtypesRequestInput;
		/** Job Subtype. Default is CONTINGENT. [Please refer to reference section of job subtypes for possible values](#operation/getJobSubtypes). */
		job_sub_type?: 'CONTINGENT' | 'RETAINED' | 'EXCLUSIVE' | null;
		/** Note */
		note?: string | null;
		/** Open Date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		open_date?: string | null;
		percentage_placement?: number | null;
		private_job?: boolean | null;
		/** Projected placement date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		projected_placement_date?: string | null;
		/** Public Description */
		public_description?: string | null;
		reason_for_difficulty?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** Contact id */
		site_manager_contact_id?: number | null;
		/** Skill Summary, skills are deliminated by comma, i.e. "," */
		skill_keywords?: string | null;
		/** From 1 to 10. */
		sourcing_difficulty?: number | null;
		/** Summary */
		summary?: string | null;
		visible_to_all?: boolean | null;
		/** ID of an user in Vincere. That is required when approval is mandatory in [Setting](#operation/settingOfferapproval). [Please refer to the section for approvers list](#operation/getAllApprovers). */
		approver_id?: number | null;
		/** List of users who will receive notifications for new jobs */
		notify_user_ids?: Array<number | null>;
		/** This allows the system to use the first approver in the list of job approvers if approver_id is null. This is only used when approval is mandatory in [Setting](#operation/settingOfferapproval). */
		use_first_approver?: boolean | null;
		job_teams?: Array<number | null>;
	};
	'jobs.customfields.list': {
		/** Job ID */
		id: number;
	};
	'jobs.customfields.update': {
		/** Job ID */
		id: number;
		data?: Array<{
			/** The unique key to identify the custom field in Vincere */
			field_key?: string | null;
			/** Please use field_values instead. */
			field_value_ids?: Array<number | null>;
			/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
			field_values?: Array<number | null>;
			/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
			field_value?: string | null;
			/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
			date_value?: string | null;
		}>;
	};
	'jobs.file.create': {
		/** Job ID */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** Document type ID. */
		document_type_id: number | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
	};
	'jobs.file.delete': {
		/** Job ID */
		id: number;
		/** description */
		doc_id: number;
	};
	'jobs.file.get': {
		/** Job ID */
		id: number;
		/** description */
		doc_id: number;
	};
	'jobs.files.list': {
		/** Job ID */
		id: number;
	};
	'jobs.functionalexpertise.listSubfunctionalexpertises': {
		/** Job ID */
		id: number;
		/** Functional expertise id. */
		func_id: number;
	};
	'jobs.functionalexpertise.updateSubfunctionalexpertises': {
		/** Job ID */
		id: number;
		/** Functional expertise id. */
		func_id: number;
		ids: number[];
	};
	'jobs.functionalexpertises.list': {
		/** Job ID */
		id: number;
	};
	'jobs.functionalexpertises.update': {
		/** Job ID */
		id: number;
		ids: number[];
	};
	'jobs.functionalexpertises.updateSubfunctionalexpertises': {
		/** Job ID */
		id: number;
		body: VincerePositionIdFunctionalexpertisesSubfunctionalexpertisesPutReqInput;
	};
	'jobs.get': {
		/** Job ID */
		id: number;
	};
	'jobs.logo.list': {
		/** Job ID */
		id: number;
	};
	'jobs.onboarding.listRequireddocuments': {
		/** Job ID */
		id: number;
	};
	'jobs.owners.list': {
		/** Job ID */
		id: number;
	};
	'jobs.owners.update': {
		/** Job ID */
		id: number;
		body: VincerePositionIdOwnersPutReqInput;
	};
	'jobs.placements.list': {
		/** Job ID */
		id: number;
	};
	'jobs.positionstatus.list': {
		/** Job ID */
		id: number;
	};
	'jobs.positionstatus.update': {
		/** Job ID */
		id: number;
		/** Status id */
		status_id?: number | null;
	};
	'jobs.ratingskill.update': {
		/** Job ID */
		id: number;
		/** Rating skill id */
		r_id: number;
		/** A skill for job */
		skill?: string | null;
	};
	'jobs.ratingskills.list': {
		/** Job ID */
		id: number;
	};
	'jobs.ratingskills.update': {
		/** Job ID */
		id: number;
		body: VincerePositionIdRatingskillsPutReqInput;
	};
	'jobs.screeningquestion.update': {
		/** Job ID */
		id: number;
		/** Screening question id */
		q_id: number;
		/** Question text */
		question?: string | null;
		/** Yes or no */
		success_answer?: 'yes' | 'no' | null;
		/** Yes or no */
		fail_answer?: 'yes' | 'no' | null;
	};
	'jobs.screeningquestions.list': {
		/** Job ID */
		id: number;
	};
	'jobs.screeningquestions.update': {
		/** Job ID */
		id: number;
		body: VincerePositionIdScreeningquestionsPutReqInput;
	};
	'jobs.search.search': {
		/** Matrix variables:<br> Example: <code>fl=id,job_title,keywords;mlt.fl=keywords,job_title;sort=id desc,created_date asc</code><br> * <code>fl</code>: Returned fields. Example: <code>fl=id,job_title,keywords</code> * <code>mlt.fl</code>: More-Like-This search fields. Example:… */
		matrix_vars: string;
		/** Search query.<br> * Single search term: <code>q={search field}:{search value}#</code><br> * Multiple search terms: <code>q={search field 1}:{search value 1}# AND ({search field 2}:{search value 2}# OR {...}:{...}#)</code><br> Example: <br> * RAW: <code>q=job_title:developer# AND (currency:singd#… */
		q?: string;
		/** Filter query.<br> Example: <br> * RAW: <code>q=job_title:developer# AND (currency:singd# OR last_update:[2023-01-01T00:00:00.000Z TO NOW]#)</code> * ENCODED:… */
		fq?: string;
		/** From the set of matched results, return record numbers start from. Default to 0 */
		start?: number;
		/** Limit on the number of records to return. Default to 25, max limit is 100. */
		limit?: number;
		/** Supported languages in system. */
		language?: string;
	};
	'jobs.subindustries.list': {
		/** Job ID */
		id: number;
	};
	'jobs.subindustries.update': {
		/** Job ID */
		id: number;
		body: VincerePositionIdSubindustriesPutReqInput;
	};
	'jobs.unlinkDeal.update': {
		/** Job ID */
		id: number;
	};
	'jobs.update': {
		/** Job ID */
		id: number;
		auto_submit_candidate?: boolean | null;
		/** Close Date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		close_date?: string | null;
		/** Company location id. */
		company_location_id?: number | null;
		compensation?: {
			/** Contract Length */
			contract_length?: number | null;
			/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies). */
			currency?: string | null;
			/** Pay rate */
			pay_rate?: number | null;
		};
		/** Contact id */
		contact_id?: number | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		difficulty_level?: number | null;
		/** Employment Type. Please refer to reference section of employment type for possible values. */
		employment_type?: string | null;
		/** External Reference id */
		external_id?: string | null;
		/** This is set forecast_annual_fee set for position. */
		forecast_annual_fee?: number | null;
		/** Currency. [Please refer to reference list for the currency values.](#operation/getCurrencies) Note: Forecast fee currency is not available for Perm job, sub type = Retained. This should be same as currency of compensation. */
		forecast_annual_fee_currency?: string | null;
		/** Head count */
		head_count?: number | null;
		hiring_line_manager?: string | null;
		/** Hot End Date Time for the job. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		hot_end_date?: string | null;
		/** Industry id. Please refer to reference section of industry. */
		industry_id?: number | null;
		/** Internal Description */
		internal_description?: string | null;
		/** Contact id */
		internal_recruiter_contact_id?: number | null;
		/** Job Title */
		job_title?: string | null;
		job_type?: VincereCandidateDesiredjobtypesRequestInput;
		/** Job Subtype. Default is CONTINGENT. [Please refer to reference section of job subtypes for possible values](#operation/getJobSubtypes). */
		job_sub_type?: 'CONTINGENT' | 'RETAINED' | 'EXCLUSIVE' | null;
		/** Note */
		note?: string | null;
		/** Open Date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		open_date?: string | null;
		percentage_placement?: number | null;
		private_job?: boolean | null;
		/** Projected placement date for the job. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		projected_placement_date?: string | null;
		/** Public Description */
		public_description?: string | null;
		reason_for_difficulty?: string | null;
		/** Registration Date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'. */
		registration_date?: string | null;
		/** Contact id */
		site_manager_contact_id?: number | null;
		/** Skill Summary, skills are deliminated by comma, i.e. "," */
		skill_keywords?: string | null;
		/** From 1 to 10. */
		sourcing_difficulty?: number | null;
		/** Summary */
		summary?: string | null;
		visible_to_all?: boolean | null;
		job_teams?: Array<number | null>;
	};
	'placements.acceptoffer.create': {
		/** Application id */
		application_id?: number | null;
		/** Offer ID */
		offer_id?: number | null;
	};
	'placements.branches.list': {
		/** Placement ID */
		id: number;
	};
	'placements.branches.update': {
		/** Placement ID */
		id: number;
		body: VincerePlacementIdBranchesPutReqInput;
	};
	'placements.candidatedetail.list': {
		/** Placement ID */
		id: number;
	};
	'placements.candidatedetail.update': {
		/** Placement ID */
		id: number;
		/** This is title must be one of enum */
		title?: 'Mr.' | 'Mrs.' | 'Ms.' | 'Miss.' | 'Dr.' | null;
		/** First Name */
		first_name: string | null;
		/** Last Name */
		last_name: string | null;
		/** Middle Name */
		middle_name?: string | null;
		/** This is name of preferred */
		preferred_name?: string | null;
		/** Gender */
		gender?: 'MALE' | 'FEMALE' | 'OTHER';
		/** This is timezone name */
		time_zone?: string | null;
		/** Home phone */
		home_phone?: string | null;
		/** Primary Phone */
		primary_phone?: string | null;
		/** Date of Birth. Must be in format \yyyy-MM-dd'T'HH:mm:ss.SSS'Z'\ */
		date_of_birth?: string | null;
		/** Email */
		candidate_email: string | null;
		/** Candidate payslip email. It's unique. */
		payslip_email: string | null;
		notice_period?: number | null;
		current_address?: {
			/** Location name */
			location_name?: string | null;
			/** Address of the location */
			address?: string | null;
			/** Address line 1 of the location */
			address_line1?: string | null;
			/** Address line 2 of the location */
			address_line2?: string | null;
			district_suburb?: string | null;
			town_city?: string | null;
			/** postal code */
			zip_postal_code?: string | null;
			/** Ex USA, Please refer to country reference section */
			country?: string | null;
			state?: string | null;
			/** The nearest train station */
			nearest_train_stn?: string | null;
			/** Location type */
			type?:
				| 'WORKPLACE'
				| 'MAILING_ADDRESS'
				| 'BILLING_ADDRESS'
				| 'CURRENT_ADDRESS'
				| 'PERSONAL_ADDRESS'
				| 'HEADQUARTER'
				| null;
			/** A list of the enum values separated by comma. */
			types?: string | null;
			phone_number?: string | null;
			/** Note */
			note?: string | null;
		};
	};
	'placements.companydetail.list': {
		/** Placement ID */
		id: number;
	};
	'placements.companydetail.update': {
		/** Placement ID */
		id: number;
		/** Company id */
		company_id?: number | null;
		/** Company Name */
		company_name?: string | null;
		/** Trading name */
		trading_name?: string | null;
		company_number?: string | null;
		/** Business number */
		business_number?: string | null;
		/** Contact id */
		contact_name_billing_id: number | null;
		contact_name_billing?: string | null;
		department?: string | null;
		/** Email */
		contact_email_billing?: string | null;
		/** Phone number */
		contact_phone_billing?: string | null;
		cost_center?: string | null;
		general_po_number?: string | null;
		/** A text. */
		purchase_order_number?: string | null;
		tax_exempt?: true | false | null;
		address?: {
			/** ID of location in Vincere */
			id?: number | null;
			/** Location name */
			location_name?: string | null;
			/** Address of the location */
			address?: string | null;
			/** Address line 1 of the location */
			address_line1?: string | null;
			/** Address line 2 of the location */
			address_line2?: string | null;
			district_suburb?: string | null;
			town_city?: string | null;
			/** postal code */
			zip_postal_code?: string | null;
			/** Ex USA, Please refer to country reference section */
			country?: string | null;
			state?: string | null;
			/** The nearest train station */
			nearest_train_stn?: string | null;
			/** Location type */
			type?:
				| 'WORKPLACE'
				| 'MAILING_ADDRESS'
				| 'BILLING_ADDRESS'
				| 'CURRENT_ADDRESS'
				| 'PERSONAL_ADDRESS'
				| 'HEADQUARTER'
				| null;
			/** A list of the enum values separated by comma. */
			types?: string | null;
			phone_number?: string | null;
			/** Note */
			note?: string | null;
		};
	};
	'placements.costofsales.list': {
		/** Placement ID */
		id: number;
	};
	'placements.costofsales.update': {
		/** Placement ID */
		id: number;
		body: VincerePlacementIdCostofsalesPutReqInput;
	};
	'placements.customfields.list': {
		/** Placement ID */
		id: number;
	};
	'placements.customfields.update': {
		/** Placement ID */
		id: number;
		data?: Array<{
			/** The unique key to identify the custom field in Vincere */
			field_key?: string | null;
			/** Please use field_values instead. */
			field_value_ids?: Array<number | null>;
			/** This property is set if the custom field is of type CHECK_BOX, SELECT_BOX, RADIO, MULTIPLE_SELECTION */
			field_values?: Array<number | null>;
			/** This property is set if the custom field is of type TEXT_BOX or TEXT_AREA */
			field_value?: string | null;
			/** This property is set if the custom field is of type DATE_PICKER. Value is in the format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
			date_value?: string | null;
		}>;
	};
	'placements.get': {
		/** Placement ID */
		id: number;
	};
	'placements.invoices.list': {
		/** Placement ID */
		id: number;
		/** Index of the slice to get, start at 0 and increase by 1. */
		index: number;
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
		/** Limit on the number of records to return. Default to 25, max limit is 100. */
		limit?: number;
	};
	'placements.jobsite.list': {
		/** Placement ID */
		id: number;
	};
	'placements.myob.list': {
		/** Placement ID */
		id: number;
	};
	'placements.myob.update': {
		/** Placement ID */
		id: number;
		/** filed_name_1 is name of custom field and value is value on myob */
		filed_name_1?: number | null;
		/** filed_name_2 is name of custom field and value is value on myob */
		filed_name_2?: number | null;
	};
	'placements.otherinvoiceitems.list': {
		/** Placement ID */
		id: number;
	};
	'placements.otherinvoiceitems.update': {
		/** Placement ID */
		id: number;
		body: VincerePlacementIdOtherinvoiceitemsPutReqInput;
	};
	'placements.placementinvoicedetail.list': {
		/** Placement ID */
		id: number;
	};
	'placements.placementinvoicedetail.update': {
		/** Placement ID */
		id: number;
		/** This is Export data to accounting system must tobe one in enums */
		accounting_system: 'VINCERE_INVOICE' | 'XERO' | 'ASTUTE' | 'OTHER' | null;
		/** Payment method must to be one in enums */
		pay_method?:
			| 'BANK_TRANSFER'
			| 'CHEQUE'
			| 'CREDIT_CARD'
			| 'GIRO_ACH'
			| 'OTHER'
			| null;
		/** Consolidation code. */
		consolidation_method?: string | null;
		/** Consolidation code. */
		consolidation_code?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		offer_date: string | null;
		/** This is date working Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		placement_date: string | null;
		/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date: string | null;
		/** Placement end date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		end_date?: string | null;
		/** An integer. */
		terms_days?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		invoice_due_date?: string | null;
		/** An double. */
		net_total?: number | null;
		/** True or false */
		use_profit_for_net_total?: boolean | null;
		/** An double. */
		other_invoice_items_total?: number | null;
		/** An double. */
		invoice_total?: number | null;
		/** Invoice no. */
		invoice_no?: string | null;
		/** Invoice code */
		invoice_name?: string | null;
		/** Invoice code */
		invoice_code?: string | null;
		/** An double. */
		sale_tax_gst_vat?: number | null;
		/** Note */
		internal_note?: string | null;
		/** Note */
		invoice_description?: string | null;
	};
	'placements.profitsplits.list': {
		/** Placement ID */
		id: number;
	};
	'placements.profitsplits.update': {
		/** Placement ID */
		id: number;
		body: VincerePlacementIdProfitsplitsPutReqInput;
	};
	'placements.rejectoffer.create': {
		/** Application id */
		application_id?: number | null;
		/** Offer ID */
		offer_id?: number | null;
	};
	'placements.renewaldate.update': {
		/** Placement ID */
		id: number;
		/** Placement start date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		start_date?: string | null;
		/** Placement end date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		end_date?: string | null;
		/** Placement effective date. Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		effective_date?: string | null;
		/** Amendment reason id. [Please refer to the list for the reason values.](#operation/getAmendmentReasons) */
		amendment_reason_id?: number | null;
	};
	'placements.timesheet.list': {
		/** Placement ID */
		id: number;
	};
	'placements.yourcompanydetail.list': {
		/** Placement ID */
		id: number;
	};
	'placements.yourcompanydetail.update': {
		/** Placement ID */
		id: number;
		bill_through_entity?: string | null;
		pay_through_entity?: string | null;
		/** Branch name */
		branch?: string | null;
		division_branch?: string | null;
		/** Billing group name */
		billing_group_name?: string | null;
		/** ID */
		offer_letter_signatory_id: number | null;
	};
	'reference.list': Record<string, never>;
	'reference.listActivityCategories': Record<string, never>;
	'reference.listActivityKpis': {
		/** Main entity type. Please refer to reference list of KPI action's main entity type. */
		main_entity_type: string;
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listActivityMeetingRemindertimetypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listActivityNames': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listActivityTaskRemindertimetypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listAmendmentReason': Record<string, never>;
	'reference.listAstutepayperiods': Record<string, never>;
	'reference.listAstuterates': Record<string, never>;
	'reference.listAstuterules': Record<string, never>;
	'reference.listBranches': Record<string, never>;
	'reference.listBrands': Record<string, never>;
	'reference.listCalculatecharges': Record<string, never>;
	'reference.listCandidateDocumenttypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listCandidatefield': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'reference.listCompanyfield': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'reference.listCompanystages': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listComplianceConditions': Record<string, never>;
	'reference.listComplianceStatuses': Record<string, never>;
	'reference.listConsentToKeep': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listContactfield': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'reference.listContactstages': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listContractlengthtypes': Record<string, never>;
	'reference.listCountries': Record<string, never>;
	'reference.listCurrencies': Record<string, never>;
	'reference.listCustomStatusJob': Record<string, never>;
	'reference.listDealAutoUpdateStatusTypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listDealForecastFeeTypes': Record<string, never>;
	'reference.listDealStatuses': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listDealfield': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'reference.listDivisions': Record<string, never>;
	'reference.listEducationlevels': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listEmploymenttypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listExpires': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listExplicitConsent': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listFeemodeltypes': Record<string, never>;
	'reference.listGenders': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listGetContactsources': Record<string, never>;
	'reference.listGetFunctionalexpertises': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listGetIndustries': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listGetSubfunctionalexpertises': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listGetSubindustries': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listInvoicePaymentstatuses': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listInvoiceStatuses': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listInvoiceTypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listJobstatus': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listJobsubtypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listJobtypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listKpiMainentitytypes': Record<string, never>;
	'reference.listLanguagelevels': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listLanguages': Record<string, never>;
	'reference.listLocations': Record<string, never>;
	'reference.listMaritalstatuses': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listMeetingstatuses': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listNationalities': Record<string, never>;
	'reference.listObtainedThrough': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listPaycalculations': Record<string, never>;
	'reference.listPayintervals': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listPaymethods': Record<string, never>;
	'reference.listPersonInformedHowToExerciseTheirRights': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listPlacementfield': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'reference.listPositionfield': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'reference.listProfitSplitModes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listRelocations': Record<string, never>;
	'reference.listRequestThrough': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listRightToRepresent': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listSalarytypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listStages': Record<string, never>;
	'reference.listStatusCandidate': Record<string, never>;
	'reference.listStatusCompany': Record<string, never>;
	'reference.listStatusContact': Record<string, never>;
	'reference.listSubfunctionalexpertises': {
		/** Functional expertise ID */
		id: number;
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listSubindustries': {
		/** Industry ID */
		id: number;
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reference.listTeams': Record<string, never>;
	'reference.listTimetypes': Record<string, never>;
	'reference.listUserDocumenttypes': {
		/** Supported languages in system. */
		language?: 'en' | 'de' | 'nl' | 'ja' | 'zh_CN' | 'es';
	};
	'reports.statistics.list': {
		/** ID of user in Vincere. */
		consultant_id: number;
		/** Period of statistics. */
		period: 'CURRENT_MONTH' | 'LAST_MONTH';
	};
	'reports.statistics.listFilters': Record<string, never>;
	'settings.offerapproval.list': Record<string, never>;
	'talentPools.candidate.getUser': {
		/** Candidate ID */
		candidate_id: number;
		/** User ID */
		user_id: number;
	};
	'talentPools.candidate.updateUser': {
		/** Candidate ID */
		candidate_id: number;
		/** User ID */
		user_id: number;
		body: VincereTalentpoolsCandidateCandidateIdUserUserIdPutReqInput;
	};
	'talentPools.getCandidates.create': {
		/** Talent pool ID */
		id: number;
		returnField?: {
			/** List of fields to be returned in the response. */
			fieldList?: Array<VincereJsonValue>;
		};
		/** The page number, start at 0. Optional, default is 0. */
		page?: number;
		/** The number of records per page. Optional, default is 25. */
		pageSize?: number;
		/** The type of response to be returned in the response. VALUE - return the value of the field, KEY_VALUE - return the key and value of the field Optional, default is KEY_VALUE. */
		responseType?: 'VALUE' | 'KEY_VALUE';
		/** If true, the total number of records will be returned in the response. Optional, default is false. */
		totalRequired?: true | false;
	};
	'talentPools.user.get': {
		/** User ID */
		user_id: number;
		/** Example: <code>updated_date_from</code>=2018-04-05T00:00:00.000Z<br> The date that the talent pools have last_updated_date after or equal to. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
		updated_date_from?: string | null;
		/** Example: <code>updated_date_to</code>=2019-04-05T00:00:00.000Z<br> The date that the talent pools have last_updated_date before or equal to. Must be in this format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'". */
		updated_date_to?: string | null;
	};
	'talentPools.user.listCandidates': {
		/** Talent pool ID */
		id: number;
		/** User ID */
		user_id: number;
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'timesheets.filter.search': {
		/** Index of the slice to get, start at 0 and increase by 1. Default to 0. */
		index?: number;
		/** Number of records to return per slice. Default to 25. */
		size?: number;
		/** Filters timesheets by the provided timesheet id */
		timesheet_id?: number | null;
		/** Candidate id */
		candidate_id?: number | null;
		/** Job id */
		position_id?: number | null;
		/** Application id */
		application_id?: number | null;
		/** Offer ID */
		offer_id?: number | null;
		/** Filters timesheets whose start date is on or after the provided date, must be in format <code>yyyy-MM-dd'T'HH:mm:ss.SSS'Z'</code> */
		timesheet_start_date_from?: string | null;
		/** Filters timesheets whose start date is on or before the provided date, must be in format <code>yyyy-MM-dd'T'HH:mm:ss.SSS'Z'</code> */
		timesheet_start_date_to?: string | null;
		/** Filters timesheets by the provided status value. 1 = UNSUBMITTED, 2 = SUBMITTED, 3 = APPROVED, 4 = REJECTED, 5 = UNAPPROVED. */
		timesheet_status?: number | null;
	};
	'umbrellaCompanies.get': {
		/** Umbrella company ID. */
		id: number;
	};
	'umbrellaCompanies.umbrellacompanies.list': {
		/** Index of the slice to get, start at 0 and increase by 1 and index must be less than 400. */
		index: number;
	};
	'users.activities.create': {
		/** ID of an user in Vincere */
		assignee_id: number | null;
		/** If the value is true, the task or meeting must be completed. If the value is false, the task or meeting must not be completed yet */
		completed?: boolean | null;
		/** The text that is contained (case-insensitive) in the field content or subject of the activity */
		text?: string | null;
		/** ID of an user in Vincere */
		creator_id?: number | null;
		/** True or false */
		include_meeting?: boolean | null;
		/** True or false */
		include_task?: boolean | null;
		/** Index of the slice, start at 0 and increase by 1 */
		index?: number | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_from?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		due_date_to?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		from_date?: string | null;
		/** Must be in format "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'" */
		to_date?: string | null;
	};
	'users.approvers.list': Record<string, never>;
	'users.exists.list': {
		/** Email of user */
		email: string;
	};
	'users.list': {
		/** Email of user */
		email: string;
	};
	'users.me.list': Record<string, never>;
	'users.photo.create': {
		/** description */
		id: number;
		/** Name of the document. */
		file_name: string | null;
		/** URL where the document is stored. THE FILE CONTENT MUST BE LESS THAN 10MB. */
		url?: string | null;
		/** Content of the document encoded with base64 encoding */
		base_64_content?: string | null;
	};
	'users.search.search': {
		/** Matrix variables:<br> Example: <code>fl=id,job_title,full_name;mlt.fl=full_name,job_title;sort=id desc,created_date asc</code><br> * <code>fl</code>: Returned fields. Example: <code>fl=id,job_title,full_name</code> * <code>mlt.fl</code>: More-Like-This search fields. Example:… */
		matrix_vars: string;
		/** Search query.<br> * Single search term: <code>q={search field}:{search value}#</code><br> * Multiple search terms: <code>q={search field 1}:{search value 1}# AND ({search field 2}:{search value 2}# OR {...}:{...}#)</code><br> Example: <br> * RAW: <code>q=job_title:developer# AND (email:singd# OR… */
		q?: string;
		/** Filter query.<br> Example: <br> * RAW: <code>q=job_title:developer# AND (email:singd# OR last_update:[2023-01-01T00:00:00.000Z TO NOW]#)</code> * ENCODED: <code>q=job_title%3Adeveloper%23%20AND%20(email%3Asingd%23%20OR%20last_update%3A%5B2023-01-01T00%3A00%3A00.000Z%20TO%20NOW%5D%23)</code><br>… */
		fq?: string;
		/** From the set of matched results, return record numbers start from. Default to 0 */
		start?: number;
		/** Limit on the number of records to return. Default to 25, max limit is 100. */
		limit?: number;
		/** Supported languages in system. */
		language?: string;
	};
	'users.summaries.list': {
		/** User name */
		search_name: string;
	};
	'users.summaries.listActive': Record<string, never>;
	'users.summaries.listAdministrator': Record<string, never>;
	'users.summaries.listAll': Record<string, never>;
	'visaSettings.filter.list': {
		/** Search text matched against the visa restriction template name. Omit or leave blank to return all templates. */
		q?: string;
		/** The page number, starts at 1 */
		page?: number;
		/** The number of templates per page */
		page_size?: number;
		/** Comma separated ordered list of `field:direction` pairs applied server side. Supported fields are `name` and `code`; supported directions are `asc` and `desc`. */
		sort?: string;
		/** When true the response includes the `total` count of matching templates. Omitted by default to avoid the extra count query. */
		total?: boolean;
	};
	'webhooks.consumeFailedDeliveries': {
		/** Webhook ID */
		id: string;
		/** Maximum of number messages (greater than 1 and less than 500) */
		limit?: number;
	};
	'webhooks.create': {
		/** Entity type that supported by Vincere webhook. */
		webhook_url?: string;
		events?: Array<{
			/** Entity type that supported by Vincere webhook. */
			entity_type?:
				| 'CANDIDATE'
				| 'COMPANY'
				| 'CONTACT'
				| 'PLACEMENT'
				| 'JOB'
				| 'APPLICATION';
			action_types?: Array<
				| 'CREATE'
				| 'UPDATE'
				| 'ADD_TALENT_POOLS'
				| 'REMOVE_TALENT_POOLS'
				| 'SUBSCRIBE_EMAIL'
				| 'UNSUBSCRIBE_EMAIL'
				| 'GDPR_UPDATE'
				| 'CREATE'
				| 'UPDATE'
				| 'CREATE'
				| 'UPDATE'
				| 'DELETE'
				| 'ADD_DISTRIBUTION_LIST'
				| 'REMOVE_DISTRIBUTION_LIST'
				| 'CREATE'
				| 'ASSIGN_TO_SHIFT'
				| 'APPLICATION'
				| 'SHORTLISTED'
				| 'SENT'
				| 'FIRST_INTERVIEW'
				| 'SECOND_INTERVIEW'
				| 'OFFERED'
				| 'PLACEMENT_PERMANENT'
				| 'PLACEMENT_CONTRACT'
				| 'PLACEMENT_TEMP'
				| 'REJECT_APPLICATION_CANDIDATE'
				| 'REJECT_SHORTLISTED_CANDIDATE'
				| 'REJECT_SENT_CANDIDATE'
				| 'REJECT_1ST_INTERVIEW_CANDIDATE'
				| 'REJECT_2ND_PLUS_INTERVIEW_CANDIDATE'
				| 'REJECT_OFFERED_CANDIDATE'
				| 'ROLLBACK_SHORTLISTED_CANDIDATE'
				| 'ROLLBACK_SENT_CANDIDATE'
				| 'ROLLBACK_1ST_INTERVIEW_CANDIDATE'
				| 'ROLLBACK_2ND_PLUS_INTERVIEW_CANDIDATE'
				| 'ROLLBACK_OFFERED_CANDIDATE'
			>;
		}>;
	};
	'webhooks.delete': {
		/** Webhook ID */
		id: string;
	};
	'webhooks.list': {
		/** Entity type. */
		entity_type?:
			| 'CANDIDATE'
			| 'COMPANY'
			| 'CONTACT'
			| 'PLACEMENT'
			| 'JOB'
			| 'APPLICATION'
			| 'JOB_LEAD';
		/** Action types that separated by comma. Example: <code>CREATE,UPDATE</code><br> Action types depend on the entity_type: Entity Type | Action Types --- | ----------- <code><nobr>CANDIDATE</nobr></code> | <code>CREATE</code> \| <code>UPDATE</code> \| <code>ARCHIVE</code> \| <code>DELETE</code> \|… */
		action_types?: string;
	};
	'webhooks.update': {
		/** Webhook ID */
		id: string;
		events?: Array<{
			/** Entity type that supported by Vincere webhook. */
			entity_type?:
				| 'CANDIDATE'
				| 'COMPANY'
				| 'CONTACT'
				| 'PLACEMENT'
				| 'JOB'
				| 'APPLICATION';
			action_types?: Array<
				| 'CREATE'
				| 'UPDATE'
				| 'ADD_TALENT_POOLS'
				| 'REMOVE_TALENT_POOLS'
				| 'SUBSCRIBE_EMAIL'
				| 'UNSUBSCRIBE_EMAIL'
				| 'GDPR_UPDATE'
				| 'CREATE'
				| 'UPDATE'
				| 'CREATE'
				| 'UPDATE'
				| 'DELETE'
				| 'ADD_DISTRIBUTION_LIST'
				| 'REMOVE_DISTRIBUTION_LIST'
				| 'CREATE'
				| 'ASSIGN_TO_SHIFT'
				| 'APPLICATION'
				| 'SHORTLISTED'
				| 'SENT'
				| 'FIRST_INTERVIEW'
				| 'SECOND_INTERVIEW'
				| 'OFFERED'
				| 'PLACEMENT_PERMANENT'
				| 'PLACEMENT_CONTRACT'
				| 'PLACEMENT_TEMP'
				| 'REJECT_APPLICATION_CANDIDATE'
				| 'REJECT_SHORTLISTED_CANDIDATE'
				| 'REJECT_SENT_CANDIDATE'
				| 'REJECT_1ST_INTERVIEW_CANDIDATE'
				| 'REJECT_2ND_PLUS_INTERVIEW_CANDIDATE'
				| 'REJECT_OFFERED_CANDIDATE'
				| 'ROLLBACK_SHORTLISTED_CANDIDATE'
				| 'ROLLBACK_SENT_CANDIDATE'
				| 'ROLLBACK_1ST_INTERVIEW_CANDIDATE'
				| 'ROLLBACK_2ND_PLUS_INTERVIEW_CANDIDATE'
				| 'ROLLBACK_OFFERED_CANDIDATE'
			>;
		}>;
	};
};

export type VincereOperationOutputs = {
	'activities.activities.create': VincereActivitiesPostRes;
	'activities.activities.createStatistics': VincereActivitiesStatisticsPostRes;
	'activities.activities.get': VincereActivitiesIdGetRes;
	'activities.comment.create': VincereActivityCommentPostRes;
	'activities.comment.createFiles': VincereActivityCommentIdFilesPostRes;
	'activities.comment.get': VincereActivityCommentIdGetRes;
	'activities.comment.listCandidates': VincereActivityCommentIdCandidatesGetRes;
	'activities.comment.listCategories': VincereActivityCommentIdCategoriesGetRes;
	'activities.comment.listCompanies': VincereActivityCommentIdCompaniesGetRes;
	'activities.comment.listContacts': VincereActivityCommentIdContactsGetRes;
	'activities.comment.listFiles': VincereActivityCommentIdFilesGetRes;
	'activities.comment.listNotifyees': VincereActivityCommentIdNotifyeesGetRes;
	'activities.comment.listPositions': VincereActivityCommentIdPositionsGetRes;
	'activities.comment.patch': {
		/** Vincere accepted the call; it answered with no body. */
		success: true;
	};
	'activities.meeting.create': VincereActivityMeetingPostRes;
	'activities.meeting.createFiles': VincereActivityMeetingIdFilesPostRes;
	'activities.meeting.delete': VincereActivityMeetingIdDeleteRes;
	'activities.meeting.get': VincereActivityMeetingIdGetRes;
	'activities.meeting.listAttendees': VincereActivityMeetingIdAttendeesGetRes;
	'activities.meeting.listCandidates': VincereActivityMeetingIdCandidatesGetRes;
	'activities.meeting.listCategories': VincereActivityMeetingIdCategoriesGetRes;
	'activities.meeting.listCompanies': VincereActivityMeetingIdCompaniesGetRes;
	'activities.meeting.listContacts': VincereActivityMeetingIdContactsGetRes;
	'activities.meeting.listFiles': VincereActivityMeetingIdFilesGetRes;
	'activities.meeting.listListRange': VincereActivityMeetingListRangeGetRes;
	'activities.meeting.listNotifyees': VincereActivityMeetingIdNotifyeesGetRes;
	'activities.meeting.listPositions': VincereActivityMeetingIdPositionsGetRes;
	'activities.meeting.update': VincereActivityMeetingIdPutRes;
	'activities.meeting.updateStatus': VincereActivityMeetingIdStatusPutRes;
	'activities.search.search': VincereActivitySearchPostRes;
	'activities.task.create': VincereActivityTaskPostRes;
	'activities.task.createFiles': VincereActivityTaskIdFilesPostRes;
	'activities.task.delete': VincereActivityTaskIdDeleteRes;
	'activities.task.get': VincereActivityTaskIdGetRes;
	'activities.task.listCandidates': VincereActivityTaskIdCandidatesGetRes;
	'activities.task.listCategories': VincereActivityTaskIdCategoriesGetRes;
	'activities.task.listCompanies': VincereActivityTaskIdCompaniesGetRes;
	'activities.task.listContacts': VincereActivityTaskIdContactsGetRes;
	'activities.task.listFiles': VincereActivityTaskIdFilesGetRes;
	'activities.task.listFollowers': VincereActivityTaskIdFollowersGetRes;
	'activities.task.listListRange': VincereActivityTaskListRangeGetRes;
	'activities.task.listNotifyees': VincereActivityTaskIdNotifyeesGetRes;
	'activities.task.listPositions': VincereActivityTaskIdPositionsGetRes;
	'activities.task.patch': {
		/** Vincere accepted the call; it answered with no body. */
		success: true;
	};
	'activities.task.update': VincereActivityTaskIdPutRes;
	'activities.task.updateStatus': VincereActivityTaskIdStatusPutRes;
	'applications.actions.create': VincereApplicationActionsPostRes;
	'applications.bulk.create': VincereApplicationBulkPostRes;
	'applications.create': VincereApplicationPostRes;
	'applications.delete': VincereApplicationIdDeleteRes;
	'applications.file.createOnboarding': VincereApplicationIdFileOnboardingPostRes;
	'applications.filter.countCount': VincereApplicationFilterCountPostRes;
	'applications.filter.search': VincereApplicationFilterPostRes;
	'applications.get': VincereApplicationIdGetRes;
	'applications.log.listList': VincereApplicationIdLogListGetRes;
	'applications.log.listListRange': VincereApplicationLogListRangeGetRes;
	'applications.rating.createSave': VincereApplicationIdRatingSavePostRes;
	'applications.rating.listList': VincereApplicationIdRatingListGetRes;
	'applications.rejectionReasons.list': VincereApplicationRejectionReasonsGetRes;
	'applications.renewals.list': VincereApplicationIdRenewalsGetRes;
	'applications.stage.createNextInterview': VincereApplicationIdStageNextInterviewPostRes;
	'applications.stage.createNextOffered': VincereApplicationIdStageNextOfferedPostRes;
	'applications.stage.createNextSent': VincereApplicationIdStageNextSentPostRes;
	'applications.stage.createNextShortlisted': VincereApplicationIdStageNextShortlistedPostRes;
	'applications.stage.createReject': VincereApplicationIdStageRejectPostRes;
	'applications.substatus.list': VincereApplicationSubstatusGetRes;
	'applications.substatus.update': VincereApplicationIdSubstatusPutRes;
	'candidates.activities.create': VincereCandidateActivitiesPostRes;
	'candidates.application.countStageCount': VincereCandidateIdApplicationStageCountPostRes;
	'candidates.application.createStageList': VincereCandidateIdApplicationStageListPostRes;
	'candidates.application.listActive': VincereCandidateListApplicationActiveResponse;
	'candidates.applications.list': VincereCandidateIdApplicationsGetRes;
	'candidates.applications.listStatus': VincereCandidateIdApplicationsStatusGetRes;
	'candidates.archive': VincereDeleteResponse;
	'candidates.branches.list': VincereCandidateBranchesResponse;
	'candidates.branches.update': VincereCandidateIdResponse;
	'candidates.brands.list': VincereCandidateBrandsResponse;
	'candidates.brands.update': VincereCandidateIdResponse;
	'candidates.candidatesourcecontact.list': VincereCandidateSourceContactResponse;
	'candidates.candidatesourcecontact.update': VincereCandidateIdResponse;
	'candidates.candidatestatus.list': VincereCandidateStatus;
	'candidates.candidatestatus.update': VincereCandidateIdResponse;
	'candidates.candidateworkingstate.list': VincereCandidateWorkingState;
	'candidates.candidateworkingstate.update': VincereCandidateIdResponse;
	'candidates.companylocation.list': VincereLocationResponse;
	'candidates.companylocation.update': VincereCandidateIdResponse;
	'candidates.compliance.list': VincereCandidateComplianceSettingResponse;
	'candidates.compliancedata.list': VincereCandidateComplianceSettingResponse;
	'candidates.corefields.list': VincereCandidateCoreFieldsResponse;
	'candidates.corefields.update': VincereCandidateIdResponse;
	'candidates.create': VincereCandidateIdResponse;
	'candidates.currentlocation.list': VincereLocationResponse;
	'candidates.currentlocation.update': VincereCandidateIdResponse;
	'candidates.customfields.list': VincereCandidateCustomFieldsResponse;
	'candidates.customfields.patch': VincereCandidateIdResponse;
	'candidates.customfields.update': VincereCandidateIdResponse;
	'candidates.desiredJobTypes.create': VincereCandidateIdResponse;
	'candidates.desiredJobTypes.list': VincereCandidateDesiredjobtypesArray;
	'candidates.desiredJobTypes.update': VincereCandidateIdResponse;
	'candidates.desiredfunctionalexpertises.list': VincereCandidateFunctionalexpertisesArray;
	'candidates.desiredfunctionalexpertises.update': VincereCandidateIdResponse;
	'candidates.desiredindustries.list': VincereCandidateDesiredindustriesArray;
	'candidates.desiredindustries.update': VincereCandidateIdResponse;
	'candidates.desiredsubindustries.update': VincereCandidateIdResponse;
	'candidates.document.searchFilter': VincereCandidateDocumentFilterPostRes;
	'candidates.educationdetails.create': VincereCandidateIdResponse;
	'candidates.educationdetails.list': VincereCandidateEducationdetailsArray;
	'candidates.educationdetails.update': VincereCandidateIdResponse;
	'candidates.emailActivity.list': VincereCandidateEmailActivityResponse;
	'candidates.file.create': VincereCandidateIdFilePostRes;
	'candidates.file.createUrl': VincereCandidateIdFileUrlPostRes;
	'candidates.file.delete': VincereCandidateIdFileDocIdDeleteRes;
	'candidates.file.deleteUrl': VincereCandidateIdFileUrlDeleteRes;
	'candidates.file.get': VincereCandidateIdFileDocIdGetRes;
	'candidates.file.update': VincereCandidateIdFileDocIdPutRes;
	'candidates.files.list': VincereCandidateIdFilesGetRes;
	'candidates.files.listCustomerPortal': VincereCandidateIdFilesCustomerPortalGetRes;
	'candidates.functionalexpertise.listSubfunctionalexpertises': VincereCandidateSubfuncExpertisesArrayResponse;
	'candidates.functionalexpertise.updateSubfunctionalexpertises': VincereCandidateIdResponse;
	'candidates.functionalexpertises.list': VincereCandidateFuncExpertisesArrayResponse;
	'candidates.functionalexpertises.update': VincereCandidateIdResponse;
	'candidates.functionalexpertises.updateSubfunctionalexpertises': VincereCandidateIdResponse;
	'candidates.gdpr.listDetails': VincereCandidateGdprDetailsResponse;
	'candidates.gdpr.listDetailsGetBulkCandidateGdprDetails': VincereCandidateGdprDetailsBulkResponse;
	'candidates.gdpr.updateDetails': VincereCandidateIdResponse;
	'candidates.get': VincereCandidateFullResponse;
	'candidates.getEncodeDecodeId.list': VincereCandidateEncodeOrDecodeIdResponse;
	'candidates.hotperiod.update': VincereCandidateIdResponse;
	'candidates.industries.list': VincereCandidateIndustriesArrayResponse;
	'candidates.industries.update': VincereCandidateIdResponse;
	'candidates.languageskills.list': VincereCandidateLanguageskillsArray;
	'candidates.languageskills.update': VincereCandidateIdResponse;
	'candidates.notes.create': VincereCandidateIdResponse;
	'candidates.notes.delete': VincereCandidateIdResponse;
	'candidates.notes.list': VincereCandidateNotesResponse;
	'candidates.notes.update': VincereCandidateIdResponse;
	'candidates.owners.create': VincereCandidateIdResponse;
	'candidates.owners.list': VincereCandidateOwnersArray;
	'candidates.owners.update': VincereCandidateIdResponse;
	'candidates.personallocation.list': VincereLocationResponse;
	'candidates.personallocation.update': VincereCandidateIdResponse;
	'candidates.photo.create': VincereCandidateIdPhotoPostRes;
	'candidates.placementstatus.list': VincereCandidatePlacementStatusResponse;
	'candidates.replace': VincereCandidateIdResponse;
	'candidates.search.search': VincereCandidateSearchMatrixVarsGetRes;
	'candidates.subindustries.list': VincereCandidateSubindustriesArrayResponse;
	'candidates.subindustries.update': VincereCandidateIdResponse;
	'candidates.update': VincereCandidateIdResponse;
	'candidates.visaRestriction.update': VincereCandidateVisaRestrictionResponse;
	'candidates.webapp.listUrl': VincereCandidateWebappUrlResponse;
	'candidates.workexperiences.create': VincereCandidateIdResponse;
	'candidates.workexperiences.list': VincereCandidateWorkexperiencesArray;
	'candidates.workexperiences.update': VincereCandidateIdResponse;
	'companies.activities.create': VincereCompanyActivitiesPostRes;
	'companies.branches.list': VincereCompanyIdBranchesGetRes;
	'companies.branches.update': VincereCompanyIdBranchesPutRes;
	'companies.brands.list': VincereCompanyIdBrandsGetRes;
	'companies.brands.update': VincereCompanyIdBrandsPutRes;
	'companies.companystatus.list': VincereCompanyIdCompanystatusGetRes;
	'companies.companystatus.update': VincereCompanyIdCompanystatusPutRes;
	'companies.create': VincereCompanyPostRes;
	'companies.customfields.list': VincereCompanyIdCustomfieldsGetRes;
	'companies.customfields.update': VincereCompanyIdCustomfieldsPutRes;
	'companies.deals.list': VincereCompanyIdDealsGetRes;
	'companies.delete': VincereCompanyIdDeleteRes;
	'companies.file.create': VincereCompanyIdFilePostRes;
	'companies.file.delete': VincereCompanyIdFileDocIdDeleteRes;
	'companies.file.get': VincereCompanyIdFileDocIdGetRes;
	'companies.files.list': VincereCompanyIdFilesGetRes;
	'companies.firstlocation.list': VincereCompanyIdFirstlocationGetRes;
	'companies.get': VincereCompanyIdGetRes;
	'companies.industries.list': VincereCompanyIdIndustriesGetRes;
	'companies.industries.update': VincereCompanyIdIndustriesPutRes;
	'companies.location.create': VincereCompanyIdLocationPostRes;
	'companies.location.delete': VincereCompanyLocationLocIdDeleteRes;
	'companies.location.get': VincereCompanyLocationLocIdGetRes;
	'companies.location.update': VincereCompanyLocationLocIdPutRes;
	'companies.locations.create': VincereCompanyIdLocationsGetRes;
	'companies.locations.list': VincereCompanyIdLocationsGetRes;
	'companies.logo.list': VincereCompanyIdLogoGetRes;
	'companies.logo.update': VincereCompanyIdLogoPutRes;
	'companies.search.search': VincereCompanySearchMatrixVarsGetRes;
	'companies.subindustries.list': VincereCompanyIdSubindustriesGetRes;
	'companies.subindustries.update': VincereCompanyIdSubindustriesPutRes;
	'companies.update': VincereCompanyIdPutRes;
	'contacts.activities.create': VincereContactActivitiesPostRes;
	'contacts.branches.list': VincereContactBranchesGet;
	'contacts.branches.update': VincereContactBranchesPut;
	'contacts.brands.list': VincereContactBrandsGet;
	'contacts.brands.update': VincereContactBrandsPut;
	'contacts.contactstatus.list': VincereContactStatusGet;
	'contacts.contactstatus.update': VincereContactId;
	'contacts.create': VincereContactId;
	'contacts.customfields.list': VincereContactCustomFieldsGet;
	'contacts.customfields.update': VincereContactId;
	'contacts.deals.list': VincereContactDealsGet;
	'contacts.delete': VincereStatusMessage;
	'contacts.emailActivity.list': VincereContactEmailActivityResponse;
	'contacts.externalmap.update': VincereContactId;
	'contacts.file.create': VincereContactIdFilePostRes;
	'contacts.file.delete': VincereContactIdFileDocIdDeleteRes;
	'contacts.file.get': VincereContactIdFileDocIdGetRes;
	'contacts.files.list': VincereContactIdFilesGetRes;
	'contacts.firstlocation.update': VincereContactFirstLocPut;
	'contacts.functionalexpertise.listSubfunctionalexpertises': VincereContactSfes;
	'contacts.functionalexpertise.updateSubfunctionalexpertises': VincereContactId;
	'contacts.functionalexpertises.list': VincereContactFes;
	'contacts.functionalexpertises.update': VincereContactId;
	'contacts.functionalexpertises.updateSubfunctionalexpertises': VincereContactId;
	'contacts.get': VincereContactDetail;
	'contacts.hotperiod.update': VincereContactId;
	'contacts.industries.list': VincereContactInds;
	'contacts.industries.update': VincereContactId;
	'contacts.jobs.list': VincereContactJobs;
	'contacts.patch': {
		/** Vincere accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.personallocation.list': VincereContactPerLoc;
	'contacts.personallocation.update': VincereContactId;
	'contacts.photo.list': VincereContactIdPhotoGetRes;
	'contacts.photo.update': VincereContactIdPhotoPutRes;
	'contacts.search.search': VincereContactSearchMatrixVarsGetRes;
	'contacts.subindustries.list': VincereContactSubInds;
	'contacts.subindustries.update': VincereContactId;
	'contacts.update': VincereContactId;
	'contacts.webapp.listUrl': VincereContactWebappUrlGet;
	'contacts.worklocations.create': VincereContactId;
	'contacts.worklocations.list': VincereContactWorkLoc;
	'contacts.worklocations.update': VincereContactId;
	'distributionLists.contact.getUser': VincereDistributionlistsContactContactIdUserUserIdGetRes;
	'distributionLists.contact.updateUser': VincereDistributionlistsContactContactIdUserUserIdPutRes;
	'distributionLists.getContacts.create': VincereDistributionlistsIdContactsPostRes;
	'distributionLists.user.get': VincereDistributionlistsUserUserIdGetRes;
	'distributionLists.user.listContacts': VincereDistributionlistDistributionlistIdUserUserIdContactsGetRes;
	'emailSubscriptions.subscription.update': VincereEmailSubscriptionUpdateStatus;
	'files.converter.createHtml': VincereFileConverterHtmlPostRes;
	'files.parse.create': VincereResumeParsePostRes;
	'invoices.documents.list': VincereInvoiceIdDocumentsGetRes;
	'invoices.filter.countCount': VincereInvoiceFilterCountPostRes;
	'invoices.filter.search': VincereInvoiceFilterPostRes;
	'invoices.get': VincereInvoiceIdGetRes;
	'invoices.info.list': VincereInvoiceIdInfoGetRes;
	'invoices.items.list': VincereInvoiceIdItemsGetRes;
	'jobs.activities.create': VincerePositionActivitiesPostRes;
	'jobs.application.countStageCount': VincerePositionIdApplicationStageCountPostRes;
	'jobs.application.createStageList': VincerePositionIdApplicationStageListPostRes;
	'jobs.applications.list': VincerePositionIdApplicationsGetRes;
	'jobs.branches.list': VincerePositionIdBranchesGetRes;
	'jobs.branches.update': VincerePositionIdBranchesPutRes;
	'jobs.brands.list': VincerePositionIdBrandsGetRes;
	'jobs.brands.update': VincerePositionIdBrandsPutRes;
	'jobs.compensation.list': VincerePositionIdCompensationGetRes;
	'jobs.compensation.update': VincerePositionIdCompensationPutRes;
	'jobs.create': VincerePositionPostRes;
	'jobs.customfields.list': VincerePositionIdCustomfieldsGetRes;
	'jobs.customfields.update': VincerePositionIdCustomfieldsPutRes;
	'jobs.file.create': VincerePositionIdFilePostRes;
	'jobs.file.delete': VincerePositionIdFileDocIdDeleteRes;
	'jobs.file.get': VincerePositionIdFileDocIdGetRes;
	'jobs.files.list': VincerePositionIdFilesGetRes;
	'jobs.functionalexpertise.listSubfunctionalexpertises': VincerePositionIdFunctionalexpertiseFuncIdSubfunctionalexpertisesGetRes;
	'jobs.functionalexpertise.updateSubfunctionalexpertises': VincerePositionIdFunctionalexpertiseFuncIdSubfunctionalexpertisesPutRes;
	'jobs.functionalexpertises.list': VincerePositionIdFunctionalexpertisesGetRes;
	'jobs.functionalexpertises.update': VincerePositionIdFunctionalexpertisesPutRes;
	'jobs.functionalexpertises.updateSubfunctionalexpertises': VincerePositionIdFunctionalexpertisesSubfunctionalexpertisesPutRes;
	'jobs.get': VincerePositionIdGetRes;
	'jobs.logo.list': VincerePositionIdLogoGetRes;
	'jobs.onboarding.listRequireddocuments': VincerePositionIdOnboardingRequireddocumentsGetRes;
	'jobs.owners.list': VincerePositionIdOwnersGetRes;
	'jobs.owners.update': VincerePositionIdOwnersPutRes;
	'jobs.placements.list': VincerePositionIdPlacementsGetRes;
	'jobs.positionstatus.list': VincerePositionIdPositionstatusGetRes;
	'jobs.positionstatus.update': VincerePositionIdPositionstatusPutRes;
	'jobs.ratingskill.update': VincerePositionIdRatingskillRIdPutRes;
	'jobs.ratingskills.list': VincerePositionIdRatingskillsGetRes;
	'jobs.ratingskills.update': VincerePositionIdRatingskillsPutRes;
	'jobs.screeningquestion.update': VincerePositionIdScreeningquestionQIdPutRes;
	'jobs.screeningquestions.list': VincerePositionIdScreeningquestionsGetRes;
	'jobs.screeningquestions.update': VincerePositionIdScreeningquestionsPutRes;
	'jobs.search.search': VincerePositionSearchMatrixVarsGetRes;
	'jobs.subindustries.list': VincerePositionIdSubindustriesGetRes;
	'jobs.subindustries.update': VincerePositionIdSubindustriesPutRes;
	'jobs.unlinkDeal.update': VincerePositionIdUnlinkDealPutRes;
	'jobs.update': VincerePositionIdPutRes;
	'placements.acceptoffer.create': VincerePlacementAcceptofferPostRes;
	'placements.branches.list': VincerePlacementIdBranchesGetRes;
	'placements.branches.update': VincerePlacementIdBranchesPutRes;
	'placements.candidatedetail.list': VincerePlacementIdCandidatedetailGetRes;
	'placements.candidatedetail.update': VincerePlacementIdCandidatedetailPutRes;
	'placements.companydetail.list': VincerePlacementIdCompanydetailGetRes;
	'placements.companydetail.update': VincerePlacementIdCompanydetailPutRes;
	'placements.costofsales.list': VincerePlacementIdCostofsalesGetRes;
	'placements.costofsales.update': VincerePlacementIdCostofsalesPutRes;
	'placements.customfields.list': VincerePlacementIdCustomfieldsGetRes;
	'placements.customfields.update': VincerePlacementIdCustomfieldsPutRes;
	'placements.get': VincerePlacementIdGetRes;
	'placements.invoices.list': VincerePlacementIdInvoicesGetRes;
	'placements.jobsite.list': VincerePlacementIdJobsiteGetRes;
	'placements.myob.list': VincerePlacementIdMyobGetRes;
	'placements.myob.update': VincerePlacementIdMyobPutRes;
	'placements.otherinvoiceitems.list': VincerePlacementIdOtherinvoiceitemsGetRes;
	'placements.otherinvoiceitems.update': VincerePlacementIdOtherinvoiceitemsPutRes;
	'placements.placementinvoicedetail.list': VincerePlacementIdPlacementinvoicedetailGetRes;
	'placements.placementinvoicedetail.update': VincerePlacementIdPlacementinvoicedetailPutRes;
	'placements.profitsplits.list': VincerePlacementIdProfitsplitsGetRes;
	'placements.profitsplits.update': VincerePlacementIdProfitsplitsPutRes;
	'placements.rejectoffer.create': VincerePlacementRejectofferPostRes;
	'placements.renewaldate.update': VincerePlacementIdRenewaldatePutRes;
	'placements.timesheet.list': VincerePlacementIdTimesheetGetRes;
	'placements.yourcompanydetail.list': VincerePlacementIdYourcompanydetailGetRes;
	'placements.yourcompanydetail.update': VincerePlacementIdYourcompanydetailPutRes;
	'reference.list': VincereCandidatesourcesGetRes;
	'reference.listActivityCategories': VincereDefActivityCategoriesGetRes;
	'reference.listActivityKpis': VincereDefActivityKpisGetRes;
	'reference.listActivityMeetingRemindertimetypes': VincereDefActivityMeetingRemindertimetypesGetRes;
	'reference.listActivityNames': VincereDefActivityNamesGetRes;
	'reference.listActivityTaskRemindertimetypes': VincereDefActivityTaskRemindertimetypesGetRes;
	'reference.listAmendmentReason': VincerePlacementAmendmentReasonGetRes;
	'reference.listAstutepayperiods': VincereDefAstutepayperiodsGetRes;
	'reference.listAstuterates': VincereDefAstuteratesGetRes;
	'reference.listAstuterules': VincereDefAstuterulesGetRes;
	'reference.listBranches': VincereDefBranchesGetRes;
	'reference.listBrands': VincereDefBrandsGetRes;
	'reference.listCalculatecharges': VincereDefCalculatechargesGetRes;
	'reference.listCandidateDocumenttypes': VincereDefCandidateDocumenttypesGetRes;
	'reference.listCandidatefield': VincereConfigurablefieldCandidatefieldGetRes;
	'reference.listCompanyfield': VincereConfigurablefieldCompanyfieldGetRes;
	'reference.listCompanystages': VincereDefCompanystagesGetRes;
	'reference.listComplianceConditions': VincereDefComplianceConditionsGetRes;
	'reference.listComplianceStatuses': VincereDefComplianceStatusesGetRes;
	'reference.listConsentToKeep': VincereDefConsentToKeepGetRes;
	'reference.listContactfield': VincereConfigurablefieldContactfieldGetRes;
	'reference.listContactstages': VincereDefContactstagesGetRes;
	'reference.listContractlengthtypes': VincereDefContractlengthtypesGetRes;
	'reference.listCountries': VincereDefCountriesGetRes;
	'reference.listCurrencies': VincereDefCurrenciesGetRes;
	'reference.listCustomStatusJob': VincereDefCustomStatusJobGetRes;
	'reference.listDealAutoUpdateStatusTypes': VincereDefDealAutoUpdateStatusTypesGetRes;
	'reference.listDealForecastFeeTypes': VincereDefDealForecastFeeTypesGetRes;
	'reference.listDealStatuses': VincereDefDealStatusesGetRes;
	'reference.listDealfield': VincereConfigurablefieldDealfieldGetRes;
	'reference.listDivisions': VincereDefDivisionsGetRes;
	'reference.listEducationlevels': VincereDefEducationlevelsGetRes;
	'reference.listEmploymenttypes': VincereDefEmploymenttypesGetRes;
	'reference.listExpires': VincereDefExpiresGetRes;
	'reference.listExplicitConsent': VincereDefExplicitConsentGetRes;
	'reference.listFeemodeltypes': VincereDefFeemodeltypesGetRes;
	'reference.listGenders': VincereDefGendersGetRes;
	'reference.listGetContactsources': VincereContactsourcesGetRes;
	'reference.listGetFunctionalexpertises': VincereFunctionalexpertisesGetRes;
	'reference.listGetIndustries': VincereIndustriesGetRes;
	'reference.listGetSubfunctionalexpertises': VincereSubfunctionalexpertisesGetRes;
	'reference.listGetSubindustries': VincereSubindustriesGetRes;
	'reference.listInvoicePaymentstatuses': VincereDefInvoicePaymentstatusesGetRes;
	'reference.listInvoiceStatuses': VincereDefInvoiceStatusesGetRes;
	'reference.listInvoiceTypes': VincereDefInvoiceTypesGetRes;
	'reference.listJobstatus': VincereDefJobstatusGetRes;
	'reference.listJobsubtypes': VincereDefJobsubtypesGetRes;
	'reference.listJobtypes': VincereDefJobtypesGetRes;
	'reference.listKpiMainentitytypes': VincereDefKpiMainentitytypesGetRes;
	'reference.listLanguagelevels': VincereDefLanguagelevelsGetRes;
	'reference.listLanguages': VincereDefLanguageGetRes;
	'reference.listLocations': VincereDefLocationsGetRes;
	'reference.listMaritalstatuses': VincereDefMaritalstatusesGetRes;
	'reference.listMeetingstatuses': VincereDefMeetingstatusesGetRes;
	'reference.listNationalities': VincereDefNationalitiesGetRes;
	'reference.listObtainedThrough': VincereDefObtainedThroughGetRes;
	'reference.listPaycalculations': VincereDefPaycalculationsGetRes;
	'reference.listPayintervals': VincereDefPayintervalsGetRes;
	'reference.listPaymethods': VincereDefPaymethodsGetRes;
	'reference.listPersonInformedHowToExerciseTheirRights': VincereDefPersonInformedHowToExerciseTheirRightsGetRes;
	'reference.listPlacementfield': VincereConfigurablefieldPlacementfieldGetRes;
	'reference.listPositionfield': VincereConfigurablefieldPositionfieldGetRes;
	'reference.listProfitSplitModes': VincereDefProfitSplitModesGetRes;
	'reference.listRelocations': VincereDefRelocationsGetRes;
	'reference.listRequestThrough': VincereDefRequestThroughGetRes;
	'reference.listRightToRepresent': VincereDefRightToRepresentGetRes;
	'reference.listSalarytypes': VincereDefSalarytypesGetRes;
	'reference.listStages': VincereDefStagesGetRes;
	'reference.listStatusCandidate': VincereDefStatusCandidateGetRes;
	'reference.listStatusCompany': VincereDefStatusCompanyGetRes;
	'reference.listStatusContact': VincereDefStatusContactGetRes;
	'reference.listSubfunctionalexpertises': VincereFunctionalexpertiseIdSubfunctionalexpertisesGetRes;
	'reference.listSubindustries': VincereIndustryIdSubindustriesGetRes;
	'reference.listTeams': VincereDefTeamsGetRes;
	'reference.listTimetypes': VincereDefTimetypesGetRes;
	'reference.listUserDocumenttypes': VincereDefUserDocumenttypesGetRes;
	'reports.statistics.list': VincereReportStatisticsGetRes;
	'reports.statistics.listFilters': VincereReportStatisticsFiltersGetRes;
	'settings.offerapproval.list': VincereSettingOfferapprovalGetRes;
	'talentPools.candidate.getUser': VincereTalentpoolsCandidateCandidateIdUserUserIdGetRes;
	'talentPools.candidate.updateUser': VincereTalentpoolsCandidateCandidateIdUserUserIdPutRes;
	'talentPools.getCandidates.create': VincereTalentpoolsIdCandidatesPostRes;
	'talentPools.user.get': VincereTalentpoolsUserUserIdGetRes;
	'talentPools.user.listCandidates': VincereTalentpoolIdUserUserIdCandidatesGetRes;
	'timesheets.filter.search': VincereTimesheetFilterPostRes;
	'umbrellaCompanies.get': VincereUmbrellacompanyIdGetRes;
	'umbrellaCompanies.umbrellacompanies.list': VincereUmbrellacompanyUmbrellacompaniesGetRes;
	'users.activities.create': VincereUserActivitiesPostRes;
	'users.approvers.list': VincereUserApproversGetRes;
	'users.exists.list': VincereUserExistsGetRes;
	'users.list': VincereUserGetRes;
	'users.me.list': VincereUserMeGetRes;
	'users.photo.create': VincereUserIdPhotoPostRes;
	'users.search.search': VincereUserSearchMatrixVarsGetRes;
	'users.summaries.list': VincereUserSummariesGetRes;
	'users.summaries.listActive': VincereUserSummariesActiveGetRes;
	'users.summaries.listAdministrator': VincereUserSummariesAdministratorGetRes;
	'users.summaries.listAll': VincereUserSummariesAllGetRes;
	'visaSettings.filter.list': VincereVisaRestrictionFilterResponse;
	'webhooks.consumeFailedDeliveries': VincereWebhooksIdDlqPostRes;
	'webhooks.create': VincereWebhooksPostRes;
	'webhooks.delete': {
		/** Vincere accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.list': VincereWebhooksGetRes;
	'webhooks.update': VincereWebhooksIdPutRes;
};
