import type { jobadderEventNames } from '../webhooks/event-names';
// Generated from JobAdder's OpenAPI spec (https://api.jobadder.com/v2/openapi.json,
// fetched 2026-12-11); jobadder-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

type JobAdderSubscribedEventName = (typeof jobadderEventNames)[number];

export type JobAdderJsonValue =
	| null
	| boolean
	| number
	| string
	| JobAdderJsonValue[]
	| { [key: string]: JobAdderJsonValue | undefined };

export const JOBADDER_OPERATION_IDS = [
	'applications.activities.create',
	'applications.activities.get',
	'applications.activities.list',
	'applications.activities.listJobApplicationActivity',
	'applications.activitysettings.get',
	'applications.activitysettings.list',
	'applications.attachments.create',
	'applications.attachments.download',
	'applications.attachments.list',
	'applications.attachments.update',
	'applications.deleted.get',
	'applications.fields.getCustom',
	'applications.fields.listCustom',
	'applications.fields.update',
	'applications.get',
	'applications.interviews.createExternal',
	'applications.interviews.createInternal',
	'applications.interviews.list',
	'applications.interviews.updateExternal',
	'applications.interviews.updateInternal',
	'applications.list',
	'applications.notes.create',
	'applications.notes.list',
	'applications.review.create',
	'applications.review.update',
	'applications.review.updateAccept',
	'applications.review.updateReject',
	'applications.status.get',
	'applications.status.list',
	'applications.status.update',
	'applications.update',
	'applications.userTasks.create',
	'applications.userTasks.get',
	'applications.userTasks.update',
	'applications.videos.create',
	'applications.videos.get',
	'applications.videos.list',
	'applications.workflow.list',
	'applications.workflows.get',
	'candidates.activities.create',
	'candidates.activities.get',
	'candidates.activities.list',
	'candidates.activities.listCandidateActivities',
	'candidates.activitysettings.get',
	'candidates.activitysettings.list',
	'candidates.applications.createMany',
	'candidates.applications.list',
	'candidates.applications.listActive',
	'candidates.attachmentcategory.list',
	'candidates.attachments.create',
	'candidates.attachments.download',
	'candidates.attachments.list',
	'candidates.attachments.listAllCandidateAttachments',
	'candidates.attachments.update',
	'candidates.availability.deleteWeekly',
	'candidates.availability.list',
	'candidates.availability.updateWeekly',
	'candidates.create',
	'candidates.deleteForPrivacy',
	'candidates.deleted.get',
	'candidates.events.list',
	'candidates.fields.getCustom',
	'candidates.fields.listCustom',
	'candidates.fields.updateCustom',
	'candidates.floats.list',
	'candidates.get',
	'candidates.interviews.list',
	'candidates.list',
	'candidates.notes.create',
	'candidates.notes.list',
	'candidates.notetype.list',
	'candidates.payrollbilling.get',
	'candidates.payrollbilling.list',
	'candidates.photo.delete',
	'candidates.photo.download',
	'candidates.photo.update',
	'candidates.placements.list',
	'candidates.placements.listApproved',
	'candidates.rating.get',
	'candidates.salutation.get',
	'candidates.skills.delete',
	'candidates.skills.deleteMany',
	'candidates.skills.list',
	'candidates.skills.update',
	'candidates.source.get',
	'candidates.status.get',
	'candidates.status.list',
	'candidates.status.update',
	'candidates.submissions.list',
	'candidates.update',
	'candidates.userTasks.create',
	'candidates.userTasks.get',
	'candidates.userTasks.update',
	'candidates.videos.create',
	'candidates.videos.get',
	'candidates.videos.list',
	'categories.list',
	'companies.activities.create',
	'companies.activities.get',
	'companies.activities.list',
	'companies.activities.listCompanyActivity',
	'companies.activitysettings.get',
	'companies.activitysettings.list',
	'companies.addresses.create',
	'companies.addresses.delete',
	'companies.addresses.get',
	'companies.addresses.list',
	'companies.addresses.update',
	'companies.attachmentcategory.list',
	'companies.attachments.create',
	'companies.attachments.download',
	'companies.attachments.list',
	'companies.attachments.update',
	'companies.contacts.list',
	'companies.create',
	'companies.deleted.get',
	'companies.fields.getCustom',
	'companies.fields.listCustom',
	'companies.fields.updateCustom',
	'companies.floats.list',
	'companies.get',
	'companies.jobs.list',
	'companies.jobs.listActive',
	'companies.list',
	'companies.logo.delete',
	'companies.logo.download',
	'companies.logo.update',
	'companies.notes.create',
	'companies.notes.list',
	'companies.notetype.list',
	'companies.placements.list',
	'companies.placements.listApproved',
	'companies.requisitions.list',
	'companies.skills.list',
	'companies.status.get',
	'companies.status.list',
	'companies.status.update',
	'companies.submissions.list',
	'companies.subsidiaries.list',
	'companies.update',
	'companies.userTasks.create',
	'companies.userTasks.get',
	'companies.userTasks.update',
	'companies.workflows.create',
	'companies.workflows.get',
	'companies.workflows.list',
	'companies.workflows.update',
	'contacts.activities.create',
	'contacts.activities.get',
	'contacts.activities.list',
	'contacts.activities.listContactActivity',
	'contacts.activitysettings.get',
	'contacts.activitysettings.list',
	'contacts.attachmentcategory.list',
	'contacts.attachments.create',
	'contacts.attachments.download',
	'contacts.attachments.list',
	'contacts.attachments.update',
	'contacts.create',
	'contacts.deleted.get',
	'contacts.events.list',
	'contacts.fields.getCustom',
	'contacts.fields.listCustom',
	'contacts.fields.update',
	'contacts.get',
	'contacts.interviews.list',
	'contacts.jobs.list',
	'contacts.jobs.listActive',
	'contacts.list',
	'contacts.notes.create',
	'contacts.notes.list',
	'contacts.notetype.list',
	'contacts.photo.delete',
	'contacts.photo.download',
	'contacts.photo.update',
	'contacts.salutation.get',
	'contacts.skills.delete',
	'contacts.skills.deleteMany',
	'contacts.skills.list',
	'contacts.skills.update',
	'contacts.status.get',
	'contacts.status.list',
	'contacts.status.update',
	'contacts.update',
	'contacts.userTasks.create',
	'contacts.userTasks.get',
	'contacts.userTasks.update',
	'countries.list',
	'events.create',
	'events.delete',
	'events.evaluations.getContact',
	'events.evaluations.getUser',
	'events.evaluations.list',
	'events.evaluations.updateContact',
	'events.evaluations.updateUser',
	'events.get',
	'events.list',
	'events.subtypes.get',
	'events.update',
	'floats.get',
	'floats.list',
	'folders.create',
	'folders.get',
	'folders.list',
	'folders.updateMembers',
	'interviews.delete',
	'interviews.evaluations.getExternal',
	'interviews.evaluations.getInternal',
	'interviews.evaluations.list',
	'interviews.evaluations.updateExternal',
	'interviews.evaluations.updateInternal',
	'interviews.get',
	'interviews.list',
	'jobAds.applications.list',
	'jobAds.applications.listActive',
	'jobAds.create',
	'jobAds.get',
	'jobAds.list',
	'jobAds.update',
	'jobs.activities.create',
	'jobs.activities.get',
	'jobs.activities.list',
	'jobs.activities.listJobOrderActivity',
	'jobs.activitysettings.get',
	'jobs.activitysettings.list',
	'jobs.applications.createMany',
	'jobs.applications.createSubmit',
	'jobs.applications.list',
	'jobs.applications.listActive',
	'jobs.attachmentcategory.list',
	'jobs.attachments.create',
	'jobs.attachments.download',
	'jobs.attachments.list',
	'jobs.attachments.update',
	'jobs.create',
	'jobs.deleted.get',
	'jobs.fields.getCustom',
	'jobs.fields.listCustom',
	'jobs.fields.update',
	'jobs.get',
	'jobs.invoices.get',
	'jobs.invoices.list',
	'jobs.list',
	'jobs.notes.create',
	'jobs.notes.list',
	'jobs.notetype.list',
	'jobs.placements.list',
	'jobs.placements.listApproved',
	'jobs.rateCard.create',
	'jobs.rateCard.delete',
	'jobs.rateCard.get',
	'jobs.rateCard.update',
	'jobs.source.get',
	'jobs.status.get',
	'jobs.status.list',
	'jobs.status.update',
	'jobs.submissions.list',
	'jobs.update',
	'jobs.userTasks.create',
	'jobs.userTasks.get',
	'jobs.userTasks.update',
	'locations.list',
	'notes.attachments.create',
	'notes.attachments.download',
	'notes.create',
	'notes.get',
	'notes.list',
	'notes.update',
	'opportunities.create',
	'opportunities.get',
	'opportunities.list',
	'opportunities.notes.create',
	'opportunities.notes.list',
	'opportunities.stages.get',
	'opportunities.update',
	'placements.activities.create',
	'placements.activities.get',
	'placements.activities.list',
	'placements.activities.listPlacementActivity',
	'placements.activitysettings.get',
	'placements.activitysettings.list',
	'placements.attachmentcategory.list',
	'placements.attachments.create',
	'placements.attachments.download',
	'placements.attachments.list',
	'placements.attachments.update',
	'placements.awards.get',
	'placements.billingterms.get',
	'placements.deleted.get',
	'placements.fields.getCustom',
	'placements.fields.listCustom',
	'placements.fields.update',
	'placements.get',
	'placements.industrycodes.get',
	'placements.list',
	'placements.notes.create',
	'placements.notes.list',
	'placements.notetype.list',
	'placements.paymenttypes.get',
	'placements.status.get',
	'placements.status.list',
	'placements.status.update',
	'placements.timesheets.list',
	'placements.update',
	'placements.userTasks.create',
	'placements.userTasks.get',
	'placements.userTasks.update',
	'requisitions.approve.update',
	'requisitions.attachments.create',
	'requisitions.attachments.delete',
	'requisitions.attachments.download',
	'requisitions.attachments.list',
	'requisitions.create',
	'requisitions.delete',
	'requisitions.fields.getCustom',
	'requisitions.fields.listCustom',
	'requisitions.forms.list',
	'requisitions.get',
	'requisitions.history.get',
	'requisitions.list',
	'requisitions.notes.create',
	'requisitions.notes.list',
	'requisitions.reject.update',
	'requisitions.submit.update',
	'requisitions.update',
	'search.emailaddress.list',
	'search.phonenumber.list',
	'submissions.get',
	'submissions.list',
	'userGroups.get',
	'userGroups.list',
	'userGroups.users.list',
	'userOffices.get',
	'userOffices.list',
	'userOffices.users.list',
	'userTasks.complete.update',
	'userTasks.create',
	'userTasks.delete',
	'userTasks.get',
	'userTasks.incomplete.update',
	'userTasks.list',
	'userTasks.update',
	'users.current.get',
	'users.events.list',
	'users.get',
	'users.interviews.list',
	'users.list',
	'users.photo.download',
	'users.userGroups.list',
	'users.userTasks.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'worktypes.list',
] as const;

export type JobAdderOperationId = (typeof JOBADDER_OPERATION_IDS)[number];

export type JobAdderActivityAnswerListModelInput = {
	textAnswers?: Array<JobAdderActivityTextAnswerModelInput> | null;
	listValueAnswers?: Array<JobAdderActivityListValueAnswerModelInput> | null;
	dateRangeValueAnswers?: Array<JobAdderActivityDateRangeAnswerModelInput> | null;
	ratingValueAnswers?: Array<JobAdderActivityRatingAnswerModelInput> | null;
};

export type JobAdderActivityDateRangeAnswerModelInput = {
	questionId?: number;
	startDate?: string;
	endDate?: string;
};

export type JobAdderActivityListValueAnswerModelInput = {
	questionId?: number;
	values?: Array<string> | null;
};

export type JobAdderActivityRatingAnswerModelInput = {
	questionId?: number;
	rating?: number;
};

export type JobAdderActivityTextAnswerModelInput = {
	questionId?: number;
	text?: string | null;
};

export type JobAdderCandidateAttachmentTypeInput =
	| 'Other'
	| 'Resume'
	| 'CoverLetter'
	| 'FormattedResume'
	| 'Screening'
	| 'Check'
	| 'Reference'
	| 'License';

export type JobAdderCandidateEmploymentHistoryModelInput = {
	/** Name of the employer */
	employer?: string | null;
	position?: string | null;
	/** Year, month or date employment started.<br /> Year must be formatted as [ISO date-fullyear](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6), the 4 digit year the course was completed, e.g. 2017<br /> Month must be formatted as [ISO… */
	start?: string | null;
	/** Year, month or date employment finished, or "Present" for a current role.<br /> Year must be formatted as [ISO date-fullyear](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6), the 4 digit year the course was completed, e.g. 2017<br /> Month must be formatted as [ISO… */
	end?: string | null;
	/** Description of responsibilities and achievements. */
	description?: string | null;
};

export type JobAdderCandidateSeekingStatusInput = 'Yes' | 'Maybe' | 'No';

export type JobAdderCandidateVideoTypeInput =
	| 'Other'
	| 'Profile'
	| 'CoverLetter';

export type JobAdderCompanyAttachmentTypeInput = 'Other' | 'Terms';

export type JobAdderCompanyWorkflowTypeInput = 'Requisition';

export type JobAdderContactAttachmentTypeInput = 'Other' | 'Terms';

export type JobAdderDurationUnitInput = 'Hour' | 'Day' | 'Week' | 'Month';

export type JobAdderEventAddressModelInput = {
	street?: string | null;
	suburb?: string | null;
	state?: string | null;
	postcode?: string | null;
	country?: string | null;
};

export type JobAdderEventNameInput =
	| 'job_status_changed'
	| 'job_invoice_sent'
	| 'job_partner_action'
	| 'jobad_posted'
	| 'jobad_expired'
	| 'jobad_partner_action'
	| 'candidate_status_changed'
	| 'candidate_partner_action'
	| 'candidate_updated'
	| 'jobapplication_status_changed'
	| 'jobapplication_partner_action'
	| 'placement_approved'
	| 'placement_status_changed'
	| 'placement_partner_action'
	| 'company_status_changed'
	| 'company_updated'
	| 'company_partner_action'
	| 'contact_status_changed'
	| 'contact_partner_action'
	| 'interview_scheduled'
	| 'interview_evaluation_submitted'
	| 'folder_job_added'
	| 'folder_job_removed'
	| 'folder_candidate_added'
	| 'folder_candidate_removed'
	| 'folder_jobapplication_added'
	| 'folder_jobapplication_removed'
	| 'folder_placement_added'
	| 'folder_placement_removed'
	| 'folder_company_added'
	| 'folder_company_removed'
	| 'folder_contact_added'
	| 'folder_contact_removed'
	| 'folder_updated'
	| 'user_suspended'
	| 'sms_sent'
	| 'event_scheduled'
	| 'event_interview_evaluation_submitted'
	| 'candidate_skill_updated'
	| 'company_address_updated'
	| 'contact_updated'
	| 'opportunity_stage_changed';

export type JobAdderFindCandidateActivitySettingsQueryInput = Record<
	string,
	JobAdderJsonValue
>;

export type JobAdderFindCategoriesEmbedInput = 'SubCategories' | 'Skills';

export type JobAdderFindCompanyActivitySettingsQueryInput = Record<
	string,
	JobAdderJsonValue
>;

export type JobAdderFindCompanyWorkflowsIncludeInput = 'Archived';

export type JobAdderFindContactActivitySettingsQueryInput = Record<
	string,
	JobAdderJsonValue
>;

export type JobAdderFindJobApplicationActivitySettingsQueryInput = Record<
	string,
	JobAdderJsonValue
>;

export type JobAdderFindJobOrderActivitySettingsQueryInput = Record<
	string,
	JobAdderJsonValue
>;

export type JobAdderFindLocationsEmbedInput = 'Areas';

export type JobAdderFindPlacementActivitySettingsQueryInput = Record<
	string,
	JobAdderJsonValue
>;

/** Search for placements that should be exported to payroll, timesheets or onboarding */
export type JobAdderFindPlacementByExportInput =
	| 'Payroll'
	| 'Timesheets'
	| 'Onboarding';

export type JobAdderFindUserTasksIncludeInput = 'Old' | 'Complete';

export type JobAdderFindUsersIncludeInput = 'Inactive' | 'Deleted';

export type JobAdderFolderOwnerStatusInput = 'Active' | 'Inactive';

export type JobAdderGetJobApplicationStatusByWorkflowListQueryInput = Record<
	string,
	JobAdderJsonValue
>;

export type JobAdderInterviewTypeInput = 'Internal' | 'External';

export type JobAdderJobApplicationReviewStageInput =
	| 'Submitted'
	| 'Viewed'
	| 'Accepted'
	| 'Rejected';

export type JobAdderJobOrderAttachmentTypeInput = 'Other' | 'JobDescription';

export type JobAdderJobOrderFeeRateTypeInput = 'Percent' | 'Fixed' | 'Margin';

export type JobAdderOperationInput = {
	op?: JobAdderOperationTypeInput;
	/** Single entity path to address, e.g. /jobs, /candidates, /applications, /placements, /companies or /contacts */
	path?: string | null;
	/** Comma separated entitiy ids, e.g. 1000, 1001, 1002 */
	value?: Array<number> | null;
};

export type JobAdderOperationTypeInput = 'Add' | 'Remove';

export type JobAdderPartnerActionStageInput =
	| 'Submitted'
	| 'InProgress'
	| 'Completed'
	| 'Rejected'
	| 'Cancelled';

export type JobAdderPlacementAttachmentTypeInput =
	| 'Other'
	| 'Resume'
	| 'FormattedResume'
	| 'CoverLetter'
	| 'Screening'
	| 'Check'
	| 'Reference'
	| 'License'
	| 'Terms'
	| 'CompanyTerms'
	| 'StandardTerms';

export type JobAdderPlacementTypeInput =
	| 'Permanent'
	| 'Contract'
	| 'Temporary'
	| 'Credit';

export type JobAdderRatePortionInput = 'Fixed' | 'Percent';

export type JobAdderRelativeStartUnitInput = 'Week' | 'Month';

export type JobAdderRemoveCategoriesModelInput = {
	/** Category to remove.<br /> Specify a categoryId without subCategories to remove the category and all previously linked sub-categories associated with the category. */
	categoryId: number;
	/** Optional list of sub-categories and skills to remove. */
	subCategories?: Array<JobAdderRemoveSubCategoriesModelInput> | null;
};

export type JobAdderRemoveSubCategoriesModelInput = {
	/** Sub-category to remove.<br /> Specify a subCategoryId without skills to remove the sub-category and all previously linked skills associated with the sub-category. */
	subCategoryId: number;
	/** Optional list of skills to remove. */
	skills?: Array<JobAdderSubmitSkillsModelInput> | null;
};

export type JobAdderRequisitionAttachmentTypeInput = 'Other' | 'JobDescription';

export type JobAdderRequisitionStatusInput =
	| 'Draft'
	| 'Submitted'
	| 'Rejected'
	| 'Approved'
	| 'Closed';

export type JobAdderSalaryRatePerInput =
	| 'Hour'
	| 'Day'
	| 'Week'
	| 'Month'
	| 'Year';

export type JobAdderSubmitAddressModelInput = {
	street?: Array<string> | null;
	city?: string | null;
	state?: string | null;
	postalCode?: string | null;
	countryCode?: string | null;
};

export type JobAdderSubmitCandidateAttachmentTypeInput =
	| 'Other'
	| 'Resume'
	| 'FormattedResume'
	| 'CoverLetter'
	| 'Screening'
	| 'Check'
	| 'Reference'
	| 'License';

/** The date the candidate is available to start. Specify ONE OF immediate, relative or date. */
export type JobAdderSubmitCandidateAvailabilityModelInput = {
	/** The candidate is available for an immediate start */
	immediate?: boolean;
	relative?: JobAdderSubmitRelativeStartModelInput;
	/** The specific date that a job starts or a candidate is available */
	date?: string | null;
};

export type JobAdderSubmitCandidateEducationModelInput = {
	institution?: string | null;
	course?: string | null;
	/** Year, month or date completed.<br /> Year must be formatted as [ISO date-fullyear](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6), the 4 digit year the course was completed, e.g. 2017<br /> Month must be formatted as [ISO… */
	date?: string | null;
};

export type JobAdderSubmitCategoriesModelInput = {
	/** Category to add or update in the skill coding.<br /> Specify a categoryId without subCategories for a broad classification. This will remove all previously linked sub-categories associated with the category. */
	categoryId: number;
	/** Optional list of sub-categories and skills for detailed skill classification */
	subCategories?: Array<JobAdderSubmitSubCategoriesModelInput> | null;
};

export type JobAdderSubmitCategoryModelInput = {
	categoryId: number;
	subCategoryId?: number | null;
};

export type JobAdderSubmitCompanyWorkflowApproverModelInput = {
	stageIndex: number;
	contactId: Array<number>;
};

export type JobAdderSubmitCurrentEmploymentModelInput = {
	employer?: string | null;
	position?: string | null;
	workTypeId?: number | null;
	salary?: JobAdderSubmitSalaryModelInput;
};

export type JobAdderSubmitCustomFieldValueModelInput = {
	fieldId: number;
	/** Text, List or Date ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)) value for this custom field (depending on the field `type`) */
	value?: JobAdderJsonValue | null;
};

export type JobAdderSubmitDurationModelInput = {
	period?: number;
	unit?: JobAdderDurationUnitInput;
};

export type JobAdderSubmitEmploymentModelInput = {
	current?: JobAdderSubmitCurrentEmploymentModelInput;
	ideal?: JobAdderSubmitIdealEmploymentModelInput;
	history?: Array<JobAdderCandidateEmploymentHistoryModelInput> | null;
};

export type JobAdderSubmitIdealEmploymentModelInput = {
	position?: string | null;
	workTypeId?: number | null;
	salary?: JobAdderSubmitSalaryRangeModelInput;
	other?: Array<JobAdderSubmitIdealSalaryModelInput> | null;
};

export type JobAdderSubmitIdealSalaryModelInput = {
	workTypeId?: number | null;
	salary?: JobAdderSubmitSalaryRangeModelInput;
};

export type JobAdderSubmitInterviewEvaluationRatingModelInput = {
	criteria?: string | null;
	rating?: number;
};

/** Candidate and job application custom field values */
export type JobAdderSubmitJobApplicationCustomFieldsModelInput = {
	/** Candidate custom field values */
	candidate?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
	/** Job application custom field values */
	application?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
};

export type JobAdderSubmitJobOrderFeeModelInput = {
	rateType?: JobAdderJobOrderFeeRateTypeInput;
	rate?: number;
	/** Optional estimated total fee. If not specified it will be calculated from the duration, salary and fee rate. */
	estimatedTotal?: number;
};

export type JobAdderSubmitJobOrderSalaryRangeModelInput = {
	ratePer?: JobAdderSalaryRatePerInput;
	rateLow?: number;
	rateHigh?: number | null;
	/** Optional ISO 4217 3-letter alphabetic currency code */
	currency?: string | null;
	/** Number of days per week for a daily rate, hours per day for an hourly rate with a 'Day' duration unit or hours per day for an hourly rate with a 'Week' duration unit. */
	timePerWeek?: number | null;
};

export type JobAdderSubmitJobOrderSkillTagsModelInput = {
	matchAll?: boolean;
	tags?: Array<string> | null;
};

export type JobAdderSubmitJobOrderStartModelInput = {
	immediate?: boolean;
	relative?: JobAdderSubmitRelativeStartModelInput;
	/** The specific date that the job starts */
	date?: string | null;
};

export type JobAdderSubmitJobOrderWorkShiftModelInput = {
	/** TimeSpan with format: HH:mm Example: 17:21 */
	startTime?: string | null;
	/** TimeSpan with format: HH:mm Example: 14:21 */
	endTime?: string | null;
	/** Day of week: Sunday, Monday,Tuesday, Wednesday, Thursday, Friday, Saturday */
	workDays?: Array<string> | null;
};

export type JobAdderSubmitLocationModelInput = {
	locationId: number;
	areaId?: number | null;
};

export type JobAdderSubmitPlacementBillingModelInput = {
	contactId?: number | null;
	addressId?: string | null;
	email?: string | null;
	/** PO Number/Reference */
	orderRef?: string | null;
	/** Invoice Number/Reference */
	invoiceRef?: string | null;
	/** Billing payment terms */
	terms?: string | null;
	/** Payment due date */
	dueDate?: string | null;
};

export type JobAdderSubmitPlacementContractRateModelInput = {
	ratePer?: JobAdderSubmitPlacementContractRatePerInput;
	hoursPerWeek?: number;
	daysPerWeek?: number;
	clientRate?: number;
	candidateRate?: number;
	onCostsType?: JobAdderRatePortionInput;
	onCosts?: number;
	netMargin?: number;
};

export type JobAdderSubmitPlacementContractRatePerInput = 'Hour' | 'Day';

export type JobAdderSubmitPlacementRecruiterModelInput = {
	/** Recruiter to be associated with the placement, must also be associated with the related job. */
	userId?: number;
	/** Optional fee portion, 0.0-1.0 (representing 0%-100%) if placement feeSplit='Percent', a currency amount if placement feeSplit='Fixed' */
	feeSplit?: number | null;
};

export type JobAdderSubmitPlacementSalaryModelInput = {
	base?: number;
	superannuation?: number;
	total?: number;
	fee?: number;
};

export type JobAdderSubmitRelativeStartModelInput = {
	period?: number;
	unit?: JobAdderRelativeStartUnitInput;
};

export type JobAdderSubmitSalaryModelInput = {
	ratePer?: JobAdderSalaryRatePerInput;
	rate?: number;
	/** Optional ISO 4217 3-letter alphabetic currency code */
	currency?: string | null;
};

export type JobAdderSubmitSalaryRangeModelInput = {
	ratePer?: JobAdderSalaryRatePerInput;
	rateLow?: number;
	rateHigh?: number | null;
	/** Optional ISO 4217 3-letter alphabetic currency code */
	currency?: string | null;
};

export type JobAdderSubmitScreeningQuesionAnswerModelInput = {
	question?: string | null;
	/** Text or List value answer for this screening question (depending on the question `answerType`) */
	answer?: JobAdderJsonValue | null;
	/** Optional score for this answer */
	score?: number | null;
};

export type JobAdderSubmitScreeningQuesionResultsModelInput = {
	answers?: Array<JobAdderSubmitScreeningQuesionAnswerModelInput> | null;
	/** Optional overall score for these screening results */
	score?: number | null;
};

export type JobAdderSubmitSkillsModelInput = {
	/** Skill for detailed skill classification. */
	skillId: number;
};

/** Optional note */
export type JobAdderSubmitStatusNoteModelInput = {
	/** Optional note type */
	type?: string | null;
	/** Note content */
	text?: string | null;
};

export type JobAdderSubmitSubCategoriesModelInput = {
	/** Sub-category for detailed skill classification.<br /> Specify a subCategoryId without skills for a broad classification. This will remove all previously linked skills associated with the sub-category. */
	subCategoryId: number;
	/** Optional list of skills associated with the sub-category for detailed classification */
	skills?: Array<JobAdderSubmitSkillsModelInput> | null;
};

/** The user creating the note if not the authenticated user.<br /> Specify either userId or email. */
export type JobAdderSubmitUserModelInput = {
	userId?: number | null;
	email?: string | null;
};

export type JobAdderSubmitWebhookEventFilterModelInput = {
	jobapplication_status_changed?: JobAdderSubmitWebhookEventStatusChangeFilterModelInput;
};

export type JobAdderSubmitWebhookEventStatusChangeFilterModelInput = {
	/** Limit events to a specific status */
	statusId?: Array<number> | null;
	/** Limit events to an active/open status */
	statusActive?: boolean;
};

export type JobAdderSubmitWebhookStatusInput =
	| 'Enabled'
	| 'Disabled'
	| 'Suspended';

/** Time of day interval */
export type JobAdderTimeRangeModelInput = {
	/** Start time of day interval ([ISO partial-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)) */
	start?: string;
	/** End time of day interval ([ISO partial-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)) */
	end?: string;
};

export type JobAdderWebhookStatusInput =
	| 'Enabled'
	| 'Disabled'
	| 'Suspended'
	| 'Failed';

export type JobAdderActivityDateValueDetailModel = {
	question?: string | null;
	startDate?: string | null;
	endDate?: string | null;
};

export type JobAdderActivityDetailListModel = {
	textAnswers?: Array<JobAdderActivitySingleValueDetailModel> | null;
	listValueAnswers?: Array<JobAdderActivityListValueDetailModel> | null;
	dateValueAnswers?: Array<JobAdderActivityDateValueDetailModel> | null;
	ratingValueAnswers?: Array<JobAdderActivityRatingValueDetailModel> | null;
};

export type JobAdderActivityListValueDetailModel = {
	question?: string | null;
	values?: Array<string> | null;
};

export type JobAdderActivityQuestionModel = {
	questionId?: number | null;
	text?: string | null;
	mandatory?: boolean | null;
	possibleValues?: Array<string> | null;
	questionAnswerType?: string | null;
	minimumRating?: number | null;
	maximumRating?: number | null;
	conditionalAnswer?: string | null;
	conditionalQuestions?: Array<JobAdderActivityQuestionModel> | null;
};

export type JobAdderActivityRatingValueDetailModel = {
	question?: string | null;
	percentage?: number | null;
};

export type JobAdderActivitySingleValueDetailModel = {
	question?: string | null;
	answer?: string | null;
};

export type JobAdderAddressModel = {
	street?: Array<string> | null;
	city?: string | null;
	state?: string | null;
	postalCode?: string | null;
	country?: string | null;
	countryCode?: string | null;
};

export type JobAdderCandidateActivityListRepresentation = {
	items?: Array<JobAdderCandidateActivityModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderCandidateActivityModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	candidateId?: number | null;
};

export type JobAdderCandidateActivityRepresentation = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	candidateId?: number | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCandidateActivitySettingModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
	validStatuses?: Array<JobAdderStatusModel> | null;
	statusMandatory?: boolean | null;
	questions?: Array<JobAdderActivityQuestionModel> | null;
};

export type JobAdderCandidateActivitySettingSummaryModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
};

export type JobAdderCandidateActivitySettingsListModel = {
	items?: Array<JobAdderCandidateActivitySettingSummaryModel> | null;
};

export type JobAdderCandidateActivitySummaryListModel = {
	items?: Array<JobAdderCandidateActivitySummaryModel> | null;
};

export type JobAdderCandidateActivitySummaryModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	candidateId?: number | null;
};

export type JobAdderCandidateAttachmentCategoryListRepresentation = {
	items?: Array<JobAdderCandidateAttachmentCategoryModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCandidateAttachmentCategoryModel = {
	type?: JobAdderCandidateAttachmentType | null;
	category?: string | null;
};

export type JobAdderCandidateAttachmentLinks = {
	self?: string | null;
};

export type JobAdderCandidateAttachmentListRepresentation = {
	items?: Array<JobAdderCandidateAttachmentModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderCandidateAttachmentModel = {
	attachmentId?: number | null;
	type?: JobAdderCandidateAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	candidateId?: number | null;
};

export type JobAdderCandidateAttachmentRepresentation = {
	attachmentId?: number | null;
	type?: JobAdderCandidateAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	candidateId?: number | null;
	links?: JobAdderCandidateAttachmentLinks | null;
};

export type JobAdderCandidateAttachmentType = string;

export type JobAdderCandidateAvailabilityListRepresentation = {
	items?: Array<JobAdderCandidateAvailabilityModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCandidateAvailabilityModel = {
	/** Date available ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)) */
	date?: string | null;
	day?: JobAdderDayOfWeek | null;
	/** Time available, at least one and at most two shifts */
	shifts?: Array<JobAdderTimeRangeModel> | null;
	/** Availability is repeated in following weeks */
	recurring?: boolean | null;
	/** Optional end date of repeating availability */
	until?: string | null;
};

export type JobAdderCandidateEducationModel = {
	institution?: string | null;
	course?: string | null;
	/** Year, month or date completed.<br /> Year must be formatted as [ISO date-fullyear](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6), the 4 digit year the course was completed, e.g. 2017<br /> Month must be formatted as [ISO… */
	date?: string | null;
};

export type JobAdderCandidateEmploymentHistoryModel = {
	/** Name of the employer */
	employer?: string | null;
	position?: string | null;
	/** Year, month or date employment started.<br /> Year must be formatted as [ISO date-fullyear](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6), the 4 digit year the course was completed, e.g. 2017<br /> Month must be formatted as [ISO… */
	start?: string | null;
	/** Year, month or date employment finished, or "Present" for a current role.<br /> Year must be formatted as [ISO date-fullyear](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6), the 4 digit year the course was completed, e.g. 2017<br /> Month must be formatted as [ISO… */
	end?: string | null;
	/** Description of responsibilities and achievements. */
	description?: string | null;
};

export type JobAdderCandidateEmploymentModel = {
	current?: JobAdderCurrentEmploymentModel | null;
	ideal?: JobAdderCandidateIdealEmploymentModel | null;
	history?: Array<JobAdderCandidateEmploymentHistoryModel> | null;
};

export type JobAdderCandidateIdealEmploymentModel = {
	position?: string | null;
	workType?: JobAdderWorkTypeModel | null;
	salary?: JobAdderSalaryRangeModel | null;
	other?: Array<JobAdderCandidateIdealSalaryModel> | null;
};

export type JobAdderCandidateIdealSalaryModel = {
	workType?: JobAdderWorkTypeModel | null;
	salary?: JobAdderSalaryRangeModel | null;
};

export type JobAdderCandidateJobApplicationStatisticsSummaryModel = {
	new?: number | null;
	active?: number | null;
	total?: number | null;
};

export type JobAdderCandidateLinks = {
	self?: string | null;
	/** Optional contact if candidate is also a contact */
	contact?: string | null;
	/** Candidate photo */
	photo?: string | null;
	/** Resume Attachment */
	resume?: string | null;
	/** Formated Attachment */
	formattedResume?: string | null;
	/** CoverLetter Attachment */
	coverLetter?: string | null;
	/** Skills */
	skills?: string | null;
	/** Notes */
	notes?: string | null;
	/** Attachments */
	attachments?: string | null;
	/** Videos */
	videos?: string | null;
	/** Floats */
	floats?: string | null;
	/** Submissions */
	submissions?: string | null;
	/** Job Applications */
	applications?: string | null;
	/** Placements */
	placements?: string | null;
};

export type JobAdderCandidateListRepresentation = {
	items?: Array<JobAdderCandidateSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderCandidateMatchedByEmailModel = {
	match?: JobAdderMatchedEmailAddressModel | null;
	candidateId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	updatedAt?: string | null;
	lastNoteAt?: string | null;
};

export type JobAdderCandidateMatchedByPhoneModel = {
	match?: JobAdderMatchedPhoneNumberModel | null;
	candidateId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	updatedAt?: string | null;
	lastNoteAt?: string | null;
};

export type JobAdderCandidateNameModel = {
	/** Candidate Id */
	candidateId?: number | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Primary email address */
	email?: string | null;
	/** Contact phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
	/** Mobile/cell normalized number */
	mobileNormalized?: string | null;
	/** Preferred contact method */
	contactMethod?: string | null;
	/** Salutation/honorific/title */
	salutation?: string | null;
	unsubscribed?: boolean | null;
	address?: JobAdderAddressModel | null;
	status?: JobAdderStatusModel | null;
	/** Internal rating of the candidate */
	rating?: string | null;
	/** The source of the candidate */
	source?: string | null;
	seeking?: JobAdderCandidateSeekingStatus | null;
};

export type JobAdderCandidatePayrollBillingListModel = {
	items?: Array<JobAdderCandidatePayrollBillingModel> | null;
};

export type JobAdderCandidatePayrollBillingModel = {
	/** Candidate Id */
	candidateId?: number | null;
	/** Candidate ExternalID */
	externalCandidateId?: string | null;
	/** Office Code */
	office?: string | null;
	/** Position */
	position?: string | null;
	/** Skill Group */
	skillGroup?: string | null;
};

export type JobAdderCandidatePlacementModel = {
	/** Candidate Id */
	candidateId?: number | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Primary email address */
	email?: string | null;
	/** Contact phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
	/** Mobile/cell normalized number */
	mobileNormalized?: string | null;
	/** Preferred contact method */
	contactMethod?: string | null;
	/** Salutation/honorific/title */
	salutation?: string | null;
	unsubscribed?: boolean | null;
	address?: JobAdderAddressModel | null;
	status?: JobAdderStatusModel | null;
	/** Internal rating of the candidate */
	rating?: string | null;
	/** The source of the candidate */
	source?: string | null;
	seeking?: JobAdderCandidateSeekingStatus | null;
	/** Candidate date of birth available ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)) */
	dateOfBirth?: string | null;
};

export type JobAdderCandidatePlacementStatisticsSummaryModel = {
	total?: number | null;
};

export type JobAdderCandidateRepresentation = {
	/** Candidate Id */
	candidateId?: number | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Primary email address */
	email?: string | null;
	/** Contact phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
	/** Mobile/cell normalized number */
	mobileNormalized?: string | null;
	/** Preferred contact method */
	contactMethod?: string | null;
	/** Salutation/honorific/title */
	salutation?: string | null;
	unsubscribed?: boolean | null;
	address?: JobAdderAddressModel | null;
	status?: JobAdderStatusModel | null;
	/** Internal rating of the candidate */
	rating?: string | null;
	/** The source of the candidate */
	source?: string | null;
	seeking?: JobAdderCandidateSeekingStatus | null;
	/** Candidate date of birth available ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)) */
	dateOfBirth?: string | null;
	/** The emergency contact of the candidate */
	emergencyContact?: string | null;
	/** The emergency phone of the candidate */
	emergencyPhone?: string | null;
	/** Other email addresses used by the candidate */
	otherEmail?: Array<string> | null;
	/** Candidate social profiles */
	social?: Record<string, string> | null;
	summary?: string | null;
	employment?: JobAdderCandidateEmploymentModel | null;
	availability?: JobAdderCandidateStartModel | null;
	education?: Array<JobAdderCandidateEducationModel> | null;
	skillTags?: Array<string> | null;
	custom?: Array<JobAdderCustomFieldValueModel> | null;
	recruiters?: Array<JobAdderUserNameModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	partnerActions?: Array<JobAdderPartnerActionStageModel> | null;
	statistics?: JobAdderCandidateStatisticsModel | null;
	links?: JobAdderCandidateLinks | null;
};

export type JobAdderCandidateSeekingStatus = string;

/** The date the candidate is available to start. Specify ONE OF immediate, relative or date. */
export type JobAdderCandidateStartModel = {
	immediate?: boolean | null;
	relative?: JobAdderRelativeStartModel | null;
	/** The specific date that a job starts or a candidate is available */
	date?: string | null;
};

export type JobAdderCandidateStatisticsModel = {
	applications?: JobAdderCandidateJobApplicationStatisticsSummaryModel | null;
	placements?: JobAdderCandidatePlacementStatisticsSummaryModel | null;
};

export type JobAdderCandidateSummaryModel = {
	/** Candidate Id */
	candidateId?: number | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Primary email address */
	email?: string | null;
	/** Contact phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
	/** Mobile/cell normalized number */
	mobileNormalized?: string | null;
	/** Preferred contact method */
	contactMethod?: string | null;
	/** Salutation/honorific/title */
	salutation?: string | null;
	unsubscribed?: boolean | null;
	address?: JobAdderAddressModel | null;
	status?: JobAdderStatusModel | null;
	/** Internal rating of the candidate */
	rating?: string | null;
	/** The source of the candidate */
	source?: string | null;
	seeking?: JobAdderCandidateSeekingStatus | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderCandidateUserTaskModel = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	candidateId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderCandidateUserTaskRepresentation = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	candidateId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderUserTaskLinks | null;
};

export type JobAdderCandidateVideoListRepresentation = {
	items?: Array<JobAdderCandidateVideoModel> | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderCandidateVideoModel = {
	type?: JobAdderCandidateVideoType | null;
	/** Video URL */
	url?: string | null;
	/** Optional unique reference for this video type. */
	reference?: string | null;
	/** Date this video was added to the candidate */
	createdAt?: string | null;
	/** Date this video was last updated (updates are possible when a video is added with a Reference) */
	updatedAt?: string | null;
};

export type JobAdderCandidateVideoRepresentation = {
	type?: JobAdderCandidateVideoType | null;
	/** Video URL */
	url?: string | null;
	/** Optional unique reference for this video type. */
	reference?: string | null;
	/** Date this video was added to the candidate */
	createdAt?: string | null;
	/** Date this video was last updated (updates are possible when a video is added with a Reference) */
	updatedAt?: string | null;
};

export type JobAdderCandidateVideoType = string;

export type JobAdderCategoryListRepresentation = {
	items?: Array<JobAdderCategoryModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCategoryModel = {
	categoryId?: number | null;
	name?: string | null;
	subCategories?: Array<JobAdderSubCategoryModel> | null;
};

export type JobAdderCompanyActivityListRepresentation = {
	items?: Array<JobAdderCompanyActivityModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderCompanyActivityModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	companyId?: number | null;
};

export type JobAdderCompanyActivityRepresentation = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	companyId?: number | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCompanyActivitySettingModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
	validStatuses?: Array<JobAdderStatusModel> | null;
	statusMandatory?: boolean | null;
	questions?: Array<JobAdderActivityQuestionModel> | null;
};

export type JobAdderCompanyActivitySettingSummaryModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
};

export type JobAdderCompanyActivitySettingsListModel = {
	items?: Array<JobAdderCompanyActivitySettingSummaryModel> | null;
};

export type JobAdderCompanyActivitySummaryListModel = {
	items?: Array<JobAdderCompanyActivitySummaryModel> | null;
};

export type JobAdderCompanyActivitySummaryModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	companyId?: number | null;
};

export type JobAdderCompanyAddressListRepresentation = {
	items?: Array<JobAdderCompanyAddressModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCompanyAddressModel = {
	addressId?: string | null;
	name?: string | null;
	street?: Array<string> | null;
	city?: string | null;
	state?: string | null;
	postalCode?: string | null;
	country?: string | null;
	countryCode?: string | null;
	phone?: string | null;
	fax?: string | null;
	url?: string | null;
};

export type JobAdderCompanyAddressRepresentation = {
	addressId?: string | null;
	name?: string | null;
	street?: Array<string> | null;
	city?: string | null;
	state?: string | null;
	postalCode?: string | null;
	country?: string | null;
	countryCode?: string | null;
	phone?: string | null;
	fax?: string | null;
	url?: string | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCompanyAttachmentCategoryListRepresentation = {
	items?: Array<JobAdderCompanyAttachmentCategoryModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCompanyAttachmentCategoryModel = {
	type?: JobAdderCompanyAttachmentType | null;
	category?: string | null;
};

export type JobAdderCompanyAttachmentLinks = {
	self?: string | null;
};

export type JobAdderCompanyAttachmentListRepresentation = {
	items?: Array<JobAdderCompanyAttachmentModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderCompanyAttachmentModel = {
	attachmentId?: number | null;
	type?: JobAdderCompanyAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type JobAdderCompanyAttachmentRepresentation = {
	attachmentId?: number | null;
	type?: JobAdderCompanyAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	links?: JobAdderCompanyAttachmentLinks | null;
};

export type JobAdderCompanyAttachmentType = string;

export type JobAdderCompanyLinks = {
	self?: string | null;
	/** Company logo */
	logo?: string | null;
	/** Company contacts */
	contacts?: string | null;
	/** Company subsidiaries */
	subsidiaries?: string | null;
	/** Company addresses */
	addresses?: string | null;
	/** Skills */
	skills?: string | null;
	/** Company notes */
	notes?: string | null;
	/** Attachments */
	attachments?: string | null;
	/** Company jobs */
	jobs?: string | null;
	/** Company requisitions */
	requisitions?: string | null;
	/** Company floats */
	floats?: string | null;
	/** Company submissions */
	submissions?: string | null;
	/** Company placements */
	placements?: string | null;
	workflows?: JobAdderCompanyWorkflowLinks | null;
};

export type JobAdderCompanyListRepresentation = {
	items?: Array<JobAdderCompanySummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderCompanyMatchedByPhoneModel = {
	match?: JobAdderMatchedPhoneNumberModel | null;
	companyId?: number | null;
	name?: string | null;
	updatedAt?: string | null;
	lastNoteAt?: string | null;
};

export type JobAdderCompanyNameModel = {
	/** Unique identifier for the company */
	companyId?: number | null;
	/** Company name */
	name?: string | null;
	status?: JobAdderStatusModel | null;
	owner?: JobAdderUserNameModel | null;
};

export type JobAdderCompanyRepresentation = {
	/** Unique identifier for the company */
	companyId?: number | null;
	/** Company name */
	name?: string | null;
	status?: JobAdderStatusModel | null;
	mainContact?: JobAdderContactNameModel | null;
	primaryAddress?: JobAdderCompanyAddressModel | null;
	legalName?: string | null;
	/** Company social profiles */
	social?: Record<string, string> | null;
	summary?: string | null;
	parent?: JobAdderCompanyNameModel | null;
	custom?: Array<JobAdderCustomFieldValueModel> | null;
	owner?: JobAdderUserNameModel | null;
	recruiters?: Array<JobAdderUserNameModel> | null;
	partnerActions?: Array<JobAdderPartnerActionStageModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderCompanyLinks | null;
};

export type JobAdderCompanySummaryModel = {
	/** Unique identifier for the company */
	companyId?: number | null;
	/** Company name */
	name?: string | null;
	status?: JobAdderStatusModel | null;
	mainContact?: JobAdderContactNameModel | null;
	primaryAddress?: JobAdderCompanyAddressModel | null;
	owner?: JobAdderUserNameModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderCompanyUserTaskModel = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	companyId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderCompanyUserTaskRepresentation = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	companyId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderUserTaskLinks | null;
};

export type JobAdderCompanyWorkflowApproverModel = {
	stageIndex?: number | null;
	/** Unique identifier for the contact */
	contactId?: number | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Position or job title */
	position?: string | null;
	/** Salutation/honorific/title */
	salutation?: string | null;
	unsubscribed?: boolean | null;
	/** Primary email address */
	email?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
	/** Mobile/cell normalized number */
	mobileNormalized?: string | null;
	/** Contact is no longer with the company */
	inactive?: boolean | null;
	status?: JobAdderStatusModel | null;
	owner?: JobAdderUserNameModel | null;
};

export type JobAdderCompanyWorkflowLinks = {
	requisition?: string | null;
};

export type JobAdderCompanyWorkflowListRepresentation = {
	items?: Array<JobAdderCompanyWorkflowNameModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCompanyWorkflowModel = {
	workflowId?: number | null;
	name?: string | null;
	archived?: boolean | null;
	approvers?: Array<JobAdderCompanyWorkflowApproverModel> | null;
};

export type JobAdderCompanyWorkflowNameModel = {
	workflowId?: number | null;
	name?: string | null;
	archived?: boolean | null;
};

export type JobAdderCompanyWorkflowRepresentation = {
	workflowId?: number | null;
	name?: string | null;
	archived?: boolean | null;
	approvers?: Array<JobAdderCompanyWorkflowApproverModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderContactActivityListRepresentation = {
	items?: Array<JobAdderContactActivityModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderContactActivityModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	contactId?: number | null;
};

export type JobAdderContactActivityRepresentation = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	contactId?: number | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderContactActivitySettingModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
	validStatuses?: Array<JobAdderStatusModel> | null;
	statusMandatory?: boolean | null;
	questions?: Array<JobAdderActivityQuestionModel> | null;
};

export type JobAdderContactActivitySettingSummaryModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
};

export type JobAdderContactActivitySettingsListModel = {
	items?: Array<JobAdderContactActivitySettingSummaryModel> | null;
};

export type JobAdderContactActivitySummaryListModel = {
	items?: Array<JobAdderContactActivitySummaryModel> | null;
};

export type JobAdderContactActivitySummaryModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	contactId?: number | null;
};

export type JobAdderContactAttachmentCategoryListRepresentation = {
	items?: Array<JobAdderContactAttachmentCategoryModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderContactAttachmentCategoryModel = {
	type?: JobAdderContactAttachmentType | null;
	category?: string | null;
};

export type JobAdderContactAttachmentLinks = {
	self?: string | null;
};

export type JobAdderContactAttachmentListRepresentation = {
	items?: Array<JobAdderContactAttachmentModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderContactAttachmentModel = {
	attachmentId?: number | null;
	type?: JobAdderContactAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type JobAdderContactAttachmentRepresentation = {
	attachmentId?: number | null;
	type?: JobAdderContactAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	links?: JobAdderContactAttachmentLinks | null;
};

export type JobAdderContactAttachmentType = string;

export type JobAdderContactLinks = {
	self?: string | null;
	/** Optional candidate if contact is also a candidate */
	candidate?: string | null;
	/** Photo */
	photo?: string | null;
	/** Company */
	company?: string | null;
	/** Office address */
	officeAddress?: string | null;
	/** Skills */
	skills?: string | null;
	/** Notes */
	notes?: string | null;
	/** Attachments */
	attachments?: string | null;
	/** Jobs */
	jobs?: string | null;
	/** Floats */
	floats?: string | null;
	/** Submissions */
	submissions?: string | null;
};

export type JobAdderContactListRepresentation = {
	items?: Array<JobAdderContactSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderContactMatchedByEmailModel = {
	match?: JobAdderMatchedEmailAddressModel | null;
	contactId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	company?: JobAdderMatchedEmailAddressModelCompanyName | null;
	position?: string | null;
	updatedAt?: string | null;
	lastNoteAt?: string | null;
};

export type JobAdderContactMatchedByPhoneModel = {
	match?: JobAdderMatchedPhoneNumberModel | null;
	contactId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	company?: JobAdderMatchedPhoneNumberModelCompanyName | null;
	position?: string | null;
	updatedAt?: string | null;
	lastNoteAt?: string | null;
};

export type JobAdderContactNameModel = {
	/** Unique identifier for the contact */
	contactId?: number | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Position or job title */
	position?: string | null;
	/** Salutation/honorific/title */
	salutation?: string | null;
	unsubscribed?: boolean | null;
	/** Primary email address */
	email?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
	/** Mobile/cell normalized number */
	mobileNormalized?: string | null;
	/** Contact is no longer with the company */
	inactive?: boolean | null;
	status?: JobAdderStatusModel | null;
	owner?: JobAdderUserNameModel | null;
};

export type JobAdderContactRepresentation = {
	/** Unique identifier for the contact */
	contactId?: number | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Position or job title */
	position?: string | null;
	/** Salutation/honorific/title */
	salutation?: string | null;
	unsubscribed?: boolean | null;
	/** Primary email address */
	email?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
	/** Mobile/cell normalized number */
	mobileNormalized?: string | null;
	/** Contact is no longer with the company */
	inactive?: boolean | null;
	status?: JobAdderStatusModel | null;
	company?: JobAdderCompanyNameModel | null;
	officeAddress?: JobAdderCompanyAddressModel | null;
	/** contactId from the previous company when a contact moves between companies */
	previousContactId?: number | null;
	/** contactId from the original/first company when a contact moves between companies */
	originalContactId?: number | null;
	/** Other email addresses used by the contact */
	otherEmail?: Array<string> | null;
	/** Contact social profiles */
	social?: Record<string, string> | null;
	summary?: string | null;
	reportsTo?: JobAdderContactNameModel | null;
	hiringManager?: boolean | null;
	custom?: Array<JobAdderCustomFieldValueModel> | null;
	owner?: JobAdderUserNameModel | null;
	recruiters?: Array<JobAdderUserNameModel> | null;
	partnerActions?: Array<JobAdderPartnerActionStageModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderContactLinks | null;
};

export type JobAdderContactSummaryModel = {
	/** Unique identifier for the contact */
	contactId?: number | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Position or job title */
	position?: string | null;
	/** Salutation/honorific/title */
	salutation?: string | null;
	unsubscribed?: boolean | null;
	/** Primary email address */
	email?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
	/** Mobile/cell normalized number */
	mobileNormalized?: string | null;
	/** Contact is no longer with the company */
	inactive?: boolean | null;
	status?: JobAdderStatusModel | null;
	company?: JobAdderCompanyNameModel | null;
	officeAddress?: JobAdderCompanyAddressModel | null;
	/** contactId from the previous company when a contact moves between companies */
	previousContactId?: number | null;
	/** contactId from the original/first company when a contact moves between companies */
	originalContactId?: number | null;
	owner?: JobAdderUserNameModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderContactUserTaskModel = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	contactId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderContactUserTaskRepresentation = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	contactId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderUserTaskLinks | null;
};

export type JobAdderCountryListRepresentation = {
	items?: Array<JobAdderCountryModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCountryModel = {
	code?: string | null;
	name?: string | null;
};

export type JobAdderCreatedFolderModel = {
	folderID?: number | null;
};

export type JobAdderCreatedOpportunityModel = {
	opportunityId?: string | null;
};

export type JobAdderCreatedOpportunityNoteModel = {
	opportunityNoteId?: number | null;
};

export type JobAdderCurrentEmploymentModel = {
	employer?: string | null;
	position?: string | null;
	workType?: JobAdderWorkTypeModel | null;
	salary?: JobAdderSalaryModel | null;
};

export type JobAdderCustomFieldListRepresentation = {
	items?: Array<JobAdderCustomFieldModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderCustomFieldModel = {
	fieldId?: number | null;
	name?: string | null;
	type?: JobAdderCustomFieldType | null;
	/** Field is mandatory and a value must be provided */
	mandatory?: boolean | null;
	/** Maximum length of a text field */
	maxLength?: number | null;
	/** Text field can contain a multi-line value */
	multiLine?: boolean | null;
	/** List field allows multiple selections */
	multiSelect?: boolean | null;
	/** Available values for a list custom field */
	values?: Array<string> | null;
};

export type JobAdderCustomFieldRepresentation = {
	fieldId?: number | null;
	name?: string | null;
	type?: JobAdderCustomFieldType | null;
	/** Field is mandatory and a value must be provided */
	mandatory?: boolean | null;
	/** Maximum length of a text field */
	maxLength?: number | null;
	/** Text field can contain a multi-line value */
	multiLine?: boolean | null;
	/** List field allows multiple selections */
	multiSelect?: boolean | null;
	/** Available values for a list custom field */
	values?: Array<string> | null;
	links?: JobAdderModelLinks | null;
};

/** The type of value a custom field expects */
export type JobAdderCustomFieldType = string;

/** Custom field value */
export type JobAdderCustomFieldValueModel = {
	fieldId?: number | null;
	name?: string | null;
	type?: JobAdderCustomFieldType | null;
	/** Text, List or Date value for this custom field (depending on the field "type") */
	value?: JobAdderJsonValue | null;
};

export type JobAdderDateRangeModel = {
	start?: string | null;
	end?: string | null;
};

export type JobAdderDayOfWeek = string;

export type JobAdderDeletedCandidateListModel = {
	items?: Array<JobAdderDeletedCandidateModel> | null;
};

export type JobAdderDeletedCandidateModel = {
	candidateId?: number | null;
	deletedAt?: string | null;
};

export type JobAdderDeletedCompanyListModel = {
	items?: Array<JobAdderDeletedCompanyModel> | null;
};

export type JobAdderDeletedCompanyModel = {
	companyId?: number | null;
	deletedAt?: string | null;
};

export type JobAdderDeletedContactListModel = {
	items?: Array<JobAdderDeletedContactModel> | null;
};

export type JobAdderDeletedContactModel = {
	contactId?: number | null;
	deletedAt?: string | null;
};

export type JobAdderDeletedJobApplicationListModel = {
	items?: Array<JobAdderDeletedJobApplicationModel> | null;
};

export type JobAdderDeletedJobApplicationModel = {
	applicationId?: number | null;
	deletedAt?: string | null;
};

export type JobAdderDeletedJobOrderListModel = {
	items?: Array<JobAdderDeletedJobOrderModel> | null;
};

export type JobAdderDeletedJobOrderModel = {
	jobId?: number | null;
	deletedAt?: string | null;
};

export type JobAdderDeletedPlacementListModel = {
	items?: Array<JobAdderDeletedPlacementModel> | null;
};

export type JobAdderDeletedPlacementModel = {
	placementId?: number | null;
	deletedAt?: string | null;
};

export type JobAdderDurationModel = {
	period?: number | null;
	unit?: JobAdderDurationUnit | null;
};

export type JobAdderDurationUnit = string;

export type JobAdderEmailAddressMatchType = string;

export type JobAdderEventAddressModel = {
	street?: string | null;
	suburb?: string | null;
	state?: string | null;
	postcode?: string | null;
	country?: string | null;
};

export type JobAdderEventListRepresentation = {
	items?: Array<JobAdderEventModel> | null;
	totalCount?: number | null;
	pageNumber?: number | null;
	pageSize?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderEventModel = {
	eventId?: number | null;
	eventType?: JobAdderEventType | null;
	eventSubType?: JobAdderEventSubTypeModel | null;
	title?: string | null;
	startTimeUtc?: string | null;
	endTimeUtc?: string | null;
	timeZone?: string | null;
	videoConferenceUrl?: string | null;
	description?: string | null;
	organizer?: JobAdderUserNameModel | null;
	job?: JobAdderJobOrderSummaryModel | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	users?: Array<JobAdderUserNameModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAtUtc?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAtUtc?: string | null;
	companyAddress?: JobAdderCompanyAddressModel | null;
	address?: JobAdderEventAddressModel | null;
};

export type JobAdderEventModelLinks = {
	self?: string | null;
	/** Evaluations and ratings */
	evaluations?: string | null;
};

export type JobAdderEventName = string;

export type JobAdderEventRepresentation = {
	eventId?: number | null;
	eventType?: JobAdderEventType | null;
	eventSubType?: JobAdderEventSubTypeModel | null;
	title?: string | null;
	startTimeUtc?: string | null;
	endTimeUtc?: string | null;
	timeZone?: string | null;
	videoConferenceUrl?: string | null;
	description?: string | null;
	organizer?: JobAdderUserNameModel | null;
	job?: JobAdderJobOrderSummaryModel | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	users?: Array<JobAdderUserNameModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAtUtc?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAtUtc?: string | null;
	companyAddress?: JobAdderCompanyAddressModel | null;
	address?: JobAdderEventAddressModel | null;
	links?: JobAdderEventModelLinks | null;
};

export type JobAdderEventSubTypeListModel = {
	items?: Array<JobAdderEventSubTypeModel> | null;
};

export type JobAdderEventSubTypeModel = {
	eventSubTypeId?: number | null;
	eventTypeId?: JobAdderEventType | null;
	description?: string | null;
};

export type JobAdderEventType = string;

export type JobAdderFloatLinks = {
	self?: string | null;
	/** Notes */
	notes?: string | null;
};

export type JobAdderFloatListRepresentation = {
	items?: Array<JobAdderFloatSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderFloatRepresentation = {
	floatId?: number | null;
	jobTitle?: string | null;
	candidate?: JobAdderCandidateSummaryModel | null;
	company?: JobAdderCompanyNameModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	candidateSummary?: string | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	owner?: JobAdderUserNameModel | null;
	links?: JobAdderFloatLinks | null;
};

export type JobAdderFloatSummaryModel = {
	floatId?: number | null;
	jobTitle?: string | null;
	candidate?: JobAdderCandidateSummaryModel | null;
	company?: JobAdderCompanyNameModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderFolderLinks = {
	self?: string | null;
};

export type JobAdderFolderListRepresentation = {
	items?: Array<JobAdderFolderNameModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderFolderNameModel = {
	folderId?: number | null;
	name?: string | null;
	owner?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type JobAdderFolderRepresentation = {
	folderId?: number | null;
	name?: string | null;
	owner?: JobAdderUserNameModel | null;
	sharedWith?: Array<JobAdderUserNameModel> | null;
	entityIDs?: Record<string, Array<number>> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	links?: JobAdderFolderLinks | null;
};

export type JobAdderInterviewEvaluationListRepresentation = {
	items?: Array<JobAdderInterviewEvaluationModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderInterviewEvaluationModel = {
	user?: JobAdderUserNameModel | null;
	contact?: JobAdderContactNameModel | null;
	expiresAt?: string | null;
	hasReplied?: boolean | null;
	comments?: string | null;
	rating?: Array<JobAdderInterviewEvaluationRatingModel> | null;
};

export type JobAdderInterviewEvaluationRatingModel = {
	/** Criteria being rated */
	criteria?: string | null;
	/** Criteria rating, from 0 to 100 */
	rating?: number | null;
};

export type JobAdderInterviewEvaluationRepresentation = {
	user?: JobAdderUserNameModel | null;
	contact?: JobAdderContactNameModel | null;
	expiresAt?: string | null;
	hasReplied?: boolean | null;
	comments?: string | null;
	rating?: Array<JobAdderInterviewEvaluationRatingModel> | null;
	links?: JobAdderModelLinks | null;
};

/** Internal/user and External/contact interviewers */
export type JobAdderInterviewInterviewersModel = {
	/** Internal/user interviewers */
	users?: Array<JobAdderUserNameModel> | null;
	/** External/contact interviewers */
	contacts?: Array<JobAdderContactNameModel> | null;
};

export type JobAdderInterviewLinks = {
	self?: string | null;
	/** Evaluations and ratings */
	evaluations?: string | null;
};

export type JobAdderInterviewListRepresentation = {
	items?: Array<JobAdderInterviewSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderInterviewModel = {
	interviewId?: number | null;
	type?: JobAdderInterviewType | null;
	startAt?: string | null;
	endAt?: string | null;
	location?: string | null;
	interviewee?: JobAdderJobApplicationSummaryModel | null;
	interviewers?: JobAdderInterviewInterviewersModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type JobAdderInterviewRepresentation = {
	interviewId?: number | null;
	type?: JobAdderInterviewType | null;
	startAt?: string | null;
	endAt?: string | null;
	location?: string | null;
	interviewee?: JobAdderJobApplicationSummaryModel | null;
	interviewers?: JobAdderInterviewInterviewersModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	links?: JobAdderInterviewLinks | null;
};

export type JobAdderInterviewSummaryModel = {
	interviewId?: number | null;
	type?: JobAdderInterviewType | null;
	startAt?: string | null;
	endAt?: string | null;
	location?: string | null;
	interviewee?: JobAdderJobApplicationSummaryModel | null;
	interviewers?: JobAdderInterviewInterviewersModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type JobAdderInterviewType = string;

export type JobAdderJobAdLinks = {
	self?: string | null;
	/** Job */
	job?: string | null;
	/** Company */
	company?: string | null;
	/** Contact */
	contact?: string | null;
	/** Job applications */
	applications?: string | null;
};

export type JobAdderJobAdListRepresentation = {
	items?: Array<JobAdderJobAdSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderJobAdOtherApplyUrlModel = {
	name?: string | null;
	url?: string | null;
};

export type JobAdderJobAdRepresentation = {
	adId?: number | null;
	state?: string | null;
	title?: string | null;
	reference?: string | null;
	summary?: string | null;
	bulletPoints?: Array<string> | null;
	description?: string | null;
	job?: JobAdderJobOrderTitleModel | null;
	company?: JobAdderCompanyNameModel | null;
	contact?: JobAdderContactNameModel | null;
	screening?: Array<JobAdderJobAdScreeningQuestionModel> | null;
	jobBoards?: Array<JobAdderJobBoardSummaryModel> | null;
	otherApplyUrls?: Array<JobAdderJobAdOtherApplyUrlModel> | null;
	owner?: JobAdderUserNameModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	postAt?: string | null;
	expireAt?: string | null;
	partnerActions?: Array<JobAdderPartnerActionStageModel> | null;
	links?: JobAdderJobAdLinks | null;
};

export type JobAdderJobAdScreeningAnswerType = string;

export type JobAdderJobAdScreeningQuestionModel = {
	question?: string | null;
	answerType?: JobAdderJobAdScreeningAnswerType | null;
	/** Field is mandatory and a value must be provided */
	mandatory?: boolean | null;
	/** Maximum length of a text field */
	maxLength?: number | null;
	/** List selection allows multiple values */
	multiSelect?: boolean | null;
	/** List of predefined values to select from */
	values?: Array<string> | null;
};

export type JobAdderJobAdSummaryModel = {
	adId?: number | null;
	state?: string | null;
	title?: string | null;
	reference?: string | null;
	summary?: string | null;
	bulletPoints?: Array<string> | null;
	owner?: JobAdderUserNameModel | null;
	postAt?: string | null;
	expireAt?: string | null;
};

export type JobAdderJobApplicationActivityListRepresentation = {
	items?: Array<JobAdderJobApplicationActivityModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderJobApplicationActivityModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	applicationId?: number | null;
};

export type JobAdderJobApplicationActivityRepresentation = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	applicationId?: number | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderJobApplicationActivitySettingModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
	validStatuses?: Array<JobAdderStatusModel> | null;
	statusMandatory?: boolean | null;
	questions?: Array<JobAdderActivityQuestionModel> | null;
};

export type JobAdderJobApplicationActivitySettingSummaryModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
};

export type JobAdderJobApplicationActivitySettingsListModel = {
	items?: Array<JobAdderJobApplicationActivitySettingSummaryModel> | null;
};

export type JobAdderJobApplicationActivitySummaryListModel = {
	items?: Array<JobAdderJobApplicationActivitySummaryModel> | null;
};

export type JobAdderJobApplicationActivitySummaryModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	applicationId?: number | null;
};

export type JobAdderJobApplicationLinks = {
	self?: string | null;
	/** Attachments */
	attachments?: string | null;
};

export type JobAdderJobApplicationListRepresentation = {
	items?: Array<JobAdderJobApplicationSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderJobApplicationRepresentation = {
	applicationId?: number | null;
	jobTitle?: string | null;
	jobReference?: string | null;
	manual?: boolean | null;
	source?: string | null;
	rating?: number | null;
	status?: JobAdderJobApplicationStatusModel | null;
	review?: JobAdderJobApplicationReviewModel | null;
	candidate?: JobAdderCandidateNameModel | null;
	job?: JobAdderJobOrderTitleModel | null;
	jobAd?: JobAdderJobAdSummaryModel | null;
	submittedDetails?: JobAdderJobApplicationSubmittedDetailsModel | null;
	screening?: JobAdderJobApplicationScreeningModel | null;
	custom?: Array<JobAdderCustomFieldValueModel> | null;
	partnerActions?: Array<JobAdderPartnerActionStageModel> | null;
	owner?: JobAdderUserNameModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderJobApplicationLinks | null;
};

export type JobAdderJobApplicationReviewModel = {
	stage?: JobAdderJobApplicationReviewStage | null;
	submittedAt?: string | null;
	submittedBy?: JobAdderUserNameModel | null;
	reviewedAt?: string | null;
	reviewedBy?: JobAdderContactNameModel | null;
};

export type JobAdderJobApplicationReviewStage = string;

export type JobAdderJobApplicationScreeningModel = {
	questions?: Array<JobAdderJobApplicationScreeningQuestionModel> | null;
	score?: number | null;
};

export type JobAdderJobApplicationScreeningQuestionModel = {
	question?: string | null;
	answers?: Array<string> | null;
	score?: number | null;
};

export type JobAdderJobApplicationStatusByWorkflowListRepresentation = {
	items?: Array<JobAdderJobApplicationStatusByWorkflowModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderJobApplicationStatusByWorkflowModel = {
	/** Name of the workflow stage */
	stage?: string | null;
	/** Position in the workflow */
	stageIndex?: number | null;
	/** [Obsolete] Please reference stageIndex instead */
	step?: number | null;
	progress?: JobAdderSimpleWorkflow | null;
	/** Ordered status list for this workflow stage */
	status?: Array<JobAdderJobApplicationStatusNameModel> | null;
};

export type JobAdderJobApplicationStatusLinks = {
	self?: string | null;
};

export type JobAdderJobApplicationStatusListRepresentation = {
	items?: Array<JobAdderJobApplicationStatusModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderJobApplicationStatusModel = {
	statusId?: number | null;
	name?: string | null;
	active?: boolean | null;
	rejected?: boolean | null;
	default?: boolean | null;
	defaultRejected?: boolean | null;
	workflow?: JobAdderJobApplicationWorkflowModel | null;
};

export type JobAdderJobApplicationStatusNameModel = {
	statusId?: number | null;
	name?: string | null;
	active?: boolean | null;
	rejected?: boolean | null;
	default?: boolean | null;
	defaultRejected?: boolean | null;
};

export type JobAdderJobApplicationStatusRepresentation = {
	statusId?: number | null;
	name?: string | null;
	active?: boolean | null;
	rejected?: boolean | null;
	default?: boolean | null;
	defaultRejected?: boolean | null;
	workflow?: JobAdderJobApplicationWorkflowModel | null;
	links?: JobAdderJobApplicationStatusLinks | null;
};

export type JobAdderJobApplicationSubmittedDetailsModel = {
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
};

export type JobAdderJobApplicationSummaryModel = {
	applicationId?: number | null;
	jobTitle?: string | null;
	jobReference?: string | null;
	manual?: boolean | null;
	source?: string | null;
	rating?: number | null;
	status?: JobAdderJobApplicationStatusModel | null;
	review?: JobAdderJobApplicationReviewModel | null;
	candidate?: JobAdderCandidateNameModel | null;
	job?: JobAdderJobOrderTitleModel | null;
	jobAd?: JobAdderJobAdSummaryModel | null;
	owner?: JobAdderUserNameModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderJobApplicationUserTaskModel = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	applicationId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderJobApplicationUserTaskRepresentation = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	applicationId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderUserTaskLinks | null;
};

export type JobAdderJobApplicationWorkflowDetailModel = {
	/** Unique identifier for the workflow */
	workflowId?: number | null;
	/** Name of the workflow */
	workflowName?: string | null;
	/** Type of placement (e.g., "Permanent", "Contract") */
	placementType?: string | null;
	/** Array of user groups associated with the workflow */
	userGroup?: Array<JobAdderUserGroupSummaryModel> | null;
	/** Array of stages within the workflow */
	stages?: Array<JobAdderJobApplicationWorkflowStageModel> | null;
};

export type JobAdderJobApplicationWorkflowListModel = {
	items?: Array<JobAdderJobApplicationWorkflowDetailModel> | null;
	/** Total number of workflows available */
	totalCount?: number | null;
};

export type JobAdderJobApplicationWorkflowModel = {
	/** Name of the workflow stage */
	stage?: string | null;
	/** Position in the workflow */
	stageIndex?: number | null;
	/** [Obsolete] Please reference stageIndex instead */
	step?: number | null;
	progress?: JobAdderSimpleWorkflow | null;
};

export type JobAdderJobApplicationWorkflowStageModel = {
	/** Name of the workflow stage */
	stageName?: string | null;
	/** Position of the stage within the workflow */
	stageIndex?: number | null;
	/** [Obsolete] Reference stageIndex instead */
	step?: number | null;
	progress?: JobAdderSimpleWorkflow | null;
	/** Array of statuses within the stage */
	statuses?: Array<JobAdderJobApplicationWorkflowStageStatusModel> | null;
};

export type JobAdderJobApplicationWorkflowStageStatusModel = {
	/** Unique identifier for the status */
	statusId?: number | null;
	/** Name of the status */
	statusName?: string | null;
	/** Whether the status is currently active */
	active?: boolean | null;
	/** Whether this status indicates rejection */
	rejected?: boolean | null;
	/** Whether this is the default status */
	default?: boolean | null;
	/** Whether this is the default rejected status */
	defaultRejected?: boolean | null;
};

export type JobAdderJobApplicationWorkflowSummaryModel = {
	/** Unique identifier for the workflow */
	workflowId?: number | null;
	/** Name of the workflow */
	workflowName?: string | null;
};

export type JobAdderJobBoardSummaryModel = {
	boardId?: number | null;
	name?: string | null;
	reference?: string | null;
};

export type JobAdderJobOrderActivityListRepresentation = {
	items?: Array<JobAdderJobOrderActivityModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderJobOrderActivityModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	jobId?: number | null;
	invoiceId?: number | null;
};

export type JobAdderJobOrderActivityRepresentation = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	jobId?: number | null;
	invoiceId?: number | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderJobOrderActivitySettingModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
	validStatuses?: Array<JobAdderStatusModel> | null;
	statusMandatory?: boolean | null;
	questions?: Array<JobAdderActivityQuestionModel> | null;
};

export type JobAdderJobOrderActivitySettingSummaryModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
};

export type JobAdderJobOrderActivitySettingsListModel = {
	items?: Array<JobAdderJobOrderActivitySettingSummaryModel> | null;
};

export type JobAdderJobOrderActivitySummaryListModel = {
	items?: Array<JobAdderJobOrderActivitySummaryModel> | null;
};

export type JobAdderJobOrderActivitySummaryModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	jobId?: number | null;
};

export type JobAdderJobOrderAttachmentCategoryListRepresentation = {
	items?: Array<JobAdderJobOrderAttachmentCategoryModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderJobOrderAttachmentCategoryModel = {
	type?: JobAdderJobOrderAttachmentType | null;
	category?: string | null;
};

export type JobAdderJobOrderAttachmentLinks = {
	self?: string | null;
};

export type JobAdderJobOrderAttachmentListRepresentation = {
	items?: Array<JobAdderJobOrderAttachmentModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderJobOrderAttachmentModel = {
	attachmentId?: number | null;
	type?: JobAdderJobOrderAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type JobAdderJobOrderAttachmentRepresentation = {
	attachmentId?: number | null;
	type?: JobAdderJobOrderAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	links?: JobAdderJobOrderAttachmentLinks | null;
};

export type JobAdderJobOrderAttachmentType = string;

export type JobAdderJobOrderCategoryModel = {
	categoryId?: number | null;
	name?: string | null;
	subCategory?: JobAdderJobOrderSubCategoryModel | null;
};

export type JobAdderJobOrderFeeModel = {
	rateType?: JobAdderJobOrderFeeRateType | null;
	rate?: number | null;
	estimatedTotal?: number | null;
	currency?: string | null;
};

export type JobAdderJobOrderFeeRateType = string;

export type JobAdderJobOrderInvoiceExpenseListModel = {
	total?: number | null;
	items?: Array<JobAdderJobOrderInvoiceExpenseModel> | null;
};

export type JobAdderJobOrderInvoiceExpenseModel = {
	cost?: number | null;
	description?: string | null;
};

export type JobAdderJobOrderInvoiceListModel = {
	job?: JobAdderJobOrderRetainedModel | null;
	invoices?: Array<JobAdderJobOrderInvoiceSummaryModel> | null;
};

export type JobAdderJobOrderInvoiceModel = {
	jobId?: number | null;
	invoiceId?: number | null;
	invoiceNumber?: string | null;
	stage?: JobAdderJobOrderInvoiceStageModel | null;
	amount?: number | null;
	placements?: JobAdderJobOrderInvoicePlacementListModel | null;
	splitFees?: JobAdderJobOrderInvoiceSplitFeesModel | null;
	triggerType?: string | null;
	triggerJobOrderStatus?: JobAdderStatusModel | null;
	triggerAt?: string | null;
	forecastedDate?: string | null;
	status?: string | null;
	expenses?: JobAdderJobOrderInvoiceExpenseListModel | null;
	sentDetails?: JobAdderJobOrderSentInvoiceModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderJobOrderInvoicePlacementListModel = {
	totalPlacements?: number | null;
	placements?: Array<JobAdderJobOrderInvoicePlacementModel> | null;
};

export type JobAdderJobOrderInvoicePlacementModel = {
	candidateId?: number | null;
	placementId?: number | null;
	startDate?: string | null;
	feeSplitType?: JobAdderRatePortion | null;
	recruiters?: Array<JobAdderPlacementRecruiterModel> | null;
};

export type JobAdderJobOrderInvoiceRecruiterSplitFeeModel = {
	userId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	feeSplit?: number | null;
};

export type JobAdderJobOrderInvoiceSplitFeesModel = {
	feeSplitType?: JobAdderRatePortion | null;
	recruiters?: Array<JobAdderJobOrderInvoiceRecruiterSplitFeeModel> | null;
};

export type JobAdderJobOrderInvoiceStageModel = {
	stageId?: number | null;
	name?: string | null;
};

export type JobAdderJobOrderInvoiceSummaryModel = {
	jobId?: number | null;
	invoiceId?: number | null;
	invoiceNumber?: string | null;
	stage?: JobAdderJobOrderInvoiceStageModel | null;
	amount?: number | null;
	placements?: JobAdderJobOrderInvoicePlacementListModel | null;
	splitFees?: JobAdderJobOrderInvoiceSplitFeesModel | null;
};

export type JobAdderJobOrderJobApplicationStatisticsSummaryModel = {
	new?: number | null;
	active?: number | null;
	total?: number | null;
};

export type JobAdderJobOrderLinks = {
	self?: string | null;
	/** Attachments */
	attachments?: string | null;
	/** Job applications */
	applications?: string | null;
	/** Notes */
	notes?: string | null;
};

export type JobAdderJobOrderListRepresentation = {
	items?: Array<JobAdderJobOrderSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderJobOrderLocationAreaModel = {
	areaId?: number | null;
	name?: string | null;
};

export type JobAdderJobOrderLocationModel = {
	locationId?: number | null;
	name?: string | null;
	area?: JobAdderJobOrderLocationAreaModel | null;
};

export type JobAdderJobOrderRateCardModel = {
	jobOrderId?: number | null;
	rateCard?: string | null;
};

export type JobAdderJobOrderRepresentation = {
	jobId?: number | null;
	jobTitle?: string | null;
	location?: JobAdderJobOrderLocationModel | null;
	company?: JobAdderCompanyNameModel | null;
	contact?: JobAdderContactNameModel | null;
	status?: JobAdderStatusModel | null;
	source?: string | null;
	userFavourite?: boolean | null;
	jobDescription?: string | null;
	numberOfJobs?: number | null;
	workplaceAddress?: JobAdderCompanyAddressModel | null;
	category?: JobAdderJobOrderCategoryModel | null;
	start?: JobAdderJobOrderStartModel | null;
	endDate?: string | null;
	workShift?: JobAdderJobOrderWorkShiftModel | null;
	duration?: JobAdderDurationModel | null;
	workType?: JobAdderWorkTypeModel | null;
	jobType?: string | null;
	salary?: JobAdderJobOrderSalaryRangeModel | null;
	fee?: JobAdderJobOrderFeeModel | null;
	otherContacts?: Array<JobAdderContactNameModel> | null;
	skillTags?: JobAdderJobOrderSkillTags | null;
	workflow?: JobAdderJobApplicationWorkflowSummaryModel | null;
	custom?: Array<JobAdderCustomFieldValueModel> | null;
	owner?: JobAdderUserNameModel | null;
	recruiters?: Array<JobAdderUserNameModel> | null;
	partnerActions?: Array<JobAdderPartnerActionStageModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	closedBy?: JobAdderUserNameModel | null;
	closedAt?: string | null;
	requisitionId?: number | null;
	statistics?: JobAdderJobOrderStatisticsSummaryModel | null;
	links?: JobAdderJobOrderLinks | null;
};

export type JobAdderJobOrderRetainedInvoiceRepresentation = {
	job?: JobAdderJobOrderRetainedModel | null;
	invoice?: JobAdderJobOrderInvoiceModel | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderJobOrderRetainedModel = {
	jobId?: number | null;
	jobType?: string | null;
	jobTitle?: string | null;
	company?: JobAdderCompanyNameModel | null;
	contact?: JobAdderContactNameModel | null;
	feeCurrencyCode?: string | null;
	owner?: JobAdderUserNameModel | null;
};

export type JobAdderJobOrderSalaryRangeModel = {
	ratePer?: JobAdderSalaryRatePer | null;
	rateLow?: number | null;
	rateHigh?: number | null;
	/** Optional ISO 4217 3-letter alphabetic currency code */
	currency?: string | null;
	/** Number of days per week for a daily rate or hours per week for an hourly rate. */
	timePerWeek?: number | null;
};

export type JobAdderJobOrderSentInvoiceModel = {
	billingContactNames?: string | null;
	billingContactEmails?: string | null;
	poNumber?: string | null;
	paymentTermsDays?: number | null;
	dueDate?: string | null;
	sentAt?: string | null;
	sentBy?: JobAdderUserNameModel | null;
};

export type JobAdderJobOrderSkillTags = {
	matchAll?: boolean | null;
	tags?: Array<string> | null;
};

export type JobAdderJobOrderStartModel = {
	immediate?: boolean | null;
	relative?: JobAdderRelativeStartModel | null;
	/** The specific date that a job starts or a candidate is available */
	date?: string | null;
};

export type JobAdderJobOrderStatisticsSummaryModel = {
	applications?: JobAdderJobOrderJobApplicationStatisticsSummaryModel | null;
};

export type JobAdderJobOrderSubCategoryModel = {
	subCategoryId?: number | null;
	name?: string | null;
};

export type JobAdderJobOrderSummaryModel = {
	jobId?: number | null;
	jobTitle?: string | null;
	location?: JobAdderJobOrderLocationModel | null;
	company?: JobAdderCompanyNameModel | null;
	contact?: JobAdderContactNameModel | null;
	status?: JobAdderStatusModel | null;
	source?: string | null;
	userFavourite?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	closedBy?: JobAdderUserNameModel | null;
	closedAt?: string | null;
	requisitionId?: number | null;
};

export type JobAdderJobOrderTitleModel = {
	jobId?: number | null;
	jobTitle?: string | null;
	location?: JobAdderJobOrderLocationModel | null;
	company?: JobAdderCompanyNameModel | null;
	contact?: JobAdderContactNameModel | null;
	status?: JobAdderStatusModel | null;
	source?: string | null;
	owner?: JobAdderUserNameModel | null;
};

export type JobAdderJobOrderUserTaskModel = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	jobId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderJobOrderUserTaskRepresentation = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	jobId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderUserTaskLinks | null;
};

export type JobAdderJobOrderWorkShiftModel = {
	startTime?: string | null;
	endTime?: string | null;
	workDays?: Array<string> | null;
};

export type JobAdderLocationAreaModel = {
	areaId?: number | null;
	name?: string | null;
};

export type JobAdderLocationListRepresentation = {
	items?: Array<JobAdderLocationModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderLocationModel = {
	locationId?: number | null;
	name?: string | null;
	areas?: Array<JobAdderLocationAreaModel> | null;
};

export type JobAdderMatchedByEmailAddressModel = {
	/** Top 5 most recently updated matching candidates */
	candidates?: Array<JobAdderCandidateMatchedByEmailModel> | null;
	/** Top 5 most recently updated matching contacts */
	contacts?: Array<JobAdderContactMatchedByEmailModel> | null;
	/** Top 5 most recently updated matching users */
	users?: Array<JobAdderUserMatchedByEmailModel> | null;
};

export type JobAdderMatchedByPhoneNumberModel = {
	/** Top 5 most recently updated matching candidates */
	candidates?: Array<JobAdderCandidateMatchedByPhoneModel> | null;
	/** Top 5 most recently updated matching contacts */
	contacts?: Array<JobAdderContactMatchedByPhoneModel> | null;
	/** Top 5 most recently updated matching companies */
	companies?: Array<JobAdderCompanyMatchedByPhoneModel> | null;
	/** Top 5 most recently updated matching users */
	users?: Array<JobAdderUserMatchedByPhoneModel> | null;
	quality?: JobAdderPhoneNumberMatchQuality | null;
};

export type JobAdderMatchedEmailAddressModel = {
	type?: JobAdderEmailAddressMatchType | null;
	email?: string | null;
};

export type JobAdderMatchedEmailAddressModelCompanyName = {
	companyId?: number | null;
	name?: string | null;
};

export type JobAdderMatchedPhoneNumberModel = {
	type?: JobAdderPhoneNumberMatchType | null;
	number?: string | null;
	normalized?: string | null;
};

export type JobAdderMatchedPhoneNumberModelCompanyName = {
	companyId?: number | null;
	name?: string | null;
};

export type JobAdderModelLinks = {
	self?: string | null;
};

export type JobAdderNameModel = {
	/** Resource name */
	name?: string | null;
};

export type JobAdderNameModelListOf = {
	items?: Array<JobAdderNameModel> | null;
};

export type JobAdderNoteAttachmentListRepresentation = {
	items?: Array<JobAdderNoteAttachmentModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderNoteAttachmentModel = {
	attachmentId?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
};

export type JobAdderNoteLinks = {
	self?: string | null;
};

export type JobAdderNoteListRepresentation = {
	items?: Array<JobAdderNoteSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderNoteModel = {
	noteId?: string | null;
	type?: string | null;
	source?: string | null;
	text?: string | null;
	subject?: string | null;
	reference?: string | null;
	/** This note cannot be updated */
	readonly?: boolean | null;
	attachments?: Array<JobAdderNoteAttachmentModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderNoteRepresentation = {
	noteId?: string | null;
	type?: string | null;
	source?: string | null;
	text?: string | null;
	subject?: string | null;
	reference?: string | null;
	/** This note cannot be updated */
	readonly?: boolean | null;
	attachments?: Array<JobAdderNoteAttachmentModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	links?: JobAdderNoteLinks | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderNoteSummaryModel = {
	noteId?: string | null;
	type?: string | null;
	textPartial?: string | null;
	reference?: string | null;
	/** This note cannot be updated */
	readonly?: boolean | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderNoteTypeDefaultModel = {
	note?: boolean | null;
	email?: boolean | null;
	sms?: boolean | null;
};

export type JobAdderNoteTypeListRepresentation = {
	items?: Array<JobAdderNoteTypeModel> | null;
};

export type JobAdderNoteTypeModel = {
	name?: string | null;
	default?: JobAdderNoteTypeDefaultModel | null;
};

export type JobAdderOpportunityListRepresentation = {
	items?: Array<JobAdderOpportunitySummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderOpportunityNoteListRepresentation = {
	items?: Array<JobAdderOpportunityNoteModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderOpportunityNoteModel = {
	id?: number | null;
	textPartial?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
};

export type JobAdderOpportunityStageModel = {
	stageId?: string | null;
	name?: string | null;
	active?: boolean | null;
};

export type JobAdderOpportunitySummaryModel = {
	opportunityId?: string | null;
	opportunityTitle?: string | null;
	company?: number | null;
	contact?: number | null;
	workType?: number | null;
	currentStage?: JobAdderOpportunityStageModel | null;
	value?: JobAdderOpportunityValueModel | null;
	estimatedClose?: string | null;
	owners?: Array<number> | null;
	additionalInformation?: string | null;
	createdBy?: number | null;
	createdAt?: string | null;
	updatedBy?: number | null;
	updatedAt?: string | null;
};

export type JobAdderOpportunityValueModel = {
	value?: number | null;
};

export type JobAdderPageLinks = {
	first?: string | null;
	prev?: string | null;
	next?: string | null;
	last?: string | null;
};

export type JobAdderPartnerActionResultModel = {
	/** Optional partner score for the action result */
	score?: number | null;
	/** Optional partner defined URL for the action result */
	url?: string | null;
	urlType?: JobAdderPartnerActionResultUrlType | null;
};

export type JobAdderPartnerActionResultUrlType = string;

export type JobAdderPartnerActionStage = string;

export type JobAdderPartnerActionStageModel = {
	actionId?: string | null;
	actionName?: string | null;
	/** Unique partner defined reference/identifier for the action */
	reference?: string | null;
	stage?: JobAdderPartnerActionStage | null;
	/** Partner defined progress status message for the action */
	status?: string | null;
	result?: JobAdderPartnerActionResultModel | null;
	submittedAt?: string | null;
	submittedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
};

export type JobAdderPhoneNumberMatchQuality = string;

export type JobAdderPhoneNumberMatchType = string;

export type JobAdderPlacementActivityListRepresentation = {
	items?: Array<JobAdderPlacementActivityModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderPlacementActivityModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	placementId?: number | null;
};

export type JobAdderPlacementActivityRepresentation = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	details?: JobAdderActivityDetailListModel | null;
	placementId?: number | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderPlacementActivitySettingModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
	validStatuses?: Array<JobAdderStatusModel> | null;
	statusMandatory?: boolean | null;
	questions?: Array<JobAdderActivityQuestionModel> | null;
};

export type JobAdderPlacementActivitySettingSummaryModel = {
	settingId?: number | null;
	activityType?: string | null;
	name?: string | null;
};

export type JobAdderPlacementActivitySettingsListModel = {
	items?: Array<JobAdderPlacementActivitySettingSummaryModel> | null;
};

export type JobAdderPlacementActivitySummaryListModel = {
	items?: Array<JobAdderPlacementActivitySummaryModel> | null;
};

export type JobAdderPlacementActivitySummaryModel = {
	activityId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	status?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	placementId?: number | null;
};

export type JobAdderPlacementApproverModel = {
	primary?: boolean | null;
	/** Unique identifier for the contact */
	contactId?: number | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Position or job title */
	position?: string | null;
	/** Salutation/honorific/title */
	salutation?: string | null;
	unsubscribed?: boolean | null;
	/** Primary email address */
	email?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
	/** Mobile/cell normalized number */
	mobileNormalized?: string | null;
	/** Contact is no longer with the company */
	inactive?: boolean | null;
	status?: JobAdderStatusModel | null;
	owner?: JobAdderUserNameModel | null;
};

export type JobAdderPlacementAttachmentCategoryListRepresentation = {
	items?: Array<JobAdderPlacementAttachmentCategoryModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderPlacementAttachmentCategoryModel = {
	type?: JobAdderPlacementAttachmentType | null;
	category?: string | null;
};

export type JobAdderPlacementAttachmentLinks = {
	self?: string | null;
};

export type JobAdderPlacementAttachmentListRepresentation = {
	items?: Array<JobAdderPlacementAttachmentModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderPlacementAttachmentModel = {
	attachmentId?: number | null;
	type?: JobAdderPlacementAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type JobAdderPlacementAttachmentRepresentation = {
	attachmentId?: number | null;
	type?: JobAdderPlacementAttachmentType | null;
	category?: string | null;
	fileName?: string | null;
	fileType?: string | null;
	/** Optional expiry date as listed on the document, e.g. a license expiry date */
	expiry?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	links?: JobAdderPlacementAttachmentLinks | null;
};

export type JobAdderPlacementAttachmentType = string;

export type JobAdderPlacementBillingModel = {
	contact?: JobAdderContactNameModel | null;
	address?: JobAdderCompanyAddressModel | null;
	email?: string | null;
	/** PO Number/Reference */
	orderRef?: string | null;
	/** Invoice Number/Reference */
	invoiceRef?: string | null;
	/** Billing payment terms */
	terms?: string | null;
	/** Payment due date */
	dueDate?: string | null;
};

export type JobAdderPlacementContractRateModel = {
	ratePer?: JobAdderPlacementContractRatePer | null;
	hoursPerWeek?: number | null;
	daysPerWeek?: number | null;
	clientRate?: number | null;
	candidateRate?: number | null;
	onCostsType?: JobAdderRatePortion | null;
	onCosts?: number | null;
	netMargin?: number | null;
};

export type JobAdderPlacementContractRatePer = string;

export type JobAdderPlacementExportModel = {
	/** Placement has been selected for export to a payroll service */
	payroll?: boolean | null;
	/** Placement has been selected for export to a timesheet service */
	timesheets?: boolean | null;
	/** Timesheet/payroll approver contacts */
	approvers?: Array<JobAdderPlacementApproverModel> | null;
	/** Placement has been selected for export to an onboarding service */
	onboarding?: boolean | null;
	/** Onboarding manager contacts */
	onboardingManagers?: Array<JobAdderPlacementApproverModel> | null;
};

export type JobAdderPlacementLinks = {
	self?: string | null;
	/** Extends placement */
	extendsPlacement?: string | null;
	/** Extended by placement */
	extendedByPlacement?: string | null;
	/** Credits placement */
	creditsPlacement?: string | null;
	/** Credited by placement */
	creditedByPlacement?: string | null;
	/** Job application */
	application?: string | null;
	/** Attachments */
	attachments?: string | null;
	/** Notes */
	notes?: string | null;
};

export type JobAdderPlacementListRepresentation = {
	items?: Array<JobAdderPlacementSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderPlacementRateModel = {
	name?: string | null;
	type?: string | null;
	default?: boolean | null;
	displayIndex?: number | null;
	payRate?: number | null;
	chargeRate?: number | null;
	chargeCurrency?: string | null;
};

export type JobAdderPlacementRecruiterModel = {
	feeSplit?: number | null;
	userId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	position?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	inactive?: boolean | null;
	deleted?: boolean | null;
};

export type JobAdderPlacementRepresentation = {
	placementId?: number | null;
	jobTitle?: string | null;
	job?: JobAdderJobOrderTitleModel | null;
	candidate?: JobAdderCandidatePlacementModel | null;
	approved?: boolean | null;
	approvedAt?: string | null;
	type?: JobAdderPlacementType | null;
	status?: JobAdderStatusModel | null;
	/** Date employment begins */
	startDate?: string | null;
	/** Date a contract or temporary employment ends */
	endDate?: string | null;
	workShift?: JobAdderPlacementWorkShiftModel | null;
	summary?: string | null;
	company?: JobAdderCompanyNameModel | null;
	contact?: JobAdderContactNameModel | null;
	source?: JobAdderPlacementSourceModel | null;
	workplaceAddress?: JobAdderCompanyAddressModel | null;
	paymentType?: string | null;
	salary?: JobAdderPlacementSalaryModel | null;
	contractRate?: JobAdderPlacementContractRateModel | null;
	rates?: Array<JobAdderPlacementRateModel> | null;
	award?: string | null;
	industryCode?: string | null;
	chargeCurrency?: string | null;
	payCurrency?: string | null;
	feeSplit?: JobAdderRatePortion | null;
	billing?: JobAdderPlacementBillingModel | null;
	export?: JobAdderPlacementExportModel | null;
	custom?: Array<JobAdderCustomFieldValueModel> | null;
	owner?: JobAdderUserNameModel | null;
	recruiters?: Array<JobAdderPlacementRecruiterModel> | null;
	partnerActions?: Array<JobAdderPartnerActionStageModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderPlacementLinks | null;
};

export type JobAdderPlacementSalaryModel = {
	base?: number | null;
	superannuation?: number | null;
	benefits?: number | null;
	total?: number | null;
	fee?: number | null;
};

export type JobAdderPlacementSourceModel = {
	/** The source of candidate that lead to this placement */
	placement?: string | null;
	/** The original source of the candidate */
	candidate?: string | null;
};

export type JobAdderPlacementSummaryModel = {
	placementId?: number | null;
	jobTitle?: string | null;
	job?: JobAdderJobOrderTitleModel | null;
	candidate?: JobAdderCandidatePlacementModel | null;
	approved?: boolean | null;
	approvedAt?: string | null;
	type?: JobAdderPlacementType | null;
	status?: JobAdderStatusModel | null;
	/** Date employment begins */
	startDate?: string | null;
	/** Date a contract or temporary employment ends */
	endDate?: string | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderPlacementTimesheetApproverModel = {
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Position or job title */
	position?: string | null;
	/** Primary email address */
	email?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Mobile/cell number */
	mobile?: string | null;
};

export type JobAdderPlacementTimesheetEntryModel = {
	date?: string | null;
	type?: JobAdderPlacementTimesheetType | null;
};

export type JobAdderPlacementTimesheetListRepresentation = {
	items?: Array<JobAdderPlacementTimesheetModel> | null;
};

export type JobAdderPlacementTimesheetModel = {
	period?: JobAdderDateRangeModel | null;
	createdAt?: string | null;
	submittedAt?: string | null;
	approvedAt?: string | null;
	approvedBy?: JobAdderPlacementTimesheetApproverModel | null;
	entries?: Array<JobAdderPlacementTimesheetEntryModel> | null;
};

export type JobAdderPlacementTimesheetType = string;

export type JobAdderPlacementType = string;

export type JobAdderPlacementUserTaskModel = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	placementId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderPlacementUserTaskRepresentation = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	placementId?: number | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderUserTaskLinks | null;
};

export type JobAdderPlacementWorkShiftModel = {
	startTime?: string | null;
	endTime?: string | null;
	workDays?: Array<string> | null;
};

export type JobAdderRatePortion = string;

export type JobAdderRelativeStartModel = {
	period?: number | null;
	unit?: JobAdderRelativeStartUnit | null;
};

export type JobAdderRelativeStartUnit = string;

export type JobAdderRequisitionFormFieldModel = {
	fieldID?: number | null;
	formID?: number | null;
	fieldName?: string | null;
	visible?: boolean | null;
	required?: boolean | null;
};

export type JobAdderRequisitionFormListRepresentation = {
	items?: Array<JobAdderRequisitionFormModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderRequisitionFormModel = {
	formName?: string | null;
	formID?: number | null;
	default?: boolean | null;
	deleted?: boolean | null;
	formFields?: Array<JobAdderRequisitionFormFieldModel> | null;
};

export type JobAdderRequisitionHistoryModel = {
	items?: Array<JobAdderRequisitionLogModel> | null;
	totalCount?: number | null;
};

export type JobAdderRequisitionLinks = {
	self?: string | null;
	workflow?: string | null;
	/** Link to job created for an approved requisition */
	job?: string | null;
	/** Link to requisition approval history */
	history?: string | null;
	/** Notes */
	notes?: string | null;
};

export type JobAdderRequisitionListRepresentation = {
	items?: Array<JobAdderRequisitionSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderRequisitionLogModel = {
	contact?: JobAdderContactNameModel | null;
	oldStatus?: JobAdderRequisitionStatus | null;
	newStatus?: JobAdderRequisitionStatus | null;
	message?: string | null;
	updatedAt?: string | null;
};

export type JobAdderRequisitionRepresentation = {
	requisitionId?: number | null;
	status?: JobAdderRequisitionStatus | null;
	workflowStageIndex?: number | null;
	jobTitle?: string | null;
	jobOrderId?: number | null;
	company?: JobAdderCompanyNameModel | null;
	hiringManager?: JobAdderContactNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	workflow?: JobAdderCompanyWorkflowModel | null;
	jobDescription?: string | null;
	numberOfJobs?: number | null;
	/** Source of the requisition, or reason the requisition is being raised. */
	source?: string | null;
	workplaceAddress?: JobAdderCompanyAddressModel | null;
	category?: JobAdderJobOrderCategoryModel | null;
	location?: JobAdderJobOrderLocationModel | null;
	start?: JobAdderJobOrderStartModel | null;
	duration?: JobAdderDurationModel | null;
	workType?: JobAdderWorkTypeModel | null;
	salary?: JobAdderJobOrderSalaryRangeModel | null;
	custom?: Array<JobAdderCustomFieldValueModel> | null;
	owner?: JobAdderUserNameModel | null;
	recruiters?: Array<JobAdderUserNameModel> | null;
	formID?: number | null;
	links?: JobAdderRequisitionLinks | null;
};

export type JobAdderRequisitionStatus = string;

export type JobAdderRequisitionSummaryModel = {
	requisitionId?: number | null;
	status?: JobAdderRequisitionStatus | null;
	workflowStageIndex?: number | null;
	jobTitle?: string | null;
	jobOrderId?: number | null;
	company?: JobAdderCompanyNameModel | null;
	hiringManager?: JobAdderContactNameModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type JobAdderSalaryModel = {
	ratePer?: JobAdderSalaryRatePer | null;
	rate?: number | null;
	/** Optional ISO 4217 3-letter alphabetic currency code */
	currency?: string | null;
};

export type JobAdderSalaryRangeModel = {
	ratePer?: JobAdderSalaryRatePer | null;
	rateLow?: number | null;
	rateHigh?: number | null;
	/** Optional ISO 4217 3-letter alphabetic currency code */
	currency?: string | null;
};

export type JobAdderSalaryRatePer = string;

export type JobAdderSimpleWorkflow = string;

export type JobAdderSkillCategoryModel = {
	skillId?: number | null;
	name?: string | null;
};

export type JobAdderStageListModel = {
	items?: Array<JobAdderOpportunityStageModel> | null;
	totalCount?: number | null;
};

export type JobAdderStatusListRepresentation = {
	items?: Array<JobAdderStatusModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderStatusModel = {
	statusId?: number | null;
	name?: string | null;
	active?: boolean | null;
	default?: boolean | null;
};

export type JobAdderStatusRepresentation = {
	statusId?: number | null;
	name?: string | null;
	active?: boolean | null;
	default?: boolean | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderSubCategoryModel = {
	subCategoryId?: number | null;
	name?: string | null;
	skills?: Array<JobAdderSkillCategoryModel> | null;
};

export type JobAdderSubmissionLinks = {
	self?: string | null;
	/** Notes */
	notes?: string | null;
};

export type JobAdderSubmissionListRepresentation = {
	items?: Array<JobAdderSubmissionSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderSubmissionRepresentation = {
	submissionId?: number | null;
	jobTitle?: string | null;
	candidate?: JobAdderCandidateSummaryModel | null;
	company?: JobAdderCompanyNameModel | null;
	job?: JobAdderJobOrderSummaryModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	candidateSummary?: string | null;
	application?: JobAdderJobApplicationSummaryModel | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	owner?: JobAdderUserNameModel | null;
	links?: JobAdderSubmissionLinks | null;
};

export type JobAdderSubmissionSummaryModel = {
	submissionId?: number | null;
	jobTitle?: string | null;
	candidate?: JobAdderCandidateSummaryModel | null;
	company?: JobAdderCompanyNameModel | null;
	job?: JobAdderJobOrderSummaryModel | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

/** Time of day interval */
export type JobAdderTimeRangeModel = {
	/** Start time of day interval ([ISO partial-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)) */
	start?: string | null;
	/** End time of day interval ([ISO partial-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)) */
	end?: string | null;
};

export type JobAdderUserGroupLinks = {
	self?: string | null;
	/** Users belonging to the group */
	users?: string | null;
};

export type JobAdderUserGroupListRepresentation = {
	items?: Array<JobAdderUserGroupSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderUserGroupRepresentation = {
	groupId?: number | null;
	name?: string | null;
	/** Users belonging to the group */
	users?: Array<JobAdderUserSummaryModel> | null;
	links?: JobAdderUserGroupLinks | null;
};

export type JobAdderUserGroupSummaryModel = {
	groupId?: number | null;
	name?: string | null;
};

export type JobAdderUserLinks = {
	self?: string | null;
	photo?: string | null;
	/** Office the user belongs to */
	office?: string | null;
	/** User groups the user belongs to */
	userGroups?: string | null;
};

export type JobAdderUserListRepresentation = {
	items?: Array<JobAdderUserSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderUserMatchedByEmailModel = {
	match?: JobAdderMatchedEmailAddressModel | null;
	userId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	position?: string | null;
	inactive?: boolean | null;
	updatedAt?: string | null;
};

export type JobAdderUserMatchedByPhoneModel = {
	match?: JobAdderMatchedPhoneNumberModel | null;
	userId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	position?: string | null;
	inactive?: boolean | null;
	updatedAt?: string | null;
};

export type JobAdderUserNameModel = {
	userId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	position?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	inactive?: boolean | null;
	deleted?: boolean | null;
};

export type JobAdderUserOfficeLinks = {
	self?: string | null;
	/** Users belonging to the office */
	users?: string | null;
};

export type JobAdderUserOfficeListRepresentation = {
	items?: Array<JobAdderUserOfficeNameModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderUserOfficeNameModel = {
	officeId?: number | null;
	name?: string | null;
};

export type JobAdderUserOfficeRepresentation = {
	officeId?: number | null;
	name?: string | null;
	street?: Array<string> | null;
	city?: string | null;
	state?: string | null;
	postalCode?: string | null;
	country?: string | null;
	countryCode?: string | null;
	phone?: string | null;
	fax?: string | null;
	url?: string | null;
	/** Users belonging to the office */
	users?: Array<JobAdderUserNameModel> | null;
	links?: JobAdderUserOfficeLinks | null;
};

export type JobAdderUserOfficeSummaryModel = {
	officeId?: number | null;
	name?: string | null;
	street?: Array<string> | null;
	city?: string | null;
	state?: string | null;
	postalCode?: string | null;
	country?: string | null;
	countryCode?: string | null;
	phone?: string | null;
	fax?: string | null;
	url?: string | null;
};

export type JobAdderUserRepresentation = {
	userId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	position?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	inactive?: boolean | null;
	deleted?: boolean | null;
	mentionName?: string | null;
	office?: JobAdderUserOfficeSummaryModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	timeZone?: string | null;
	culture?: string | null;
	admin?: boolean | null;
	accountName?: string | null;
	userGroups?: Array<JobAdderUserGroupSummaryModel> | null;
	links?: JobAdderUserLinks | null;
};

export type JobAdderUserSummaryModel = {
	userId?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	position?: string | null;
	email?: string | null;
	phone?: string | null;
	mobile?: string | null;
	inactive?: boolean | null;
	deleted?: boolean | null;
	mentionName?: string | null;
	office?: JobAdderUserOfficeSummaryModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type JobAdderUserTaskLinks = {
	self?: string | null;
	note?: string | null;
};

export type JobAdderUserTaskListRepresentation = {
	items?: Array<JobAdderUserTaskSummaryModel> | null;
	totalCount?: number | null;
	links?: JobAdderPageLinks | null;
};

export type JobAdderUserTaskModel = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderUserTaskRepresentation = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	jobs?: Array<JobAdderJobOrderTitleModel> | null;
	requisitions?: Array<JobAdderRequisitionSummaryModel> | null;
	candidates?: Array<JobAdderCandidateNameModel> | null;
	applications?: Array<JobAdderJobApplicationSummaryModel> | null;
	placements?: Array<JobAdderPlacementSummaryModel> | null;
	companies?: Array<JobAdderCompanyNameModel> | null;
	contacts?: Array<JobAdderContactNameModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
	links?: JobAdderUserTaskLinks | null;
};

export type JobAdderUserTaskSummaryModel = {
	taskId?: number | null;
	text?: string | null;
	startAt?: string | null;
	endAt?: string | null;
	allDay?: boolean | null;
	reminderMinutes?: number | null;
	complete?: boolean | null;
	owner?: JobAdderUserNameModel | null;
	assignedTo?: JobAdderUserNameModel | null;
	assignees?: Array<JobAdderUserNameModel> | null;
	createdBy?: JobAdderUserNameModel | null;
	createdAt?: string | null;
	updatedBy?: JobAdderUserNameModel | null;
	updatedAt?: string | null;
};

export type JobAdderWebhookEventFilterModel = {
	jobapplication_status_changed?: JobAdderWebhookEventStatusChangeFilterModel | null;
};

export type JobAdderWebhookEventStatusChangeFilterModel = {
	/** Limit events to a specific status */
	statusId?: Array<number> | null;
	/** Limit events to an active/open status */
	statusActive?: boolean | null;
};

export type JobAdderWebhookListRepresentation = {
	items?: Array<JobAdderWebhookModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderWebhookModel = {
	webhookId?: string | null;
	name?: string | null;
	status?: JobAdderWebhookStatus | null;
	url?: string | null;
	events?: Array<JobAdderEventName> | null;
	eventFilters?: JobAdderWebhookEventFilterModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	enabledAt?: string | null;
	disabledAt?: string | null;
	suspendedAt?: string | null;
	failedAt?: string | null;
};

export type JobAdderWebhookRepresentation = {
	webhookId?: string | null;
	name?: string | null;
	status?: JobAdderWebhookStatus | null;
	url?: string | null;
	events?: Array<JobAdderEventName> | null;
	eventFilters?: JobAdderWebhookEventFilterModel | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	enabledAt?: string | null;
	disabledAt?: string | null;
	suspendedAt?: string | null;
	failedAt?: string | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderWebhookStatus = string;

export type JobAdderWorkTypeListRepresentation = {
	items?: Array<JobAdderWorkTypeModel> | null;
	links?: JobAdderModelLinks | null;
};

export type JobAdderWorkTypeModel = {
	workTypeId?: number | null;
	name?: string | null;
	ratePer?: JobAdderSalaryRatePer | null;
};

export type JobAdderOperationInputs = {
	'applications.activities.create': {
		/** Job application Id */
		applicationId: number;
		activitySettingId?: number;
		statusId?: number | null;
		answers?: JobAdderActivityAnswerListModelInput;
	};
	'applications.activities.get': {
		/** Job application Id */
		applicationId: number;
	};
	'applications.activities.list': {
		/** Job application Id */
		applicationId: number;
		/** Activity Id */
		activityId: number;
	};
	'applications.activities.listJobApplicationActivity': {
		/** Search for activities performed at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for activities updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		IncludeDetails?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'applications.activitysettings.get': {
		/** Activity Setting Id */
		settingId: number;
	};
	'applications.activitysettings.list': {
		query?: JobAdderFindJobApplicationActivitySettingsQueryInput;
	};
	'applications.attachments.create': {
		/** Job Application Id */
		applicationId: number;
		attach: JobAdderSubmitCandidateAttachmentTypeInput;
		fileData: FileInput;
	};
	'applications.attachments.download': {
		/** Job Application Id */
		applicationId: number;
		/** Attachment Id */
		attach: number;
		/** MIME type to request for JobAdder file conversion. */
		accept?: string;
	};
	'applications.attachments.list': {
		applicationId: number;
		/** Attachment types to include */
		Type?: Array<JobAdderCandidateAttachmentTypeInput>;
		/** Search by attachment label */
		Category?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'applications.attachments.update': {
		/** Job Application Id */
		applicationId: number;
		/** Attachment Id */
		attach: number;
		type?: JobAdderCandidateAttachmentTypeInput;
		/** Optional additional categorization for the attachment type */
		category?: string | null;
		/** Optional expiry date as listed on the document, e.g. a license expiry date */
		expiry?: string | null;
	};
	'applications.deleted.get': Record<string, never>;
	'applications.fields.getCustom': {
		fieldId: number;
	};
	'applications.fields.listCustom': Record<string, never>;
	'applications.fields.update': {
		fieldId: number;
		/** Available values for a list custom field */
		values?: Array<string> | null;
	};
	'applications.get': {
		/** Job Application Id */
		applicationId: number;
	};
	'applications.interviews.createExternal': {
		/** Application Id */
		applicationId: number;
		/** Interview start time. The allowed minutes for the time are 0, 15, 30 and 45. */
		startAt?: string;
		/** Interview end time. The allowed minutes for the time are 0, 15, 30 and 45. */
		endAt?: string;
		/** Interview location */
		location: string | null;
		/** Contact IDs of the interviewers */
		interviewersContactIds: Array<number> | null;
	};
	'applications.interviews.createInternal': {
		/** Application Id */
		applicationId: number;
		/** Interview start time. The allowed minutes for the time are 0, 15, 30 and 45. */
		startAt?: string;
		/** Interview end time. The allowed minutes for the time are 0, 15, 30 and 45. */
		endAt?: string;
		/** Interview location */
		location: string | null;
		/** User IDs of the interviewers */
		interviewersUserIds: Array<number> | null;
	};
	'applications.interviews.list': {
		/** Job Application Id */
		applicationId: number;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'applications.interviews.updateExternal': {
		/** Application Id */
		applicationId: number;
		/** Interview Id */
		interviewId: number;
		/** Interview start time. The allowed minutes for the time are 0, 15, 30 and 45. */
		startAt?: string;
		/** Interview end time. The allowed minutes for the time are 0, 15, 30 and 45. */
		endAt?: string;
	};
	'applications.interviews.updateInternal': {
		/** Application Id */
		applicationId: number;
		/** Interview Id */
		interviewId: number;
		/** Interview start time. The allowed minutes for the time are 0, 15, 30 and 45. */
		startAt?: string;
		/** Interview end time. The allowed minutes for the time are 0, 15, 30 and 45. */
		endAt?: string;
	};
	'applications.list': {
		/** Application Id */
		ApplicationId?: Array<number>;
		/** Candidate Id */
		CandidateId?: Array<number>;
		/** Job Id */
		JobId?: Array<number>;
		/** Job Ad Id */
		AdId?: Array<number>;
		/** Job application status */
		StatusId?: Array<number>;
		JobTitle?: string;
		/** Search for active job applications */
		Active?: boolean;
		/** Search for rejected job applications */
		Rejected?: boolean;
		/** Search for job applications at the specified review stage. */
		'Review.Stage'?: Array<JobAdderJobApplicationReviewStageInput>;
		/** Search for job applications submitted for review by the specified users. */
		'Review.UserId'?: Array<number>;
		/** Search for job applications submitted for review to the specified hiring manager contacts */
		'Review.ContactId'?: Array<number>;
		/** Search for job applications submitted for review at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to… */
		'Review.SubmittedAt'?: Array<string>;
		/** Search for job applications reviewed at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a… */
		'Review.ReviewedAt'?: Array<string>;
		/** Search for key words within the applicant's resume */
		Keywords?: string;
		/** Unique identifier for partner actions */
		'PartnerAction.ActionId'?: Array<string>;
		/** Partner supplied unique reference for the action */
		'PartnerAction.Reference'?: Array<string>;
		/** Include partner actions at a specific stage */
		'PartnerAction.Stage'?: Array<JobAdderPartnerActionStageInput>;
		/** Search for entities submitted to an action at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search… */
		'PartnerAction.SubmittedAt'?: Array<string>;
		/** Search in specific folders */
		FolderId?: Array<number>;
		/** Search for job applications created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a… */
		CreatedAt?: Array<string>;
		/** User Id - search for job applications last updated by the specified user(s) */
		UpdatedBy?: Array<number>;
		/** Search for job applications updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a… */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: createdAt, status.name, review.stage, review.submittedAt, review.reviewedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results. Fields available to include are: partnerActions */
		Fields?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'applications.notes.create': {
		applicationId: number;
		/** Note type */
		type?: string | null;
		/** Note content */
		text: string;
		/** Optional reference string used to identify a note or group of notes */
		reference?: string | null;
		createdBy?: JobAdderSubmitUserModelInput;
	};
	'applications.notes.list': {
		/** Job Application Id */
		applicationId: number;
		/** Note Id */
		NoteId?: Array<string>;
		/** Note type */
		Type?: Array<string>;
		/** Reference value used to identify a note or group of notes */
		Reference?: Array<string>;
		/** Search for notes created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for notes updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: type, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results.<br /> Fields available to include are: text */
		Fields?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'applications.review.create': {
		applicationId: number;
		/** Optionally specify the user submitting the job application for review (if not the authenticated user) */
		submittedByUserId?: number | null;
	};
	'applications.review.update': {
		applicationId: number;
		/** Hiring manager contact viewing the applicant */
		contactId: number;
	};
	'applications.review.updateAccept': {
		applicationId: number;
		/** Hiring manager contact accepting the applicant */
		contactId: number;
		/** Optional feedback */
		message?: string | null;
	};
	'applications.review.updateReject': {
		applicationId: number;
		/** Hiring manager contact rejecting the applicant */
		contactId: number;
		/** Optional feedback */
		reason?: string | null;
	};
	'applications.status.get': {
		statusId: number;
	};
	'applications.status.list': {
		Rejected?: boolean;
		StatusId?: Array<number>;
		Name?: string;
		Active?: boolean;
		Default?: boolean;
	};
	'applications.status.update': {
		applicationId: number;
		/** Status Id */
		statusId: number;
		note?: JobAdderSubmitStatusNoteModelInput;
	};
	'applications.update': {
		applicationId: number;
		/** Job application status */
		statusId?: number;
		/** Job application rating */
		rating?: number;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
	};
	'applications.userTasks.create': {
		/** Application Id */
		applicationId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'applications.userTasks.get': {
		/** Application Id */
		applicationId: number;
		/** Task Id */
		taskId: number;
	};
	'applications.userTasks.update': {
		/** Application Id */
		applicationId: number;
		/** Task Id */
		taskId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'applications.videos.create': {
		/** Job Application Id */
		applicationId: number;
		videoType: JobAdderCandidateVideoTypeInput;
		/** Video URL */
		url: string;
		/** Optional unique reference for this video type, if specified then an existing video with the same type and reference will be updated if found. */
		reference?: string | null;
	};
	'applications.videos.get': {
		applicationId: number;
		videoType: JobAdderCandidateVideoTypeInput;
	};
	'applications.videos.list': {
		applicationId: number;
	};
	'applications.workflow.list': {
		query?: JobAdderGetJobApplicationStatusByWorkflowListQueryInput;
	};
	'applications.workflows.get': {
		/** Enum: "All", "Permanent", "Contract" */
		PlacementType?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'candidates.activities.create': {
		/** Candidate Id */
		candidateId: number;
		activitySettingId?: number;
		statusId?: number | null;
		answers?: JobAdderActivityAnswerListModelInput;
	};
	'candidates.activities.get': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.activities.list': {
		/** Candidate Id */
		candidateId: number;
		/** Activity Id */
		activityId: number;
	};
	'candidates.activities.listCandidateActivities': {
		/** Search for activities performed at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for activities updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		IncludeDetails?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'candidates.activitysettings.get': {
		/** Activity Setting Id */
		settingId: number;
	};
	'candidates.activitysettings.list': {
		query?: JobAdderFindCandidateActivitySettingsQueryInput;
	};
	'candidates.applications.createMany': {
		candidateId: number;
		jobId: Array<number>;
		source?: string | null;
	};
	'candidates.applications.list': {
		/** Candidate Id */
		candidateId: number;
		/** The index of the first entry to return from the resource collection */
		offset?: number;
		/** The maximum number of entries to return.<br />Setting to 0 will return only the total count of matching resources. */
		limit?: number;
	};
	'candidates.applications.listActive': {
		/** Candidate Id */
		candidateId: number;
		/** The index of the first entry to return from the resource collection */
		offset?: number;
		/** The maximum number of entries to return.<br />Setting to 0 will return only the total count of matching resources. */
		limit?: number;
	};
	'candidates.attachmentcategory.list': {
		/** Optionally filter to specific attachment types */
		Type?: Array<JobAdderCandidateAttachmentTypeInput>;
	};
	'candidates.attachments.create': {
		/** Candidate Id */
		candidateId: number;
		/** Type of attachment being added */
		attach: JobAdderSubmitCandidateAttachmentTypeInput;
		fileData: FileInput;
	};
	'candidates.attachments.download': {
		/** Candidate Id */
		candidateId: number;
		/** Attachment Id */
		attach: number;
		/** MIME type to request for JobAdder file conversion. */
		accept?: string;
	};
	'candidates.attachments.list': {
		candidateId: number;
		/** Attachment types to include */
		Type?: Array<JobAdderCandidateAttachmentTypeInput>;
		/** Search by attachment category */
		Category?: Array<string>;
		/** Find the latest version of each attachment type */
		Latest?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'candidates.attachments.listAllCandidateAttachments': {
		CandidateId?: Array<number>;
		/** Attachment types to include */
		Type?: Array<JobAdderCandidateAttachmentTypeInput>;
		/** Search by attachment category */
		Category?: Array<string>;
		/** Search for candidate attachment created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search… */
		CreatedAt?: Array<string>;
		/** Search for candidate attachment created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search… */
		UpdatedAt?: Array<string>;
		/** Search for candidate attachment expiring in the specified date range ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date. Specify multiple parameters to search for a range. */
		ExpiryDate?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: candidate */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'candidates.attachments.update': {
		/** Candidate Id */
		candidateId: number;
		/** Attachment Id */
		attach: number;
		type?: JobAdderCandidateAttachmentTypeInput;
		/** Optional additional categorization for the attachment type */
		category?: string | null;
		/** Optional expiry date as listed on the document, e.g. a license expiry date */
		expiry?: string | null;
	};
	'candidates.availability.deleteWeekly': {
		/** Candidate Id */
		candidateId: number;
		/** Remove availability for the week (beginning Sunday) containing the specified date */
		WeekOf: string;
		/** Remove availability in following weeks. Previous/past recurring schedules will be terminated prior to this schedule, all existing future overlapping schedules will be cancelled. */
		Recurring?: boolean;
		/** Optional end date of repeating availability removal */
		Until?: string;
	};
	'candidates.availability.list': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.availability.updateWeekly': {
		/** Candidate Id */
		candidateId: number;
		/** Update availability for the week (beginning Sunday) containing the specified date */
		weekOf: string;
		/** Weekly availability, at most two shifts per day */
		availability: {
			/** Availability, specify at most two shifts */
			Sunday?: Array<JobAdderTimeRangeModelInput>;
			/** Availability, specify at most two shifts */
			Monday?: Array<JobAdderTimeRangeModelInput>;
			/** Availability, specify at most two shifts */
			Tuesday?: Array<JobAdderTimeRangeModelInput>;
			/** Availability, specify at most two shifts */
			Wednesday?: Array<JobAdderTimeRangeModelInput>;
			/** Availability, specify at most two shifts */
			Thursday?: Array<JobAdderTimeRangeModelInput>;
			/** Availability, specify at most two shifts */
			Friday?: Array<JobAdderTimeRangeModelInput>;
			/** Availability, specify at most two shifts */
			Saturday?: Array<JobAdderTimeRangeModelInput>;
		};
		/** Availability repeats in following weeks. Previous/past recurring schedules will be terminated prior to this schedule, existing future overlapping schedules will be cancelled. */
		recurring?: boolean;
		/** Optional end date of repeating availability */
		until?: string | null;
	};
	'candidates.create': {
		/** Duplicate override code from the header of an earlier 409 response */
		'X-Allow-Duplicates'?: string;
		firstName?: string | null;
		lastName?: string | null;
		email?: string | null;
		phone?: string | null;
		mobile?: string | null;
		/** Salutation/honorific/title */
		salutation?: string | null;
		/** Candidate status */
		statusId?: number | null;
		rating?: string | null;
		/** Candidate source */
		source?: string | null;
		seeking?: JobAdderCandidateSeekingStatusInput;
		unsubscribed?: boolean;
		summary?: string | null;
		dateOfBirth?: string | null;
		emergencyContact?: string | null;
		emergencyPhone?: string | null;
		social?: Record<string, string> | null;
		address?: JobAdderSubmitAddressModelInput;
		skillTags?: Array<string> | null;
		employment?: JobAdderSubmitEmploymentModelInput;
		availability?: JobAdderSubmitCandidateAvailabilityModelInput;
		education?: Array<JobAdderSubmitCandidateEducationModelInput> | null;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		recruiterUserId?: Array<number> | null;
		/** A maximum of 500 custom skills can be submitted per request */
		customSkills?: Array<string> | null;
	};
	'candidates.deleteForPrivacy': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.deleted.get': Record<string, never>;
	'candidates.events.list': {
		/** Candidate Id */
		candidateId: number;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'candidates.fields.getCustom': {
		fieldId: number;
	};
	'candidates.fields.listCustom': Record<string, never>;
	'candidates.fields.updateCustom': {
		fieldId: number;
		/** Available values for a list custom field */
		values?: Array<string> | null;
	};
	'candidates.floats.list': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.get': {
		/** Candidate Id */
		candidateId: number;
		/** Embed related resources.<br /> Resources available to embed are: skills, notes, applications, placements */
		Embed?: Array<string>;
	};
	'candidates.interviews.list': {
		/** Candidate Id */
		candidateId: number;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'candidates.list': {
		/** Candidate Id */
		CandidateId?: Array<number>;
		/** Candidate name */
		Name?: string;
		/** Candidate email */
		Email?: string;
		/** Candidate phone or mobile number */
		Phone?: string;
		/** Current Position */
		CurrentPosition?: string;
		/** City */
		City?: string;
		/** State */
		State?: string;
		/** Location (city and/or state) */
		Location?: string;
		/** Candidate date of birth available ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)) */
		DateOfBirth?: string;
		/** Search for key-words within the latest candidate resume */
		Keywords?: string;
		/** Unique identifier for partner actions */
		'PartnerAction.ActionId'?: Array<string>;
		/** Partner supplied unique reference for the action */
		'PartnerAction.Reference'?: Array<string>;
		/** Include partner actions at a specific stage */
		'PartnerAction.Stage'?: Array<JobAdderPartnerActionStageInput>;
		/** Search for entities submitted to an action at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search… */
		'PartnerAction.SubmittedAt'?: Array<string>;
		/** Candidate status */
		StatusId?: Array<number>;
		/** User Id - search candidates by associated recruiters */
		RecruiterUserId?: Array<number>;
		/** Search in specific folders */
		FolderId?: Array<number>;
		/** Search for candidates created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for candidates updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Default sort order is by candidateID in ascending order Fields available for sorting are: firstName, lastName, status.name, candidateId, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results. Fields available to include are: recruiters, statistics */
		Fields?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self, applications, placements, skills, notes */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'candidates.notes.create': {
		/** Candidate Id */
		candidateId: number;
		/** Note type */
		type?: string | null;
		/** Note content */
		text: string;
		/** Optional list of related job applications to link to the note */
		applicationId?: Array<number> | null;
		/** When set to true, it indicates that the note is created by integration as a part of some automation workflows, not by a specific user */
		createdByIntegration?: boolean;
		/** Optional reference string used to identify a note or group of notes */
		reference?: string | null;
		createdBy?: JobAdderSubmitUserModelInput;
	};
	'candidates.notes.list': {
		/** Candidate Id */
		candidateId: number;
		/** Note Id */
		NoteId?: Array<string>;
		/** Note type */
		Type?: Array<string>;
		/** Reference value used to identify a note or group of notes */
		Reference?: Array<string>;
		/** Search for notes created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for notes updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: type, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results.<br /> Fields available to include are: text */
		Fields?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'candidates.notetype.list': {
		Name?: string;
	};
	'candidates.payrollbilling.get': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.payrollbilling.list': {
		/** Candidate Ids */
		CandidateId?: Array<number>;
	};
	'candidates.photo.delete': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.photo.download': {
		/** Candidate Id */
		candidateId: number;
		/** Reduce the size of the photo to fit the width specified by w */
		w?: number;
		/** Reduce the size of the photo to fit the height specified by h */
		h?: number;
	};
	'candidates.photo.update': {
		/** Candidate Id */
		candidateId: number;
		fileData: FileInput;
	};
	'candidates.placements.list': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.placements.listApproved': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.rating.get': {
		Name?: string;
	};
	'candidates.salutation.get': {
		Name?: string;
	};
	'candidates.skills.delete': {
		candidateId: number;
		categoryId: number;
	};
	'candidates.skills.deleteMany': {
		candidateId: number;
		/** Skill categories to remove from this candidate. */
		categories?: Array<JobAdderRemoveCategoriesModelInput> | null;
	};
	'candidates.skills.list': {
		candidateId: number;
	};
	'candidates.skills.update': {
		candidateId: number;
		/** Skill categories to update for this candidate.<br /> Only skills and sub-categories for the submitted categories will be modified. */
		categories?: Array<JobAdderSubmitCategoriesModelInput> | null;
	};
	'candidates.source.get': {
		Name?: string;
	};
	'candidates.status.get': {
		statusId: number;
	};
	'candidates.status.list': {
		StatusId?: Array<number>;
		Name?: string;
		Active?: boolean;
		Default?: boolean;
	};
	'candidates.status.update': {
		candidateId: number;
		/** Status Id */
		statusId: number;
		note?: JobAdderSubmitStatusNoteModelInput;
	};
	'candidates.submissions.list': {
		/** Candidate Id */
		candidateId: number;
	};
	'candidates.update': {
		candidateId: number;
		/** Duplicate override code from the header of an earlier 409 response */
		'X-Allow-Duplicates'?: string;
		firstName?: string | null;
		lastName?: string | null;
		email?: string | null;
		phone?: string | null;
		mobile?: string | null;
		/** Salutation/honorific/title */
		salutation?: string | null;
		/** Candidate status */
		statusId?: number | null;
		rating?: string | null;
		seeking?: JobAdderCandidateSeekingStatusInput;
		unsubscribed?: boolean;
		summary?: string | null;
		dateOfBirth?: string | null;
		emergencyContact?: string | null;
		emergencyPhone?: string | null;
		social?: Record<string, string> | null;
		address?: JobAdderSubmitAddressModelInput;
		skillTags?: Array<string> | null;
		employment?: JobAdderSubmitEmploymentModelInput;
		availability?: JobAdderSubmitCandidateAvailabilityModelInput;
		education?: Array<JobAdderSubmitCandidateEducationModelInput> | null;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		recruiterUserId?: Array<number> | null;
		/** A maximum of 500 custom skills can be submitted per request */
		customSkills?: Array<string> | null;
	};
	'candidates.userTasks.create': {
		/** Candidate Id */
		candidateId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'candidates.userTasks.get': {
		/** Candidate Id */
		candidateId: number;
		/** Task Id */
		taskId: number;
	};
	'candidates.userTasks.update': {
		/** Candidate Id */
		candidateId: number;
		/** Task Id */
		taskId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'candidates.videos.create': {
		/** Candidate Id */
		candidateId: number;
		videoType: JobAdderCandidateVideoTypeInput;
		/** Video URL */
		url: string;
		/** Optional unique reference for this video type, if specified then an existing video with the same type and reference will be updated if found. */
		reference?: string | null;
	};
	'candidates.videos.get': {
		candidateId: number;
		videoType: JobAdderCandidateVideoTypeInput;
	};
	'candidates.videos.list': {
		candidateId: number;
	};
	'categories.list': {
		CategoryId?: Array<number>;
		Embed?: Array<JobAdderFindCategoriesEmbedInput>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'companies.activities.create': {
		/** Company Id */
		companyId: number;
		activitySettingId?: number;
		statusId?: number | null;
		answers?: JobAdderActivityAnswerListModelInput;
	};
	'companies.activities.get': {
		/** Company Id */
		companyId: number;
	};
	'companies.activities.list': {
		/** Company Id */
		companyId: number;
		/** Activity Id */
		activityId: number;
	};
	'companies.activities.listCompanyActivity': {
		/** Search for activities performed at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for activities updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		IncludeDetails?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'companies.activitysettings.get': {
		/** Activity Setting Id */
		settingId: number;
	};
	'companies.activitysettings.list': {
		query?: JobAdderFindCompanyActivitySettingsQueryInput;
	};
	'companies.addresses.create': {
		companyId: number;
		street?: Array<string> | null;
		city?: string | null;
		state?: string | null;
		postalCode?: string | null;
		countryCode?: string | null;
		phone?: string | null;
		fax?: string | null;
		url?: string | null;
		name: string;
		isPrimaryAddress?: boolean;
	};
	'companies.addresses.delete': {
		companyId: number;
		addressId: string;
	};
	'companies.addresses.get': {
		/** Company Id */
		companyId: number;
		/** Address Id */
		addressId: string;
	};
	'companies.addresses.list': {
		/** Company Id */
		companyId: number;
	};
	'companies.addresses.update': {
		companyId: number;
		addressId: string;
		name?: string | null;
		street?: Array<string> | null;
		city?: string | null;
		state?: string | null;
		postalCode?: string | null;
		countryCode?: string | null;
		phone?: string | null;
		fax?: string | null;
		url?: string | null;
		isPrimaryAddress?: boolean;
	};
	'companies.attachmentcategory.list': {
		/** Optionally filter to specific attachment types */
		Type?: Array<JobAdderCompanyAttachmentTypeInput>;
	};
	'companies.attachments.create': {
		/** Company Id */
		companyId: number;
		attach: JobAdderCompanyAttachmentTypeInput;
		fileData: FileInput;
	};
	'companies.attachments.download': {
		companyId: number;
		attach: number;
	};
	'companies.attachments.list': {
		companyId: number;
		/** Attachment types to include */
		Type?: Array<JobAdderCompanyAttachmentTypeInput>;
		/** Find the latest version of each attachment type */
		Latest?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'companies.attachments.update': {
		/** Company Id */
		companyId: number;
		/** Attachment Id */
		attach: number;
		type?: JobAdderCompanyAttachmentTypeInput;
		/** Optional additional categorization for the attachment type */
		category?: string | null;
		/** Optional expiry date as listed on the document, e.g. a license expiry date */
		expiry?: string | null;
	};
	'companies.contacts.list': {
		/** Company Id */
		companyId: number;
	};
	'companies.create': {
		/** Duplicate override code from the header of an earlier 409 response */
		'X-Allow-Duplicates'?: string;
		name: string;
		parentCompanyId?: number | null;
		summary?: string | null;
		/** Company LegalName */
		legalName?: string | null;
		social?: Record<string, string> | null;
		/** Company status */
		statusId?: number | null;
		/** Custom field values. Only the specified fields will be updated, each fieldId can specified once. */
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		ownerUserId?: number | null;
		recruiterUserId?: Array<number> | null;
	};
	'companies.deleted.get': Record<string, never>;
	'companies.fields.getCustom': {
		fieldId: number;
	};
	'companies.fields.listCustom': Record<string, never>;
	'companies.fields.updateCustom': {
		fieldId: number;
		/** Available values for a list custom field */
		values?: Array<string> | null;
	};
	'companies.floats.list': {
		/** Company Id */
		companyId: number;
	};
	'companies.get': {
		/** Company Id */
		companyId: number;
		/** Embed related resources.<br /> Resources available to embed are: addresses, contacts, subsidiaries, skills, notes, jobs, placements, workflows */
		Embed?: Array<string>;
	};
	'companies.jobs.list': {
		/** Company Id */
		companyId: number;
		/** The index of the first entry to return from the resource collection */
		offset?: number;
		/** The maximum number of entries to return.<br />Setting to 0 will return only the total count of matching resources. */
		limit?: number;
	};
	'companies.jobs.listActive': {
		/** Company Id */
		companyId: number;
		/** The index of the first entry to return from the resource collection */
		offset?: number;
		/** The maximum number of entries to return.<br />Setting to 0 will return only the total count of matching resources. */
		limit?: number;
	};
	'companies.list': {
		/** Company name */
		Name?: string;
		/** Companies by Id */
		CompanyId?: Array<number>;
		/** Find subsidiaries of specified parent companies */
		ParentId?: Array<number>;
		/** Find parents of specified subsidiaries */
		SubsidiaryId?: Array<number>;
		/** Company status */
		StatusId?: Array<number>;
		/** Unique identifier for partner actions */
		'PartnerAction.ActionId'?: Array<string>;
		/** Partner supplied unique reference for the action */
		'PartnerAction.Reference'?: Array<string>;
		/** Include partner actions at a specific stage */
		'PartnerAction.Stage'?: Array<JobAdderPartnerActionStageInput>;
		/** Search for entities submitted to an action at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search… */
		'PartnerAction.SubmittedAt'?: Array<string>;
		/** Search in specific folders */
		FolderId?: Array<number>;
		/** User Id - search for companies created by the specified user(s) */
		CreatedBy?: Array<number>;
		/** Search for companies created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** User Id - search for companies last updated by the specified user(s) */
		UpdatedBy?: Array<number>;
		/** Search for companies updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Additional fields to include with the results. Fields available to include are: partnerActions */
		Fields?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self, addresses, contacts, subsidiaries, skills, notes, jobs, placements, workflows */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'companies.logo.delete': {
		companyId: number;
	};
	'companies.logo.download': {
		/** Company Id */
		companyId: number;
		/** Reduce the size of the logo to fit the width specified by w */
		w?: number;
		/** Reduce the size of the logo to fit the height specified by h */
		h?: number;
	};
	'companies.logo.update': {
		companyId: number;
		fileData: FileInput;
	};
	'companies.notes.create': {
		companyId: number;
		/** Note type */
		type?: string | null;
		/** Note content */
		text: string;
		/** Optional list of related contacts to link to the note */
		contactId?: Array<number> | null;
		/** Optional reference string used to identify a note or group of notes */
		reference?: string | null;
		createdBy?: JobAdderSubmitUserModelInput;
	};
	'companies.notes.list': {
		/** Company Id */
		companyId: number;
		/** Note Id */
		NoteId?: Array<string>;
		/** Note type */
		Type?: Array<string>;
		/** Reference value used to identify a note or group of notes */
		Reference?: Array<string>;
		/** Search for notes created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for notes updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: type, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results.<br /> Fields available to include are: text */
		Fields?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'companies.notetype.list': {
		Name?: string;
	};
	'companies.placements.list': {
		/** Company Id */
		companyId: number;
	};
	'companies.placements.listApproved': {
		/** Company Id */
		companyId: number;
	};
	'companies.requisitions.list': {
		/** Company Id */
		companyId: number;
	};
	'companies.skills.list': {
		companyId: number;
	};
	'companies.status.get': {
		statusId: number;
	};
	'companies.status.list': {
		StatusId?: Array<number>;
		Name?: string;
		Active?: boolean;
		Default?: boolean;
	};
	'companies.status.update': {
		companyId: number;
		/** Status Id */
		statusId: number;
		note?: JobAdderSubmitStatusNoteModelInput;
	};
	'companies.submissions.list': {
		/** Company Id */
		companyId: number;
	};
	'companies.subsidiaries.list': {
		/** Company Id */
		companyId: number;
	};
	'companies.update': {
		companyId: number;
		/** Duplicate override code from the header of an earlier 409 response */
		'X-Allow-Duplicates'?: string;
		name: string | null;
		mainContactId?: number | null;
		primaryAddressId?: string | null;
		parentCompanyId?: number | null;
		summary?: string | null;
		/** Company LegalName */
		legalName?: string | null;
		social?: Record<string, string> | null;
		/** Company status */
		statusId?: number | null;
		/** Custom field values. Only the specified fields will be updated, each fieldId can specified once. */
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		ownerUserId?: number | null;
		recruiterUserId?: Array<number> | null;
	};
	'companies.userTasks.create': {
		/** Company Id */
		companyId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'companies.userTasks.get': {
		/** Company Id */
		companyId: number;
		/** Task Id */
		taskId: number;
	};
	'companies.userTasks.update': {
		/** Company Id */
		companyId: number;
		/** Task Id */
		taskId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'companies.workflows.create': {
		/** Company Id */
		companyId: number;
		/** Valid values: "Requisition" */
		workflowType: JobAdderCompanyWorkflowTypeInput;
		/** Approvers for this workflow. Only the specified workflow stages will be updated, each stageIndex can be specified once. */
		approvers?: Array<JobAdderSubmitCompanyWorkflowApproverModelInput> | null;
		name: string;
	};
	'companies.workflows.get': {
		/** Company Id */
		companyId: number;
		/** Valid values: "Requisition" */
		workflowType: JobAdderCompanyWorkflowTypeInput;
		/** Workflow Id */
		workflowId: number;
	};
	'companies.workflows.list': {
		/** Company Id */
		companyId: number;
		/** Valid values: "Requisition" */
		workflowType: JobAdderCompanyWorkflowTypeInput;
		WorkflowId?: Array<number>;
		Include?: Array<JobAdderFindCompanyWorkflowsIncludeInput>;
		/** Embed related resources within the results. */
		Embed?: Array<string>;
	};
	'companies.workflows.update': {
		/** Company Id */
		companyId: number;
		/** Valid values: "Requisition" */
		workflowType: JobAdderCompanyWorkflowTypeInput;
		/** Workflow Id */
		workflowId: number;
		name?: string | null;
		/** Approvers for this workflow. Only the specified workflow stages will be updated, each stageIndex can be specified once. */
		approvers?: Array<JobAdderSubmitCompanyWorkflowApproverModelInput> | null;
	};
	'contacts.activities.create': {
		/** Contact Id */
		contactId: number;
		activitySettingId?: number;
		statusId?: number | null;
		answers?: JobAdderActivityAnswerListModelInput;
	};
	'contacts.activities.get': {
		/** Contact Id */
		contactId: number;
	};
	'contacts.activities.list': {
		/** Contact Id */
		contactId: number;
		/** Activity Id */
		activityId: number;
	};
	'contacts.activities.listContactActivity': {
		/** Search for activities performed at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for activities updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		IncludeDetails?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'contacts.activitysettings.get': {
		/** Activity Setting Id */
		settingId: number;
	};
	'contacts.activitysettings.list': {
		query?: JobAdderFindContactActivitySettingsQueryInput;
	};
	'contacts.attachmentcategory.list': {
		/** Optionally filter to specific attachment types */
		Type?: Array<JobAdderContactAttachmentTypeInput>;
	};
	'contacts.attachments.create': {
		/** Contact Id */
		contactId: number;
		attach: JobAdderContactAttachmentTypeInput;
		fileData: FileInput;
	};
	'contacts.attachments.download': {
		contactId: number;
		attach: number;
	};
	'contacts.attachments.list': {
		contactId: number;
		/** Attachment types to include */
		Type?: Array<JobAdderContactAttachmentTypeInput>;
		/** Find the latest version of each attachment type */
		Latest?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'contacts.attachments.update': {
		/** Contact Id */
		contactId: number;
		/** Attachment Id */
		attach: number;
		type?: JobAdderContactAttachmentTypeInput;
		/** Optional additional categorization for the attachment type */
		category?: string | null;
		/** Optional expiry date as listed on the document, e.g. a license expiry date */
		expiry?: string | null;
	};
	'contacts.create': {
		/** Duplicate override code from the header of an earlier 409 response */
		'X-Allow-Duplicates'?: string;
		firstName?: string | null;
		lastName?: string | null;
		email?: string | null;
		phone?: string | null;
		mobile?: string | null;
		/** Salutation/honorific/title */
		salutation?: string | null;
		unsubscribed?: boolean;
		summary?: string | null;
		social?: Record<string, string> | null;
		position?: string | null;
		companyId?: number | null;
		reportsToContactId?: number | null;
		officeAddressId?: string | null;
		/** Contact status */
		statusId?: number | null;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		ownerUserId?: number | null;
		recruiterUserId?: Array<number> | null;
		otherEmail?: Array<string> | null;
	};
	'contacts.deleted.get': Record<string, never>;
	'contacts.events.list': {
		/** Contact Id */
		contactId: number;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'contacts.fields.getCustom': {
		fieldId: number;
	};
	'contacts.fields.listCustom': Record<string, never>;
	'contacts.fields.update': {
		fieldId: number;
		/** Available values for a list custom field */
		values?: Array<string> | null;
	};
	'contacts.get': {
		/** Contact Id */
		contactId: number;
		/** Embed related resources.<br /> Resources available to embed are: skills, notes, jobs */
		Embed?: Array<string>;
	};
	'contacts.interviews.list': {
		/** Contact Id */
		contactId: number;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'contacts.jobs.list': {
		/** Contact Id */
		contactId: number;
	};
	'contacts.jobs.listActive': {
		/** Contact Id */
		contactId: number;
	};
	'contacts.list': {
		/** Contact Id */
		ContactId?: Array<number>;
		/** Contact name */
		Name?: string;
		/** Contact email */
		Email?: string;
		/** Contact phone or mobile number */
		Phone?: string;
		/** Company Id */
		CompanyId?: Array<number>;
		HiringManager?: boolean;
		StatusId?: Array<number>;
		/** Unique identifier for partner actions */
		'PartnerAction.ActionId'?: Array<string>;
		/** Partner supplied unique reference for the action */
		'PartnerAction.Reference'?: Array<string>;
		/** Include partner actions at a specific stage */
		'PartnerAction.Stage'?: Array<JobAdderPartnerActionStageInput>;
		/** Search for entities submitted to an action at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search… */
		'PartnerAction.SubmittedAt'?: Array<string>;
		/** Search in specific folders */
		FolderId?: Array<number>;
		/** User Id - search for contacts created by the specified user(s) */
		CreatedBy?: Array<number>;
		/** Search for contacts created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** User Id - search for contacts last updated by the specified user(s) */
		UpdatedBy?: Array<number>;
		/** Search for contacts updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Additional fields to include with the results. Fields available to include are: partnerActions */
		Fields?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self, skills, notes, jobs */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'contacts.notes.create': {
		contactId: number;
		/** Note type */
		type?: string | null;
		/** Note content */
		text: string;
		/** When set to true, it indicates that the note is created by integration as a part of some automation workflows, not by a specific user */
		createdByIntegration?: boolean;
		/** Optional reference string used to identify a note or group of notes */
		reference?: string | null;
		createdBy?: JobAdderSubmitUserModelInput;
	};
	'contacts.notes.list': {
		/** Contact Id */
		contactId: number;
		/** Note Id */
		NoteId?: Array<string>;
		/** Note type */
		Type?: Array<string>;
		/** Reference value used to identify a note or group of notes */
		Reference?: Array<string>;
		/** Search for notes created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for notes updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: type, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results.<br /> Fields available to include are: text */
		Fields?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'contacts.notetype.list': {
		Name?: string;
	};
	'contacts.photo.delete': {
		contactId: number;
	};
	'contacts.photo.download': {
		/** Contact Id */
		contactId: number;
		/** Reduce the size of the photo to fit the width specified by w */
		w?: number;
		/** Reduce the size of the photo to fit the height specified by g */
		h?: number;
	};
	'contacts.photo.update': {
		contactId: number;
		fileData: FileInput;
	};
	'contacts.salutation.get': {
		Name?: string;
	};
	'contacts.skills.delete': {
		contactId: number;
		categoryId: number;
	};
	'contacts.skills.deleteMany': {
		contactId: number;
		/** Skill categories to remove from this contact. */
		categories?: Array<JobAdderRemoveCategoriesModelInput> | null;
	};
	'contacts.skills.list': {
		contactId: number;
	};
	'contacts.skills.update': {
		contactId: number;
		/** Skill categories to update for this contact.<br /> Only skills and sub-categories for the submitted categories will be modified. */
		categories?: Array<JobAdderSubmitCategoriesModelInput> | null;
	};
	'contacts.status.get': {
		statusId: number;
	};
	'contacts.status.list': {
		StatusId?: Array<number>;
		Name?: string;
		Active?: boolean;
		Default?: boolean;
	};
	'contacts.status.update': {
		contactId: number;
		/** Status Id */
		statusId: number;
		note?: JobAdderSubmitStatusNoteModelInput;
	};
	'contacts.update': {
		contactId: number;
		/** Duplicate override code from the header of an earlier 409 response */
		'X-Allow-Duplicates'?: string;
		firstName?: string | null;
		lastName?: string | null;
		email?: string | null;
		phone?: string | null;
		mobile?: string | null;
		/** Salutation/honorific/title */
		salutation?: string | null;
		unsubscribed?: boolean;
		summary?: string | null;
		social?: Record<string, string> | null;
		position?: string | null;
		companyId?: number | null;
		reportsToContactId?: number | null;
		officeAddressId?: string | null;
		/** Contact status */
		statusId?: number | null;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		ownerUserId?: number | null;
		recruiterUserId?: Array<number> | null;
		otherEmail?: Array<string> | null;
	};
	'contacts.userTasks.create': {
		/** Contact Id */
		contactId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'contacts.userTasks.get': {
		/** Contact Id */
		contactId: number;
		/** Task Id */
		taskId: number;
	};
	'contacts.userTasks.update': {
		/** Contact Id */
		contactId: number;
		/** Task Id */
		taskId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'countries.list': {
		Code?: Array<string>;
	};
	'events.create': {
		title: string;
		eventType: string;
		startTime: string;
		endTime: string;
		timeZone: string;
		eventSubTypeId?: number | null;
		description?: string | null;
		videoConferenceUrl?: string | null;
		candidateIds?: Array<number> | null;
		contactIds?: Array<number> | null;
		userIds?: Array<number> | null;
		addressId?: string | null;
		address?: JobAdderEventAddressModelInput;
		companyId?: number | null;
		jobId: number;
	};
	'events.delete': {
		/** Event Id */
		eventId: number;
	};
	'events.evaluations.getContact': {
		eventId: number;
		applicationId: number;
		contactId: number;
	};
	'events.evaluations.getUser': {
		eventId: number;
		applicationId: number;
		userId: number;
	};
	'events.evaluations.list': {
		eventId: number;
		applicationId: number;
	};
	'events.evaluations.updateContact': {
		eventId: number;
		applicationId: number;
		contactId: number;
		comments?: string | null;
		rating?: Array<JobAdderSubmitInterviewEvaluationRatingModelInput> | null;
	};
	'events.evaluations.updateUser': {
		eventId: number;
		applicationId: number;
		userId: number;
		comments?: string | null;
		rating?: Array<JobAdderSubmitInterviewEvaluationRatingModelInput> | null;
	};
	'events.get': {
		eventId: number;
		/** Embed related resources.<br /> Resources available to embed are: evaluations */
		Embed?: Array<string>;
	};
	'events.list': {
		Title?: string;
		/** Search for events starting at specific date and time (UTC assumed). When you pass the `StartDate` parameter, the result includes all events that have a start time greater than or equal to the provided start date. */
		StartDate?: string;
		/** Search for events ending at specific date and time (UTC assumed). When you pass the `EndDate` parameter, the result includes all events that have a end time lesser than or equal to the provided end date. */
		EndDate?: string;
		EventType?: string;
		EventSubTypeIds?: Array<number>;
		OrganizerId?: number;
		EventIds?: Array<number>;
		JobIds?: Array<number>;
		CandidateIds?: Array<number>;
		ContactIds?: Array<number>;
		UserIds?: Array<number>;
		CreatedBy?: number;
		/** Embed related resources.<br /> Resources available to embed are: self, evaluations */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'events.subtypes.get': Record<string, never>;
	'events.update': {
		/** Event Id */
		eventId: number;
		title: string;
		eventType: string;
		startTime: string;
		endTime: string;
		timeZone: string;
		eventSubTypeId?: number | null;
		description?: string | null;
		videoConferenceUrl?: string | null;
		candidateIds?: Array<number> | null;
		contactIds?: Array<number> | null;
		userIds?: Array<number> | null;
		addressId?: string | null;
		address?: JobAdderEventAddressModelInput;
		companyId?: number | null;
	};
	'floats.get': {
		floatId: number;
	};
	'floats.list': {
		/** Float Id */
		FloatId?: Array<number>;
		/** Candidate Id */
		CandidateId?: Array<number>;
		/** Company Id */
		CompanyId?: Array<number>;
		/** Search for floats created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for floats updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'folders.create': {
		folderName: string;
		ownerID: number;
	};
	'folders.get': {
		/** Folder Id */
		folderId: number;
		/** Determines what gets returned when embed option is one of self or canddiates/contacts/etc.<br /> Resources available to embedMode are: id */
		EmbedMode?: string;
	};
	'folders.list': {
		/** Folder Id */
		FolderId?: Array<number>;
		/** Job Id */
		JobId?: Array<number>;
		/** Candidate Id */
		CandidateId?: Array<number>;
		/** Job Application Id */
		ApplicationId?: Array<number>;
		/** Placement Id */
		PlacementId?: Array<number>;
		/** Company Id */
		CompanyId?: Array<number>;
		/** Contact Id */
		ContactId?: Array<number>;
		/** User Id - search for folders by owner or shared with the specified users */
		UserId?: Array<number>;
		/** User Id - search for folders by owner */
		OwnerUserId?: Array<number>;
		/** User Id - search folders shared with the specified users */
		SharedWithUserId?: Array<number>;
		/** Owner status */
		OwnerStatus?: JobAdderFolderOwnerStatusInput;
		/** Search for folders created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for folders updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Additional fields to include with the results. Fields available to include are: sharedWith */
		Fields?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self, jobs, candidates, applications, contacts, companies, placements */
		Embed?: Array<string>;
		/** Determines what gets returned when embed option is one of self or candidates/contacts/etc.<br /> Resources available to embedMode are: id */
		EmbedMode?: string;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'folders.updateMembers': {
		/** Folder Id */
		folderId: number;
		body: Array<JobAdderOperationInput>;
	};
	'interviews.delete': {
		/** Interview Id */
		interviewId: number;
	};
	'interviews.evaluations.getExternal': {
		interviewId: number;
		applicationId: number;
		contactId: number;
	};
	'interviews.evaluations.getInternal': {
		interviewId: number;
		applicationId: number;
		userId: number;
	};
	'interviews.evaluations.list': {
		interviewId: number;
		applicationId: number;
	};
	'interviews.evaluations.updateExternal': {
		interviewId: number;
		applicationId: number;
		contactId: number;
		comments?: string | null;
		rating?: Array<JobAdderSubmitInterviewEvaluationRatingModelInput> | null;
	};
	'interviews.evaluations.updateInternal': {
		interviewId: number;
		applicationId: number;
		userId: number;
		comments?: string | null;
		rating?: Array<JobAdderSubmitInterviewEvaluationRatingModelInput> | null;
	};
	'interviews.get': {
		/** Interview Id */
		interviewId: number;
		/** Job Application Id */
		applicationId: number;
		/** Embed related resources.<br /> Resources available to embed are: evaluations */
		Embed?: Array<string>;
	};
	'interviews.list': {
		InterviewId?: Array<number>;
		JobId?: Array<number>;
		/** User Id - search for internal/user interviewers */
		UserId?: Array<number>;
		/** Contact Id - search for external/contact interviewers */
		ContactId?: Array<number>;
		/** Candidate Id - search for interviewees by candidateId */
		CandidateId?: Array<number>;
		/** Application Id - search for interviewees by applicationId */
		ApplicationId?: Array<number>;
		Type?: Array<JobAdderInterviewTypeInput>;
		/** Search for interviews starting at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		StartAt?: Array<string>;
		/** Search for interviews ending at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		EndAt?: Array<string>;
		Location?: string;
		/** User Id - search for interviews created by the specified user(s) */
		CreatedBy?: Array<number>;
		/** Search for interviews created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for interviews updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self, evaluations */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'jobAds.applications.list': {
		/** Job Ad Id */
		adId: number;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'jobAds.applications.listActive': {
		/** Job Ad Id */
		adId: number;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'jobAds.create': {
		title: string;
		reference?: string | null;
		summary?: string | null;
		bulletPoints?: Array<string> | null;
		description?: string | null;
		/** Associated job */
		jobId?: number;
		ownerUserId: number;
	};
	'jobAds.get': {
		/** Job Ad Id */
		adId: number;
		/** Embed related resources.<br /> Resources available to embed are: applications */
		Embed?: Array<string>;
	};
	'jobAds.list': {
		/** Unique identifier for partner actions */
		'PartnerAction.ActionId'?: Array<string>;
		/** Partner supplied unique reference for the action */
		'PartnerAction.Reference'?: Array<string>;
		/** Include partner actions at a specific stage */
		'PartnerAction.Stage'?: Array<JobAdderPartnerActionStageInput>;
		/** Search for entities submitted to an action at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search… */
		'PartnerAction.SubmittedAt'?: Array<string>;
		/** Additional fields to include with the results. Fields available to include are: self,applications,partnerActions */
		Fields?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self, applications */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'jobAds.update': {
		adId: number;
		title?: string | null;
		reference?: string | null;
		summary?: string | null;
		bulletPoints?: Array<string> | null;
		description?: string | null;
		/** Associated job */
		jobId?: number;
		ownerUserId?: number | null;
	};
	'jobs.activities.create': {
		/** Job Id */
		jobId: number;
		activitySettingId?: number;
		statusId?: number | null;
		answers?: JobAdderActivityAnswerListModelInput;
	};
	'jobs.activities.get': {
		/** Job Id */
		jobId: number;
	};
	'jobs.activities.list': {
		/** Job Id */
		jobId: number;
		/** Activity Id */
		activityId: number;
	};
	'jobs.activities.listJobOrderActivity': {
		/** Search for activities performed at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for activities updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		IncludeDetails?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'jobs.activitysettings.get': {
		/** Activity Setting Id */
		settingId: number;
	};
	'jobs.activitysettings.list': {
		query?: JobAdderFindJobOrderActivitySettingsQueryInput;
	};
	'jobs.applications.createMany': {
		jobId: number;
		candidateId: Array<number>;
		source?: string | null;
	};
	'jobs.applications.createSubmit': {
		jobId: number;
		source?: string | null;
		firstName: string;
		lastName: string;
		salutation?: string | null;
		email: string;
		phone?: string | null;
		mobile?: string | null;
		address?: JobAdderSubmitAddressModelInput;
		social?: Record<string, string> | null;
		employment?: JobAdderSubmitEmploymentModelInput;
		availability?: JobAdderSubmitCandidateAvailabilityModelInput;
		education?: Array<JobAdderSubmitCandidateEducationModelInput> | null;
		skillTags?: Array<string> | null;
		screening?: JobAdderSubmitScreeningQuesionResultsModelInput;
		custom?: JobAdderSubmitJobApplicationCustomFieldsModelInput;
	};
	'jobs.applications.list': {
		/** Job Id */
		jobId: number;
		/** The index of the first entry to return from the resource collection */
		offset?: number;
		/** The maximum number of entries to return.<br />Setting to 0 will return only the total count of matching resources. */
		limit?: number;
	};
	'jobs.applications.listActive': {
		/** Job Id */
		jobId: number;
		/** The index of the first entry to return from the resource collection */
		offset?: number;
		/** The maximum number of entries to return.<br />Setting to 0 will return only the total count of matching resources. */
		limit?: number;
	};
	'jobs.attachmentcategory.list': {
		/** Optionally filter to specific attachment types */
		Type?: Array<JobAdderJobOrderAttachmentTypeInput>;
	};
	'jobs.attachments.create': {
		/** Job Id */
		jobId: number;
		attach: JobAdderJobOrderAttachmentTypeInput;
		fileData: FileInput;
	};
	'jobs.attachments.download': {
		/** Job Id */
		jobId: number;
		/** Attachment Id */
		attach: number;
		/** MIME type to request for JobAdder file conversion. */
		accept?: string;
	};
	'jobs.attachments.list': {
		jobId: number;
		/** Attachment types to include */
		Type?: Array<JobAdderJobOrderAttachmentTypeInput>;
		/** Find the latest version of each attachment type */
		Latest?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'jobs.attachments.update': {
		/** Job Id */
		jobId: number;
		/** Attachment Id */
		attach: number;
		type?: JobAdderJobOrderAttachmentTypeInput;
		/** Optional additional categorization for the attachment type */
		category?: string | null;
		/** Optional expiry date as listed on the document, e.g. a license expiry date */
		expiry?: string | null;
	};
	'jobs.create': {
		jobTitle: string | null;
		companyId?: number | null;
		contactId?: number | null;
		jobDescription?: string | null;
		/** Job status */
		statusId?: number | null;
		/** Job is a favourite for the current user */
		userFavourite?: boolean | null;
		category?: JobAdderSubmitCategoryModelInput;
		location?: JobAdderSubmitLocationModelInput;
		/** Workplace Address Id */
		workplaceAddressId?: string | null;
		start?: JobAdderSubmitJobOrderStartModelInput;
		duration?: JobAdderSubmitDurationModelInput;
		workTypeId?: number | null;
		salary?: JobAdderSubmitJobOrderSalaryRangeModelInput;
		fee?: JobAdderSubmitJobOrderFeeModelInput;
		numberOfJobs?: number;
		source?: string | null;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		skillTags?: JobAdderSubmitJobOrderSkillTagsModelInput;
		/** User Id - Owner of this job */
		ownerUserId?: number;
		/** User Id - Optional list of recruiters assigned to the job */
		recruiterUserId?: Array<number> | null;
		workflowId?: number | null;
		workShift?: JobAdderSubmitJobOrderWorkShiftModelInput;
		/** The specific date that the job end */
		endDate?: string | null;
	};
	'jobs.deleted.get': Record<string, never>;
	'jobs.fields.getCustom': {
		fieldId: number;
	};
	'jobs.fields.listCustom': Record<string, never>;
	'jobs.fields.update': {
		fieldId: number;
		/** Available values for a list custom field */
		values?: Array<string> | null;
	};
	'jobs.get': {
		/** Job Id */
		jobId: number;
		/** Embed related resources.<br /> Resources available to embed are: applications, notes */
		Embed?: Array<string>;
	};
	'jobs.invoices.get': {
		/** Job Id */
		jobId: number;
	};
	'jobs.invoices.list': {
		/** Job Id */
		jobId: number;
		/** Invoice Id */
		invoiceId: number;
	};
	'jobs.list': {
		/** Job Id */
		JobId?: Array<number>;
		/** Job title */
		JobTitle?: string;
		/** Companies by Id */
		'Company.CompanyId'?: Array<number>;
		/** Company name */
		'Company.Name'?: string;
		/** Alias for company.companyId */
		CompanyId?: Array<number>;
		/** Contact Id */
		ContactId?: Array<number>;
		/** Unique identifier for partner actions */
		'PartnerAction.ActionId'?: Array<string>;
		/** Partner supplied unique reference for the action */
		'PartnerAction.Reference'?: Array<string>;
		/** Include partner actions at a specific stage */
		'PartnerAction.Stage'?: Array<JobAdderPartnerActionStageInput>;
		/** Search for entities submitted to an action at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search… */
		'PartnerAction.SubmittedAt'?: Array<string>;
		/** Job status */
		StatusId?: Array<number>;
		/** Search for active/open jobs */
		Active?: boolean;
		/** Search for the user's favourite jobs */
		UserFavourite?: boolean;
		/** Search in specific folders */
		FolderId?: Array<number>;
		/** User Id - search for jobs by owner or associated recruiter */
		UserId?: Array<number>;
		/** User Id - search for jobs by owner */
		OwnerUserId?: Array<number>;
		/** User Id - search jobs by associated recruiters */
		RecruiterUserId?: Array<number>;
		/** User Id - search for jobs created by the specified user(s) */
		CreatedBy?: Array<number>;
		/** Search for jobs created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** User Id - search for jobs last updated by the specified user(s) */
		UpdatedBy?: Array<number>;
		/** Search for jobs updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** User Id - search for jobs last closed by the specified user(s) */
		ClosedBy?: Array<number>;
		/** Search for jobs closed at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		ClosedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: jobTitle, status.name, createdAt, updatedAt, closedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results. Fields available to include are: recruiters, statistics, partnerActions */
		Fields?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self, notes, applications */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'jobs.notes.create': {
		jobId: number;
		/** Note type */
		type?: string | null;
		/** Note content */
		text: string;
		applicationId?: Array<number> | null;
		/** Optional reference string used to identify a note or group of notes */
		reference?: string | null;
		createdBy?: JobAdderSubmitUserModelInput;
	};
	'jobs.notes.list': {
		/** Job Id */
		jobId: number;
		/** Note Id */
		NoteId?: Array<string>;
		/** Note type */
		Type?: Array<string>;
		/** Reference value used to identify a note or group of notes */
		Reference?: Array<string>;
		/** Search for notes created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for notes updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: type, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results.<br /> Fields available to include are: text */
		Fields?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'jobs.notetype.list': {
		Name?: string;
	};
	'jobs.placements.list': {
		/** Job Id */
		jobId: number;
	};
	'jobs.placements.listApproved': {
		/** Job Id */
		jobId: number;
	};
	'jobs.rateCard.create': {
		/** Job Order Id */
		jobOrderId: number;
		/** Rate Card ID generated by RateCalc */
		rateCardId: number;
	};
	'jobs.rateCard.delete': {
		/** Job Order Id */
		jobOrderId: number;
	};
	'jobs.rateCard.get': {
		/** Job Order Id */
		jobOrderId: number;
	};
	'jobs.rateCard.update': {
		/** Job Order Id */
		jobOrderId: number;
		/** Rate Card ID generated by RateCalc */
		rateCardId: number;
	};
	'jobs.source.get': {
		Name?: string;
	};
	'jobs.status.get': {
		statusId: number;
	};
	'jobs.status.list': {
		StatusId?: Array<number>;
		Name?: string;
		Active?: boolean;
		Default?: boolean;
	};
	'jobs.status.update': {
		jobId: number;
		/** Status Id */
		statusId: number;
		note?: JobAdderSubmitStatusNoteModelInput;
	};
	'jobs.submissions.list': {
		/** Job Id */
		jobId: number;
	};
	'jobs.update': {
		jobId: number;
		jobTitle: string | null;
		companyId?: number | null;
		contactId?: number | null;
		jobDescription?: string | null;
		/** Job status */
		statusId?: number | null;
		/** Job is a favourite for the current user */
		userFavourite?: boolean | null;
		category?: JobAdderSubmitCategoryModelInput;
		location?: JobAdderSubmitLocationModelInput;
		/** Workplace Address Id */
		workplaceAddressId?: string | null;
		start?: JobAdderSubmitJobOrderStartModelInput;
		duration?: JobAdderSubmitDurationModelInput;
		workTypeId?: number | null;
		salary?: JobAdderSubmitJobOrderSalaryRangeModelInput;
		fee?: JobAdderSubmitJobOrderFeeModelInput;
		numberOfJobs?: number;
		source?: string | null;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		skillTags?: JobAdderSubmitJobOrderSkillTagsModelInput;
		/** User Id - Owner of this job */
		ownerUserId?: number;
		/** User Id - Optional list of recruiters assigned to the job */
		recruiterUserId?: Array<number> | null;
		workflowId?: number | null;
		workShift?: JobAdderSubmitJobOrderWorkShiftModelInput;
		/** The specific date that the job end */
		endDate?: string | null;
	};
	'jobs.userTasks.create': {
		/** Job Id */
		jobId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'jobs.userTasks.get': {
		/** Job Id */
		jobId: number;
		/** Task Id */
		taskId: number;
	};
	'jobs.userTasks.update': {
		/** Job Id */
		jobId: number;
		/** Task Id */
		taskId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'locations.list': {
		LocationId?: Array<number>;
		Embed?: Array<JobAdderFindLocationsEmbedInput>;
	};
	'notes.attachments.create': {
		noteId: string;
		fileData: FileInput;
	};
	'notes.attachments.download': {
		/** Note Id */
		noteId: string;
		/** Attachment Id */
		attachmentId: string;
	};
	'notes.create': {
		type: string;
		/** Note content */
		text: string;
		jobId?: Array<number> | null;
		requisitionId?: Array<number> | null;
		candidateId?: Array<number> | null;
		applicationId?: Array<number> | null;
		placementId?: Array<number> | null;
		companyId?: Array<number> | null;
		contactId?: Array<number> | null;
		createdByIntegration?: boolean;
		/** Optional reference string used to identify a note or group of notes */
		reference?: string | null;
		createdBy?: JobAdderSubmitUserModelInput;
	};
	'notes.get': {
		/** Note Id */
		noteId: string;
	};
	'notes.list': {
		/** Candidate Id */
		CandidateId?: Array<number>;
		/** Company Id */
		CompanyId?: Array<number>;
		/** Contact Id */
		ContactId?: Array<number>;
		/** Job Id */
		JobId?: Array<number>;
		/** Requisition Id */
		RequisitionId?: Array<number>;
		/** Job Application Id */
		ApplicationId?: Array<number>;
		/** Placement Id */
		PlacementId?: Array<number>;
		/** Filter notes by Entity Type.<br /> Entity Type must be any of: candidate, contact, company, job, placement, requisition */
		EntityType?: string;
		/** Embed related resources.<br /> Resources available to embed are: self, candidates, contacts, placements, jobs, jobapplications, companies, requisitions Note: embed=self everything is embeded by default */
		Embed?: Array<string>;
		/** Note Id */
		NoteId?: Array<string>;
		/** Note type */
		Type?: Array<string>;
		/** Reference value used to identify a note or group of notes */
		Reference?: Array<string>;
		/** Search for notes created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for notes updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: type, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results.<br /> Fields available to include are: text */
		Fields?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'notes.update': {
		noteId: string;
		/** Note type */
		type?: string | null;
		/** Note content */
		text?: string | null;
	};
	'opportunities.create': {
		contactId?: number | null;
		workTypeId?: number | null;
		value?: number | null;
		estimatedClose?: string | null;
		additionalInformation?: string | null;
		opportunityTitle: string;
		companyId: number;
		stageId: string;
		ownerUserIds: Array<number>;
	};
	'opportunities.get': {
		/** Opportunity Id */
		opportunityId: string;
	};
	'opportunities.list': {
		/** Filter on opportunity stage. */
		Active?: boolean;
		/** Search for opportunities by owner */
		OwnerId?: Array<number>;
		/** Search for opportunities by company */
		CompanyId?: Array<number>;
		/** Search for opportunities by worktype */
		WorkTypeId?: Array<number>;
		/** Search for opportunities by user group */
		UserGroupId?: Array<number>;
		/** Search for opportunities with a specific estimated close date (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		EstimatedClose?: Array<string>;
		/** Search for opportunities created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for opportunities updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'opportunities.notes.create': {
		/** Opportunity Id */
		opportunityId: string;
		text: string;
		createdBy?: JobAdderSubmitUserModelInput;
	};
	'opportunities.notes.list': {
		/** Opportunity Id */
		opportunityId: string;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'opportunities.stages.get': Record<string, never>;
	'opportunities.update': {
		/** Opportunity Id */
		opportunityId: string;
		opportunityTitle?: string | null;
		companyId?: number;
		contactId?: number | null;
		workTypeId?: number | null;
		stageId?: string | null;
		value?: number | null;
		estimatedClose?: string | null;
		ownerUserIds?: Array<number> | null;
		additionalInformation?: string | null;
	};
	'placements.activities.create': {
		/** Placement Id */
		placementId: number;
		activitySettingId?: number;
		statusId?: number | null;
		answers?: JobAdderActivityAnswerListModelInput;
	};
	'placements.activities.get': {
		/** Placement Id */
		placementId: number;
	};
	'placements.activities.list': {
		/** Placement Id */
		placementId: number;
		/** Activity Id */
		activityId: number;
	};
	'placements.activities.listPlacementActivity': {
		/** Search for activities performed at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for activities updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		IncludeDetails?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'placements.activitysettings.get': {
		/** Activity Setting Id */
		settingId: number;
	};
	'placements.activitysettings.list': {
		query?: JobAdderFindPlacementActivitySettingsQueryInput;
	};
	'placements.attachmentcategory.list': {
		/** Optionally filter to specific attachment types */
		Type?: Array<JobAdderPlacementAttachmentTypeInput>;
	};
	'placements.attachments.create': {
		/** Placement Id */
		placementId: number;
		attach: JobAdderPlacementAttachmentTypeInput;
		fileData: FileInput;
	};
	'placements.attachments.download': {
		/** Placement Id */
		placementId: number;
		/** Attachment Id */
		attach: number;
		/** MIME type to request for JobAdder file conversion. */
		accept?: string;
	};
	'placements.attachments.list': {
		placementId: number;
		/** Attachment types to include */
		Type?: Array<JobAdderPlacementAttachmentTypeInput>;
		/** Find the latest version of each attachment type */
		Latest?: boolean;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'placements.attachments.update': {
		/** Placement Id */
		placementId: number;
		/** Attachment Id */
		attach: number;
		type?: JobAdderPlacementAttachmentTypeInput;
		/** Optional additional categorization for the attachment type */
		category?: string | null;
		/** Optional expiry date as listed on the document, e.g. a license expiry date */
		expiry?: string | null;
	};
	'placements.awards.get': {
		Name?: string;
	};
	'placements.billingterms.get': {
		Name?: string;
	};
	'placements.deleted.get': Record<string, never>;
	'placements.fields.getCustom': {
		fieldId: number;
	};
	'placements.fields.listCustom': Record<string, never>;
	'placements.fields.update': {
		fieldId: number;
		/** Available values for a list custom field */
		values?: Array<string> | null;
	};
	'placements.get': {
		/** Placement Id */
		placementId: number;
		/** Embed related resources.<br /> Resources available to embed are: notes */
		Embed?: Array<string>;
	};
	'placements.industrycodes.get': {
		Name?: string;
	};
	'placements.list': {
		/** Placement Id */
		PlacementId?: Array<number>;
		/** Placement Type */
		Type?: Array<JobAdderPlacementTypeInput>;
		/** Unique identifier for partner actions */
		'PartnerAction.ActionId'?: Array<string>;
		/** Partner supplied unique reference for the action */
		'PartnerAction.Reference'?: Array<string>;
		/** Include partner actions at a specific stage */
		'PartnerAction.Stage'?: Array<JobAdderPartnerActionStageInput>;
		/** Search for entities submitted to an action at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search… */
		'PartnerAction.SubmittedAt'?: Array<string>;
		/** Placement status */
		StatusId?: Array<number>;
		/** Candidate Id */
		'Candidate.CandidateId'?: Array<number>;
		/** Candidate name */
		'Candidate.Name'?: string;
		/** Alias for candidate.candidateId */
		CandidateId?: Array<number>;
		/** Companies by Id */
		'Company.CompanyId'?: Array<number>;
		/** Company name */
		'Company.Name'?: string;
		/** Alias for company.companyId */
		CompanyId?: Array<number>;
		/** Job Id */
		JobId?: Array<number>;
		/** Job Application Id */
		ApplicationId?: Array<number>;
		/** Search for placements starting in the specified date range ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date. Specify multiple parameters to search for a range. */
		StartDate?: Array<string>;
		/** Search for placements ending in the specified date range ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date. Specify multiple parameters to search for a range. */
		EndDate?: Array<string>;
		/** Search in specific folders */
		FolderId?: Array<number>;
		/** User Id - search for placements by owner or associated recruiter */
		UserId?: Array<number>;
		/** User Id - search for placements by owner */
		OwnerUserId?: Array<number>;
		/** User Id - search placements by associated recruiters */
		RecruiterUserId?: Array<number>;
		/** User Id - search for placements created by the specified user(s) */
		CreatedBy?: Array<number>;
		/** Search for placements created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** User Id - search for placements last updated by the specified user(s) */
		UpdatedBy?: Array<number>;
		/** Search for placements updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Search for approved placements */
		Approved?: boolean;
		/** User Id - search for placements approved by the specified user(s) */
		ApprovedBy?: Array<number>;
		/** Search for placements approved at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		ApprovedAt?: Array<string>;
		/** Search for placements that have been flagged by the user for export to integration partners. */
		Export?: Array<JobAdderFindPlacementByExportInput>;
		/** Find placements with timesheets in the specified date range ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date. Specify multiple parameters to search for a range. */
		'Timesheet.Period'?: Array<string>;
		/** Additional fields to include with the results. Fields available to include are: partnerActions */
		Fields?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self, notes */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'placements.notes.create': {
		placementId: number;
		/** Note type */
		type?: string | null;
		/** Note content */
		text: string;
		/** Optional reference string used to identify a note or group of notes */
		reference?: string | null;
		createdBy?: JobAdderSubmitUserModelInput;
	};
	'placements.notes.list': {
		/** Placement Id */
		placementId: number;
		/** Note Id */
		NoteId?: Array<string>;
		/** Note type */
		Type?: Array<string>;
		/** Reference value used to identify a note or group of notes */
		Reference?: Array<string>;
		/** Search for notes created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for notes updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: type, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results.<br /> Fields available to include are: text */
		Fields?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'placements.notetype.list': {
		Name?: string;
	};
	'placements.paymenttypes.get': {
		Name?: string;
	};
	'placements.status.get': {
		statusId: number;
	};
	'placements.status.list': {
		StatusId?: Array<number>;
		Name?: string;
		Active?: boolean;
		Default?: boolean;
	};
	'placements.status.update': {
		placementId: number;
		/** Status Id */
		statusId: number;
		note?: JobAdderSubmitStatusNoteModelInput;
	};
	'placements.timesheets.list': {
		/** Placement Id */
		placementId: number;
		/** Get timesheets for a specific date range ([ISO full-date](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with < or > to search dates before or after (inclusive) the specified date. Specify multiple parameters to search for a range. */
		period?: Array<string>;
	};
	'placements.update': {
		placementId: number;
		jobTitle: string | null;
		contactId?: number | null;
		summary?: string | null;
		/** Placement status */
		statusId?: number | null;
		paymentType?: string | null;
		/** Date employment begins */
		startDate?: string;
		/** Date a contract or temporary employment ends */
		endDate?: string | null;
		salary?: JobAdderSubmitPlacementSalaryModelInput;
		contractRate?: JobAdderSubmitPlacementContractRateModelInput;
		award?: string | null;
		industryCode?: string | null;
		billing?: JobAdderSubmitPlacementBillingModelInput;
		feeSplit?: JobAdderRatePortionInput;
		recruiters?: Array<JobAdderSubmitPlacementRecruiterModelInput> | null;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
	};
	'placements.userTasks.create': {
		/** Placement Id */
		placementId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'placements.userTasks.get': {
		/** Placement Id */
		placementId: number;
		/** Task Id */
		taskId: number;
	};
	'placements.userTasks.update': {
		/** Placement Id */
		placementId: number;
		/** Task Id */
		taskId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
		candidates?: Array<number> | null;
		jobs?: Array<number> | null;
		placements?: Array<number> | null;
		companies?: Array<number> | null;
		contacts?: Array<number> | null;
		applications?: Array<number> | null;
	};
	'requisitions.approve.update': {
		requisitionId: number;
		approverId: number;
		message?: string | null;
	};
	'requisitions.attachments.create': {
		/** Requisition Id */
		requisitionId: number;
		attachmentType: JobAdderRequisitionAttachmentTypeInput;
		fileData: FileInput;
	};
	'requisitions.attachments.delete': {
		/** Requisition Id */
		requisitionId: number;
		attachmentId: string;
	};
	'requisitions.attachments.download': {
		/** Requisition Id */
		requisitionId: number;
		/** Attachment Id */
		attachmentId: string;
	};
	'requisitions.attachments.list': {
		requisitionId: number;
	};
	'requisitions.create': {
		/** Hiring manager (contact) submitting the requisition. */
		contactId: number;
		jobTitle: string | null;
		jobDescription?: string | null;
		category?: JobAdderSubmitCategoryModelInput;
		location?: JobAdderSubmitLocationModelInput;
		/** Workplace address Id */
		workplaceAddressId?: string | null;
		start?: JobAdderSubmitJobOrderStartModelInput;
		duration?: JobAdderSubmitDurationModelInput;
		workTypeId?: number | null;
		salary?: JobAdderSubmitJobOrderSalaryRangeModelInput;
		numberOfJobs?: number;
		source?: string | null;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		workflowId?: number | null;
		/** User Id - Optional list of recruiters assigned to the requisition. */
		recruiterUserId?: Array<number> | null;
		formID?: number | null;
	};
	'requisitions.delete': {
		requisitionId: number;
	};
	'requisitions.fields.getCustom': {
		fieldId: number;
	};
	'requisitions.fields.listCustom': Record<string, never>;
	'requisitions.forms.list': Record<string, never>;
	'requisitions.get': {
		/** Requisition Id */
		requisitionId: number;
		/** Embed related resources.<br /> Resources available to embed are: notes */
		Embed?: Array<string>;
	};
	'requisitions.history.get': {
		/** Requisition Id */
		requisitionId: number;
		offset?: number;
		limit?: number;
	};
	'requisitions.list': {
		/** Requisition Id */
		RequisitionId?: Array<number>;
		/** Company Id */
		CompanyId?: Array<number>;
		Status?: Array<JobAdderRequisitionStatusInput>;
		'HiringManager.ContactId'?: Array<number>;
		'HiringManager.Name'?: string;
		/** Find requisitions by approver contact id */
		'Approver.ContactId'?: Array<number>;
		'Approver.Name'?: string;
		/** Find requisitions pending approval by contacts specified in approver.contactId */
		'Approver.Pending'?: boolean;
		/** User Id - search for requisitions by owner or associated recruiter */
		UserId?: Array<number>;
		/** User Id - search for requisitions by owner */
		OwnerUserId?: Array<number>;
		/** User Id - search for requisitions by associated recruiters */
		RecruiterUserId?: Array<number>;
		/** Search for jobs created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for jobs updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: jobTitle, status, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results.<br /> Fields available to include are: workflow */
		Fields?: Array<string>;
		/** Linked resources to embed in the results<br /> Resources available are: self, notes */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'requisitions.notes.create': {
		requisitionId: number;
		/** Note type */
		type?: string | null;
		/** Note content */
		text: string;
		/** Optional reference string used to identify a note or group of notes */
		reference?: string | null;
		createdBy?: JobAdderSubmitUserModelInput;
	};
	'requisitions.notes.list': {
		/** Requisition Id */
		requisitionId: number;
		/** Note Id */
		NoteId?: Array<string>;
		/** Note type */
		Type?: Array<string>;
		/** Reference value used to identify a note or group of notes */
		Reference?: Array<string>;
		/** Search for notes created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for notes updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Sort the results by one or multiple fields, prefix with "-" to sort descending.<br /> Fields available for sorting are: type, createdAt, updatedAt */
		Sort?: Array<string>;
		/** Additional fields to include with the results.<br /> Fields available to include are: text */
		Fields?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'requisitions.reject.update': {
		requisitionId: number;
		approverId: number;
		reason?: string | null;
	};
	'requisitions.submit.update': {
		requisitionId: number;
	};
	'requisitions.update': {
		/** Requisition Id */
		requisitionId: number;
		/** Optional contact associated with the change, must be associated with the same company as the requisition. */
		contactId?: number | null;
		jobTitle: string | null;
		jobDescription?: string | null;
		category?: JobAdderSubmitCategoryModelInput;
		location?: JobAdderSubmitLocationModelInput;
		/** Workplace address Id */
		workplaceAddressId?: string | null;
		start?: JobAdderSubmitJobOrderStartModelInput;
		duration?: JobAdderSubmitDurationModelInput;
		workTypeId?: number | null;
		salary?: JobAdderSubmitJobOrderSalaryRangeModelInput;
		numberOfJobs?: number;
		source?: string | null;
		custom?: Array<JobAdderSubmitCustomFieldValueModelInput> | null;
		workflowId?: number | null;
		/** User Id - Optional list of recruiters assigned to the requisition. */
		recruiterUserId?: Array<number> | null;
		formID?: number | null;
	};
	'search.emailaddress.list': {
		/** Email address to search for. */
		Email?: string;
	};
	'search.phonenumber.list': {
		/** [E.164 format phone number](https://en.wikipedia.org/wiki/E.164) to search for. */
		E164?: string;
		/** When true, only exact E.164 matching is performed. */
		Exact?: boolean;
	};
	'submissions.get': {
		/** Submission Id */
		submissionId: number;
	};
	'submissions.list': {
		SubmissionId?: Array<number>;
		CandidateId?: Array<number>;
		CompanyId?: Array<number>;
		JobId?: Array<number>;
		/** Search for submissions created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** Search for submissions updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		/** Embed related resources.<br /> Resources available to embed are: self */
		Embed?: Array<string>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'userGroups.get': {
		/** Group Id */
		groupId: number;
	};
	'userGroups.list': {
		GroupId?: Array<number>;
		UserId?: Array<number>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'userGroups.users.list': {
		/** Group Id */
		groupId: number;
	};
	'userOffices.get': {
		/** Office Id */
		officeId: number;
	};
	'userOffices.list': {
		OfficeId?: Array<number>;
		UserId?: Array<number>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'userOffices.users.list': {
		/** Office Id */
		officeId: number;
	};
	'userTasks.complete.update': {
		/** Task Id */
		taskId: number;
	};
	'userTasks.create': {
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
	};
	'userTasks.delete': {
		/** Task Id */
		taskId: number;
	};
	'userTasks.get': {
		taskId: number;
	};
	'userTasks.incomplete.update': {
		/** Task Id */
		taskId: number;
	};
	'userTasks.list': {
		/** Search for tasks assigned to or owned by the specified users */
		UserId?: Array<number>;
		/** Search for tasks starting at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		StartAt?: Array<string>;
		/** User Id - search for companies created by the specified user(s) */
		CreatedBy?: Array<number>;
		/** Search for tasks created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** User Id - search for companies last updated by the specified user(s) */
		UpdatedBy?: Array<number>;
		/** Search for tasks updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		Include?: Array<JobAdderFindUserTasksIncludeInput>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'userTasks.update': {
		/** Task Id */
		taskId: number;
		title: string | null;
		startAt?: string | null;
		endAt?: string | null;
		allDay?: boolean;
		assignees: Array<number> | null;
		priority?: number;
	};
	'users.current.get': Record<string, never>;
	'users.events.list': {
		/** User Id */
		userId: number;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'users.get': {
		userId: number;
	};
	'users.interviews.list': {
		/** User Id */
		userId: number;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'users.list': {
		UserId?: Array<number>;
		OfficeId?: Array<number>;
		GroupId?: Array<number>;
		/** Search for users created at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		CreatedAt?: Array<string>;
		/** User Id - search for jobs last updated by the specified user(s) */
		UpdatedBy?: Array<number>;
		/** Search for users updated at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		UpdatedAt?: Array<string>;
		Include?: Array<JobAdderFindUsersIncludeInput>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'users.photo.download': {
		/** User Id */
		userId: number;
	};
	'users.userGroups.list': {
		/** User Id */
		userId: number;
	};
	'users.userTasks.list': {
		userId: number;
		/** Search for tasks starting at a specific date and time (UTC assumed, [ISO date-time](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)). Prefix with ```<``` or ```>``` to search dates before or after (inclusive) the specified date and time. Specify multiple times to search for a range. */
		StartAt?: Array<string>;
		Include?: Array<JobAdderFindUserTasksIncludeInput>;
		/** The index of the first entry to return from the resource collection */
		Offset?: number;
		/** The maximum number of entries to return.<br /> Setting to 0 will return only the total count of matching resources. */
		Limit?: number;
	};
	'webhooks.create': {
		name: string | null;
		events: Array<JobAdderEventNameInput> | null;
		eventFilters?: JobAdderSubmitWebhookEventFilterModelInput;
		/** Target URL that will listen for incoming HTTP POST notification messages. */
		url: string | null;
		status?: JobAdderSubmitWebhookStatusInput;
	};
	'webhooks.delete': {
		/** Webhook Id */
		webhookId: string;
	};
	'webhooks.get': {
		webhookId: string;
	};
	'webhooks.list': {
		Status?: Array<JobAdderWebhookStatusInput>;
		Events?: Array<JobAdderEventNameInput>;
	};
	'webhooks.update': {
		webhookId: string;
		name: string | null;
		events: Array<JobAdderEventNameInput> | null;
		eventFilters?: JobAdderSubmitWebhookEventFilterModelInput;
		/** Target URL that will listen for incoming HTTP POST notification messages. */
		url?: string | null;
		status?: JobAdderSubmitWebhookStatusInput;
	};
	'worktypes.list': {
		WorkTypeId?: Array<number>;
	};
};

export type JobAdderOperationOutputs = {
	'applications.activities.create': JobAdderJobApplicationActivityModel;
	'applications.activities.get': JobAdderJobApplicationActivitySummaryListModel;
	'applications.activities.list': JobAdderJobApplicationActivityRepresentation;
	'applications.activities.listJobApplicationActivity': JobAdderJobApplicationActivityListRepresentation;
	'applications.activitysettings.get': JobAdderJobApplicationActivitySettingModel;
	'applications.activitysettings.list': JobAdderJobApplicationActivitySettingsListModel;
	'applications.attachments.create': JobAdderCandidateAttachmentRepresentation;
	'applications.attachments.download': FileOutput;
	'applications.attachments.list': JobAdderCandidateAttachmentListRepresentation;
	'applications.attachments.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'applications.deleted.get': JobAdderDeletedJobApplicationListModel;
	'applications.fields.getCustom': JobAdderCustomFieldRepresentation;
	'applications.fields.listCustom': JobAdderCustomFieldListRepresentation;
	'applications.fields.update': JobAdderCustomFieldRepresentation;
	'applications.get': JobAdderJobApplicationRepresentation;
	'applications.interviews.createExternal': JobAdderInterviewModel;
	'applications.interviews.createInternal': JobAdderInterviewModel;
	'applications.interviews.list': JobAdderInterviewListRepresentation;
	'applications.interviews.updateExternal': JobAdderInterviewModel;
	'applications.interviews.updateInternal': JobAdderInterviewModel;
	'applications.list': JobAdderJobApplicationListRepresentation;
	'applications.notes.create': JobAdderNoteModel;
	'applications.notes.list': JobAdderNoteListRepresentation;
	'applications.review.create': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'applications.review.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'applications.review.updateAccept': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'applications.review.updateReject': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'applications.status.get': JobAdderJobApplicationStatusRepresentation;
	'applications.status.list': JobAdderJobApplicationStatusListRepresentation;
	'applications.status.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'applications.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'applications.userTasks.create': JobAdderJobApplicationUserTaskModel;
	'applications.userTasks.get': JobAdderJobApplicationUserTaskRepresentation;
	'applications.userTasks.update':
		| JobAdderJobApplicationUserTaskModel
		| {
				/** JobAdder accepted the call; it answered with no body. */ success: true;
		  };
	'applications.videos.create': JobAdderCandidateVideoModel;
	'applications.videos.get': JobAdderCandidateVideoRepresentation;
	'applications.videos.list': JobAdderCandidateVideoListRepresentation;
	'applications.workflow.list': JobAdderJobApplicationStatusByWorkflowListRepresentation;
	'applications.workflows.get': JobAdderJobApplicationWorkflowListModel;
	'candidates.activities.create': JobAdderCandidateActivityModel;
	'candidates.activities.get': JobAdderCandidateActivitySummaryListModel;
	'candidates.activities.list': JobAdderCandidateActivityRepresentation;
	'candidates.activities.listCandidateActivities': JobAdderCandidateActivityListRepresentation;
	'candidates.activitysettings.get': JobAdderCandidateActivitySettingModel;
	'candidates.activitysettings.list': JobAdderCandidateActivitySettingsListModel;
	'candidates.applications.createMany': JobAdderJobApplicationListRepresentation;
	'candidates.applications.list': JobAdderJobApplicationListRepresentation;
	'candidates.applications.listActive': JobAdderJobApplicationListRepresentation;
	'candidates.attachmentcategory.list': JobAdderCandidateAttachmentCategoryListRepresentation;
	'candidates.attachments.create': JobAdderCandidateAttachmentRepresentation;
	'candidates.attachments.download': FileOutput;
	'candidates.attachments.list': JobAdderCandidateAttachmentListRepresentation;
	'candidates.attachments.listAllCandidateAttachments': JobAdderCandidateAttachmentListRepresentation;
	'candidates.attachments.update': JobAdderCandidateAttachmentRepresentation;
	'candidates.availability.deleteWeekly': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.availability.list': JobAdderCandidateAvailabilityListRepresentation;
	'candidates.availability.updateWeekly': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.create': JobAdderCandidateRepresentation;
	'candidates.deleteForPrivacy': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.deleted.get': JobAdderDeletedCandidateListModel;
	'candidates.events.list': JobAdderEventListRepresentation;
	'candidates.fields.getCustom': JobAdderCustomFieldRepresentation;
	'candidates.fields.listCustom': JobAdderCustomFieldListRepresentation;
	'candidates.fields.updateCustom': JobAdderCustomFieldRepresentation;
	'candidates.floats.list': JobAdderFloatListRepresentation;
	'candidates.get': JobAdderCandidateRepresentation;
	'candidates.interviews.list': JobAdderInterviewListRepresentation;
	'candidates.list': JobAdderCandidateListRepresentation;
	'candidates.notes.create': JobAdderNoteModel;
	'candidates.notes.list': JobAdderNoteListRepresentation;
	'candidates.notetype.list': JobAdderNoteTypeListRepresentation;
	'candidates.payrollbilling.get': JobAdderCandidatePayrollBillingModel;
	'candidates.payrollbilling.list': JobAdderCandidatePayrollBillingListModel;
	'candidates.photo.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.photo.download': FileOutput;
	'candidates.photo.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.placements.list': JobAdderPlacementListRepresentation;
	'candidates.placements.listApproved': JobAdderPlacementListRepresentation;
	'candidates.rating.get': JobAdderNameModelListOf;
	'candidates.salutation.get': JobAdderNameModelListOf;
	'candidates.skills.delete': JobAdderCategoryListRepresentation;
	'candidates.skills.deleteMany': JobAdderCategoryListRepresentation;
	'candidates.skills.list': JobAdderCategoryListRepresentation;
	'candidates.skills.update': JobAdderCategoryListRepresentation;
	'candidates.source.get': JobAdderNameModelListOf;
	'candidates.status.get': JobAdderStatusRepresentation;
	'candidates.status.list': JobAdderStatusListRepresentation;
	'candidates.status.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.submissions.list': JobAdderSubmissionListRepresentation;
	'candidates.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.userTasks.create': JobAdderCandidateUserTaskModel;
	'candidates.userTasks.get': JobAdderCandidateUserTaskRepresentation;
	'candidates.userTasks.update':
		| JobAdderCandidateUserTaskModel
		| {
				/** JobAdder accepted the call; it answered with no body. */ success: true;
		  };
	'candidates.videos.create': JobAdderCandidateVideoModel;
	'candidates.videos.get': JobAdderCandidateVideoRepresentation;
	'candidates.videos.list': JobAdderCandidateVideoListRepresentation;
	'categories.list': JobAdderCategoryListRepresentation;
	'companies.activities.create': JobAdderCompanyActivityModel;
	'companies.activities.get': JobAdderCompanyActivitySummaryListModel;
	'companies.activities.list': JobAdderCompanyActivityRepresentation;
	'companies.activities.listCompanyActivity': JobAdderCompanyActivityListRepresentation;
	'companies.activitysettings.get': JobAdderCompanyActivitySettingModel;
	'companies.activitysettings.list': JobAdderCompanyActivitySettingsListModel;
	'companies.addresses.create': JobAdderCompanyAddressRepresentation;
	'companies.addresses.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'companies.addresses.get': JobAdderCompanyAddressRepresentation;
	'companies.addresses.list': JobAdderCompanyAddressListRepresentation;
	'companies.addresses.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'companies.attachmentcategory.list': JobAdderCompanyAttachmentCategoryListRepresentation;
	'companies.attachments.create': JobAdderCompanyAttachmentRepresentation;
	'companies.attachments.download': FileOutput;
	'companies.attachments.list': JobAdderCompanyAttachmentListRepresentation;
	'companies.attachments.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'companies.contacts.list': JobAdderContactListRepresentation;
	'companies.create': JobAdderCompanyRepresentation;
	'companies.deleted.get': JobAdderDeletedCompanyListModel;
	'companies.fields.getCustom': JobAdderCustomFieldRepresentation;
	'companies.fields.listCustom': JobAdderCustomFieldListRepresentation;
	'companies.fields.updateCustom': JobAdderCustomFieldRepresentation;
	'companies.floats.list': JobAdderFloatListRepresentation;
	'companies.get': JobAdderCompanyRepresentation;
	'companies.jobs.list': JobAdderJobOrderListRepresentation;
	'companies.jobs.listActive': JobAdderJobOrderListRepresentation;
	'companies.list': JobAdderCompanyListRepresentation;
	'companies.logo.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'companies.logo.download': FileOutput;
	'companies.logo.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'companies.notes.create': JobAdderNoteModel;
	'companies.notes.list': JobAdderNoteListRepresentation;
	'companies.notetype.list': JobAdderNoteTypeListRepresentation;
	'companies.placements.list': JobAdderPlacementListRepresentation;
	'companies.placements.listApproved': JobAdderPlacementListRepresentation;
	'companies.requisitions.list': JobAdderRequisitionListRepresentation;
	'companies.skills.list': JobAdderCategoryListRepresentation;
	'companies.status.get': JobAdderStatusRepresentation;
	'companies.status.list': JobAdderStatusListRepresentation;
	'companies.status.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'companies.submissions.list': JobAdderSubmissionListRepresentation;
	'companies.subsidiaries.list': JobAdderCompanyListRepresentation;
	'companies.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'companies.userTasks.create': JobAdderCompanyUserTaskModel;
	'companies.userTasks.get': JobAdderCompanyUserTaskRepresentation;
	'companies.userTasks.update':
		| JobAdderCompanyUserTaskModel
		| {
				/** JobAdder accepted the call; it answered with no body. */ success: true;
		  };
	'companies.workflows.create': JobAdderCompanyWorkflowRepresentation;
	'companies.workflows.get': JobAdderCompanyWorkflowRepresentation;
	'companies.workflows.list': JobAdderCompanyWorkflowListRepresentation;
	'companies.workflows.update': JobAdderCompanyWorkflowRepresentation;
	'contacts.activities.create': JobAdderContactActivityModel;
	'contacts.activities.get': JobAdderContactActivitySummaryListModel;
	'contacts.activities.list': JobAdderContactActivityRepresentation;
	'contacts.activities.listContactActivity': JobAdderContactActivityListRepresentation;
	'contacts.activitysettings.get': JobAdderContactActivitySettingModel;
	'contacts.activitysettings.list': JobAdderContactActivitySettingsListModel;
	'contacts.attachmentcategory.list': JobAdderContactAttachmentCategoryListRepresentation;
	'contacts.attachments.create': JobAdderContactAttachmentRepresentation;
	'contacts.attachments.download': FileOutput;
	'contacts.attachments.list': JobAdderContactAttachmentListRepresentation;
	'contacts.attachments.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.create': JobAdderContactRepresentation;
	'contacts.deleted.get': JobAdderDeletedContactListModel;
	'contacts.events.list': JobAdderEventListRepresentation;
	'contacts.fields.getCustom': JobAdderCustomFieldRepresentation;
	'contacts.fields.listCustom': JobAdderCustomFieldListRepresentation;
	'contacts.fields.update': JobAdderCustomFieldRepresentation;
	'contacts.get': JobAdderContactRepresentation;
	'contacts.interviews.list': JobAdderInterviewListRepresentation;
	'contacts.jobs.list': JobAdderJobOrderListRepresentation;
	'contacts.jobs.listActive': JobAdderJobOrderListRepresentation;
	'contacts.list': JobAdderContactListRepresentation;
	'contacts.notes.create': JobAdderNoteModel;
	'contacts.notes.list': JobAdderNoteListRepresentation;
	'contacts.notetype.list': JobAdderNoteTypeListRepresentation;
	'contacts.photo.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.photo.download': FileOutput;
	'contacts.photo.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.salutation.get': JobAdderNameModelListOf;
	'contacts.skills.delete': JobAdderCategoryListRepresentation;
	'contacts.skills.deleteMany': JobAdderCategoryListRepresentation;
	'contacts.skills.list': JobAdderCategoryListRepresentation;
	'contacts.skills.update': JobAdderCategoryListRepresentation;
	'contacts.status.get': JobAdderStatusRepresentation;
	'contacts.status.list': JobAdderStatusListRepresentation;
	'contacts.status.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.userTasks.create': JobAdderContactUserTaskModel;
	'contacts.userTasks.get': JobAdderContactUserTaskRepresentation;
	'contacts.userTasks.update':
		| JobAdderContactUserTaskModel
		| {
				/** JobAdder accepted the call; it answered with no body. */ success: true;
		  };
	'countries.list': JobAdderCountryListRepresentation;
	'events.create': JobAdderEventRepresentation;
	'events.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'events.evaluations.getContact': JobAdderInterviewEvaluationRepresentation;
	'events.evaluations.getUser': JobAdderInterviewEvaluationRepresentation;
	'events.evaluations.list': JobAdderInterviewEvaluationListRepresentation;
	'events.evaluations.updateContact': JobAdderInterviewEvaluationRepresentation;
	'events.evaluations.updateUser': JobAdderInterviewEvaluationRepresentation;
	'events.get': JobAdderEventRepresentation;
	'events.list': JobAdderEventListRepresentation;
	'events.subtypes.get': JobAdderEventSubTypeListModel;
	'events.update': JobAdderEventRepresentation;
	'floats.get': JobAdderFloatRepresentation;
	'floats.list': JobAdderFloatListRepresentation;
	'folders.create': JobAdderCreatedFolderModel;
	'folders.get': JobAdderFolderRepresentation;
	'folders.list': JobAdderFolderListRepresentation;
	'folders.updateMembers': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'interviews.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'interviews.evaluations.getExternal': JobAdderInterviewEvaluationRepresentation;
	'interviews.evaluations.getInternal': JobAdderInterviewEvaluationRepresentation;
	'interviews.evaluations.list': JobAdderInterviewEvaluationListRepresentation;
	'interviews.evaluations.updateExternal': JobAdderInterviewEvaluationRepresentation;
	'interviews.evaluations.updateInternal': JobAdderInterviewEvaluationRepresentation;
	'interviews.get': JobAdderInterviewRepresentation;
	'interviews.list': JobAdderInterviewListRepresentation;
	'jobAds.applications.list': JobAdderJobApplicationListRepresentation;
	'jobAds.applications.listActive': JobAdderJobApplicationListRepresentation;
	'jobAds.create': JobAdderJobAdRepresentation;
	'jobAds.get': JobAdderJobAdRepresentation;
	'jobAds.list': JobAdderJobAdListRepresentation;
	'jobAds.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.activities.create': JobAdderJobOrderActivityModel;
	'jobs.activities.get': JobAdderJobOrderActivitySummaryListModel;
	'jobs.activities.list': JobAdderJobOrderActivityRepresentation;
	'jobs.activities.listJobOrderActivity': JobAdderJobOrderActivityListRepresentation;
	'jobs.activitysettings.get': JobAdderJobOrderActivitySettingModel;
	'jobs.activitysettings.list': JobAdderJobOrderActivitySettingsListModel;
	'jobs.applications.createMany': JobAdderJobApplicationListRepresentation;
	'jobs.applications.createSubmit': JobAdderJobApplicationRepresentation;
	'jobs.applications.list': JobAdderJobApplicationListRepresentation;
	'jobs.applications.listActive': JobAdderJobApplicationListRepresentation;
	'jobs.attachmentcategory.list': JobAdderJobOrderAttachmentCategoryListRepresentation;
	'jobs.attachments.create': JobAdderJobOrderAttachmentRepresentation;
	'jobs.attachments.download': FileOutput;
	'jobs.attachments.list': JobAdderJobOrderAttachmentListRepresentation;
	'jobs.attachments.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.create': JobAdderJobOrderRepresentation;
	'jobs.deleted.get': JobAdderDeletedJobOrderListModel;
	'jobs.fields.getCustom': JobAdderCustomFieldRepresentation;
	'jobs.fields.listCustom': JobAdderCustomFieldListRepresentation;
	'jobs.fields.update': JobAdderCustomFieldRepresentation;
	'jobs.get': JobAdderJobOrderRepresentation;
	'jobs.invoices.get': JobAdderJobOrderInvoiceListModel;
	'jobs.invoices.list': JobAdderJobOrderRetainedInvoiceRepresentation;
	'jobs.list': JobAdderJobOrderListRepresentation;
	'jobs.notes.create': JobAdderNoteModel;
	'jobs.notes.list': JobAdderNoteListRepresentation;
	'jobs.notetype.list': JobAdderNoteTypeListRepresentation;
	'jobs.placements.list': JobAdderPlacementListRepresentation;
	'jobs.placements.listApproved': JobAdderPlacementListRepresentation;
	'jobs.rateCard.create': JobAdderJobOrderRateCardModel;
	'jobs.rateCard.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.rateCard.get': JobAdderJobOrderRateCardModel;
	'jobs.rateCard.update': JobAdderJobOrderRateCardModel;
	'jobs.source.get': JobAdderNameModelListOf;
	'jobs.status.get': JobAdderStatusRepresentation;
	'jobs.status.list': JobAdderStatusListRepresentation;
	'jobs.status.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.submissions.list': JobAdderSubmissionListRepresentation;
	'jobs.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.userTasks.create': JobAdderJobOrderUserTaskModel;
	'jobs.userTasks.get': JobAdderJobOrderUserTaskRepresentation;
	'jobs.userTasks.update':
		| JobAdderJobOrderUserTaskModel
		| {
				/** JobAdder accepted the call; it answered with no body. */ success: true;
		  };
	'locations.list': JobAdderLocationListRepresentation;
	'notes.attachments.create': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'notes.attachments.download': FileOutput;
	'notes.create': JobAdderNoteModel;
	'notes.get': JobAdderNoteRepresentation;
	'notes.list': JobAdderNoteListRepresentation;
	'notes.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.create': JobAdderCreatedOpportunityModel;
	'opportunities.get': JobAdderOpportunitySummaryModel;
	'opportunities.list': JobAdderOpportunityListRepresentation;
	'opportunities.notes.create': JobAdderCreatedOpportunityNoteModel;
	'opportunities.notes.list': JobAdderOpportunityNoteListRepresentation;
	'opportunities.stages.get': JobAdderStageListModel;
	'opportunities.update': JobAdderCreatedOpportunityModel;
	'placements.activities.create': JobAdderPlacementActivityModel;
	'placements.activities.get': JobAdderPlacementActivitySummaryListModel;
	'placements.activities.list': JobAdderPlacementActivityRepresentation;
	'placements.activities.listPlacementActivity': JobAdderPlacementActivityListRepresentation;
	'placements.activitysettings.get': JobAdderPlacementActivitySettingModel;
	'placements.activitysettings.list': JobAdderPlacementActivitySettingsListModel;
	'placements.attachmentcategory.list': JobAdderPlacementAttachmentCategoryListRepresentation;
	'placements.attachments.create': JobAdderPlacementAttachmentRepresentation;
	'placements.attachments.download': FileOutput;
	'placements.attachments.list': JobAdderPlacementAttachmentListRepresentation;
	'placements.attachments.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'placements.awards.get': JobAdderNameModelListOf;
	'placements.billingterms.get': JobAdderNameModelListOf;
	'placements.deleted.get': JobAdderDeletedPlacementListModel;
	'placements.fields.getCustom': JobAdderCustomFieldRepresentation;
	'placements.fields.listCustom': JobAdderCustomFieldListRepresentation;
	'placements.fields.update': JobAdderCustomFieldRepresentation;
	'placements.get': JobAdderPlacementRepresentation;
	'placements.industrycodes.get': JobAdderNameModelListOf;
	'placements.list': JobAdderPlacementListRepresentation;
	'placements.notes.create': JobAdderNoteModel;
	'placements.notes.list': JobAdderNoteListRepresentation;
	'placements.notetype.list': JobAdderNoteTypeListRepresentation;
	'placements.paymenttypes.get': JobAdderNameModelListOf;
	'placements.status.get': JobAdderStatusRepresentation;
	'placements.status.list': JobAdderStatusListRepresentation;
	'placements.status.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'placements.timesheets.list': JobAdderPlacementTimesheetListRepresentation;
	'placements.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'placements.userTasks.create': JobAdderPlacementUserTaskModel;
	'placements.userTasks.get': JobAdderPlacementUserTaskRepresentation;
	'placements.userTasks.update':
		| JobAdderPlacementUserTaskModel
		| {
				/** JobAdder accepted the call; it answered with no body. */ success: true;
		  };
	'requisitions.approve.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'requisitions.attachments.create': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'requisitions.attachments.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'requisitions.attachments.download': FileOutput;
	'requisitions.attachments.list': JobAdderNoteAttachmentListRepresentation;
	'requisitions.create': JobAdderRequisitionRepresentation;
	'requisitions.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'requisitions.fields.getCustom': JobAdderCustomFieldRepresentation;
	'requisitions.fields.listCustom': JobAdderCustomFieldListRepresentation;
	'requisitions.forms.list': JobAdderRequisitionFormListRepresentation;
	'requisitions.get': JobAdderRequisitionRepresentation;
	'requisitions.history.get': JobAdderRequisitionHistoryModel;
	'requisitions.list': JobAdderRequisitionListRepresentation;
	'requisitions.notes.create': JobAdderNoteModel;
	'requisitions.notes.list': JobAdderNoteListRepresentation;
	'requisitions.reject.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'requisitions.submit.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'requisitions.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'search.emailaddress.list': JobAdderMatchedByEmailAddressModel;
	'search.phonenumber.list': JobAdderMatchedByPhoneNumberModel;
	'submissions.get': JobAdderSubmissionRepresentation;
	'submissions.list': JobAdderSubmissionListRepresentation;
	'userGroups.get': JobAdderUserGroupRepresentation;
	'userGroups.list': JobAdderUserGroupListRepresentation;
	'userGroups.users.list': JobAdderUserListRepresentation;
	'userOffices.get': JobAdderUserOfficeRepresentation;
	'userOffices.list': JobAdderUserOfficeListRepresentation;
	'userOffices.users.list': JobAdderUserListRepresentation;
	'userTasks.complete.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'userTasks.create': JobAdderUserTaskModel;
	'userTasks.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'userTasks.get': JobAdderUserTaskRepresentation;
	'userTasks.incomplete.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'userTasks.list': JobAdderUserTaskListRepresentation;
	'userTasks.update':
		| JobAdderUserTaskModel
		| {
				/** JobAdder accepted the call; it answered with no body. */ success: true;
		  };
	'users.current.get': JobAdderUserRepresentation;
	'users.events.list': JobAdderEventListRepresentation;
	'users.get': JobAdderUserRepresentation;
	'users.interviews.list': JobAdderInterviewListRepresentation;
	'users.list': JobAdderUserListRepresentation;
	'users.photo.download': FileOutput;
	'users.userGroups.list': JobAdderUserGroupListRepresentation;
	'users.userTasks.list': JobAdderUserTaskListRepresentation;
	'webhooks.create': JobAdderWebhookRepresentation;
	'webhooks.delete': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': JobAdderWebhookRepresentation;
	'webhooks.list': JobAdderWebhookListRepresentation;
	'webhooks.update': {
		/** JobAdder accepted the call; it answered with no body. */
		success: true;
	};
	'worktypes.list': JobAdderWorkTypeListRepresentation;
};
