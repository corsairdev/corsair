// Generated from SmartRecruiters's OpenAPI spec (https://developers.smartrecruiters.com/llms.txt (API reference pages, one OpenAPI block each),
// fetched 2026-12-08); smartrecruiters-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type SmartRecruitersJsonValue =
	| null
	| boolean
	| number
	| string
	| SmartRecruitersJsonValue[]
	| { [key: string]: SmartRecruitersJsonValue | undefined };

export const SMARTRECRUITERS_OPERATION_IDS = [
	'accessGroups.create',
	'accessGroups.delete',
	'accessGroups.get',
	'accessGroups.list',
	'accessGroups.update',
	'approvals.addComment',
	'approvals.approve',
	'approvals.create',
	'approvals.get',
	'approvals.list',
	'approvals.listComments',
	'approvals.reject',
	'assessmentOrders.list',
	'auditEvents.list',
	'candidateAttachments.createForJob',
	'candidateAttachments.delete',
	'candidateAttachments.get',
	'candidateAttachments.list',
	'candidateAttachments.listForJob',
	'candidateProperties.createValue',
	'candidateProperties.deleteValue',
	'candidateProperties.get',
	'candidateProperties.getValue',
	'candidateProperties.list',
	'candidateProperties.listValues',
	'candidateProperties.updateValue',
	'candidateStatus.get',
	'candidates.addTags',
	'candidates.create',
	'candidates.createForJob',
	'candidates.createFromResume',
	'candidates.createFromResumeForJob',
	'candidates.delete',
	'candidates.deleteApplication',
	'candidates.deleteTags',
	'candidates.get',
	'candidates.getApplication',
	'candidates.getConsentStatus',
	'candidates.getOnboardingStatus',
	'candidates.getProperties',
	'candidates.getScreeningAnswers',
	'candidates.getStatusHistory',
	'candidates.getTags',
	'candidates.list',
	'candidates.listConsentDecisions',
	'candidates.parseResume',
	'candidates.replaceTags',
	'candidates.requestConsent',
	'candidates.update',
	'candidates.updateOnboardingStatus',
	'candidates.updateProperties',
	'candidates.updateSource',
	'candidates.updateStatus',
	'careerSites.get',
	'careerSites.list',
	'company.get',
	'countryScopes.create',
	'countryScopes.delete',
	'countryScopes.list',
	'countryScopes.replace',
	'departments.create',
	'departments.get',
	'departments.list',
	'events.addApplicants',
	'events.addSessionApplicants',
	'events.addSessionInterviewers',
	'events.create',
	'events.delete',
	'events.deleteSession',
	'events.get',
	'events.getSession',
	'events.list',
	'events.listApplicants',
	'events.listForApplication',
	'events.listForCandidate',
	'events.listPoolApplicants',
	'events.moveSessionApplicants',
	'events.removeSessionInterviewers',
	'events.update',
	'hiringProcesses.get',
	'hiringProcesses.list',
	'hiringTeam.add',
	'hiringTeam.list',
	'hiringTeam.remove',
	'interviewTemplates.create',
	'interviewTemplates.delete',
	'interviewTemplates.get',
	'interviewTemplates.list',
	'interviewTemplates.update',
	'interviewTimeslots.create',
	'interviewTimeslots.delete',
	'interviewTimeslots.get',
	'interviewTimeslots.setNoShow',
	'interviewTimeslots.update',
	'interviewTypes.delete',
	'interviewTypes.list',
	'interviewTypes.update',
	'interviews.create',
	'interviews.delete',
	'interviews.get',
	'interviews.list',
	'interviews.setCandidateStatus',
	'interviews.setInterviewerStatus',
	'interviews.update',
	'jobAdFields.get',
	'jobAdFields.update',
	'jobAds.create',
	'jobAds.get',
	'jobAds.list',
	'jobAds.listPostings',
	'jobAds.publish',
	'jobAds.unpublish',
	'jobAds.update',
	'jobApplications.delete',
	'jobApplications.get',
	'jobApplications.getConsentDecision',
	'jobApplications.requestConsent',
	'jobInterviewTemplates.getForApplication',
	'jobInterviewTemplates.getForStage',
	'jobInterviewTemplates.listForJob',
	'jobInterviewTemplates.searchByApplications',
	'jobInterviewTemplates.update',
	'jobInterviewTemplates.updateInterviewers',
	'jobInterviewTemplates.upsertForStage',
	'jobProperties.activate',
	'jobProperties.addDependentValues',
	'jobProperties.addDependents',
	'jobProperties.archiveValue',
	'jobProperties.create',
	'jobProperties.createValue',
	'jobProperties.deactivate',
	'jobProperties.get',
	'jobProperties.getDependentValues',
	'jobProperties.list',
	'jobProperties.listDependentValues',
	'jobProperties.listDependents',
	'jobProperties.listValues',
	'jobProperties.removeDependent',
	'jobProperties.removeDependentValue',
	'jobProperties.unarchiveValue',
	'jobProperties.update',
	'jobProperties.updateTranslations',
	'jobProperties.updateValue',
	'jobProperties.updateValueTranslations',
	'jobs.clearUnpublishDate',
	'jobs.create',
	'jobs.get',
	'jobs.getLatestApproval',
	'jobs.getNote',
	'jobs.getStatusHistory',
	'jobs.getUnpublishDate',
	'jobs.list',
	'jobs.listPublications',
	'jobs.publish',
	'jobs.replace',
	'jobs.setUnpublishDate',
	'jobs.unpublish',
	'jobs.update',
	'jobs.updateHeadcount',
	'jobs.updateNote',
	'jobs.updateStatus',
	'managedSteps.get',
	'managedSteps.update',
	'messageTemplates.create',
	'messageTemplates.delete',
	'messageTemplates.get',
	'messageTemplates.list',
	'messageTemplates.update',
	'messages.deleteShare',
	'messages.list',
	'messages.share',
	'notificationPreferences.getEmployee',
	'notificationPreferences.getGlobal',
	'notificationPreferences.listEmployees',
	'notificationPreferences.listTypes',
	'notificationPreferences.saveEmployee',
	'notificationPreferences.updateEmployee',
	'notificationPreferences.updateGlobal',
	'notificationPreferences.updatePreference',
	'offerProperties.list',
	'offers.get',
	'offers.getDocument',
	'offers.getLatestApproval',
	'offers.list',
	'offers.listDocuments',
	'offers.listForApplication',
	'onboarding.getActivityAttachment',
	'onboarding.getAssignment',
	'onboarding.getNewHire',
	'onboarding.getPdfFormAnswers',
	'onboarding.getProcess',
	'onboarding.getWebFormAnswers',
	'onboarding.getWebFormFields',
	'onboarding.listActivityAttachments',
	'onboarding.listAssignments',
	'positions.create',
	'positions.delete',
	'positions.get',
	'positions.list',
	'positions.update',
	'postings.apply',
	'postings.get',
	'postings.getApplicationStatus',
	'postings.getApplyConfiguration',
	'postings.list',
	'postings.listDepartments',
	'predefinedLocations.create',
	'predefinedLocations.delete',
	'predefinedLocations.deleteMany',
	'predefinedLocations.get',
	'predefinedLocations.list',
	'predefinedLocations.update',
	'rejectionReasons.list',
	'reports.downloadFile',
	'reports.downloadLatestFile',
	'reports.generateFile',
	'reports.get',
	'reports.getFile',
	'reports.getLatestFile',
	'reports.list',
	'reports.listFiles',
	'reviews.create',
	'reviews.delete',
	'reviews.get',
	'reviews.list',
	'reviews.update',
	'schedulePreferences.get',
	'scorecards.listCriteria',
	'selfSchedules.bookInterview',
	'selfSchedules.cancel',
	'selfSchedules.countSlotsByRole',
	'selfSchedules.createAutomated',
	'selfSchedules.get',
	'selfSchedules.getForApplication',
	'selfSchedules.getInterview',
	'selfSchedules.list',
	'selfSchedules.listSlots',
	'selfSchedules.requestReschedule',
	'selfSchedules.updateInterview',
	'selfSchedules.updateInvite',
	'sources.getByIdentifier',
	'sources.getValue',
	'sources.listTypes',
	'sources.listValues',
	'subscriptions.activate',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.generateSecretKey',
	'subscriptions.get',
	'subscriptions.getSecretKey',
	'subscriptions.list',
	'subscriptions.listCallbackLog',
	'systemRoles.list',
	'urls.shorten',
	'userAccessGroups.addUsers',
	'userAccessGroups.list',
	'userAccessGroups.removeUser',
	'users.activate',
	'users.create',
	'users.deactivate',
	'users.get',
	'users.getMe',
	'users.list',
	'users.resetPassword',
	'users.sendActivationEmail',
	'users.update',
	'users.updateAvatar',
	'withdrawalReasons.list',
] as const;

export type SmartRecruitersOperationId =
	(typeof SMARTRECRUITERS_OPERATION_IDS)[number];

export type SmartRecruitersAccessGroupCriteriaInput = {
	include?: Array<
		Record<
			string,
			{
				/** If true, all values are matched. */
				all?: boolean;
				/** List of criteria values. */
				values?: Array<string>;
			}
		>
	>;
};

export type SmartRecruitersAnswerRecordInput = {
	fields?: Record<string, Array<string>>;
};

export type SmartRecruitersAnyValueInput =
	| string
	| number
	| boolean
	| Array<SmartRecruitersJsonValue>
	| Record<string, SmartRecruitersJsonValue>;

/** Approval request id */
export type SmartRecruitersApprovalRequestIdInput = string;

/** Approver */
export type SmartRecruitersApproverInputInput = {
	/** Approver id */
	id?: string;
};

export type SmartRecruitersAttachmentInput = {
	fileName: string;
	mimeType: string;
	fileContent: string;
};

export type SmartRecruitersAttendeeStatusInput = {
	status: SmartRecruitersAttendeeStatusValueInput;
};

export type SmartRecruitersAttendeeStatusValueInput =
	| 'accepted'
	| 'declined'
	| 'pending'
	| 'tentative';

/** Slot setup for the interview */
export type SmartRecruitersBlueprintSlotSetupExternalInputInput = {
	/** Indicates whether the interviewers' availability should be ignored when scheduling interviews. */
	ignoreInterviewersAvailability?: boolean;
	/** Map of all days of the week to varied slot setups. Each key is a day of the week, and the value is a list of varied slot setup items for that day. days with valid slot setup details should be added */
	varied?: Record<string, Array<SmartRecruitersVariedItemInput>> | null;
	uniform?: SmartRecruitersUniformInput;
};

export type SmartRecruitersCallbackAuthenticationInput =
	| SmartRecruitersCallbackBasicAuthInput
	| SmartRecruitersCallbackHeaderAuthInput
	| SmartRecruitersCallbackOAuth2AuthInput;

export type SmartRecruitersCallbackBasicAuthInput = {
	type?: 'basic';
	username?: string;
	password?: string;
};

export type SmartRecruitersCallbackHeaderAuthInput = {
	type?: 'header';
	/** Custom header name starting with "x-" */
	headerName?: string;
	headerValue?: string;
};

/** When `CallbackAuthentication` is set to `oauth2`, every call made to the webhook callback URL will include header `'authorization': Bearer access_token_value` */
export type SmartRecruitersCallbackOAuth2AuthInput = {
	type?: 'oauth2';
	/** OAuth2 client ID used for token request */
	clientId?: string;
	/** OAuth2 client secret used for token request */
	clientSecret?: string;
	/** OAuth2 scopes used for token request. If not provided, the token request will not include the scope parameter. If it's provided, the payload of the request to the token service will be extended with `&scope=provided_scope`. */
	scope?: string;
	/** OAuth2 token service URL. This service is expected to consume `application/x-www-form-urlencoded` content type. The payload will consist of `client_id=provided_client_id&client_secret=provided_client_secret&grant_type=client_credentials` If the scope parameter is defined, then the payload will… */
	tokenServiceUrl?: string;
};

export type SmartRecruitersCallbackUrlInput = string;

/** This property is deprecated. Use 'timeslot.candidateStatus' instead. */
export type SmartRecruitersCandidateAttendeeStatusValueInput =
	| 'accepted'
	| 'declined'
	| 'pending'
	| 'tentative'
	| null;

export type SmartRecruitersCandidateLocationInput = {
	country?: string;
	countryCode?: string;
	regionCode?: string;
	region?: string;
	city?: string;
	lat?: number;
	lng?: number;
};

export type SmartRecruitersCandidatePropertyValueInput = {
	/** Candidate property id, it can be: - candidate property uuid (e.g. 123e4567-e89b-12d3-a456-426614174000) - candidate property key (arbitrary string, e.g. 'myCustomFieldKey') */
	id: string;
	/** string, number, boolean, object, or array of option ids depending on property. For MULTI_SELECT use an array of option UUIDs; duplicate ids in the array are rejected. Omit value or send an empty array to clear a MULTI_SELECT field. */
	value?:
		| string
		| number
		| boolean
		| Record<string, SmartRecruitersJsonValue>
		| Array<string>;
};

export type SmartRecruitersCandidateSourceInput = {
	sourceTypeId: string;
	sourceSubTypeId?: string;
	sourceId: string;
};

export type SmartRecruitersCandidateStatusEnumInput =
	| 'LEAD'
	| 'NEW'
	| 'IN_REVIEW'
	| 'INTERVIEW'
	| 'OFFERED'
	| 'HIRED'
	| 'REJECTED'
	| 'WITHDRAWN'
	| 'TRANSFERRED';

export type SmartRecruitersCandidatesEducationInput = {
	institution?: string;
	degree?: string;
	major?: string;
	current?: boolean;
	location?: string;
	startDate?: SmartRecruitersWhenInput;
	endDate?: SmartRecruitersWhenInput;
	description?: string;
};

export type SmartRecruitersCommunicationToCandidateDtoInput = {
	/** Template must be of type REQUEST_SELF_RESCHEDULE for reschedules and INVITATION_TO_SELF_SCHEDULE_UPDATED for self-schedule updates */
	emailMessageTemplateId: string;
	smartMessage?: SmartRecruitersSmartMessageDtoInput;
	repeat?: SmartRecruitersPublicSelfScheduleRepeatInviteDtoInput;
};

export type SmartRecruitersCompensationInput = {
	min?: number | null;
	max?: number | null;
	currency?: string | null;
	/** The time period to which the proposed min and max compensation values apply */
	period?: 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY' | null;
};

export type SmartRecruitersConsentRequestInput = {
	/** candidate id */
	id: string;
};

/** * **REQUIRED** - no request for consent yet, * **PENDING** - consent requested, * **ACQUIRED** - consent provided by a candidate */
export type SmartRecruitersConsentStatusInput =
	| 'REQUIRED'
	| 'PENDING'
	| 'ACQUIRED';

export type SmartRecruitersCriteriaPublicDtoInput = {
	id?: string;
	active?: boolean;
	companyId?: string;
	refId?: string;
	refType?: string;
	createDate?: string;
	include?: Array<Record<string, SmartRecruitersCriterionValuesPublicDtoInput>>;
};

export type SmartRecruitersCriterionValuesPublicDtoInput = {
	all?: boolean;
	values?: Array<string>;
};

export type SmartRecruitersCustomScopeTranslationInput = {
	language: string;
	label: string;
};

export type SmartRecruitersDecisionModeInput = 'any' | 'all';

export type SmartRecruitersEducationInput = {
	institution: string;
	degree: string;
	major?: string;
	current?: boolean;
	startDate?: string;
	endDate?: string;
	location?: string;
	description?: string;
};

export type SmartRecruitersEmailAddressInput = string;

export type SmartRecruitersEmailInvitationInput = {
	subject: string;
	content: string;
	bccEmployeeIds?: Array<string>;
};

/** Email invitation update */
export type SmartRecruitersEmailInvitationInputExternalInput = {
	/** Email subject */
	subject: string;
	/** Email content */
	content: string;
	/** List of employees who will receive a copy of this invitation */
	bccEmployeeIds?: Array<string>;
};

/** List of employee notification preferences */
export type SmartRecruitersEmployeePreferenceExternalInput = {
	/** Type of notification */
	notificationType:
		| 'ADDED_TO_HIRING_TEAM'
		| 'ASSESSMENT_RESULTS'
		| 'ASSESSMENT_UPDATED'
		| 'CANDIDATE_APPLIED'
		| 'CANDIDATE_DEFERRED'
		| 'CANDIDATE_OFFERED'
		| 'CANDIDATE_RATED'
		| 'CANDIDATE_RE_ENGAGED'
		| 'CANDIDATE_REPLIED_TO_EMAIL'
		| 'CANDIDATE_REPLIED_TO_SMART_MESSAGE'
		| 'CANDIDATE_WITHDRAWN'
		| 'COMMENTS_ON_MENTIONED_POSTS'
		| 'COMMENTS_ON_MY_POSTS'
		| 'EMAIL_FROM_COLLEAGUE_TO_CANDIDATE_WITHIN_CONVERSATION'
		| 'EVENT_MANAGEMENT_DAILY_DIGEST'
		| 'EVENT_MANAGEMENT_SESSION_SCHEDULED'
		| 'FEEDBACK_IS_SUBMITTED_BY_INTERVIEWER'
		| 'INTERVIEW_ACCEPTED_BY_CANDIDATE'
		| 'INTERVIEW_CANCELLED_BY_CANDIDATE'
		| 'INTERVIEW_FEEDBACK'
		| 'INTERVIEW_INVITATION'
		| 'INTERVIEW_REMINDER'
		| 'NEW_HIRES'
		| 'NEW_HIRING_TEAM_MEMBERS'
		| 'SELF_SCHEDULING_NO_SLOTS_AVAILABLE_INTERVIEWER'
		| 'SELF_SCHEDULING_NO_SLOTS_AVAILABLE_JOB_CREATOR'
		| 'UPCOMING_INTERVIEWS'
		| 'WEEKLY_DIGEST';
	/** Hiring team role */
	hiringTeamRole: string;
	/** Notification channel */
	notificationChannel: 'SLACK' | 'TEAMS' | 'EMAIL';
	/** Whether notification is enabled */
	enabled: boolean;
};

export type SmartRecruitersEmploymentInput = {
	title: string;
	company?: string;
	current?: boolean;
	startDate: string;
	endDate?: string;
	location?: string;
	description?: string;
};

export type SmartRecruitersEventHiringStateInput = {
	stage: string;
	step?: string;
};

export type SmartRecruitersEventNameInput =
	| 'job.created'
	| 'job.updated'
	| 'job.status.updated'
	| 'job.hiring-team.updated'
	| 'job.ad.created'
	| 'job.ad.updated'
	| 'job.ad.postings.updated'
	| 'position.created'
	| 'position.updated'
	| 'position.deleted'
	| 'application.created'
	| 'application.status.updated'
	| 'application.fields.updated'
	| 'application.onboarding-status.updated'
	| 'application.attachment.created'
	| 'application.source.updated'
	| 'candidate.created'
	| 'candidate.updated'
	| 'candidate.deleted'
	| 'offer.created'
	| 'offer.updated'
	| 'offer.approval.created'
	| 'offer.approval.approved'
	| 'offer.approval.rejected'
	| 'offer.approval.abandoned'
	| 'offer.approval.step.approved'
	| 'offer.approval.step.rejected'
	| 'offer.approver.skipped'
	| 'offer.approver.delegated'
	| 'offer.approval.comment.created'
	| 'job.approval.created'
	| 'job.approval.approved'
	| 'job.approval.rejected'
	| 'job.approval.abandoned'
	| 'job.approval.step.approved'
	| 'job.approval.step.rejected'
	| 'job.approver.skipped'
	| 'job.approver.delegated'
	| 'job.approval.comment.created'
	| 'review.created'
	| 'review.updated'
	| 'review.deleted'
	| 'application.screening-answers.created'
	| 'application.screening-answers.updated'
	| 'onboarding.process.started'
	| 'onboarding.assignments.high-priority.completed'
	| 'onboarding.assignments.completed'
	| 'onboarding.assignment.integration-relevant.completed'
	| 'onboarding.assignments.integration-relevant.completed'
	| 'interview.created'
	| 'interview.updated'
	| 'interview.canceled'
	| 'self-schedule.created'
	| 'winston.chat.visibility.changed';

export type SmartRecruitersExperienceInput = {
	title?: string;
	company?: string;
	current?: boolean;
	startDate?: SmartRecruitersWhenInput;
	endDate?: SmartRecruitersWhenInput;
	location?: string;
	description?: string;
};

/** List of global notification preferences */
export type SmartRecruitersGlobalPreferenceExternalInput = {
	/** Type of notification */
	notificationType:
		| 'ADDED_TO_HIRING_TEAM'
		| 'ASSESSMENT_RESULTS'
		| 'ASSESSMENT_UPDATED'
		| 'CANDIDATE_APPLIED'
		| 'CANDIDATE_DEFERRED'
		| 'CANDIDATE_OFFERED'
		| 'CANDIDATE_RATED'
		| 'CANDIDATE_RE_ENGAGED'
		| 'CANDIDATE_REPLIED_TO_EMAIL'
		| 'CANDIDATE_REPLIED_TO_SMART_MESSAGE'
		| 'CANDIDATE_WITHDRAWN'
		| 'COMMENTS_ON_MENTIONED_POSTS'
		| 'COMMENTS_ON_MY_POSTS'
		| 'EMAIL_FROM_COLLEAGUE_TO_CANDIDATE_WITHIN_CONVERSATION'
		| 'EVENT_MANAGEMENT_DAILY_DIGEST'
		| 'EVENT_MANAGEMENT_SESSION_SCHEDULED'
		| 'FEEDBACK_IS_SUBMITTED_BY_INTERVIEWER'
		| 'INTERVIEW_ACCEPTED_BY_CANDIDATE'
		| 'INTERVIEW_CANCELLED_BY_CANDIDATE'
		| 'INTERVIEW_FEEDBACK'
		| 'INTERVIEW_INVITATION'
		| 'INTERVIEW_REMINDER'
		| 'NEW_HIRES'
		| 'NEW_HIRING_TEAM_MEMBERS'
		| 'SELF_SCHEDULING_NO_SLOTS_AVAILABLE_INTERVIEWER'
		| 'SELF_SCHEDULING_NO_SLOTS_AVAILABLE_JOB_CREATOR'
		| 'UPCOMING_INTERVIEWS'
		| 'WEEKLY_DIGEST';
	/** Hiring team role */
	hiringTeamRole: string;
	/** Notification channel */
	notificationChannel: 'SLACK' | 'TEAMS' | 'EMAIL';
	/** Whether notification is enabled */
	enabled: boolean;
};

export type SmartRecruitersHiringTeamMemberRoleInput =
	| 'HIRING_MANAGER'
	| 'INTERVIEW_TEAM'
	| 'RECRUITER'
	| 'EXECUTIVE'
	| 'COORDINATOR';

export type SmartRecruitersIdentifiableInput = {
	id: string;
};

export type SmartRecruitersInterviewReminderDtoInput = {
	/** Reminder channel, can be SMS, WHATS_APP, LINE_ME or EMAIL */
	channel: 'SMS' | 'WHATS_APP' | 'EMAIL' | 'LINE_ME';
	/** List of times in minutes prior to interview for which the reminder will be sent */
	advanceTimesInMinutes: Array<number>;
	/** Template ID for the reminder messages. Template must be of type INTERVIEW_REMINDER */
	reminderMessageTemplateId: string;
};

export type SmartRecruitersInterviewTypeInput = string;

export type SmartRecruitersInterviewTypesInput =
	Array<SmartRecruitersInterviewTypeInput>;

export type SmartRecruitersInterviewerInput = {
	id: SmartRecruitersUserIdInput;
	status: SmartRecruitersAttendeeStatusValueInput;
};

export type SmartRecruitersInterviewersInput =
	Array<SmartRecruitersInterviewerInput>;

export type SmartRecruitersInterviewsCandidateInput = {
	id: SmartRecruitersUuidInput;
	status?: SmartRecruitersCandidateAttendeeStatusValueInput;
};

export type SmartRecruitersInvitationInput = {
	email?: SmartRecruitersEmailInvitationInput;
	sms?: SmartRecruitersTextInvitationInput;
	whatsApp?: SmartRecruitersWhatsappInvitationInput;
	line?: SmartRecruitersTextInvitationInput;
	repeat?: SmartRecruitersRepeatInvitationInput;
};

/** List containing interview invitations */
export type SmartRecruitersInvitationRequestExternalInput = {
	email: SmartRecruitersEmailInvitationInputExternalInput;
	sms?: SmartRecruitersSmsInvitationInputExternalInput;
	whatsApp?: SmartRecruitersWhatsAppInvitationInputExternalInput;
	line?: SmartRecruitersLineInvitationInputExternalInput;
	/** Invitation language */
	language?: string;
	repeat?: SmartRecruitersRepeatInputExternalDtoInput;
};

/** List of interview invitations */
export type SmartRecruitersInvitationUpdateExternalInput = {
	email: SmartRecruitersEmailInvitationInputExternalInput;
	sms?: SmartRecruitersSmsInvitationInputExternalInput;
	whatsApp?: SmartRecruitersWhatsAppInvitationInputExternalInput;
	line?: SmartRecruitersLineInvitationInputExternalInput;
	/** Invitation language */
	language?: string;
	repeat?: SmartRecruitersRepeatInputExternalDtoInput;
};

export type SmartRecruitersJSONPatchInput = Array<
	| {
			/** JSON Pointer to the property the operation changes, such as /title. */
			path: SmartRecruitersJsonPointerInput;
			op: 'add' | 'replace' | 'test';
			value: SmartRecruitersJsonValue;
	  }
	| {
			/** JSON Pointer to the property the operation changes, such as /title. */
			path: SmartRecruitersJsonPointerInput;
			op: 'move' | 'copy';
			from: SmartRecruitersJsonPointerInput;
	  }
	| {
			/** JSON Pointer to the property the operation changes, such as /title. */
			path: SmartRecruitersJsonPointerInput;
			op: 'remove';
	  }
>;

export type SmartRecruitersJobAdInput = {
	sections?: SmartRecruitersJobAdSectionsInput;
	language?: SmartRecruitersLanguageInput;
};

export type SmartRecruitersJobAdFieldConfigInput = {
	/** Whether this job ad field is mandatory or optional. */
	requirement: 'MANDATORY' | 'OPTIONAL';
};

export type SmartRecruitersJobAdLanguageInput = {
	code: SmartRecruitersJobsLanguageCodeInput;
};

export type SmartRecruitersJobAdLanguageCodeInput =
	| 'af'
	| 'am'
	| 'ar'
	| 'az'
	| 'bg'
	| 'bn'
	| 'ca'
	| 'cs'
	| 'cy'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'en-GB'
	| 'es'
	| 'es-MX'
	| 'et'
	| 'eu'
	| 'fa'
	| 'fi'
	| 'fil'
	| 'fr'
	| 'fr-CA'
	| 'ga'
	| 'gl'
	| 'gu'
	| 'he'
	| 'hi'
	| 'hr'
	| 'hu'
	| 'hy'
	| 'id'
	| 'is'
	| 'it'
	| 'ja'
	| 'ka'
	| 'km'
	| 'kn'
	| 'ko'
	| 'lo'
	| 'lt'
	| 'lv'
	| 'ml'
	| 'mn'
	| 'mr'
	| 'ms'
	| 'ne'
	| 'nl'
	| 'no'
	| 'pl'
	| 'pt'
	| 'pt-BR'
	| 'ro'
	| 'ru'
	| 'si'
	| 'sk'
	| 'sl'
	| 'sr'
	| 'sv'
	| 'sw'
	| 'ta'
	| 'te'
	| 'tr'
	| 'uk'
	| 'ur'
	| 'vi'
	| 'zh-CN'
	| 'zh-TW'
	| 'zu'
	| 'en-AU';

export type SmartRecruitersJobAdSectionInput = {
	title?: string;
	text?: string;
};

export type SmartRecruitersJobAdSectionsInput = {
	companyDescription?: SmartRecruitersJobAdSectionInput;
	jobDescription?: SmartRecruitersJobAdSectionInput;
	qualifications?: SmartRecruitersJobAdSectionInput;
	additionalInformation?: SmartRecruitersJobAdSectionInput;
	videos?: SmartRecruitersJobAdVideosInput;
};

export type SmartRecruitersJobAdVideosInput = {
	urls?: Array<string>;
};

export type SmartRecruitersJobApplicationsUuidInput = string;

/** Job property identifier (id or key) */
export type SmartRecruitersJobPropertyIdentifierInput = {
	id: string;
};

export type SmartRecruitersJobPropertyInputInput =
	SmartRecruitersJobPropertyIdentifierInput & {
		value: SmartRecruitersJobPropertyValueInputInput;
	};

export type SmartRecruitersJobPropertyValueInputInput = {
	id?: string;
	/** Cross-system code identifying the value in an external system. Mutually exclusive with `id` — provide at most one of the two when referencing an existing value. */
	externalCode?: string;
	label?: string;
};

export type SmartRecruitersJobsJobAdLanguageInput = {
	code: SmartRecruitersJobsLanguageCodeInput;
};

/** Language code, can be two-letter for the standard variant or with additional two letters after a hyphen to identify a specific locale Value "pt-PT" is deprecated and will not work, use "pt" instead. */
export type SmartRecruitersJobsLanguageCodeInput =
	| 'af'
	| 'am'
	| 'ar'
	| 'hy'
	| 'az'
	| 'eu'
	| 'bn'
	| 'bg'
	| 'ca'
	| 'zh-CN'
	| 'zh-TW'
	| 'hr'
	| 'cs'
	| 'da'
	| 'nl'
	| 'en-GB'
	| 'en'
	| 'et'
	| 'fi'
	| 'fr'
	| 'fr-CA'
	| 'gl'
	| 'ka'
	| 'de'
	| 'el'
	| 'gu'
	| 'iw'
	| 'hi'
	| 'hu'
	| 'is'
	| 'id'
	| 'ga'
	| 'it'
	| 'ja'
	| 'kn'
	| 'km'
	| 'ko'
	| 'lo'
	| 'lv'
	| 'lt'
	| 'ms'
	| 'ml'
	| 'mr'
	| 'mn'
	| 'ne'
	| 'no'
	| 'fa'
	| 'fil'
	| 'pl'
	| 'pt'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro'
	| 'ru'
	| 'sr'
	| 'si'
	| 'sk'
	| 'sl'
	| 'es'
	| 'es-MX'
	| 'sw'
	| 'sv'
	| 'ta'
	| 'te'
	| 'tr'
	| 'uk'
	| 'ur'
	| 'vi'
	| 'cy'
	| 'zu'
	| 'en-AU';

export type SmartRecruitersLabelTranslationInput = {
	label: string;
	language: SmartRecruitersLanguageCodeInput;
};

export type SmartRecruitersLabelTranslationsInput =
	Array<SmartRecruitersLabelTranslationInput>;

export type SmartRecruitersLanguageInput = {
	code: string;
	label?: string;
	labelNative?: string;
};

/** Language code, can be two-letter for the standard variant or with additional two letters after a hyphen to identify a specific locale */
export type SmartRecruitersLanguageCodeInput =
	| 'af'
	| 'am'
	| 'ar'
	| 'az'
	| 'bg'
	| 'bn'
	| 'ca'
	| 'cs'
	| 'cy'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'en-GB'
	| 'es'
	| 'es-MX'
	| 'et'
	| 'eu'
	| 'fa'
	| 'fi'
	| 'fil'
	| 'fr'
	| 'fr-CA'
	| 'ga'
	| 'gl'
	| 'gu'
	| 'he'
	| 'hi'
	| 'hr'
	| 'hu'
	| 'hy'
	| 'id'
	| 'is'
	| 'it'
	| 'ja'
	| 'ka'
	| 'km'
	| 'kn'
	| 'ko'
	| 'lo'
	| 'lt'
	| 'lv'
	| 'ml'
	| 'mn'
	| 'mr'
	| 'ms'
	| 'ne'
	| 'nl'
	| 'no'
	| 'pl'
	| 'pt'
	| 'pt-BR'
	| 'ro'
	| 'ru'
	| 'si'
	| 'sk'
	| 'sl'
	| 'sr'
	| 'sv'
	| 'sw'
	| 'ta'
	| 'te'
	| 'th'
	| 'tr'
	| 'uk'
	| 'ur'
	| 'vi'
	| 'zh-CN'
	| 'zh-TW'
	| 'zu'
	| 'en-AU';

/** Line invitation update */
export type SmartRecruitersLineInvitationInputExternalInput = {
	/** Invitation content */
	content: string;
	/** Confirmation message */
	confirmationMessage: string;
};

export type SmartRecruitersLocationInput = {
	country?: string;
	countryCode?: string;
	region?: string;
	regionCode?: string;
	city?: string;
	lat?: number;
	lng?: number;
};

export type SmartRecruitersLocationByIdentifierInput = {
	/** The unique identifier of a predefined location configured for this company. Mutually exclusive with all LocationDetails fields. */
	identifier: string;
	remote?: boolean;
	hybrid?: boolean;
	hybridDescription?: string;
};

export type SmartRecruitersLocationDetailsInput = {
	countryCode: string;
	regionCode?: string;
	region?: string;
	address?: string;
	postalCode?: string;
	city: string;
	longitude?: number | string;
	latitude?: number | string;
	remote?: boolean;
	hybrid?: boolean;
	hybridDescription?: string;
};

export type SmartRecruitersLocationInputInput =
	| SmartRecruitersLocationDetailsInput
	| SmartRecruitersLocationByIdentifierInput;

/** regionCode is not recommended to be used for countries other than the United States. */
export type SmartRecruitersLocationUpdateRequestInput = {
	countryCode?: string;
	regionCode?: string;
	city?: string;
	address?: string;
	postalCode?: string;
};

/** List of managed states */
export type SmartRecruitersManagedStateExternalInput = {
	/** Name of the hiring stage that contains managed steps */
	stage?: 'NEW' | 'IN_PROGRESS' | 'INTERVIEW' | 'OFFER';
	/** List of managed steps for the hiring stage */
	steps?: Array<SmartRecruitersManagedStepStatusExternalInput>;
};

/** List of managed steps for the hiring stage */
export type SmartRecruitersManagedStepStatusExternalInput = {
	/** Name of the hiring step */
	step?: string;
	/** Flag indicating whether this step is required to have an interview template assigned */
	templateRequired?: boolean;
};

export type SmartRecruitersMessageInput = {
	content: string;
};

export type SmartRecruitersMessageTemplateContentPublicDtoInput = {
	subject?: string;
	content: string;
};

export type SmartRecruitersMessageTemplateRequestInput = {
	/** The message template name */
	name?: string;
	/** The message template type */
	type?:
		| 'INTERVIEW_INVITATION'
		| 'JOB_OFFER'
		| 'REJECTION'
		| 'NORMAL_MESSAGE'
		| 'NEW_APPLICANT_AUTO_RESPOND'
		| 'NEW_INTERNAL_APPLICANT_AUTO_RESPOND'
		| 'CAMPAIGN'
		| 'SELF_SCHEDULE'
		| 'NORMAL_PROSPECT_MESSAGE'
		| 'WORKFLOWS_EMAIL_TO_EMPLOYEE'
		| 'WORKFLOWS_EMAIL_TO_CANDIDATE'
		| 'GROUP_EVENT_INVITATION'
		| 'GROUP_EVENT_REMINDER'
		| 'SESSION_SELF_SCHEDULE_CONFIRMATION'
		| 'SESSION_MANUAL_SCHEDULE_CONFIRMATION'
		| 'GROUP_EVENT_CANCELLED'
		| 'SESSION_MANUAL_RESCHEDULE_CONFIRMATION'
		| 'SESSION_UPDATE'
		| 'AUTOMATED_SELF_SCHEDULE_INVITATION'
		| 'INTERVIEW_INVITATION_CANCEL_NOTIFICATION'
		| 'SELF_SCHEDULE_CANCEL_NOTIFICATION'
		| 'INTERVIEW_REMINDER'
		| 'INVITATION_TO_SELF_SCHEDULE_UPDATED'
		| 'REQUEST_SELF_RESCHEDULE'
		| 'AUTOMATED_GROUP_INTERVIEW_INVITATION'
		| 'AUTOMATED_GROUP_INTERVIEW_REMINDER'
		| 'AUTOMATED_GROUP_INTERVIEW_CONFIRMATION'
		| 'GROUP_EVENT_CONFIRMATION';
	/** The message definition for channel type. Object (`key`) -> either `EMAIL` or `SMS_WHATSAPP`. `subject` -> subject of the message. `content` -> content of the message. */
	channelContent: Record<
		string,
		SmartRecruitersMessageTemplateContentPublicDtoInput
	>;
	criteriaEnabled?: boolean;
};

export type SmartRecruitersMultipleRemindersInputParamsInput = {
	channel: 'SMS' | 'WHATS_APP' | 'EMAIL';
	advanceTimesInMinutes: Array<number>;
	message?: SmartRecruitersMessageInput;
};

export type SmartRecruitersPublicSelfScheduleRepeatInviteDtoInput = {
	intervalInMinutes?: number;
	count?: number;
};

/** Interviewers' patch request for the blueprint */
export type SmartRecruitersReminderInputExternalDtoInput = {
	/** Communication method for the reminder to be sent. */
	channel: 'SMS' | 'WHATS_APP' | 'LINE_ME' | 'EMAIL';
	/** List of delivery times indicating how many times and how many minutes before the interview the reminder should be sent. */
	advanceTimes?: Array<number> | null;
	/** Language in which the reminder message has been written. */
	language?: string | null;
	message?: SmartRecruitersReminderMessageInputExternalInput;
};

/** Content of the reminder message. Applies only to Sms, Line and Email reminders. WhatsApp reminders uses predefined templates which cannot be customised. */
export type SmartRecruitersReminderMessageInputExternalInput = {
	/** Content of the reminder. */
	content: string;
};

/** List containing interview reminders configuration */
export type SmartRecruitersReminderRequestExternalInput = {
	/** Communication method for the reminder to be sent. */
	channel: 'SMS' | 'WHATS_APP' | 'LINE_ME' | 'EMAIL';
	/** List of delivery times indicating how many times and how many minutes before the interview the reminder should be sent. */
	advanceTimes?: Array<number> | null;
	/** Language in which the reminder message has been written. */
	language?: string | null;
	message?: SmartRecruitersReminderMessageInputExternalInput;
};

/** Repeat invitation configuration update */
export type SmartRecruitersRepeatInputExternalDtoInput = {
	/** Time between invitations resends in minutes. Maximum value is 4320 minutes (3 days). */
	intervalInMinutes?: number;
	/** Number of times that invitation will be sent again. Maximum value is 5. */
	count?: number;
};

export type SmartRecruitersRepeatInvitationInput = {
	/** Time between invitations resends in minutes. Maximum value is 4320 minutes (3 days). */
	intervalInMinutes?: number;
	/** Number of times that invitation will be sent again. Maximum value is 5. */
	count?: number;
};

export type SmartRecruitersResourceRequestInput = {
	name: string;
	email?: string;
};

export type SmartRecruitersReviewsUserIdInput = string;

export type SmartRecruitersReviewsUuidInput = string;

export type SmartRecruitersSalaryRangeInput = {
	min?: number;
	max?: number;
	currency?: string;
};

export type SmartRecruitersScreeningQuestionAnswerInput = {
	id: string;
	records: Array<SmartRecruitersAnswerRecordInput>;
};

export type SmartRecruitersSessionRequestInput = {
	title: string;
	format: string;
	location?: string;
	capacity?: number;
	start: string;
	end: string;
	interviewerIds?: Array<string>;
	resources?: Array<SmartRecruitersResourceRequestInput>;
	notesForInterviewers?: string;
	videoMeetingOrganizerId?: string;
};

/** Sharing and message visibility options */
export type SmartRecruitersShareWithInput = {
	/** List of users to share the message with */
	users?: Array<string>;
	/** List of jobs to share the message with its hiring teams */
	hiringTeamOf?: Array<string>;
	/** Set the message to be visible to everyone in a company */
	everyone?: boolean;
	/** Set the message to be visible to everyone in a company who has access to #-tagged candidate */
	openNote?: boolean;
};

/** Uniform slot setup input, if applicable. */
export type SmartRecruitersSlotItemUniformSetupRequestExternalInput = {
	/** Duration of the interview */
	durationInMinutes: number;
	/** Format of the interview */
	format:
		| 'ONSITE_JOB'
		| 'ONSITE'
		| 'PHONE'
		| 'VIDEO'
		| 'VIDEO_CALENDAR'
		| 'VIDEO_MEETING_ZOOM'
		| 'OTHER';
	/** Location details for the slot, if applicable. */
	location?: string | null;
	/** Zoom host ID for the slot, if applicable. */
	zoomHostId?: string;
	/** Organizer ID for the slot, if applicable. */
	organizerId: string;
};

/** A map of days of the week to lists of varied slot items. */
export type SmartRecruitersSlotItemVariedSetupRequestExternalInput = {
	/** Start time of the slot in hours and minutes, e.g., [18, 0] */
	startTime: Array<number>;
	/** End time of the slot in hours and minutes, e.g., [20, 30] */
	endTime: Array<number>;
	/** Indicates whether to ignore interviewers' availability when scheduling slots. */
	repeatByWeeks?: number;
	/** The maximum number of slots that can be created for this setup. */
	capacity: number;
	/** The duration of each slot in minutes. */
	splitToMinutes: number;
	/** Location type for the slot. */
	format:
		| 'ONSITE_JOB'
		| 'ONSITE'
		| 'PHONE'
		| 'VIDEO'
		| 'VIDEO_CALENDAR'
		| 'VIDEO_MEETING_ZOOM'
		| 'OTHER';
	/** Location details for the slot, if applicable. */
	location?: string;
	/** Zoom host ID for the slot, if applicable. */
	zoomHostId?: string;
	/** Organizer ID for the slot, if applicable. */
	organizerId: string;
};

/** Slot setup view */
export type SmartRecruitersSlotSetupRequestExternalInput = {
	/** Indicates whether to ignore interviewers' availability when scheduling slots. */
	ignoreInterviewersAvailability?: boolean;
	/** A map of days of the week to lists of varied slot items. */
	varied?: Record<
		string,
		Array<SmartRecruitersSlotItemVariedSetupRequestExternalInput>
	>;
	uniform?: SmartRecruitersSlotItemUniformSetupRequestExternalInput;
};

export type SmartRecruitersSmartMessageDtoInput = {
	channel: 'WHATS_APP' | 'SMS' | 'LINE_ME';
	/** Template must be of type REQUEST_SELF_RESCHEDULE for reschedules and INVITATION_TO_SELF_SCHEDULE_UPDATED for self-schedule updates */
	messageTemplateId: string;
};

export type SmartRecruitersSmartonboardUuidInput = string;

/** Sms invitation update */
export type SmartRecruitersSmsInvitationInputExternalInput = {
	/** Invitation content */
	content: string;
	/** Confirmation message */
	confirmationMessage: string;
};

export type SmartRecruitersSourceDetailsInput = {
	sourceTypeId: string;
	sourceSubTypeId?: string;
	sourceId: string;
};

/** Required steps to complete approval */
export type SmartRecruitersStepInputInput = {
	/** The order matters when type is `sequential` */
	approvers?: Array<SmartRecruitersApproverInputInput>;
};

export type SmartRecruitersSystemRoleInput = {
	id: string;
	name?: string;
};

export type SmartRecruitersTextInvitationInput = {
	content: string;
	confirmationMessage: string;
};

export type SmartRecruitersTimeslotInput = {
	id?: SmartRecruitersUuidReadOnlyInput;
	interviewType?: SmartRecruitersInterviewTypeInput;
	title?: string;
	place?: string;
	startsOn: string;
	endsOn: string;
	interviewers: SmartRecruitersInterviewersInput;
	candidateStatus?: SmartRecruitersAttendeeStatusValueInput;
	noShow?: boolean;
};

export type SmartRecruitersTimeslotsInput = Array<SmartRecruitersTimeslotInput>;

export type SmartRecruitersTypeInput = 'sequential' | 'parallel';

/** Uniform slot setup for interviews. This is used when the same slot setup applies to all days of the week. */
export type SmartRecruitersUniformInput = {
	/** duration of the interview */
	durationInMinutes?: number;
	/** format of the interview, e.g., in-person, video, etc. */
	format:
		| 'ONSITE_JOB'
		| 'ONSITE'
		| 'PHONE'
		| 'VIDEO'
		| 'VIDEO_CALENDAR'
		| 'VIDEO_MEETING_ZOOM'
		| 'OTHER';
	/** location of the interview, if applicable */
	location?: string;
	/** ID of the meeting host, if applicable */
	meetingHostId?: string | null;
};

/** Id of a user from User API */
export type SmartRecruitersUserIdInput = string;

export type SmartRecruitersUserIdsInput =
	Array<SmartRecruitersUsersUserIdInput>;

/** Language assigned to user account. Language code, can be two-letter for the standard variant or with additional two letters after a hyphen to identify a specific locale */
export type SmartRecruitersUserLanguageCodeInput =
	| 'bg'
	| 'cs'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'es'
	| 'es-MX'
	| 'fi'
	| 'fr'
	| 'fr-CA'
	| 'hr'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'lt'
	| 'nl'
	| 'no'
	| 'pl'
	| 'pt'
	| 'pt-BR'
	| 'ro'
	| 'ru'
	| 'sk'
	| 'sl'
	| 'sr'
	| 'sv'
	| 'th'
	| 'tr'
	| 'uk'
	| 'vi'
	| 'zh-CN'
	| 'zh-TW'
	| 'ka';

export type SmartRecruitersUsersJSONPatchInput = Array<
	{
		path: SmartRecruitersJsonPointerInput;
	} & SmartRecruitersOneOperationInput
>;

export type SmartRecruitersUsersUserIdInput = string;

export type SmartRecruitersUtmTrackingInput = {
	utmSource: string;
	utmMedium?: string;
	utmCampaign?: string;
	utmTerm?: string;
	utmContent?: string;
};

export type SmartRecruitersUuidInput = string;

export type SmartRecruitersUuidReadOnlyInput = string;

export type SmartRecruitersValidJobStatusInput =
	| 'CREATED'
	| 'SOURCING'
	| 'FILLED'
	| 'INTERVIEW'
	| 'OFFER'
	| 'CANCELLED'
	| 'ON_HOLD';

/** Map of all days of the week to varied slot setups. Each key is a day of the week, and the value is a list of varied slot setup items for that day. days with valid slot setup details should be added */
export type SmartRecruitersVariedItemInput = {
	/** start time for the interview slots. [10,30] for 10:30 AM */
	startTime: Array<number>;
	/** end time for the interview slots. [15,30] for 3:30 PM */
	endTime: Array<number>;
	/** repeat the interview by weeks */
	repeatByWeeks: number;
	/** split the interview into smaller slots, e.g., 30 minutes split into 15-minute slots */
	splitToMinutes: number;
	/** capacity of the interview slots, e.g., how many candidates can be interviewed in this slot */
	capacity: number;
	/** format of the interview, e.g., in-person, video, etc. */
	format:
		| 'ONSITE_JOB'
		| 'ONSITE'
		| 'PHONE'
		| 'VIDEO'
		| 'VIDEO_CALENDAR'
		| 'VIDEO_MEETING_ZOOM'
		| 'OTHER';
	/** location of the interview, if applicable */
	location?: string | null;
	/** ID of the meeting host, if applicable */
	meetingHostId?: string | null;
};

export type SmartRecruitersWebInput = {
	skype?: string;
	linkedIn?: string;
	facebook?: string;
	twitter?: string;
	website?: string;
};

export type SmartRecruitersWebProfileInput = {
	skype?: string;
	linkedin?: string;
	facebook?: string;
	twitter?: string;
	website?: string;
};

/** WhatsApp invitation update */
export type SmartRecruitersWhatsAppInvitationInputExternalInput = {
	/** WhatsApp invitation enabled? */
	enabled: boolean;
};

export type SmartRecruitersWhatsappInvitationInput = {
	enabled?: boolean;
};

/** date in YYYY, YYYY-MM or YYYY-MM-dd format, ex. "2016", "2016-11", "2016-11-29" */
export type SmartRecruitersWhenInput = string;

/** add operation. Value can be any JSON value. */
export type SmartRecruitersAddInput = {
	op?: 'add';
	value: SmartRecruitersAnyValueInput;
};

/** copy operation. "from" is a JSON Pointer. */
export type SmartRecruitersCopyInput = {
	op?: 'copy';
	from: SmartRecruitersJsonPointerInput;
};

export type SmartRecruitersJsonPointerInput = string;

/** move operation. "from" is a JSON Pointer. */
export type SmartRecruitersMoveInput = {
	op?: 'move';
	from: SmartRecruitersJsonPointerInput;
};

export type SmartRecruitersOneOperationInput =
	| SmartRecruitersAddInput
	| SmartRecruitersRemoveInput
	| SmartRecruitersReplaceInput
	| SmartRecruitersMoveInput
	| SmartRecruitersCopyInput
	| SmartRecruitersTestInput;

/** remove operation. Only a path is specified. */
export type SmartRecruitersRemoveInput = {
	op?: 'remove';
};

/** replace operation. Value can be any JSON value. */
export type SmartRecruitersReplaceInput = {
	op?: 'replace';
	value: SmartRecruitersAnyValueInput;
};

/** test operation. Value can be any JSON value. */
export type SmartRecruitersTestInput = {
	op?: 'test';
	value: SmartRecruitersAnyValueInput;
};

export type SmartRecruitersAccessGroupCriteria = {
	include?: Array<
		Record<
			string,
			{
				/** If true, all values are matched. */
				all?: boolean | null;
				/** List of criteria values. */
				values?: Array<string> | null;
			}
		>
	> | null;
};

export type SmartRecruitersAccessGroupPage = {
	nextPageId?: string | null;
	content?: Array<SmartRecruitersSimpleAccessGroup> | null;
};

export type SmartRecruitersAccessGroups = {
	content?: Array<SmartRecruitersUsersAccessGroup> | null;
};

export type SmartRecruitersAction = {
	url?: string | null;
	method?: string | null;
};

export type SmartRecruitersActions = Record<string, SmartRecruitersAction>;

export type SmartRecruitersActivityAssignment = {
	id?: SmartRecruitersSmartonboardUuid | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	isFileUploadRequired?: boolean | null;
	hasSensitiveData?: boolean | null;
	isHighPriority?: boolean | null;
	integrationKey?: string | null;
};

export type SmartRecruitersActivityAssignmentAttachment = {
	id?: SmartRecruitersSmartonboardUuid | null;
	name?: string | null;
	contentType?: string | null;
	actions?: {
		download?: {
			url?: string | null;
			method?: string | null;
		} | null;
	} | null;
};

export type SmartRecruitersActivityAssignmentAttachments = {
	attachmentIds?: Array<SmartRecruitersSmartonboardUuid> | null;
	attachments?: Array<SmartRecruitersActivityAssignmentAttachment> | null;
};

export type SmartRecruitersAiSettings = {
	aiDisclosureLabel?: string | null;
};

export type SmartRecruitersAnswerField = {
	id?: string | null;
	/** Field label shown to candidate - ignore when empty */
	label?: string | null;
	/** Multiple values may be used for example for Multiselect Dropdown question */
	values?: Array<SmartRecruitersAnswerFieldValue> | null;
};

export type SmartRecruitersAnswerFieldValue = {
	/** Value text or value ID - depends on question definition */
	id?: string | null;
	/** Value text shown to candidate */
	label?: string | null;
};

export type SmartRecruitersApiBooleanValue = {
	value?: boolean | null;
};

export type SmartRecruitersApiColumnResponse = {
	entityTypeId?: string | null;
	entityInstanceId?: string | null;
	dataPointId?: string | null;
	dataPointInstanceId?: string | null;
	dataPointInstanceName?: string | null;
	dataPointName?: string | null;
	dataPointType?: string | null;
};

export type SmartRecruitersApiDatePeriod = {
	period?: number | null;
	unit?: string | null;
	fullPeriod?: boolean | null;
};

export type SmartRecruitersApiDateRange = {
	from?: string | null;
	to?: string | null;
};

export type SmartRecruitersApiFilterResponse = {
	column?: SmartRecruitersApiColumnResponse | null;
	dateRange?: SmartRecruitersApiDateRange | null;
	datePeriod?: SmartRecruitersApiDatePeriod | null;
	rowValues?: SmartRecruitersApiRowValues | null;
	booleanValue?: SmartRecruitersApiBooleanValue | null;
};

export type SmartRecruitersApiReportFileDetailsResponse = {
	size?: number | null;
	numberOfRows?: number | null;
};

export type SmartRecruitersApiReportFileResponse = {
	reportFileId?: string | null;
	reportId?: string | null;
	reportFileStatus?: string | null;
	scheduleType?: string | null;
	schedulingDate?: string | null;
	generationDate?: string | null;
	requestorId?: string | null;
	accessGroupId?: string | null;
	systemRoleId?: string | null;
	rowEntityTypeId?: string | null;
	rowEntityInstanceId?: string | null;
	columns?: Array<SmartRecruitersApiColumnResponse> | null;
	filters?: Array<SmartRecruitersApiFilterResponse> | null;
	errorReason?: string | null;
	details?: SmartRecruitersApiReportFileDetailsResponse | null;
};

export type SmartRecruitersApiReportFilesResponse = {
	nextPage?: string | null;
	content?: Array<SmartRecruitersApiReportFileResponse> | null;
};

export type SmartRecruitersApiReportResponse = {
	reportId?: string | null;
	name?: string | null;
	rowEntityTypeId?: string | null;
	rowEntityInstanceId?: string | null;
	columns?: Array<SmartRecruitersApiColumnResponse> | null;
	filters?: Array<SmartRecruitersApiFilterResponse> | null;
	creationDate?: string | null;
	modificationDate?: string | null;
	creatorId?: string | null;
	modifierId?: string | null;
	grantees?: Array<string> | null;
	schedule?: SmartRecruitersApiSchedule | null;
	reportTemplateId?: string | null;
	reportFormats?: Array<string> | null;
	accessGroupId?: string | null;
	systemRoleId?: string | null;
};

export type SmartRecruitersApiReportsResponse = {
	nextPage?: string | null;
	content?: Array<SmartRecruitersApiReportResponse> | null;
};

export type SmartRecruitersApiRowValues = {
	noneValue?: boolean | null;
	values?: Array<string> | null;
};

export type SmartRecruitersApiSchedule = {
	frequency?: string | null;
	activityPeriod?: SmartRecruitersApiDateRange | null;
	schedulingTime?: SmartRecruitersApiTimeRange | null;
};

export type SmartRecruitersApiTime = {
	hour?: number | null;
	minute?: number | null;
};

export type SmartRecruitersApiTimeRange = {
	from?: SmartRecruitersApiTime | null;
	to?: SmartRecruitersApiTime | null;
	zone?: string | null;
};

export type SmartRecruitersApplicantSummary = {
	id?: string | null;
	applicationId?: string | null;
	createdAt?: string | null;
};

export type SmartRecruitersApplication = {
	applicationId?: string | null;
} & SmartRecruitersAssignment &
	SmartRecruitersApplicationUrl;

export type SmartRecruitersApplicationStatusInfo = {
	status?: string | null;
};

/** url property of a retrieved application represents current location of its details. Please be aware that the resource location may change in the future. */
export type SmartRecruitersApplicationUrl = {
	url?: string | null;
};

export type SmartRecruitersApplications =
	Array<SmartRecruitersMessagesApplication>;

export type SmartRecruitersApplyApiResponse = {
	id?: string | null;
	createdOn?: string | null;
	applicationId?: string | null;
};

export type SmartRecruitersApplyConfiguration = {
	questions?: Array<SmartRecruitersScreeningQuestion> | null;
	settings?: SmartRecruitersApplySettings | null;
	privacyPolicies?: Array<SmartRecruitersPrivacyPolicy> | null;
	consentSettings?: SmartRecruitersConsentSettings | null;
	aiSettings?: SmartRecruitersAiSettings | null;
	companyImprintUrl?: string | null;
};

export type SmartRecruitersApplySettings = {
	avatarUploadAvailable?: boolean | null;
	conditionals?: Array<SmartRecruitersConditionalScreeningQuestion> | null;
};

/** Approval request */
export type SmartRecruitersApprovalRequest = {
	id?: SmartRecruitersApprovalRequestId | null;
	subject?: SmartRecruitersSubject | null;
	type?: SmartRecruitersType | null;
	decisionMode?: SmartRecruitersDecisionMode | null;
	/** Status of approval request */
	status?: string | null;
	steps?: Array<SmartRecruitersStep> | null;
};

/** Approval request id */
export type SmartRecruitersApprovalRequestId = string;

/** Approval requests */
export type SmartRecruitersApprovalRequests = {
	content?: Array<SmartRecruitersApprovalRequest> | null;
};

/** Approver */
export type SmartRecruitersApprover = {
	/** Approver id */
	id?: string | null;
	/** Decision status for approver */
	decision?: string | null;
	/** Decision date */
	decidedOn?: string | null;
};

export type SmartRecruitersAssessmentOrder = {
	applicationId?: SmartRecruitersUuid | null;
	orderId?: SmartRecruitersUuid | null;
	assessmentPackageDate?: string | null;
	submissionDate?: string | null;
	assessmentPackageName?: string | null;
	description?: string | null;
	status?: string | null;
	score?: string | null;
	scoreLabel?: string | null;
	summary?: string | null;
	attachments?: Array<SmartRecruitersAssessmentsAttachment> | null;
	assessments?: Array<SmartRecruitersAssessmentResult> | null;
};

export type SmartRecruitersAssessmentOrders =
	Array<SmartRecruitersAssessmentOrder>;

export type SmartRecruitersAssessmentResult = {
	attachments?: Array<SmartRecruitersAssessmentsAttachment> | null;
	name?: string | null;
	status?: string | null;
	score?: string | null;
	scoreLabel?: string | null;
	summary?: string | null;
};

export type SmartRecruitersAssessmentsAttachment = {
	url?: string | null;
};

export type SmartRecruitersAssignedSteps = {
	all?: boolean | null;
	steps?: Array<{
		stage?: string | null;
		step?: string | null;
	}> | null;
};

export type SmartRecruitersAssignment = {
	status?: SmartRecruitersCandidateStatusEnum | null;
	subStatus?: string | null;
	startsOn?: string | null;
	source?: string | null;
	reasonOfRejection?: SmartRecruitersProperty | null;
	reasonOfWithdrawal?: SmartRecruitersProperty | null;
	actions?: {
		sourceDetails?: SmartRecruitersAction | null;
	} | null;
};

export type SmartRecruitersAssignments = {
	activityAssignments?: Array<SmartRecruitersSmartonboardActivityAssignment> | null;
	webFormAssignments?: Array<SmartRecruitersSmartonboardWebFormAssignment> | null;
	fillablePdfFormAssignments?: Array<SmartRecruitersSmartonboardFillablePdfFormAssignment> | null;
};

export type SmartRecruitersAttachments = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersCandidatesAttachment> | null;
};

export type SmartRecruitersAttendeeStatusValue = string;

/** Days of the week (Mo - Su) along with availability slots which define the hours when the user is available for interviews */
export type SmartRecruitersAvailabilitySlotExternalDto = {
	/** Start time of the availability slot in the ISO time format (HH:mm:ss), without time zone */
	start?: string | null;
	/** End time of the availability slot in the ISO time format (HH:mm:ss), without time zone */
	end?: string | null;
};

/** Start and end timestamps which define the specific availability slots for interviews */
export type SmartRecruitersAvailabilitySpecificSlotExternalDto = {
	/** Start timestamp of the availability specific slot in the ISO 8601 date time format (YYYY-MM-DDTHH:MM:SS) */
	start?: string | null;
	/** End timestamp of the availability specific slot in the ISO 8601 date time format (YYYY-MM-DDTHH:MM:SS) */
	end?: string | null;
};

export type SmartRecruitersBaseResult = {
	id?: string | null;
	createdAt?: string | null;
	httpCode?: number | null;
	code?: string | null;
	violationCode?: string | null;
	message?: string | null;
	helpUrl?: string | null;
	target?: string | null;
	resultData?: Array<string> | null;
	violations?: Array<SmartRecruitersViolation> | null;
	genericError?: SmartRecruitersGenericError | null;
	errorRootCause?: SmartRecruitersErrorRootCause | null;
};

export type SmartRecruitersCallbackRequest = {
	status?: SmartRecruitersCallbackRequestStatus | null;
	/** Requests sent before timestamp. Format ISO8601: yyyy-MM-ddTHH:mm:ss.SSSZZ */
	timestamp?: string | null;
	/** details of callback request */
	requestDetails?: {
		/** URL to which callback was sent */
		url?: string | null;
		/** body of the request in the form of stringified JSON. */
		body?: string | null;
		/** headers set for the request */
		headers?: Record<string, SmartRecruitersJsonValue> | null;
	} | null;
};

export type SmartRecruitersCallbackRequestStatus = string;

export type SmartRecruitersCallbackRequests =
	Array<SmartRecruitersCallbackRequest>;

export type SmartRecruitersCallbackUrl = string;

export type SmartRecruitersCandidate = {
	id?: string | null;
	/** true, if the candidate has at least one internal application */
	internal?: boolean | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	createdOn?: string | null;
	updatedOn?: string | null;
	location?: SmartRecruitersCandidateLocation | null;
	averageRating?: number | null;
	tags?: Array<string> | null;
	consent?: {
		status?: SmartRecruitersConsentStatus | null;
	} | null;
	primaryAssignment?: {
		job?: {
			id?: string | null;
			title?: string | null;
			actions?: {
				details?: SmartRecruitersAction | null;
			} | null;
		} | null;
		status?: SmartRecruitersCandidateStatusEnum | null;
		subStatus?: string | null;
	} | null;
	secondaryAssignments?: Array<{
		job?: {
			id?: string | null;
			actions?: {
				details?: SmartRecruitersAction | null;
			} | null;
		} | null;
	}> | null;
	actions?: {
		details?: SmartRecruitersAction | null;
		properties?: SmartRecruitersAction | null;
	} | null;
};

export type SmartRecruitersCandidateAttachmentForJob = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	contentType?: string | null;
	actions?: {
		download?: SmartRecruitersAction | null;
		remove?: SmartRecruitersAction | null;
	} | null;
};

export type SmartRecruitersCandidateAttachmentsForJob = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersCandidateAttachmentForJob> | null;
};

/** This property is deprecated. Use 'timeslot.candidateStatus' instead. */
export type SmartRecruitersCandidateAttendeeStatusValue = string | null;

export type SmartRecruitersCandidateConsentDecisions = {
	decisions?: Array<SmartRecruitersConsentDecision> | null;
	recentPendingRequestCreatedOn?: string | null;
};

export type SmartRecruitersCandidateConsentStatus = {
	/** Available when `status` is `ACQUIRED` */
	date?: string | null;
	status?: SmartRecruitersConsentStatus | null;
};

export type SmartRecruitersCandidateDetails = {
	id?: string | null;
	internal?: boolean | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phoneNumber?: string | null;
	location?: SmartRecruitersCandidateLocation | null;
	web?: SmartRecruitersWebProfile | null;
	createdOn?: string | null;
	updatedOn?: string | null;
	tags?: Array<string> | null;
	averageRating?: number | null;
	education?: Array<SmartRecruitersCandidatesEducation> | null;
	experience?: Array<SmartRecruitersExperience> | null;
	/** Its latest modified application from applications in non final-state. If no applications in non-final state then one in final state with most recent modification date is returned. Inactive(final) states are Lead, Rejected, Transferred, Withdrawn, Hired */
	primaryAssignment?: (SmartRecruitersJob & SmartRecruitersAssignment) | null;
	/** List of assignemnts (applications). Applications are sorted by state (non-final states first) and then by date. First one is excluded and is returned as primaryAssignment. Mentioned date is a date of last modification of an application eg: changed state, change of a source, reapply,… */
	secondaryAssignments?: Array<
		SmartRecruitersJob & SmartRecruitersAssignment
	> | null;
	actions?: {
		properties?: SmartRecruitersAction | null;
		attachments?: SmartRecruitersAction | null;
		consent?: SmartRecruitersAction | null;
		consents?: SmartRecruitersAction | null;
	} | null;
};

export type SmartRecruitersCandidateLocation = {
	country?: string | null;
	countryCode?: string | null;
	regionCode?: string | null;
	region?: string | null;
	city?: string | null;
	lat?: number | null;
	lng?: number | null;
};

export type SmartRecruitersCandidateProperties = {
	content?: Array<SmartRecruitersCandidateProperty> | null;
};

export type SmartRecruitersCandidateProperty = {
	id?: string | null;
	key?: string | null;
	label?: string | null;
	type?: SmartRecruitersCandidatePropertyType | null;
	value?:
		| (
				| string
				| boolean
				| number
				| Array<string>
				| {
						code?: string | null;
						value?: number | null;
				  }
		  )
		| null;
	/** Label of selected option for SINGLE_SELECT field type. Deprecated - use 'selectedValueLabels' field instead. */
	valueLabel?: string | null;
	/** Selected values with their labels for selection field types. */
	selectedValueLabels?: Array<{
		/** Value id */
		id?: string | null;
		/** Value label */
		label?: string | null;
		/** Stable external identifier assigned by the source system (e.g. SuccessFactors), used to correlate values across system boundaries. Read-only — not modifiable through SmartRecruiters. */
		externalCode?: string | null;
	}> | null;
	actions?: {
		configuration?: SmartRecruitersAction | null;
	} | null;
};

export type SmartRecruitersCandidatePropertyAvailability = {
	toUsers?: string | null;
	context?: Array<string> | null;
	forOrgFields?: Array<SmartRecruitersCandidatePropertyFilter> | null;
};

export type SmartRecruitersCandidatePropertyDefinition = {
	id?: string | null;
	key?: string | null;
	label?: string | null;
	type?: SmartRecruitersCandidatePropertyType | null;
	availability?: SmartRecruitersCandidatePropertyAvailability | null;
	reference?: SmartRecruitersCrossSystemDataReference | null;
	actions?: SmartRecruitersActions | null;
};

export type SmartRecruitersCandidatePropertyDefinitionList = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersCandidatePropertyDefinition> | null;
};

export type SmartRecruitersCandidatePropertyFilter = {
	id?: string | null;
	values?: SmartRecruitersCandidatePropertyFilterValues | null;
	actions?: SmartRecruitersActions | null;
};

export type SmartRecruitersCandidatePropertyFilterValues = {
	all?: boolean | null;
	content?: Array<string> | null;
};

/** Type of a candidate property. **[ALPHA]** `MULTI_SELECT` is available to a limited set of customers under early access. */
export type SmartRecruitersCandidatePropertyType = string;

export type SmartRecruitersCandidatePropertyValueLabel = {
	label?: string | null;
};

export type SmartRecruitersCandidatePropertyValueList = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersCandidatePropertyValueView> | null;
};

export type SmartRecruitersCandidatePropertyValueView =
	SmartRecruitersConfigurationCandidatePropertyValue & {
		/** Stable external identifier assigned by the source system (e.g. SuccessFactors), used to correlate values across system boundaries. Read-only — not modifiable through SmartRecruiters. */
		externalCode?: string | null;
	};

export type SmartRecruitersCandidateStatusEnum = string;

export type SmartRecruitersCandidateStatusHistoryList = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersCandidateStatusHistoryListElem> | null;
};

export type SmartRecruitersCandidateStatusHistoryListElem = {
	changedOn?: string | null;
	status?: SmartRecruitersCandidateStatusEnum | null;
	subStatus?: string | null;
	actions?: SmartRecruitersActions | null;
};

export type SmartRecruitersCandidateTags = {
	tags?: Array<string> | null;
};

export type SmartRecruitersCandidates = {
	limit?: number | null;
	nextPageId?: string | null;
	totalFound?: number | null;
	content?: Array<SmartRecruitersCandidate> | null;
};

export type SmartRecruitersCandidatesAnswerRecord = {
	/** Multiple fields may be used for example for questions (Preferred Work Shifts, Languages, EEO, Currency) */
	fields?: Array<SmartRecruitersAnswerField> | null;
};

export type SmartRecruitersCandidatesAttachment = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	contentType?: string | null;
	actions?: {
		download?: SmartRecruitersAction | null;
	} | null;
};

export type SmartRecruitersCandidatesCandidateDetails = {
	id?: string | null;
	internal?: boolean | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phoneNumber?: string | null;
	location?: SmartRecruitersCandidateLocation | null;
	web?: SmartRecruitersWebProfile | null;
	createdOn?: string | null;
	updatedOn?: string | null;
	tags?: Array<string> | null;
	averageRating?: number | null;
	education?: Array<SmartRecruitersCandidatesEducation> | null;
	experience?: Array<SmartRecruitersExperience> | null;
	/** Its latest modified application from applications in non final-state. If no applications in non-final state then one in final state with most recent modification date is returned. Inactive(final) states are Lead, Rejected, Transferred, Withdrawn, Hired */
	primaryAssignment?: (SmartRecruitersJob & SmartRecruitersAssignment) | null;
	/** List of assignemnts (applications). Applications are sorted by state (non-final states first) and then by date. First one is excluded and is returned as primaryAssignment. Mentioned date is a date of last modification of an application eg: changed state, change of a source, reapply,… */
	secondaryAssignments?: Array<
		SmartRecruitersJob & SmartRecruitersAssignment
	> | null;
	actions?: {
		properties?: SmartRecruitersAction | null;
		attachments?: SmartRecruitersAction | null;
		consent?: SmartRecruitersAction | null;
		consents?: SmartRecruitersAction | null;
	} | null;
};

export type SmartRecruitersCandidatesEducation = {
	institution?: string | null;
	degree?: string | null;
	major?: string | null;
	current?: boolean | null;
	location?: string | null;
	startDate?: SmartRecruitersWhen | null;
	endDate?: SmartRecruitersWhen | null;
	description?: string | null;
};

export type SmartRecruitersCareerSiteConfiguration = {
	/** Unique identifier for the career site configuration. */
	id?: string | null;
	/** Name of a career site configuration. */
	name?: string | null;
	/** Path to a career site. */
	path?: string | null;
	/** Language of the career site. */
	language?: string | null;
	/** Whether the career site is published. */
	published?: boolean | null;
	/** Indicator whether career site uses custom url. */
	useCustomSiteUrl?: boolean | null;
	/** Custom URL for the career site, if applicable. */
	customSiteUrl?: string | null;
};

export type SmartRecruitersCareerSiteConfigurationDetails = {
	/** Unique identifier for the career site configuration. */
	id?: string | null;
	/** Path to a career site. */
	path?: string | null;
	/** Name of the career site. */
	name?: string | null;
	/** Whether the career site is published. */
	published?: boolean | null;
	jobs?: {
		/** Title for the jobs section */
		title?: string | null;
		filters?: {
			/** Jobs from given cities are displayed on this career page */
			location?: Array<string> | null;
			/** Jobs with those type of employments are displayed on this career page */
			typeOfEmploymentIds?: Array<string> | null;
			/** Jobs with those experience levels are displayed on this career page */
			experienceLevelIds?: Array<string> | null;
			/** Jobs with those languages are displayed on this career page */
			language?: Array<string> | null;
			/** Jobs with those custom fields are displayed on this career page */
			customFields?: Record<string, Array<string>> | null;
		} | null;
		/** Whether filters are active */
		filtersActive?: boolean | null;
	} | null;
	/** Language of the career site. */
	language?: string | null;
	/** Indicator whether career site uses custom url. */
	useCustomSiteUrl?: boolean | null;
	/** Custom URL for the career site, if applicable. */
	customSiteUrl?: string | null;
};

export type SmartRecruitersCareerSitesConfigurationPage = {
	nextPageId?: string | null;
	content?: Array<SmartRecruitersCareerSiteConfiguration> | null;
};

export type SmartRecruitersComment = {
	content?: string | null;
	authorId?: string | null;
	createdOn?: string | null;
};

export type SmartRecruitersComments = {
	content?: Array<SmartRecruitersComment> | null;
};

export type SmartRecruitersCompany = {
	identifier?: string | null;
	name?: string | null;
};

export type SmartRecruitersCompanyConfiguration = {
	/** Identifier of a company. */
	identifier?: string | null;
	/** Company name. */
	name?: string | null;
	location?: SmartRecruitersConfigurationLocation | null;
	/** URL to company website. */
	website?: string | null;
	industry?: SmartRecruitersIndustry | null;
	/** URL to company logo. */
	logo?: string | null;
	/** Flag classifying trust/abuse risk. */
	spamStatus?: string | null;
};

export type SmartRecruitersCompensation = {
	min?: number | null;
	max?: number | null;
	currency?: string | null;
	/** The time period to which the proposed min and max compensation values apply */
	period?: string | null;
};

export type SmartRecruitersConditionalScreeningQuestion = {
	parentQuestionId?: string | null;
	fieldId?: string | null;
	valueIds?: Array<string> | null;
	conditionalQuestions?: Array<string> | null;
};

export type SmartRecruitersConfigurationCandidatePropertyValue = {
	id?: string | null;
} & SmartRecruitersCandidatePropertyValueLabel;

export type SmartRecruitersConfigurationCandidatePropertyValueView =
	SmartRecruitersConfigurationCandidatePropertyValue & {
		/** Stable external identifier assigned by the source system (e.g. SuccessFactors), used to correlate values across system boundaries. Read-only — not modifiable through SmartRecruiters. */
		externalCode?: string | null;
	};

/** Company location including geolocation. */
export type SmartRecruitersConfigurationLocation = {
	country?: string | null;
	countryCode?: string | null;
	regionCode?: string | null;
	region?: string | null;
	city?: string | null;
	address?: string | null;
	postalCode?: string | null;
	longitude?: string | null;
	latitude?: string | null;
};

export type SmartRecruitersConsentDecision = {
	status?: SmartRecruitersConsentDecisionStatus | null;
	scope?: SmartRecruitersConsentScope | null;
	/** present when candidate has made a consent decision (i.e. `status` is `acquired` or `declined`) */
	decidedOn?: string | null;
};

/** * **acquired** - a candidate has decided to provide a consent * **declined** - a candidate has decided to decline a consent * **required** - a candidate has not made any decision yet, */
export type SmartRecruitersConsentDecisionStatus = string;

export type SmartRecruitersConsentRequestScheduled = {
	status?: number | null;
	body?: {
		location?: string | null;
	} | null;
};

export type SmartRecruitersConsentRequestUnavailable = {
	status?: number | null;
	body?: boolean | null;
};

export type SmartRecruitersConsentRequestsResults = {
	results?: Array<
		| SmartRecruitersConsentRequestScheduled
		| SmartRecruitersConsentRequestUnavailable
	> | null;
};

/** Available when company uses single consent approach: * **Single** - a single consent to company privacy policy for all scopes Available when company uses separated consent approach: * **SmartRecruit** - indicates reading and understanding or accepting company privacy policy for job applications,… */
export type SmartRecruitersConsentScope = string;

export type SmartRecruitersConsentScopeDetails = {
	scope?: string | null;
	required?: boolean | null;
	label?: string | null;
	customScopeId?: string | null;
};

export type SmartRecruitersConsentSettings = {
	noPolicyDescription?: string | null;
	scopes?: Array<SmartRecruitersConsentScopeDetails> | null;
};

/** * **REQUIRED** - no request for consent yet, * **PENDING** - consent requested, * **ACQUIRED** - consent provided by a candidate */
export type SmartRecruitersConsentStatus = string;

/** Represents the consent status view for a job application, including all consent decisions and pending requests. */
export type SmartRecruitersConsentView = {
	/** List of consent decisions for different scopes */
	decisions?: Array<SmartRecruitersJobApplicationsConsentDecision> | null;
	/** The creation date of the most recent pending consent request, if any */
	recentPendingRequestCreatedOn?: string | null;
};

export type SmartRecruitersContext = {
	applications?: SmartRecruitersApplications | null;
};

export type SmartRecruitersCreator = {
	name?: string | null;
};

export type SmartRecruitersCriteriaPublicDto = {
	id?: string | null;
	active?: boolean | null;
	companyId?: string | null;
	refId?: string | null;
	refType?: string | null;
	createDate?: string | null;
	include?: Array<
		Record<string, SmartRecruitersCriterionValuesPublicDto>
	> | null;
};

export type SmartRecruitersCriterionValuesPublicDto = {
	all?: boolean | null;
	values?: Array<string> | null;
};

/** Reference to an external source system. Read-only — not modifiable through SmartRecruiters. */
export type SmartRecruitersCrossSystemDataReference = {
	/** Type of the external entity (e.g. "picklist"). */
	type?: string | null;
	/** Code of the external entity (e.g. "ecPhoneType"). */
	code?: string | null;
};

export type SmartRecruitersCustomField = {
	fieldId?: string | null;
	fieldLabel?: string | null;
	valueId?: string | null;
	valueLabel?: string | null;
};

export type SmartRecruitersCustomScopeResponse = {
	id?: string | null;
	countryCode?: string | null;
	status?: string | null;
	name?: string | null;
	checkboxRequired?: boolean | null;
	translations?: Array<SmartRecruitersCustomScopeTranslation> | null;
};

export type SmartRecruitersCustomScopeTranslation = {
	language?: string | null;
	label?: string | null;
};

export type SmartRecruitersDecisionMode = string;

export type SmartRecruitersDepartment = {
	id?: string | null;
	label?: string | null;
	description?: string | null;
	archived?: boolean | null;
};

export type SmartRecruitersDepartments = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersDepartment> | null;
};

export type SmartRecruitersDependentJobProperties = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersDependentJobProperty> | null;
};

export type SmartRecruitersDependentJobProperty = {
	id?: string | null;
	label?: string | null;
	key?: string | null;
};

export type SmartRecruitersDependentJobPropertyValue =
	SmartRecruitersIdentifiable &
		SmartRecruitersLabeled & {
			/** Stable external identifier assigned by the source system (e.g. SuccessFactors), used to correlate values across system boundaries. Read-only — not modifiable through SmartRecruiters. */
			externalCode?: string | null;
		};

export type SmartRecruitersDependentJobPropertyValues = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersDependentJobPropertyValue> | null;
};

export type SmartRecruitersDependentJobPropertyValuesRelation = {
	parent?: SmartRecruitersRelationJobPropertyValue | null;
	values?: Array<SmartRecruitersRelationJobPropertyValue> | null;
};

export type SmartRecruitersDependentJobPropertyValuesRelations = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersDependentJobPropertyValuesRelation> | null;
};

export type SmartRecruitersEmailInvitation = {
	subject?: string | null;
	content?: string | null;
	bccEmployeeIds?: Array<string> | null;
};

/** Email invitation */
export type SmartRecruitersEmailInvitationExternal = {
	/** Email subject */
	subject?: string | null;
	/** Email content */
	content?: string | null;
	/** List of employees who will receive a copy of this invitation */
	bccEmployeeIds?: Array<string> | null;
};

export type SmartRecruitersEmployeeAttendee = {
	id?: string | null;
	employeeId?: string | null;
	status?: string | null;
};

/** List of employee notification preference views */
export type SmartRecruitersEmployeePreferenceViewExternal = {
	/** Type of notification */
	notificationType?: string | null;
	/** Hiring team role */
	hiringTeamRole?: string | null;
	/** Notification channel */
	notificationChannel?: string | null;
	/** Whether notification is enabled */
	enabled?: boolean | null;
};

export type SmartRecruitersEmployeePreferenceWithIdExternal = {
	/** Unique identifier of the preference */
	id?: string | null;
	/** Hiring team role */
	hiringTeamRole?: string | null;
	/** Type of notification */
	notificationType?: string | null;
	/** Whether notification is enabled */
	enabled?: boolean | null;
};

export type SmartRecruitersEmployeePreferencesViewExternal = {
	/** List of employee notification preference views */
	preferences?: Array<SmartRecruitersEmployeePreferenceViewExternal> | null;
};

export type SmartRecruitersErrorRootCause = {
	httpCode?: number | null;
	applicationName?: string | null;
};

export type SmartRecruitersEvent = {
	/** Unique identifier of the event */
	id?: string | null;
	/** Name of the event */
	eventName?: string | null;
	/** Timestamp when _the thing_ represented by the event actually happened */
	eventDate?: string | null;
	/** Type of the author who generated the event */
	authorType?: string | null;
	/** Unique identifier of the author */
	authorId?: string | null;
	/** Type of the entity that the event is related to */
	entityType?: string | null;
	/** Unique identifier of the entity that the event is related to */
	entityId?: string | null;
	/** Additional context of event */
	context?: SmartRecruitersEventContext | null;
};

export type SmartRecruitersEventContext = {
	/** Identifies events that belong to the same logical operation. Used to merge partitioned JOB_PROPERTY_UPDATED_VALUES_PARTITIONED events when multiple are emitted. */
	aggregationId?: string | null;
	authenticationType?: string | null;
	currentRole?: SmartRecruitersUserRole | null;
	previousRole?: SmartRecruitersUserRole | null;
	officeName?: string | null;
	previousEnableWebSso?: boolean | null;
	currentEnableWebSso?: boolean | null;
	currentCertificateFingerprint?: string | null;
	previousCertificateFingerprint?: string | null;
	currentIdentityProviderUrl?: string | null;
	previousIdentityProviderUrl?: string | null;
	currentNameIDFormat?: string | null;
	previousNameIDFormat?: string | null;
	currentEnableStrictReplayAttackProtection?: boolean | null;
	previousEnableStrictReplayAttackProtection?: boolean | null;
	/** MFA factor type */
	factorType?: string | null;
	/** MFA mode for company configuration */
	mode?: string | null;
};

export type SmartRecruitersEventDetails = {
	id?: string | null;
	type?: string | null;
	title?: string | null;
	eventHiringState?: SmartRecruitersEventHiringState | null;
	hiringState?: string | null;
	recruitmentStep?: string | null;
	sessions?: Array<SmartRecruitersSessionSummary> | null;
	advanceTimeMinutes?: number | null;
	invitations?: SmartRecruitersInvitation | null;
	reminders?: Array<SmartRecruitersEventReminderView> | null;
	jobId?: string | null;
	timezone?: string | null;
	createdAt?: string | null;
	creatorId?: string | null;
	cancelled?: boolean | null;
};

export type SmartRecruitersEventDetailsResponse = {
	id?: string | null;
	type?: string | null;
	title?: string | null;
	eventHiringState?: SmartRecruitersEventHiringState | null;
	recruitmentStep?: string | null;
	sessions?: Array<SmartRecruitersSessionDetails> | null;
	advanceTimeMinutes?: number | null;
	invitations?: SmartRecruitersInvitation | null;
	jobId?: string | null;
	timezone?: string | null;
	createdAt?: string | null;
	creatorId?: string | null;
	cancelled?: boolean | null;
};

export type SmartRecruitersEventHiringState = {
	stage?: string | null;
	step?: string | null;
};

export type SmartRecruitersEventName = string;

export type SmartRecruitersEventReminderView = {
	advanceTimesInMinutes?: Array<number> | null;
	channel?: string | null;
	message?: SmartRecruitersMessageDataView | null;
};

export type SmartRecruitersEvents = {
	/** Unique identifier for the next page of events */
	nextPageId?: string | null;
	/** Number of audit events that were requested */
	limit?: number | null;
	content?: Array<SmartRecruitersEvent> | null;
};

export type SmartRecruitersExperience = {
	title?: string | null;
	company?: string | null;
	current?: boolean | null;
	startDate?: SmartRecruitersWhen | null;
	endDate?: SmartRecruitersWhen | null;
	location?: string | null;
	description?: string | null;
};

export type SmartRecruitersExperienceLevel = {
	id?: string | null;
	name?: string | null;
};

export type SmartRecruitersFieldDetails = {
	/** Key of the merge field used in the offer document template. */
	mergeFieldKey?: string | null;
	/** Key of the underlying property. */
	key?: string | null;
	/** Identifier of the underlying property definition, null for ad hoc properties. */
	id?: string | null;
	/** Origin of the property. */
	origin?: string | null;
	value?: SmartRecruitersFieldDetailsValue | null;
};

export type SmartRecruitersFieldDetailsValue = {
	/** Identifier of the selected value, applicable to select-type properties. */
	id?: string | null;
	/** Human-readable label of the value. */
	label?: string | null;
	/** External code of the selected value, if defined. */
	externalCode?: string | null;
};

export type SmartRecruitersFieldValue = {
	id?: string | null;
	label?: string | null;
};

export type SmartRecruitersFillablePdfFormAssignment = {
	id?: SmartRecruitersSmartonboardUuid | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	hasSensitiveData?: boolean | null;
	isHighPriority?: boolean | null;
	fileName?: string | null;
	integrationKey?: string | null;
};

export type SmartRecruitersFunction = {
	id?: string | null;
	label?: string | null;
};

export type SmartRecruitersGenericError = {
	uid?: string | null;
	exposed?: boolean | null;
	errorCode?: string | null;
	errorContext?: Record<string, string> | null;
};

/** List of global notification preference views */
export type SmartRecruitersGlobalPreferenceViewExternal = {
	/** Type of notification */
	notificationType?: string | null;
	/** Hiring team role */
	hiringTeamRole?: string | null;
	/** Notification channel */
	notificationChannel?: string | null;
	/** Whether notification is enabled */
	enabled?: boolean | null;
};

export type SmartRecruitersGlobalPreferencesViewExternal = {
	/** List of global notification preference views */
	preferences?: Array<SmartRecruitersGlobalPreferenceViewExternal> | null;
};

export type SmartRecruitersHeadcountUpdateAccepted = {
	status?: string | null;
};

export type SmartRecruitersHiringProcess = {
	id?: string | null;
	name?: string | null;
	active?: boolean | null;
	subStatuses?: {
		IN_REVIEW?: Array<string> | null;
		INTERVIEW?: Array<string> | null;
		OFFERED?: Array<string> | null;
	} | null;
	hiringProcessVisibility?: Array<{
		hiringTeamRoleId?: string | null;
		hiringProcessStage?: string | null;
		hiringProcessStepKey?: string | null;
	}> | null;
};

export type SmartRecruitersHiringProcesses = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersHiringProcess> | null;
};

/** Hiring state details with stage and step information */
export type SmartRecruitersHiringStateExternal = {
	hiringStage?: string | null;
	hiringStep?: string | null;
	hiringStepName?: string | null;
	custom?: boolean | null;
};

/** List of hiring state job interview blueprints */
export type SmartRecruitersHiringStateJobLevelInterviewTemplate = {
	hiringState?: SmartRecruitersHiringStateExternal | null;
	blueprint?: SmartRecruitersJobLevelInterviewTemplateExternal | null;
	/** Set of application IDs associated with the job interview blueprint */
	applicationIds?: Array<string> | null;
};

export type SmartRecruitersHiringTeamMember = SmartRecruitersIdentifiable & {
	role?: (SmartRecruitersHiringTeamMemberRole | string) | null;
};

export type SmartRecruitersHiringTeamMemberResponse =
	SmartRecruitersHiringTeamMember & {
		actions?: {
			details?: SmartRecruitersJobsAction | null;
		} | null;
	};

export type SmartRecruitersHiringTeamMemberRole = string;

export type SmartRecruitersHiringTeamMembers = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersJobsHiringTeamMemberResponse> | null;
};

export type SmartRecruitersIdentifiable = {
	id?: string | null;
};

export type SmartRecruitersIdentifiedAccessGroup = {
	/** Identifier of an access group. */
	id?: string | null;
	/** Name of an access group. */
	name?: string | null;
	/** Description of an access group. */
	description?: string | null;
	criteria?: SmartRecruitersAccessGroupCriteria | null;
};

/** Company industry information. */
export type SmartRecruitersIndustry = {
	id?: string | null;
	label?: string | null;
};

export type SmartRecruitersInterview = {
	id?: SmartRecruitersUuidReadOnly | null;
	candidate?: SmartRecruitersInterviewsCandidate | null;
	jobId?: SmartRecruitersUuid | null;
	/** Address, video link, phone number, etc. vary based on the locationType */
	location?: string | null;
	/** Type of the location field: * **ONSITE_JOB**: Interview at the job's physical location * **ONSITE**: Interview at any physical location (not necessarily the job site) * **PHONE**: Phone number * **VIDEO**: Generic video meeting link * **VIDEO_CALENDAR**: Video meeting link scheduled through… */
	locationType?: string | null;
	organizerId?: SmartRecruitersUserId | null;
	/** Name of the timezone as described in TZ database */
	timezone?: string | null;
	timeslots?: SmartRecruitersTimeslots | null;
	/** If not set it defaults to current time */
	createdOn?: string | null;
	refUrl?: string | null;
	refId?: string | null;
	source?: string | null;
};

export type SmartRecruitersInterviewTemplate = {
	/** Template id */
	templateId?: string | null;
	/** Template name */
	templateName?: string | null;
	templateType?: string | null;
	/** Preferred hiring stage to which the template applies */
	hiringStage?: string | null;
	/** Preferred hiring step to which the template applies */
	hiringStep?: string | null;
	customHiringStep?: boolean | null;
	isDefault?: boolean | null;
	durationInMinutes?: number | null;
	format?: string | null;
};

export type SmartRecruitersInterviewTemplateDetails = {
	/** Template id */
	templateId?: string | null;
	/** Template name */
	templateName?: string | null;
	/** Template type */
	templateType?: string | null;
	/** Preferred hiring stage to which the template applies */
	hiringStage?: string | null;
	/** Preferred hiring step to which the template applies */
	hiringStep?: string | null;
	/** Custom Hiring step */
	customHiringStep?: boolean | null;
	/** Flag indicating whether the interview invitation is private */
	privateInterview?: boolean | null;
	/** Required number of interviewers for given hiring team roles */
	hiringTeamRoleToInterviewerCount?: Record<string, number> | null;
	/** List containing interview invitations */
	invitations?: Array<SmartRecruitersInvitationExternal> | null;
	/** List containing interview reminders */
	reminders?: Array<SmartRecruitersReminderExternal> | null;
	slotSetup?: SmartRecruitersSlotSetupExternal | null;
	/** Flag indicating whether the template is one of the predefined ones */
	isDefault?: boolean | null;
};

export type SmartRecruitersInterviewType = string;

export type SmartRecruitersInterviewTypes = Array<SmartRecruitersInterviewType>;

export type SmartRecruitersInterviewer = {
	id?: SmartRecruitersUserId | null;
	status?: SmartRecruitersAttendeeStatusValue | null;
};

export type SmartRecruitersInterviewerAttendee = {
	id?: string | null;
	employeeId?: string | null;
	status?: string | null;
};

export type SmartRecruitersInterviewers = Array<SmartRecruitersInterviewer>;

export type SmartRecruitersInterviewsCandidate = {
	id?: SmartRecruitersUuid | null;
	status?: SmartRecruitersCandidateAttendeeStatusValue | null;
};

export type SmartRecruitersInterviewsInterview = {
	id?: SmartRecruitersUuidReadOnly | null;
	candidate?: SmartRecruitersInterviewsCandidate | null;
	jobId?: SmartRecruitersUuid | null;
	/** Address, video link, phone number, etc. vary based on the locationType */
	location?: string | null;
	/** Type of the location field: * **ONSITE_JOB**: Interview at the job's physical location * **ONSITE**: Interview at any physical location (not necessarily the job site) * **PHONE**: Phone number * **VIDEO**: Generic video meeting link * **VIDEO_CALENDAR**: Video meeting link scheduled through… */
	locationType?: string | null;
	organizerId?: SmartRecruitersUserId | null;
	/** Name of the timezone as described in TZ database */
	timezone?: string | null;
	timeslots?: SmartRecruitersTimeslots | null;
	/** If not set it defaults to current time */
	createdOn?: string | null;
	refUrl?: string | null;
	refId?: string | null;
	source?: string | null;
};

export type SmartRecruitersInterviewsList = {
	content?: Array<SmartRecruitersInterviewsInterview> | null;
};

export type SmartRecruitersInvitation = {
	email?: SmartRecruitersEmailInvitation | null;
	sms?: SmartRecruitersTextInvitation | null;
	whatsApp?: SmartRecruitersWhatsappInvitation | null;
	line?: SmartRecruitersTextInvitation | null;
	repeat?: SmartRecruitersRepeatInvitation | null;
};

/** List containing interview invitations */
export type SmartRecruitersInvitationExternal = {
	email?: SmartRecruitersEmailInvitationExternal | null;
	sms?: SmartRecruitersSmsInvitationExternal | null;
	whatsApp?: SmartRecruitersWhatsAppInvitationExternal | null;
	line?: SmartRecruitersLineInvitationExternal | null;
	/** The language the invitation will be translated into */
	language?: string | null;
	repeat?: SmartRecruitersRepeatExternalDto | null;
};

export type SmartRecruitersJob = {
	job?: {
		id?: string | null;
		title?: string | null;
		actions?: {
			details?: SmartRecruitersAction | null;
			positionDetails?: SmartRecruitersAction | null;
		} | null;
	} | null;
};

export type SmartRecruitersJobAdFieldConfig = {
	/** Whether this job ad field is mandatory or optional. */
	requirement?: string | null;
};

export type SmartRecruitersJobAdFieldConfiguration = {
	/** Identifier of the company this configuration belongs to. */
	companyId?: string | null;
	/** Map of stable job ad field identifiers to their configuration. The set of available fields depends on the company's enabled features. */
	fields?: Record<string, SmartRecruitersJobAdFieldConfig> | null;
	/** Unix timestamp in milliseconds of the last explicit update. Null when the configuration has never been explicitly set, which represents the default state. */
	updatedAt?: number | null;
};

export type SmartRecruitersJobAdItem = {
	id?: string | null;
	title?: string | null;
	language?: SmartRecruitersLanguage | null;
	location?: SmartRecruitersJobsLocation | null;
	compensation?: SmartRecruitersCompensation | null;
	jobAd?: SmartRecruitersJobAdSections | null;
	createdOn?: string | null;
	updatedOn?: string | null;
	applyUrl?: string | null;
	postingStatus?: string | null;
	default?: boolean | null;
	actions?: {
		postings?: SmartRecruitersJobsAction | null;
	} | null;
	creator?: SmartRecruitersIdentifiable | null;
	visibility?: string | null;
};

export type SmartRecruitersJobAdPublicationScheduled = {
	postingStatus?: string | null;
};

export type SmartRecruitersJobAdRequest = {
	sections?: SmartRecruitersJobAdSections | null;
	language?: SmartRecruitersLanguage | null;
};

export type SmartRecruitersJobAdSection = {
	title?: string | null;
	text?: string | null;
};

export type SmartRecruitersJobAdSections = {
	companyDescription?: SmartRecruitersJobAdSection | null;
	jobDescription?: SmartRecruitersJobAdSection | null;
	qualifications?: SmartRecruitersJobAdSection | null;
	additionalInformation?: SmartRecruitersJobAdSection | null;
	videos?: SmartRecruitersJobAdVideos | null;
};

export type SmartRecruitersJobAdUnpublishScheduled = {
	unpostingStatus?: string | null;
};

export type SmartRecruitersJobAdVideos = {
	urls?: Array<string> | null;
};

export type SmartRecruitersJobAdVideosSection = {
	title?: string | null;
	urls?: Array<string> | null;
};

export type SmartRecruitersJobAds = Array<SmartRecruitersJobAdItem>;

export type SmartRecruitersJobApplication = {
	status?: SmartRecruitersJobApplicationStatus | null;
	subStatus?: string | null;
	sourceIdentifier?: SmartRecruitersJobApplicationsUuid | null;
	createDate?: string | null;
	profileId?: SmartRecruitersJobApplicationsUuid | null;
	jobId?: SmartRecruitersJobApplicationsUuid | null;
};

export type SmartRecruitersJobApplicationStatus = string;

export type SmartRecruitersJobApplicationsConsentDecision = {
	status?: SmartRecruitersConsentDecisionStatus | null;
	scope?: SmartRecruitersJobApplicationsConsentScope | null;
	/** Present when candidate has made a consent decision (i.e. `status` is `acquired` or `declined`) */
	decidedOn?: string | null;
};

/** Available when company uses single consent approach: * **Single** - a single consent to company privacy notice for all scopes Available when company uses separated consent approach: * **SmartRecruit** - indicates reading and understanding or accepting company privacy notice for job application,… */
export type SmartRecruitersJobApplicationsConsentScope = string;

export type SmartRecruitersJobApplicationsUuid = string;

export type SmartRecruitersJobApproval = {
	approvalRequestId?: string | null;
	positions?: Array<SmartRecruitersJobApprovalPosition> | null;
	salaryRange?: SmartRecruitersSalaryRange | null;
};

export type SmartRecruitersJobApprovalPosition = {
	id?: string | null;
	positionId?: string | null;
	type?: string | null;
	incumbentName?: string | null;
	positionOpenDate?: string | null;
	targetStartDate?: string | null;
	status?: string | null;
};

export type SmartRecruitersJobCriterion = {
	name?: string | null;
	description?: string | null;
	questions?: Array<SmartRecruitersQuestion> | null;
	assignedSteps?: SmartRecruitersAssignedSteps | null;
};

export type SmartRecruitersJobDetails = SmartRecruitersJobsJob & {
	targetHiringDate?: string | null;
	/** ID of hiring process associated with this job */
	hiringProcessId?: string | null;
	industry?: SmartRecruitersProperty | null;
	function?: SmartRecruitersProperty | null;
	typeOfEmployment?: SmartRecruitersProperty | null;
	experienceLevel?: SmartRecruitersProperty | null;
	eeoCategory?: SmartRecruitersProperty | null;
	template?: boolean | null;
	creator?: SmartRecruitersUserIdentity | null;
	compensation?: SmartRecruitersCompensation | null;
	jobAd?: SmartRecruitersJobAdRequest | null;
	properties?: Array<SmartRecruitersJobProperty> | null;
	actions?: {
		hiringTeam?: SmartRecruitersJobsAction | null;
		publications?: SmartRecruitersJobsAction | null;
		positions?: SmartRecruitersJobsAction | null;
		applyOnWeb?: SmartRecruitersJobsAction | null;
		details?: SmartRecruitersJobsAction | null;
	} | null;
};

/** Represents a simplified version of a job interview blueprint with its associated template type and hiring team roles */
export type SmartRecruitersJobInterviewBlueprintSimpleExternal = {
	/** Unique identifier for the interview blueprint */
	id?: string | null;
	/** Type of the interview template, indicating whether it is internal or external */
	templateType?: string | null;
	/** Name of the interview template */
	templateName?: string | null;
	/** Map of hiring team roles to their respective interviewers */
	hiringTeamRoleToInterviewers?: Record<string, Array<string>> | null;
	/** Map of hiring team roles to the count of interviewers assigned to each role */
	hiringTeamRoleToInterviewerCount?: Record<string, number> | null;
};

/** Represents a stage in the job hiring process with its associated steps */
export type SmartRecruitersJobInterviewBlueprintsForStage = {
	/** The name of the hiring stage */
	stage?: string | null;
	/** List of steps associated with this hiring stage */
	steps?: Array<SmartRecruitersJobInterviewBlueprintsForStep> | null;
};

/** Represents a step in the job hiring process with its associated scheduling template */
export type SmartRecruitersJobInterviewBlueprintsForStep = {
	/** Unique identifier for the hiring step */
	key?: string | null;
	/** Name of the hiring step */
	name?: string | null;
	/** Indicates if the hiring step is custom or not */
	isCustom?: boolean | null;
	schedulingTemplate?: SmartRecruitersJobInterviewBlueprintSimpleExternal | null;
};

/** Represents a detailed view of a job interview blueprint including its template, slot setup, and associated hiring team roles and interviewers */
export type SmartRecruitersJobLevelInterviewTemplateExternal = {
	/** Unique identifier for the interview blueprint */
	id?: string | null;
	/** Company identifier associated with the job interview blueprint */
	companyId?: string | null;
	/** Job identifier associated with the interview blueprint */
	jobId?: string | null;
	/** Hiring stage of the interview blueprint */
	hiringStage?: string | null;
	/** Hiring step of the interview blueprint */
	hiringStep?: string | null;
	/** Unique identifier for the template used in the interview blueprint */
	templateId?: string | null;
	/** Type of the interview template, indicating whether it is internal or external */
	templateType?: string | null;
	/** Name of the interview template */
	templateName?: string | null;
	slotSetup?: SmartRecruitersJobLevelInterviewTemplateSlotSetupExternal | null;
	/** Indicates whether the interview is private or not */
	privateInterview?: boolean | null;
	/** Map of hiring team roles to their respective interviewers */
	hiringTeamRoleToInterviewers?: Record<string, Array<string>> | null;
	/** Map of hiring team roles to the count of interviewers assigned to each role */
	hiringTeamRoleToInterviewerCount?: Record<string, number> | null;
	/** List of invitations associated with the interview blueprint */
	invitations?: Array<SmartRecruitersInvitationExternal> | null;
	/** List of reminders associated with the interview blueprint */
	reminders?: Array<SmartRecruitersReminderExternal> | null;
};

export type SmartRecruitersJobLevelInterviewTemplateSearch = {
	/** List of hiring state job interview blueprints */
	hiringStateBlueprints?: Array<SmartRecruitersHiringStateJobLevelInterviewTemplate> | null;
};

/** Represents the setup for interview slots in a job interview blueprint, including varied and uniform slot configurations */
export type SmartRecruitersJobLevelInterviewTemplateSlotSetupExternal = {
	/** Indicates whether the interviewers' availability should be ignored when scheduling interviews */
	ignoreInterviewersAvailability?: boolean | null;
	/** Map of varied slot setups for different days of the week, where each day can have multiple varied slot configurations - (varied slot setup cannot be combined with uniform) */
	varied?: Record<string, Array<SmartRecruitersVaried>> | null;
	uniform?: SmartRecruitersUniform | null;
};

export type SmartRecruitersJobLevelInterviewTemplatesExternal = {
	/** List of job hiring stages with their respective steps */
	stages?: Array<SmartRecruitersJobInterviewBlueprintsForStage> | null;
};

export type SmartRecruitersJobNote = {
	content?: string | null;
};

export type SmartRecruitersJobPosition = {
	id?: string | null;
	positionId?: string | null;
	type?: string | null;
	incumbentName?: string | null;
	positionOpenDate?: string | null;
	targetStartDate?: string | null;
	createdOn?: string | null;
	status?: string | null;
	hiringManagerId?: string | null;
};

export type SmartRecruitersJobPositions = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersJobPosition> | null;
	/** position changes awaiting approval; empty when no approval is pending, and also when a pending approval does not change any position. Does not affect `totalFound`, which counts `content` only. A position with a pending change appears in both arrays — in `content` with its current values, and… */
	positionsPendingApproval?: Array<SmartRecruitersPendingJobPosition> | null;
};

export type SmartRecruitersJobProperty = {
	id?: string | null;
	key?: string | null;
	label?: string | null;
	value?: SmartRecruitersJobPropertyValue | null;
};

export type SmartRecruitersJobPropertyDefinition = {
	id?: string | null;
	label?: string | null;
	category?: string | null;
	active?: boolean | null;
	visible?: boolean | null;
	required?: boolean | null;
	key?: string | null;
	reference?: SmartRecruitersCrossSystemDataReference | null;
	actions?: SmartRecruitersActions | null;
};

export type SmartRecruitersJobPropertyDefinitionList = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersJobPropertyDefinition> | null;
};

export type SmartRecruitersJobPropertyValue = {
	id?: string | null;
	/** Cross-system code identifying the value in an external system, when one is set. */
	externalCode?: string | null;
	label?: string | null;
};

export type SmartRecruitersJobPropertyValueDefinition = {
	id?: string | null;
	label?: string | null;
	archived?: boolean | null;
};

export type SmartRecruitersJobPropertyValueDefinitionList = {
	totalFound?: number | null;
	nextPageId?: string | null;
	content?: Array<SmartRecruitersJobPropertyValueView> | null;
};

export type SmartRecruitersJobPropertyValueView =
	SmartRecruitersJobPropertyValueDefinition & {
		/** Stable external identifier assigned by the source system (e.g. SuccessFactors), used to correlate values across system boundaries. Read-only — not modifiable through SmartRecruiters. */
		externalCode?: string | null;
	};

export type SmartRecruitersJobStatus = string;

export type SmartRecruitersJobStatusHistory = {
	totalFound?: number | null;
	content?: Array<{
		changedOn?: string | null;
		status?: SmartRecruitersJobStatus | null;
		actions?: {
			user?: SmartRecruitersJobsAction | null;
		} | null;
	}> | null;
};

export type SmartRecruitersJobStatusUpdate = {
	status?: SmartRecruitersValidJobStatus | null;
};

export type SmartRecruitersJobSummary = SmartRecruitersJobsJob & {
	language?: SmartRecruitersLanguage | null;
	actions?: {
		details?: SmartRecruitersJobsAction | null;
	} | null;
};

export type SmartRecruitersJobs = {
	limit?: number | null;
	offset?: number | null;
	nextPageId?: string | null;
	totalFound?: number | null;
	content?: Array<SmartRecruitersJobSummary> | null;
};

export type SmartRecruitersJobsAction = {
	url?: string | null;
	method?: string | null;
};

export type SmartRecruitersJobsDepartment = {
	id?: string | null;
	label?: string | null;
	description?: string | null;
};

export type SmartRecruitersJobsHiringTeamMemberResponse =
	SmartRecruitersHiringTeamMember & {
		actions?: {
			details?: SmartRecruitersJobsAction | null;
		} | null;
	};

export type SmartRecruitersJobsJob = {
	id?: string | null;
	title?: string | null;
	refNumber?: string | null;
	createdOn?: string | null;
	/** Job modification date */
	updatedOn?: string | null;
	/** Indicates last activity associated with a job */
	lastActivityOn?: string | null;
	department?: SmartRecruitersJobsDepartment | null;
	location?: SmartRecruitersJobsLocation | null;
	status?: SmartRecruitersJobStatus | null;
	postingStatus?: SmartRecruitersPostingStatus | null;
};

export type SmartRecruitersJobsJobAdItem = {
	id?: string | null;
	title?: string | null;
	language?: SmartRecruitersLanguage | null;
	location?: SmartRecruitersJobsLocation | null;
	compensation?: SmartRecruitersCompensation | null;
	jobAd?: SmartRecruitersJobAdSections | null;
	createdOn?: string | null;
	updatedOn?: string | null;
	applyUrl?: string | null;
	postingStatus?: string | null;
	default?: boolean | null;
	actions?: {
		postings?: SmartRecruitersJobsAction | null;
	} | null;
	creator?: SmartRecruitersIdentifiable | null;
	visibility?: string | null;
};

export type SmartRecruitersJobsJobDetails = SmartRecruitersJobsJob & {
	targetHiringDate?: string | null;
	/** ID of hiring process associated with this job */
	hiringProcessId?: string | null;
	industry?: SmartRecruitersProperty | null;
	function?: SmartRecruitersProperty | null;
	typeOfEmployment?: SmartRecruitersProperty | null;
	experienceLevel?: SmartRecruitersProperty | null;
	eeoCategory?: SmartRecruitersProperty | null;
	template?: boolean | null;
	creator?: SmartRecruitersUserIdentity | null;
	compensation?: SmartRecruitersCompensation | null;
	jobAd?: SmartRecruitersJobAdRequest | null;
	properties?: Array<SmartRecruitersJobProperty> | null;
	actions?: {
		hiringTeam?: SmartRecruitersJobsAction | null;
		publications?: SmartRecruitersJobsAction | null;
		positions?: SmartRecruitersJobsAction | null;
		applyOnWeb?: SmartRecruitersJobsAction | null;
		details?: SmartRecruitersJobsAction | null;
	} | null;
};

export type SmartRecruitersJobsLocation = {
	country?: string | null;
	countryCode?: string | null;
	regionCode?: string | null;
	region?: string | null;
	city?: string | null;
	address?: string | null;
	postalCode?: string | null;
	longitude?: string | null;
	latitude?: string | null;
	manual?: boolean | null;
	remote?: boolean | null;
	hybrid?: boolean | null;
	hybridDescription?: string | null;
};

export type SmartRecruitersLabeled = {
	label?: string | null;
};

export type SmartRecruitersLanguage = {
	code?: string | null;
	label?: string | null;
	labelNative?: string | null;
};

/** Line invitation */
export type SmartRecruitersLineInvitationExternal = {
	/** Invitation content */
	content?: string | null;
	/** Confirmation message */
	confirmationMessage?: string | null;
};

export type SmartRecruitersListCustomScopesResponse = {
	scopes?: Array<SmartRecruitersCustomScopeResponse> | null;
};

/** List of managed states */
export type SmartRecruitersManagedStateExternal = {
	/** Name of the hiring stage that contains managed steps */
	stage?: string | null;
	/** List of managed steps for the hiring stage */
	steps?: Array<SmartRecruitersManagedStepStatusExternal> | null;
};

/** List of managed steps for the hiring stage */
export type SmartRecruitersManagedStepStatusExternal = {
	/** Name of the hiring step */
	step?: string | null;
	/** Flag indicating whether this step is required to have an interview template assigned */
	templateRequired?: boolean | null;
};

export type SmartRecruitersManagedStepsExternal = {
	/** List of managed states */
	states?: Array<SmartRecruitersManagedStateExternal> | null;
};

export type SmartRecruitersMessageDataView = {
	subject?: string | null;
	content?: string | null;
	bccEmployeeIds?: Array<string> | null;
	attachmentIds?: Array<string> | null;
};

export type SmartRecruitersMessageDetails = {
	id?: string | null;
	shareRequired?: boolean | null;
};

export type SmartRecruitersMessageTemplateContentPublicDto = {
	subject?: string | null;
	content?: string | null;
};

export type SmartRecruitersMessageTemplatePublicDto = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	companyId?: string | null;
	channelContent?: Record<
		string,
		SmartRecruitersMessageTemplateContentPublicDto
	> | null;
	criteriaEnabled?: boolean | null;
	createDate?: string | null;
	updateDate?: string | null;
};

export type SmartRecruitersMessageTemplateWithCriteriaPublicDto = {
	template?: SmartRecruitersMessageTemplatePublicDto | null;
	criteria?: SmartRecruitersCriteriaPublicDto | null;
};

export type SmartRecruitersMessageView = {
	content?: string | null;
	createdOn?: string | null;
	visibility?: SmartRecruitersVisibility | null;
	authorId?: string | null;
	context?: SmartRecruitersContext | null;
};

export type SmartRecruitersMessagesApplication = {
	candidateId?: string | null;
	jobId?: string | null;
};

export type SmartRecruitersMessagesView = Array<SmartRecruitersMessageView>;

export type SmartRecruitersNewHire = {
	id?: SmartRecruitersSmartonboardUuid | null;
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phone?: string | null;
	socialMedia?: SmartRecruitersSocialMedia | null;
};

export type SmartRecruitersNotificationTypeViewExternal = {
	/** Type of notification */
	type?: string | null;
	/** Set of supported hiring team roles for this notification type */
	supportedRoles?: Array<string> | null;
	/** List of supported notification channels for this notification type */
	supportedChannels?: Array<string> | null;
};

export type SmartRecruitersOffer = {
	id?: string | null;
	status?: string | null;
	createdOn?: string | null;
	updatedOn?: string | null;
	properties?: Record<string, string> | null;
	/** Additional details about the properties, including their origin and external code. */
	propertiesDetails?: Array<SmartRecruitersFieldDetails> | null;
	actions?: {
		candidate?: SmartRecruitersAction | null;
		job?: SmartRecruitersAction | null;
		details?: SmartRecruitersAction | null;
	} | null;
};

export type SmartRecruitersOfferDocument = {
	/** Id of the document */
	id?: string | null;
	/** Name of the document */
	name?: string | null;
	/** Date when the document was created Format: yyyy-MM-ddTHH:mm:ss.SSSZZ */
	createdDate?: string | null;
};

export type SmartRecruitersOfferDocumentsList = {
	documents?: Array<SmartRecruitersOfferDocument> | null;
	/** Indicates if the documents are currently being synced with the provider. If true, the documents list may be subject to change. */
	isCurrentlySyncing?: boolean | null;
	/** Name of the provider that the documents are synced with. Currently only DOCUSIGN is supported. */
	provider?: string | null;
};

export type SmartRecruitersOfferPropertiesCategory = {
	id?: string | null;
	properties?: Array<SmartRecruitersOfferPropertyDefinition> | null;
};

export type SmartRecruitersOfferPropertiesDefinition = {
	categories?: Array<SmartRecruitersOfferPropertiesCategory> | null;
};

export type SmartRecruitersOfferPropertyDefinition = {
	key?: string | null;
	label?: string | null;
	required?: boolean | null;
	type?: string | null;
};

export type SmartRecruitersOffers = {
	limit?: number | null;
	offset?: number | null;
	totalFound?: number | null;
	content?: Array<SmartRecruitersOffer> | null;
};

export type SmartRecruitersOffersApprovalRequest = {
	approvalRequestId?: string | null;
};

export type SmartRecruitersOnboardingProcess = {
	id?: SmartRecruitersSmartonboardUuid | null;
	newHireId?: SmartRecruitersSmartonboardUuid | null;
	employmentStartDate?: string | null;
	jobId?: SmartRecruitersSmartonboardUuid | null;
	applicationId?: SmartRecruitersSmartonboardUuid | null;
};

export type SmartRecruitersOnboardingStatus = {
	onboardingStatus?: string | null;
};

export type SmartRecruitersPageResultDTOInterviewTemplate = {
	page?: number | null;
	pageSize?: number | null;
	totalPages?: number | null;
	totalElements?: number | null;
	contents?: Array<SmartRecruitersInterviewTemplate> | null;
};

export type SmartRecruitersPagedResult = {
	page?: number | null;
	pageSize?: number | null;
	totalPages?: number | null;
	totalElements?: number | null;
	contents?: Array<Record<string, SmartRecruitersJsonValue>> | null;
};

export type SmartRecruitersParsedCandidateDetails = {
	firstName?: string | null;
	lastName?: string | null;
	email?: string | null;
	phoneNumber?: string | null;
	location?: SmartRecruitersCandidateLocation | null;
	web?: SmartRecruitersWebProfile | null;
	education?: Array<SmartRecruitersCandidatesEducation> | null;
	experience?: Array<SmartRecruitersExperience> | null;
};

/** a position change awaiting approval. Which values the fields carry depends on `status` */
export type SmartRecruitersPendingJobPosition = {
	/** `id` of the position in `content` this entry refers to; absent for `PENDING_NEW`, where no position exists yet. A position with a pending change therefore appears under the same `id` in both arrays — in `content` with its current values, and here with the change */
	id?: string | null;
	/** customer-supplied position reference, as submitted with the change request */
	positionId?: string | null;
	type?: string | null;
	incumbentName?: string | null;
	/** absent when the change request did not specify one. For `PENDING_NEW` this is the requested date — the created position's open date is set when the approval completes */
	positionOpenDate?: string | null;
	targetStartDate?: string | null;
	/** `PENDING_NEW` — a new position is requested; no position exists yet and the fields carry the requested values. `PENDING_CHANGES` — an existing position is being changed; the fields carry the values that will apply **after** approval, so read `content` via `id` for the current ones.… */
	status?: string | null;
	hiringManagerId?: string | null;
};

export type SmartRecruitersPosting = {
	id?: string | null;
	uuid?: string | null;
	name?: string | null;
	jobId?: string | null;
	jobAdId?: string | null;
	defaultJobAd?: boolean | null;
	applyUrl?: string | null;
	postingUrl?: string | null;
	referralUrl?: string | null;
	refNumber?: string | null;
	company?: SmartRecruitersCompany | null;
	releasedDate?: string | null;
	/** ISO 8601 date-time when this posting is scheduled to be automatically unpublished. Only present for default job ads. Absent if no schedule is set or if the posting is not a default job ad. */
	unpublishOn?: string | null;
	location?: SmartRecruitersPostingLocation | null;
	industry?: SmartRecruitersPostingIndustry | null;
	department?: SmartRecruitersPostingDepartment | null;
	function?: SmartRecruitersFunction | null;
	typeOfEmployment?: SmartRecruitersTypeOfEmployment | null;
	experienceLevel?: SmartRecruitersExperienceLevel | null;
	customField?: Array<SmartRecruitersCustomField> | null;
	ref?: string | null;
	creator?: SmartRecruitersCreator | null;
	jobAd?: SmartRecruitersPostingJobAdSections | null;
	active?: boolean | null;
	visibility?: SmartRecruitersPostingVisibility | null;
	compensation?: SmartRecruitersPostingCompensation | null;
};

export type SmartRecruitersPostingCompensation = {
	min?: number | null;
	max?: number | null;
	currency?: string | null;
	period?: string | null;
};

export type SmartRecruitersPostingDepartment = {
	/** The department id. The Posting API sends it as a string in posting lists and as a number in a single posting and the departments list. */
	id?: (string | number) | null;
	label?: string | null;
	description?: string | null;
};

export type SmartRecruitersPostingDepartments = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersPostingDepartment> | null;
};

export type SmartRecruitersPostingIndustry = {
	id?: string | null;
	label?: string | null;
};

export type SmartRecruitersPostingItem = {
	id?: string | null;
	uuid?: string | null;
	name?: string | null;
	jobAdId?: string | null;
	defaultJobAd?: boolean | null;
	refNumber?: string | null;
	company?: SmartRecruitersCompany | null;
	releasedDate?: string | null;
	location?: SmartRecruitersPostingLocation | null;
	industry?: SmartRecruitersPostingIndustry | null;
	department?: SmartRecruitersPostingDepartment | null;
	function?: SmartRecruitersFunction | null;
	typeOfEmployment?: SmartRecruitersTypeOfEmployment | null;
	experienceLevel?: SmartRecruitersExperienceLevel | null;
	customField?: Array<SmartRecruitersCustomField> | null;
	ref?: string | null;
	creator?: SmartRecruitersCreator | null;
	language?: SmartRecruitersPostingLanguage | null;
	visibility?: SmartRecruitersPostingVisibility | null;
	/** ISO 8601 date-time when this posting is scheduled to be automatically unpublished. Only present for default job ads. Absent if no schedule is set or if the posting is not a default job ad. */
	unpublishOn?: string | null;
};

export type SmartRecruitersPostingJobAdSection = {
	title?: string | null;
	text?: string | null;
};

export type SmartRecruitersPostingJobAdSections = {
	sections?: {
		companyDescription?: SmartRecruitersPostingJobAdSection | null;
		jobDescription?: SmartRecruitersPostingJobAdSection | null;
		qualifications?: SmartRecruitersPostingJobAdSection | null;
		additionalInformation?: SmartRecruitersPostingJobAdSection | null;
		videos?: SmartRecruitersJobAdVideosSection | null;
	} | null;
};

export type SmartRecruitersPostingLanguage = {
	code?: string | null;
	label?: string | null;
	labelNative?: string | null;
};

export type SmartRecruitersPostingList = {
	totalFound?: number | null;
	limit?: number | null;
	offset?: number | null;
	content?: Array<SmartRecruitersPostingItem> | null;
};

export type SmartRecruitersPostingLocation = {
	/** ISO 2-letter country code */
	country?: string | null;
	/** This can be state, colloquial name, voivodeship or other area description */
	region?: string | null;
	city?: string | null;
	/** Indicates if employees can work remotely */
	remote?: boolean | null;
	/** Indicates if employees can work in hybrid mode */
	hybrid?: boolean | null;
	latitude?: string | null;
	longitude?: string | null;
};

export type SmartRecruitersPostingStatus = string;

export type SmartRecruitersPostingVisibility = string;

export type SmartRecruitersPredefinedLocation = {
	id?: string | null;
	country?: string | null;
	region?: string | null;
	regionAbbr?: string | null;
	countryCode?: string | null;
	city?: string | null;
	address?: string | null;
	postalCode?: string | null;
	title?: string | null;
	identifier?: string | null;
	lat?: number | null;
	lng?: number | null;
};

export type SmartRecruitersPredefinedLocationsPage = {
	content?: Array<SmartRecruitersPredefinedLocation> | null;
	nextPageId?: string | null;
};

export type SmartRecruitersPrivacyPolicy = {
	url?: string | null;
	orgName?: string | null;
};

export type SmartRecruitersProperties = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersProperty> | null;
};

export type SmartRecruitersProperty = {
	id?: string | null;
	label?: string | null;
};

export type SmartRecruitersPublicApplicationSelfSchedule = {
	selfScheduleId?: string | null;
	applicationId?: string | null;
	selfScheduleLink?: string | null;
	creationDate?: string | null;
	creatorId?: string | null;
	meetingHostId?: string | null;
	location?: string | null;
	locationType?: string | null;
};

export type SmartRecruitersPublicAutomatedSelfScheduleResponse = {
	selfScheduleId?: string | null;
};

export type SmartRecruitersPublicSelfSchedule = {
	id?: string | null;
	creationDate?: string | null;
	creatorId?: string | null;
	meetingHostId?: string | null;
	location?: string | null;
	locationType?: string | null;
	durationInMinutes?: number | null;
	bufferTimeInMinutes?: number | null;
	advanceTimeInMinutes?: number | null;
};

export type SmartRecruitersPublicSelfScheduleInterview = {
	/** Id of the interview */
	id?: string | null;
	/** Location of the interview */
	location?: string | null;
	/** Start date of the interview, in ISO 8601 format */
	start?: string | null;
	/** End date of the interview, in ISO 8601 format */
	end?: string | null;
};

export type SmartRecruitersPublicSelfScheduleSearchResponse = {
	selfSchedules?: Array<SmartRecruitersPublicSelfSchedule> | null;
};

export type SmartRecruitersPublicSelfScheduleSlot = {
	startsAt?: string | null;
	endsAt?: string | null;
};

export type SmartRecruitersPublicationList = {
	content?: Array<SmartRecruitersPublicationListItem> | null;
};

export type SmartRecruitersPublicationListItem = {
	sourceName?: string | null;
	type?: string | null;
	publishedOn?: string | null;
	unpublishedOn?: string | null;
	postingId?: string | null;
};

export type SmartRecruitersQuestion = string;

export type SmartRecruitersRelationJobPropertyValue = {
	id?: string | null;
	label?: string | null;
	/** Stable external identifier assigned by the source system (e.g. SuccessFactors), used to correlate values across system boundaries. Read-only — not modifiable through SmartRecruiters. */
	externalCode?: string | null;
};

/** List containing interview reminders */
export type SmartRecruitersReminderExternal = {
	/** Communication method for the reminder to be sent. */
	reminderChannel?: string | null;
	/** List of delivery times indicating how many times and how many minutes before the interview the reminder should be sent. */
	advanceTimes?: Array<number> | null;
	message?: SmartRecruitersReminderMessageExternal | null;
	/** Language in which the reminder message has been written. */
	language?: string | null;
};

/** Content of the reminder message. Applies only to Sms, Line and Email reminders. WhatsApp reminders uses predefined templates which are resolved just before sending them to candidates. */
export type SmartRecruitersReminderMessageExternal = {
	/** Subject of the reminder. Applies only to email reminders. */
	subject?: string | null;
	/** Content of the reminder. */
	content?: string | null;
	/** List of employees who will receive a copy of this reminder */
	bccEmployeeIds?: Array<string> | null;
};

/** Repeat invitation configuration */
export type SmartRecruitersRepeatExternalDto = {
	/** Time between invitations resends in minutes. Maximum value is 4320 minutes (3 days). */
	intervalInMinutes?: number | null;
	/** Number of times that invitation will be sent again. Maximum value is 5. */
	count?: number | null;
};

export type SmartRecruitersRepeatInvitation = {
	/** Time between invitations resends in minutes. Maximum value is 4320 minutes (3 days). */
	intervalInMinutes?: number | null;
	/** Number of times that invitation will be sent again. Maximum value is 5. */
	count?: number | null;
};

export type SmartRecruitersResourceAttendee = {
	id?: string | null;
	name?: string | null;
	email?: string | null;
	status?: string | null;
};

export type SmartRecruitersReview = {
	id?: SmartRecruitersReviewsUuid | null;
	candidateId?: SmartRecruitersReviewsUuid | null;
	jobId?: SmartRecruitersReviewsUuid | null;
	reviewerId?: SmartRecruitersReviewsUserId | null;
	overallRating?: number | null;
	comment?: string | null;
	createdOn?: string | null;
	updatedOn?: string | null;
};

export type SmartRecruitersReviewsReview = {
	id?: SmartRecruitersReviewsUuid | null;
	candidateId?: SmartRecruitersReviewsUuid | null;
	jobId?: SmartRecruitersReviewsUuid | null;
	reviewerId?: SmartRecruitersReviewsUserId | null;
	overallRating?: number | null;
	comment?: string | null;
	createdOn?: string | null;
	updatedOn?: string | null;
};

export type SmartRecruitersReviewsUserId = string;

export type SmartRecruitersReviewsUuid = string;

export type SmartRecruitersSalaryRange = {
	min?: number | null;
	max?: number | null;
	currency?: string | null;
};

export type SmartRecruitersSchedulePreferencesExternal = {
	/** Days of the week (Mo - Su) along with availability slots which define the hours when the user is available for interviews */
	availabilityHours?: Record<
		string,
		Array<SmartRecruitersAvailabilitySlotExternalDto>
	> | null;
	/** Start and end timestamps which define the specific availability slots for interviews */
	availabilitySpecificSlots?: Array<SmartRecruitersAvailabilitySpecificSlotExternalDto> | null;
	/** The amount of time in minutes that the user needs between any two consecutive interviews */
	bufferTimeInMinutes?: number | null;
	/** The flag indicating the minimum amount of time in minutes that the user needs to prepare for an interview */
	advanceTimeInMinutes?: number | null;
	/** The maximum number of interviews that the user can conduct in a day */
	dailyInterviewLimit?: number | null;
};

export type SmartRecruitersScreeningAnswer = {
	/** Id of Question to which answer was responded */
	id?: string | null;
	type?: string | null;
	/** UUID for custom questions or fixed value for predefined questions: - eeoInformation - ofccpDisability - ofccpVeteransForm - veteranStatus - disabilityStatus - ofccpReasonableAccommodation - ethnicity - ethnicGroupsDescriptions - todaysDate - yourName - preferredWorkShifts - languages -… */
	category?: string | null;
	/** Question name visible to administrator on questions library list */
	name?: string | null;
	/** Question text shown to candidate */
	label?: string | null;
	/** Multiple records may be used for example for questions (Preferred Work Shifts, Languages) */
	records?: Array<SmartRecruitersCandidatesAnswerRecord> | null;
};

export type SmartRecruitersScreeningAnswers = {
	totalFound?: number | null;
	content?: Array<SmartRecruitersScreeningAnswer> | null;
};

export type SmartRecruitersScreeningQuestion = {
	id?: string | null;
	label?: string | null;
	repeatable?: boolean | null;
	fields?: Array<SmartRecruitersScreeningQuestionField> | null;
	aiGenerated?: boolean | null;
};

export type SmartRecruitersScreeningQuestionField = {
	id?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
	complianceType?: string | null;
	values?: Array<SmartRecruitersFieldValue> | null;
};

export type SmartRecruitersSecretKeyPayload = {
	secretKey?: string | null;
};

export type SmartRecruitersSelfScheduleNumberOfSlotsResponse = {
	count?: number | null;
};

export type SmartRecruitersSessionApplicant = {
	id?: string | null;
	eventId?: string | null;
	sessionId?: string | null;
	applicantId?: string | null;
	status?: string | null;
};

export type SmartRecruitersSessionApplicants = {
	applicants?: Array<SmartRecruitersSessionApplicant> | null;
};

export type SmartRecruitersSessionDetails = {
	id?: string | null;
	title?: string | null;
	location?: string | null;
	capacity?: number | null;
	attendance?: number | null;
	start?: string | null;
	end?: string | null;
	interviewerIds?: Array<SmartRecruitersEmployeeAttendee> | null;
	resources?: Array<SmartRecruitersResourceAttendee> | null;
	createdAt?: string | null;
	reminders?: Array<SmartRecruitersSessionReminderView> | null;
};

export type SmartRecruitersSessionReminderView = {
	id?: string | null;
	advanceTimesInMinutes?: number | null;
	channel?: string | null;
	status?: string | null;
};

export type SmartRecruitersSessionSummary = {
	id?: string | null;
	title?: string | null;
	capacity?: number | null;
	attendance?: number | null;
	start?: string | null;
	end?: string | null;
	location?: string | null;
	createdAt?: string | null;
};

export type SmartRecruitersSimpleAccessGroup = {
	/** Identifier of an access group. */
	id?: string | null;
	/** Name of an access group. */
	name?: string | null;
	/** Description of an access group. */
	description?: string | null;
};

/** Uniform slot setup */
export type SmartRecruitersSlotItemUniformSetupExternal = {
	/** Duration of the interview */
	durationInMinutes?: number | null;
	/** Format of the interview */
	format?: string | null;
	/** Location of the interview */
	location?: string | null;
	/** Identifier of the user being the zoom interview host */
	zoomHostId?: string | null;
	/** Identifier of the user being the zoom interview organizer */
	organizerId?: string | null;
};

/** Varied time slots setup */
export type SmartRecruitersSlotItemVariedSetupExternal = {
	/** Start time */
	startTime?: Array<number> | null;
	/** End time */
	endTime?: Array<number> | null;
	/** Repeat by weeks */
	repeatByWeeks?: number | null;
	/** Capacity */
	capacity?: number | null;
	/** Split to minutes */
	splitToMinutes?: number | null;
	/** Location format */
	format?: string | null;
	/** Location */
	location?: string | null;
	/** Zoom host ID */
	zoomHostId?: string | null;
	/** Organizer ID */
	organizerId?: string | null;
};

/** Slot setup view */
export type SmartRecruitersSlotSetupExternal = {
	/** Ignore Interviewers Availability */
	ignoreInterviewersAvailability?: boolean | null;
	/** Varied time slots setup */
	varied?: Record<
		string,
		Array<SmartRecruitersSlotItemVariedSetupExternal>
	> | null;
	uniform?: SmartRecruitersSlotItemUniformSetupExternal | null;
};

export type SmartRecruitersSmartonboardActivityAssignment = {
	id?: SmartRecruitersSmartonboardUuid | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	isFileUploadRequired?: boolean | null;
	hasSensitiveData?: boolean | null;
	isHighPriority?: boolean | null;
	integrationKey?: string | null;
};

export type SmartRecruitersSmartonboardAssignment =
	| SmartRecruitersActivityAssignment
	| SmartRecruitersWebFormAssignment
	| SmartRecruitersFillablePdfFormAssignment;

export type SmartRecruitersSmartonboardFillablePdfFormAssignment = {
	id?: SmartRecruitersSmartonboardUuid | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	hasSensitiveData?: boolean | null;
	isHighPriority?: boolean | null;
	fileName?: string | null;
	integrationKey?: string | null;
};

export type SmartRecruitersSmartonboardUuid = string;

export type SmartRecruitersSmartonboardWebFormAssignment = {
	id?: SmartRecruitersSmartonboardUuid | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	hasSensitiveData?: boolean | null;
	isHighPriority?: boolean | null;
	integrationKey?: string | null;
};

/** Sms invitation */
export type SmartRecruitersSmsInvitationExternal = {
	/** Invitation content */
	content?: string | null;
	/** Confirmation message */
	confirmationMessage?: string | null;
};

export type SmartRecruitersSocialMedia = {
	skype?: string | null;
	linkedIn?: string | null;
	facebook?: string | null;
	twitter?: string | null;
	website?: string | null;
	indeed?: string | null;
};

export type SmartRecruitersSource = {
	id?: string | null;
	label?: string | null;
	sourceIdentifier?: string | null;
	sourceSubType?: SmartRecruitersIdentifiable | null;
	actions?: {
		sourceDetails?: SmartRecruitersAction | null;
	} | null;
};

export type SmartRecruitersSourceDefinition = {
	label?: string | null;
	subType?: SmartRecruitersIdentifiable | null;
	type?: SmartRecruitersIdentifiable | null;
};

export type SmartRecruitersSourceTypes = {
	totalFound?: number | null;
	content?: Array<{
		id?: string | null;
		label?: string | null;
		actions?: {
			values?: SmartRecruitersAction | null;
		} | null;
		subtypes?: Array<SmartRecruitersIdentifiable> | null;
	}> | null;
};

export type SmartRecruitersSources = {
	totalFound?: number | null;
	limit?: number | null;
	offset?: number | null;
	content?: Array<SmartRecruitersSource> | null;
};

export type SmartRecruitersStatusDto = {
	applicationId?: string | null;
	status?: string | null;
	substatus?: string | null;
};

/** Required steps to complete approval */
export type SmartRecruitersStep = {
	/** Status of approval step */
	status?: string | null;
	/** The order matters when type is `sequential` */
	approvers?: Array<SmartRecruitersApprover> | null;
};

/** Subject of approval request */
export type SmartRecruitersSubject = {
	id?: string | null;
	type?: string | null;
};

export type SmartRecruitersSubscription = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	callbackUrl?: SmartRecruitersCallbackUrl | null;
	events?: Array<SmartRecruitersWebhooksEvent> | null;
	status?: string | null;
};

export type SmartRecruitersSubscriptions =
	Array<SmartRecruitersWebhooksSubscription>;

export type SmartRecruitersSystemRole = {
	id?: string | null;
	name?: string | null;
};

export type SmartRecruitersSystemRoles = {
	content?: Array<SmartRecruitersSystemRole> | null;
};

export type SmartRecruitersTextInvitation = {
	content?: string | null;
	confirmationMessage?: string | null;
};

export type SmartRecruitersTimeslot = {
	id?: SmartRecruitersUuidReadOnly | null;
	interviewType?: SmartRecruitersInterviewType | null;
	title?: string | null;
	place?: string | null;
	startsOn?: string | null;
	endsOn?: string | null;
	interviewers?: SmartRecruitersInterviewers | null;
	candidateStatus?: SmartRecruitersAttendeeStatusValue | null;
	noShow?: boolean | null;
};

export type SmartRecruitersTimeslots = Array<SmartRecruitersTimeslot>;

export type SmartRecruitersType = string;

export type SmartRecruitersTypeOfEmployment = {
	id?: string | null;
	label?: string | null;
};

/** Uniform slot setup for interviews. This is used when the same slot setup applies to all days of the week. */
export type SmartRecruitersUniform = {
	/** duration of the interview */
	durationInMinutes?: number | null;
	/** format of the interview, e.g., in-person, video, etc. */
	format?: string | null;
	/** location of the interview, if applicable */
	location?: string | null;
	/** ID of the meeting host, if applicable */
	meetingHostId?: string | null;
};

export type SmartRecruitersUnpublishOnResponse = {
	/** ISO 8601 date-time when the job is scheduled to be automatically unpublished. Absent if no schedule is set. */
	unpublishOn?: string | null;
};

export type SmartRecruitersUrl = {
	url?: string | null;
};

export type SmartRecruitersUser = {
	email?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	systemRole?: SmartRecruitersSystemRole | null;
	externalData?: string | null;
	ssoIdentifier?: string | null;
	/** User level login mode setting. Possible values are: - SSO - user can login only through SSO - PASSWORD - user can login only by password Notice: This setting _CAN_ be configured always, but it will be respected only if: - SSO is enabled at company level - employee level SSO configuration… */
	ssoLoginMode?: string | null;
	language?: {
		code?: SmartRecruitersUserLanguageCode | null;
	} | null;
};

export type SmartRecruitersUserEntity = SmartRecruitersJsonValue &
	SmartRecruitersUser & {
		id?: string | null;
		active?: boolean | null;
		updatedOn?: string | null;
		/** External person ID from the managing system (e.g. SuccessFactors personIdExternal) */
		personIdExternal?: string | null;
		location?: SmartRecruitersUsersLocation | null;
		accessGroups?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	};

/** Id of a user from User API */
export type SmartRecruitersUserId = string;

export type SmartRecruitersUserIdentity = {
	id?: string | null;
	firstName?: string | null;
	lastName?: string | null;
};

/** Language assigned to user account. Language code, can be two-letter for the standard variant or with additional two letters after a hyphen to identify a specific locale */
export type SmartRecruitersUserLanguageCode = string;

export type SmartRecruitersUserListItem = SmartRecruitersUser & {
	id?: string | null;
	active?: boolean | null;
	updatedOn?: string | null;
	/** External person ID from the managing system (e.g. SuccessFactors personIdExternal) */
	personIdExternal?: string | null;
	accessGroups?: Array<{
		id?: string | null;
	}> | null;
};

export type SmartRecruitersUserRole = string;

export type SmartRecruitersUsers = {
	limit?: number | null;
	nextPageId?: string | null;
	content?: Array<SmartRecruitersUserListItem> | null;
};

export type SmartRecruitersUsersAccessGroup = {
	id?: string | null;
	name?: string | null;
};

export type SmartRecruitersUsersAccessGroups = {
	content?: Array<SmartRecruitersUsersAccessGroup> | null;
};

/** regionCode is not recommended to be used for countries other than the United States. */
export type SmartRecruitersUsersLocation = {
	country?: string | null;
	countryCode?: string | null;
	regionCode?: string | null;
	region?: string | null;
	city?: string | null;
	address?: string | null;
	postalCode?: string | null;
	longitude?: string | null;
	latitude?: string | null;
};

export type SmartRecruitersUsersUserEntity = SmartRecruitersJsonValue &
	SmartRecruitersUser & {
		id?: string | null;
		active?: boolean | null;
		updatedOn?: string | null;
		/** External person ID from the managing system (e.g. SuccessFactors personIdExternal) */
		personIdExternal?: string | null;
		location?: SmartRecruitersUsersLocation | null;
		accessGroups?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	};

export type SmartRecruitersUuid = string;

export type SmartRecruitersUuidReadOnly = string;

export type SmartRecruitersValidJobStatus = string;

/** Map of varied slot setups for different days of the week, where each day can have multiple varied slot configurations - (varied slot setup cannot be combined with uniform) */
export type SmartRecruitersVaried = {
	/** Start time of the interview slot */
	startTime?: Array<number> | null;
	/** End time of the interview slot */
	endTime?: Array<number> | null;
	/** Number of interviewers required for the slot */
	repeatByWeeks?: number | null;
	/** Number of minutes to split the slot into smaller intervals */
	splitToMinutes?: number | null;
	/** Capacity of the slot, indicating how many candidates can be interviewed in this slot */
	capacity?: number | null;
	/** Format of the interview slot, such as ONSITE or VIDEO */
	format?: string | null;
	location?: string | null;
	meetingHostId?: string | null;
};

export type SmartRecruitersViolation = {
	code?: string | null;
	message?: string | null;
	helpUrl?: string | null;
	target?: string | null;
	resultData?: Array<string> | null;
};

export type SmartRecruitersVisibility = string;

export type SmartRecruitersWebFormAnswer = {
	fieldId?: string | null;
	integrationKey?: string | null;
	answerValue?: Array<string> | null;
};

export type SmartRecruitersWebFormAnswers = {
	answers?: SmartRecruitersWebFormAnswer | null;
};

export type SmartRecruitersWebFormAssignment = {
	id?: SmartRecruitersSmartonboardUuid | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	hasSensitiveData?: boolean | null;
	isHighPriority?: boolean | null;
	integrationKey?: string | null;
};

export type SmartRecruitersWebFormFieldMetadata = {
	type?: string | null;
	title?: string | null;
	integrationKey?: string | null;
	hintText?: string | null;
	isRequired?: boolean | null;
};

export type SmartRecruitersWebFormFieldsMetadata = {
	fields?: Record<string, SmartRecruitersWebFormFieldMetadata> | null;
};

export type SmartRecruitersWebProfile = {
	skype?: string | null;
	linkedin?: string | null;
	facebook?: string | null;
	twitter?: string | null;
	website?: string | null;
};

export type SmartRecruitersWebhooksEvent = {
	name?: SmartRecruitersEventName | null;
	version?: string | null;
};

export type SmartRecruitersWebhooksSubscription = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	callbackUrl?: SmartRecruitersCallbackUrl | null;
	events?: Array<SmartRecruitersWebhooksEvent> | null;
	status?: string | null;
};

/** WhatsApp invitation */
export type SmartRecruitersWhatsAppInvitationExternal = {
	/** WhatsApp invitation enabled? */
	enabled?: boolean | null;
};

export type SmartRecruitersWhatsappInvitation = {
	enabled?: boolean | null;
};

/** date in YYYY, YYYY-MM or YYYY-MM-dd format, ex. "2016", "2016-11", "2016-11-29" */
export type SmartRecruitersWhen = string;

export type SmartRecruitersOperationInputs = {
	'accessGroups.create': {
		/** Name of an access group. */
		name: string;
		/** Description of an access group. */
		description: string;
		criteria?: SmartRecruitersAccessGroupCriteriaInput;
	};
	'accessGroups.delete': {
		/** Access group identifier */
		accessGroupId: string;
	};
	'accessGroups.get': {
		/** Access group identifier */
		accessGroupId: string;
	};
	'accessGroups.list': {
		/** pageId */
		pageId?: string;
		/** pageSize */
		pageSize?: number;
	};
	'accessGroups.update': {
		/** Access group identifier */
		accessGroupId: string;
		/** Name of an access group. */
		name: string;
		/** Description of an access group. */
		description: string;
		criteria?: SmartRecruitersAccessGroupCriteriaInput;
	};
	'approvals.addComment': {
		/** Approval request identifier */
		approvalRequestId: string;
		content: string;
		authorId: string;
	};
	'approvals.approve': {
		/** Approval request identifier */
		approvalRequestId: string;
		approverId: string;
	};
	'approvals.create': {
		baseId: SmartRecruitersApprovalRequestIdInput;
		type: SmartRecruitersTypeInput;
		decisionMode: SmartRecruitersDecisionModeInput;
		/** Steps to complete approval */
		steps: Array<SmartRecruitersStepInputInput>;
	};
	'approvals.get': {
		/** Approval request identifier */
		approvalRequestId: string;
	};
	'approvals.list': {
		/** Identifier for the paged list of approval requests. To get the first page of approval request, leave it blank. */
		pageId?: string;
	};
	'approvals.listComments': {
		/** Approval request identifier */
		approvalRequestId: string;
	};
	'approvals.reject': {
		/** Approval request identifier */
		approvalRequestId: string;
		approverId: string;
		comment: string;
	};
	'assessmentOrders.list': {
		/** ID of the application */
		applicationId: SmartRecruitersUuidInput;
	};
	'auditEvents.list': {
		/** ISO8601-formatted time boundaries for the event time, Format: yyyy-MM-ddTHH:mm:ss.SSSZZ (example: 2023-01-21T12:50:02.594Z) */
		eventDateAfter?: string;
		/** ISO8601-formatted time boundaries for the event time, Format: yyyy-MM-ddTHH:mm:ss.SSSZZ (example: 2023-01-21T12:50:02.594Z) */
		eventDateBefore?: string;
		/** Name of the event */
		eventName?: Array<
			| 'USER_ACCOUNT_ACTIVATED'
			| 'USER_ACCOUNT_CREATED'
			| 'USER_ACCOUNT_DEACTIVATED'
			| 'USER_ACCOUNT_UPDATED'
			| 'USER_AUTHENTICATION_INVALID_CREDENTIALS'
			| 'USER_AUTHENTICATION_SUCCESS'
			| 'USER_PASSWORD_CHANGED'
			| 'USER_PASSWORD_RESET'
			| 'USER_ROLE_CHANGED'
			| 'USER_API_KEY_RENEWED'
			| 'USER_LOGOUT'
			| 'CREDENTIALS_CREATED'
			| 'CREDENTIALS_CHANGED'
			| 'CREDENTIALS_REVOKED'
			| 'SEARCH'
			| 'CANDIDATE_PERSONAL_DATA_MODIFIED'
			| 'CANDIDATE_PROFILE_MODIFIED'
			| 'CANDIDATE_DELETED'
			| 'CANDIDATE_PROFILE_OPENED'
			| 'CANDIDATE_PROFILE_UPDATED_DUE_TO_MERGE'
			| 'CANDIDATE_DELETED_DUE_TO_MERGE'
			| 'CANDIDATE_TAGS_MODIFIED'
			| 'APPLICATION_PROPERTIES_UPDATED'
			| 'APPLICATION_SOURCE_MODIFIED'
			| 'ONBOARDING_STATUS_UPDATED'
			| 'JOB_APPLICATION_CREATED'
			| 'JOB_APPLICATION_STATE_MODIFIED'
			| 'JOB_DELETED'
			| 'HIRING_TEAM_MEMBER_ADDED'
			| 'HIRING_TEAM_MEMBER_REMOVED'
			| 'HIRING_TEAM_ROLE_UPDATED'
			| 'APPROVAL_DELEGATION_FROM_USER_CREATED'
			| 'APPROVAL_DELEGATION_FROM_USER_CANCELLED'
			| 'APPROVAL_DELEGATION_TO_USER_CREATED'
			| 'APPROVAL_DELEGATION_TO_USER_CANCELLED'
			| 'JOB_APPROVAL_REQUESTED'
			| 'JOB_APPROVAL_APPROVED'
			| 'JOB_APPROVAL_REJECTED'
			| 'JOB_APPROVAL_ABANDONED'
			| 'JOB_APPROVAL_STEP_APPROVED'
			| 'JOB_APPROVAL_STEP_REJECTED'
			| 'JOB_APPROVAL_STEP_SKIPPED'
			| 'JOB_APPROVAL_STEP_DELEGATED'
			| 'OFFER_APPROVAL_APPROVED'
			| 'OFFER_APPROVAL_REJECTED'
			| 'OFFER_APPROVAL_ABANDONED'
			| 'OFFER_APPROVAL_STEP_APPROVED'
			| 'OFFER_APPROVAL_STEP_REJECTED'
			| 'OFFER_APPROVAL_STEP_SKIPPED'
			| 'OFFER_APPROVAL_STEP_DELEGATED'
			| 'OFFER_ACCEPTED'
			| 'OFFER_DECLINED'
			| 'CANDIDATE_EEO_FILLED'
			| 'LRSC_CONSENT_GIVEN'
			| 'OAUTH_APPLICATION_ACCESS_GRANTED'
			| 'JOB_PROPERTY_CREATED'
			| 'JOB_PROPERTY_UPDATED'
			| 'JOB_PROPERTY_ACTIVATED'
			| 'JOB_PROPERTY_DEACTIVATED'
			| 'JOB_PROPERTY_UPDATED_VALUES'
			| 'JOB_PROPERTY_UPDATED_VALUE'
			| 'JOB_PROPERTY_ADDED_VALUE'
			| 'JOB_PROPERTY_ARCHIVED_VALUE'
			| 'JOB_PROPERTY_DEPENDENT_PROPERTIES_UPDATED'
			| 'JOB_PROPERTY_DEPENDENT_VALUES_UPDATED'
			| 'JOB_PROPERTY_DEPENDENT_VALUES_MODIFIED'
			| 'JOB_PROPERTIES_CHANGED'
			| 'POSITION_UPDATED'
			| 'POSITION_DELETED'
			| 'POSITION_CREATED'
			| 'POSITION_ASSIGNED'
			| 'CANCEL_NOT_FILLED_POSITION'
			| 'JOB_AD_CREATED'
			| 'JOB_AD_UPDATED'
			| 'JOB_AD_DELETED'
			| 'ONBOARDING_PROCESS_DELETED'
			| 'CUSTOMER_REPORT_DOWNLOADED'
			| 'COMPANY_HIRING_TEAM_ROLE_CREATED'
			| 'COMPANY_HIRING_TEAM_ROLE_UPDATED'
			| 'COMPANY_HIRING_TEAM_ROLE_DELETED'
			| 'COMPANY_HIRING_TEAM_ROLE_ACTIVATION_CHANGED'
			| 'EMPLOYEE_FLAG_SET'
			| 'EMPLOYEE_FLAG_REMOVED'
			| 'EMPLOYEE_BADGE_ASSIGNED'
			| 'EMPLOYEE_BADGE_REMOVED'
			| 'WEB_SSO_CONFIGURATION_UPDATED'
			| 'MFA_AUTH_APP_CONFIGURATION_SETUP_SUCCESS'
			| 'MFA_AUTH_APP_CONFIGURATION_REMOVED'
			| 'MFA_COMPANY_CONFIGURATION_UPDATED'
			| 'MFA_OTP_GENERATED'
			| 'MFA_OTP_LOGIN_SUCCESS'
			| 'MFA_OTP_LOGIN_FAILED'
			| 'MFA_RECOVERY_CODES_GENERATED'
			| 'MFA_RECOVERY_CODE_LOGIN_SUCCESS'
			| 'MFA_RECOVERY_CODE_LOGIN_FAILED'
			| 'MFA_LOGIN_STEP_STARTED'
			| 'MFA_OTP_LOGIN_ATTEMPTS_EXCEEDED'
			| 'MFA_RECOVERY_CODE_LOGIN_ATTEMPTS_EXCEEDED'
			| 'MFA_AUTH_APP_CONFIGURATION_SETUP_FAILED'
		>;
		/** Type of the author who generated the event */
		authorType?: Array<'USER' | 'SUPPORT_USER' | 'SYSTEM' | 'CANDIDATE'>;
		/** Unique identifier of the author */
		authorId?: string;
		/** Type of the entity that the event is related to */
		entityType?: Array<
			| 'USER'
			| 'CANDIDATE'
			| 'APPLICATION'
			| 'OFFER'
			| 'JOB'
			| 'COMPANY'
			| 'JOB_PROPERTY'
			| 'JOB_AD'
			| 'CREDENTIAL'
			| 'REPORT_FILE'
			| 'ONBOARDING_PROCESS'
			| 'HIRING_TEAM_ROLE'
		>;
		/** Unique identifier of the entity that the event is related to */
		entityId?: string;
		/** Unique identifier for the next page of events */
		nextPageId?: string;
		/** Number of audit events to return. Maximum value is 100. */
		limit?: number;
	};
	'candidateAttachments.createForJob': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
		/** Type of attachment you want to upload. */
		attachmentType: 'GENERIC_FILE' | 'RESUME' | 'COVER_LETTER';
		/** File to upload. */
		file?: FileInput;
	};
	'candidateAttachments.delete': {
		/** attachment identifier */
		attachmentId: string;
	};
	'candidateAttachments.get': {
		/** attachment identifier */
		attachmentId: string;
	};
	'candidateAttachments.list': {
		/** candidate identifier */
		id: string;
	};
	'candidateAttachments.listForJob': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
	};
	'candidateProperties.createValue': {
		/** Candidate property id (uuid or key) */
		id: string;
		valueId?: string;
		label: string;
	};
	'candidateProperties.deleteValue': {
		/** Candidate property id (uuid or key) */
		id: string;
		/** candidate property's value identifier */
		valueId: string;
	};
	'candidateProperties.get': {
		/** Candidate property id (uuid or key) */
		id: string;
	};
	'candidateProperties.getValue': {
		/** Candidate property id (uuid or key) */
		id: string;
		/** candidate property's value identifier */
		valueId: string;
	};
	'candidateProperties.list': Record<string, never>;
	'candidateProperties.listValues': {
		/** Candidate property id (uuid or key) */
		id: string;
	};
	'candidateProperties.updateValue': {
		/** Candidate property id (uuid or key) */
		id: string;
		/** candidate property's value identifier */
		valueId: string;
		label: string;
	};
	'candidateStatus.get': {
		applicationUuid: string;
	};
	'candidates.addTags': {
		/** candidate identifier */
		id: string;
		tags: Array<string>;
	};
	'candidates.create': {
		firstName: string;
		lastName: string;
		email: string;
		phoneNumber?: string;
		location?: SmartRecruitersCandidateLocationInput;
		web?: SmartRecruitersWebProfileInput;
		tags?: Array<string>;
		education?: Array<SmartRecruitersCandidatesEducationInput>;
		experience?: Array<SmartRecruitersExperienceInput>;
		sourceDetails?: SmartRecruitersCandidateSourceInput;
		internal?: boolean;
	};
	'candidates.createForJob': {
		/** job identifier */
		jobId: string;
		firstName: string;
		lastName: string;
		email: string;
		phoneNumber?: string;
		location?: SmartRecruitersCandidateLocationInput;
		web?: SmartRecruitersWebProfileInput;
		tags?: Array<string>;
		education?: Array<SmartRecruitersCandidatesEducationInput>;
		experience?: Array<SmartRecruitersExperienceInput>;
		sourceDetails?: SmartRecruitersCandidateSourceInput;
		internal?: boolean;
	};
	'candidates.createFromResume': {
		/** Candidate Source type id */
		sourceTypeId?: string;
		/** Candidate Source subtype id */
		sourceSubTypeId?: string;
		/** Candidate Source id */
		sourceId?: string;
		/** Mark as company employee */
		internal?: boolean;
		/** The resume file to parse. */
		file?: FileInput;
	};
	'candidates.createFromResumeForJob': {
		/** job identifier */
		jobId: string;
		/** Candidate Source type id */
		sourceTypeId?: string;
		/** Candidate Source subtype id */
		sourceSubTypeId?: string;
		/** Candidate Source id */
		sourceId?: string;
		/** Mark as company employee */
		internal?: boolean;
		/** The resume file to parse. */
		file?: FileInput;
	};
	'candidates.delete': {
		/** candidate identifier */
		id: string;
	};
	'candidates.deleteApplication': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
	};
	'candidates.deleteTags': {
		/** candidate identifier */
		id: string;
	};
	'candidates.get': {
		/** candidate identifier */
		id: string;
	};
	'candidates.getApplication': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
	};
	'candidates.getConsentStatus': {
		/** candidate identifier */
		id: string;
	};
	'candidates.getOnboardingStatus': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
	};
	'candidates.getProperties': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
		/** context for candidate properties to display */
		context?: 'PROFILE' | 'OFFER_FORM' | 'HIRE_FORM' | 'OFFER_APPROVAL_FORM';
		/** When set to `true`, MULTI_SELECT type properties are included in the response. When `false` or omitted, MULTI_SELECT properties are excluded for backward compatibility. **[ALPHA]** `MULTI_SELECT` is available to a limited set of customers under early access. */
		includeMultiSelect?: boolean;
	};
	'candidates.getScreeningAnswers': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
	};
	'candidates.getStatusHistory': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
	};
	'candidates.getTags': {
		/** candidate identifier */
		id: string;
	};
	'candidates.list': {
		/** keyword search, for more information see [SmartRecruiters Help Center](https://customers.smartrecruiters.com/kb/articles/4697-searching-candidates-via-candidate-api) */
		q?: string;
		/** number of elements to return. max value is 100 */
		limit?: number;
		/** page identifier of elements to return The `pageId` param can be used to fetch multiple page response, in case the number of results is higher than max number of elements to return (specified in the `limit` parameter). The `pageId` should not be present when requesting the first page of results.… */
		pageId?: string;
		/** job filter to display candidates who applied for a job [id]; can be used repeatedly; */
		jobId?: Array<string>;
		/** location keyword search which looks up a string in a candidate’s location data; can be used repeatedly; case insensitive; e.g. Krakow */
		location?: Array<string>;
		/** average rating filter to display candidates with a specific average rating (integer); can be used repeatedly; e.g. 4 */
		averageRating?: Array<number>;
		/** candidate’s status filter in a context of a job; can be used repeatedly */
		status?: Array<
			| 'LEAD'
			| 'NEW'
			| 'IN_REVIEW'
			| 'INTERVIEW'
			| 'OFFERED'
			| 'HIRED'
			| 'REJECTED'
			| 'WITHDRAWN'
			| 'TRANSFERRED'
		>;
		/** candidate’s consent status filter; can be used repeatedly */
		consentStatus?: Array<SmartRecruitersConsentStatusInput>;
		/** candidate’s sub-status filter in a context of a job. Works only in a correlation with a set value for the "status" field. */
		subStatus?: string;
		/** tag assigned to a candidate; can be used repeatedly; case insensitive; e.g. fluent english */
		tag?: Array<string>;
		/** ISO8601-formatted time boundaries for the candidate update time, Format: yyyy-MM-ddTHH:mm:ss.SSSZZ */
		updatedAfter?: string;
		/** candidate's onboarding status */
		onboardingStatus?:
			| 'READY_TO_ONBOARD'
			| 'ONBOARDING_SUCCESSFUL'
			| 'ONBOARDING_FAILED';
		/** candidate's property id (1-N). Filter candidates by selection type application fields. Each `propertyId` is paired with `propertyValueId` at the same array index. Both arrays must have equal length (error code FIELDS_CRITERIA_SIZE_VIOLATED if not). Multiple values for the same property are… */
		propertyId?: Array<string>;
		/** candidate's property value id (1-N). Paired with `propertyId` by array index. Both arrays must have equal length. */
		propertyValueId?: Array<string>;
		/** candidate's source type (1-N) */
		sourceType?: Array<string>;
		/** candidate's source subtype (1-N) */
		sourceSubType?: Array<string>;
		/** candidate's source value id (1-N) */
		sourceValueId?: Array<string>;
		/** screening question category (1-N) */
		questionCategory?: Array<string>;
		/** screening question field id (1-N) */
		questionFieldId?: Array<string>;
		/** screening question field value id (1-N) */
		questionFieldValueId?: Array<string>;
	};
	'candidates.listConsentDecisions': {
		/** candidate identifier */
		id: string;
	};
	'candidates.parseResume': {
		/** The resume file to parse. */
		file?: FileInput;
	};
	'candidates.replaceTags': {
		/** candidate identifier */
		id: string;
		tags: Array<string>;
	};
	'candidates.requestConsent': {
		content: Array<SmartRecruitersConsentRequestInput>;
	};
	'candidates.update': {
		/** candidate identifier */
		id: string;
		firstName?: string;
		lastName?: string;
		email?: string;
		phoneNumber?: string;
		location?: SmartRecruitersCandidateLocationInput;
		web?: SmartRecruitersWebProfileInput;
	};
	'candidates.updateOnboardingStatus': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
		onboardingStatus:
			| 'READY_TO_ONBOARD'
			| 'ONBOARDING_SUCCESSFUL'
			| 'ONBOARDING_FAILED';
	};
	'candidates.updateProperties': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
		values?: Array<SmartRecruitersCandidatePropertyValueInput>;
	};
	'candidates.updateSource': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
		sourceTypeId: string;
		sourceSubTypeId?: string;
		sourceId: string;
	};
	'candidates.updateStatus': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
		status: SmartRecruitersCandidateStatusEnumInput;
		subStatus?: string;
		startsOn?: string;
		/** id of rejection (GET /configuration/rejection-reasons) or withdrawal (GET /configuration/withdrawal-reasons) reason. */
		reason?: string;
	};
	'careerSites.get': {
		/** Id of a career site configuration */
		careerSiteId: string;
	};
	'careerSites.list': {
		/** pageId */
		pageId?: string;
		/** pageSize */
		pageSize?: number;
	};
	'company.get': Record<string, never>;
	'countryScopes.create': {
		name: string;
		countryCode: string;
		checkboxRequired: boolean;
		translations: Array<SmartRecruitersCustomScopeTranslationInput>;
	};
	'countryScopes.delete': {
		id: string;
	};
	'countryScopes.list': {
		countryCode: string;
	};
	'countryScopes.replace': {
		id: string;
		name: string;
		countryCode: string;
		checkboxRequired: boolean;
		translations: Array<SmartRecruitersCustomScopeTranslationInput>;
	};
	'departments.create': {
		id?: string;
		label: string;
		description?: string;
		archived?: boolean;
	};
	'departments.get': {
		/** Identifier of a department */
		id: string;
	};
	'departments.list': {
		/** language of returned content */
		acceptLanguage?: SmartRecruitersLanguageCodeInput;
	};
	'events.addApplicants': {
		eventId: string;
		applicantIds: Array<string>;
	};
	'events.addSessionApplicants': {
		eventId: string;
		sessionId: string;
		applicantIds: Array<string>;
		allowOverbooking?: boolean;
	};
	'events.addSessionInterviewers': {
		eventId: string;
		sessionId: string;
		interviewers: Array<string>;
	};
	'events.create': {
		type?: string;
		title: string;
		eventHiringState?: SmartRecruitersEventHiringStateInput;
		hiringState: string;
		recruitmentStep?: string;
		applicantIds?: Array<string>;
		sessions: Array<SmartRecruitersSessionRequestInput>;
		advanceTimeMinutes?: number;
		invitations?: SmartRecruitersInvitationInput;
		reminders?: Array<SmartRecruitersMultipleRemindersInputParamsInput>;
		jobId: string;
		timezone: string;
		notesForInterviewers?: string;
		organizerId: string;
	};
	'events.delete': {
		eventId: string;
	};
	'events.deleteSession': {
		eventId: string;
		sessionId: string;
	};
	'events.get': {
		eventId: string;
	};
	'events.getSession': {
		eventId: string;
		sessionId: string;
	};
	'events.list': {
		/** Job ID */
		jobId: string;
		/** Event state */
		state: 'PAST' | 'ACTIVE';
		/** Page number beginning from 0 */
		page?: number;
		/** Page size default is 10 */
		pageSize?: number;
	};
	'events.listApplicants': {
		eventId: string;
	};
	'events.listForApplication': {
		/** Application ID */
		applicationId: string;
		/** Event state */
		state: 'PAST' | 'ACTIVE';
	};
	'events.listForCandidate': {
		/** Candidate profile ID */
		profileId: string;
		/** Event state */
		state: 'PAST' | 'ACTIVE';
	};
	'events.listPoolApplicants': {
		eventId: string;
		page?: number;
		pageSize?: number;
	};
	'events.moveSessionApplicants': {
		eventId: string;
		sessionId: string;
		fromSessionId: string;
		applicantIds: Array<string>;
		allowOverbooking?: boolean;
	};
	'events.removeSessionInterviewers': {
		eventId: string;
		sessionId: string;
		interviewers: Array<string>;
	};
	'events.update': {
		eventId: string;
		title: string;
		type?: string;
		eventHiringState?: SmartRecruitersEventHiringStateInput;
		hiringState: string;
		recruitmentStep?: string;
		advanceTimeMinutes?: number;
		invitations?: SmartRecruitersInvitationInput;
		reminders?: Array<SmartRecruitersMultipleRemindersInputParamsInput>;
	};
	'hiringProcesses.get': {
		/** Identifier of a hiring process */
		id: string;
	};
	'hiringProcesses.list': Record<string, never>;
	'hiringTeam.add': {
		/** job identifier */
		jobId: string;
		id: string;
		role: SmartRecruitersHiringTeamMemberRoleInput | string;
	};
	'hiringTeam.list': {
		/** job identifier */
		jobId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
	};
	'hiringTeam.remove': {
		/** job identifier */
		jobId: string;
		/** user identifier */
		userId: string;
	};
	'interviewTemplates.create': {
		/** Template name */
		templateName: string;
		/** Template type */
		templateType: 'INDIVIDUAL' | 'GROUP';
		/** Preferred hiring stage to which the template applies */
		hiringStage?: string;
		/** Preferred hiring step to which the template applies */
		hiringStep?: string;
		/** Indicates that this is a custom hiring step and can be applied to any step */
		customHiringStep?: boolean;
		/** Required number of interviewers for given hiring team roles */
		hiringTeamRoleToInterviewerCount: Record<string, number>;
		/** Flag indicating whether the interview invitation is private */
		privateInterview: boolean;
		slotSetup: SmartRecruitersSlotSetupRequestExternalInput;
		/** List containing interview invitations */
		invitations: Array<SmartRecruitersInvitationRequestExternalInput>;
		/** List containing interview reminders configuration */
		reminders?: Array<SmartRecruitersReminderRequestExternalInput> | null;
	};
	'interviewTemplates.delete': {
		id: string;
	};
	'interviewTemplates.get': {
		id: string;
	};
	'interviewTemplates.list': {
		/** Page number beginning from 0 */
		page?: number;
		/** Page size default is 20 */
		pageSize?: number;
		/** Hiring stage (if used both Hiring stage and Hiring step must be used) */
		hiringStage?: 'NEW' | 'IN_PROGRESS' | 'INTERVIEW' | 'OFFER';
		/** Hiring step (if used both Hiring stage and Hiring step must be used) */
		hiringStep?: string;
		/** Type of the template (if not passed in then will return all types) */
		type?: 'INDIVIDUAL' | 'GROUP';
		search?: string;
	};
	'interviewTemplates.update': {
		id: string;
		/** Template name */
		templateName: string;
		/** Template type */
		templateType: 'INDIVIDUAL' | 'GROUP';
		/** Preferred hiring stage to which the template applies */
		hiringStage?: string;
		/** Preferred hiring step to which the template applies */
		hiringStep?: string;
		/** Indicates that this is a custom hiring step and can be applied to any step */
		customHiringStep?: boolean;
		/** Flag indicating whether the interview invitation is private */
		privateInterview: boolean;
		/** Required number of interviewers for given hiring team roles */
		hiringTeamRoleToInterviewerCount: Record<string, number>;
		/** List of interview invitations */
		invitations: Array<SmartRecruitersInvitationUpdateExternalInput>;
		/** List containing interview reminders configuration */
		reminders?: Array<SmartRecruitersReminderRequestExternalInput> | null;
		slotSetup: SmartRecruitersSlotSetupRequestExternalInput;
	};
	'interviewTimeslots.create': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
		id?: SmartRecruitersUuidReadOnlyInput;
		interviewType?: SmartRecruitersInterviewTypeInput;
		title?: string;
		place?: string;
		startsOn: string;
		endsOn: string;
		interviewers: SmartRecruitersInterviewersInput;
		candidateStatus?: SmartRecruitersAttendeeStatusValueInput;
		noShow?: boolean;
	};
	'interviewTimeslots.delete': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
		/** ID of the timeslot */
		timeslotId: SmartRecruitersUuidInput;
	};
	'interviewTimeslots.get': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
		/** ID of the timeslot */
		timeslotId: SmartRecruitersUuidInput;
	};
	'interviewTimeslots.setNoShow': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
		/** ID of the timeslot */
		timeslotId: SmartRecruitersUuidInput;
		/** New no-show value */
		value: boolean;
	};
	'interviewTimeslots.update': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
		/** ID of the timeslot */
		timeslotId: SmartRecruitersUuidInput;
		id?: SmartRecruitersUuidReadOnlyInput;
		interviewType?: SmartRecruitersInterviewTypeInput;
		title?: string;
		place?: string;
		startsOn: string;
		endsOn: string;
		interviewers: SmartRecruitersInterviewersInput;
		candidateStatus?: SmartRecruitersAttendeeStatusValueInput;
		noShow?: boolean;
	};
	'interviewTypes.delete': {
		/** Interview type name */
		interviewType: SmartRecruitersInterviewTypeInput;
	};
	'interviewTypes.list': Record<string, never>;
	'interviewTypes.update': {
		interviewTypes: SmartRecruitersInterviewTypesInput;
	};
	'interviews.create': {
		id?: SmartRecruitersUuidReadOnlyInput;
		candidate: SmartRecruitersInterviewsCandidateInput;
		jobId: SmartRecruitersUuidInput;
		location?: string;
		organizerId: SmartRecruitersUserIdInput;
		/** Name of the timezone as described in TZ database */
		timezone: string;
		timeslots: SmartRecruitersTimeslotsInput;
		/** If not set it defaults to current time */
		createdOn?: string;
		refUrl?: string;
		refId?: string;
	};
	'interviews.delete': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
	};
	'interviews.get': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
	};
	'interviews.list': {
		/** ID of the application */
		applicationId: SmartRecruitersUuidInput;
	};
	'interviews.setCandidateStatus': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
		/** ID of the timeslot */
		timeslotId: SmartRecruitersUuidInput;
		status: SmartRecruitersAttendeeStatusValueInput;
	};
	'interviews.setInterviewerStatus': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
		/** ID of the timeslot */
		timeslotId: SmartRecruitersUuidInput;
		/** ID of the user */
		userId: SmartRecruitersUserIdInput;
		status: SmartRecruitersAttendeeStatusValueInput;
	};
	'interviews.update': {
		/** ID of the interview */
		interviewId: SmartRecruitersUuidInput;
		location?: string;
		/** Name of the timezone as described in TZ database */
		timezone?: string;
		candidate?: SmartRecruitersAttendeeStatusInput;
	};
	'jobAdFields.get': Record<string, never>;
	'jobAdFields.update': {
		/** Map of job ad field identifiers to their configuration. Must contain exactly all currently active fields for the company. The list of active fields depends on the company's enabled features. */
		fields: Record<string, SmartRecruitersJobAdFieldConfigInput>;
	};
	'jobAds.create': {
		/** job identifier */
		jobId: string;
		title: string;
		language?: SmartRecruitersJobAdLanguageInput;
		location?: SmartRecruitersLocationInputInput;
		compensation?: SmartRecruitersCompensationInput;
		jobAd?: SmartRecruitersJobAdSectionsInput;
	};
	'jobAds.get': {
		/** job identifier */
		jobId: string;
		/** job ad identifier */
		jobAdId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
	};
	'jobAds.list': {
		/** job identifier */
		jobId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
	};
	'jobAds.listPostings': {
		/** job identifier */
		jobId: string;
		/** job ad identifier */
		jobAdId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
		/** publication status filter; when omitted, defaults to 'true' (only active publications are returned); 'false' returns active and inactive publications */
		activeOnly?: boolean;
	};
	'jobAds.publish': {
		/** job identifier */
		jobId: string;
		/** job ad identifier */
		jobAdId: string;
		aggregators?: boolean;
		visibility?: 'PUBLIC' | 'INTERNAL';
		includeInternal?: boolean;
		delayPublicInDays?: number;
	};
	'jobAds.unpublish': {
		/** job identifier */
		jobId: string;
		/** job ad identifier */
		jobAdId: string;
	};
	'jobAds.update': {
		/** job identifier */
		jobId: string;
		/** job ad identifier */
		jobAdId: string;
		title: string;
		language?: SmartRecruitersJobsJobAdLanguageInput;
		location?: SmartRecruitersLocationInputInput;
		compensation?: SmartRecruitersCompensationInput;
		jobAd?: SmartRecruitersJobAdSectionsInput;
	};
	'jobApplications.delete': {
		/** ID of job application */
		jobApplicationId: SmartRecruitersJobApplicationsUuidInput;
	};
	'jobApplications.get': {
		/** ID of job application */
		jobApplicationId: SmartRecruitersJobApplicationsUuidInput;
	};
	'jobApplications.getConsentDecision': {
		/** ID of job application */
		jobApplicationId: SmartRecruitersJobApplicationsUuidInput;
	};
	'jobApplications.requestConsent': {
		/** ID of job application */
		jobApplicationId: SmartRecruitersJobApplicationsUuidInput;
	};
	'jobInterviewTemplates.getForApplication': {
		/** application id */
		applicationId: string;
	};
	'jobInterviewTemplates.getForStage': {
		/** Job id */
		jobId: string;
		/** Hiring stage */
		hiringStage: string;
		/** Hiring step */
		hiringStep: string;
	};
	'jobInterviewTemplates.listForJob': {
		/** Job id */
		jobId: string;
	};
	'jobInterviewTemplates.searchByApplications': {
		/** Job id */
		jobId: string;
		applicationIds: Array<string>;
	};
	'jobInterviewTemplates.update': {
		/** The job level interview templates id */
		jobInterviewTemplateId: string;
		/** Interview template type */
		templateType: 'INDIVIDUAL' | 'GROUP';
		slotSetup: SmartRecruitersBlueprintSlotSetupExternalInputInput;
		/** Flag indicating whether the interview is private */
		privateInterview?: boolean;
		/** Map of hiring team roles to the number of interviewers required for each role */
		hiringTeamRoleToInterviewerCount: Record<string, number>;
		/** Map of hiring team roles to interviewers' IDs. Each key is a hiring team role, and the value is a list of interviewer IDs associated with that role. */
		invitations: Array<SmartRecruitersInvitationUpdateExternalInput>;
		/** Interviewers' patch request for the blueprint */
		reminders?: Array<SmartRecruitersReminderInputExternalDtoInput> | null;
	};
	'jobInterviewTemplates.updateInterviewers': {
		/** job level interview template id */
		jobInterviewTemplateId: string;
		/** Map of hiring team roles to interviewers' IDs. Each key is a hiring team role, and the value is a set of interviewer IDs associated with that role. */
		hiringTeamRoleToInterviewers?: Record<string, Array<string>>;
	};
	'jobInterviewTemplates.upsertForStage': {
		/** Job id */
		jobId: string;
		/** Hiring stage */
		hiringStage: string;
		/** Hiring step */
		hiringStep: string;
		/** The ID of the job level interview template */
		templateId?: string;
	};
	'jobProperties.activate': {
		/** job property identifier */
		id: string;
	};
	'jobProperties.addDependentValues': {
		/** job property identifier */
		id: string;
		/** job property's value identifier */
		valueId: string;
		/** job property's dependent identifier */
		dependentId: string;
		dependentValueId: string;
	};
	'jobProperties.addDependents': {
		/** job property identifier */
		id: string;
		ids: Array<string>;
	};
	'jobProperties.archiveValue': {
		/** job property identifier */
		id: string;
		/** job property's value identifier */
		valueId: string;
	};
	'jobProperties.create': {
		label: string;
		category: 'job' | 'organization';
		active?: boolean;
		visible: boolean;
		required?: boolean;
		key?: string;
	};
	'jobProperties.createValue': {
		/** job property identifier */
		id: string;
		valueId?: string;
		label: string;
		archived?: boolean;
	};
	'jobProperties.deactivate': {
		/** job property identifier */
		id: string;
	};
	'jobProperties.get': {
		/** job property identifier */
		id: string;
		/** language of returned content */
		acceptLanguage?: SmartRecruitersLanguageCodeInput;
	};
	'jobProperties.getDependentValues': {
		/** job property identifier */
		id: string;
		/** job property's value identifier */
		valueId: string;
		/** job property's dependent identifier */
		dependentId: string;
		/** language of returned content */
		acceptLanguage?: SmartRecruitersLanguageCodeInput;
		/** pageId */
		pageId?: string;
		/** pageSize */
		pageSize?: number;
	};
	'jobProperties.list': {
		/** language of returned content */
		acceptLanguage?: SmartRecruitersLanguageCodeInput;
	};
	'jobProperties.listDependentValues': {
		/** job property identifier */
		id: string;
		/** job property's dependent identifier */
		dependentId: string;
		/** language of returned content */
		acceptLanguage?: SmartRecruitersLanguageCodeInput;
	};
	'jobProperties.listDependents': {
		/** job property identifier */
		id: string;
		/** language of returned content */
		acceptLanguage?: SmartRecruitersLanguageCodeInput;
	};
	'jobProperties.listValues': {
		/** job property identifier */
		id: string;
		/** language of returned content */
		acceptLanguage?: SmartRecruitersLanguageCodeInput;
		/** pageId */
		pageId?: string;
		/** pageSize */
		pageSize?: number;
	};
	'jobProperties.removeDependent': {
		/** job property identifier */
		id: string;
		/** job property's dependent identifier */
		dependentId: string;
	};
	'jobProperties.removeDependentValue': {
		/** job property identifier */
		id: string;
		/** job property's value identifier */
		valueId: string;
		/** job property's dependent identifier */
		dependentId: string;
		/** job property's dependent value identifier */
		dependentValueId: string;
	};
	'jobProperties.unarchiveValue': {
		/** job property identifier */
		id: string;
		/** job property's value identifier */
		valueId: string;
	};
	'jobProperties.update': {
		/** job property identifier */
		id: string;
		operations?: SmartRecruitersJSONPatchInput;
	};
	'jobProperties.updateTranslations': {
		/** job property identifier */
		id: string;
		translations: SmartRecruitersLabelTranslationsInput;
	};
	'jobProperties.updateValue': {
		/** job property identifier */
		id: string;
		/** job property's value identifier */
		valueId: string;
		operations?: SmartRecruitersJSONPatchInput;
	};
	'jobProperties.updateValueTranslations': {
		/** job property identifier */
		id: string;
		/** job property's value identifier */
		valueId: string;
		translations: SmartRecruitersLabelTranslationsInput;
	};
	'jobs.clearUnpublishDate': {
		/** job identifier */
		jobId: string;
	};
	'jobs.create': {
		title: string;
		refNumber?: string;
		targetHiringDate?: string;
		department?: SmartRecruitersIdentifiableInput;
		location: SmartRecruitersLocationInputInput;
		industry: SmartRecruitersIdentifiableInput;
		function: SmartRecruitersIdentifiableInput;
		typeOfEmployment?: SmartRecruitersIdentifiableInput;
		experienceLevel: SmartRecruitersIdentifiableInput;
		eeoCategory?: SmartRecruitersIdentifiableInput;
		template?: boolean;
		compensation?: SmartRecruitersCompensationInput;
		jobAd?: SmartRecruitersJobAdInput;
		properties?: Array<SmartRecruitersJobPropertyInputInput>;
	};
	'jobs.get': {
		/** job identifier */
		jobId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
	};
	'jobs.getLatestApproval': {
		/** job identifier */
		jobId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
	};
	'jobs.getNote': {
		/** job identifier */
		jobId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
	};
	'jobs.getStatusHistory': {
		/** job identifier */
		jobId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
	};
	'jobs.getUnpublishDate': {
		/** job identifier */
		jobId: string;
	};
	'jobs.list': {
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
		/** full-text search query based on a job title; case insensitive; e.g. java developer */
		q?: string;
		/** number of elements to return. max value is 100 */
		limit?: number;
		/** number of elements to skip while processing result; this method of paging is very slow and is deprecated, please use `pageId` instead */
		offset?: number;
		/** unique identifier for next page of jobs - returned as `nextPageId` in previous page result. You must set `job_id` value for `sort` parameter if you use `pageId`. */
		pageId?: string;
		/** Order in which results are returned. - default - sorts results by creation date or by match score and creation date if query (q) is set. Can't be used with pageId parameter (request might not return all results) - job_id - sorts results by job id. The only supported sorting order when using… */
		sort?: 'default' | 'job_id';
		/** city filter (part of the location object); can be used repeatedly; case sensitive; e.g. San Francisco */
		city?: Array<string>;
		/** department filter (by department label); can be used repeatedly; case sensitive; e.g. “Marketing” */
		department?: Array<string>;
		/** ISO8601-formatted time boundaries for the job update time, Format: yyyy-MM-ddTHH:mm:ss.SSSZZ */
		updatedAfter?: string;
		/** ISO8601-formatted time boundaries for the job lastActivityOn time, Format: yyyy-MM-ddTHH:mm:ss.SSSZZ. lastActivityOn is updated when job is edited, new candidates apply or job is published. */
		lastActivityAfter?: string;
		/** Exceptions to the language code ISO format: * "en-GB" - "English - English (UK)" * "es-MX" - "Spanish - español (México)" * "fr-CA" - "French - français (Canada)" * "pt-BR" - "Portugal - português (Brasil)" * "zh-TW" - "Chinese (Traditional) - 中文 (香港)" * "zh-CN" - "Chinese (Simplified) - 中文… */
		language?:
			| 'af'
			| 'am'
			| 'ar'
			| 'az'
			| 'bg'
			| 'bn'
			| 'ca'
			| 'cs'
			| 'cy'
			| 'da'
			| 'de'
			| 'el'
			| 'en'
			| 'en-GB'
			| 'es'
			| 'es-MX'
			| 'et'
			| 'eu'
			| 'fa'
			| 'fi'
			| 'fil'
			| 'fr'
			| 'fr-CA'
			| 'ga'
			| 'gl'
			| 'gu'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'hy'
			| 'id'
			| 'is'
			| 'it'
			| 'ja'
			| 'ka'
			| 'km'
			| 'kn'
			| 'ko'
			| 'lo'
			| 'lt'
			| 'lv'
			| 'ml'
			| 'mn'
			| 'mr'
			| 'ms'
			| 'ne'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'ro'
			| 'ru'
			| 'si'
			| 'sk'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'sw'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'zh-CN'
			| 'zh-TW'
			| 'zu';
		/** Status of a job. Deprecated - cannot be used repeatedly. To filter by multiple status, use "statuses". */
		status?:
			| 'CREATED'
			| 'SOURCING'
			| 'FILLED'
			| 'INTERVIEW'
			| 'OFFER'
			| 'CANCELLED'
			| 'ON_HOLD';
		/** Job status filter, can be used repeatedly. When present, overrides "status". */
		statuses?: Array<
			| 'CREATED'
			| 'SOURCING'
			| 'FILLED'
			| 'INTERVIEW'
			| 'OFFER'
			| 'CANCELLED'
			| 'ON_HOLD'
		>;
		/** Posting status of a job */
		postingStatus?: 'PUBLIC' | 'INTERNAL' | 'NOT_PUBLISHED' | 'PRIVATE';
		/** Filter jobs to those where any of the given users is a member of the job's hiring team. Values are user identifiers. */
		hiringTeamMemberId?: Array<string>;
	};
	'jobs.listPublications': {
		/** job identifier */
		jobId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
		/** publication status filter; defaults to 'true' (only active publications are returned); 'false' returns active and inactive publications */
		activeOnly?: boolean;
	};
	'jobs.publish': {
		/** job identifier */
		jobId: string;
		aggregators?: boolean;
		visibility?: 'PUBLIC' | 'INTERNAL';
		includeInternal?: boolean;
		delayPublicInDays?: number;
	};
	'jobs.replace': {
		/** job identifier */
		jobId: string;
		title: string;
		refNumber?: string;
		targetHiringDate?: string;
		department?: SmartRecruitersIdentifiableInput;
		location: SmartRecruitersLocationInputInput;
		industry: SmartRecruitersIdentifiableInput;
		function: SmartRecruitersIdentifiableInput;
		typeOfEmployment?: SmartRecruitersIdentifiableInput;
		experienceLevel: SmartRecruitersIdentifiableInput;
		eeoCategory?: SmartRecruitersIdentifiableInput;
		template?: boolean;
		compensation?: SmartRecruitersCompensationInput;
		jobAd?: SmartRecruitersJobAdInput;
		properties?: Array<SmartRecruitersJobPropertyInputInput>;
	};
	'jobs.setUnpublishDate': {
		/** job identifier */
		jobId: string;
		/** ISO 8601 date-time when the job should be automatically unpublished. Must be in the future. */
		unpublishOn: string;
	};
	'jobs.unpublish': {
		/** job identifier */
		jobId: string;
	};
	'jobs.update': {
		/** job identifier */
		jobId: string;
		operations?: SmartRecruitersJSONPatchInput;
	};
	'jobs.updateHeadcount': {
		/** job identifier */
		jobId: string;
		salaryRange?: SmartRecruitersSalaryRangeInput;
	};
	'jobs.updateNote': {
		/** job identifier */
		jobId: string;
		content: string;
	};
	'jobs.updateStatus': {
		/** job identifier */
		jobId: string;
		status: SmartRecruitersValidJobStatusInput;
	};
	'managedSteps.get': {
		/** The job id */
		jobId: string;
	};
	'managedSteps.update': {
		/** The job id */
		jobId: string;
		/** List of managed states */
		states?: Array<SmartRecruitersManagedStateExternalInput>;
	};
	'messageTemplates.create': {
		template?: SmartRecruitersMessageTemplateRequestInput;
		criteria?: SmartRecruitersCriteriaPublicDtoInput;
	};
	'messageTemplates.delete': {
		messageTemplateId: string;
	};
	'messageTemplates.get': {
		messageTemplateId: string;
	};
	'messageTemplates.list': {
		type?: Array<
			| 'INTERVIEW_INVITATION'
			| 'JOB_OFFER'
			| 'REJECTION'
			| 'NORMAL_MESSAGE'
			| 'NEW_APPLICANT_AUTO_RESPOND'
			| 'NEW_INTERNAL_APPLICANT_AUTO_RESPOND'
			| 'CAMPAIGN'
			| 'SELF_SCHEDULE'
			| 'NORMAL_PROSPECT_MESSAGE'
			| 'WORKFLOWS_EMAIL_TO_EMPLOYEE'
			| 'WORKFLOWS_EMAIL_TO_CANDIDATE'
			| 'GROUP_EVENT_INVITATION'
			| 'GROUP_EVENT_REMINDER'
			| 'SESSION_SELF_SCHEDULE_CONFIRMATION'
			| 'SESSION_MANUAL_SCHEDULE_CONFIRMATION'
			| 'GROUP_EVENT_CANCELLED'
			| 'SESSION_MANUAL_RESCHEDULE_CONFIRMATION'
			| 'SESSION_UPDATE'
			| 'AUTOMATED_SELF_SCHEDULE_INVITATION'
			| 'INTERVIEW_INVITATION_CANCEL_NOTIFICATION'
			| 'SELF_SCHEDULE_CANCEL_NOTIFICATION'
			| 'INTERVIEW_REMINDER'
			| 'INVITATION_TO_SELF_SCHEDULE_UPDATED'
			| 'REQUEST_SELF_RESCHEDULE'
			| 'AUTOMATED_GROUP_INTERVIEW_INVITATION'
			| 'AUTOMATED_GROUP_INTERVIEW_REMINDER'
			| 'AUTOMATED_GROUP_INTERVIEW_CONFIRMATION'
			| 'GROUP_EVENT_CONFIRMATION'
		>;
		channel?: Array<'EMAIL' | 'SMS_WHATSAPP'>;
		name?: string;
	};
	'messageTemplates.update': {
		messageTemplateId: string;
		template?: SmartRecruitersMessageTemplateRequestInput;
		criteria?: SmartRecruitersCriteriaPublicDtoInput;
	};
	'messages.deleteShare': {
		/** identifier of a message */
		id: string;
	};
	'messages.list': {
		/** identifier of a candidate */
		candidateId: string;
		/** identifier of a job */
		jobId?: string;
		/** identifier of next page */
		pageId?: string;
		/** limit */
		limit?: number;
	};
	'messages.share': {
		/** Content of the message */
		content: string;
		/** CorrelationId is an optional parameter for you to add an additional ID reference to the note. This will simply be appended onto the note and will not be tracked/managed/process by SmartRecruiters in any way. */
		correlationId?: string;
		shareWith?: SmartRecruitersShareWithInput;
	};
	'notificationPreferences.getEmployee': {
		channel: 'SLACK' | 'TEAMS' | 'EMAIL';
	};
	'notificationPreferences.getGlobal': Record<string, never>;
	'notificationPreferences.listEmployees': Record<string, never>;
	'notificationPreferences.listTypes': Record<string, never>;
	'notificationPreferences.saveEmployee': {
		channel: 'SLACK' | 'TEAMS' | 'EMAIL';
		/** Hiring team role */
		hiringTeamRole: string;
		/** Type of notification */
		notificationType:
			| 'ADDED_TO_HIRING_TEAM'
			| 'ASSESSMENT_RESULTS'
			| 'ASSESSMENT_UPDATED'
			| 'CANDIDATE_APPLIED'
			| 'CANDIDATE_DEFERRED'
			| 'CANDIDATE_OFFERED'
			| 'CANDIDATE_RATED'
			| 'CANDIDATE_RE_ENGAGED'
			| 'CANDIDATE_REPLIED_TO_EMAIL'
			| 'CANDIDATE_REPLIED_TO_SMART_MESSAGE'
			| 'CANDIDATE_WITHDRAWN'
			| 'COMMENTS_ON_MENTIONED_POSTS'
			| 'COMMENTS_ON_MY_POSTS'
			| 'EMAIL_FROM_COLLEAGUE_TO_CANDIDATE_WITHIN_CONVERSATION'
			| 'EVENT_MANAGEMENT_DAILY_DIGEST'
			| 'EVENT_MANAGEMENT_SESSION_SCHEDULED'
			| 'FEEDBACK_IS_SUBMITTED_BY_INTERVIEWER'
			| 'INTERVIEW_ACCEPTED_BY_CANDIDATE'
			| 'INTERVIEW_CANCELLED_BY_CANDIDATE'
			| 'INTERVIEW_FEEDBACK'
			| 'INTERVIEW_INVITATION'
			| 'INTERVIEW_REMINDER'
			| 'NEW_HIRES'
			| 'NEW_HIRING_TEAM_MEMBERS'
			| 'SELF_SCHEDULING_NO_SLOTS_AVAILABLE_INTERVIEWER'
			| 'SELF_SCHEDULING_NO_SLOTS_AVAILABLE_JOB_CREATOR'
			| 'UPCOMING_INTERVIEWS'
			| 'WEEKLY_DIGEST';
		/** Whether notification is enabled */
		enabled: boolean;
	};
	'notificationPreferences.updateEmployee': {
		/** List of employee notification preferences */
		preferences: Array<SmartRecruitersEmployeePreferenceExternalInput>;
	};
	'notificationPreferences.updateGlobal': {
		/** List of global notification preferences */
		preferences: Array<SmartRecruitersGlobalPreferenceExternalInput>;
		/** Mode of applying preferences. "SAVE_ONLY: Updates global preferences but preserves individual preferences set by users. "OVERRIDE: Updates global preferences and overrides individual preferences for all users. */
		updateMode: 'OVERRIDE' | 'SAVE_ONLY';
	};
	'notificationPreferences.updatePreference': {
		preferenceId: string;
		enabled?: boolean;
	};
	'offerProperties.list': Record<string, never>;
	'offers.get': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
		/** Identifier of a Offer */
		offerId: string;
	};
	'offers.getDocument': {
		/** Identifier of an offer. */
		offerId: string;
		/** Identifier of a document. */
		documentId: string;
	};
	'offers.getLatestApproval': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
		/** Identifier of a Offer */
		offerId: string;
	};
	'offers.list': {
		/** number of elements to return. max value is 100 */
		limit?: number;
		/** number of elements to skip while processing result */
		offset?: number;
		/** ISO8601-formatted time boundaries for the offer creation time, Format: yyyy-MM-ddTHH:mm:ss.SSSZZ */
		createdAfter?: string;
		/** ISO8601-formatted time boundaries for the offer creation time, Format: yyyy-MM-ddTHH:mm:ss.SSSZZ */
		createdBefore?: string;
		/** word-based offer age; when age is specified createdAfter and createdBefore are ignored, Examples: 10 days, 7 hours, 1 week, etc. */
		age?: string;
		/** offer states that need to be included in the results; by default all states are included */
		status?: Array<
			| 'CREATED'
			| 'PENDING_APPROVAL'
			| 'APPROVED'
			| 'NOT_APPROVED'
			| 'PENDING_ACCEPTANCE'
			| 'ACCEPTED'
			| 'NOT_ACCEPTED'
			| 'ABANDONED'
		>;
	};
	'offers.listDocuments': {
		/** Identifier of an offer. */
		offerId: string;
	};
	'offers.listForApplication': {
		/** candidate identifier */
		id: string;
		/** job identifier */
		jobId: string;
	};
	'onboarding.getActivityAttachment': {
		/** ID of the Activity Assignment */
		activityAssignmentId: SmartRecruitersSmartonboardUuidInput;
		/** ID of the Attachment */
		attachmentId: SmartRecruitersSmartonboardUuidInput;
	};
	'onboarding.getAssignment': {
		/** ID of the Onboarding Process */
		onboardingProcessId: SmartRecruitersSmartonboardUuidInput;
		/** ID of the Assignment */
		assignmentId: SmartRecruitersSmartonboardUuidInput;
	};
	'onboarding.getNewHire': {
		/** ID of the New Hire */
		newHireId: SmartRecruitersSmartonboardUuidInput;
	};
	'onboarding.getPdfFormAnswers': {
		/** ID of the Fillable PDF Form Assignment */
		fillablePdfFormAssignmentId: SmartRecruitersSmartonboardUuidInput;
	};
	'onboarding.getProcess': {
		/** ID of the Onboarding Process */
		onboardingProcessId: SmartRecruitersSmartonboardUuidInput;
	};
	'onboarding.getWebFormAnswers': {
		/** ID of the Web Form Assignment */
		webFormAssignmentId: SmartRecruitersSmartonboardUuidInput;
	};
	'onboarding.getWebFormFields': {
		/** ID of the Web Form Assignment */
		webFormAssignmentId: SmartRecruitersSmartonboardUuidInput;
	};
	'onboarding.listActivityAttachments': {
		/** ID of the Activity Assignment */
		activityAssignmentId: SmartRecruitersSmartonboardUuidInput;
	};
	'onboarding.listAssignments': {
		/** ID of the Onboarding Process */
		onboardingProcessId: SmartRecruitersSmartonboardUuidInput;
		/** Indicate if only assignments that have integration key defined should be fetched. By default set to false */
		integrationRelevant?: boolean;
	};
	'positions.create': {
		/** job identifier */
		jobId: string;
		positionId?: string;
		incumbentName?: string;
		type: 'NEW' | 'REPLACEMENT';
		positionOpenDate: string;
		targetStartDate: string;
		hiringManagerId?: string;
	};
	'positions.delete': {
		/** job identifier */
		jobId: string;
		/** position identifier */
		positionId: string;
	};
	'positions.get': {
		/** job identifier */
		jobId: string;
		/** position identifier */
		positionId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
	};
	'positions.list': {
		/** job identifier */
		jobId: string;
		/** language of returned content */
		acceptLanguage?:
			| 'af'
			| 'am'
			| 'ar'
			| 'hy'
			| 'az'
			| 'eu'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh-CN'
			| 'zh-TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en-GB'
			| 'en'
			| 'et'
			| 'fi'
			| 'fr'
			| 'fr-CA'
			| 'gl'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'iw'
			| 'hi'
			| 'hu'
			| 'is'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'km'
			| 'ko'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'mn'
			| 'ne'
			| 'no'
			| 'fa'
			| 'fil'
			| 'pl'
			| 'pt'
			| 'pt-BR'
			| 'pt-PT'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'si'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es-MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'vi'
			| 'cy'
			| 'zu'
			| 'en-AU';
	};
	'positions.update': {
		/** job identifier */
		jobId: string;
		/** position identifier */
		positionId: string;
		incumbentName?: string;
		type: 'NEW' | 'REPLACEMENT';
		positionOpenDate: string;
		targetStartDate: string;
		hiringManagerId?: string;
	};
	'postings.apply': {
		/** Posting UUID */
		uuid: string;
		firstName: string;
		lastName: string;
		email: string;
		/** Specifies whether conditional questions should be returned in the response. 'false' if not specified */
		conditionalsIncluded?: boolean;
		phoneNumber?: string;
		location?: SmartRecruitersLocationInput;
		web?: SmartRecruitersWebInput;
		tags?: Array<string>;
		education?: Array<SmartRecruitersEducationInput>;
		experience?: Array<SmartRecruitersEmploymentInput>;
		sourceDetails?: SmartRecruitersSourceDetailsInput;
		resume?: SmartRecruitersAttachmentInput;
		avatar?: SmartRecruitersAttachmentInput;
		attachments?: Array<SmartRecruitersAttachmentInput>;
		answers?: Array<SmartRecruitersScreeningQuestionAnswerInput>;
		messageToHiringManager?: string;
		consent?: boolean;
		consentDecisions?: Record<string, boolean>;
		customScopeDecisions?: Record<string, boolean>;
		utmTracking?: SmartRecruitersUtmTrackingInput;
		internal?: boolean;
	};
	'postings.get': {
		/** Language of translation */
		acceptLanguage?: SmartRecruitersJobAdLanguageCodeInput;
		/** Identifier of a company */
		companyIdentifier: string;
		/** Posting identifier or uuid */
		postingId: string;
		/** sourceTypeId can be retrieved using [get /configuration/sources](https://developers.smartrecruiters.com/reference/configurationsourcetypes-1) endpoint. Used together with **sourceId** and **sourceSubTypeId** to add source tracking parameter to **applyUrl**. */
		sourceTypeId?: string;
		/** sourceSubTypeId can be retrieved using [get /configuration/sources](https://developers.smartrecruiters.com/reference/configurationsourcetypes-1) endpoint. Used together with **sourceId** and **sourceTypeId** to add source tracking parameter to **applyUrl**. */
		sourceSubTypeId?: string;
		/** sourceId can be retrieved using [get /configuration/sources/{sourceType}/values](https://developers.smartrecruiters.com/reference/configurationsourcevaluesall-1) endpoint. Used together with **sourceTypeId** and **sourceSubTypeId** to add source tracking parameter to **applyUrl**. */
		sourceId?: string;
	};
	'postings.getApplicationStatus': {
		/** Posting UUID */
		uuid: string;
		candidateId: string;
	};
	'postings.getApplyConfiguration': {
		/** Language for screening questions. By default 'en'. */
		acceptLanguage?: string;
		/** Posting UUID */
		uuid: string;
		/** Specifies whether conditional questions should be returned in the response. 'false' if not specified */
		conditionalsIncluded?: boolean;
	};
	'postings.list': {
		/** Language of translation */
		acceptLanguage?: SmartRecruitersJobAdLanguageCodeInput;
		/** Identifier of a company */
		companyIdentifier: string;
		/** full-text search query based on a job title, location */
		q?: string;
		/** number of elements to return. max value is 100 */
		limit?: number;
		/** number of elements to skip while processing result */
		offset?: number;
		/** Filter indicating which postings to return: * **PUBLIC**: response will include ONLY public postings * **INTERNAL**: response will include ONLY internal postings * **INTERNAL_OR_PUBLIC**: response will include internal postings or public postings, but not both for a single job. If a job has both… */
		destination?: 'PUBLIC' | 'INTERNAL' | 'INTERNAL_OR_PUBLIC';
		/** Filter indicating which postings to return: * **REMOTE**: response will include ONLY postings with remote location type * **HYBRID**: response will include ONLY postings with hybrid location type * **ONSITE**: response will include ONLY postings with onsite location type * **ANY**: response will… */
		locationType?: Array<'REMOTE' | 'HYBRID' | 'ONSITE' | 'ANY'>;
		/** country code filter (part of the location object) */
		country?: string;
		/** region filter (part of the location object) */
		region?: string;
		/** city filter (part of the location object) */
		city?: string;
		/** department filter (department id) */
		department?: string;
		/** job ad id filter */
		jobAdId?: string;
		/** Job ad language; accepts 2-letter ISO 639-1 language code; multiple codes can be provided, separated by comma (",") Exceptions to the language code ISO format: * "en-GB" - "English - English (UK)" * "fr-CA" - "French - français (Canada)" * "pt-BR" - "Portugal - português (Brasil)" * "pt-PT" -… */
		language?: Array<SmartRecruitersJobAdLanguageCodeInput>;
		/** Released after filter (ISO8601-formatted) Format: yyyy-MM-ddTHH:mm:ss.SSSZZ */
		releasedAfter?: string;
		/** Filters postings by custom fields. Multiple custom field values can be provided, separated by comma (","). Format: custom_field.CUSTOM_FIELD_ID=CUSTOM_FIELD_VALUE1_ID,CUSTOM_FIELD_VALUE2_ID */
		customField?: Record<string, string>;
	};
	'postings.listDepartments': {
		/** Language of translation */
		acceptLanguage?: SmartRecruitersJobAdLanguageCodeInput;
		/** Identifier of a company */
		companyIdentifier: string;
	};
	'predefinedLocations.create': {
		/** Not blank. No leading and trailing spaces allowed. */
		city: string;
		/** ISO-3166-1 alpha-2 country code */
		countryCode: string;
		region?: string;
		/** Not blank. No leading and trailing spaces allowed. Region abbreviation, if applicable. E.g. Utah -> UT. */
		regionAbbr?: string;
		/** Not blank. No leading and trailing spaces allowed. */
		address?: string;
		/** Not blank. No leading and trailing spaces allowed. */
		postalCode?: string;
		/** Decimal latitude value */
		lat?: number;
		/** Decimal longitude value */
		lng?: number;
		/** User managed Title. If present, value must not be blank and must be unique within the company (case insensitive). */
		title?: string;
		/** Only alphanumerical characters, dashes, hashes and underscores are allowed. User managed Identifier. If present, value must not be blank and must be unique within the company (case sensitive). */
		identifier?: string;
	};
	'predefinedLocations.delete': {
		id: string;
	};
	'predefinedLocations.deleteMany': {
		ids: Array<string>;
	};
	'predefinedLocations.get': {
		id: string;
	};
	'predefinedLocations.list': {
		/** pageId */
		pageId?: string;
		/** pageSize */
		pageSize?: number;
		/** Comma-separated list of identifiers to filter by */
		identifiers?: Array<string>;
	};
	'predefinedLocations.update': {
		id: string;
		/** Not blank. No leading and trailing spaces allowed. */
		city: string;
		/** ISO-3166-1 alpha-2 country code */
		countryCode: string;
		region?: string;
		/** Not blank. No leading and trailing spaces allowed. Region abbreviation, if applicable. E.g. Utah -> UT. */
		regionAbbr?: string;
		/** Not blank. No leading and trailing spaces allowed. */
		address?: string;
		/** Not blank. No leading and trailing spaces allowed. */
		postalCode?: string;
		/** Decimal latitude value */
		lat?: number;
		/** Decimal longitude value */
		lng?: number;
		/** User managed Title. If present, value must not be blank and must be unique within the company (case insensitive). */
		title?: string;
		/** Only alphanumerical characters, dashes, hashes and underscores are allowed. User managed Identifier. If present, value must not be blank and must be unique within the company (case sensitive). */
		identifier?: string;
	};
	'rejectionReasons.list': Record<string, never>;
	'reports.downloadFile': {
		/** Report file identifier */
		reportFileId: string;
	};
	'reports.downloadLatestFile': {
		/** Report identifier */
		reportId: string;
	};
	'reports.generateFile': {
		/** Report identifier */
		reportId: string;
	};
	'reports.get': {
		/** Report identifier */
		reportId: string;
	};
	'reports.getFile': {
		/** Report file identifier */
		reportFileId: string;
	};
	'reports.getLatestFile': {
		/** Report identifier */
		reportId: string;
	};
	'reports.list': {
		/** Opaque page identifier to be returned. */
		page?: string;
		/** Number of entities that should be returned per page. */
		limit?: number;
	};
	'reports.listFiles': {
		/** Opaque page identifier to be returned. */
		page?: string;
		/** Number of entities that should be returned per page. */
		limit?: number;
		/** Report identifier */
		reportId: string;
	};
	'reviews.create': {
		reviewerId?: SmartRecruitersReviewsUserIdInput;
		candidateId: SmartRecruitersReviewsUuidInput;
		jobId: SmartRecruitersReviewsUuidInput;
		overallRating: number;
		comment?: string;
		createdOn?: string;
	};
	'reviews.delete': {
		/** ID of the review */
		reviewId: SmartRecruitersReviewsUuidInput;
		/** ID of the reviewer */
		reviewerId: SmartRecruitersReviewsUserIdInput;
	};
	'reviews.get': {
		/** ID of the review */
		reviewId: SmartRecruitersReviewsUuidInput;
	};
	'reviews.list': {
		/** ID of the candidate */
		candidateId: SmartRecruitersReviewsUuidInput;
		/** ID of the job */
		jobId: SmartRecruitersReviewsUuidInput;
	};
	'reviews.update': {
		/** ID of the review */
		reviewId: SmartRecruitersReviewsUuidInput;
		overallRating?: number;
		comment?: string;
		reviewerId: SmartRecruitersReviewsUserIdInput;
	};
	'schedulePreferences.get': {
		/** Identifier of the user for which schedule preferences should be found */
		userId: string;
	};
	'scorecards.listCriteria': {
		/** ID of the job */
		jobId: SmartRecruitersReviewsUuidInput;
	};
	'selfSchedules.bookInterview': {
		id: string;
		applicationUuid: string;
		startsAt: string;
		endsAt: string;
	};
	'selfSchedules.cancel': {
		id: string;
	};
	'selfSchedules.countSlotsByRole': {
		scheduleType: 'INDIVIDUAL' | 'GROUP';
		applicationUuid: string;
		/** Interviewers Ids with their roles */
		interviewerIdsByRole: Record<string, Array<string>>;
		/** Start date of the self-scheduling period */
		startDate?: string | null;
		/** End date of the self-scheduling period */
		endDate?: string | null;
		/** Number of slots availability limits in Days */
		slotsAvailabilityLimitInDays?: number | null;
	};
	'selfSchedules.createAutomated': {
		applicationUuid: string;
	};
	'selfSchedules.get': {
		id: string;
	};
	'selfSchedules.getForApplication': {
		id: string;
		applicationUuid: string;
	};
	'selfSchedules.getInterview': {
		id: string;
		applicationUuid: string;
	};
	'selfSchedules.list': {
		/** If set - filters out self schedules with interviews created/not created */
		withInterviews?: boolean;
		applicationId: string;
		limit?: number;
		offset?: number;
	};
	'selfSchedules.listSlots': {
		id: string;
		applicationUuid: string;
	};
	'selfSchedules.requestReschedule': {
		selfScheduleId: string;
		applicationId: string;
		/** Self-scheduled interview duration in minutes */
		durationInMinutes?: number;
		/** Self-scheduled interview format */
		format:
			| 'ONSITE_JOB'
			| 'ONSITE'
			| 'PHONE'
			| 'VIDEO'
			| 'VIDEO_CALENDAR'
			| 'VIDEO_MEETING_ZOOM'
			| 'OTHER';
		/** Self-scheduled interview location. Depending on the format, can be empty or override default values. Per-format behavior ONSITE_JOB - if empty, job location would be used ONSITE - if empty, company location would be used PHONE, VIDEO - field is mandatory VIDEO_CALENDAR, VIDEO_MEETING_ZOOM - must… */
		location?: string;
		privateInterview?: boolean;
		hiringTeamRoleToInterviewerIds: Record<string, Array<string>>;
		/** User ID that will be the host of the meeting. Required for format VIDEO_MEETING_ZOOM and VIDEO_CALENDAR */
		meetingHostId?: string;
		/** Defines how many days in the future the candidate can self-schedule */
		slotsAvailabilityLimitInDays?: number;
		reminders?: Array<SmartRecruitersInterviewReminderDtoInput>;
		communicationToCandidate: SmartRecruitersCommunicationToCandidateDtoInput;
	};
	'selfSchedules.updateInterview': {
		id: string;
		applicationUuid: string;
		startsAt: string;
		endsAt: string;
	};
	'selfSchedules.updateInvite': {
		selfScheduleId: string;
		applicationId: string;
		/** Self-scheduled interview duration in minutes */
		durationInMinutes?: number;
		/** Self-scheduled interview format */
		format:
			| 'ONSITE_JOB'
			| 'ONSITE'
			| 'PHONE'
			| 'VIDEO'
			| 'VIDEO_CALENDAR'
			| 'VIDEO_MEETING_ZOOM'
			| 'OTHER';
		/** Self-scheduled interview location. Depending on the format, can be empty or override default values. Per-format behavior ONSITE_JOB - if empty, job location would be used ONSITE - if empty, company location would be used PHONE, VIDEO - field is mandatory VIDEO_CALENDAR, VIDEO_MEETING_ZOOM - must… */
		location?: string;
		privateInterview?: boolean;
		hiringTeamRoleToInterviewerIds: Record<string, Array<string>>;
		/** User ID that will be the host of the meeting. Required for format VIDEO_MEETING_ZOOM and VIDEO_CALENDAR */
		meetingHostId?: string;
		/** Defines how many days in the future the candidate can self-schedule */
		slotsAvailabilityLimitInDays?: number;
		reminders?: Array<SmartRecruitersInterviewReminderDtoInput>;
		communicationToCandidate?: SmartRecruitersCommunicationToCandidateDtoInput;
	};
	'sources.getByIdentifier': {
		/** Source identifier */
		sourceIdentifier: string;
	};
	'sources.getValue': {
		/** Source type from /configuration/sources */
		sourceType: string;
		/** Source id */
		sourceValueId: string;
		/** Source SubType from /configuration/sources */
		sourceSubType?: string;
	};
	'sources.listTypes': Record<string, never>;
	'sources.listValues': {
		/** Source type from /configuration/sources */
		sourceType: string;
		/** Source SubType from /configuration/sources */
		sourceSubType?: string;
		/** number of elements to return. max value is 100 */
		limit?: number;
		/** number of elements to skip while processing result */
		offset?: number;
	};
	'subscriptions.activate': {
		/** subscription identifier */
		id: string;
	};
	'subscriptions.create': {
		name?: string | null;
		description?: string | null;
		callbackUrl: SmartRecruitersCallbackUrlInput;
		events: Array<SmartRecruitersEventNameInput>;
		alertingEmailAddress?: SmartRecruitersEmailAddressInput;
		callbackAuthentication?: SmartRecruitersCallbackAuthenticationInput;
	};
	'subscriptions.delete': {
		/** subscription identifier */
		id: string;
	};
	'subscriptions.generateSecretKey': {
		/** subscription identifier */
		id: string;
	};
	'subscriptions.get': {
		/** subscription identifier */
		id: string;
	};
	'subscriptions.getSecretKey': {
		/** subscription identifier */
		id: string;
	};
	'subscriptions.list': {
		/** identifier of the next page of subscriptions */
		page_id?: string;
		/** number of elements to return */
		limit?: number;
	};
	'subscriptions.listCallbackLog': {
		/** subscription identifier */
		id: string;
		/** identifier of the next page of subscriptions */
		page_id?: string;
		/** number of elements to return */
		limit?: number;
		/** status of callback, when absent all statuses will be returned */
		callbackStatus?: 'successful' | 'failed';
		/** Requests sent after the timestamp. The minimum value is 30 days ago. Format ISO8601: yyyy-MM-ddTHH:mm:ss.SSSZZ */
		after?: string;
		/** Requests sent before timestamp. The minimum value is 30 days ago. Format ISO8601: yyyy-MM-ddTHH:mm:ss.SSSZZ */
		before?: string;
	};
	'systemRoles.list': Record<string, never>;
	'urls.shorten': {
		url?: string;
	};
	'userAccessGroups.addUsers': {
		/** access group identifier */
		accessGroupId: string;
		users?: SmartRecruitersUserIdsInput;
	};
	'userAccessGroups.list': Record<string, never>;
	'userAccessGroups.removeUser': {
		/** access group identifier */
		accessGroupId: string;
		/** user identifier */
		id: string;
	};
	'users.activate': {
		/** user identifier */
		id: string;
	};
	'users.create': {
		email?: string;
		firstName: string;
		lastName: string;
		systemRole: SmartRecruitersSystemRoleInput;
		externalData?: string | null;
		ssoIdentifier?: string;
		/** User level login mode setting. Possible values are: - SSO - user can login only through SSO - PASSWORD - user can login only by password Notice: This setting _CAN_ be configured always, but it will be respected only if: - SSO is enabled at company level - employee level SSO configuration… */
		ssoLoginMode?: 'SSO' | 'PASSWORD' | null;
		language?: {
			code: SmartRecruitersUserLanguageCodeInput;
		};
		password?: string;
		location?: SmartRecruitersLocationUpdateRequestInput;
	};
	'users.deactivate': {
		/** user identifier */
		id: string;
	};
	'users.get': {
		/** user identifier */
		id: string;
	};
	'users.getMe': Record<string, never>;
	'users.list': {
		/** full-text search query based on firstName, lastName, email, externalData */
		q?: string;
		/** Filter users by personIdExternal. Repeatable: personIdExternal=A&personIdExternal=B. Max 100 values. */
		personIdExternal?: Array<string>;
		/** number of elements to return. max value is 100 */
		limit?: number;
		/** Unique identifier for the next page of users */
		pageId?: string;
		/** ISO8601-formatted time boundaries for the user update time, Format: yyyy-MM-ddTHH:mm:ss.SSSZZ */
		updatedAfter?: string;
	};
	'users.resetPassword': {
		/** user identifier */
		id: string;
	};
	'users.sendActivationEmail': {
		/** user identifier */
		id: string;
	};
	'users.update': {
		/** user identifier */
		id: string;
		operations?: SmartRecruitersUsersJSONPatchInput;
	};
	'users.updateAvatar': {
		/** user identifier */
		id: string;
		/** The file to upload. */
		file: FileInput;
	};
	'withdrawalReasons.list': Record<string, never>;
};

export type SmartRecruitersOperationOutputs = {
	'accessGroups.create': SmartRecruitersIdentifiedAccessGroup;
	'accessGroups.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'accessGroups.get': SmartRecruitersIdentifiedAccessGroup;
	'accessGroups.list': SmartRecruitersAccessGroupPage;
	'accessGroups.update': SmartRecruitersIdentifiedAccessGroup;
	'approvals.addComment': SmartRecruitersComment;
	'approvals.approve': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'approvals.create': SmartRecruitersApprovalRequest;
	'approvals.get': SmartRecruitersApprovalRequest;
	'approvals.list': {
		/** This page of results. */
		page: SmartRecruitersApprovalRequests;
		/** Pass as pageId to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'approvals.listComments': SmartRecruitersComments;
	'approvals.reject': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'assessmentOrders.list': SmartRecruitersAssessmentOrders;
	'auditEvents.list': SmartRecruitersEvents;
	'candidateAttachments.createForJob': SmartRecruitersCandidateAttachmentForJob;
	'candidateAttachments.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'candidateAttachments.get': FileOutput;
	'candidateAttachments.list': SmartRecruitersAttachments;
	'candidateAttachments.listForJob': SmartRecruitersCandidateAttachmentsForJob;
	'candidateProperties.createValue': SmartRecruitersConfigurationCandidatePropertyValue;
	'candidateProperties.deleteValue': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'candidateProperties.get': SmartRecruitersCandidatePropertyDefinition;
	'candidateProperties.getValue': SmartRecruitersConfigurationCandidatePropertyValueView;
	'candidateProperties.list': SmartRecruitersCandidatePropertyDefinitionList;
	'candidateProperties.listValues': SmartRecruitersCandidatePropertyValueList;
	'candidateProperties.updateValue': SmartRecruitersConfigurationCandidatePropertyValue;
	'candidateStatus.get': SmartRecruitersStatusDto;
	'candidates.addTags': SmartRecruitersCandidateTags;
	'candidates.create': SmartRecruitersCandidateDetails;
	'candidates.createForJob': SmartRecruitersCandidatesCandidateDetails;
	'candidates.createFromResume': SmartRecruitersCandidatesCandidateDetails;
	'candidates.createFromResumeForJob': SmartRecruitersCandidatesCandidateDetails;
	'candidates.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.deleteApplication': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.deleteTags': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.get': SmartRecruitersCandidatesCandidateDetails;
	'candidates.getApplication': SmartRecruitersApplication;
	'candidates.getConsentStatus': SmartRecruitersCandidateConsentStatus;
	'candidates.getOnboardingStatus': SmartRecruitersOnboardingStatus;
	'candidates.getProperties': SmartRecruitersCandidateProperties;
	'candidates.getScreeningAnswers': SmartRecruitersScreeningAnswers;
	'candidates.getStatusHistory': SmartRecruitersCandidateStatusHistoryList;
	'candidates.getTags': SmartRecruitersCandidateTags;
	'candidates.list': SmartRecruitersCandidates;
	'candidates.listConsentDecisions': SmartRecruitersCandidateConsentDecisions;
	'candidates.parseResume': SmartRecruitersParsedCandidateDetails;
	'candidates.replaceTags': SmartRecruitersCandidateTags;
	'candidates.requestConsent': SmartRecruitersConsentRequestsResults;
	'candidates.update': SmartRecruitersCandidatesCandidateDetails;
	'candidates.updateOnboardingStatus': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.updateProperties': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.updateSource': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.updateStatus': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'careerSites.get': SmartRecruitersCareerSiteConfigurationDetails;
	'careerSites.list': SmartRecruitersCareerSitesConfigurationPage;
	'company.get': SmartRecruitersCompanyConfiguration;
	'countryScopes.create': SmartRecruitersCustomScopeResponse;
	'countryScopes.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'countryScopes.list': SmartRecruitersListCustomScopesResponse;
	'countryScopes.replace': SmartRecruitersCustomScopeResponse;
	'departments.create': SmartRecruitersDepartment;
	'departments.get': SmartRecruitersDepartment;
	'departments.list': SmartRecruitersDepartments;
	'events.addApplicants':
		| SmartRecruitersApplicantSummary
		| {
				/** SmartRecruiters accepted the call; it answered with no body. */ success: true;
		  };
	'events.addSessionApplicants': Array<SmartRecruitersSessionApplicants>;
	'events.addSessionInterviewers': Array<SmartRecruitersInterviewerAttendee>;
	'events.create': SmartRecruitersEventDetails;
	'events.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'events.deleteSession': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'events.get': SmartRecruitersEventDetails;
	'events.getSession': SmartRecruitersSessionDetails;
	'events.list': SmartRecruitersPagedResult;
	'events.listApplicants': SmartRecruitersApplicantSummary;
	'events.listForApplication': Array<SmartRecruitersEventDetailsResponse>;
	'events.listForCandidate': Array<SmartRecruitersEventDetailsResponse>;
	'events.listPoolApplicants': SmartRecruitersPagedResult;
	'events.moveSessionApplicants': Array<SmartRecruitersSessionApplicants>;
	'events.removeSessionInterviewers': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'events.update': SmartRecruitersEventDetails;
	'hiringProcesses.get': SmartRecruitersHiringProcess;
	'hiringProcesses.list': SmartRecruitersHiringProcesses;
	'hiringTeam.add': SmartRecruitersHiringTeamMemberResponse;
	'hiringTeam.list': SmartRecruitersHiringTeamMembers;
	'hiringTeam.remove': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviewTemplates.create': SmartRecruitersInterviewTemplateDetails;
	'interviewTemplates.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviewTemplates.get': SmartRecruitersInterviewTemplateDetails;
	'interviewTemplates.list': SmartRecruitersPageResultDTOInterviewTemplate;
	'interviewTemplates.update': SmartRecruitersInterviewTemplateDetails;
	'interviewTimeslots.create': SmartRecruitersTimeslot;
	'interviewTimeslots.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviewTimeslots.get': SmartRecruitersTimeslot;
	'interviewTimeslots.setNoShow': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviewTimeslots.update': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviewTypes.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviewTypes.list': SmartRecruitersInterviewTypes;
	'interviewTypes.update': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviews.create': SmartRecruitersInterview;
	'interviews.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviews.get': SmartRecruitersInterviewsInterview;
	'interviews.list': SmartRecruitersInterviewsList;
	'interviews.setCandidateStatus': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviews.setInterviewerStatus': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'interviews.update': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobAdFields.get': SmartRecruitersJobAdFieldConfiguration;
	'jobAdFields.update': SmartRecruitersJobAdFieldConfiguration;
	'jobAds.create': SmartRecruitersJobsJobAdItem;
	'jobAds.get': SmartRecruitersJobsJobAdItem;
	'jobAds.list': SmartRecruitersJobAds;
	'jobAds.listPostings': SmartRecruitersPublicationList;
	'jobAds.publish': SmartRecruitersJobAdPublicationScheduled;
	'jobAds.unpublish': SmartRecruitersJobAdUnpublishScheduled;
	'jobAds.update': SmartRecruitersJobsJobAdItem;
	'jobApplications.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobApplications.get': SmartRecruitersJobApplication;
	'jobApplications.getConsentDecision': SmartRecruitersConsentView;
	'jobApplications.requestConsent': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobInterviewTemplates.getForApplication':
		| SmartRecruitersJobLevelInterviewTemplateExternal
		| {
				/** SmartRecruiters accepted the call; it answered with no body. */ success: true;
		  };
	'jobInterviewTemplates.getForStage':
		| (
				| SmartRecruitersJobLevelInterviewTemplateExternal
				| SmartRecruitersBaseResult
		  )
		| {
				/** SmartRecruiters accepted the call; it answered with no body. */ success: true;
		  };
	'jobInterviewTemplates.listForJob': SmartRecruitersJobLevelInterviewTemplatesExternal;
	'jobInterviewTemplates.searchByApplications': SmartRecruitersJobLevelInterviewTemplateSearch;
	'jobInterviewTemplates.update': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobInterviewTemplates.updateInterviewers': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobInterviewTemplates.upsertForStage': SmartRecruitersJobLevelInterviewTemplateExternal;
	'jobProperties.activate': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobProperties.addDependentValues': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobProperties.addDependents': SmartRecruitersDependentJobProperties;
	'jobProperties.archiveValue': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobProperties.create': SmartRecruitersJobPropertyDefinition;
	'jobProperties.createValue': SmartRecruitersJobPropertyValueDefinition;
	'jobProperties.deactivate': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobProperties.get': SmartRecruitersJobPropertyDefinition;
	'jobProperties.getDependentValues': SmartRecruitersDependentJobPropertyValues;
	'jobProperties.list': SmartRecruitersJobPropertyDefinitionList;
	'jobProperties.listDependentValues': SmartRecruitersDependentJobPropertyValuesRelations;
	'jobProperties.listDependents': SmartRecruitersDependentJobProperties;
	'jobProperties.listValues': SmartRecruitersJobPropertyValueDefinitionList;
	'jobProperties.removeDependent': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobProperties.removeDependentValue': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobProperties.unarchiveValue': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobProperties.update': SmartRecruitersJobPropertyDefinition;
	'jobProperties.updateTranslations': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobProperties.updateValue': SmartRecruitersJobPropertyValueDefinition;
	'jobProperties.updateValueTranslations': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.clearUnpublishDate': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.create': SmartRecruitersJobDetails;
	'jobs.get': SmartRecruitersJobsJobDetails;
	'jobs.getLatestApproval': SmartRecruitersJobApproval;
	'jobs.getNote': SmartRecruitersJobNote;
	'jobs.getStatusHistory': SmartRecruitersJobStatusHistory;
	'jobs.getUnpublishDate': SmartRecruitersUnpublishOnResponse;
	'jobs.list': SmartRecruitersJobs;
	'jobs.listPublications': SmartRecruitersPublicationList;
	'jobs.publish': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.replace': SmartRecruitersJobsJobDetails;
	'jobs.setUnpublishDate': SmartRecruitersUnpublishOnResponse;
	'jobs.unpublish': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.update': SmartRecruitersJobsJobDetails;
	'jobs.updateHeadcount': SmartRecruitersHeadcountUpdateAccepted;
	'jobs.updateNote': SmartRecruitersJobNote;
	'jobs.updateStatus': SmartRecruitersJobStatusUpdate;
	'managedSteps.get': SmartRecruitersManagedStepsExternal;
	'managedSteps.update': SmartRecruitersManagedStepsExternal;
	'messageTemplates.create': SmartRecruitersMessageTemplateWithCriteriaPublicDto;
	'messageTemplates.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'messageTemplates.get': SmartRecruitersMessageTemplateWithCriteriaPublicDto;
	'messageTemplates.list': SmartRecruitersMessageTemplateWithCriteriaPublicDto;
	'messageTemplates.update': SmartRecruitersMessageTemplateWithCriteriaPublicDto;
	'messages.deleteShare': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'messages.list': {
		/** This page of results. */
		messages: SmartRecruitersMessagesView;
		/** Pass as pageId to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'messages.share': SmartRecruitersMessageDetails;
	'notificationPreferences.getEmployee': Array<SmartRecruitersEmployeePreferenceWithIdExternal>;
	'notificationPreferences.getGlobal': SmartRecruitersGlobalPreferencesViewExternal;
	'notificationPreferences.listEmployees': SmartRecruitersEmployeePreferencesViewExternal;
	'notificationPreferences.listTypes': Array<SmartRecruitersNotificationTypeViewExternal>;
	'notificationPreferences.saveEmployee': Array<SmartRecruitersEmployeePreferenceWithIdExternal>;
	'notificationPreferences.updateEmployee': SmartRecruitersEmployeePreferencesViewExternal;
	'notificationPreferences.updateGlobal': SmartRecruitersGlobalPreferencesViewExternal;
	'notificationPreferences.updatePreference': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'offerProperties.list': SmartRecruitersOfferPropertiesDefinition;
	'offers.get': SmartRecruitersOffer;
	'offers.getDocument': FileOutput;
	'offers.getLatestApproval': SmartRecruitersOffersApprovalRequest;
	'offers.list': SmartRecruitersOffers;
	'offers.listDocuments': SmartRecruitersOfferDocumentsList;
	'offers.listForApplication': SmartRecruitersOffers;
	'onboarding.getActivityAttachment': FileOutput;
	'onboarding.getAssignment': SmartRecruitersSmartonboardAssignment;
	'onboarding.getNewHire': SmartRecruitersNewHire;
	'onboarding.getPdfFormAnswers': FileOutput;
	'onboarding.getProcess': SmartRecruitersOnboardingProcess;
	'onboarding.getWebFormAnswers': SmartRecruitersWebFormAnswers;
	'onboarding.getWebFormFields': SmartRecruitersWebFormFieldsMetadata;
	'onboarding.listActivityAttachments': SmartRecruitersActivityAssignmentAttachments;
	'onboarding.listAssignments': SmartRecruitersAssignments;
	'positions.create': SmartRecruitersJobPosition;
	'positions.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'positions.get': SmartRecruitersJobPosition;
	'positions.list': SmartRecruitersJobPositions;
	'positions.update': SmartRecruitersJobPosition;
	'postings.apply': SmartRecruitersApplyApiResponse;
	'postings.get': SmartRecruitersPosting;
	'postings.getApplicationStatus': SmartRecruitersApplicationStatusInfo;
	'postings.getApplyConfiguration': SmartRecruitersApplyConfiguration;
	'postings.list': SmartRecruitersPostingList;
	'postings.listDepartments': SmartRecruitersPostingDepartments;
	'predefinedLocations.create': SmartRecruitersPredefinedLocation;
	'predefinedLocations.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'predefinedLocations.deleteMany': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'predefinedLocations.get': SmartRecruitersPredefinedLocation;
	'predefinedLocations.list': SmartRecruitersPredefinedLocationsPage;
	'predefinedLocations.update': SmartRecruitersPredefinedLocation;
	'rejectionReasons.list': SmartRecruitersProperties;
	'reports.downloadFile': FileOutput;
	'reports.downloadLatestFile': FileOutput;
	'reports.generateFile': SmartRecruitersApiReportFileResponse;
	'reports.get': SmartRecruitersApiReportResponse;
	'reports.getFile': SmartRecruitersApiReportFileResponse;
	'reports.getLatestFile': SmartRecruitersApiReportFileResponse;
	'reports.list': SmartRecruitersApiReportsResponse;
	'reports.listFiles': SmartRecruitersApiReportFilesResponse;
	'reviews.create': SmartRecruitersReview;
	'reviews.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'reviews.get': SmartRecruitersReviewsReview;
	'reviews.list': Array<SmartRecruitersReviewsReview>;
	'reviews.update': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'schedulePreferences.get': SmartRecruitersSchedulePreferencesExternal;
	'scorecards.listCriteria': {
		jobCriteria?: Array<SmartRecruitersJobCriterion> | null;
	};
	'selfSchedules.bookInterview': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'selfSchedules.cancel': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'selfSchedules.countSlotsByRole': SmartRecruitersSelfScheduleNumberOfSlotsResponse;
	'selfSchedules.createAutomated': SmartRecruitersPublicAutomatedSelfScheduleResponse;
	'selfSchedules.get': SmartRecruitersPublicSelfSchedule;
	'selfSchedules.getForApplication': SmartRecruitersPublicApplicationSelfSchedule;
	'selfSchedules.getInterview': SmartRecruitersPublicSelfScheduleInterview;
	'selfSchedules.list': SmartRecruitersPublicSelfScheduleSearchResponse;
	'selfSchedules.listSlots': Array<SmartRecruitersPublicSelfScheduleSlot>;
	'selfSchedules.requestReschedule':
		| Record<string, SmartRecruitersJsonValue>
		| {
				/** SmartRecruiters accepted the call; it answered with no body. */ success: true;
		  };
	'selfSchedules.updateInterview': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'selfSchedules.updateInvite':
		| Record<string, SmartRecruitersJsonValue>
		| {
				/** SmartRecruiters accepted the call; it answered with no body. */ success: true;
		  };
	'sources.getByIdentifier': SmartRecruitersSourceDefinition;
	'sources.getValue': SmartRecruitersSource;
	'sources.listTypes': SmartRecruitersSourceTypes;
	'sources.listValues': SmartRecruitersSources;
	'subscriptions.activate': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.create': SmartRecruitersSubscription;
	'subscriptions.delete': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.generateSecretKey': SmartRecruitersSecretKeyPayload;
	'subscriptions.get': SmartRecruitersWebhooksSubscription;
	'subscriptions.getSecretKey': SmartRecruitersSecretKeyPayload;
	'subscriptions.list': SmartRecruitersSubscriptions;
	'subscriptions.listCallbackLog': {
		/** This page of results. */
		callbacks: SmartRecruitersCallbackRequests;
		/** Pass as page_id to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'systemRoles.list': SmartRecruitersSystemRoles;
	'urls.shorten': SmartRecruitersUrl;
	'userAccessGroups.addUsers': SmartRecruitersUsersAccessGroups;
	'userAccessGroups.list': SmartRecruitersAccessGroups;
	'userAccessGroups.removeUser': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'users.activate': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'users.create': SmartRecruitersUserEntity;
	'users.deactivate': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': SmartRecruitersUsersUserEntity;
	'users.getMe': SmartRecruitersUsersUserEntity;
	'users.list': SmartRecruitersUsers;
	'users.resetPassword': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'users.sendActivationEmail': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'users.update': SmartRecruitersUsersUserEntity;
	'users.updateAvatar': {
		/** SmartRecruiters accepted the call; it answered with no body. */
		success: true;
	};
	'withdrawalReasons.list': SmartRecruitersProperties;
};
