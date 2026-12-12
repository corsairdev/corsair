// Generated from Leapsome's OpenAPI spec (https://api.leapsome.com/v1/api-docs/swagger-ui-init.js,
// fetched 2026-12-12); leapsome-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type LeapsomeJsonValue =
	| null
	| boolean
	| number
	| string
	| LeapsomeJsonValue[]
	| { [key: string]: LeapsomeJsonValue | undefined };

export const LEAPSOME_OPERATION_IDS = [
	'absences.list',
	'accessRoles.list',
	'api.getInfo',
	'documentCategories.list',
	'documents.upload',
	'employees.list',
	'employees.updateAccessRoles',
	'employments.list',
	'feedback.createInstant',
	'feedback.createPraise',
	'feedback.createPrivateNote',
	'feedback.list',
	'goalComments.list',
	'goalTags.list',
	'goals.get',
	'goals.list',
	'initiatives.update',
	'keyResults.update',
	'payrollCycles.list',
	'payrollParticipants.list',
	'recruitingApplicationNotes.create',
	'recruitingApplications.archive',
	'recruitingApplications.create',
	'recruitingApplications.get',
	'recruitingApplications.list',
	'recruitingApplications.move',
	'recruitingApplications.uploadResume',
	'recruitingArchiveReasons.list',
	'recruitingCandidates.get',
	'recruitingCandidates.list',
	'recruitingCandidates.update',
	'recruitingJobs.get',
	'recruitingJobs.list',
	'recruitingSources.list',
	'recruitingStages.list',
	'reviewCycles.get',
	'reviewCycles.list',
	'reviewParticipants.getOverview',
	'reviewParticipants.list',
	'surveyComments.list',
	'surveyResponses.list',
	'surveys.list',
	'timePunches.create',
	'timesheets.list',
	'workLocations.list',
] as const;

export type LeapsomeOperationId = (typeof LEAPSOME_OPERATION_IDS)[number];

export type LeapsomePublicUserAccessRoleCustomConfigurationInput = {
	/** Access role ID this custom user scope belongs to */
	accessRole: string;
	userSpecificAccessScope: LeapsomePublicUserSpecificAccessScopeInput;
};

export type LeapsomePublicUserSpecificAccessScopeInput = {
	include: {
		/** User IDs the target employee may access when using this role */
		users: Array<string>;
	};
};

export type LeapsomeAbsence = {
	/** Unique identifier for the absence */
	_id?: string | null;
	/** When the absence was created */
	createdAt?: string | null;
	/** When the absence was last modified */
	updatedAt?: string | null;
	/** ID of the user taking the absence */
	userId?: string | null;
	/** Start date and time of the absence */
	start?: string | null;
	/** Start time of the absence (HH:mm format) */
	startDayTime?: string | null;
	/** Duration type for the start day of the absence */
	startDayDuration?: string | null;
	/** End date and time of the absence */
	end?: string | null;
	/** End time of the absence (HH:mm format) */
	endDayTime?: string | null;
	/** Duration type for the end day of the absence */
	endDayDuration?: string | null;
	/** Type of absence being taken */
	absenceType?: string | null;
	/** Activity type classification of the absence */
	activityType?: string | null;
	/** Current status of the absence */
	status?: string | null;
	/** Approval status of the absence request. Uses the same values as `absenceApprovalStatus` in workflow webhooks. `notNeeded` and `autoApproved` mean that no approver had to act. */
	absenceApprovalStatus?: string | null;
	/** Unit of time used for measuring the absence duration */
	timeUnit?: string | null;
	/** Optional comment or note about the absence */
	comment?: string | null;
	/** Actual duration of the absence in the specified time unit */
	actualAbsenceDuration?: number | null;
};

export type LeapsomeComment = {
	id?: string | null;
	/** The comment body which can contain html tags */
	content?: string | null;
	sender?: {
		id?: string | null;
		firstname?: string | null;
		lastname?: string | null;
		picture?: string | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LeapsomeComments = {
	data?: Array<LeapsomeComment> | null;
};

export type LeapsomeCreateFeedbackResponse = {
	/** ID of the created feedback item */
	id?: string | null;
};

export type LeapsomeCreatePraiseResponse = {
	/** ID of the created feedback item */
	id?: string | null;
};

export type LeapsomeDocumentCategory = {
	/** Category ID. Use this value as the `category` field when uploading documents. */
	id?: string | null;
	/** Display name of the category */
	name?: string | null;
};

export type LeapsomeEmployee = {
	/** Leapsome user ID */
	id?: string | null;
	/** Employee email address */
	email?: string | null;
	/** Employee's personal (private) email address. Only returned when the API token has read access to the personal email attribute (Super Admin and Admin by default); null otherwise or when not set. */
	personalEmail?: string | null;
	/** Employee first name */
	firstname?: string | null;
	/** Employee last name */
	lastname?: string | null;
	/** Employee middle name */
	middlename?: string | null;
	/** Employee full name */
	fullname?: string | null;
	/** Employee displayed/preferred name */
	displayedName?: string | null;
	/** Current status of the employee */
	status?: string | null;
	/** Current lifecycle status of the employee */
	lifecycleStatus?: string | null;
	/** HRIS employee ID (the customer-defined identifier), distinct from the Leapsome user ID. Only returned when the API token has read access to the employee ID attribute. */
	employeeId?: string | null;
	/** The employment type (standard values: internalFullTime, internalPartTime, externalContractor, externalFreelancer). Only returned when the API token has read access to the employment type attribute. */
	employmentType?: string | null;
	/** Employee's legal gender. Only returned when the API token has read access to the legal gender attribute. */
	gender?: string | null;
	/** Employee's date of birth. Only returned when the API token has read access to the birthday attribute. */
	birthday?: string | null;
	manager?: {
		id?: string | null;
		name?: string | null;
	} | null;
	additionalManagers?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	indirectManagers?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	/** Employee start date */
	startDate?: string | null;
	/** Employee end date. This is also the employee's termination date: the "Termination date" HRIS attribute maps to this field, so payroll integrations should read the termination date from `endDate`. Returned when the API token has read access to the end/termination date attribute. */
	endDate?: string | null;
	/** Employee phone number */
	phone?: string | null;
	/** Employee's home address. Each sub-field is only returned when the API token has read access to the corresponding address attribute. */
	address?: {
		/** Street and house number */
		street?: string | null;
		/** Additional address line */
		addition?: string | null;
		/** City */
		city?: string | null;
		/** Postal code / ZIP */
		postcode?: string | null;
		/** State / province / administrative division */
		state?: string | null;
		/** Country */
		country?: string | null;
	} | null;
	/** Teams the employee belongs to */
	teams?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	/** Departments the employee belongs to */
	departments?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	/** Business units the employee belongs to */
	businessUnits?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	/** Cost centers the employee belongs to */
	costCenters?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	/** Divisions the employee belongs to */
	divisions?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	/** Other groups the employee belongs to */
	otherGroups?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	/** Employee's level */
	level?: string | null;
	/** Employee's job title */
	title?: string | null;
	/** Employee's work location */
	workLocation?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** Employee's compensation information */
	compensation?: {
		/** Employee's salary amount */
		salary?: number | null;
		/** Currency of the salary */
		currency?: string | null;
		/** Salary remuneration period */
		frequency?: string | null;
	} | null;
	/** Employee's additional compensations */
	additionalCompensations?: Array<{
		/** Compensation ID */
		id?: string | null;
		/** Name of the compensation */
		name?: string | null;
		/** Amount of the compensation */
		amount?: number | null;
		/** Type of the compensation amount */
		amountType?: string | null;
		/** Recurrence of the compensation */
		recurrence?: string | null;
		/** Comment for the compensation */
		comment?: string | null;
		/** Effective date of the compensation */
		effectiveAt?: string | null;
		/** Valid until date of the compensation */
		validUntil?: string | null;
	}> | null;
	/** Employee's bank account holder details. Only the account holder name(s) are exposed; sensitive fields such as IBAN, BIC, and account numbers are never returned by the public API. Each sub-field is only returned when the API token has read access to the corresponding bank details attribute. */
	bankDetails?: {
		/** Name of the bank account holder */
		nameOnAccount?: string | null;
		/** Name of a different account holder, when applicable */
		differentAccountHolder?: string | null;
	} | null;
	/** Custom attributes defined for the employee */
	customAttributes?: Record<string, LeapsomeJsonValue> | null;
};

export type LeapsomeEmployeeList = {
	data?: Array<LeapsomeEmployee> | null;
	meta?: {
		/** Current page number */
		page?: number | null;
		/** Number of items per page */
		pageSize?: number | null;
		/** Total number of employees */
		totalCount?: number | null;
	} | null;
};

export type LeapsomeEmployment = {
	/** Deterministic identifier of the employment segment, composed of the employee's Leapsome user ID and the segment's effective date (or the suffix "-start" for anchor records whose hiring date the token cannot read). */
	id?: string | null;
	/** Leapsome user ID of the employee this employment belongs to. */
	employee?: string | null;
	/** The position's job title. */
	title?: string | null;
	/** The employment type (standard values: internalFullTime, internalPartTime, externalContractor, externalFreelancer). Matches the representation returned by /employees. */
	employmentType?: string | null;
	/** The position's FLSA code. */
	flsaCode?: string | null;
	/** Base pay at the start of the segment, in the same shape as the /employees compensation object. Null when the calling token's access roles cannot read the compensation attributes. */
	compensation?: {
		/** The base salary, in major currency units. */
		salary?: number | null;
		/** The salary's currency code (ISO 4217, lowercased). */
		currency?: string | null;
		/** The time period the salary covers. */
		frequency?: string | null;
	} | null;
	/** The date this employment segment became effective. */
	effectiveAt?: string | null;
	/** End of this segment (start of the next employment record for the same employee); null for the currently-effective segment. */
	effectiveUntil?: string | null;
	/** When the underlying change that opened this segment was created. */
	createdAt?: string | null;
	/** When the underlying change that opened this segment was last modified. */
	updatedAt?: string | null;
};

export type LeapsomeEmploymentList = {
	data?: Array<LeapsomeEmployment> | null;
	meta?: {
		/** Current page number */
		page?: number | null;
		/** Number of items per page */
		pageSize?: number | null;
		/** Total number of employment records */
		totalCount?: number | null;
	} | null;
};

export type LeapsomeFeedbackItem = {
	/** Feedback item ID */
	id?: string | null;
	/** Type of feedback */
	type?: string | null;
	/** The user who sent the feedback */
	sender?: {
		/** Sender user ID (null if anonymous) */
		id?: string | null;
		/** Sender display name ("Anonymous" if anonymous) */
		name?: string | null;
	} | null;
	/** Users or teams who received the feedback */
	receivers?: Array<{
		/** Receiver user or team ID */
		id?: string | null;
		/** Receiver display name */
		name?: string | null;
	}> | null;
	/** The feedback message content */
	message?: string | null;
	/** Badge attached to the feedback (praise only) */
	badge?: {
		/** Badge name */
		name?: string | null;
		/** Badge icon path */
		icon?: string | null;
	} | null;
	/** Visibility level of the feedback */
	visibility?: string | null;
	/** When the feedback was created */
	createdAt?: string | null;
	/** Number of likes on the feedback */
	likesCount?: number | null;
	/** Number of comments on the feedback */
	commentsCount?: number | null;
};

export type LeapsomeFeedbackList = {
	data?: Array<LeapsomeFeedbackItem> | null;
	meta?: {
		/** Number of results skipped */
		offset?: number | null;
		/** Maximum number of results returned */
		limit?: number | null;
		/** Total number of feedback items */
		totalCount?: number | null;
	} | null;
};

export type LeapsomeGoal = {
	id?: string | null;
	type?: string | null;
	user?: (LeapsomeUser & LeapsomeJsonValue) | null;
	/** Information about the team, that's assigned to this goal. Will be `null` for User and Company goals. */
	team?: {
		id?: string | null;
		name?: string | null;
	} | null;
	name?: string | null;
	description?: string | null;
	contributors?: Array<LeapsomeUser> | null;
	progress?: number | null;
	status?: string | null;
	managedBy?: LeapsomeUser | null;
	tags?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	deadline?: string | null;
	keyResults?: Array<LeapsomeKeyResults> | null;
	parent?: LeapsomeParentGoal | null;
	progressStatus?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LeapsomeKeyResults = {
	id?: string | null;
	name?: string | null;
	metric?: {
		type?: string | null;
		start?: number | null;
		end?: number | null;
		current?: number | null;
	} | null;
	weight?: number | null;
	ownerUser?: LeapsomeUser | null;
	ownerTeam?: {
		id?: string | null;
		name?: string | null;
	} | null;
	contributors?: Array<LeapsomeUser> | null;
	contributorTeams?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
};

export type LeapsomeMeta = {
	/** number of results returned in this request */
	count?: number | null;
	/** Will be set to `null` if complete set have been returned. */
	cursor?: string | null;
	/** URL of the next result page. `null` means no more results available. */
	nextPage?: string | null;
};

export type LeapsomePaginatedGoals = {
	meta?: LeapsomeMeta | null;
	data?: Array<LeapsomeGoal> | null;
};

export type LeapsomeParentGoal = {
	_id?: string | null;
	name?: string | null;
	status?: string | null;
} | null;

export type LeapsomePayrollCycle = {
	/** Payroll cycle ID */
	id?: string | null;
	/** Name of the payroll cycle */
	name?: string | null;
	/** Current status of the payroll cycle */
	status?: string | null;
	/** Start date of the payroll period */
	startAt?: string | null;
	/** End date of the payroll period */
	endAt?: string | null;
	/** Start date of the custom period */
	customPeriodStartAt?: string | null;
	/** End date of the custom period */
	customPeriodEndAt?: string | null;
	/** Start date of the review period */
	reviewStartAt?: string | null;
	/** Start date of the approval period */
	approvalStartAt?: string | null;
	/** Date when the payroll cycle was approved */
	approvedAt?: string | null;
	/** User ID of the user who approved the payroll cycle */
	approvedBy?: string | null;
	/** Type of prorate used for the payroll cycle */
	prorateType?: string | null;
	compensations?: {
		/** Custom name for the salary type */
		salaryTypeCustomName?: string | null;
		/** Custom name for the base salary */
		baseSalaryCustomName?: string | null;
		/** Custom name for the salary per hour */
		salaryPerHourCustomName?: string | null;
		/** Custom name for the compensable time */
		compensableTimeCustomName?: string | null;
		/** Custom name for the hours worked */
		hoursWorkedCustomName?: string | null;
		/** Custom name for the paid absences */
		paidAbsencesCustomName?: string | null;
		/** Custom name for the paid breaks */
		paidBreaksCustomName?: string | null;
	} | null;
	/** When the payroll cycle was created */
	createdAt?: string | null;
	/** When the payroll cycle was last updated */
	updatedAt?: string | null;
};

export type LeapsomePayrollCycleList = {
	data?: Array<LeapsomePayrollCycle> | null;
	meta?: {
		/** Current page number */
		page?: number | null;
		/** Number of items per page */
		pageSize?: number | null;
		/** Total number of payroll cycles */
		totalCount?: number | null;
	} | null;
};

export type LeapsomePayrollCycleParticipant = {
	/** Payroll cycle participant ID */
	id?: string | null;
	/** Name of the participant */
	name?: string | null;
	/** Email address of the participant */
	email?: string | null;
	/** Compensations of the participant. Individual values are omitted or null when they are not available in the payroll cycle snapshot. */
	compensations?: Array<{
		/** Name of the compensation. Not available when the underlying compensation type has been deleted. */
		name?: string | null;
		/** Amount of the compensation */
		amount?: number | null;
		/** Type of the compensation. Not available when the underlying compensation type has been deleted. */
		amountType?: string | null;
		/** Recurrence of the compensation */
		recurrence?: string | null;
		/** Comment for the compensation */
		comment?: string | null;
		/** Effective date of the compensation */
		effectiveAt?: string | null;
		/** Valid until date of the compensation */
		validUntil?: string | null;
	}> | null;
	/** Salary periods of the participant. Individual values are omitted or null when the payroll calculation could not determine them, for example the base salary of an hourly employee whose proration could not be completed. */
	salaryInfoPeriods?: Array<{
		currency?: string | null;
		/** Salary for the period */
		salary?: number | null;
		/** Remuneration period of the salary */
		salaryRemunerationPeriod?: string | null;
		/** Type of the compensation */
		compensationType?: string | null;
		/** Base salary for the period */
		baseSalary?: number | null;
	}> | null;
	/** Whether the participant is active in the payroll cycle */
	isActiveParticipant?: boolean | null;
};

export type LeapsomePayrollCycleParticipantList = {
	data?: Array<LeapsomePayrollCycleParticipant> | null;
	meta?: {
		/** Current page number */
		page?: number | null;
		/** Number of items per page */
		pageSize?: number | null;
		/** Total number of participants */
		totalCount?: number | null;
	} | null;
};

export type LeapsomePublicAccessRole = {
	/** Access role ID */
	id?: string | null;
	/** Display name of the access role */
	name?: string | null;
	/** How user scope is determined for this role */
	userScopeType?: string | null;
	/** Whether this is a built-in system role */
	isSystemDefault?: boolean | null;
	/** System default role identifier when `isSystemDefault` is true */
	systemDefaultType?: string | null;
	/** Whether the role is active */
	active?: boolean | null;
};

export type LeapsomePublicUserAccessRoleCustomConfiguration = {
	/** Access role ID this custom user scope belongs to */
	accessRole?: string | null;
	userSpecificAccessScope?: LeapsomePublicUserSpecificAccessScope | null;
};

export type LeapsomePublicUserSpecificAccessScope = {
	include?: {
		/** User IDs the target employee may access when using this role */
		users?: Array<string> | null;
	} | null;
};

export type LeapsomePunchEmployeeResponse = {
	data?:
		| (LeapsomeTimeTrackingWidgetState & {
				punch?: LeapsomeTimeTrackingPunchResult | null;
		  })
		| null;
	__v2?: boolean | null;
};

export type LeapsomeRecruitingApplication = {
	id?: string | null;
	candidateId?: string | null;
	jobId?: string | null;
	stage?: {
		id?: string | null;
		name?: string | null;
		category?: string | null;
	} | null;
	outcome?: string | null;
	source?: LeapsomeRecruitingNamedReference | null;
	archiveReason?: {
		id?: string | null;
		name?: string | null;
		type?: string | null;
	} | null;
	hasResume?: boolean | null;
	appliedAt?: string | null;
	hiredAt?: string | null;
	archivedAt?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LeapsomeRecruitingArchiveReason = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	requiresNotes?: boolean | null;
};

/** Anonymized candidates, and candidates whose erasure is running, have `isAnonymized` true and every personal field null. */
export type LeapsomeRecruitingCandidate = {
	id?: string | null;
	isAnonymized?: boolean | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phone?: string | null;
	linkedInUrl?: string | null;
	preferredName?: string | null;
	currentTitle?: string | null;
	currentCompany?: string | null;
	location?: string | null;
	earliestStartDate?: string | null;
	/** The candidate's tags. Read only: change them in Leapsome. Empty for an anonymized candidate. */
	tags?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	hasResume?: boolean | null;
	/** The candidate's applications the key may read. */
	applicationIds?: Array<string> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LeapsomeRecruitingJob = {
	id?: string | null;
	title?: string | null;
	status?: string | null;
	/** True when the job is published and has a pipeline. */
	canReceiveApplications?: boolean | null;
	employmentType?: string | null;
	department?: LeapsomeRecruitingNamedReference | null;
	location?: LeapsomeRecruitingNamedReference | null;
	publishedAt?: string | null;
	closedAt?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LeapsomeRecruitingNamedReference = {
	id?: string | null;
	name?: string | null;
};

export type LeapsomeRecruitingPageMeta = {
	/** Number of matching records over all pages. */
	totalCount?: number | null;
	/** Number of records before this page, (page - 1) * pageSize. */
	offset?: number | null;
	/** Same as pageSize. */
	limit?: number | null;
	page?: number | null;
	pageSize?: number | null;
	/** True when a later page has records. */
	hasMoreResults?: boolean | null;
};

export type LeapsomeRecruitingStage = {
	id?: string | null;
	name?: string | null;
	category?: string | null;
	order?: number | null;
};

export type LeapsomeSurvey = {
	/** Survey ID */
	id?: string | null;
	name?: string | null;
	/** Survey status as shown in Leapsome */
	status?: string | null;
	/** How often the survey runs, for example "once" or "every month" */
	frequency?: string | null;
	isAnonymous?: boolean | null;
	/** Minimum number of respondents before answers of a round are shown */
	anonymityThreshold?: number | null;
	/** If true, survey answers include the respondents' demographics */
	rawDataExportEnabled?: boolean | null;
	questionCount?: number | null;
	createdAt?: string | null;
	rounds?: Array<LeapsomeSurveyRound> | null;
};

export type LeapsomeSurveyAnswersMeta = {
	/** Number of items before this page (page × pageSize) */
	offset?: number | null;
	/** Same as pageSize */
	limit?: number | null;
	/** Current page number */
	page?: number | null;
	/** Maximum number of items per page */
	pageSize?: number | null;
	/** True if a next page exists */
	hasMoreResults?: boolean | null;
	/** Total number of items, without the ones left out for anonymity */
	totalCount?: number | null;
};

export type LeapsomeSurveyComment = LeapsomeSurveyResponse & {
	comment?: string | null;
	/** One team of the respondent, only when enough people of that team answered in the round. Only for surveys without the raw data export. */
	commenterTeam?: string | null;
};

export type LeapsomeSurveyCommentList = {
	data?: Array<LeapsomeSurveyComment> | null;
	meta?: LeapsomeSurveyAnswersMeta | null;
};

export type LeapsomeSurveyList = {
	data?: Array<LeapsomeSurvey> | null;
	meta?: {
		/** Number of results skipped */
		offset?: number | null;
		/** Maximum number of results returned */
		limit?: number | null;
		/** Total number of surveys */
		totalCount?: number | null;
	} | null;
};

export type LeapsomeSurveyResponse = {
	/** Start of the round. For surveys that run per employee, the answer date instead: with the time when the survey is not anonymous, as a day without the time when the survey is anonymous and its raw data export is enabled. */
	roundDate?: string | null;
	question?: {
		id?: string | null;
		text?: string | null;
		category?: string | null;
		categoryId?: string | null;
	} | null;
	/** Score on the question's scale. Null for answers without a score. */
	score?: number | null;
	scaleType?: string | null;
	/** Selected options of a multiple choice question, separated by commas */
	multipleChoice?: string | null;
	/** Left out for anonymous surveys */
	participant?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** Left out for anonymous surveys */
	answeredAt?: string | null;
	/** Only for surveys that are not anonymous or have the raw data export enabled */
	demographics?: {
		/** Team names, separated by commas */
		teams?: string | null;
		manager?: string | null;
		location?: string | null;
		age?: number | null;
		/** Tenure in years */
		tenure?: number | null;
		gender?: string | null;
		/** The respondent's employment start date. Only for surveys that are not anonymous and run per employee. */
		employmentStartDate?: string | null;
		/** The respondent's employment end date. Only for surveys that are not anonymous and run per employee. */
		employmentEndDate?: string | null;
		/** Single select, multi select and yes/no attributes only */
		customAttributes?: Array<{
			id?: string | null;
			name?: string | null;
			value?: (string | number | boolean | Array<string>) | null;
		}> | null;
	} | null;
};

export type LeapsomeSurveyResponseList = {
	data?: Array<LeapsomeSurveyResponse> | null;
	meta?: LeapsomeSurveyAnswersMeta | null;
};

export type LeapsomeSurveyRound = {
	id?: string | null;
	start?: string | null;
	end?: string | null;
	deadline?: string | null;
	/** Who was invited to and answered the round, as on the survey's Participation tab. Null for a round of an anonymous survey that fewer people answered than the anonymity threshold, because the Participation tab hides it too. */
	participation?: {
		invited?: number | null;
		responded?: number | null;
		/** Share of invited people who responded, in percent */
		rate?: number | null;
	} | null;
};

export type LeapsomeTag = {
	id?: string | null;
	name?: string | null;
	status?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type LeapsomeTags = Array<LeapsomeTag>;

export type LeapsomeTimeTrackingPunchNotice = {
	/** Stable code to branch on; `message` is human-readable and may change. */
	code?: string | null;
	message?: string | null;
	details?: {
		/** DUPLICATE_PUNCH. The punch or clock-in/clock-out the window was measured from. */
		previousPunchAt?: string | null;
		/** DUPLICATE_PUNCH without a direction. What a toggle would have done. */
		possibleAction?: string | null;
		/** DIRECTION_CONFLICT and STALE_SESSION_CLOSED. When the open, or closed, session started. */
		sessionStart?: string | null;
		/** STALE_SESSION_CLOSED. The time the session was closed at. */
		closedAt?: string | null;
		/** STALE_SESSION_CLOSED. Whether `closedAt` is the session's latest recorded action or was derived from the policy's maximum daily work hours. */
		closedAtSource?: string | null;
		/** STALE_SESSION_CLOSED. Start of the block that was still running and has no recorded end. */
		unterminatedBlockStart?: string | null;
		/** POLICY_REJECTED and TIMESHEET_ENTRY_NOT_SAVED. Why the clock-in was refused or the entry was not saved. */
		reason?: string | null;
		/** TIMESHEET_ENTRY_NOT_SAVED. Whether a retry of the same `eventId` can complete the save. */
		retryable?: boolean | null;
	} | null;
};

export type LeapsomeTimeTrackingPunchResult = {
	eventId?: string | null;
	/** The instant the punch was resolved at. */
	timestamp?: string | null;
	/** The direction sent with the punch, or null when none was sent. */
	direction?: string | null;
	result?: string | null;
	notices?: Array<LeapsomeTimeTrackingPunchNotice> | null;
};

export type LeapsomeTimeTrackingWidgetBlock = {
	_id?: string | null;
	start?: string | null;
	end?: string | null;
	type?: string | null;
	project?: {
		_id?: string | null;
		title?: string | null;
		client?: string | null;
	} | null;
	comment?: string | null;
};

export type LeapsomeTimeTrackingWidgetState = {
	timeBlocks?: Array<LeapsomeTimeTrackingWidgetBlock> | null;
	serverNow?: string | null;
};

export type LeapsomeTimesheet = {
	/** Timesheet ID */
	id?: string | null;
	user?: {
		id?: string | null;
		name?: string | null;
		/** Employee email address */
		email?: string | null;
	} | null;
	/** Current status of the timesheet */
	status?: string | null;
	/** Start date of the timesheet period */
	startDate?: string | null;
	/** End date of the timesheet period */
	endDate?: string | null;
	/** Total hours worked in the period (duration in ISO 8601 format) */
	hoursWorked?: string | null;
	/** Total compensable hours in the period (duration in ISO 8601 format) */
	compensableHours?: string | null;
	/** Total overtime hours in the period (duration in ISO 8601 format) */
	overtimeHours?: string | null;
	/** Total work duration in the period (duration in ISO 8601 format) */
	workDuration?: string | null;
	/** Projects the employee worked on in the timesheet period */
	projects?: Array<{
		id?: string | null;
		title?: string | null;
	}> | null;
};

export type LeapsomeTimesheetList = {
	data?: Array<LeapsomeTimesheet> | null;
	meta?: {
		/** Current page number */
		page?: number | null;
		/** Number of items per page */
		pageSize?: number | null;
		/** Total number of timesheets */
		totalCount?: number | null;
	} | null;
};

export type LeapsomeUpdateEmployeeAccessRolesResponse = {
	userId?: string | null;
	accessRoleIds?: Array<string> | null;
	accessRoleCustomConfigurations?: Array<LeapsomePublicUserAccessRoleCustomConfiguration> | null;
};

export type LeapsomeUploadUserDocumentResponse = {
	/** ID of the uploaded document */
	id?: string | null;
};

export type LeapsomeUser = {
	id?: string | null;
	email?: string | null;
	fullName?: string | null;
	preferredName?: string | null;
};

export type LeapsomeWorkLocation = {
	/** Work location ID */
	id?: string | null;
	/** Name of the work location */
	name?: string | null;
	/** Current status of the work location */
	status?: string | null;
	/** Whether this is a remote work location */
	remote?: boolean | null;
	/** Default currency for this work location */
	currency?: string | null;
	/** Street address */
	street?: string | null;
	/** ZIP/postal code */
	zip?: string | null;
	/** City */
	city?: string | null;
	/** State/province/administrative division */
	administrativeDivision?: string | null;
	/** Country */
	country?: string | null;
	/** Date format used in this work location */
	dateFormat?: string | null;
	/** Whether this is the primary work location */
	primary?: boolean | null;
	/** When the work location was created */
	createdAt?: string | null;
	/** When the work location was last updated */
	updatedAt?: string | null;
};

export type LeapsomeWorkLocationList = {
	data?: Array<LeapsomeWorkLocation> | null;
	meta?: {
		/** Current page number */
		page?: number | null;
		/** Number of items per page */
		pageSize?: number | null;
		/** Total number of work locations */
		totalCount?: number | null;
	} | null;
};

export type LeapsomeOperationInputs = {
	'absences.list': {
		/** Filter absences that start on or after this date */
		absenceStartFrom?: string;
		/** Filter absences that start on or before this date */
		absenceStartUntil?: string;
		/** Filter by absence status */
		status?: 'active' | 'removed' | 'pendingRemoval';
		/** Filter absences for a specific user */
		userId?: string;
		/** Page number for pagination (starts at 1) */
		page?: number;
		/** Number of results per page */
		pageSize?: number;
	};
	'accessRoles.list': Record<string, never>;
	'api.getInfo': Record<string, never>;
	'documentCategories.list': Record<string, never>;
	'documents.upload': {
		/** Leapsome user ID of the document owner */
		userId: string;
		/** The document file to upload (max 25 MB) */
		file: FileInput;
		/** ID of the user document category (from GET /documents/categories) */
		category: string;
		/** Optional human-readable description for the document */
		description?: string;
	};
	'employees.list': {
		/** Filter by employee email address */
		email?: string;
		/** Filter by Leapsome user ID. Note: despite the parameter name, this filters by the Leapsome user ID (the `id` field in the response), not by the HRIS `employeeId` field returned in the response body. */
		employeeId?: string;
		/** Filter by displayed name (partial match, case-insensitive) */
		displayedName?: string;
		/** Filter by user status */
		status?:
			| 'created'
			| 'active'
			| 'invited'
			| 'removed'
			| 'deactivated'
			| 'preBoardingInvited'
			| 'preBoardingActive';
		/** Page number for pagination (starts at 1) */
		page?: number;
		/** Number of results per page */
		pageSize?: number;
	};
	'employees.updateAccessRoles': {
		/** Employee ID whose secondary access roles are being updated */
		userId: string;
		/** Full desired set of secondary access role IDs for the employee. Primary access role IDs are not allowed. */
		accessRoleIds: Array<string>;
		/** User-specific scope configurations for access roles with `userScopeType` set to `userSpecific`. Only `include.users` is supported. */
		accessRoleCustomConfigurations?: Array<LeapsomePublicUserAccessRoleCustomConfigurationInput>;
	};
	'employments.list': {
		/** Filter to employments for a single Leapsome user ID. */
		employeeId?: string;
		/** Sort by effective date, ascending or descending. */
		orderBy?: 'effectiveAt' | '-effectiveAt';
		/** Page number for pagination (starts at 1) */
		page?: number;
		/** Number of results per page */
		pageSize?: number;
	};
	'feedback.createInstant': {
		/** User ID of the sender */
		senderId: string;
		/** User ID of the feedback receiver */
		receiverId: string;
		/** The feedback message content */
		message: string;
		/** Visibility level of the feedback */
		visibility?: 'public' | 'receiver' | 'manager' | 'senderOnly';
	};
	'feedback.createPraise': {
		/** User ID of the sender */
		senderId: string;
		/** User IDs of the praise receivers */
		receiverIds: Array<string>;
		/** The praise message content */
		message: string;
		/** Visibility level of the praise */
		visibility?: 'public' | 'receiver';
	};
	'feedback.createPrivateNote': {
		/** User ID of the sender */
		senderId: string;
		/** User ID the private note is about */
		receiverId: string;
		/** The private note content */
		message: string;
	};
	'feedback.list': {
		/** Filter by feedback type */
		type?: 'praise' | 'instantFeedback';
		/** Filter by receiver user ID */
		receiverId?: string;
		/** Filter by sender user ID */
		senderId?: string;
		/** Number of results to skip */
		offset?: number;
		/** Maximum number of results to return */
		limit?: number;
	};
	'goalComments.list': {
		/** ID of the goal */
		goalId: string;
	};
	'goalTags.list': Record<string, never>;
	'goals.get': {
		/** ID of the goal */
		goalId: string;
	};
	'goals.list': {
		/** select goals containing *any* of the userIds. */
		userId?: Array<string>;
		/** select goals containing *any* of the teamIds. */
		teamId?: Array<string>;
		/** select goals containing *all* of the tagIds. */
		tagId?: Array<string>;
		/** select goals that match by `type` to *any* of the types listed. */
		type?: Array<'company' | 'team' | 'user'>;
		/** search on title, user name and team name fields. Special symbols must be URL-encoded. Search is performed on a whole value of a text field, without splitting it into words (e.g. search for `ark` will match `Marketing`). */
		search?: string;
		/** only include goals that match provided state */
		state?: Array<'live' | 'draft' | 'archived'>;
		/** Maximal number of results in a response */
		limit?: number;
		/** Start showing results from this location. Typically, you do not need to set this parameter manually, it is mainly used in "x-next" header */
		cursor?: string;
	};
	'initiatives.update': {
		/** ID of the goal */
		goalId: string;
		/** ID of the initiative */
		initiativeId: string;
		name?: string;
		description?: string;
		status?: 'notStarted' | 'inProgress' | 'completed' | 'blocked';
	};
	'keyResults.update': {
		/** ID of the goal */
		goalId: string;
		/** ID of the key result */
		keyResultId: string;
		name?: string;
		metric?: {
			type: 'none' | 'numerical' | 'percentage' | 'currency';
			start: number;
			end: number;
			current: number;
		};
		weight?: number;
	};
	'payrollCycles.list': {
		/** Filter by payroll cycle name (partial match, case-insensitive) */
		name?: string;
		/** Filter by payroll cycle status */
		status?: 'draft' | 'active' | 'completed' | 'archived';
		/** Number of results to skip */
		offset?: number;
		/** Maximum number of results to return */
		limit?: number;
	};
	'payrollParticipants.list': {
		/** ID of the payroll cycle */
		payrollCycleId: string;
		/** Filter by employee email address */
		username?: string;
		/** Filter by Leapsome employee ID */
		employeeId?: string;
		/** Number of results to skip */
		offset?: number;
		/** Maximum number of results to return */
		limit?: number;
	};
	'recruitingApplicationNotes.create': {
		applicationId: string;
		/** Optional. One header of 1 to 255 printable ASCII characters without commas; use a new key for every logical request. A repeat of the same request with the same key, from the same API key and to the same endpoint, within 24 hours returns the first response without running the write again, after… */
		idempotencyKey?: string;
		content: string;
	};
	'recruitingApplications.archive': {
		applicationId: string;
		/** Optional. One header of 1 to 255 printable ASCII characters without commas; use a new key for every logical request. A repeat of the same request with the same key, from the same API key and to the same endpoint, within 24 hours returns the first response without running the write again, after… */
		idempotencyKey?: string;
		type: 'rejectedByOrganization' | 'rejectedByCandidate';
		reasonId: string;
		/** Required when the reason has `requiresNotes`. */
		notes?: string;
		/** Sends the candidate emails of the automations this action triggers. Status updates to the job board an application came from are sent either way. */
		notifyCandidate?: boolean;
	};
	'recruitingApplications.create': {
		/** Optional. One header of 1 to 255 printable ASCII characters without commas; use a new key for every logical request. A repeat of the same request with the same key, from the same API key and to the same endpoint, within 24 hours returns the first response without running the write again, after… */
		idempotencyKey?: string;
		jobId: string;
		/** A source from `/recruiting/sources`. */
		sourceId: string;
		/** Defaults to the job's first open stage. */
		stageId?: string;
		firstName: string;
		lastName: string;
		email: string;
		/** Sends the candidate emails of the automations this action triggers. Status updates to the job board an application came from are sent either way. */
		notifyCandidate?: boolean;
		resume?: FileInput;
	};
	'recruitingApplications.get': {
		applicationId: string;
	};
	'recruitingApplications.list': {
		jobId?: string;
		candidateId?: string;
		/** Only records changed at or after this time. ISO 8601 date-time with `Z` or an offset, for example `2026-11-30T09:00:00Z` (URL-encode a `+` offset as `%2B`). To sync, send the time your previous sync started, minus a few minutes: a write that was still saving while the previous sync read can… */
		updatedAfter?: string;
		/** Page number, starting at 1, at most 1000. With the default page size of 100, a list reaches up to 100,000 records; use a larger pageSize or narrower filters beyond that. */
		page?: number;
		pageSize?: number;
	};
	'recruitingApplications.move': {
		applicationId: string;
		/** Optional. One header of 1 to 255 printable ASCII characters without commas; use a new key for every logical request. A repeat of the same request with the same key, from the same API key and to the same endpoint, within 24 hours returns the first response without running the write again, after… */
		idempotencyKey?: string;
		stageId: string;
		/** Sends the candidate emails of the automations this action triggers. Status updates to the job board an application came from are sent either way. */
		notifyCandidate?: boolean;
	};
	'recruitingApplications.uploadResume': {
		applicationId: string;
		/** Optional. One header of 1 to 255 printable ASCII characters without commas; use a new key for every logical request. A repeat of the same request with the same key, from the same API key and to the same endpoint, within 24 hours returns the first response without running the write again, after… */
		idempotencyKey?: string;
		/** PDF, DOC or DOCX, max 25 MB */
		resume: FileInput;
	};
	'recruitingArchiveReasons.list': Record<string, never>;
	'recruitingCandidates.get': {
		candidateId: string;
	};
	'recruitingCandidates.list': {
		/** Required unless `updatedAfter` is sent. URL-encode the value. A `+` in the address must be sent as `%2B`. */
		email?: string;
		/** Only records changed at or after this time. ISO 8601 date-time with `Z` or an offset, for example `2026-11-30T09:00:00Z` (URL-encode a `+` offset as `%2B`). To sync, send the time your previous sync started, minus a few minutes: a write that was still saving while the previous sync read can… */
		updatedAfter?: string;
		/** Page number, starting at 1, at most 1000. With the default page size of 100, a list reaches up to 100,000 records; use a larger pageSize or narrower filters beyond that. */
		page?: number;
		pageSize?: number;
	};
	'recruitingCandidates.update': {
		candidateId: string;
		/** Optional. One header of 1 to 255 printable ASCII characters without commas; use a new key for every logical request. A repeat of the same request with the same key, from the same API key and to the same endpoint, within 24 hours returns the first response without running the write again, after… */
		idempotencyKey?: string;
		firstName?: string;
		lastName?: string;
		phone?: string;
		linkedInUrl?: string;
		preferredName?: string;
		currentTitle?: string;
		currentCompany?: string;
		location?: string;
		/** YYYY-MM-DD or an ISO 8601 date-time. null clears it. */
		earliestStartDate?: string | null;
	};
	'recruitingJobs.get': {
		jobId: string;
	};
	'recruitingJobs.list': {
		status?: 'draft' | 'published' | 'closed' | 'archived';
		/** Only records changed at or after this time. ISO 8601 date-time with `Z` or an offset, for example `2026-11-30T09:00:00Z` (URL-encode a `+` offset as `%2B`). To sync, send the time your previous sync started, minus a few minutes: a write that was still saving while the previous sync read can… */
		updatedAfter?: string;
		/** Page number, starting at 1, at most 1000. With the default page size of 100, a list reaches up to 100,000 records; use a larger pageSize or narrower filters beyond that. */
		page?: number;
		pageSize?: number;
	};
	'recruitingSources.list': Record<string, never>;
	'recruitingStages.list': {
		jobId: string;
	};
	'reviewCycles.get': {
		/** ID of your review cycle */
		reviewCycleId: string;
	};
	'reviewCycles.list': {
		/** Use predefined filters to filter the list: "all" gives all cycles, "draft" all draft cycles, "upcoming" all cycles that haven't been launched yet, "ongoing" all currently ongoing cycles and "complete" all completed cycles. Use "templates" to filter for all templates. */
		filter?: 'all' | 'draft' | 'upcoming' | 'ongoing' | 'complete';
		/** Page number, starting at 0 */
		page?: number;
		/** Page size for pagination */
		pageSize?: number;
		/** ID of the template that the cycle was created from (use filter = "templates" to filter for all templates) */
		template?: string;
		/** Sort by "creationDate" or "kickoffDate" (descending order) */
		sort?: string;
		/** Filter by review cycle name (partial match, case-insensitive) */
		name?: string;
		/** Filter by template name (partial match, case-insensitive) - only returns cycles created from templates */
		templateName?: string;
		/** Filter for review cycles with conversation deadline after the specified date (ISO 8601 format) */
		conversationDeadlineAfter?: string;
		/** Filter for review cycles where any participant was last modified after the specified date (ISO 8601 format) */
		lastModifiedAfter?: string;
	};
	'reviewParticipants.getOverview': {
		/** ID of your review cycle */
		reviewCycleId: string;
		userId: string;
	};
	'reviewParticipants.list': {
		/** ID of your review cycle */
		reviewCycleId: string;
		/** Number of page, starting at 0 */
		page?: number;
		/** Results per page */
		pageSize?: string;
	};
	'surveyComments.list': {
		/** Leapsome ID of the survey */
		surveyId: string;
		/** Page number for pagination (starts at 0) */
		page?: number;
		/** Maximum number of items per page */
		pageSize?: number;
	};
	'surveyResponses.list': {
		/** Leapsome ID of the survey */
		surveyId: string;
		/** Page number for pagination (starts at 0) */
		page?: number;
		/** Maximum number of items per page */
		pageSize?: number;
	};
	'surveys.list': {
		/** Filter by the survey status as shown in Leapsome */
		status?: 'draft' | 'scheduled' | 'live' | 'paused' | 'closed' | 'autorun';
		/** Number of results to skip */
		offset?: number;
		/** Maximum number of results to return */
		limit?: number;
	};
	'timePunches.create': {
		/** Leapsome user ID of the employee whose tracking state is changed */
		userId: string;
		/** Caller-generated idempotency key, unique per employee, e.g. a UUID or the punch's ID in the source system. Reuse it only to retry the same punch; a retry returns the original result without applying the punch again. Reusing it with a different `direction`, `clientTimestamp` or `timezone` is… */
		eventId: string;
		/** The instant of the punch as an ISO 8601 timestamp with an offset (`Z` or `±hh:mm`); UTC with `Z` is recommended. The offset only identifies the instant; the employee's local time comes from `timezone`. When omitted, the punch is recorded at receipt. */
		clientTimestamp?: string | null;
		/** IANA time zone name of the punch location, e.g. the physical terminal (see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Decides the employee's local time for the punch. When omitted, the team's timezone is used, or UTC when the team has none. An unknown name is rejected. */
		timezone?: string | null;
		/** What the terminal knows about the punch. Omit it, or pass null, to let the server toggle the employee's state. */
		direction?: 'in' | 'out' | null;
		/** Comments longer than 1000 characters are saved truncated to the first 1000. The saved comment is returned on the time block. null is treated as no comment. */
		comment?: string | null;
	};
	'timesheets.list': {
		/** Filter by employee email address */
		username?: string;
		/** Filter by Leapsome employee ID */
		employeeId?: string;
		/** Number of results to skip */
		offset?: number;
		/** Maximum number of results to return */
		limit?: number;
	};
	'workLocations.list': {
		/** Filter by specific work location ID */
		workLocationId?: string;
		/** Filter by work location name (partial match, case-insensitive) */
		name?: string;
		/** Filter by work location status */
		status?: 'active' | 'inactive';
		/** Page number for pagination (starts at 1) */
		page?: number;
		/** Number of results per page */
		pageSize?: number;
	};
};

type LeapsomeDocumentedOutputs = {
	'absences.list': Array<LeapsomeAbsence>;
	'accessRoles.list': Array<LeapsomePublicAccessRole>;
	'api.getInfo': {
		name?: string | null;
		version?: string | null;
	};
	'documentCategories.list': Array<LeapsomeDocumentCategory>;
	'documents.upload': LeapsomeUploadUserDocumentResponse;
	'employees.list': LeapsomeEmployeeList;
	'employees.updateAccessRoles': LeapsomeUpdateEmployeeAccessRolesResponse;
	'employments.list': LeapsomeEmploymentList;
	'feedback.createInstant': LeapsomeCreateFeedbackResponse;
	'feedback.createPraise': LeapsomeCreatePraiseResponse;
	'feedback.createPrivateNote': LeapsomeCreateFeedbackResponse;
	'feedback.list': LeapsomeFeedbackList;
	'goalComments.list': LeapsomeComments;
	'goalTags.list': LeapsomeTags;
	'goals.get': LeapsomeGoal;
	'goals.list': LeapsomePaginatedGoals;
	'initiatives.update': LeapsomeGoal;
	'keyResults.update': LeapsomeGoal;
	'payrollCycles.list': LeapsomePayrollCycleList;
	'payrollParticipants.list': LeapsomePayrollCycleParticipantList;
	'recruitingApplicationNotes.create': {
		__v2?: boolean | null;
		data?: {
			id?: string | null;
			createdAt?: string | null;
		} | null;
	};
	'recruitingApplications.archive': {
		__v2?: boolean | null;
		data?: LeapsomeRecruitingApplication | null;
	};
	'recruitingApplications.create': {
		__v2?: boolean | null;
		data?: {
			applicationId?: string | null;
			candidateId?: string | null;
			isExistingCandidate?: boolean | null;
		} | null;
	};
	'recruitingApplications.get': {
		__v2?: boolean | null;
		data?: LeapsomeRecruitingApplication | null;
	};
	'recruitingApplications.list': {
		__v2?: boolean | null;
		data?: Array<LeapsomeRecruitingApplication> | null;
		meta?: LeapsomeRecruitingPageMeta | null;
	};
	'recruitingApplications.move': {
		__v2?: boolean | null;
		data?: LeapsomeRecruitingApplication | null;
	};
	'recruitingApplications.uploadResume': {
		__v2?: boolean | null;
		data?: LeapsomeRecruitingApplication | null;
	};
	'recruitingArchiveReasons.list': {
		__v2?: boolean | null;
		data?: Array<LeapsomeRecruitingArchiveReason> | null;
	};
	'recruitingCandidates.get': {
		__v2?: boolean | null;
		data?: LeapsomeRecruitingCandidate | null;
	};
	'recruitingCandidates.list': {
		__v2?: boolean | null;
		data?: Array<LeapsomeRecruitingCandidate> | null;
		meta?: LeapsomeRecruitingPageMeta | null;
	};
	'recruitingCandidates.update': {
		__v2?: boolean | null;
		data?: LeapsomeRecruitingCandidate | null;
	};
	'recruitingJobs.get': {
		__v2?: boolean | null;
		data?:
			| (LeapsomeRecruitingJob & {
					/** HTML */
					description?: string | null;
			  })
			| null;
	};
	'recruitingJobs.list': {
		__v2?: boolean | null;
		data?: Array<LeapsomeRecruitingJob> | null;
		meta?: LeapsomeRecruitingPageMeta | null;
	};
	'recruitingSources.list': {
		__v2?: boolean | null;
		data?: Array<LeapsomeRecruitingNamedReference> | null;
	};
	'recruitingStages.list': {
		__v2?: boolean | null;
		data?: Array<LeapsomeRecruitingStage> | null;
	};
	'reviewCycles.get': {
		data?: {
			_id?: string | null;
			name?: string | null;
			status?: string | null;
			questions?: Array<{
				_id?: string | null;
				name?: string | null;
			}> | null;
			timeline?: {
				start?: string | null;
				peerNominationsDeadline?: string | null;
				peerApprovalDeadline?: string | null;
				peerReviewsDeadline?: string | null;
				managerReviewsDeadline?: string | null;
				conversationsDeadline?: string | null;
			} | null;
			createdAt?: string | null;
		} | null;
		__v2?: boolean | null;
		''?: string | null;
	};
	'reviewCycles.list': {
		data?: Array<{
			_id?: string | null;
			name?: string | null;
			status?: string | null;
			createdAt?: string | null;
			/** Planned kickoff date */
			kickoffDate?: string | null;
			/** ID of the underlying template */
			template?: string | null;
			/** Most recent modification date among any participant in the review cycle */
			lastModifiedOn?: string | null;
		}> | null;
	};
	'reviewParticipants.getOverview': {
		data?: {
			questions?: Array<{
				_id?: string | null;
				name?: string | null;
				/** Normalized average score (0-100) of all answers to this question */
				average?: number | null;
			}> | null;
			answers?: Array<{
				authorId?: string | null;
				receiverId?: string | null;
				question?: string | null;
				type?: string | null;
				rating?: number | null;
				scale?: number | null;
				comment?: string | null;
				multipleChoice?: string | null;
			}> | null;
			users?: Array<{
				_id?: string | null;
				fullName?: string | null;
				preferredName?: string | null;
				email?: string | null;
				teams?: string | null;
				location?: string | null;
			}> | null;
		} | null;
		__v2?: boolean | null;
	};
	'reviewParticipants.list': {
		data?: Array<{
			_id?: string | null;
			reviewee?: {
				user?: string | null;
				name?: string | null;
				status?: string | null;
				averageRating?: string | null;
			} | null;
			managers?: Array<{
				user?: string | null;
				name?: string | null;
				status?: string | null;
				averageRating?: string | null;
			}> | null;
			additionalManagers?: Array<{
				user?: string | null;
				name?: string | null;
				status?: string | null;
				averageRating?: string | null;
			}> | null;
			peers?: Array<{
				user?: string | null;
				name?: string | null;
				status?: string | null;
				averageRating?: string | null;
			}> | null;
			directReports?: Array<{
				user?: string | null;
				name?: string | null;
				status?: string | null;
				averageRating?: string | null;
			}> | null;
		}> | null;
		__v2?: boolean | null;
	};
	'surveyComments.list': LeapsomeSurveyCommentList;
	'surveyResponses.list': LeapsomeSurveyResponseList;
	'surveys.list': LeapsomeSurveyList;
	'timePunches.create': LeapsomePunchEmployeeResponse;
	'timesheets.list': LeapsomeTimesheetList;
	'workLocations.list': LeapsomeWorkLocationList;
};

export type LeapsomeWriteReceipt = {
	ok: true;
	status: number;
	response?: unknown;
};
type LeapsomeWriteOperation =
	| 'documents.upload'
	| 'employees.updateAccessRoles'
	| 'feedback.createInstant'
	| 'feedback.createPraise'
	| 'feedback.createPrivateNote'
	| 'initiatives.update'
	| 'keyResults.update'
	| 'recruitingApplicationNotes.create'
	| 'recruitingApplications.archive'
	| 'recruitingApplications.create'
	| 'recruitingApplications.move'
	| 'recruitingApplications.uploadResume'
	| 'recruitingCandidates.update'
	| 'timePunches.create';
export type LeapsomeOperationOutputs = {
	[Id in LeapsomeOperationId]:
		| LeapsomeDocumentedOutputs[Id]
		| (Id extends LeapsomeWriteOperation ? LeapsomeWriteReceipt : never);
};
