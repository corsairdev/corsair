// Generated from the Bullhorn REST and entity references (https://bullhorn.github.io/rest-api-docs/,
// fetched 2026-12-11); bullhorn-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type BullhornJsonValue =
	| null
	| boolean
	| number
	| string
	| BullhornJsonValue[]
	| { [key: string]: BullhornJsonValue | undefined };

export const BULLHORN_OPERATION_IDS = [
	'candidates.create',
	'candidates.delete',
	'candidates.get',
	'candidates.list',
	'candidates.update',
	'clientContacts.create',
	'clientContacts.delete',
	'clientContacts.get',
	'clientContacts.list',
	'clientContacts.update',
	'clientCorporations.create',
	'clientCorporations.get',
	'clientCorporations.list',
	'clientCorporations.update',
	'jobOrders.create',
	'jobOrders.delete',
	'jobOrders.get',
	'jobOrders.list',
	'jobOrders.update',
	'jobSubmissions.create',
	'jobSubmissions.delete',
	'jobSubmissions.get',
	'jobSubmissions.list',
	'jobSubmissions.update',
	'notes.create',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.update',
	'placements.create',
	'placements.delete',
	'placements.get',
	'placements.list',
	'placements.update',
] as const;

export type BullhornOperationId = (typeof BULLHORN_OPERATION_IDS)[number];

export type BullhornOperationInputs = {
	'candidates.create': {
		/** Candidate address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/Candidate?fields=address(countryID) */
		address?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** Source of the Candidate. */
		candidateSource?: {
			id: number;
		};
		/** Candidate’s primary Category. The default value is the Other Area(s) category for the user’s private label or the first Category.Note: This property refers to the original category assigned to the Candidate. To retrieve or update categories for the Candidate, you should use the categories… */
		category?: {
			id: number;
		};
		/** Candidate’s certifications. */
		certifications?: string;
		/** Score from BH Automation Client Rating Tool. */
		clientRating?: number;
		/** Free-text comments on Candidate. */
		comments?: string;
		/** Name of company where the Candidate currently works. */
		companyName?: string;
		/** Candidate’s personal URL. */
		companyURL?: string;
		/** Date on which Candidate will be available to begin work. */
		dateAvailable?: number;
		/** Date on which Candidate’s availability will end, if applicable. */
		dateAvailableEnd?: number;
		/** Date on which the Candidate’s I9 form will expire. */
		dateI9Expiration?: number;
		/** Date when the Candidate should next be called. */
		dateNextCall?: number;
		/** Candidate’s date of birth. */
		dateOfBirth?: number;
		/** Lowest per-day rate the Candidate will accept. */
		dayRateLow?: number;
		/** List of Candidate’s educational degrees. Field on the edit screen, not the field in People Template. */
		degreeList?: string;
		/** Text field, usually used to contain the Candidate’s resume. */
		description?: string;
		/** Locations where Candidate would like to work. */
		desiredLocations?: string;
		/** Indicates whether Candidate has a disability. Allowable values can be configured using field maps. Default values are U (Unknown), Y (Yes), and N (No). */
		disability?: string;
		/** Candidate’s highest level of education. */
		educationDegree?: string;
		/** Candidate’s email address. */
		email?: string;
		/** Additional email address. */
		email2?: string;
		/** Additional email address. */
		email3?: string;
		/** Candidate’s employee type: for example 1099 or W2. */
		employeeType?: string;
		/** Indicates type of employment the Candidate would prefer: for example, permanent, part-time, and so forth. */
		employmentPreference?: string;
		/** Candidate’s ethnicity. */
		ethnicity?: string;
		/** Number of years of experience that the Candidate has. */
		experience?: number;
		/** Used for records migrated in from other systems; often used for the Candidate’s external/backoffice Id. */
		externalID?: string;
		/** Candidate’s fax number. */
		fax?: string;
		/** Additional fax number. */
		fax2?: string;
		/** Additional fax number. */
		fax3?: string;
		/** Number of federal withholdings the Candidate has selected on his or her W-2 tax form. */
		federalAdditionalWitholdingsAmount?: number;
		/** Number of federal exemptions the Candidate has indicated on his or her W-2 tax form. */
		federalExemptions?: number;
		/** Enter any additional tax you want withheld each pay period. */
		federalExtraWithholdingAmount?: number;
		/** Candidate’s federal tax filing status. */
		federalFilingStatus?: string;
		/** Candidate’s first name. */
		firstName?: string;
		/** Candidate’s gender. Options are U (unknown), M (male), F (female) */
		gender?: string;
		/** Indicates whether Candidate’s I-9 form has already been filled out and is on file. */
		i9OnFile?: number;
		/** Indicates whether this record is marked as anonymized in the Bullhorn system. */
		isAnonymized?: boolean;
		/** Indicates whether Candidate can edit his or her profile information; applicable to Candidate/Client login. */
		isEditable?: boolean;
		/** To claim exemption from withholding, set this to Yes. */
		isExempt?: boolean;
		/** Candidate’s last name. */
		lastName?: string;
		/** If person represented by Candidate is also a ClientContact, this field includes the following ClientContact fields: id, _subtype */
		linkedPerson?: {
			id: number;
		};
		/** Number of local withholdings the Candidate has selected on his or her W-2 tax form. */
		localAddtionalWitholdingsAmount?: number;
		/** Number of local exemptions Candidate has indicated on his or her W-2 tax form. */
		localExemptions?: number;
		/** Candidate’s local tax filing status. */
		localFilingStatus?: string;
		/** Candidate’s local tax code (if local taxes apply); not required. */
		localTaxCode?: string;
		/** Indicates the current marital status of the candidate. */
		maritalStatus?: string;
		/** Indicates whether Candidate has chosen not to be included in mass emails through the Bullhorn system. */
		massMailOptOut?: boolean;
		/** Candidate’s middle name. */
		middleName?: string;
		/** Candidate’s mobile (cell) telephone number. */
		mobile?: string;
		/** Candidate’s full name. If setting firstname or lastname, you must also set this field; it does not populate automatically. */
		name?: string;
		/** Candidate’s name prefix, for example Dr., Ms., Mr., and so forth. */
		namePrefix?: string;
		/** Candidate’s name suffix, for example Jr. */
		nameSuffix?: string;
		/** Candidate’s nickname. */
		nickName?: string;
		/** Number of Category objects associated with Candidate. */
		numCategories?: number;
		/** Number of CorporateUsers that are listed as owner of Candidate. */
		numOwners?: number;
		/** Candidate’s current occupation or job title. */
		occupation?: string;
		/** Number of eStaff onboarding documents that have been received by the Candidate. */
		onboardingDocumentReceivedCount?: number;
		/** Number of eStaff onboarding documents that have been sent and completed by the Candidate. */
		onboardingDocumentSentCount?: number;
		/** Percentage of eStaff onboarding documents that a Candidate has completed. */
		onboardingPercentComplete?: number;
		/** Candidate’s eStaff onboarding status. */
		onboardingStatus?: string;
		/** If there are other deductions to be claimed (other than standard). */
		otherDeductionsAmount?: number;
		/** If you want tax withheld for other income that is expected. */
		otherIncomeAmount?: number;
		/** CorporateUser who is the primary owner of Candidate. The default value is user who creates the Candidate. */
		owner?: {
			id: number;
		};
		/** Candidate’s pager number. */
		pager?: string;
		/** Configurable field that tracks whether the Candidate’s tax paperwork has been received. */
		paperWorkOnFile?: string;
		/** Id of the CandidateFileAttachment that is associated with the resume in the Candidate record */
		parsedResumeFile?: {
			id: number;
		};
		/** Indicates Date on which the employee was first on payroll at the staffing company. Used for payroll integrations. */
		payrollClientStartDate?: number;
		/** Indicates whether the Candidate is currently active on payroll or not. Used for payroll integrations. */
		payrollStatus?: string;
		/** Candidate’s home telephone number. */
		phone?: string;
		/** Candidate’s telephone number at work. */
		phone2?: string;
		/** Alternate telephone number. */
		phone3?: string;
		/** Candidate’s preferred method of contact (for example, phone, email, and so forth.) */
		preferredContact?: string;
		/** List of ClientCorporations for which Candidate has worked. */
		recentClientList?: string;
		/** Name of person who referred Candidate. */
		referredBy?: string;
		/** Person who referred Candidate, if applicable. */
		referredByPerson?: {
			id: number;
		};
		/** Candidate’s desired yearly salary. */
		salary?: number;
		/** Lowest yearly salary the Candidate will accept. */
		salaryLow?: number;
		/** Candidate’s work address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/Candidate?fields=address(countryID) */
		secondaryAddress?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** Text description of Candidate’s skills. */
		skillSet?: string;
		/** Indicates whether Candidate has granted permission to be sent messages via SMS. Can only set on create calls; updates are not allowed. */
		smsOptIn?: boolean;
		/** Candidate source: for example, Advertisement, Client Referral, LinkedIn, Monster.com, and so forth. Allowable values can be configured using field maps. */
		source?: string;
		/** Number of state withholdings Candidate has selected on his or her W-2 tax form. */
		stateAddtionalWitholdingsAmount?: number;
		/** Number of state exemptions Candidate has indicated on W-2 tax form. */
		stateExemptions?: number;
		/** Candidate’s state tax filing status. */
		stateFilingStatus?: string;
		/** Candidate status with company: for example, New Lead, Active, Offer Pending, Placed, and so forth. Allowable values can be configured using field maps. */
		status?: string;
		/** State in which Candidate pays taxes. */
		taxState?: string;
		/** Indicates the number of hours by which the Candidate’s time zone differs from Eastern Standard Time. For example, Pacific Standard Time is -3, three hours earlier than Eastern. */
		timeZoneOffsetEST?: number;
		/** Indicates the tobacco usage of the candidate. */
		tobaccoUser?: string;
		/** Total amount that are being claimed for dependents. */
		totalDependentClaimAmount?: number;
		/** Maximum distance Candidate is willing to travel. */
		travelLimit?: number;
		/** Method of travel to job. */
		travelMethod?: string;
		/** If more then one job is held at a time OR if the person is married and filing jointly and their spouse also works. */
		twoJobs?: boolean;
		/** Candidate type: for example, Active, Passive, and so forth. */
		type?: string;
		/** Date the record was added to the system. */
		userDateAdded?: number;
		/** Candidate’s username for logging in to Bullhorn. The default value is _[random number] */
		username?: string;
		/** Indicates whether Candidate is a veteran: Y for yes, N for no, or U for unknown. */
		veteran?: string;
		/** Indicates whether Candidate is willing to relocate for a position. */
		willRelocate?: boolean;
		/** Indicates whether Candidate is authorized to work in the U.S. */
		workAuthorized?: boolean;
		/** Candidate’s telephone number at work. */
		workPhone?: string;
	};
	'candidates.delete': {
		id: number;
	};
	'candidates.get': {
		id: number;
		fields: Array<
			| 'id'
			| 'address'
			| 'blacklistClientCorporations'
			| 'businessSectors'
			| 'candidateSource'
			| 'category'
			| 'categories'
			| 'certifications'
			| 'clientRating'
			| 'comments'
			| 'companyName'
			| 'companyURL'
			| 'dateAdded'
			| 'dateAvailable'
			| 'dateAvailableEnd'
			| 'dateI9Expiration'
			| 'dateLastComment'
			| 'dateLastModified'
			| 'dateNextCall'
			| 'dateOfBirth'
			| 'dayRateLow'
			| 'degreeList'
			| 'description'
			| 'desiredLocations'
			| 'disability'
			| 'educationDegree'
			| 'email'
			| 'email2'
			| 'email3'
			| 'employeeType'
			| 'employmentPreference'
			| 'ethnicity'
			| 'experience'
			| 'externalID'
			| 'fax'
			| 'fax2'
			| 'fax3'
			| 'federalAdditionalWitholdingsAmount'
			| 'federalExemptions'
			| 'federalExtraWithholdingAmount'
			| 'federalFilingStatus'
			| 'firstName'
			| 'gender'
			| 'i9OnFile'
			| 'interviews'
			| 'isAnonymized'
			| 'isDeleted'
			| 'isEditable'
			| 'isExempt'
			| 'lastName'
			| 'leads'
			| 'linkedPerson'
			| 'localAddtionalWitholdingsAmount'
			| 'localExemptions'
			| 'localFilingStatus'
			| 'localTaxCode'
			| 'maritalStatus'
			| 'massMailOptOut'
			| 'middleName'
			| 'mobile'
			| 'name'
			| 'namePrefix'
			| 'nameSuffix'
			| 'nickName'
			| 'numCategories'
			| 'numOwners'
			| 'occupation'
			| 'onboardingDocumentReceivedCount'
			| 'onboardingDocumentSentCount'
			| 'onboardingPercentComplete'
			| 'onboardingStatus'
			| 'otherDeductionsAmount'
			| 'otherIncomeAmount'
			| 'owner'
			| 'pager'
			| 'paperWorkOnFile'
			| 'parsedResumeFile'
			| 'payrollClientStartDate'
			| 'payrollStatus'
			| 'phone'
			| 'phone2'
			| 'phone3'
			| 'placements'
			| 'preferredContact'
			| 'primarySkills'
			| 'recentClientList'
			| 'referredBy'
			| 'referredByPerson'
			| 'salary'
			| 'salaryLow'
			| 'secondaryAddress'
			| 'secondaryOwners'
			| 'sendouts'
			| 'skillSet'
			| 'smsOptIn'
			| 'source'
			| 'specialties'
			| 'stateAddtionalWitholdingsAmount'
			| 'stateExemptions'
			| 'stateFilingStatus'
			| 'status'
			| 'submissions'
			| 'tasks'
			| 'taxState'
			| 'timeZoneOffsetEST'
			| 'tobaccoUser'
			| 'totalDependentClaimAmount'
			| 'travelLimit'
			| 'travelMethod'
			| 'twoJobs'
			| 'type'
			| 'userDateAdded'
			| 'username'
			| 'veteran'
			| 'webResponses'
			| 'whitelistClientCorporations'
			| 'willRelocate'
			| 'workAuthorized'
			| 'workPhone'
		>;
	};
	'candidates.list': {
		/** Bullhorn Lucene query. Confidential field names are refused. */
		query: string;
		fields: Array<
			| 'id'
			| 'address'
			| 'blacklistClientCorporations'
			| 'businessSectors'
			| 'candidateSource'
			| 'category'
			| 'categories'
			| 'certifications'
			| 'clientRating'
			| 'comments'
			| 'companyName'
			| 'companyURL'
			| 'dateAdded'
			| 'dateAvailable'
			| 'dateAvailableEnd'
			| 'dateI9Expiration'
			| 'dateLastComment'
			| 'dateLastModified'
			| 'dateNextCall'
			| 'dateOfBirth'
			| 'dayRateLow'
			| 'degreeList'
			| 'description'
			| 'desiredLocations'
			| 'disability'
			| 'educationDegree'
			| 'email'
			| 'email2'
			| 'email3'
			| 'employeeType'
			| 'employmentPreference'
			| 'ethnicity'
			| 'experience'
			| 'externalID'
			| 'fax'
			| 'fax2'
			| 'fax3'
			| 'federalAdditionalWitholdingsAmount'
			| 'federalExemptions'
			| 'federalExtraWithholdingAmount'
			| 'federalFilingStatus'
			| 'firstName'
			| 'gender'
			| 'i9OnFile'
			| 'interviews'
			| 'isAnonymized'
			| 'isDeleted'
			| 'isEditable'
			| 'isExempt'
			| 'lastName'
			| 'leads'
			| 'linkedPerson'
			| 'localAddtionalWitholdingsAmount'
			| 'localExemptions'
			| 'localFilingStatus'
			| 'localTaxCode'
			| 'maritalStatus'
			| 'massMailOptOut'
			| 'middleName'
			| 'mobile'
			| 'name'
			| 'namePrefix'
			| 'nameSuffix'
			| 'nickName'
			| 'numCategories'
			| 'numOwners'
			| 'occupation'
			| 'onboardingDocumentReceivedCount'
			| 'onboardingDocumentSentCount'
			| 'onboardingPercentComplete'
			| 'onboardingStatus'
			| 'otherDeductionsAmount'
			| 'otherIncomeAmount'
			| 'owner'
			| 'pager'
			| 'paperWorkOnFile'
			| 'parsedResumeFile'
			| 'payrollClientStartDate'
			| 'payrollStatus'
			| 'phone'
			| 'phone2'
			| 'phone3'
			| 'placements'
			| 'preferredContact'
			| 'primarySkills'
			| 'recentClientList'
			| 'referredBy'
			| 'referredByPerson'
			| 'salary'
			| 'salaryLow'
			| 'secondaryAddress'
			| 'secondaryOwners'
			| 'sendouts'
			| 'skillSet'
			| 'smsOptIn'
			| 'source'
			| 'specialties'
			| 'stateAddtionalWitholdingsAmount'
			| 'stateExemptions'
			| 'stateFilingStatus'
			| 'status'
			| 'submissions'
			| 'tasks'
			| 'taxState'
			| 'timeZoneOffsetEST'
			| 'tobaccoUser'
			| 'totalDependentClaimAmount'
			| 'travelLimit'
			| 'travelMethod'
			| 'twoJobs'
			| 'type'
			| 'userDateAdded'
			| 'username'
			| 'veteran'
			| 'webResponses'
			| 'whitelistClientCorporations'
			| 'willRelocate'
			| 'workAuthorized'
			| 'workPhone'
		>;
		count?: number;
		start?: number;
		sort?: string;
		meta?: 'off' | 'basic' | 'full';
		privateLabelId?: number;
		showEditable?: boolean;
	};
	'candidates.update': {
		id: number;
		/** Candidate address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/Candidate?fields=address(countryID) */
		address?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** Source of the Candidate. */
		candidateSource?: {
			id: number;
		};
		/** Candidate’s primary Category. The default value is the Other Area(s) category for the user’s private label or the first Category.Note: This property refers to the original category assigned to the Candidate. To retrieve or update categories for the Candidate, you should use the categories… */
		category?: {
			id: number;
		};
		/** Candidate’s certifications. */
		certifications?: string;
		/** Score from BH Automation Client Rating Tool. */
		clientRating?: number;
		/** Free-text comments on Candidate. */
		comments?: string;
		/** Name of company where the Candidate currently works. */
		companyName?: string;
		/** Candidate’s personal URL. */
		companyURL?: string;
		/** Date on which Candidate will be available to begin work. */
		dateAvailable?: number;
		/** Date on which Candidate’s availability will end, if applicable. */
		dateAvailableEnd?: number;
		/** Date on which the Candidate’s I9 form will expire. */
		dateI9Expiration?: number;
		/** Date when the Candidate should next be called. */
		dateNextCall?: number;
		/** Candidate’s date of birth. */
		dateOfBirth?: number;
		/** Lowest per-day rate the Candidate will accept. */
		dayRateLow?: number;
		/** List of Candidate’s educational degrees. Field on the edit screen, not the field in People Template. */
		degreeList?: string;
		/** Text field, usually used to contain the Candidate’s resume. */
		description?: string;
		/** Locations where Candidate would like to work. */
		desiredLocations?: string;
		/** Indicates whether Candidate has a disability. Allowable values can be configured using field maps. Default values are U (Unknown), Y (Yes), and N (No). */
		disability?: string;
		/** Candidate’s highest level of education. */
		educationDegree?: string;
		/** Candidate’s email address. */
		email?: string;
		/** Additional email address. */
		email2?: string;
		/** Additional email address. */
		email3?: string;
		/** Candidate’s employee type: for example 1099 or W2. */
		employeeType?: string;
		/** Indicates type of employment the Candidate would prefer: for example, permanent, part-time, and so forth. */
		employmentPreference?: string;
		/** Candidate’s ethnicity. */
		ethnicity?: string;
		/** Number of years of experience that the Candidate has. */
		experience?: number;
		/** Used for records migrated in from other systems; often used for the Candidate’s external/backoffice Id. */
		externalID?: string;
		/** Candidate’s fax number. */
		fax?: string;
		/** Additional fax number. */
		fax2?: string;
		/** Additional fax number. */
		fax3?: string;
		/** Number of federal withholdings the Candidate has selected on his or her W-2 tax form. */
		federalAdditionalWitholdingsAmount?: number;
		/** Number of federal exemptions the Candidate has indicated on his or her W-2 tax form. */
		federalExemptions?: number;
		/** Enter any additional tax you want withheld each pay period. */
		federalExtraWithholdingAmount?: number;
		/** Candidate’s federal tax filing status. */
		federalFilingStatus?: string;
		/** Candidate’s first name. */
		firstName?: string;
		/** Candidate’s gender. Options are U (unknown), M (male), F (female) */
		gender?: string;
		/** Indicates whether Candidate’s I-9 form has already been filled out and is on file. */
		i9OnFile?: number;
		/** Indicates whether this record is marked as anonymized in the Bullhorn system. */
		isAnonymized?: boolean;
		/** Indicates whether Candidate can edit his or her profile information; applicable to Candidate/Client login. */
		isEditable?: boolean;
		/** To claim exemption from withholding, set this to Yes. */
		isExempt?: boolean;
		/** Candidate’s last name. */
		lastName?: string;
		/** If person represented by Candidate is also a ClientContact, this field includes the following ClientContact fields: id, _subtype */
		linkedPerson?: {
			id: number;
		};
		/** Number of local withholdings the Candidate has selected on his or her W-2 tax form. */
		localAddtionalWitholdingsAmount?: number;
		/** Number of local exemptions Candidate has indicated on his or her W-2 tax form. */
		localExemptions?: number;
		/** Candidate’s local tax filing status. */
		localFilingStatus?: string;
		/** Candidate’s local tax code (if local taxes apply); not required. */
		localTaxCode?: string;
		/** Indicates the current marital status of the candidate. */
		maritalStatus?: string;
		/** Indicates whether Candidate has chosen not to be included in mass emails through the Bullhorn system. */
		massMailOptOut?: boolean;
		/** Candidate’s middle name. */
		middleName?: string;
		/** Candidate’s mobile (cell) telephone number. */
		mobile?: string;
		/** Candidate’s full name. If setting firstname or lastname, you must also set this field; it does not populate automatically. */
		name?: string;
		/** Candidate’s name prefix, for example Dr., Ms., Mr., and so forth. */
		namePrefix?: string;
		/** Candidate’s name suffix, for example Jr. */
		nameSuffix?: string;
		/** Candidate’s nickname. */
		nickName?: string;
		/** Number of Category objects associated with Candidate. */
		numCategories?: number;
		/** Number of CorporateUsers that are listed as owner of Candidate. */
		numOwners?: number;
		/** Candidate’s current occupation or job title. */
		occupation?: string;
		/** Number of eStaff onboarding documents that have been received by the Candidate. */
		onboardingDocumentReceivedCount?: number;
		/** Number of eStaff onboarding documents that have been sent and completed by the Candidate. */
		onboardingDocumentSentCount?: number;
		/** Percentage of eStaff onboarding documents that a Candidate has completed. */
		onboardingPercentComplete?: number;
		/** Candidate’s eStaff onboarding status. */
		onboardingStatus?: string;
		/** If there are other deductions to be claimed (other than standard). */
		otherDeductionsAmount?: number;
		/** If you want tax withheld for other income that is expected. */
		otherIncomeAmount?: number;
		/** CorporateUser who is the primary owner of Candidate. The default value is user who creates the Candidate. */
		owner?: {
			id: number;
		};
		/** Candidate’s pager number. */
		pager?: string;
		/** Configurable field that tracks whether the Candidate’s tax paperwork has been received. */
		paperWorkOnFile?: string;
		/** Id of the CandidateFileAttachment that is associated with the resume in the Candidate record */
		parsedResumeFile?: {
			id: number;
		};
		/** Indicates Date on which the employee was first on payroll at the staffing company. Used for payroll integrations. */
		payrollClientStartDate?: number;
		/** Indicates whether the Candidate is currently active on payroll or not. Used for payroll integrations. */
		payrollStatus?: string;
		/** Candidate’s home telephone number. */
		phone?: string;
		/** Candidate’s telephone number at work. */
		phone2?: string;
		/** Alternate telephone number. */
		phone3?: string;
		/** Candidate’s preferred method of contact (for example, phone, email, and so forth.) */
		preferredContact?: string;
		/** List of ClientCorporations for which Candidate has worked. */
		recentClientList?: string;
		/** Name of person who referred Candidate. */
		referredBy?: string;
		/** Person who referred Candidate, if applicable. */
		referredByPerson?: {
			id: number;
		};
		/** Candidate’s desired yearly salary. */
		salary?: number;
		/** Lowest yearly salary the Candidate will accept. */
		salaryLow?: number;
		/** Candidate’s work address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/Candidate?fields=address(countryID) */
		secondaryAddress?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** Text description of Candidate’s skills. */
		skillSet?: string;
		/** Indicates whether Candidate has granted permission to be sent messages via SMS. Can only set on create calls; updates are not allowed. */
		smsOptIn?: boolean;
		/** Candidate source: for example, Advertisement, Client Referral, LinkedIn, Monster.com, and so forth. Allowable values can be configured using field maps. */
		source?: string;
		/** Number of state withholdings Candidate has selected on his or her W-2 tax form. */
		stateAddtionalWitholdingsAmount?: number;
		/** Number of state exemptions Candidate has indicated on W-2 tax form. */
		stateExemptions?: number;
		/** Candidate’s state tax filing status. */
		stateFilingStatus?: string;
		/** Candidate status with company: for example, New Lead, Active, Offer Pending, Placed, and so forth. Allowable values can be configured using field maps. */
		status?: string;
		/** State in which Candidate pays taxes. */
		taxState?: string;
		/** Indicates the number of hours by which the Candidate’s time zone differs from Eastern Standard Time. For example, Pacific Standard Time is -3, three hours earlier than Eastern. */
		timeZoneOffsetEST?: number;
		/** Indicates the tobacco usage of the candidate. */
		tobaccoUser?: string;
		/** Total amount that are being claimed for dependents. */
		totalDependentClaimAmount?: number;
		/** Maximum distance Candidate is willing to travel. */
		travelLimit?: number;
		/** Method of travel to job. */
		travelMethod?: string;
		/** If more then one job is held at a time OR if the person is married and filing jointly and their spouse also works. */
		twoJobs?: boolean;
		/** Candidate type: for example, Active, Passive, and so forth. */
		type?: string;
		/** Date the record was added to the system. */
		userDateAdded?: number;
		/** Candidate’s username for logging in to Bullhorn. The default value is _[random number] */
		username?: string;
		/** Indicates whether Candidate is a veteran: Y for yes, N for no, or U for unknown. */
		veteran?: string;
		/** Indicates whether Candidate is willing to relocate for a position. */
		willRelocate?: boolean;
		/** Indicates whether Candidate is authorized to work in the U.S. */
		workAuthorized?: boolean;
		/** Candidate’s telephone number at work. */
		workPhone?: string;
	};
	'clientContacts.create': {
		/** Contact’s address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID) */
		address?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** Contact’s primary Category. The default value is the Other Area(s) category for the user’s private label or the first Category. */
		category?: {
			id: number;
		};
		/** Contact’s certifications. */
		certifications?: string;
		/** ClientCorporation for which the Contact works. */
		clientCorporation?: {
			id: number;
		};
		/** Free-text comments on this Contact. */
		comments?: string;
		/** Date on which this record was created in the Bullhorn system. */
		dateAdded?: number;
		/** Date of ClientContact’s last visit. */
		dateLastVisit?: number;
		/** Large text field for additional information about the contact. */
		description?: string;
		/** Categories that the ClientContact wants Candidates to belong to. */
		desiredCategories?: string;
		/** Skills that the ClientContact wants his or her Candidates to have. */
		desiredSkills?: string;
		/** Specialties that the ClientContact wants his or her Candidates to have. */
		desiredSpecialties?: string;
		/** Department that the Contact is associated with. */
		division?: string;
		/** ClientContact’s primary (work) email address. */
		email?: string;
		/** Additional email address. Typically used for the ClientContact’s home or personal email. */
		email2?: string;
		/** Additional email address. */
		email3?: string;
		/** External identifier for the record, used for migrations and back-office Integration. */
		externalID?: string;
		/** ClientContact’s primary (work) fax number. */
		fax?: string;
		/** Additional fax number. Typically used for the contact’s home or personal fax. */
		fax2?: string;
		/** Additional fax number. */
		fax3?: string;
		/** ClientContact’s first name. */
		firstName?: string;
		/** Indicates whether this record is marked as anonymized in the Bullhorn system. */
		isAnonymized?: boolean;
		/** Indicates whether the ClientContact’s location is using Daylight Saving Time. */
		isDayLightSavings?: boolean;
		/** ClientContact’s last name. */
		lastName?: string;
		/** Indicates whether the Contact has chosen not to be included in mass emails through the Bullhorn system. */
		massMailOptOut?: boolean;
		/** ClientContact’s middle name. */
		middleName?: string;
		/** ClientContact’s mobile (cellular) telephone number. */
		mobile?: string;
		/** ClientContact’s full name. Should be a combination of the firstName and lastName fields separated by a space. Notes: If you create a ClientContact with no value in the name field, users will have no way to select that ClientContact in the Bullhorn staffing application. If you create or modify a… */
		name?: string;
		/** ClientContact’s name prefix, for example Dr., Ms, Mr., and so forth. */
		namePrefix?: string;
		/** ClientContact’s name suffix, for example Jr. */
		nameSuffix?: string;
		/** ClientContact’s nickname. */
		nickName?: string;
		/** Number of employees who report to this Contact. */
		numEmployees?: number;
		/** ClientContact’s job title. */
		occupation?: string;
		/** For companies with multiple locations, this field can be used to indicate which office this contact works out of. */
		office?: string;
		/** CorporateUser who is the owner of this Contact record. The default value is user who creates the ClientContact. */
		owner?: {
			id: number;
		};
		/** ClientContact’s pager number. */
		pager?: string;
		/** ClientContact’s primary (work) telephone number. */
		phone?: string;
		/** Alternate phone number. Typically used for the contact’s home phone number. */
		phone2?: string;
		/** Alternate phone number. */
		phone3?: string;
		/** Contact’s preferred method of contact (For example, phone, email, and so forth.) */
		preferredContact?: string;
		/** ClientContact’s secondary (home) address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID). */
		secondaryAddress?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** Indicates whether the ClientContact has granted permission to be sent messages via SMS. Can only set on create calls; updates are not allowed. */
		smsOptIn?: boolean;
		/** Source from which this ClientContact was found. */
		source?: string;
		/** Status of the contact; for example, New Lead, Active, Prospect, and so forth. Possible values can be configured using field maps. */
		status?: string;
		/** Indicates the number of hours by which the ClientContact’s time zone differs from Eastern Standard Time. For example, Pacific Standard Time is -3, three hours earlier than Eastern. */
		timeZoneOffsetEST?: number;
		/** Describes the type of ClientContact (for example, Primary, Secondary, Target, Gatekeeper). Possible values can be configured using field maps. */
		type?: string;
		/** ClientContact’s username for logging in to Bullhorn. The default value is _[random number] */
		username?: string;
	};
	'clientContacts.delete': {
		id: number;
	};
	'clientContacts.get': {
		id: number;
		fields: Array<
			| 'id'
			| 'address'
			| 'businessSectors'
			| 'category'
			| 'categories'
			| 'certifications'
			| 'clientCorporation'
			| 'comments'
			| 'dateAdded'
			| 'dateLastModified'
			| 'dateLastVisit'
			| 'description'
			| 'desiredCategories'
			| 'desiredSkills'
			| 'desiredSpecialties'
			| 'division'
			| 'email'
			| 'email2'
			| 'email3'
			| 'externalID'
			| 'fax'
			| 'fax2'
			| 'fax3'
			| 'firstName'
			| 'isAnonymized'
			| 'isDayLightSavings'
			| 'isDeleted'
			| 'lastName'
			| 'leads'
			| 'massMailOptOut'
			| 'middleName'
			| 'mobile'
			| 'name'
			| 'namePrefix'
			| 'nameSuffix'
			| 'nickName'
			| 'numEmployees'
			| 'occupation'
			| 'office'
			| 'owner'
			| 'pager'
			| 'phone'
			| 'phone2'
			| 'phone3'
			| 'preferredContact'
			| 'secondaryAddress'
			| 'secondaryOwners'
			| 'skills'
			| 'smsOptIn'
			| 'source'
			| 'status'
			| 'timeZoneOffsetEST'
			| 'type'
			| 'username'
		>;
	};
	'clientContacts.list': {
		/** Bullhorn Lucene query. Confidential field names are refused. */
		query: string;
		fields: Array<
			| 'id'
			| 'address'
			| 'businessSectors'
			| 'category'
			| 'categories'
			| 'certifications'
			| 'clientCorporation'
			| 'comments'
			| 'dateAdded'
			| 'dateLastModified'
			| 'dateLastVisit'
			| 'description'
			| 'desiredCategories'
			| 'desiredSkills'
			| 'desiredSpecialties'
			| 'division'
			| 'email'
			| 'email2'
			| 'email3'
			| 'externalID'
			| 'fax'
			| 'fax2'
			| 'fax3'
			| 'firstName'
			| 'isAnonymized'
			| 'isDayLightSavings'
			| 'isDeleted'
			| 'lastName'
			| 'leads'
			| 'massMailOptOut'
			| 'middleName'
			| 'mobile'
			| 'name'
			| 'namePrefix'
			| 'nameSuffix'
			| 'nickName'
			| 'numEmployees'
			| 'occupation'
			| 'office'
			| 'owner'
			| 'pager'
			| 'phone'
			| 'phone2'
			| 'phone3'
			| 'preferredContact'
			| 'secondaryAddress'
			| 'secondaryOwners'
			| 'skills'
			| 'smsOptIn'
			| 'source'
			| 'status'
			| 'timeZoneOffsetEST'
			| 'type'
			| 'username'
		>;
		count?: number;
		start?: number;
		sort?: string;
		meta?: 'off' | 'basic' | 'full';
		privateLabelId?: number;
		showEditable?: boolean;
	};
	'clientContacts.update': {
		id: number;
		/** Contact’s address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID) */
		address?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** Contact’s primary Category. The default value is the Other Area(s) category for the user’s private label or the first Category. */
		category?: {
			id: number;
		};
		/** Contact’s certifications. */
		certifications?: string;
		/** ClientCorporation for which the Contact works. */
		clientCorporation?: {
			id: number;
		};
		/** Free-text comments on this Contact. */
		comments?: string;
		/** Date on which this record was created in the Bullhorn system. */
		dateAdded?: number;
		/** Date of ClientContact’s last visit. */
		dateLastVisit?: number;
		/** Large text field for additional information about the contact. */
		description?: string;
		/** Categories that the ClientContact wants Candidates to belong to. */
		desiredCategories?: string;
		/** Skills that the ClientContact wants his or her Candidates to have. */
		desiredSkills?: string;
		/** Specialties that the ClientContact wants his or her Candidates to have. */
		desiredSpecialties?: string;
		/** Department that the Contact is associated with. */
		division?: string;
		/** ClientContact’s primary (work) email address. */
		email?: string;
		/** Additional email address. Typically used for the ClientContact’s home or personal email. */
		email2?: string;
		/** Additional email address. */
		email3?: string;
		/** External identifier for the record, used for migrations and back-office Integration. */
		externalID?: string;
		/** ClientContact’s primary (work) fax number. */
		fax?: string;
		/** Additional fax number. Typically used for the contact’s home or personal fax. */
		fax2?: string;
		/** Additional fax number. */
		fax3?: string;
		/** ClientContact’s first name. */
		firstName?: string;
		/** Indicates whether this record is marked as anonymized in the Bullhorn system. */
		isAnonymized?: boolean;
		/** Indicates whether the ClientContact’s location is using Daylight Saving Time. */
		isDayLightSavings?: boolean;
		/** ClientContact’s last name. */
		lastName?: string;
		/** Indicates whether the Contact has chosen not to be included in mass emails through the Bullhorn system. */
		massMailOptOut?: boolean;
		/** ClientContact’s middle name. */
		middleName?: string;
		/** ClientContact’s mobile (cellular) telephone number. */
		mobile?: string;
		/** ClientContact’s full name. Should be a combination of the firstName and lastName fields separated by a space. Notes: If you create a ClientContact with no value in the name field, users will have no way to select that ClientContact in the Bullhorn staffing application. If you create or modify a… */
		name?: string;
		/** ClientContact’s name prefix, for example Dr., Ms, Mr., and so forth. */
		namePrefix?: string;
		/** ClientContact’s name suffix, for example Jr. */
		nameSuffix?: string;
		/** ClientContact’s nickname. */
		nickName?: string;
		/** Number of employees who report to this Contact. */
		numEmployees?: number;
		/** ClientContact’s job title. */
		occupation?: string;
		/** For companies with multiple locations, this field can be used to indicate which office this contact works out of. */
		office?: string;
		/** CorporateUser who is the owner of this Contact record. The default value is user who creates the ClientContact. */
		owner?: {
			id: number;
		};
		/** ClientContact’s pager number. */
		pager?: string;
		/** ClientContact’s primary (work) telephone number. */
		phone?: string;
		/** Alternate phone number. Typically used for the contact’s home phone number. */
		phone2?: string;
		/** Alternate phone number. */
		phone3?: string;
		/** Contact’s preferred method of contact (For example, phone, email, and so forth.) */
		preferredContact?: string;
		/** ClientContact’s secondary (home) address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID). */
		secondaryAddress?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** Indicates whether the ClientContact has granted permission to be sent messages via SMS. Can only set on create calls; updates are not allowed. */
		smsOptIn?: boolean;
		/** Source from which this ClientContact was found. */
		source?: string;
		/** Status of the contact; for example, New Lead, Active, Prospect, and so forth. Possible values can be configured using field maps. */
		status?: string;
		/** Indicates the number of hours by which the ClientContact’s time zone differs from Eastern Standard Time. For example, Pacific Standard Time is -3, three hours earlier than Eastern. */
		timeZoneOffsetEST?: number;
		/** Describes the type of ClientContact (for example, Primary, Secondary, Target, Gatekeeper). Possible values can be configured using field maps. */
		type?: string;
		/** ClientContact’s username for logging in to Bullhorn. The default value is _[random number] */
		username?: string;
	};
	'clientCorporations.create': {
		/** ClientCorporation’s main address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID) */
		address?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** ClientCorporation’s annual revenue in millions of U.S. dollars. */
		annualRevenue?: number;
		/** Name of the person to whom bills should be sent. */
		billingContact?: string;
		/** Frequency with which bills should be sent to the ClientCorporation: for example, Weekly, Bi-Weekly, Semi-Monthly, Monthly. */
		billingFrequency?: string;
		/** Phone number of the billing contact person. */
		billingPhone?: string;
		/** Comma-separated list of BusinessSectors in which the ClientCorporation operates. See field map data for a list of possible values. */
		businessSectorList?: string;
		/** Text description of the company. */
		companyDescription?: string;
		/** Company’s website URL. May use http:// but not required. */
		companyURL?: string;
		/** Company’s major competitors. */
		competitors?: string;
		/** Text description of the corporate culture. */
		culture?: string;
		/** Date on which the ClientCorporation was founded. */
		dateFounded?: number;
		/** Department in the ClientCorporation that has primary responsibility for this client (for example, a regional office). Default value is primary department of user who adds the ClientCorporation. */
		department?: {
			id: number;
		};
		/** External identifier for the record, used for migrations and back-office Integration. */
		externalID?: string;
		/** Fee, expressed as a percentage, that this ClientCorporation will pay for each Placement. */
		feeArrangement?: number;
		/** Current funding status of the ClientCorporation. */
		funding?: string;
		/** Comma-separated list of industries in which the company operates. See field map data for the list used by a particular company. */
		industryList?: string;
		/** Configurable field to be passed to a back-office system to indicate how to group invoices for this company (Per Placement, Per Billing Contact, and so forth.) */
		invoiceFormat?: string;
		/** Name of the company. */
		name?: string;
		/** Free text field for entering any comments or notes about the company. */
		notes?: string;
		/** Total number of people employed by the company. */
		numEmployees?: number;
		/** Total number of offices for the ClientCorporation. */
		numOffices?: number;
		/** Status of the ClientCorporation’s current ownership (for example, Public, Private). */
		ownerShip?: string;
		/** ClientCorporation that is a parent of this one. */
		parentClientCorporation?: {
			id: number;
		};
		/** Main phone number for the ClientCorporation. */
		phone?: string;
		/** Estimated annual revenue in millions for the company. */
		revenue?: string;
		/** Status of the business relationship with this company; for example, Prospect, Active, and so forth. */
		status?: string;
		/** Tax rate for the company expressed in percentage: for example, 28%. Passed to a back-office system if applicable. */
		taxRate?: number;
		/** Stock market ticker symbol for the company. */
		tickerSymbol?: string;
		/** Day of the week on which the work week starts for this company. 1=Sunday, 2=Monday, and so forth. */
		workWeekStart?: number;
	};
	'clientCorporations.get': {
		id: number;
		fields: Array<
			| 'id'
			| 'address'
			| 'annualRevenue'
			| 'billingContact'
			| 'billingFrequency'
			| 'billingPhone'
			| 'businessSectorList'
			| 'childClientCorporations'
			| 'clientCorporationCertifications'
			| 'clientContacts'
			| 'companyDescription'
			| 'companyURL'
			| 'competitors'
			| 'culture'
			| 'dateAdded'
			| 'dateFounded'
			| 'dateLastModified'
			| 'department'
			| 'externalID'
			| 'feeArrangement'
			| 'funding'
			| 'industryList'
			| 'invoiceFormat'
			| 'invoiceGroups'
			| 'invoices'
			| 'leads'
			| 'name'
			| 'notes'
			| 'numEmployees'
			| 'numOffices'
			| 'owners'
			| 'ownerShip'
			| 'parentClientCorporation'
			| 'phone'
			| 'rateCards'
			| 'revenue'
			| 'requirements'
			| 'status'
			| 'taxRate'
			| 'tickerSymbol'
			| 'workWeekStart'
		>;
	};
	'clientCorporations.list': {
		/** Bullhorn Lucene query. Confidential field names are refused. */
		query: string;
		fields: Array<
			| 'id'
			| 'address'
			| 'annualRevenue'
			| 'billingContact'
			| 'billingFrequency'
			| 'billingPhone'
			| 'businessSectorList'
			| 'childClientCorporations'
			| 'clientCorporationCertifications'
			| 'clientContacts'
			| 'companyDescription'
			| 'companyURL'
			| 'competitors'
			| 'culture'
			| 'dateAdded'
			| 'dateFounded'
			| 'dateLastModified'
			| 'department'
			| 'externalID'
			| 'feeArrangement'
			| 'funding'
			| 'industryList'
			| 'invoiceFormat'
			| 'invoiceGroups'
			| 'invoices'
			| 'leads'
			| 'name'
			| 'notes'
			| 'numEmployees'
			| 'numOffices'
			| 'owners'
			| 'ownerShip'
			| 'parentClientCorporation'
			| 'phone'
			| 'rateCards'
			| 'revenue'
			| 'requirements'
			| 'status'
			| 'taxRate'
			| 'tickerSymbol'
			| 'workWeekStart'
		>;
		count?: number;
		start?: number;
		sort?: string;
		meta?: 'off' | 'basic' | 'full';
		privateLabelId?: number;
		showEditable?: boolean;
	};
	'clientCorporations.update': {
		id: number;
		/** ClientCorporation’s main address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID) */
		address?: {
			address1?: string;
			address2?: string;
			city?: string;
			state?: string;
			zip?: string;
			countryID?: number;
		};
		/** ClientCorporation’s annual revenue in millions of U.S. dollars. */
		annualRevenue?: number;
		/** Name of the person to whom bills should be sent. */
		billingContact?: string;
		/** Frequency with which bills should be sent to the ClientCorporation: for example, Weekly, Bi-Weekly, Semi-Monthly, Monthly. */
		billingFrequency?: string;
		/** Phone number of the billing contact person. */
		billingPhone?: string;
		/** Comma-separated list of BusinessSectors in which the ClientCorporation operates. See field map data for a list of possible values. */
		businessSectorList?: string;
		/** Text description of the company. */
		companyDescription?: string;
		/** Company’s website URL. May use http:// but not required. */
		companyURL?: string;
		/** Company’s major competitors. */
		competitors?: string;
		/** Text description of the corporate culture. */
		culture?: string;
		/** Date on which the ClientCorporation was founded. */
		dateFounded?: number;
		/** Department in the ClientCorporation that has primary responsibility for this client (for example, a regional office). Default value is primary department of user who adds the ClientCorporation. */
		department?: {
			id: number;
		};
		/** External identifier for the record, used for migrations and back-office Integration. */
		externalID?: string;
		/** Fee, expressed as a percentage, that this ClientCorporation will pay for each Placement. */
		feeArrangement?: number;
		/** Current funding status of the ClientCorporation. */
		funding?: string;
		/** Comma-separated list of industries in which the company operates. See field map data for the list used by a particular company. */
		industryList?: string;
		/** Configurable field to be passed to a back-office system to indicate how to group invoices for this company (Per Placement, Per Billing Contact, and so forth.) */
		invoiceFormat?: string;
		/** Name of the company. */
		name?: string;
		/** Free text field for entering any comments or notes about the company. */
		notes?: string;
		/** Total number of people employed by the company. */
		numEmployees?: number;
		/** Total number of offices for the ClientCorporation. */
		numOffices?: number;
		/** Status of the ClientCorporation’s current ownership (for example, Public, Private). */
		ownerShip?: string;
		/** ClientCorporation that is a parent of this one. */
		parentClientCorporation?: {
			id: number;
		};
		/** Main phone number for the ClientCorporation. */
		phone?: string;
		/** Estimated annual revenue in millions for the company. */
		revenue?: string;
		/** Status of the business relationship with this company; for example, Prospect, Active, and so forth. */
		status?: string;
		/** Tax rate for the company expressed in percentage: for example, 28%. Passed to a back-office system if applicable. */
		taxRate?: number;
		/** Stock market ticker symbol for the company. */
		tickerSymbol?: string;
		/** Day of the week on which the work week starts for this company. 1=Sunday, 2=Monday, and so forth. */
		workWeekStart?: number;
	};
	'jobOrders.create': {
		/** Text description of benefits offered with the JobOrder. */
		benefits?: string;
		/** Id of the client bill rate category. */
		billRateCategoryID?: number;
		/** BillingProfile that defines the billing instructions (invoice destination, delivery method, invoice terms, email recipients) to be applied when Placements are created from this JobOrder. Default fields: id */
		billingProfile?: {
			id: number;
		};
		/** Text description of the bonus package offered with the JobOrder. */
		bonusPackage?: string;
		/** Code representing the corporate branch where the JobOrder is located. */
		branchCode?: string;
		/** List of Certifications that a Candidate should have. */
		certificationList?: string;
		/** Amount to be billed to the client for the JobOrder when it is filled. */
		clientBillRate?: number;
		/** ClientContact associated with the JobOrder. */
		clientContact?: {
			id: number;
		};
		/** Hiring company associated with the JobOrder. */
		clientCorporation?: {
			id: number;
		};
		/** Name of the cost center associated with the JobOrder. This cost center flows to the placement record and drives invoice grouping. Placements with the same cost center for the same client will be grouped together. */
		costCenter?: string;
		/** Date when this record was created in the Bullhorn system. */
		dateAdded?: number;
		/** Date when the JobOrder was marked as closed. */
		dateClosed?: number;
		/** Date when the JobOrder will end (if applicable). */
		dateEnd?: number;
		/** Date when the JobOrder was last exported. */
		dateLastExported?: number;
		/** List of educational degrees required for the JobOrder. */
		degreeList?: string;
		/** Text description of the JobOrder. */
		description?: string;
		/** Expected duration the JobOrder. For a permanent position, this is null. */
		durationWeeks?: number;
		/** Required degree for the JobOrder. */
		educationDegree?: string;
		/** Type of employment offered: for example, contract, permanent, and so forth. Determines which of the five JobOrder types is used. */
		employmentType?: string;
		/** Category exposed on public JobOrder postings to the web. */
		externalCategoryID?: number;
		/** Used for migrations or for the JobOrder’s external/back-office identification number. */
		externalID?: string;
		/** Fee, expressed as a percentage, that will be paid by the ClientCorporation when the JobOrder is filled. */
		feeArrangement?: number;
		/** Hiring company’s hours of operation. */
		hoursOfOperation?: string;
		/** Number of hours per week that the employee will work. */
		hoursPerWeek?: number;
		/** Indicates whether a ClientContact can modify the JobOrder via the Bullhorn system. */
		isClientEditable?: boolean;
		/** Indicates whether applicants are required to Interview for the JobOrder. */
		isInterviewRequired?: boolean;
		/** Indicates whether the JobOrder was published through Jobcast. */
		isJobcastPublished?: boolean;
		/** Indicates whether the JobOrder is open. */
		isOpen?: boolean;
		/** Controls whether a JobOrder appears on the Bullhorn job board (if in use). Only 3 values allows, -1, 0, 1. */
		isPublic?: number;
		/** Indicates whether the JobOrder is work from home. */
		isWorkFromHome?: boolean;
		/** List of job boards on which the JobOrder has been posted. */
		jobBoardList?: string;
		/** JobOrderRateCardID */
		jobOrderRateCardID?: number;
		/** Job Posting URL */
		jobPostingURL?: string;
		/** Location sourced from the associated ClientCorporation record by way of the Location entity. */
		location?: {
			id: number;
		};
		markUpPercentage?: number;
		/** Number of openings to be filled for the JobOrder. */
		numOpenings?: number;
		/** Location requirements; for example, on-site, off-site, no preference. */
		onSite?: string;
		/** Opportunity associated with the JobOrder. */
		opportunity?: {
			id: number;
		};
		/** Text description of the stock options package offered with the JobOrder. */
		optionsPackage?: string;
		/** CorporateUser who owns the JobOrder. The default value is the user who creates the JobOrder. The field name in ATS for owner is listed in field maps as userID. */
		owner?: {
			id: number;
		};
		/** Description of the JobOrder for use on public job boards. */
		publicDescription?: string;
		/** Published ZIP code of the job location. */
		publishedZip?: string;
		/** Text description of the reason the JobOrder was closed, if applicable. */
		reasonClosed?: string;
		/** Name and/or title of the person the JobOrder will report to. */
		reportTo?: string;
		/** ClientContact the JobOrder reports to. */
		reportToClientContact?: {
			id: number;
		};
		/** CorporateUser to whom submissions should be sent. */
		responseUser?: {
			id: number;
		};
		/** Salary offered for the JobOrder. */
		salary?: number;
		/** Salary unit represented by the range (for example, per hour, yearly). */
		salaryUnit?: string;
		/** Screener Questions Ready */
		screenerQuestionsStatus?: number;
		/** Shift */
		shift?: {
			id: number;
		};
		/** Comma-separated list of skills the applicants should have. */
		skillList?: string;
		/** Source of the JobOrder. */
		source?: string;
		/** Desired start date for the position. The default value is 12 AM on day record is added. */
		startDate?: number;
		/** Current status of the Job Order. Examples: Accepting Candidates, Currently Interviewing, Covered, Offer Out, Placed */
		status?: string;
		/** Rate (percentage) at which the person hired for the JobOrder will be taxed. */
		taxRate?: number;
		/** Tax Status, for example, 1099, W-2, and so forth. */
		taxStatus?: string;
		/** Time And Labor Enabled Date */
		timeAndLaborEnabledDate?: number;
		/** Job title. */
		title?: string;
		/** Text description of the amount of travel required for the JobOrder. */
		travelRequirements?: string;
		/** Job type, for example, Cold, Cool, Medium, Warm, Hot. Stored in DB as Integer with display values configured in field maps. */
		type?: number;
		/** Indicates whether the hiring company will provide relocation assistance. */
		willRelocate?: boolean;
		willRelocateInt?: number;
		/** Indicates whether the hiring company is willing to sponsor an employee on a work visa. */
		willSponsor?: boolean;
		/** WorkersCompensationRate entity associated with the JobOrder. */
		workersCompRate?: {
			id: number;
		};
		/** Number of years of experience required for the JobOrder. */
		yearsRequired?: number;
	};
	'jobOrders.delete': {
		id: number;
	};
	'jobOrders.get': {
		id: number;
		fields: Array<
			| 'id'
			| 'appointments'
			| 'approvedPlacements'
			| 'assignedUsers'
			| 'benefits'
			| 'billRateCategoryID'
			| 'billingProfile'
			| 'bonusPackage'
			| 'branch'
			| 'branchCode'
			| 'businessSectors'
			| 'categories'
			| 'certificationGroups'
			| 'certificationList'
			| 'certifications'
			| 'clientBillRate'
			| 'clientContact'
			| 'clientCorporation'
			| 'clientCorporationLine'
			| 'costCenter'
			| 'dateAdded'
			| 'dateClosed'
			| 'dateEnd'
			| 'dateLastExported'
			| 'dateLastModified'
			| 'dateLastPublished'
			| 'degreeList'
			| 'description'
			| 'durationWeeks'
			| 'educationDegree'
			| 'employmentType'
			| 'externalCategoryID'
			| 'externalID'
			| 'feeArrangement'
			| 'fileAttachments'
			| 'hoursOfOperation'
			| 'hoursPerWeek'
			| 'interviews'
			| 'isClientEditable'
			| 'isDeleted'
			| 'isInterviewRequired'
			| 'isJobcastPublished'
			| 'isOpen'
			| 'isPublic'
			| 'isWorkFromHome'
			| 'jobBoardList'
			| 'jobCode'
			| 'jobOrderIntegrations'
			| 'jobOrderRateCardID'
			| 'jobOrderScreenerQuestions'
			| 'jobPostingURL'
			| 'jobShifts'
			| 'location'
			| 'markUpPercentage'
			| 'notes'
			| 'numOpenings'
			| 'onSite'
			| 'opportunity'
			| 'optionsPackage'
			| 'owner'
			| 'placements'
			| 'publicDescription'
			| 'publishedCategory'
			| 'publishedZip'
			| 'reasonClosed'
			| 'reportTo'
			| 'reportToClientContact'
			| 'responseUser'
			| 'salary'
			| 'salaryUnit'
			| 'screenerQuestionsStatus'
			| 'sendouts'
			| 'shift'
			| 'shifts'
			| 'skillList'
			| 'skills'
			| 'source'
			| 'specialties'
			| 'startDate'
			| 'status'
			| 'submissions'
			| 'tasks'
			| 'taxRate'
			| 'taxStatus'
			| 'tearsheets'
			| 'timeAndLaborEnabledDate'
			| 'timeUnits'
			| 'title'
			| 'travelRequirements'
			| 'type'
			| 'usersAssigned'
			| 'webResponses'
			| 'willRelocate'
			| 'willRelocateInt'
			| 'willSponsor'
			| 'workersCompRate'
			| 'yearsRequired'
		>;
	};
	'jobOrders.list': {
		/** Bullhorn Lucene query. Confidential field names are refused. */
		query: string;
		fields: Array<
			| 'id'
			| 'appointments'
			| 'approvedPlacements'
			| 'assignedUsers'
			| 'benefits'
			| 'billRateCategoryID'
			| 'billingProfile'
			| 'bonusPackage'
			| 'branch'
			| 'branchCode'
			| 'businessSectors'
			| 'categories'
			| 'certificationGroups'
			| 'certificationList'
			| 'certifications'
			| 'clientBillRate'
			| 'clientContact'
			| 'clientCorporation'
			| 'clientCorporationLine'
			| 'costCenter'
			| 'dateAdded'
			| 'dateClosed'
			| 'dateEnd'
			| 'dateLastExported'
			| 'dateLastModified'
			| 'dateLastPublished'
			| 'degreeList'
			| 'description'
			| 'durationWeeks'
			| 'educationDegree'
			| 'employmentType'
			| 'externalCategoryID'
			| 'externalID'
			| 'feeArrangement'
			| 'fileAttachments'
			| 'hoursOfOperation'
			| 'hoursPerWeek'
			| 'interviews'
			| 'isClientEditable'
			| 'isDeleted'
			| 'isInterviewRequired'
			| 'isJobcastPublished'
			| 'isOpen'
			| 'isPublic'
			| 'isWorkFromHome'
			| 'jobBoardList'
			| 'jobCode'
			| 'jobOrderIntegrations'
			| 'jobOrderRateCardID'
			| 'jobOrderScreenerQuestions'
			| 'jobPostingURL'
			| 'jobShifts'
			| 'location'
			| 'markUpPercentage'
			| 'notes'
			| 'numOpenings'
			| 'onSite'
			| 'opportunity'
			| 'optionsPackage'
			| 'owner'
			| 'placements'
			| 'publicDescription'
			| 'publishedCategory'
			| 'publishedZip'
			| 'reasonClosed'
			| 'reportTo'
			| 'reportToClientContact'
			| 'responseUser'
			| 'salary'
			| 'salaryUnit'
			| 'screenerQuestionsStatus'
			| 'sendouts'
			| 'shift'
			| 'shifts'
			| 'skillList'
			| 'skills'
			| 'source'
			| 'specialties'
			| 'startDate'
			| 'status'
			| 'submissions'
			| 'tasks'
			| 'taxRate'
			| 'taxStatus'
			| 'tearsheets'
			| 'timeAndLaborEnabledDate'
			| 'timeUnits'
			| 'title'
			| 'travelRequirements'
			| 'type'
			| 'usersAssigned'
			| 'webResponses'
			| 'willRelocate'
			| 'willRelocateInt'
			| 'willSponsor'
			| 'workersCompRate'
			| 'yearsRequired'
		>;
		count?: number;
		start?: number;
		sort?: string;
		meta?: 'off' | 'basic' | 'full';
		privateLabelId?: number;
		showEditable?: boolean;
	};
	'jobOrders.update': {
		id: number;
		/** Text description of benefits offered with the JobOrder. */
		benefits?: string;
		/** Id of the client bill rate category. */
		billRateCategoryID?: number;
		/** BillingProfile that defines the billing instructions (invoice destination, delivery method, invoice terms, email recipients) to be applied when Placements are created from this JobOrder. Default fields: id */
		billingProfile?: {
			id: number;
		};
		/** Text description of the bonus package offered with the JobOrder. */
		bonusPackage?: string;
		/** Code representing the corporate branch where the JobOrder is located. */
		branchCode?: string;
		/** List of Certifications that a Candidate should have. */
		certificationList?: string;
		/** Amount to be billed to the client for the JobOrder when it is filled. */
		clientBillRate?: number;
		/** ClientContact associated with the JobOrder. */
		clientContact?: {
			id: number;
		};
		/** Hiring company associated with the JobOrder. */
		clientCorporation?: {
			id: number;
		};
		/** Name of the cost center associated with the JobOrder. This cost center flows to the placement record and drives invoice grouping. Placements with the same cost center for the same client will be grouped together. */
		costCenter?: string;
		/** Date when this record was created in the Bullhorn system. */
		dateAdded?: number;
		/** Date when the JobOrder was marked as closed. */
		dateClosed?: number;
		/** Date when the JobOrder will end (if applicable). */
		dateEnd?: number;
		/** Date when the JobOrder was last exported. */
		dateLastExported?: number;
		/** List of educational degrees required for the JobOrder. */
		degreeList?: string;
		/** Text description of the JobOrder. */
		description?: string;
		/** Expected duration the JobOrder. For a permanent position, this is null. */
		durationWeeks?: number;
		/** Required degree for the JobOrder. */
		educationDegree?: string;
		/** Type of employment offered: for example, contract, permanent, and so forth. Determines which of the five JobOrder types is used. */
		employmentType?: string;
		/** Category exposed on public JobOrder postings to the web. */
		externalCategoryID?: number;
		/** Used for migrations or for the JobOrder’s external/back-office identification number. */
		externalID?: string;
		/** Fee, expressed as a percentage, that will be paid by the ClientCorporation when the JobOrder is filled. */
		feeArrangement?: number;
		/** Hiring company’s hours of operation. */
		hoursOfOperation?: string;
		/** Number of hours per week that the employee will work. */
		hoursPerWeek?: number;
		/** Indicates whether a ClientContact can modify the JobOrder via the Bullhorn system. */
		isClientEditable?: boolean;
		/** Indicates whether applicants are required to Interview for the JobOrder. */
		isInterviewRequired?: boolean;
		/** Indicates whether the JobOrder was published through Jobcast. */
		isJobcastPublished?: boolean;
		/** Indicates whether the JobOrder is open. */
		isOpen?: boolean;
		/** Controls whether a JobOrder appears on the Bullhorn job board (if in use). Only 3 values allows, -1, 0, 1. */
		isPublic?: number;
		/** Indicates whether the JobOrder is work from home. */
		isWorkFromHome?: boolean;
		/** List of job boards on which the JobOrder has been posted. */
		jobBoardList?: string;
		/** JobOrderRateCardID */
		jobOrderRateCardID?: number;
		/** Job Posting URL */
		jobPostingURL?: string;
		/** Location sourced from the associated ClientCorporation record by way of the Location entity. */
		location?: {
			id: number;
		};
		markUpPercentage?: number;
		/** Number of openings to be filled for the JobOrder. */
		numOpenings?: number;
		/** Location requirements; for example, on-site, off-site, no preference. */
		onSite?: string;
		/** Opportunity associated with the JobOrder. */
		opportunity?: {
			id: number;
		};
		/** Text description of the stock options package offered with the JobOrder. */
		optionsPackage?: string;
		/** CorporateUser who owns the JobOrder. The default value is the user who creates the JobOrder. The field name in ATS for owner is listed in field maps as userID. */
		owner?: {
			id: number;
		};
		/** Description of the JobOrder for use on public job boards. */
		publicDescription?: string;
		/** Published ZIP code of the job location. */
		publishedZip?: string;
		/** Text description of the reason the JobOrder was closed, if applicable. */
		reasonClosed?: string;
		/** Name and/or title of the person the JobOrder will report to. */
		reportTo?: string;
		/** ClientContact the JobOrder reports to. */
		reportToClientContact?: {
			id: number;
		};
		/** CorporateUser to whom submissions should be sent. */
		responseUser?: {
			id: number;
		};
		/** Salary offered for the JobOrder. */
		salary?: number;
		/** Salary unit represented by the range (for example, per hour, yearly). */
		salaryUnit?: string;
		/** Screener Questions Ready */
		screenerQuestionsStatus?: number;
		/** Shift */
		shift?: {
			id: number;
		};
		/** Comma-separated list of skills the applicants should have. */
		skillList?: string;
		/** Source of the JobOrder. */
		source?: string;
		/** Desired start date for the position. The default value is 12 AM on day record is added. */
		startDate?: number;
		/** Current status of the Job Order. Examples: Accepting Candidates, Currently Interviewing, Covered, Offer Out, Placed */
		status?: string;
		/** Rate (percentage) at which the person hired for the JobOrder will be taxed. */
		taxRate?: number;
		/** Tax Status, for example, 1099, W-2, and so forth. */
		taxStatus?: string;
		/** Time And Labor Enabled Date */
		timeAndLaborEnabledDate?: number;
		/** Job title. */
		title?: string;
		/** Text description of the amount of travel required for the JobOrder. */
		travelRequirements?: string;
		/** Job type, for example, Cold, Cool, Medium, Warm, Hot. Stored in DB as Integer with display values configured in field maps. */
		type?: number;
		/** Indicates whether the hiring company will provide relocation assistance. */
		willRelocate?: boolean;
		willRelocateInt?: number;
		/** Indicates whether the hiring company is willing to sponsor an employee on a work visa. */
		willSponsor?: boolean;
		/** WorkersCompensationRate entity associated with the JobOrder. */
		workersCompRate?: {
			id: number;
		};
		/** Number of years of experience required for the JobOrder. */
		yearsRequired?: number;
	};
	'jobSubmissions.create': {
		/** Bill rate for this JobSubmission. */
		billRate?: number;
		/** Candidate submitted for this job. */
		candidate?: {
			id: number;
		};
		/** Free-text comments on this JobSubmission. */
		comments?: string;
		/** When a new web response is added, set the dateWebResponse field to the current timestamp. When a web response is promoted to a submission, update the dateAdded property to the current timestamp. */
		dateWebResponse?: number;
		/** Placeholder for where the start date of the Placement. This is not automatically updated. */
		endDate?: number;
		/** Indicates whether web responses are hidden. If you do not plan to promote a web response to a submission, set the isHidden field to true. */
		isHidden?: boolean;
		/** JobOrder to which this JobSubmission corresponds. */
		jobOrder?: {
			id: number;
		};
		/** Appointment */
		latestAppointment?: {
			id: number;
		};
		migrateGUID?: string;
		/** Salary for this JobSubmission. */
		salary?: number;
		/** Screening Completed DateTime */
		screeningCompletedDateTime?: number;
		/** Screening Duration */
		screeningDuration?: number;
		/** Screening Feedback Comment */
		screeningFeedbackComment?: string;
		/** Screening Feedback Rating */
		screeningFeedbackRating?: number;
		/** Screening Score */
		screeningScore?: number;
		/** Screening Status */
		screeningStatus?: string;
		/** Screening Summary */
		screeningSummary?: string;
		/** CorporateUser credited with making the submission. The default value is user who created the JobSubmission. */
		sendingUser?: {
			id: number;
		};
		/** Source of the JobSubmission (for example, web, Integer, and so forth.) */
		source?: string;
		/** Placeholder for where the start date of the Placement. This is not automatically updated. */
		startDate?: number;
		/** Status of the JobSubmission (for example, reviewed, accepted, and so forth.). Allowable values are available in the response of the settings/jobResponseStatusList operation. */
		status?: string;
	};
	'jobSubmissions.delete': {
		id: number;
	};
	'jobSubmissions.get': {
		id: number;
		fields: Array<
			| 'id'
			| 'appointments'
			| 'billRate'
			| 'branch'
			| 'candidate'
			| 'comments'
			| 'dateAdded'
			| 'dateLastModified'
			| 'dateWebResponse'
			| 'endDate'
			| 'history'
			| 'isDeleted'
			| 'isHidden'
			| 'jobOrder'
			| 'jobSubmissionCertificationRequirements'
			| 'jobSubmissionIntegrations'
			| 'latestAppointment'
			| 'migrateGUID'
			| 'owners'
			| 'salary'
			| 'screeningCompletedDateTime'
			| 'screeningDuration'
			| 'screeningFeedbackComment'
			| 'screeningFeedbackRating'
			| 'screeningScore'
			| 'screeningStatus'
			| 'screeningSummary'
			| 'sendingUser'
			| 'source'
			| 'startDate'
			| 'status'
			| 'tasks'
		>;
	};
	'jobSubmissions.list': {
		/** Bullhorn JPQL filter. */
		where: string;
		fields: Array<
			| 'id'
			| 'appointments'
			| 'billRate'
			| 'branch'
			| 'candidate'
			| 'comments'
			| 'dateAdded'
			| 'dateLastModified'
			| 'dateWebResponse'
			| 'endDate'
			| 'history'
			| 'isDeleted'
			| 'isHidden'
			| 'jobOrder'
			| 'jobSubmissionCertificationRequirements'
			| 'jobSubmissionIntegrations'
			| 'latestAppointment'
			| 'migrateGUID'
			| 'owners'
			| 'salary'
			| 'screeningCompletedDateTime'
			| 'screeningDuration'
			| 'screeningFeedbackComment'
			| 'screeningFeedbackRating'
			| 'screeningScore'
			| 'screeningStatus'
			| 'screeningSummary'
			| 'sendingUser'
			| 'source'
			| 'startDate'
			| 'status'
			| 'tasks'
		>;
		count?: number;
		start?: number;
		orderBy?: string;
		meta?: 'off' | 'basic' | 'full';
		privateLabelId?: number;
		showEditable?: boolean;
	};
	'jobSubmissions.update': {
		id: number;
		/** Bill rate for this JobSubmission. */
		billRate?: number;
		/** Candidate submitted for this job. */
		candidate?: {
			id: number;
		};
		/** Free-text comments on this JobSubmission. */
		comments?: string;
		/** When a new web response is added, set the dateWebResponse field to the current timestamp. When a web response is promoted to a submission, update the dateAdded property to the current timestamp. */
		dateWebResponse?: number;
		/** Placeholder for where the start date of the Placement. This is not automatically updated. */
		endDate?: number;
		/** Indicates whether web responses are hidden. If you do not plan to promote a web response to a submission, set the isHidden field to true. */
		isHidden?: boolean;
		/** JobOrder to which this JobSubmission corresponds. */
		jobOrder?: {
			id: number;
		};
		/** Appointment */
		latestAppointment?: {
			id: number;
		};
		migrateGUID?: string;
		/** Salary for this JobSubmission. */
		salary?: number;
		/** Screening Completed DateTime */
		screeningCompletedDateTime?: number;
		/** Screening Duration */
		screeningDuration?: number;
		/** Screening Feedback Comment */
		screeningFeedbackComment?: string;
		/** Screening Feedback Rating */
		screeningFeedbackRating?: number;
		/** Screening Score */
		screeningScore?: number;
		/** Screening Status */
		screeningStatus?: string;
		/** Screening Summary */
		screeningSummary?: string;
		/** CorporateUser credited with making the submission. The default value is user who created the JobSubmission. */
		sendingUser?: {
			id: number;
		};
		/** Source of the JobSubmission (for example, web, Integer, and so forth.) */
		source?: string;
		/** Placeholder for where the start date of the Placement. This is not automatically updated. */
		startDate?: number;
		/** Status of the JobSubmission (for example, reviewed, accepted, and so forth.). Allowable values are available in the response of the settings/jobResponseStatusList operation. */
		status?: string;
	};
	'notes.create': {
		/** Action type associated with Note. The list of values is configured in the private label attribute called commentActionList. */
		action?: string;
		/** Person who created the Note. The default value is user who creates the Note. */
		commentingPerson?: {
			id: number;
		};
		/** Text of this Note. */
		comments?: string;
		/** Date on which this record was created in the Bullhorn system. */
		dateAdded?: number;
		/** External identifier for the record, used for integrations with external datasources or custom imports. */
		externalID?: string;
		/** Primary JobOrder associated with this Note. */
		jobOrder?: {
			id: number;
		};
		/** LinkedInID associated with this Note. */
		linkedInID?: string;
		/** Unused. */
		migrateGUID?: string;
		/** Number of minutes spent on actions associated with this note, if applicable. */
		minutesSpent?: number;
		/** Person with whom this Note is associated. */
		personReference?: {
			id: number;
		};
		/** Primary department name associated with the owner of this Note. */
		primaryDepartmentName?: string;
		/** Time at which a record was added to the database. */
		truestDateAdded?: number;
	};
	'notes.delete': {
		id: number;
	};
	'notes.get': {
		id: number;
		fields: Array<
			| 'id'
			| 'action'
			| 'candidates'
			| 'clientContacts'
			| 'commentingPerson'
			| 'comments'
			| 'corporateUsers'
			| 'dateAdded'
			| 'dateLastModified'
			| 'entities'
			| 'externalID'
			| 'isDeleted'
			| 'jobOrder'
			| 'jobOrders'
			| 'jobShifts'
			| 'leads'
			| 'linkedInID'
			| 'migrateGUID'
			| 'minutesSpent'
			| 'opportunities'
			| 'people'
			| 'personReference'
			| 'placements'
			| 'primaryDepartmentName'
			| 'truestDateAdded'
		>;
	};
	'notes.list': {
		/** Bullhorn Lucene query. Confidential field names are refused. */
		query: string;
		fields: Array<
			| 'id'
			| 'action'
			| 'candidates'
			| 'clientContacts'
			| 'commentingPerson'
			| 'comments'
			| 'corporateUsers'
			| 'dateAdded'
			| 'dateLastModified'
			| 'entities'
			| 'externalID'
			| 'isDeleted'
			| 'jobOrder'
			| 'jobOrders'
			| 'jobShifts'
			| 'leads'
			| 'linkedInID'
			| 'migrateGUID'
			| 'minutesSpent'
			| 'opportunities'
			| 'people'
			| 'personReference'
			| 'placements'
			| 'primaryDepartmentName'
			| 'truestDateAdded'
		>;
		count?: number;
		start?: number;
		sort?: string;
		meta?: 'off' | 'basic' | 'full';
		privateLabelId?: number;
		showEditable?: boolean;
	};
	'notes.update': {
		id: number;
		/** Action type associated with Note. The list of values is configured in the private label attribute called commentActionList. */
		action?: string;
		/** Person who created the Note. The default value is user who creates the Note. */
		commentingPerson?: {
			id: number;
		};
		/** Text of this Note. */
		comments?: string;
		/** Date on which this record was created in the Bullhorn system. */
		dateAdded?: number;
		/** External identifier for the record, used for integrations with external datasources or custom imports. */
		externalID?: string;
		/** Primary JobOrder associated with this Note. */
		jobOrder?: {
			id: number;
		};
		/** LinkedInID associated with this Note. */
		linkedInID?: string;
		/** Unused. */
		migrateGUID?: string;
		/** Number of minutes spent on actions associated with this note, if applicable. */
		minutesSpent?: number;
		/** Person with whom this Note is associated. */
		personReference?: {
			id: number;
		};
		/** Primary department name associated with the owner of this Note. */
		primaryDepartmentName?: string;
		/** Time at which a record was added to the database. */
		truestDateAdded?: number;
	};
	'placements.create': {
		/** Number of change requests with a status of approved. */
		approvedChangeRequests?: number;
		/** ClientContact who can approve the timecard, if used. Included fields are id, firstName, lastName. */
		approvingClientContact?: {
			id: number;
		};
		/** Another ClientContact who can approve the timecard, if used. Included fields are: id, firstName, lastName */
		backupApprovingClientContact?: {
			id: number;
		};
		/** Indicates the benefits group that is selected for this placement. */
		benefitGroup?: string;
		/** ClientContact in charge of processing bills for this Placement. */
		billingClientContact?: {
			id: number;
		};
		/** Frequency with which the client company will be billed for this position, initially copied from the associated ClientCorporation record but can be modified on the Placement record. */
		billingFrequency?: string;
		/** BillingProfile that determines billing instructions (invoice destination, delivery method, invoice terms, email recipients) for invoice statements generated from this Placement. Initially copied from the associated JobOrder. Default fields: id */
		billingProfile?: {
			id: number;
		};
		/** Text description of the bonus package for this placement. */
		bonusPackage?: string;
		/** Hourly rate at which the client company will be billed for work done during regular business hours. */
		clientBillRate?: number;
		/** Hourly rate at which the client company will be billed for overtime. */
		clientOvertimeRate?: number;
		/** Score from BH Automation Client Rating Tool. */
		clientRating?: number;
		/** Text field for entering any comments about the Placement. */
		comments?: string;
		/** Text field for Client Cost Center. Drives invoice grouping (placements with the same cost center for the same client will be grouped together). */
		costCenter?: string;
		/** Date when the Candidate will begin work. */
		dateBegin?: number;
		/** Date when a pending change to the client bill rate will take effect. */
		dateClientEffective?: number;
		/** Date when the job will end. For a permanent placement, this is null. */
		dateEnd?: number;
		/** Number of days the Candidate is guaranteed for this job. If the Candidate leaves the job before working this many days, the ClientCompany may not have to pay its fee; see daysProRated. Used for Permanent placements. */
		daysGuaranteed?: number;
		/** Indicates how many days the Candidate must work before the Client Corporation will be expected to pay a prorated portion of the fee. Used for Permanent placements. For example, if daysGuaranteed = 90 and daysProRated = 30, then if the Candidate works 29 days no fee is due, but if the Candidate… */
		daysProRated?: number;
		/** Duration of the job in weeks. You can use this property in addition to dateEnd. */
		durationWeeks?: number;
		/** Type of employee. For example, W2, 1099, Employee, Contractor, and so forth. */
		employeeType?: string;
		/** Indicates Date on which paid employment begins for this placement. Can be different from placement start date. Used for payroll integrations. */
		employmentStartDate?: number;
		/** Number of credentials on requirements of this placement that are expiring within the next 30 days or already expired. */
		expiringCredentials?: number;
		/** Fee (expressed as a decimal) that the company will receive for this placement. */
		fee?: number;
		/** Hours during which the employee will work. */
		hoursOfOperation?: string;
		/** Number of hours per day that the employee will work. */
		hoursPerDay?: number;
		/** Id of the corporate user serving as manager of the housing arrangements, if applicable. */
		housingManagerID?: number;
		/** Status of the Placement Housing, if applicable. */
		housingStatus?: string;
		/** Number of requirements on this placement that are incomplete. */
		incompleteRequirements?: number;
		/** Not supported in this release. Id of the InvoiceGroup object associated with this Placement. */
		invoiceGroupID?: number;
		/** Name of the invoice group associated with this Placement. */
		invoiceGroupName?: string;
		/** Not supported in this release. Id of the Invoice object associated with this Placement. This field is used for Permanent placements since only a single invoice is needed. */
		invoiceID?: number;
		/** Work from Home sourced from the associated JobOrder record. Can be changed if not set on JobOrder. */
		isWorkFromHome?: boolean;
		/** Location sourced from the associated JobOrder record. */
		jobLocation?: {
			id: number;
		};
		/** JobOrder associated with this Placement. Cannot be changed after this record is created. */
		jobOrder?: {
			id: number;
		};
		/** JobSubmission associated with this Placement. */
		jobSubmission?: {
			id: number;
		};
		/** Location sourced from the ClientCorporation record associated to this Placement by way of the Location entity. */
		location?: {
			id: number;
		};
		/** markupPercentage = (clientBillRate - payRate) / payRate. Multiply by 100 to get actual percentage. */
		markUpPercentage?: number;
		/** Number of eStaff onboarding documents that have been received by the Candidate. */
		onboardingDocumentReceivedCount?: number;
		/** Number of eStaff onboarding documents that have been sent and completed by the Candidate. */
		onboardingDocumentSentCount?: number;
		/** Percentage of eStaff onboarding documents that a Candidate has completed. */
		onboardingPercentComplete?: number;
		/** Candidate’s eStaff onboarding status. */
		onboardingStatus?: string;
		/** Text description of the stock options package associated with this Placement. */
		optionsPackage?: string;
		/** Indicates whether the employee is eligible for hours over 40 to automatically be classified as Overtime. 0 = Eligible, 1 = Exempt. */
		otExemption?: number;
		/** Additional hourly fees, if any. */
		otherHourlyFee?: number;
		/** Free text field for comments on additional hourly fees. */
		otherHourlyFeeComments?: string;
		/** overtimeMarkupPercentage = (clientOvertimeRate - overtimeRate) / overtimeRate. Multiply by 100 to get actual percentage. */
		overtimeMarkUpPercentage?: number;
		/** Hourly rate at which the employee will be paid for overtime work. */
		overtimeRate?: number;
		/** CorporateUser who owns the JobOrder. The default value is the user who creates the JobOrder and is also the default owner of Placement records created from this JobOrder. The field name in ATS for owner is listed in field maps as jobUserID. */
		owner?: {
			id: number;
		};
		/** Indicates the frequency with which the placement is paid. Used for payroll integrations. */
		payGroup?: string;
		/** Rate at which the employee will be paid during regular business hours. This may or may not be used depending on the job type. */
		payRate?: number;
		/** Indicates the type of employee for payroll purposes. */
		payrollEmployeeType?: {
			id: number;
		};
		/** Indicates whether the Placement has successfully synced to payroll provider. Used for payroll integrations. */
		payrollSyncStatus?: {
			id: number;
		};
		/** Number of change requests with a status of submitted. */
		pendingChangeRequests?: number;
		/** Indicates a code for the position. Used in payroll integrations. */
		positionCode?: string;
		/** Percentage of the total gross margin that the recruiting manager will receive. */
		recruitingManagerPercentGrossMargin?: number;
		/** Referral fee associated with this Placement, if any. Only used with external Candidate source. */
		referralFee?: number;
		/** Configurable list of fee types associated with the referralFee. Only used with external Candidate source. */
		referralFeeType?: string;
		/** Name/title of the person to whom this position will report. */
		reportTo?: string;
		/** Hourly margin in dollars, calculated using burden and other costs. */
		reportedMargin?: number;
		/** Salary that the employee will receive. This may be either a yearly or hourly salary. See salaryUnit. The default value is 0. */
		salary?: number;
		/** Indicates whether the salary is per year or per hour. */
		salaryUnit?: string;
		/** Percentage of the total gross margin that the sales manager will receive. */
		salesManagerPercentGrossMargin?: number;
		/** Shift associated with this Placement, if applicable. */
		shift?: {
			id: number;
		};
		/** ClientContact who should receive statements associated with this Placement. */
		statementClientContact?: {
			id: number;
		};
		/** Status of the Placement. For example, Approved, Completed, Terminated, and so forth. The default value is “Placed”. */
		status?: string;
		/** Percentage at which this Placement will be taxed. */
		taxRate?: number;
		/** Name of the US State that is the tax state for this Placement. */
		taxState?: string;
		/** If the Placement has a status of “Terminated,” this field indicates the reason for termination. */
		terminationReason?: string;
		/** Day of the week on which the work week begins for this Placement. 1 = Sunday, 2 = Monday, and so forth. */
		workWeekStart?: number;
		/** Umbrella company associated with this Placement. */
		vendorClientCorporation?: {
			id: number;
		};
	};
	'placements.delete': {
		id: number;
	};
	'placements.get': {
		id: number;
		fields: Array<
			| 'id'
			| 'appointments'
			| 'approvedChangeRequests'
			| 'approvingClientContact'
			| 'backupApprovingClientContact'
			| 'benefitGroup'
			| 'billingClientContact'
			| 'billingFrequency'
			| 'billingProfile'
			| 'bonusPackage'
			| 'candidate'
			| 'changeRequests'
			| 'clientBillRate'
			| 'clientOvertimeRate'
			| 'clientRating'
			| 'comments'
			| 'commissions'
			| 'costCenter'
			| 'dateBegin'
			| 'dateClientEffective'
			| 'dateEnd'
			| 'dateLastModified'
			| 'daysGuaranteed'
			| 'daysProRated'
			| 'durationWeeks'
			| 'employeeType'
			| 'employmentStartDate'
			| 'employmentType'
			| 'expiringCredentials'
			| 'fee'
			| 'hoursOfOperation'
			| 'hoursPerDay'
			| 'housingAmenities'
			| 'housingManagerID'
			| 'housingStatus'
			| 'incompleteRequirements'
			| 'invoiceGroupID'
			| 'invoiceGroupName'
			| 'invoiceID'
			| 'invoiceItems'
			| 'isWorkFromHome'
			| 'jobLocation'
			| 'jobOrder'
			| 'jobSubmission'
			| 'lastBteSyncDate'
			| 'location'
			| 'markUpPercentage'
			| 'notes'
			| 'onboardingDocumentReceivedCount'
			| 'onboardingDocumentSentCount'
			| 'onboardingPercentComplete'
			| 'onboardingStatus'
			| 'optionsPackage'
			| 'otExemption'
			| 'otherHourlyFee'
			| 'otherHourlyFeeComments'
			| 'overtimeMarkUpPercentage'
			| 'overtimeRate'
			| 'owner'
			| 'payGroup'
			| 'payRate'
			| 'payrollEmployeeType'
			| 'payrollSyncStatus'
			| 'pendingChangeRequests'
			| 'placementCertifications'
			| 'positionCode'
			| 'recruitingManagerPercentGrossMargin'
			| 'referralFee'
			| 'referralFeeType'
			| 'reportTo'
			| 'reportedMargin'
			| 'salary'
			| 'salaryUnit'
			| 'salesManagerPercentGrossMargin'
			| 'shift'
			| 'statementClientContact'
			| 'status'
			| 'tasks'
			| 'taxRate'
			| 'taxState'
			| 'terminationReason'
			| 'workWeekStart'
			| 'vendorClientCorporation'
		>;
	};
	'placements.list': {
		/** Bullhorn Lucene query. Confidential field names are refused. */
		query: string;
		fields: Array<
			| 'id'
			| 'appointments'
			| 'approvedChangeRequests'
			| 'approvingClientContact'
			| 'backupApprovingClientContact'
			| 'benefitGroup'
			| 'billingClientContact'
			| 'billingFrequency'
			| 'billingProfile'
			| 'bonusPackage'
			| 'candidate'
			| 'changeRequests'
			| 'clientBillRate'
			| 'clientOvertimeRate'
			| 'clientRating'
			| 'comments'
			| 'commissions'
			| 'costCenter'
			| 'dateBegin'
			| 'dateClientEffective'
			| 'dateEnd'
			| 'dateLastModified'
			| 'daysGuaranteed'
			| 'daysProRated'
			| 'durationWeeks'
			| 'employeeType'
			| 'employmentStartDate'
			| 'employmentType'
			| 'expiringCredentials'
			| 'fee'
			| 'hoursOfOperation'
			| 'hoursPerDay'
			| 'housingAmenities'
			| 'housingManagerID'
			| 'housingStatus'
			| 'incompleteRequirements'
			| 'invoiceGroupID'
			| 'invoiceGroupName'
			| 'invoiceID'
			| 'invoiceItems'
			| 'isWorkFromHome'
			| 'jobLocation'
			| 'jobOrder'
			| 'jobSubmission'
			| 'lastBteSyncDate'
			| 'location'
			| 'markUpPercentage'
			| 'notes'
			| 'onboardingDocumentReceivedCount'
			| 'onboardingDocumentSentCount'
			| 'onboardingPercentComplete'
			| 'onboardingStatus'
			| 'optionsPackage'
			| 'otExemption'
			| 'otherHourlyFee'
			| 'otherHourlyFeeComments'
			| 'overtimeMarkUpPercentage'
			| 'overtimeRate'
			| 'owner'
			| 'payGroup'
			| 'payRate'
			| 'payrollEmployeeType'
			| 'payrollSyncStatus'
			| 'pendingChangeRequests'
			| 'placementCertifications'
			| 'positionCode'
			| 'recruitingManagerPercentGrossMargin'
			| 'referralFee'
			| 'referralFeeType'
			| 'reportTo'
			| 'reportedMargin'
			| 'salary'
			| 'salaryUnit'
			| 'salesManagerPercentGrossMargin'
			| 'shift'
			| 'statementClientContact'
			| 'status'
			| 'tasks'
			| 'taxRate'
			| 'taxState'
			| 'terminationReason'
			| 'workWeekStart'
			| 'vendorClientCorporation'
		>;
		count?: number;
		start?: number;
		sort?: string;
		meta?: 'off' | 'basic' | 'full';
		privateLabelId?: number;
		showEditable?: boolean;
	};
	'placements.update': {
		id: number;
		/** Number of change requests with a status of approved. */
		approvedChangeRequests?: number;
		/** ClientContact who can approve the timecard, if used. Included fields are id, firstName, lastName. */
		approvingClientContact?: {
			id: number;
		};
		/** Another ClientContact who can approve the timecard, if used. Included fields are: id, firstName, lastName */
		backupApprovingClientContact?: {
			id: number;
		};
		/** Indicates the benefits group that is selected for this placement. */
		benefitGroup?: string;
		/** ClientContact in charge of processing bills for this Placement. */
		billingClientContact?: {
			id: number;
		};
		/** Frequency with which the client company will be billed for this position, initially copied from the associated ClientCorporation record but can be modified on the Placement record. */
		billingFrequency?: string;
		/** BillingProfile that determines billing instructions (invoice destination, delivery method, invoice terms, email recipients) for invoice statements generated from this Placement. Initially copied from the associated JobOrder. Default fields: id */
		billingProfile?: {
			id: number;
		};
		/** Text description of the bonus package for this placement. */
		bonusPackage?: string;
		/** Hourly rate at which the client company will be billed for work done during regular business hours. */
		clientBillRate?: number;
		/** Hourly rate at which the client company will be billed for overtime. */
		clientOvertimeRate?: number;
		/** Score from BH Automation Client Rating Tool. */
		clientRating?: number;
		/** Text field for entering any comments about the Placement. */
		comments?: string;
		/** Text field for Client Cost Center. Drives invoice grouping (placements with the same cost center for the same client will be grouped together). */
		costCenter?: string;
		/** Date when the Candidate will begin work. */
		dateBegin?: number;
		/** Date when a pending change to the client bill rate will take effect. */
		dateClientEffective?: number;
		/** Date when the job will end. For a permanent placement, this is null. */
		dateEnd?: number;
		/** Number of days the Candidate is guaranteed for this job. If the Candidate leaves the job before working this many days, the ClientCompany may not have to pay its fee; see daysProRated. Used for Permanent placements. */
		daysGuaranteed?: number;
		/** Indicates how many days the Candidate must work before the Client Corporation will be expected to pay a prorated portion of the fee. Used for Permanent placements. For example, if daysGuaranteed = 90 and daysProRated = 30, then if the Candidate works 29 days no fee is due, but if the Candidate… */
		daysProRated?: number;
		/** Duration of the job in weeks. You can use this property in addition to dateEnd. */
		durationWeeks?: number;
		/** Type of employee. For example, W2, 1099, Employee, Contractor, and so forth. */
		employeeType?: string;
		/** Indicates Date on which paid employment begins for this placement. Can be different from placement start date. Used for payroll integrations. */
		employmentStartDate?: number;
		/** Number of credentials on requirements of this placement that are expiring within the next 30 days or already expired. */
		expiringCredentials?: number;
		/** Fee (expressed as a decimal) that the company will receive for this placement. */
		fee?: number;
		/** Hours during which the employee will work. */
		hoursOfOperation?: string;
		/** Number of hours per day that the employee will work. */
		hoursPerDay?: number;
		/** Id of the corporate user serving as manager of the housing arrangements, if applicable. */
		housingManagerID?: number;
		/** Status of the Placement Housing, if applicable. */
		housingStatus?: string;
		/** Number of requirements on this placement that are incomplete. */
		incompleteRequirements?: number;
		/** Not supported in this release. Id of the InvoiceGroup object associated with this Placement. */
		invoiceGroupID?: number;
		/** Name of the invoice group associated with this Placement. */
		invoiceGroupName?: string;
		/** Not supported in this release. Id of the Invoice object associated with this Placement. This field is used for Permanent placements since only a single invoice is needed. */
		invoiceID?: number;
		/** Work from Home sourced from the associated JobOrder record. Can be changed if not set on JobOrder. */
		isWorkFromHome?: boolean;
		/** Location sourced from the associated JobOrder record. */
		jobLocation?: {
			id: number;
		};
		/** JobOrder associated with this Placement. Cannot be changed after this record is created. */
		jobOrder?: {
			id: number;
		};
		/** JobSubmission associated with this Placement. */
		jobSubmission?: {
			id: number;
		};
		/** Location sourced from the ClientCorporation record associated to this Placement by way of the Location entity. */
		location?: {
			id: number;
		};
		/** markupPercentage = (clientBillRate - payRate) / payRate. Multiply by 100 to get actual percentage. */
		markUpPercentage?: number;
		/** Number of eStaff onboarding documents that have been received by the Candidate. */
		onboardingDocumentReceivedCount?: number;
		/** Number of eStaff onboarding documents that have been sent and completed by the Candidate. */
		onboardingDocumentSentCount?: number;
		/** Percentage of eStaff onboarding documents that a Candidate has completed. */
		onboardingPercentComplete?: number;
		/** Candidate’s eStaff onboarding status. */
		onboardingStatus?: string;
		/** Text description of the stock options package associated with this Placement. */
		optionsPackage?: string;
		/** Indicates whether the employee is eligible for hours over 40 to automatically be classified as Overtime. 0 = Eligible, 1 = Exempt. */
		otExemption?: number;
		/** Additional hourly fees, if any. */
		otherHourlyFee?: number;
		/** Free text field for comments on additional hourly fees. */
		otherHourlyFeeComments?: string;
		/** overtimeMarkupPercentage = (clientOvertimeRate - overtimeRate) / overtimeRate. Multiply by 100 to get actual percentage. */
		overtimeMarkUpPercentage?: number;
		/** Hourly rate at which the employee will be paid for overtime work. */
		overtimeRate?: number;
		/** CorporateUser who owns the JobOrder. The default value is the user who creates the JobOrder and is also the default owner of Placement records created from this JobOrder. The field name in ATS for owner is listed in field maps as jobUserID. */
		owner?: {
			id: number;
		};
		/** Indicates the frequency with which the placement is paid. Used for payroll integrations. */
		payGroup?: string;
		/** Rate at which the employee will be paid during regular business hours. This may or may not be used depending on the job type. */
		payRate?: number;
		/** Indicates the type of employee for payroll purposes. */
		payrollEmployeeType?: {
			id: number;
		};
		/** Indicates whether the Placement has successfully synced to payroll provider. Used for payroll integrations. */
		payrollSyncStatus?: {
			id: number;
		};
		/** Number of change requests with a status of submitted. */
		pendingChangeRequests?: number;
		/** Indicates a code for the position. Used in payroll integrations. */
		positionCode?: string;
		/** Percentage of the total gross margin that the recruiting manager will receive. */
		recruitingManagerPercentGrossMargin?: number;
		/** Referral fee associated with this Placement, if any. Only used with external Candidate source. */
		referralFee?: number;
		/** Configurable list of fee types associated with the referralFee. Only used with external Candidate source. */
		referralFeeType?: string;
		/** Name/title of the person to whom this position will report. */
		reportTo?: string;
		/** Hourly margin in dollars, calculated using burden and other costs. */
		reportedMargin?: number;
		/** Salary that the employee will receive. This may be either a yearly or hourly salary. See salaryUnit. The default value is 0. */
		salary?: number;
		/** Indicates whether the salary is per year or per hour. */
		salaryUnit?: string;
		/** Percentage of the total gross margin that the sales manager will receive. */
		salesManagerPercentGrossMargin?: number;
		/** Shift associated with this Placement, if applicable. */
		shift?: {
			id: number;
		};
		/** ClientContact who should receive statements associated with this Placement. */
		statementClientContact?: {
			id: number;
		};
		/** Status of the Placement. For example, Approved, Completed, Terminated, and so forth. The default value is “Placed”. */
		status?: string;
		/** Percentage at which this Placement will be taxed. */
		taxRate?: number;
		/** Name of the US State that is the tax state for this Placement. */
		taxState?: string;
		/** If the Placement has a status of “Terminated,” this field indicates the reason for termination. */
		terminationReason?: string;
		/** Day of the week on which the work week begins for this Placement. 1 = Sunday, 2 = Monday, and so forth. */
		workWeekStart?: number;
		/** Umbrella company associated with this Placement. */
		vendorClientCorporation?: {
			id: number;
		};
	};
};

export type BullhornOperationOutputs = {
	'candidates.create': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'candidates.delete': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'candidates.get': {
		data?: {
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Candidate address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/Candidate?fields=address(countryID) */
			address?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** Set of ClientCorporations blacklisted for this Candidate. */
			blacklistClientCorporations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Ids of BusinessSectors with which Candidate is associated. */
			businessSectors?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Source of the Candidate. */
			candidateSource?: {
				id?: number | null;
			} | null;
			/** Candidate’s primary Category. The default value is the Other Area(s) category for the user’s private label or the first Category.Note: This property refers to the original category assigned to the Candidate. To retrieve or update categories for the Candidate, you should use the categories… */
			category?: {
				id?: number | null;
			} | null;
			/** Categories assigned to Candidate. */
			categories?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Candidate’s certifications. */
			certifications?: string | null;
			/** Score from BH Automation Client Rating Tool. */
			clientRating?: number | null;
			/** Free-text comments on Candidate. */
			comments?: string | null;
			/** Name of company where the Candidate currently works. */
			companyName?: string | null;
			/** Candidate’s personal URL. */
			companyURL?: string | null;
			/** Date on which this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which Candidate will be available to begin work. */
			dateAvailable?: number | null;
			/** Date on which Candidate’s availability will end, if applicable. */
			dateAvailableEnd?: number | null;
			/** Date on which the Candidate’s I9 form will expire. */
			dateI9Expiration?: number | null;
			/** Date of the most recent Note referencing Candidate. */
			dateLastComment?: number | null;
			/** Date the Candidate was last modified. */
			dateLastModified?: number | null;
			/** Date when the Candidate should next be called. */
			dateNextCall?: number | null;
			/** Candidate’s date of birth. */
			dateOfBirth?: number | null;
			/** Lowest per-day rate the Candidate will accept. */
			dayRateLow?: number | null;
			/** List of Candidate’s educational degrees. Field on the edit screen, not the field in People Template. */
			degreeList?: string | null;
			/** Text field, usually used to contain the Candidate’s resume. */
			description?: string | null;
			/** Locations where Candidate would like to work. */
			desiredLocations?: string | null;
			/** Indicates whether Candidate has a disability. Allowable values can be configured using field maps. Default values are U (Unknown), Y (Yes), and N (No). */
			disability?: string | null;
			/** Candidate’s highest level of education. */
			educationDegree?: string | null;
			/** Candidate’s email address. */
			email?: string | null;
			/** Additional email address. */
			email2?: string | null;
			/** Additional email address. */
			email3?: string | null;
			/** Candidate’s employee type: for example 1099 or W2. */
			employeeType?: string | null;
			/** Indicates type of employment the Candidate would prefer: for example, permanent, part-time, and so forth. */
			employmentPreference?: string | null;
			/** Candidate’s ethnicity. */
			ethnicity?: string | null;
			/** Number of years of experience that the Candidate has. */
			experience?: number | null;
			/** Used for records migrated in from other systems; often used for the Candidate’s external/backoffice Id. */
			externalID?: string | null;
			/** Candidate’s fax number. */
			fax?: string | null;
			/** Additional fax number. */
			fax2?: string | null;
			/** Additional fax number. */
			fax3?: string | null;
			/** Number of federal withholdings the Candidate has selected on his or her W-2 tax form. */
			federalAdditionalWitholdingsAmount?: number | null;
			/** Number of federal exemptions the Candidate has indicated on his or her W-2 tax form. */
			federalExemptions?: number | null;
			/** Enter any additional tax you want withheld each pay period. */
			federalExtraWithholdingAmount?: number | null;
			/** Candidate’s federal tax filing status. */
			federalFilingStatus?: string | null;
			/** Candidate’s first name. */
			firstName?: string | null;
			/** Candidate’s gender. Options are U (unknown), M (male), F (female) */
			gender?: string | null;
			/** Indicates whether Candidate’s I-9 form has already been filled out and is on file. */
			i9OnFile?: number | null;
			/** Interviews for Candidate. This field is populated when you create Appointments where Appointment.candidate is this Candidate and Appointment.type is “Interview”. */
			interviews?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether this record is marked as anonymized in the Bullhorn system. */
			isAnonymized?: boolean | null;
			/** Indicates whether this record is marked as deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** Indicates whether Candidate can edit his or her profile information; applicable to Candidate/Client login. */
			isEditable?: boolean | null;
			/** To claim exemption from withholding, set this to Yes. */
			isExempt?: boolean | null;
			/** Candidate’s last name. */
			lastName?: string | null;
			/** Leads associated with this Candidate. */
			leads?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** If person represented by Candidate is also a ClientContact, this field includes the following ClientContact fields: id, _subtype */
			linkedPerson?: {
				id?: number | null;
			} | null;
			/** Number of local withholdings the Candidate has selected on his or her W-2 tax form. */
			localAddtionalWitholdingsAmount?: number | null;
			/** Number of local exemptions Candidate has indicated on his or her W-2 tax form. */
			localExemptions?: number | null;
			/** Candidate’s local tax filing status. */
			localFilingStatus?: string | null;
			/** Candidate’s local tax code (if local taxes apply); not required. */
			localTaxCode?: string | null;
			/** Indicates the current marital status of the candidate. */
			maritalStatus?: string | null;
			/** Indicates whether Candidate has chosen not to be included in mass emails through the Bullhorn system. */
			massMailOptOut?: boolean | null;
			/** Candidate’s middle name. */
			middleName?: string | null;
			/** Candidate’s mobile (cell) telephone number. */
			mobile?: string | null;
			/** Candidate’s full name. If setting firstname or lastname, you must also set this field; it does not populate automatically. */
			name?: string | null;
			/** Candidate’s name prefix, for example Dr., Ms., Mr., and so forth. */
			namePrefix?: string | null;
			/** Candidate’s name suffix, for example Jr. */
			nameSuffix?: string | null;
			/** Candidate’s nickname. */
			nickName?: string | null;
			/** Number of Category objects associated with Candidate. */
			numCategories?: number | null;
			/** Number of CorporateUsers that are listed as owner of Candidate. */
			numOwners?: number | null;
			/** Candidate’s current occupation or job title. */
			occupation?: string | null;
			/** Number of eStaff onboarding documents that have been received by the Candidate. */
			onboardingDocumentReceivedCount?: number | null;
			/** Number of eStaff onboarding documents that have been sent and completed by the Candidate. */
			onboardingDocumentSentCount?: number | null;
			/** Percentage of eStaff onboarding documents that a Candidate has completed. */
			onboardingPercentComplete?: number | null;
			/** Candidate’s eStaff onboarding status. */
			onboardingStatus?: string | null;
			/** If there are other deductions to be claimed (other than standard). */
			otherDeductionsAmount?: number | null;
			/** If you want tax withheld for other income that is expected. */
			otherIncomeAmount?: number | null;
			/** CorporateUser who is the primary owner of Candidate. The default value is user who creates the Candidate. */
			owner?: {
				id?: number | null;
			} | null;
			/** Candidate’s pager number. */
			pager?: string | null;
			/** Configurable field that tracks whether the Candidate’s tax paperwork has been received. */
			paperWorkOnFile?: string | null;
			/** Id of the CandidateFileAttachment that is associated with the resume in the Candidate record */
			parsedResumeFile?: {
				id?: number | null;
			} | null;
			/** Indicates Date on which the employee was first on payroll at the staffing company. Used for payroll integrations. */
			payrollClientStartDate?: number | null;
			/** Indicates whether the Candidate is currently active on payroll or not. Used for payroll integrations. */
			payrollStatus?: string | null;
			/** Candidate’s home telephone number. */
			phone?: string | null;
			/** Candidate’s telephone number at work. */
			phone2?: string | null;
			/** Alternate telephone number. */
			phone3?: string | null;
			/** Placements for Candidate. This field is populated when you create Placements where Placement.candidate is this Candidate. */
			placements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Candidate’s preferred method of contact (for example, phone, email, and so forth.) */
			preferredContact?: string | null;
			/** Skills that are listed as primary Skills for Candidate. */
			primarySkills?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** List of ClientCorporations for which Candidate has worked. */
			recentClientList?: string | null;
			/** Name of person who referred Candidate. */
			referredBy?: string | null;
			/** Person who referred Candidate, if applicable. */
			referredByPerson?: {
				id?: number | null;
			} | null;
			/** Candidate’s desired yearly salary. */
			salary?: number | null;
			/** Lowest yearly salary the Candidate will accept. */
			salaryLow?: number | null;
			/** Candidate’s work address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/Candidate?fields=address(countryID) */
			secondaryAddress?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** CorporateUsers who are additional owners of Candidate. */
			secondaryOwners?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Sendouts for Candidate. This field is populated when you create Sendouts where the Sendout.candidate is this Candidate. */
			sendouts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Text description of Candidate’s skills. */
			skillSet?: string | null;
			/** Indicates whether Candidate has granted permission to be sent messages via SMS. Can only set on create calls; updates are not allowed. */
			smsOptIn?: boolean | null;
			/** Candidate source: for example, Advertisement, Client Referral, LinkedIn, Monster.com, and so forth. Allowable values can be configured using field maps. */
			source?: string | null;
			/** Candidate’s specialty skills. This field is populated when you associate a Specialty with this Candidate in a to-many association operation. */
			specialties?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Number of state withholdings Candidate has selected on his or her W-2 tax form. */
			stateAddtionalWitholdingsAmount?: number | null;
			/** Number of state exemptions Candidate has indicated on W-2 tax form. */
			stateExemptions?: number | null;
			/** Candidate’s state tax filing status. */
			stateFilingStatus?: string | null;
			/** Candidate status with company: for example, New Lead, Active, Offer Pending, Placed, and so forth. Allowable values can be configured using field maps. */
			status?: string | null;
			/** JobSubmissions for Candidate. This field is populated when you create JobSubmissions where JobSubmission.candidate is this Candidate. */
			submissions?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Tasks associated with Candidate. This field is populated when you create Tasks where Task.candidate is this Candidate. */
			tasks?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** State in which Candidate pays taxes. */
			taxState?: string | null;
			/** Indicates the number of hours by which the Candidate’s time zone differs from Eastern Standard Time. For example, Pacific Standard Time is -3, three hours earlier than Eastern. */
			timeZoneOffsetEST?: number | null;
			/** Indicates the tobacco usage of the candidate. */
			tobaccoUser?: string | null;
			/** Total amount that are being claimed for dependents. */
			totalDependentClaimAmount?: number | null;
			/** Maximum distance Candidate is willing to travel. */
			travelLimit?: number | null;
			/** Method of travel to job. */
			travelMethod?: string | null;
			/** If more then one job is held at a time OR if the person is married and filing jointly and their spouse also works. */
			twoJobs?: boolean | null;
			/** Candidate type: for example, Active, Passive, and so forth. */
			type?: string | null;
			/** Date the record was added to the system. */
			userDateAdded?: number | null;
			/** Candidate’s username for logging in to Bullhorn. The default value is _[random number] */
			username?: string | null;
			/** Indicates whether Candidate is a veteran: Y for yes, N for no, or U for unknown. */
			veteran?: string | null;
			/** Web responses for Candidate. This field is populated when you create JobSubmissions where JobSubmission.candidate is this Candidate and JobSubmission.status is “New Lead”. */
			webResponses?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Set of ClientCorporations whitelisted for this Candidate. */
			whitelistClientCorporations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether Candidate is willing to relocate for a position. */
			willRelocate?: boolean | null;
			/** Indicates whether Candidate is authorized to work in the U.S. */
			workAuthorized?: boolean | null;
			/** Candidate’s telephone number at work. */
			workPhone?: string | null;
		} | null;
	};
	'candidates.list': {
		data?: Array<{
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Candidate address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/Candidate?fields=address(countryID) */
			address?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** Set of ClientCorporations blacklisted for this Candidate. */
			blacklistClientCorporations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Ids of BusinessSectors with which Candidate is associated. */
			businessSectors?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Source of the Candidate. */
			candidateSource?: {
				id?: number | null;
			} | null;
			/** Candidate’s primary Category. The default value is the Other Area(s) category for the user’s private label or the first Category.Note: This property refers to the original category assigned to the Candidate. To retrieve or update categories for the Candidate, you should use the categories… */
			category?: {
				id?: number | null;
			} | null;
			/** Categories assigned to Candidate. */
			categories?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Candidate’s certifications. */
			certifications?: string | null;
			/** Score from BH Automation Client Rating Tool. */
			clientRating?: number | null;
			/** Free-text comments on Candidate. */
			comments?: string | null;
			/** Name of company where the Candidate currently works. */
			companyName?: string | null;
			/** Candidate’s personal URL. */
			companyURL?: string | null;
			/** Date on which this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which Candidate will be available to begin work. */
			dateAvailable?: number | null;
			/** Date on which Candidate’s availability will end, if applicable. */
			dateAvailableEnd?: number | null;
			/** Date on which the Candidate’s I9 form will expire. */
			dateI9Expiration?: number | null;
			/** Date of the most recent Note referencing Candidate. */
			dateLastComment?: number | null;
			/** Date the Candidate was last modified. */
			dateLastModified?: number | null;
			/** Date when the Candidate should next be called. */
			dateNextCall?: number | null;
			/** Candidate’s date of birth. */
			dateOfBirth?: number | null;
			/** Lowest per-day rate the Candidate will accept. */
			dayRateLow?: number | null;
			/** List of Candidate’s educational degrees. Field on the edit screen, not the field in People Template. */
			degreeList?: string | null;
			/** Text field, usually used to contain the Candidate’s resume. */
			description?: string | null;
			/** Locations where Candidate would like to work. */
			desiredLocations?: string | null;
			/** Indicates whether Candidate has a disability. Allowable values can be configured using field maps. Default values are U (Unknown), Y (Yes), and N (No). */
			disability?: string | null;
			/** Candidate’s highest level of education. */
			educationDegree?: string | null;
			/** Candidate’s email address. */
			email?: string | null;
			/** Additional email address. */
			email2?: string | null;
			/** Additional email address. */
			email3?: string | null;
			/** Candidate’s employee type: for example 1099 or W2. */
			employeeType?: string | null;
			/** Indicates type of employment the Candidate would prefer: for example, permanent, part-time, and so forth. */
			employmentPreference?: string | null;
			/** Candidate’s ethnicity. */
			ethnicity?: string | null;
			/** Number of years of experience that the Candidate has. */
			experience?: number | null;
			/** Used for records migrated in from other systems; often used for the Candidate’s external/backoffice Id. */
			externalID?: string | null;
			/** Candidate’s fax number. */
			fax?: string | null;
			/** Additional fax number. */
			fax2?: string | null;
			/** Additional fax number. */
			fax3?: string | null;
			/** Number of federal withholdings the Candidate has selected on his or her W-2 tax form. */
			federalAdditionalWitholdingsAmount?: number | null;
			/** Number of federal exemptions the Candidate has indicated on his or her W-2 tax form. */
			federalExemptions?: number | null;
			/** Enter any additional tax you want withheld each pay period. */
			federalExtraWithholdingAmount?: number | null;
			/** Candidate’s federal tax filing status. */
			federalFilingStatus?: string | null;
			/** Candidate’s first name. */
			firstName?: string | null;
			/** Candidate’s gender. Options are U (unknown), M (male), F (female) */
			gender?: string | null;
			/** Indicates whether Candidate’s I-9 form has already been filled out and is on file. */
			i9OnFile?: number | null;
			/** Interviews for Candidate. This field is populated when you create Appointments where Appointment.candidate is this Candidate and Appointment.type is “Interview”. */
			interviews?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether this record is marked as anonymized in the Bullhorn system. */
			isAnonymized?: boolean | null;
			/** Indicates whether this record is marked as deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** Indicates whether Candidate can edit his or her profile information; applicable to Candidate/Client login. */
			isEditable?: boolean | null;
			/** To claim exemption from withholding, set this to Yes. */
			isExempt?: boolean | null;
			/** Candidate’s last name. */
			lastName?: string | null;
			/** Leads associated with this Candidate. */
			leads?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** If person represented by Candidate is also a ClientContact, this field includes the following ClientContact fields: id, _subtype */
			linkedPerson?: {
				id?: number | null;
			} | null;
			/** Number of local withholdings the Candidate has selected on his or her W-2 tax form. */
			localAddtionalWitholdingsAmount?: number | null;
			/** Number of local exemptions Candidate has indicated on his or her W-2 tax form. */
			localExemptions?: number | null;
			/** Candidate’s local tax filing status. */
			localFilingStatus?: string | null;
			/** Candidate’s local tax code (if local taxes apply); not required. */
			localTaxCode?: string | null;
			/** Indicates the current marital status of the candidate. */
			maritalStatus?: string | null;
			/** Indicates whether Candidate has chosen not to be included in mass emails through the Bullhorn system. */
			massMailOptOut?: boolean | null;
			/** Candidate’s middle name. */
			middleName?: string | null;
			/** Candidate’s mobile (cell) telephone number. */
			mobile?: string | null;
			/** Candidate’s full name. If setting firstname or lastname, you must also set this field; it does not populate automatically. */
			name?: string | null;
			/** Candidate’s name prefix, for example Dr., Ms., Mr., and so forth. */
			namePrefix?: string | null;
			/** Candidate’s name suffix, for example Jr. */
			nameSuffix?: string | null;
			/** Candidate’s nickname. */
			nickName?: string | null;
			/** Number of Category objects associated with Candidate. */
			numCategories?: number | null;
			/** Number of CorporateUsers that are listed as owner of Candidate. */
			numOwners?: number | null;
			/** Candidate’s current occupation or job title. */
			occupation?: string | null;
			/** Number of eStaff onboarding documents that have been received by the Candidate. */
			onboardingDocumentReceivedCount?: number | null;
			/** Number of eStaff onboarding documents that have been sent and completed by the Candidate. */
			onboardingDocumentSentCount?: number | null;
			/** Percentage of eStaff onboarding documents that a Candidate has completed. */
			onboardingPercentComplete?: number | null;
			/** Candidate’s eStaff onboarding status. */
			onboardingStatus?: string | null;
			/** If there are other deductions to be claimed (other than standard). */
			otherDeductionsAmount?: number | null;
			/** If you want tax withheld for other income that is expected. */
			otherIncomeAmount?: number | null;
			/** CorporateUser who is the primary owner of Candidate. The default value is user who creates the Candidate. */
			owner?: {
				id?: number | null;
			} | null;
			/** Candidate’s pager number. */
			pager?: string | null;
			/** Configurable field that tracks whether the Candidate’s tax paperwork has been received. */
			paperWorkOnFile?: string | null;
			/** Id of the CandidateFileAttachment that is associated with the resume in the Candidate record */
			parsedResumeFile?: {
				id?: number | null;
			} | null;
			/** Indicates Date on which the employee was first on payroll at the staffing company. Used for payroll integrations. */
			payrollClientStartDate?: number | null;
			/** Indicates whether the Candidate is currently active on payroll or not. Used for payroll integrations. */
			payrollStatus?: string | null;
			/** Candidate’s home telephone number. */
			phone?: string | null;
			/** Candidate’s telephone number at work. */
			phone2?: string | null;
			/** Alternate telephone number. */
			phone3?: string | null;
			/** Placements for Candidate. This field is populated when you create Placements where Placement.candidate is this Candidate. */
			placements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Candidate’s preferred method of contact (for example, phone, email, and so forth.) */
			preferredContact?: string | null;
			/** Skills that are listed as primary Skills for Candidate. */
			primarySkills?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** List of ClientCorporations for which Candidate has worked. */
			recentClientList?: string | null;
			/** Name of person who referred Candidate. */
			referredBy?: string | null;
			/** Person who referred Candidate, if applicable. */
			referredByPerson?: {
				id?: number | null;
			} | null;
			/** Candidate’s desired yearly salary. */
			salary?: number | null;
			/** Lowest yearly salary the Candidate will accept. */
			salaryLow?: number | null;
			/** Candidate’s work address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/Candidate?fields=address(countryID) */
			secondaryAddress?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** CorporateUsers who are additional owners of Candidate. */
			secondaryOwners?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Sendouts for Candidate. This field is populated when you create Sendouts where the Sendout.candidate is this Candidate. */
			sendouts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Text description of Candidate’s skills. */
			skillSet?: string | null;
			/** Indicates whether Candidate has granted permission to be sent messages via SMS. Can only set on create calls; updates are not allowed. */
			smsOptIn?: boolean | null;
			/** Candidate source: for example, Advertisement, Client Referral, LinkedIn, Monster.com, and so forth. Allowable values can be configured using field maps. */
			source?: string | null;
			/** Candidate’s specialty skills. This field is populated when you associate a Specialty with this Candidate in a to-many association operation. */
			specialties?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Number of state withholdings Candidate has selected on his or her W-2 tax form. */
			stateAddtionalWitholdingsAmount?: number | null;
			/** Number of state exemptions Candidate has indicated on W-2 tax form. */
			stateExemptions?: number | null;
			/** Candidate’s state tax filing status. */
			stateFilingStatus?: string | null;
			/** Candidate status with company: for example, New Lead, Active, Offer Pending, Placed, and so forth. Allowable values can be configured using field maps. */
			status?: string | null;
			/** JobSubmissions for Candidate. This field is populated when you create JobSubmissions where JobSubmission.candidate is this Candidate. */
			submissions?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Tasks associated with Candidate. This field is populated when you create Tasks where Task.candidate is this Candidate. */
			tasks?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** State in which Candidate pays taxes. */
			taxState?: string | null;
			/** Indicates the number of hours by which the Candidate’s time zone differs from Eastern Standard Time. For example, Pacific Standard Time is -3, three hours earlier than Eastern. */
			timeZoneOffsetEST?: number | null;
			/** Indicates the tobacco usage of the candidate. */
			tobaccoUser?: string | null;
			/** Total amount that are being claimed for dependents. */
			totalDependentClaimAmount?: number | null;
			/** Maximum distance Candidate is willing to travel. */
			travelLimit?: number | null;
			/** Method of travel to job. */
			travelMethod?: string | null;
			/** If more then one job is held at a time OR if the person is married and filing jointly and their spouse also works. */
			twoJobs?: boolean | null;
			/** Candidate type: for example, Active, Passive, and so forth. */
			type?: string | null;
			/** Date the record was added to the system. */
			userDateAdded?: number | null;
			/** Candidate’s username for logging in to Bullhorn. The default value is _[random number] */
			username?: string | null;
			/** Indicates whether Candidate is a veteran: Y for yes, N for no, or U for unknown. */
			veteran?: string | null;
			/** Web responses for Candidate. This field is populated when you create JobSubmissions where JobSubmission.candidate is this Candidate and JobSubmission.status is “New Lead”. */
			webResponses?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Set of ClientCorporations whitelisted for this Candidate. */
			whitelistClientCorporations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether Candidate is willing to relocate for a position. */
			willRelocate?: boolean | null;
			/** Indicates whether Candidate is authorized to work in the U.S. */
			workAuthorized?: boolean | null;
			/** Candidate’s telephone number at work. */
			workPhone?: string | null;
		}> | null;
		start?: number | null;
		count?: number | null;
		total?: number | null;
	};
	'candidates.update': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'clientContacts.create': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'clientContacts.delete': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'clientContacts.get': {
		data?: {
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Contact’s address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID) */
			address?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** Ids of BusinessSectors in which the Contact operates. */
			businessSectors?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Contact’s primary Category. The default value is the Other Area(s) category for the user’s private label or the first Category. */
			category?: {
				id?: number | null;
			} | null;
			/** Ids of the Categories associated with the Contact. Note that the categoryId property is used to store the contact’s primary Category, while this association hold that Category and any other Categories to which the Contact belongs. */
			categories?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Contact’s certifications. */
			certifications?: string | null;
			/** ClientCorporation for which the Contact works. */
			clientCorporation?: {
				id?: number | null;
			} | null;
			/** Free-text comments on this Contact. */
			comments?: string | null;
			/** Date on which this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which the ClientContact was last modified. */
			dateLastModified?: number | null;
			/** Date of ClientContact’s last visit. */
			dateLastVisit?: number | null;
			/** Large text field for additional information about the contact. */
			description?: string | null;
			/** Categories that the ClientContact wants Candidates to belong to. */
			desiredCategories?: string | null;
			/** Skills that the ClientContact wants his or her Candidates to have. */
			desiredSkills?: string | null;
			/** Specialties that the ClientContact wants his or her Candidates to have. */
			desiredSpecialties?: string | null;
			/** Department that the Contact is associated with. */
			division?: string | null;
			/** ClientContact’s primary (work) email address. */
			email?: string | null;
			/** Additional email address. Typically used for the ClientContact’s home or personal email. */
			email2?: string | null;
			/** Additional email address. */
			email3?: string | null;
			/** External identifier for the record, used for migrations and back-office Integration. */
			externalID?: string | null;
			/** ClientContact’s primary (work) fax number. */
			fax?: string | null;
			/** Additional fax number. Typically used for the contact’s home or personal fax. */
			fax2?: string | null;
			/** Additional fax number. */
			fax3?: string | null;
			/** ClientContact’s first name. */
			firstName?: string | null;
			/** Indicates whether this record is marked as anonymized in the Bullhorn system. */
			isAnonymized?: boolean | null;
			/** Indicates whether the ClientContact’s location is using Daylight Saving Time. */
			isDayLightSavings?: boolean | null;
			/** Indicates whether this record has been marked as deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** ClientContact’s last name. */
			lastName?: string | null;
			/** Leads associated with this ClientContact. */
			leads?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether the Contact has chosen not to be included in mass emails through the Bullhorn system. */
			massMailOptOut?: boolean | null;
			/** ClientContact’s middle name. */
			middleName?: string | null;
			/** ClientContact’s mobile (cellular) telephone number. */
			mobile?: string | null;
			/** ClientContact’s full name. Should be a combination of the firstName and lastName fields separated by a space. Notes: If you create a ClientContact with no value in the name field, users will have no way to select that ClientContact in the Bullhorn staffing application. If you create or modify a… */
			name?: string | null;
			/** ClientContact’s name prefix, for example Dr., Ms, Mr., and so forth. */
			namePrefix?: string | null;
			/** ClientContact’s name suffix, for example Jr. */
			nameSuffix?: string | null;
			/** ClientContact’s nickname. */
			nickName?: string | null;
			/** Number of employees who report to this Contact. */
			numEmployees?: number | null;
			/** ClientContact’s job title. */
			occupation?: string | null;
			/** For companies with multiple locations, this field can be used to indicate which office this contact works out of. */
			office?: string | null;
			/** CorporateUser who is the owner of this Contact record. The default value is user who creates the ClientContact. */
			owner?: {
				id?: number | null;
			} | null;
			/** ClientContact’s pager number. */
			pager?: string | null;
			/** ClientContact’s primary (work) telephone number. */
			phone?: string | null;
			/** Alternate phone number. Typically used for the contact’s home phone number. */
			phone2?: string | null;
			/** Alternate phone number. */
			phone3?: string | null;
			/** Contact’s preferred method of contact (For example, phone, email, and so forth.) */
			preferredContact?: string | null;
			/** ClientContact’s secondary (home) address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID). */
			secondaryAddress?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** Ids of internal users who are secondary owners of this Contact. Note that the owner property is used to store the ClientContact’s primary owner, while this association hold that person and any other owners of the Contact. */
			secondaryOwners?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Ids of Skills that the ClientContact wants Candidates to have. */
			skills?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether the ClientContact has granted permission to be sent messages via SMS. Can only set on create calls; updates are not allowed. */
			smsOptIn?: boolean | null;
			/** Source from which this ClientContact was found. */
			source?: string | null;
			/** Status of the contact; for example, New Lead, Active, Prospect, and so forth. Possible values can be configured using field maps. */
			status?: string | null;
			/** Indicates the number of hours by which the ClientContact’s time zone differs from Eastern Standard Time. For example, Pacific Standard Time is -3, three hours earlier than Eastern. */
			timeZoneOffsetEST?: number | null;
			/** Describes the type of ClientContact (for example, Primary, Secondary, Target, Gatekeeper). Possible values can be configured using field maps. */
			type?: string | null;
			/** ClientContact’s username for logging in to Bullhorn. The default value is _[random number] */
			username?: string | null;
		} | null;
	};
	'clientContacts.list': {
		data?: Array<{
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Contact’s address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID) */
			address?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** Ids of BusinessSectors in which the Contact operates. */
			businessSectors?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Contact’s primary Category. The default value is the Other Area(s) category for the user’s private label or the first Category. */
			category?: {
				id?: number | null;
			} | null;
			/** Ids of the Categories associated with the Contact. Note that the categoryId property is used to store the contact’s primary Category, while this association hold that Category and any other Categories to which the Contact belongs. */
			categories?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Contact’s certifications. */
			certifications?: string | null;
			/** ClientCorporation for which the Contact works. */
			clientCorporation?: {
				id?: number | null;
			} | null;
			/** Free-text comments on this Contact. */
			comments?: string | null;
			/** Date on which this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which the ClientContact was last modified. */
			dateLastModified?: number | null;
			/** Date of ClientContact’s last visit. */
			dateLastVisit?: number | null;
			/** Large text field for additional information about the contact. */
			description?: string | null;
			/** Categories that the ClientContact wants Candidates to belong to. */
			desiredCategories?: string | null;
			/** Skills that the ClientContact wants his or her Candidates to have. */
			desiredSkills?: string | null;
			/** Specialties that the ClientContact wants his or her Candidates to have. */
			desiredSpecialties?: string | null;
			/** Department that the Contact is associated with. */
			division?: string | null;
			/** ClientContact’s primary (work) email address. */
			email?: string | null;
			/** Additional email address. Typically used for the ClientContact’s home or personal email. */
			email2?: string | null;
			/** Additional email address. */
			email3?: string | null;
			/** External identifier for the record, used for migrations and back-office Integration. */
			externalID?: string | null;
			/** ClientContact’s primary (work) fax number. */
			fax?: string | null;
			/** Additional fax number. Typically used for the contact’s home or personal fax. */
			fax2?: string | null;
			/** Additional fax number. */
			fax3?: string | null;
			/** ClientContact’s first name. */
			firstName?: string | null;
			/** Indicates whether this record is marked as anonymized in the Bullhorn system. */
			isAnonymized?: boolean | null;
			/** Indicates whether the ClientContact’s location is using Daylight Saving Time. */
			isDayLightSavings?: boolean | null;
			/** Indicates whether this record has been marked as deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** ClientContact’s last name. */
			lastName?: string | null;
			/** Leads associated with this ClientContact. */
			leads?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether the Contact has chosen not to be included in mass emails through the Bullhorn system. */
			massMailOptOut?: boolean | null;
			/** ClientContact’s middle name. */
			middleName?: string | null;
			/** ClientContact’s mobile (cellular) telephone number. */
			mobile?: string | null;
			/** ClientContact’s full name. Should be a combination of the firstName and lastName fields separated by a space. Notes: If you create a ClientContact with no value in the name field, users will have no way to select that ClientContact in the Bullhorn staffing application. If you create or modify a… */
			name?: string | null;
			/** ClientContact’s name prefix, for example Dr., Ms, Mr., and so forth. */
			namePrefix?: string | null;
			/** ClientContact’s name suffix, for example Jr. */
			nameSuffix?: string | null;
			/** ClientContact’s nickname. */
			nickName?: string | null;
			/** Number of employees who report to this Contact. */
			numEmployees?: number | null;
			/** ClientContact’s job title. */
			occupation?: string | null;
			/** For companies with multiple locations, this field can be used to indicate which office this contact works out of. */
			office?: string | null;
			/** CorporateUser who is the owner of this Contact record. The default value is user who creates the ClientContact. */
			owner?: {
				id?: number | null;
			} | null;
			/** ClientContact’s pager number. */
			pager?: string | null;
			/** ClientContact’s primary (work) telephone number. */
			phone?: string | null;
			/** Alternate phone number. Typically used for the contact’s home phone number. */
			phone2?: string | null;
			/** Alternate phone number. */
			phone3?: string | null;
			/** Contact’s preferred method of contact (For example, phone, email, and so forth.) */
			preferredContact?: string | null;
			/** ClientContact’s secondary (home) address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID). */
			secondaryAddress?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** Ids of internal users who are secondary owners of this Contact. Note that the owner property is used to store the ClientContact’s primary owner, while this association hold that person and any other owners of the Contact. */
			secondaryOwners?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Ids of Skills that the ClientContact wants Candidates to have. */
			skills?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether the ClientContact has granted permission to be sent messages via SMS. Can only set on create calls; updates are not allowed. */
			smsOptIn?: boolean | null;
			/** Source from which this ClientContact was found. */
			source?: string | null;
			/** Status of the contact; for example, New Lead, Active, Prospect, and so forth. Possible values can be configured using field maps. */
			status?: string | null;
			/** Indicates the number of hours by which the ClientContact’s time zone differs from Eastern Standard Time. For example, Pacific Standard Time is -3, three hours earlier than Eastern. */
			timeZoneOffsetEST?: number | null;
			/** Describes the type of ClientContact (for example, Primary, Secondary, Target, Gatekeeper). Possible values can be configured using field maps. */
			type?: string | null;
			/** ClientContact’s username for logging in to Bullhorn. The default value is _[random number] */
			username?: string | null;
		}> | null;
		start?: number | null;
		count?: number | null;
		total?: number | null;
	};
	'clientContacts.update': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'clientCorporations.create': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'clientCorporations.get': {
		data?: {
			/** Unique identifier for this entity. */
			id?: number | null;
			/** ClientCorporation’s main address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID) */
			address?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** ClientCorporation’s annual revenue in millions of U.S. dollars. */
			annualRevenue?: number | null;
			/** Name of the person to whom bills should be sent. */
			billingContact?: string | null;
			/** Frequency with which bills should be sent to the ClientCorporation: for example, Weekly, Bi-Weekly, Semi-Monthly, Monthly. */
			billingFrequency?: string | null;
			/** Phone number of the billing contact person. */
			billingPhone?: string | null;
			/** Comma-separated list of BusinessSectors in which the ClientCorporation operates. See field map data for a list of possible values. */
			businessSectorList?: string | null;
			/** ClientCorporations that are children of this one. */
			childClientCorporations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Not supported in this release. ClientCorporationCertifications associated with this corporation. */
			clientCorporationCertifications?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** ClientContacts who work at this ClientCorporation. */
			clientContacts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Text description of the company. */
			companyDescription?: string | null;
			/** Company’s website URL. May use http:// but not required. */
			companyURL?: string | null;
			/** Company’s major competitors. */
			competitors?: string | null;
			/** Text description of the corporate culture. */
			culture?: string | null;
			/** Date on which this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which the ClientCorporation was founded. */
			dateFounded?: number | null;
			/** Date on which the ClientCorporation was last modified. */
			dateLastModified?: number | null;
			/** Department in the ClientCorporation that has primary responsibility for this client (for example, a regional office). Default value is primary department of user who adds the ClientCorporation. */
			department?: {
				id?: number | null;
			} | null;
			/** External identifier for the record, used for migrations and back-office Integration. */
			externalID?: string | null;
			/** Fee, expressed as a percentage, that this ClientCorporation will pay for each Placement. */
			feeArrangement?: number | null;
			/** Current funding status of the ClientCorporation. */
			funding?: string | null;
			/** Comma-separated list of industries in which the company operates. See field map data for the list used by a particular company. */
			industryList?: string | null;
			/** Configurable field to be passed to a back-office system to indicate how to group invoices for this company (Per Placement, Per Billing Contact, and so forth.) */
			invoiceFormat?: string | null;
			/** Not supported in this release. Invoice groups associated with this ClientCorporation. */
			invoiceGroups?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Not supported in this release. Invoices associated with this corporation. */
			invoices?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Leads associated with this ClientCorporation. */
			leads?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Name of the company. */
			name?: string | null;
			/** Free text field for entering any comments or notes about the company. */
			notes?: string | null;
			/** Total number of people employed by the company. */
			numEmployees?: number | null;
			/** Total number of offices for the ClientCorporation. */
			numOffices?: number | null;
			/** Owners of the ClientContacts for this ClientCorporation. */
			owners?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Status of the ClientCorporation’s current ownership (for example, Public, Private). */
			ownerShip?: string | null;
			/** ClientCorporation that is a parent of this one. */
			parentClientCorporation?: {
				id?: number | null;
			} | null;
			/** Main phone number for the ClientCorporation. */
			phone?: string | null;
			/** Not supported in this release. Rate cards associated with this ClientCorporation. */
			rateCards?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Estimated annual revenue in millions for the company. */
			revenue?: string | null;
			/** Certifications that Candidates should have. */
			requirements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Status of the business relationship with this company; for example, Prospect, Active, and so forth. */
			status?: string | null;
			/** Tax rate for the company expressed in percentage: for example, 28%. Passed to a back-office system if applicable. */
			taxRate?: number | null;
			/** Stock market ticker symbol for the company. */
			tickerSymbol?: string | null;
			/** Day of the week on which the work week starts for this company. 1=Sunday, 2=Monday, and so forth. */
			workWeekStart?: number | null;
		} | null;
	};
	'clientCorporations.list': {
		data?: Array<{
			/** Unique identifier for this entity. */
			id?: number | null;
			/** ClientCorporation’s main address:address1address2citystatezipcountryID: options:value: 1value: 2Use the following REST call to get the list of countryIDs and labels:/meta/ClientContact?fields=address(countryID) */
			address?: {
				address1?: string | null;
				address2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				countryID?: number | null;
			} | null;
			/** ClientCorporation’s annual revenue in millions of U.S. dollars. */
			annualRevenue?: number | null;
			/** Name of the person to whom bills should be sent. */
			billingContact?: string | null;
			/** Frequency with which bills should be sent to the ClientCorporation: for example, Weekly, Bi-Weekly, Semi-Monthly, Monthly. */
			billingFrequency?: string | null;
			/** Phone number of the billing contact person. */
			billingPhone?: string | null;
			/** Comma-separated list of BusinessSectors in which the ClientCorporation operates. See field map data for a list of possible values. */
			businessSectorList?: string | null;
			/** ClientCorporations that are children of this one. */
			childClientCorporations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Not supported in this release. ClientCorporationCertifications associated with this corporation. */
			clientCorporationCertifications?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** ClientContacts who work at this ClientCorporation. */
			clientContacts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Text description of the company. */
			companyDescription?: string | null;
			/** Company’s website URL. May use http:// but not required. */
			companyURL?: string | null;
			/** Company’s major competitors. */
			competitors?: string | null;
			/** Text description of the corporate culture. */
			culture?: string | null;
			/** Date on which this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which the ClientCorporation was founded. */
			dateFounded?: number | null;
			/** Date on which the ClientCorporation was last modified. */
			dateLastModified?: number | null;
			/** Department in the ClientCorporation that has primary responsibility for this client (for example, a regional office). Default value is primary department of user who adds the ClientCorporation. */
			department?: {
				id?: number | null;
			} | null;
			/** External identifier for the record, used for migrations and back-office Integration. */
			externalID?: string | null;
			/** Fee, expressed as a percentage, that this ClientCorporation will pay for each Placement. */
			feeArrangement?: number | null;
			/** Current funding status of the ClientCorporation. */
			funding?: string | null;
			/** Comma-separated list of industries in which the company operates. See field map data for the list used by a particular company. */
			industryList?: string | null;
			/** Configurable field to be passed to a back-office system to indicate how to group invoices for this company (Per Placement, Per Billing Contact, and so forth.) */
			invoiceFormat?: string | null;
			/** Not supported in this release. Invoice groups associated with this ClientCorporation. */
			invoiceGroups?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Not supported in this release. Invoices associated with this corporation. */
			invoices?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Leads associated with this ClientCorporation. */
			leads?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Name of the company. */
			name?: string | null;
			/** Free text field for entering any comments or notes about the company. */
			notes?: string | null;
			/** Total number of people employed by the company. */
			numEmployees?: number | null;
			/** Total number of offices for the ClientCorporation. */
			numOffices?: number | null;
			/** Owners of the ClientContacts for this ClientCorporation. */
			owners?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Status of the ClientCorporation’s current ownership (for example, Public, Private). */
			ownerShip?: string | null;
			/** ClientCorporation that is a parent of this one. */
			parentClientCorporation?: {
				id?: number | null;
			} | null;
			/** Main phone number for the ClientCorporation. */
			phone?: string | null;
			/** Not supported in this release. Rate cards associated with this ClientCorporation. */
			rateCards?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Estimated annual revenue in millions for the company. */
			revenue?: string | null;
			/** Certifications that Candidates should have. */
			requirements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Status of the business relationship with this company; for example, Prospect, Active, and so forth. */
			status?: string | null;
			/** Tax rate for the company expressed in percentage: for example, 28%. Passed to a back-office system if applicable. */
			taxRate?: number | null;
			/** Stock market ticker symbol for the company. */
			tickerSymbol?: string | null;
			/** Day of the week on which the work week starts for this company. 1=Sunday, 2=Monday, and so forth. */
			workWeekStart?: number | null;
		}> | null;
		start?: number | null;
		count?: number | null;
		total?: number | null;
	};
	'clientCorporations.update': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'jobOrders.create': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'jobOrders.delete': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'jobOrders.get': {
		data?: {
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Appointments associated with the JobOrder. */
			appointments?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Approved Placements associated with the JobOrder. */
			approvedPlacements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Internal users assigned to the JobOrder. */
			assignedUsers?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Text description of benefits offered with the JobOrder. */
			benefits?: string | null;
			/** Id of the client bill rate category. */
			billRateCategoryID?: number | null;
			/** BillingProfile that defines the billing instructions (invoice destination, delivery method, invoice terms, email recipients) to be applied when Placements are created from this JobOrder. Default fields: id */
			billingProfile?: {
				id?: number | null;
			} | null;
			/** Text description of the bonus package offered with the JobOrder. */
			bonusPackage?: string | null;
			/** Branch associated with the JobOrder. */
			branch?: {
				id?: number | null;
			} | null;
			/** Code representing the corporate branch where the JobOrder is located. */
			branchCode?: string | null;
			/** BusinessSectors associated with the JobOrder. */
			businessSectors?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Categories associated with the JobOrder. */
			categories?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** CertificationGroups associated with the JobOrder. */
			certificationGroups?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** List of Certifications that a Candidate should have. */
			certificationList?: string | null;
			/** Certifications that Candidates should have. */
			certifications?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Amount to be billed to the client for the JobOrder when it is filled. */
			clientBillRate?: number | null;
			/** ClientContact associated with the JobOrder. */
			clientContact?: {
				id?: number | null;
			} | null;
			/** Hiring company associated with the JobOrder. */
			clientCorporation?: {
				id?: number | null;
			} | null;
			/** AgreementLine associated with the JobOrder. */
			clientCorporationLine?: {
				id?: number | null;
			} | null;
			/** Name of the cost center associated with the JobOrder. This cost center flows to the placement record and drives invoice grouping. Placements with the same cost center for the same client will be grouped together. */
			costCenter?: string | null;
			/** Date when this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date when the JobOrder was marked as closed. */
			dateClosed?: number | null;
			/** Date when the JobOrder will end (if applicable). */
			dateEnd?: number | null;
			/** Date when the JobOrder was last exported. */
			dateLastExported?: number | null;
			/** Date on which the JobOrder was last modified. */
			dateLastModified?: number | null;
			dateLastPublished?: number | null;
			/** List of educational degrees required for the JobOrder. */
			degreeList?: string | null;
			/** Text description of the JobOrder. */
			description?: string | null;
			/** Expected duration the JobOrder. For a permanent position, this is null. */
			durationWeeks?: number | null;
			/** Required degree for the JobOrder. */
			educationDegree?: string | null;
			/** Type of employment offered: for example, contract, permanent, and so forth. Determines which of the five JobOrder types is used. */
			employmentType?: string | null;
			/** Category exposed on public JobOrder postings to the web. */
			externalCategoryID?: number | null;
			/** Used for migrations or for the JobOrder’s external/back-office identification number. */
			externalID?: string | null;
			/** Fee, expressed as a percentage, that will be paid by the ClientCorporation when the JobOrder is filled. */
			feeArrangement?: number | null;
			/** JobOrderFileAttachment associated with the JobOrder. */
			fileAttachments?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Hiring company’s hours of operation. */
			hoursOfOperation?: string | null;
			/** Number of hours per week that the employee will work. */
			hoursPerWeek?: number | null;
			/** Appointments associated with the JobOrder. */
			interviews?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether a ClientContact can modify the JobOrder via the Bullhorn system. */
			isClientEditable?: boolean | null;
			/** Indicates whether this record is marked as deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** Indicates whether applicants are required to Interview for the JobOrder. */
			isInterviewRequired?: boolean | null;
			/** Indicates whether the JobOrder was published through Jobcast. */
			isJobcastPublished?: boolean | null;
			/** Indicates whether the JobOrder is open. */
			isOpen?: boolean | null;
			/** Controls whether a JobOrder appears on the Bullhorn job board (if in use). Only 3 values allows, -1, 0, 1. */
			isPublic?: number | null;
			/** Indicates whether the JobOrder is work from home. */
			isWorkFromHome?: boolean | null;
			/** List of job boards on which the JobOrder has been posted. */
			jobBoardList?: string | null;
			/** JobCode */
			jobCode?: {
				id?: number | null;
			} | null;
			/** JobOrderIntegration */
			jobOrderIntegrations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** JobOrderRateCardID */
			jobOrderRateCardID?: number | null;
			/** JobOrderScreenerQuestions associated to JobOrder. */
			jobOrderScreenerQuestions?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Job Posting URL */
			jobPostingURL?: string | null;
			/** Job Shifts associated with the Job Order. */
			jobShifts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Location sourced from the associated ClientCorporation record by way of the Location entity. */
			location?: {
				id?: number | null;
			} | null;
			markUpPercentage?: number | null;
			/** Notes associated with the JobOrder. */
			notes?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Number of openings to be filled for the JobOrder. */
			numOpenings?: number | null;
			/** Location requirements; for example, on-site, off-site, no preference. */
			onSite?: string | null;
			/** Opportunity associated with the JobOrder. */
			opportunity?: {
				id?: number | null;
			} | null;
			/** Text description of the stock options package offered with the JobOrder. */
			optionsPackage?: string | null;
			/** CorporateUser who owns the JobOrder. The default value is the user who creates the JobOrder. The field name in ATS for owner is listed in field maps as userID. */
			owner?: {
				id?: number | null;
			} | null;
			/** Placements associated with the JobOrder. */
			placements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Description of the JobOrder for use on public job boards. */
			publicDescription?: string | null;
			/** Category */
			publishedCategory?: {
				id?: number | null;
			} | null;
			/** Published ZIP code of the job location. */
			publishedZip?: string | null;
			/** Text description of the reason the JobOrder was closed, if applicable. */
			reasonClosed?: string | null;
			/** Name and/or title of the person the JobOrder will report to. */
			reportTo?: string | null;
			/** ClientContact the JobOrder reports to. */
			reportToClientContact?: {
				id?: number | null;
			} | null;
			/** CorporateUser to whom submissions should be sent. */
			responseUser?: {
				id?: number | null;
			} | null;
			/** Salary offered for the JobOrder. */
			salary?: number | null;
			/** Salary unit represented by the range (for example, per hour, yearly). */
			salaryUnit?: string | null;
			/** Screener Questions Ready */
			screenerQuestionsStatus?: number | null;
			/** Sendouts associated with the JobOrder. */
			sendouts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Shift */
			shift?: {
				id?: number | null;
			} | null;
			/** Deprecated. Shifts associated with the JobOrder. */
			shifts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Comma-separated list of skills the applicants should have. */
			skillList?: string | null;
			/** Skills associated with the JobOrder. */
			skills?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Source of the JobOrder. */
			source?: string | null;
			/** Specialties associated with the JobOrder. */
			specialties?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Desired start date for the position. The default value is 12 AM on day record is added. */
			startDate?: number | null;
			/** Current status of the Job Order. Examples: Accepting Candidates, Currently Interviewing, Covered, Offer Out, Placed */
			status?: string | null;
			/** JobSubmissions associated with the JobOrder. */
			submissions?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Tasks associated with the JobOrder. */
			tasks?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Rate (percentage) at which the person hired for the JobOrder will be taxed. */
			taxRate?: number | null;
			/** Tax Status, for example, 1099, W-2, and so forth. */
			taxStatus?: string | null;
			/** Tearsheets associated with the JobOrder. */
			tearsheets?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Time And Labor Enabled Date */
			timeAndLaborEnabledDate?: number | null;
			/** TimeUnits associated with the JobOrder. */
			timeUnits?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Job title. */
			title?: string | null;
			/** Text description of the amount of travel required for the JobOrder. */
			travelRequirements?: string | null;
			/** Job type, for example, Cold, Cool, Medium, Warm, Hot. Stored in DB as Integer with display values configured in field maps. */
			type?: number | null;
			usersAssigned?: string | null;
			/** Web responses associated with the JobOrder. This field is populated when you create JobSubmissions where JobSubmission. Status is “New Lead”. */
			webResponses?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether the hiring company will provide relocation assistance. */
			willRelocate?: boolean | null;
			willRelocateInt?: number | null;
			/** Indicates whether the hiring company is willing to sponsor an employee on a work visa. */
			willSponsor?: boolean | null;
			/** WorkersCompensationRate entity associated with the JobOrder. */
			workersCompRate?: {
				id?: number | null;
			} | null;
			/** Number of years of experience required for the JobOrder. */
			yearsRequired?: number | null;
		} | null;
	};
	'jobOrders.list': {
		data?: Array<{
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Appointments associated with the JobOrder. */
			appointments?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Approved Placements associated with the JobOrder. */
			approvedPlacements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Internal users assigned to the JobOrder. */
			assignedUsers?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Text description of benefits offered with the JobOrder. */
			benefits?: string | null;
			/** Id of the client bill rate category. */
			billRateCategoryID?: number | null;
			/** BillingProfile that defines the billing instructions (invoice destination, delivery method, invoice terms, email recipients) to be applied when Placements are created from this JobOrder. Default fields: id */
			billingProfile?: {
				id?: number | null;
			} | null;
			/** Text description of the bonus package offered with the JobOrder. */
			bonusPackage?: string | null;
			/** Branch associated with the JobOrder. */
			branch?: {
				id?: number | null;
			} | null;
			/** Code representing the corporate branch where the JobOrder is located. */
			branchCode?: string | null;
			/** BusinessSectors associated with the JobOrder. */
			businessSectors?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Categories associated with the JobOrder. */
			categories?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** CertificationGroups associated with the JobOrder. */
			certificationGroups?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** List of Certifications that a Candidate should have. */
			certificationList?: string | null;
			/** Certifications that Candidates should have. */
			certifications?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Amount to be billed to the client for the JobOrder when it is filled. */
			clientBillRate?: number | null;
			/** ClientContact associated with the JobOrder. */
			clientContact?: {
				id?: number | null;
			} | null;
			/** Hiring company associated with the JobOrder. */
			clientCorporation?: {
				id?: number | null;
			} | null;
			/** AgreementLine associated with the JobOrder. */
			clientCorporationLine?: {
				id?: number | null;
			} | null;
			/** Name of the cost center associated with the JobOrder. This cost center flows to the placement record and drives invoice grouping. Placements with the same cost center for the same client will be grouped together. */
			costCenter?: string | null;
			/** Date when this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date when the JobOrder was marked as closed. */
			dateClosed?: number | null;
			/** Date when the JobOrder will end (if applicable). */
			dateEnd?: number | null;
			/** Date when the JobOrder was last exported. */
			dateLastExported?: number | null;
			/** Date on which the JobOrder was last modified. */
			dateLastModified?: number | null;
			dateLastPublished?: number | null;
			/** List of educational degrees required for the JobOrder. */
			degreeList?: string | null;
			/** Text description of the JobOrder. */
			description?: string | null;
			/** Expected duration the JobOrder. For a permanent position, this is null. */
			durationWeeks?: number | null;
			/** Required degree for the JobOrder. */
			educationDegree?: string | null;
			/** Type of employment offered: for example, contract, permanent, and so forth. Determines which of the five JobOrder types is used. */
			employmentType?: string | null;
			/** Category exposed on public JobOrder postings to the web. */
			externalCategoryID?: number | null;
			/** Used for migrations or for the JobOrder’s external/back-office identification number. */
			externalID?: string | null;
			/** Fee, expressed as a percentage, that will be paid by the ClientCorporation when the JobOrder is filled. */
			feeArrangement?: number | null;
			/** JobOrderFileAttachment associated with the JobOrder. */
			fileAttachments?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Hiring company’s hours of operation. */
			hoursOfOperation?: string | null;
			/** Number of hours per week that the employee will work. */
			hoursPerWeek?: number | null;
			/** Appointments associated with the JobOrder. */
			interviews?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether a ClientContact can modify the JobOrder via the Bullhorn system. */
			isClientEditable?: boolean | null;
			/** Indicates whether this record is marked as deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** Indicates whether applicants are required to Interview for the JobOrder. */
			isInterviewRequired?: boolean | null;
			/** Indicates whether the JobOrder was published through Jobcast. */
			isJobcastPublished?: boolean | null;
			/** Indicates whether the JobOrder is open. */
			isOpen?: boolean | null;
			/** Controls whether a JobOrder appears on the Bullhorn job board (if in use). Only 3 values allows, -1, 0, 1. */
			isPublic?: number | null;
			/** Indicates whether the JobOrder is work from home. */
			isWorkFromHome?: boolean | null;
			/** List of job boards on which the JobOrder has been posted. */
			jobBoardList?: string | null;
			/** JobCode */
			jobCode?: {
				id?: number | null;
			} | null;
			/** JobOrderIntegration */
			jobOrderIntegrations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** JobOrderRateCardID */
			jobOrderRateCardID?: number | null;
			/** JobOrderScreenerQuestions associated to JobOrder. */
			jobOrderScreenerQuestions?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Job Posting URL */
			jobPostingURL?: string | null;
			/** Job Shifts associated with the Job Order. */
			jobShifts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Location sourced from the associated ClientCorporation record by way of the Location entity. */
			location?: {
				id?: number | null;
			} | null;
			markUpPercentage?: number | null;
			/** Notes associated with the JobOrder. */
			notes?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Number of openings to be filled for the JobOrder. */
			numOpenings?: number | null;
			/** Location requirements; for example, on-site, off-site, no preference. */
			onSite?: string | null;
			/** Opportunity associated with the JobOrder. */
			opportunity?: {
				id?: number | null;
			} | null;
			/** Text description of the stock options package offered with the JobOrder. */
			optionsPackage?: string | null;
			/** CorporateUser who owns the JobOrder. The default value is the user who creates the JobOrder. The field name in ATS for owner is listed in field maps as userID. */
			owner?: {
				id?: number | null;
			} | null;
			/** Placements associated with the JobOrder. */
			placements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Description of the JobOrder for use on public job boards. */
			publicDescription?: string | null;
			/** Category */
			publishedCategory?: {
				id?: number | null;
			} | null;
			/** Published ZIP code of the job location. */
			publishedZip?: string | null;
			/** Text description of the reason the JobOrder was closed, if applicable. */
			reasonClosed?: string | null;
			/** Name and/or title of the person the JobOrder will report to. */
			reportTo?: string | null;
			/** ClientContact the JobOrder reports to. */
			reportToClientContact?: {
				id?: number | null;
			} | null;
			/** CorporateUser to whom submissions should be sent. */
			responseUser?: {
				id?: number | null;
			} | null;
			/** Salary offered for the JobOrder. */
			salary?: number | null;
			/** Salary unit represented by the range (for example, per hour, yearly). */
			salaryUnit?: string | null;
			/** Screener Questions Ready */
			screenerQuestionsStatus?: number | null;
			/** Sendouts associated with the JobOrder. */
			sendouts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Shift */
			shift?: {
				id?: number | null;
			} | null;
			/** Deprecated. Shifts associated with the JobOrder. */
			shifts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Comma-separated list of skills the applicants should have. */
			skillList?: string | null;
			/** Skills associated with the JobOrder. */
			skills?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Source of the JobOrder. */
			source?: string | null;
			/** Specialties associated with the JobOrder. */
			specialties?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Desired start date for the position. The default value is 12 AM on day record is added. */
			startDate?: number | null;
			/** Current status of the Job Order. Examples: Accepting Candidates, Currently Interviewing, Covered, Offer Out, Placed */
			status?: string | null;
			/** JobSubmissions associated with the JobOrder. */
			submissions?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Tasks associated with the JobOrder. */
			tasks?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Rate (percentage) at which the person hired for the JobOrder will be taxed. */
			taxRate?: number | null;
			/** Tax Status, for example, 1099, W-2, and so forth. */
			taxStatus?: string | null;
			/** Tearsheets associated with the JobOrder. */
			tearsheets?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Time And Labor Enabled Date */
			timeAndLaborEnabledDate?: number | null;
			/** TimeUnits associated with the JobOrder. */
			timeUnits?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Job title. */
			title?: string | null;
			/** Text description of the amount of travel required for the JobOrder. */
			travelRequirements?: string | null;
			/** Job type, for example, Cold, Cool, Medium, Warm, Hot. Stored in DB as Integer with display values configured in field maps. */
			type?: number | null;
			usersAssigned?: string | null;
			/** Web responses associated with the JobOrder. This field is populated when you create JobSubmissions where JobSubmission. Status is “New Lead”. */
			webResponses?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether the hiring company will provide relocation assistance. */
			willRelocate?: boolean | null;
			willRelocateInt?: number | null;
			/** Indicates whether the hiring company is willing to sponsor an employee on a work visa. */
			willSponsor?: boolean | null;
			/** WorkersCompensationRate entity associated with the JobOrder. */
			workersCompRate?: {
				id?: number | null;
			} | null;
			/** Number of years of experience required for the JobOrder. */
			yearsRequired?: number | null;
		}> | null;
		start?: number | null;
		count?: number | null;
		total?: number | null;
	};
	'jobOrders.update': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'jobSubmissions.create': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'jobSubmissions.delete': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'jobSubmissions.get': {
		data?: {
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Ids of Appointments associated with this JobSubmission. */
			appointments?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Bill rate for this JobSubmission. */
			billRate?: number | null;
			/** Branch */
			branch?: {
				id?: number | null;
			} | null;
			/** Candidate submitted for this job. */
			candidate?: {
				id?: number | null;
			} | null;
			/** Free-text comments on this JobSubmission. */
			comments?: string | null;
			/** Date on which this JobSubmission record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which the JobSubmission was last modified. */
			dateLastModified?: number | null;
			/** When a new web response is added, set the dateWebResponse field to the current timestamp. When a web response is promoted to a submission, update the dateAdded property to the current timestamp. */
			dateWebResponse?: number | null;
			/** Placeholder for where the start date of the Placement. This is not automatically updated. */
			endDate?: number | null;
			/** JobSubmissionHistory */
			history?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether this record is marked as deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** Indicates whether web responses are hidden. If you do not plan to promote a web response to a submission, set the isHidden field to true. */
			isHidden?: boolean | null;
			/** JobOrder to which this JobSubmission corresponds. */
			jobOrder?: {
				id?: number | null;
			} | null;
			/** JobSubmissionCertificationRequirement */
			jobSubmissionCertificationRequirements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** JobSubmissionIntegration */
			jobSubmissionIntegrations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Appointment */
			latestAppointment?: {
				id?: number | null;
			} | null;
			migrateGUID?: string | null;
			/** Primary (first) and secondary (all but first) corporateUsers considered owners of this JobSubmission. */
			owners?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Salary for this JobSubmission. */
			salary?: number | null;
			/** Screening Completed DateTime */
			screeningCompletedDateTime?: number | null;
			/** Screening Duration */
			screeningDuration?: number | null;
			/** Screening Feedback Comment */
			screeningFeedbackComment?: string | null;
			/** Screening Feedback Rating */
			screeningFeedbackRating?: number | null;
			/** Screening Score */
			screeningScore?: number | null;
			/** Screening Status */
			screeningStatus?: string | null;
			/** Screening Summary */
			screeningSummary?: string | null;
			/** CorporateUser credited with making the submission. The default value is user who created the JobSubmission. */
			sendingUser?: {
				id?: number | null;
			} | null;
			/** Source of the JobSubmission (for example, web, Integer, and so forth.) */
			source?: string | null;
			/** Placeholder for where the start date of the Placement. This is not automatically updated. */
			startDate?: number | null;
			/** Status of the JobSubmission (for example, reviewed, accepted, and so forth.). Allowable values are available in the response of the settings/jobResponseStatusList operation. */
			status?: string | null;
			/** Task */
			tasks?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
		} | null;
	};
	'jobSubmissions.list': {
		data?: Array<{
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Ids of Appointments associated with this JobSubmission. */
			appointments?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Bill rate for this JobSubmission. */
			billRate?: number | null;
			/** Branch */
			branch?: {
				id?: number | null;
			} | null;
			/** Candidate submitted for this job. */
			candidate?: {
				id?: number | null;
			} | null;
			/** Free-text comments on this JobSubmission. */
			comments?: string | null;
			/** Date on which this JobSubmission record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which the JobSubmission was last modified. */
			dateLastModified?: number | null;
			/** When a new web response is added, set the dateWebResponse field to the current timestamp. When a web response is promoted to a submission, update the dateAdded property to the current timestamp. */
			dateWebResponse?: number | null;
			/** Placeholder for where the start date of the Placement. This is not automatically updated. */
			endDate?: number | null;
			/** JobSubmissionHistory */
			history?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates whether this record is marked as deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** Indicates whether web responses are hidden. If you do not plan to promote a web response to a submission, set the isHidden field to true. */
			isHidden?: boolean | null;
			/** JobOrder to which this JobSubmission corresponds. */
			jobOrder?: {
				id?: number | null;
			} | null;
			/** JobSubmissionCertificationRequirement */
			jobSubmissionCertificationRequirements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** JobSubmissionIntegration */
			jobSubmissionIntegrations?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Appointment */
			latestAppointment?: {
				id?: number | null;
			} | null;
			migrateGUID?: string | null;
			/** Primary (first) and secondary (all but first) corporateUsers considered owners of this JobSubmission. */
			owners?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Salary for this JobSubmission. */
			salary?: number | null;
			/** Screening Completed DateTime */
			screeningCompletedDateTime?: number | null;
			/** Screening Duration */
			screeningDuration?: number | null;
			/** Screening Feedback Comment */
			screeningFeedbackComment?: string | null;
			/** Screening Feedback Rating */
			screeningFeedbackRating?: number | null;
			/** Screening Score */
			screeningScore?: number | null;
			/** Screening Status */
			screeningStatus?: string | null;
			/** Screening Summary */
			screeningSummary?: string | null;
			/** CorporateUser credited with making the submission. The default value is user who created the JobSubmission. */
			sendingUser?: {
				id?: number | null;
			} | null;
			/** Source of the JobSubmission (for example, web, Integer, and so forth.) */
			source?: string | null;
			/** Placeholder for where the start date of the Placement. This is not automatically updated. */
			startDate?: number | null;
			/** Status of the JobSubmission (for example, reviewed, accepted, and so forth.). Allowable values are available in the response of the settings/jobResponseStatusList operation. */
			status?: string | null;
			/** Task */
			tasks?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
		}> | null;
		start?: number | null;
		count?: number | null;
		total?: number | null;
	};
	'jobSubmissions.update': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'notes.create': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'notes.delete': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'notes.get': {
		data?: {
			/** Id of this Note. */
			id?: number | null;
			/** Action type associated with Note. The list of values is configured in the private label attribute called commentActionList. */
			action?: string | null;
			/** Candidates associated with this Note. */
			candidates?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** ClientContacts associated with this Note. */
			clientContacts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Person who created the Note. The default value is user who creates the Note. */
			commentingPerson?: {
				id?: number | null;
			} | null;
			/** Text of this Note. */
			comments?: string | null;
			/** Ids of CorporateUsers associated with this Note. */
			corporateUsers?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Date on which this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which the Note was last modified. */
			dateLastModified?: number | null;
			/** Ids of NoteEntities associated with this Note. */
			entities?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** External identifier for the record, used for integrations with external datasources or custom imports. */
			externalID?: string | null;
			/** Indicates whether this record has been marked as Deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** Primary JobOrder associated with this Note. */
			jobOrder?: {
				id?: number | null;
			} | null;
			/** JobOrders associated with this Note. */
			jobOrders?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** JobShift’s associated with this Note. */
			jobShifts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Leads associated with this Note. */
			leads?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** LinkedInID associated with this Note. */
			linkedInID?: string | null;
			/** Unused. */
			migrateGUID?: string | null;
			/** Number of minutes spent on actions associated with this note, if applicable. */
			minutesSpent?: number | null;
			/** Opportunities associated with this Note. */
			opportunities?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** People with whom this Note is associated. */
			people?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Person with whom this Note is associated. */
			personReference?: {
				id?: number | null;
			} | null;
			/** Ids of Placements associated with this Note. */
			placements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Primary department name associated with the owner of this Note. */
			primaryDepartmentName?: string | null;
			/** Time at which a record was added to the database. */
			truestDateAdded?: number | null;
		} | null;
	};
	'notes.list': {
		data?: Array<{
			/** Id of this Note. */
			id?: number | null;
			/** Action type associated with Note. The list of values is configured in the private label attribute called commentActionList. */
			action?: string | null;
			/** Candidates associated with this Note. */
			candidates?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** ClientContacts associated with this Note. */
			clientContacts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Person who created the Note. The default value is user who creates the Note. */
			commentingPerson?: {
				id?: number | null;
			} | null;
			/** Text of this Note. */
			comments?: string | null;
			/** Ids of CorporateUsers associated with this Note. */
			corporateUsers?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Date on which this record was created in the Bullhorn system. */
			dateAdded?: number | null;
			/** Date on which the Note was last modified. */
			dateLastModified?: number | null;
			/** Ids of NoteEntities associated with this Note. */
			entities?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** External identifier for the record, used for integrations with external datasources or custom imports. */
			externalID?: string | null;
			/** Indicates whether this record has been marked as Deleted in the Bullhorn system. */
			isDeleted?: boolean | null;
			/** Primary JobOrder associated with this Note. */
			jobOrder?: {
				id?: number | null;
			} | null;
			/** JobOrders associated with this Note. */
			jobOrders?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** JobShift’s associated with this Note. */
			jobShifts?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Leads associated with this Note. */
			leads?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** LinkedInID associated with this Note. */
			linkedInID?: string | null;
			/** Unused. */
			migrateGUID?: string | null;
			/** Number of minutes spent on actions associated with this note, if applicable. */
			minutesSpent?: number | null;
			/** Opportunities associated with this Note. */
			opportunities?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** People with whom this Note is associated. */
			people?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Person with whom this Note is associated. */
			personReference?: {
				id?: number | null;
			} | null;
			/** Ids of Placements associated with this Note. */
			placements?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Primary department name associated with the owner of this Note. */
			primaryDepartmentName?: string | null;
			/** Time at which a record was added to the database. */
			truestDateAdded?: number | null;
		}> | null;
		start?: number | null;
		count?: number | null;
		total?: number | null;
	};
	'notes.update': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'placements.create': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'placements.delete': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
	'placements.get': {
		data?: {
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Appointments associated with this Placement. */
			appointments?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Number of change requests with a status of approved. */
			approvedChangeRequests?: number | null;
			/** ClientContact who can approve the timecard, if used. Included fields are id, firstName, lastName. */
			approvingClientContact?: {
				id?: number | null;
			} | null;
			/** Another ClientContact who can approve the timecard, if used. Included fields are: id, firstName, lastName */
			backupApprovingClientContact?: {
				id?: number | null;
			} | null;
			/** Indicates the benefits group that is selected for this placement. */
			benefitGroup?: string | null;
			/** ClientContact in charge of processing bills for this Placement. */
			billingClientContact?: {
				id?: number | null;
			} | null;
			/** Frequency with which the client company will be billed for this position, initially copied from the associated ClientCorporation record but can be modified on the Placement record. */
			billingFrequency?: string | null;
			/** BillingProfile that determines billing instructions (invoice destination, delivery method, invoice terms, email recipients) for invoice statements generated from this Placement. Initially copied from the associated JobOrder. Default fields: id */
			billingProfile?: {
				id?: number | null;
			} | null;
			/** Text description of the bonus package for this placement. */
			bonusPackage?: string | null;
			/** Candidate who was placed. Cannot be changed after this record is created. Included fields are id, firstName, lastName. */
			candidate?: {
				id?: number | null;
			} | null;
			/** PlacementChangeRequests for this Placement. */
			changeRequests?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Hourly rate at which the client company will be billed for work done during regular business hours. */
			clientBillRate?: number | null;
			/** Hourly rate at which the client company will be billed for overtime. */
			clientOvertimeRate?: number | null;
			/** Score from BH Automation Client Rating Tool. */
			clientRating?: number | null;
			/** Text field for entering any comments about the Placement. */
			comments?: string | null;
			/** Ids of PlacementCommissions associated with this Placement. */
			commissions?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Text field for Client Cost Center. Drives invoice grouping (placements with the same cost center for the same client will be grouped together). */
			costCenter?: string | null;
			/** Date when the Candidate will begin work. */
			dateBegin?: number | null;
			/** Date when a pending change to the client bill rate will take effect. */
			dateClientEffective?: number | null;
			/** Date when the job will end. For a permanent placement, this is null. */
			dateEnd?: number | null;
			/** Date on which the Placement was last modified. */
			dateLastModified?: number | null;
			/** Number of days the Candidate is guaranteed for this job. If the Candidate leaves the job before working this many days, the ClientCompany may not have to pay its fee; see daysProRated. Used for Permanent placements. */
			daysGuaranteed?: number | null;
			/** Indicates how many days the Candidate must work before the Client Corporation will be expected to pay a prorated portion of the fee. Used for Permanent placements. For example, if daysGuaranteed = 90 and daysProRated = 30, then if the Candidate works 29 days no fee is due, but if the Candidate… */
			daysProRated?: number | null;
			/** Duration of the job in weeks. You can use this property in addition to dateEnd. */
			durationWeeks?: number | null;
			/** Type of employee. For example, W2, 1099, Employee, Contractor, and so forth. */
			employeeType?: string | null;
			/** Indicates Date on which paid employment begins for this placement. Can be different from placement start date. Used for payroll integrations. */
			employmentStartDate?: number | null;
			/** Employment type. */
			employmentType?: string | null;
			/** Number of credentials on requirements of this placement that are expiring within the next 30 days or already expired. */
			expiringCredentials?: number | null;
			/** Fee (expressed as a decimal) that the company will receive for this placement. */
			fee?: number | null;
			/** Hours during which the employee will work. */
			hoursOfOperation?: string | null;
			/** Number of hours per day that the employee will work. */
			hoursPerDay?: number | null;
			/** Not supported in this release. Amenities available as part of the housing arrangement for this Placement, if applicable. */
			housingAmenities?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Id of the corporate user serving as manager of the housing arrangements, if applicable. */
			housingManagerID?: number | null;
			/** Status of the Placement Housing, if applicable. */
			housingStatus?: string | null;
			/** Number of requirements on this placement that are incomplete. */
			incompleteRequirements?: number | null;
			/** Not supported in this release. Id of the InvoiceGroup object associated with this Placement. */
			invoiceGroupID?: number | null;
			/** Name of the invoice group associated with this Placement. */
			invoiceGroupName?: string | null;
			/** Not supported in this release. Id of the Invoice object associated with this Placement. This field is used for Permanent placements since only a single invoice is needed. */
			invoiceID?: number | null;
			/** Not supported in this release. Invoice Items associated with this Placement. */
			invoiceItems?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Work from Home sourced from the associated JobOrder record. Can be changed if not set on JobOrder. */
			isWorkFromHome?: boolean | null;
			/** Location sourced from the associated JobOrder record. */
			jobLocation?: {
				id?: number | null;
			} | null;
			/** JobOrder associated with this Placement. Cannot be changed after this record is created. */
			jobOrder?: {
				id?: number | null;
			} | null;
			/** JobSubmission associated with this Placement. */
			jobSubmission?: {
				id?: number | null;
			} | null;
			/** Pay and Bill corporations only: Used to store the date and time of the last known sync a Bullhorn placement was synced into Bullhorn Time & Expense. This field should only appear if a corporation is WFR enabled and PeopleNet Front Office Integration enabled. */
			lastBteSyncDate?: number | null;
			/** Location sourced from the ClientCorporation record associated to this Placement by way of the Location entity. */
			location?: {
				id?: number | null;
			} | null;
			/** markupPercentage = (clientBillRate - payRate) / payRate. Multiply by 100 to get actual percentage. */
			markUpPercentage?: number | null;
			/** Notes associated with this Placement. */
			notes?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Number of eStaff onboarding documents that have been received by the Candidate. */
			onboardingDocumentReceivedCount?: number | null;
			/** Number of eStaff onboarding documents that have been sent and completed by the Candidate. */
			onboardingDocumentSentCount?: number | null;
			/** Percentage of eStaff onboarding documents that a Candidate has completed. */
			onboardingPercentComplete?: number | null;
			/** Candidate’s eStaff onboarding status. */
			onboardingStatus?: string | null;
			/** Text description of the stock options package associated with this Placement. */
			optionsPackage?: string | null;
			/** Indicates whether the employee is eligible for hours over 40 to automatically be classified as Overtime. 0 = Eligible, 1 = Exempt. */
			otExemption?: number | null;
			/** Additional hourly fees, if any. */
			otherHourlyFee?: number | null;
			/** Free text field for comments on additional hourly fees. */
			otherHourlyFeeComments?: string | null;
			/** overtimeMarkupPercentage = (clientOvertimeRate - overtimeRate) / overtimeRate. Multiply by 100 to get actual percentage. */
			overtimeMarkUpPercentage?: number | null;
			/** Hourly rate at which the employee will be paid for overtime work. */
			overtimeRate?: number | null;
			/** CorporateUser who owns the JobOrder. The default value is the user who creates the JobOrder and is also the default owner of Placement records created from this JobOrder. The field name in ATS for owner is listed in field maps as jobUserID. */
			owner?: {
				id?: number | null;
			} | null;
			/** Indicates the frequency with which the placement is paid. Used for payroll integrations. */
			payGroup?: string | null;
			/** Rate at which the employee will be paid during regular business hours. This may or may not be used depending on the job type. */
			payRate?: number | null;
			/** Indicates the type of employee for payroll purposes. */
			payrollEmployeeType?: {
				id?: number | null;
			} | null;
			/** Indicates whether the Placement has successfully synced to payroll provider. Used for payroll integrations. */
			payrollSyncStatus?: {
				id?: number | null;
			} | null;
			/** Number of change requests with a status of submitted. */
			pendingChangeRequests?: number | null;
			/** PlacementCertifications associated with this Placement. */
			placementCertifications?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates a code for the position. Used in payroll integrations. */
			positionCode?: string | null;
			/** Percentage of the total gross margin that the recruiting manager will receive. */
			recruitingManagerPercentGrossMargin?: number | null;
			/** Referral fee associated with this Placement, if any. Only used with external Candidate source. */
			referralFee?: number | null;
			/** Configurable list of fee types associated with the referralFee. Only used with external Candidate source. */
			referralFeeType?: string | null;
			/** Name/title of the person to whom this position will report. */
			reportTo?: string | null;
			/** Hourly margin in dollars, calculated using burden and other costs. */
			reportedMargin?: number | null;
			/** Salary that the employee will receive. This may be either a yearly or hourly salary. See salaryUnit. The default value is 0. */
			salary?: number | null;
			/** Indicates whether the salary is per year or per hour. */
			salaryUnit?: string | null;
			/** Percentage of the total gross margin that the sales manager will receive. */
			salesManagerPercentGrossMargin?: number | null;
			/** Shift associated with this Placement, if applicable. */
			shift?: {
				id?: number | null;
			} | null;
			/** ClientContact who should receive statements associated with this Placement. */
			statementClientContact?: {
				id?: number | null;
			} | null;
			/** Status of the Placement. For example, Approved, Completed, Terminated, and so forth. The default value is “Placed”. */
			status?: string | null;
			/** Tasks associated with this Placement. */
			tasks?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Percentage at which this Placement will be taxed. */
			taxRate?: number | null;
			/** Name of the US State that is the tax state for this Placement. */
			taxState?: string | null;
			/** If the Placement has a status of “Terminated,” this field indicates the reason for termination. */
			terminationReason?: string | null;
			/** Day of the week on which the work week begins for this Placement. 1 = Sunday, 2 = Monday, and so forth. */
			workWeekStart?: number | null;
			/** Umbrella company associated with this Placement. */
			vendorClientCorporation?: {
				id?: number | null;
			} | null;
		} | null;
	};
	'placements.list': {
		data?: Array<{
			/** Unique identifier for this entity. */
			id?: number | null;
			/** Appointments associated with this Placement. */
			appointments?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Number of change requests with a status of approved. */
			approvedChangeRequests?: number | null;
			/** ClientContact who can approve the timecard, if used. Included fields are id, firstName, lastName. */
			approvingClientContact?: {
				id?: number | null;
			} | null;
			/** Another ClientContact who can approve the timecard, if used. Included fields are: id, firstName, lastName */
			backupApprovingClientContact?: {
				id?: number | null;
			} | null;
			/** Indicates the benefits group that is selected for this placement. */
			benefitGroup?: string | null;
			/** ClientContact in charge of processing bills for this Placement. */
			billingClientContact?: {
				id?: number | null;
			} | null;
			/** Frequency with which the client company will be billed for this position, initially copied from the associated ClientCorporation record but can be modified on the Placement record. */
			billingFrequency?: string | null;
			/** BillingProfile that determines billing instructions (invoice destination, delivery method, invoice terms, email recipients) for invoice statements generated from this Placement. Initially copied from the associated JobOrder. Default fields: id */
			billingProfile?: {
				id?: number | null;
			} | null;
			/** Text description of the bonus package for this placement. */
			bonusPackage?: string | null;
			/** Candidate who was placed. Cannot be changed after this record is created. Included fields are id, firstName, lastName. */
			candidate?: {
				id?: number | null;
			} | null;
			/** PlacementChangeRequests for this Placement. */
			changeRequests?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Hourly rate at which the client company will be billed for work done during regular business hours. */
			clientBillRate?: number | null;
			/** Hourly rate at which the client company will be billed for overtime. */
			clientOvertimeRate?: number | null;
			/** Score from BH Automation Client Rating Tool. */
			clientRating?: number | null;
			/** Text field for entering any comments about the Placement. */
			comments?: string | null;
			/** Ids of PlacementCommissions associated with this Placement. */
			commissions?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Text field for Client Cost Center. Drives invoice grouping (placements with the same cost center for the same client will be grouped together). */
			costCenter?: string | null;
			/** Date when the Candidate will begin work. */
			dateBegin?: number | null;
			/** Date when a pending change to the client bill rate will take effect. */
			dateClientEffective?: number | null;
			/** Date when the job will end. For a permanent placement, this is null. */
			dateEnd?: number | null;
			/** Date on which the Placement was last modified. */
			dateLastModified?: number | null;
			/** Number of days the Candidate is guaranteed for this job. If the Candidate leaves the job before working this many days, the ClientCompany may not have to pay its fee; see daysProRated. Used for Permanent placements. */
			daysGuaranteed?: number | null;
			/** Indicates how many days the Candidate must work before the Client Corporation will be expected to pay a prorated portion of the fee. Used for Permanent placements. For example, if daysGuaranteed = 90 and daysProRated = 30, then if the Candidate works 29 days no fee is due, but if the Candidate… */
			daysProRated?: number | null;
			/** Duration of the job in weeks. You can use this property in addition to dateEnd. */
			durationWeeks?: number | null;
			/** Type of employee. For example, W2, 1099, Employee, Contractor, and so forth. */
			employeeType?: string | null;
			/** Indicates Date on which paid employment begins for this placement. Can be different from placement start date. Used for payroll integrations. */
			employmentStartDate?: number | null;
			/** Employment type. */
			employmentType?: string | null;
			/** Number of credentials on requirements of this placement that are expiring within the next 30 days or already expired. */
			expiringCredentials?: number | null;
			/** Fee (expressed as a decimal) that the company will receive for this placement. */
			fee?: number | null;
			/** Hours during which the employee will work. */
			hoursOfOperation?: string | null;
			/** Number of hours per day that the employee will work. */
			hoursPerDay?: number | null;
			/** Not supported in this release. Amenities available as part of the housing arrangement for this Placement, if applicable. */
			housingAmenities?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Id of the corporate user serving as manager of the housing arrangements, if applicable. */
			housingManagerID?: number | null;
			/** Status of the Placement Housing, if applicable. */
			housingStatus?: string | null;
			/** Number of requirements on this placement that are incomplete. */
			incompleteRequirements?: number | null;
			/** Not supported in this release. Id of the InvoiceGroup object associated with this Placement. */
			invoiceGroupID?: number | null;
			/** Name of the invoice group associated with this Placement. */
			invoiceGroupName?: string | null;
			/** Not supported in this release. Id of the Invoice object associated with this Placement. This field is used for Permanent placements since only a single invoice is needed. */
			invoiceID?: number | null;
			/** Not supported in this release. Invoice Items associated with this Placement. */
			invoiceItems?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Work from Home sourced from the associated JobOrder record. Can be changed if not set on JobOrder. */
			isWorkFromHome?: boolean | null;
			/** Location sourced from the associated JobOrder record. */
			jobLocation?: {
				id?: number | null;
			} | null;
			/** JobOrder associated with this Placement. Cannot be changed after this record is created. */
			jobOrder?: {
				id?: number | null;
			} | null;
			/** JobSubmission associated with this Placement. */
			jobSubmission?: {
				id?: number | null;
			} | null;
			/** Pay and Bill corporations only: Used to store the date and time of the last known sync a Bullhorn placement was synced into Bullhorn Time & Expense. This field should only appear if a corporation is WFR enabled and PeopleNet Front Office Integration enabled. */
			lastBteSyncDate?: number | null;
			/** Location sourced from the ClientCorporation record associated to this Placement by way of the Location entity. */
			location?: {
				id?: number | null;
			} | null;
			/** markupPercentage = (clientBillRate - payRate) / payRate. Multiply by 100 to get actual percentage. */
			markUpPercentage?: number | null;
			/** Notes associated with this Placement. */
			notes?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Number of eStaff onboarding documents that have been received by the Candidate. */
			onboardingDocumentReceivedCount?: number | null;
			/** Number of eStaff onboarding documents that have been sent and completed by the Candidate. */
			onboardingDocumentSentCount?: number | null;
			/** Percentage of eStaff onboarding documents that a Candidate has completed. */
			onboardingPercentComplete?: number | null;
			/** Candidate’s eStaff onboarding status. */
			onboardingStatus?: string | null;
			/** Text description of the stock options package associated with this Placement. */
			optionsPackage?: string | null;
			/** Indicates whether the employee is eligible for hours over 40 to automatically be classified as Overtime. 0 = Eligible, 1 = Exempt. */
			otExemption?: number | null;
			/** Additional hourly fees, if any. */
			otherHourlyFee?: number | null;
			/** Free text field for comments on additional hourly fees. */
			otherHourlyFeeComments?: string | null;
			/** overtimeMarkupPercentage = (clientOvertimeRate - overtimeRate) / overtimeRate. Multiply by 100 to get actual percentage. */
			overtimeMarkUpPercentage?: number | null;
			/** Hourly rate at which the employee will be paid for overtime work. */
			overtimeRate?: number | null;
			/** CorporateUser who owns the JobOrder. The default value is the user who creates the JobOrder and is also the default owner of Placement records created from this JobOrder. The field name in ATS for owner is listed in field maps as jobUserID. */
			owner?: {
				id?: number | null;
			} | null;
			/** Indicates the frequency with which the placement is paid. Used for payroll integrations. */
			payGroup?: string | null;
			/** Rate at which the employee will be paid during regular business hours. This may or may not be used depending on the job type. */
			payRate?: number | null;
			/** Indicates the type of employee for payroll purposes. */
			payrollEmployeeType?: {
				id?: number | null;
			} | null;
			/** Indicates whether the Placement has successfully synced to payroll provider. Used for payroll integrations. */
			payrollSyncStatus?: {
				id?: number | null;
			} | null;
			/** Number of change requests with a status of submitted. */
			pendingChangeRequests?: number | null;
			/** PlacementCertifications associated with this Placement. */
			placementCertifications?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Indicates a code for the position. Used in payroll integrations. */
			positionCode?: string | null;
			/** Percentage of the total gross margin that the recruiting manager will receive. */
			recruitingManagerPercentGrossMargin?: number | null;
			/** Referral fee associated with this Placement, if any. Only used with external Candidate source. */
			referralFee?: number | null;
			/** Configurable list of fee types associated with the referralFee. Only used with external Candidate source. */
			referralFeeType?: string | null;
			/** Name/title of the person to whom this position will report. */
			reportTo?: string | null;
			/** Hourly margin in dollars, calculated using burden and other costs. */
			reportedMargin?: number | null;
			/** Salary that the employee will receive. This may be either a yearly or hourly salary. See salaryUnit. The default value is 0. */
			salary?: number | null;
			/** Indicates whether the salary is per year or per hour. */
			salaryUnit?: string | null;
			/** Percentage of the total gross margin that the sales manager will receive. */
			salesManagerPercentGrossMargin?: number | null;
			/** Shift associated with this Placement, if applicable. */
			shift?: {
				id?: number | null;
			} | null;
			/** ClientContact who should receive statements associated with this Placement. */
			statementClientContact?: {
				id?: number | null;
			} | null;
			/** Status of the Placement. For example, Approved, Completed, Terminated, and so forth. The default value is “Placed”. */
			status?: string | null;
			/** Tasks associated with this Placement. */
			tasks?: {
				total?: number | null;
				data?: Array<{
					id?: number | null;
				}> | null;
			} | null;
			/** Percentage at which this Placement will be taxed. */
			taxRate?: number | null;
			/** Name of the US State that is the tax state for this Placement. */
			taxState?: string | null;
			/** If the Placement has a status of “Terminated,” this field indicates the reason for termination. */
			terminationReason?: string | null;
			/** Day of the week on which the work week begins for this Placement. 1 = Sunday, 2 = Monday, and so forth. */
			workWeekStart?: number | null;
			/** Umbrella company associated with this Placement. */
			vendorClientCorporation?: {
				id?: number | null;
			} | null;
		}> | null;
		start?: number | null;
		count?: number | null;
		total?: number | null;
	};
	'placements.update': {
		changedEntityId?: number | null;
		changeType?: string | null;
	};
};
