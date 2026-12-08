// Generated with endpoints/operation-types.ts from Greenhouse's OpenAPI spec:
// one entry per operation in greenhouse-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { greenhouseSchemaEntry } from './openapi-schema';
import { createGreenhouseOperation as op } from './operations';

export const greenhouseEndpointsNested = {
	aiOptOutStatuses: {
		list: op('aiOptOutStatuses.list'),
	},
	applicationStages: {
		list: op('applicationStages.list'),
	},
	applications: {
		convertToCandidate: op('applications.convertToCandidate'),
		create: op('applications.create'),
		delete: op('applications.delete'),
		hire: op('applications.hire'),
		list: op('applications.list'),
		move: op('applications.move'),
		moveBulk: op('applications.moveBulk'),
		reject: op('applications.reject'),
		search: op('applications.search'),
		unreject: op('applications.unreject'),
		update: op('applications.update'),
	},
	appliedCandidateTags: {
		create: op('appliedCandidateTags.create'),
		delete: op('appliedCandidateTags.delete'),
		list: op('appliedCandidateTags.list'),
	},
	approvalFlows: {
		create: op('approvalFlows.create'),
		list: op('approvalFlows.list'),
		replaceApproverGroups: op('approvalFlows.replaceApproverGroups'),
		requestApprovals: op('approvalFlows.requestApprovals'),
		update: op('approvalFlows.update'),
	},
	approverGroups: {
		list: op('approverGroups.list'),
		replaceApprover: op('approverGroups.replaceApprover'),
	},
	approvers: {
		list: op('approvers.list'),
	},
	attachments: {
		create: op('attachments.create'),
		delete: op('attachments.delete'),
		list: op('attachments.list'),
	},
	blockedSpamSources: {
		create: op('blockedSpamSources.create'),
		createMany: op('blockedSpamSources.createMany'),
		delete: op('blockedSpamSources.delete'),
		deleteMany: op('blockedSpamSources.deleteMany'),
		list: op('blockedSpamSources.list'),
		update: op('blockedSpamSources.update'),
		updateMany: op('blockedSpamSources.updateMany'),
	},
	boardApplications: {
		submit: op('boardApplications.submit'),
	},
	boardDegrees: {
		list: op('boardDegrees.list'),
	},
	boardDepartments: {
		get: op('boardDepartments.get'),
		list: op('boardDepartments.list'),
	},
	boardDisciplines: {
		list: op('boardDisciplines.list'),
	},
	boardJobs: {
		get: op('boardJobs.get'),
		list: op('boardJobs.list'),
	},
	boardOffices: {
		get: op('boardOffices.get'),
		list: op('boardOffices.list'),
	},
	boardSchools: {
		list: op('boardSchools.list'),
	},
	boardSections: {
		get: op('boardSections.get'),
		list: op('boardSections.list'),
	},
	boards: {
		get: op('boards.get'),
	},
	bulkRequests: {
		get: op('bulkRequests.get'),
		list: op('bulkRequests.list'),
	},
	candidateAttributeTypes: {
		list: op('candidateAttributeTypes.list'),
	},
	candidateEducations: {
		create: op('candidateEducations.create'),
		delete: op('candidateEducations.delete'),
		list: op('candidateEducations.list'),
	},
	candidateEmployments: {
		create: op('candidateEmployments.create'),
		delete: op('candidateEmployments.delete'),
		list: op('candidateEmployments.list'),
	},
	candidateTags: {
		create: op('candidateTags.create'),
		delete: op('candidateTags.delete'),
		list: op('candidateTags.list'),
	},
	candidates: {
		anonymize: op('candidates.anonymize'),
		create: op('candidates.create'),
		createMany: op('candidates.createMany'),
		delete: op('candidates.delete'),
		list: op('candidates.list'),
		merge: op('candidates.merge'),
		search: op('candidates.search'),
		update: op('candidates.update'),
	},
	closeReasons: {
		list: op('closeReasons.list'),
	},
	customFieldDepartments: {
		create: op('customFieldDepartments.create'),
		delete: op('customFieldDepartments.delete'),
		list: op('customFieldDepartments.list'),
	},
	customFieldDependencies: {
		list: op('customFieldDependencies.list'),
	},
	customFieldOffices: {
		create: op('customFieldOffices.create'),
		delete: op('customFieldOffices.delete'),
		list: op('customFieldOffices.list'),
	},
	customFieldOptions: {
		create: op('customFieldOptions.create'),
		createMany: op('customFieldOptions.createMany'),
		delete: op('customFieldOptions.delete'),
		deleteMany: op('customFieldOptions.deleteMany'),
		list: op('customFieldOptions.list'),
		update: op('customFieldOptions.update'),
		updateMany: op('customFieldOptions.updateMany'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	defaultInterviewers: {
		list: op('defaultInterviewers.list'),
	},
	demographicAnswerOptions: {
		list: op('demographicAnswerOptions.list'),
	},
	demographicAnswers: {
		list: op('demographicAnswers.list'),
	},
	demographicQuestionSets: {
		list: op('demographicQuestionSets.list'),
	},
	demographicQuestions: {
		list: op('demographicQuestions.list'),
	},
	departments: {
		create: op('departments.create'),
		delete: op('departments.delete'),
		deleteMany: op('departments.deleteMany'),
		list: op('departments.list'),
		update: op('departments.update'),
		updateMany: op('departments.updateMany'),
	},
	eeoc: {
		list: op('eeoc.list'),
	},
	emailTemplates: {
		list: op('emailTemplates.list'),
	},
	focusCandidateAttributes: {
		list: op('focusCandidateAttributes.list'),
	},
	futureJobPermissions: {
		create: op('futureJobPermissions.create'),
		delete: op('futureJobPermissions.delete'),
		list: op('futureJobPermissions.list'),
	},
	interviewKits: {
		list: op('interviewKits.list'),
		update: op('interviewKits.update'),
	},
	interviewMedia: {
		list: op('interviewMedia.list'),
	},
	interviewerTags: {
		list: op('interviewerTags.list'),
	},
	interviewers: {
		list: op('interviewers.list'),
	},
	interviews: {
		create: op('interviews.create'),
		delete: op('interviews.delete'),
		list: op('interviews.list'),
		update: op('interviews.update'),
	},
	jobBoardCustomLocations: {
		list: op('jobBoardCustomLocations.list'),
	},
	jobBoards: {
		list: op('jobBoards.list'),
	},
	jobCandidateAttributes: {
		list: op('jobCandidateAttributes.list'),
	},
	jobHiringManagers: {
		create: op('jobHiringManagers.create'),
		delete: op('jobHiringManagers.delete'),
		list: op('jobHiringManagers.list'),
	},
	jobInterviewStages: {
		list: op('jobInterviewStages.list'),
	},
	jobInterviews: {
		list: op('jobInterviews.list'),
	},
	jobNotes: {
		create: op('jobNotes.create'),
		delete: op('jobNotes.delete'),
		list: op('jobNotes.list'),
		update: op('jobNotes.update'),
	},
	jobOwners: {
		create: op('jobOwners.create'),
		delete: op('jobOwners.delete'),
		list: op('jobOwners.list'),
	},
	jobPostLocations: {
		create: op('jobPostLocations.create'),
		delete: op('jobPostLocations.delete'),
		list: op('jobPostLocations.list'),
	},
	jobPostSearchableLocations: {
		list: op('jobPostSearchableLocations.list'),
	},
	jobPosts: {
		create: op('jobPosts.create'),
		list: op('jobPosts.list'),
		update: op('jobPosts.update'),
	},
	jobs: {
		create: op('jobs.create'),
		createMany: op('jobs.createMany'),
		list: op('jobs.list'),
		search: op('jobs.search'),
		update: op('jobs.update'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		list: op('notes.list'),
		update: op('notes.update'),
		updateMany: op('notes.updateMany'),
	},
	offers: {
		create: op('offers.create'),
		list: op('offers.list'),
		update: op('offers.update'),
	},
	offices: {
		create: op('offices.create'),
		list: op('offices.list'),
		update: op('offices.update'),
		updateMany: op('offices.updateMany'),
	},
	openings: {
		create: op('openings.create'),
		createMany: op('openings.createMany'),
		delete: op('openings.delete'),
		deleteMany: op('openings.deleteMany'),
		list: op('openings.list'),
		update: op('openings.update'),
		updateMany: op('openings.updateMany'),
	},
	payInputRanges: {
		list: op('payInputRanges.list'),
	},
	payInputs: {
		list: op('payInputs.list'),
	},
	prospectDetails: {
		list: op('prospectDetails.list'),
	},
	prospectPoolStages: {
		list: op('prospectPoolStages.list'),
	},
	prospectPools: {
		list: op('prospectPools.list'),
	},
	referrers: {
		create: op('referrers.create'),
		list: op('referrers.list'),
	},
	rejectionDetails: {
		list: op('rejectionDetails.list'),
		update: op('rejectionDetails.update'),
	},
	rejectionReasons: {
		get: op('rejectionReasons.get'),
		list: op('rejectionReasons.list'),
	},
	scorecardCandidateAttributes: {
		list: op('scorecardCandidateAttributes.list'),
	},
	scorecardQuestionAnswerOptions: {
		list: op('scorecardQuestionAnswerOptions.list'),
	},
	scorecardQuestionAnswers: {
		list: op('scorecardQuestionAnswers.list'),
	},
	scorecardQuestionCandidateAttributes: {
		create: op('scorecardQuestionCandidateAttributes.create'),
		list: op('scorecardQuestionCandidateAttributes.list'),
		update: op('scorecardQuestionCandidateAttributes.update'),
	},
	scorecardQuestionOptions: {
		create: op('scorecardQuestionOptions.create'),
		list: op('scorecardQuestionOptions.list'),
		update: op('scorecardQuestionOptions.update'),
	},
	scorecardQuestions: {
		create: op('scorecardQuestions.create'),
		list: op('scorecardQuestions.list'),
		update: op('scorecardQuestions.update'),
	},
	scorecards: {
		create: op('scorecards.create'),
		list: op('scorecards.list'),
		update: op('scorecards.update'),
	},
	sources: {
		list: op('sources.list'),
	},
	trackingLinks: {
		list: op('trackingLinks.list'),
	},
	userEmails: {
		create: op('userEmails.create'),
		list: op('userEmails.list'),
	},
	userJobPermissions: {
		create: op('userJobPermissions.create'),
		createMany: op('userJobPermissions.createMany'),
		delete: op('userJobPermissions.delete'),
		list: op('userJobPermissions.list'),
	},
	userRoles: {
		list: op('userRoles.list'),
	},
	users: {
		activate: op('users.activate'),
		activateBulk: op('users.activateBulk'),
		create: op('users.create'),
		createMany: op('users.createMany'),
		deactivate: op('users.deactivate'),
		deactivateBulk: op('users.deactivateBulk'),
		list: op('users.list'),
		revokePermissions: op('users.revokePermissions'),
		revokePermissionsBulk: op('users.revokePermissionsBulk'),
		update: op('users.update'),
		updateMany: op('users.updateMany'),
	},
} as const;

export const greenhouseEndpointSchemas = {
	'aiOptOutStatuses.list': greenhouseSchemaEntry('aiOptOutStatuses.list'),
	'applicationStages.list': greenhouseSchemaEntry('applicationStages.list'),
	'applications.convertToCandidate': greenhouseSchemaEntry(
		'applications.convertToCandidate',
	),
	'applications.create': greenhouseSchemaEntry('applications.create'),
	'applications.delete': greenhouseSchemaEntry('applications.delete'),
	'applications.hire': greenhouseSchemaEntry('applications.hire'),
	'applications.list': greenhouseSchemaEntry('applications.list'),
	'applications.move': greenhouseSchemaEntry('applications.move'),
	'applications.moveBulk': greenhouseSchemaEntry('applications.moveBulk'),
	'applications.reject': greenhouseSchemaEntry('applications.reject'),
	'applications.search': greenhouseSchemaEntry('applications.search'),
	'applications.unreject': greenhouseSchemaEntry('applications.unreject'),
	'applications.update': greenhouseSchemaEntry('applications.update'),
	'appliedCandidateTags.create': greenhouseSchemaEntry(
		'appliedCandidateTags.create',
	),
	'appliedCandidateTags.delete': greenhouseSchemaEntry(
		'appliedCandidateTags.delete',
	),
	'appliedCandidateTags.list': greenhouseSchemaEntry(
		'appliedCandidateTags.list',
	),
	'approvalFlows.create': greenhouseSchemaEntry('approvalFlows.create'),
	'approvalFlows.list': greenhouseSchemaEntry('approvalFlows.list'),
	'approvalFlows.replaceApproverGroups': greenhouseSchemaEntry(
		'approvalFlows.replaceApproverGroups',
	),
	'approvalFlows.requestApprovals': greenhouseSchemaEntry(
		'approvalFlows.requestApprovals',
	),
	'approvalFlows.update': greenhouseSchemaEntry('approvalFlows.update'),
	'approverGroups.list': greenhouseSchemaEntry('approverGroups.list'),
	'approverGroups.replaceApprover': greenhouseSchemaEntry(
		'approverGroups.replaceApprover',
	),
	'approvers.list': greenhouseSchemaEntry('approvers.list'),
	'attachments.create': greenhouseSchemaEntry('attachments.create'),
	'attachments.delete': greenhouseSchemaEntry('attachments.delete'),
	'attachments.list': greenhouseSchemaEntry('attachments.list'),
	'blockedSpamSources.create': greenhouseSchemaEntry(
		'blockedSpamSources.create',
	),
	'blockedSpamSources.createMany': greenhouseSchemaEntry(
		'blockedSpamSources.createMany',
	),
	'blockedSpamSources.delete': greenhouseSchemaEntry(
		'blockedSpamSources.delete',
	),
	'blockedSpamSources.deleteMany': greenhouseSchemaEntry(
		'blockedSpamSources.deleteMany',
	),
	'blockedSpamSources.list': greenhouseSchemaEntry('blockedSpamSources.list'),
	'blockedSpamSources.update': greenhouseSchemaEntry(
		'blockedSpamSources.update',
	),
	'blockedSpamSources.updateMany': greenhouseSchemaEntry(
		'blockedSpamSources.updateMany',
	),
	'boardApplications.submit': greenhouseSchemaEntry('boardApplications.submit'),
	'boardDegrees.list': greenhouseSchemaEntry('boardDegrees.list'),
	'boardDepartments.get': greenhouseSchemaEntry('boardDepartments.get'),
	'boardDepartments.list': greenhouseSchemaEntry('boardDepartments.list'),
	'boardDisciplines.list': greenhouseSchemaEntry('boardDisciplines.list'),
	'boardJobs.get': greenhouseSchemaEntry('boardJobs.get'),
	'boardJobs.list': greenhouseSchemaEntry('boardJobs.list'),
	'boardOffices.get': greenhouseSchemaEntry('boardOffices.get'),
	'boardOffices.list': greenhouseSchemaEntry('boardOffices.list'),
	'boardSchools.list': greenhouseSchemaEntry('boardSchools.list'),
	'boardSections.get': greenhouseSchemaEntry('boardSections.get'),
	'boardSections.list': greenhouseSchemaEntry('boardSections.list'),
	'boards.get': greenhouseSchemaEntry('boards.get'),
	'bulkRequests.get': greenhouseSchemaEntry('bulkRequests.get'),
	'bulkRequests.list': greenhouseSchemaEntry('bulkRequests.list'),
	'candidateAttributeTypes.list': greenhouseSchemaEntry(
		'candidateAttributeTypes.list',
	),
	'candidateEducations.create': greenhouseSchemaEntry(
		'candidateEducations.create',
	),
	'candidateEducations.delete': greenhouseSchemaEntry(
		'candidateEducations.delete',
	),
	'candidateEducations.list': greenhouseSchemaEntry('candidateEducations.list'),
	'candidateEmployments.create': greenhouseSchemaEntry(
		'candidateEmployments.create',
	),
	'candidateEmployments.delete': greenhouseSchemaEntry(
		'candidateEmployments.delete',
	),
	'candidateEmployments.list': greenhouseSchemaEntry(
		'candidateEmployments.list',
	),
	'candidateTags.create': greenhouseSchemaEntry('candidateTags.create'),
	'candidateTags.delete': greenhouseSchemaEntry('candidateTags.delete'),
	'candidateTags.list': greenhouseSchemaEntry('candidateTags.list'),
	'candidates.anonymize': greenhouseSchemaEntry('candidates.anonymize'),
	'candidates.create': greenhouseSchemaEntry('candidates.create'),
	'candidates.createMany': greenhouseSchemaEntry('candidates.createMany'),
	'candidates.delete': greenhouseSchemaEntry('candidates.delete'),
	'candidates.list': greenhouseSchemaEntry('candidates.list'),
	'candidates.merge': greenhouseSchemaEntry('candidates.merge'),
	'candidates.search': greenhouseSchemaEntry('candidates.search'),
	'candidates.update': greenhouseSchemaEntry('candidates.update'),
	'closeReasons.list': greenhouseSchemaEntry('closeReasons.list'),
	'customFieldDepartments.create': greenhouseSchemaEntry(
		'customFieldDepartments.create',
	),
	'customFieldDepartments.delete': greenhouseSchemaEntry(
		'customFieldDepartments.delete',
	),
	'customFieldDepartments.list': greenhouseSchemaEntry(
		'customFieldDepartments.list',
	),
	'customFieldDependencies.list': greenhouseSchemaEntry(
		'customFieldDependencies.list',
	),
	'customFieldOffices.create': greenhouseSchemaEntry(
		'customFieldOffices.create',
	),
	'customFieldOffices.delete': greenhouseSchemaEntry(
		'customFieldOffices.delete',
	),
	'customFieldOffices.list': greenhouseSchemaEntry('customFieldOffices.list'),
	'customFieldOptions.create': greenhouseSchemaEntry(
		'customFieldOptions.create',
	),
	'customFieldOptions.createMany': greenhouseSchemaEntry(
		'customFieldOptions.createMany',
	),
	'customFieldOptions.delete': greenhouseSchemaEntry(
		'customFieldOptions.delete',
	),
	'customFieldOptions.deleteMany': greenhouseSchemaEntry(
		'customFieldOptions.deleteMany',
	),
	'customFieldOptions.list': greenhouseSchemaEntry('customFieldOptions.list'),
	'customFieldOptions.update': greenhouseSchemaEntry(
		'customFieldOptions.update',
	),
	'customFieldOptions.updateMany': greenhouseSchemaEntry(
		'customFieldOptions.updateMany',
	),
	'customFields.create': greenhouseSchemaEntry('customFields.create'),
	'customFields.delete': greenhouseSchemaEntry('customFields.delete'),
	'customFields.list': greenhouseSchemaEntry('customFields.list'),
	'customFields.update': greenhouseSchemaEntry('customFields.update'),
	'defaultInterviewers.list': greenhouseSchemaEntry('defaultInterviewers.list'),
	'demographicAnswerOptions.list': greenhouseSchemaEntry(
		'demographicAnswerOptions.list',
	),
	'demographicAnswers.list': greenhouseSchemaEntry('demographicAnswers.list'),
	'demographicQuestionSets.list': greenhouseSchemaEntry(
		'demographicQuestionSets.list',
	),
	'demographicQuestions.list': greenhouseSchemaEntry(
		'demographicQuestions.list',
	),
	'departments.create': greenhouseSchemaEntry('departments.create'),
	'departments.delete': greenhouseSchemaEntry('departments.delete'),
	'departments.deleteMany': greenhouseSchemaEntry('departments.deleteMany'),
	'departments.list': greenhouseSchemaEntry('departments.list'),
	'departments.update': greenhouseSchemaEntry('departments.update'),
	'departments.updateMany': greenhouseSchemaEntry('departments.updateMany'),
	'eeoc.list': greenhouseSchemaEntry('eeoc.list'),
	'emailTemplates.list': greenhouseSchemaEntry('emailTemplates.list'),
	'focusCandidateAttributes.list': greenhouseSchemaEntry(
		'focusCandidateAttributes.list',
	),
	'futureJobPermissions.create': greenhouseSchemaEntry(
		'futureJobPermissions.create',
	),
	'futureJobPermissions.delete': greenhouseSchemaEntry(
		'futureJobPermissions.delete',
	),
	'futureJobPermissions.list': greenhouseSchemaEntry(
		'futureJobPermissions.list',
	),
	'interviewKits.list': greenhouseSchemaEntry('interviewKits.list'),
	'interviewKits.update': greenhouseSchemaEntry('interviewKits.update'),
	'interviewMedia.list': greenhouseSchemaEntry('interviewMedia.list'),
	'interviewerTags.list': greenhouseSchemaEntry('interviewerTags.list'),
	'interviewers.list': greenhouseSchemaEntry('interviewers.list'),
	'interviews.create': greenhouseSchemaEntry('interviews.create'),
	'interviews.delete': greenhouseSchemaEntry('interviews.delete'),
	'interviews.list': greenhouseSchemaEntry('interviews.list'),
	'interviews.update': greenhouseSchemaEntry('interviews.update'),
	'jobBoardCustomLocations.list': greenhouseSchemaEntry(
		'jobBoardCustomLocations.list',
	),
	'jobBoards.list': greenhouseSchemaEntry('jobBoards.list'),
	'jobCandidateAttributes.list': greenhouseSchemaEntry(
		'jobCandidateAttributes.list',
	),
	'jobHiringManagers.create': greenhouseSchemaEntry('jobHiringManagers.create'),
	'jobHiringManagers.delete': greenhouseSchemaEntry('jobHiringManagers.delete'),
	'jobHiringManagers.list': greenhouseSchemaEntry('jobHiringManagers.list'),
	'jobInterviewStages.list': greenhouseSchemaEntry('jobInterviewStages.list'),
	'jobInterviews.list': greenhouseSchemaEntry('jobInterviews.list'),
	'jobNotes.create': greenhouseSchemaEntry('jobNotes.create'),
	'jobNotes.delete': greenhouseSchemaEntry('jobNotes.delete'),
	'jobNotes.list': greenhouseSchemaEntry('jobNotes.list'),
	'jobNotes.update': greenhouseSchemaEntry('jobNotes.update'),
	'jobOwners.create': greenhouseSchemaEntry('jobOwners.create'),
	'jobOwners.delete': greenhouseSchemaEntry('jobOwners.delete'),
	'jobOwners.list': greenhouseSchemaEntry('jobOwners.list'),
	'jobPostLocations.create': greenhouseSchemaEntry('jobPostLocations.create'),
	'jobPostLocations.delete': greenhouseSchemaEntry('jobPostLocations.delete'),
	'jobPostLocations.list': greenhouseSchemaEntry('jobPostLocations.list'),
	'jobPostSearchableLocations.list': greenhouseSchemaEntry(
		'jobPostSearchableLocations.list',
	),
	'jobPosts.create': greenhouseSchemaEntry('jobPosts.create'),
	'jobPosts.list': greenhouseSchemaEntry('jobPosts.list'),
	'jobPosts.update': greenhouseSchemaEntry('jobPosts.update'),
	'jobs.create': greenhouseSchemaEntry('jobs.create'),
	'jobs.createMany': greenhouseSchemaEntry('jobs.createMany'),
	'jobs.list': greenhouseSchemaEntry('jobs.list'),
	'jobs.search': greenhouseSchemaEntry('jobs.search'),
	'jobs.update': greenhouseSchemaEntry('jobs.update'),
	'notes.create': greenhouseSchemaEntry('notes.create'),
	'notes.delete': greenhouseSchemaEntry('notes.delete'),
	'notes.list': greenhouseSchemaEntry('notes.list'),
	'notes.update': greenhouseSchemaEntry('notes.update'),
	'notes.updateMany': greenhouseSchemaEntry('notes.updateMany'),
	'offers.create': greenhouseSchemaEntry('offers.create'),
	'offers.list': greenhouseSchemaEntry('offers.list'),
	'offers.update': greenhouseSchemaEntry('offers.update'),
	'offices.create': greenhouseSchemaEntry('offices.create'),
	'offices.list': greenhouseSchemaEntry('offices.list'),
	'offices.update': greenhouseSchemaEntry('offices.update'),
	'offices.updateMany': greenhouseSchemaEntry('offices.updateMany'),
	'openings.create': greenhouseSchemaEntry('openings.create'),
	'openings.createMany': greenhouseSchemaEntry('openings.createMany'),
	'openings.delete': greenhouseSchemaEntry('openings.delete'),
	'openings.deleteMany': greenhouseSchemaEntry('openings.deleteMany'),
	'openings.list': greenhouseSchemaEntry('openings.list'),
	'openings.update': greenhouseSchemaEntry('openings.update'),
	'openings.updateMany': greenhouseSchemaEntry('openings.updateMany'),
	'payInputRanges.list': greenhouseSchemaEntry('payInputRanges.list'),
	'payInputs.list': greenhouseSchemaEntry('payInputs.list'),
	'prospectDetails.list': greenhouseSchemaEntry('prospectDetails.list'),
	'prospectPoolStages.list': greenhouseSchemaEntry('prospectPoolStages.list'),
	'prospectPools.list': greenhouseSchemaEntry('prospectPools.list'),
	'referrers.create': greenhouseSchemaEntry('referrers.create'),
	'referrers.list': greenhouseSchemaEntry('referrers.list'),
	'rejectionDetails.list': greenhouseSchemaEntry('rejectionDetails.list'),
	'rejectionDetails.update': greenhouseSchemaEntry('rejectionDetails.update'),
	'rejectionReasons.get': greenhouseSchemaEntry('rejectionReasons.get'),
	'rejectionReasons.list': greenhouseSchemaEntry('rejectionReasons.list'),
	'scorecardCandidateAttributes.list': greenhouseSchemaEntry(
		'scorecardCandidateAttributes.list',
	),
	'scorecardQuestionAnswerOptions.list': greenhouseSchemaEntry(
		'scorecardQuestionAnswerOptions.list',
	),
	'scorecardQuestionAnswers.list': greenhouseSchemaEntry(
		'scorecardQuestionAnswers.list',
	),
	'scorecardQuestionCandidateAttributes.create': greenhouseSchemaEntry(
		'scorecardQuestionCandidateAttributes.create',
	),
	'scorecardQuestionCandidateAttributes.list': greenhouseSchemaEntry(
		'scorecardQuestionCandidateAttributes.list',
	),
	'scorecardQuestionCandidateAttributes.update': greenhouseSchemaEntry(
		'scorecardQuestionCandidateAttributes.update',
	),
	'scorecardQuestionOptions.create': greenhouseSchemaEntry(
		'scorecardQuestionOptions.create',
	),
	'scorecardQuestionOptions.list': greenhouseSchemaEntry(
		'scorecardQuestionOptions.list',
	),
	'scorecardQuestionOptions.update': greenhouseSchemaEntry(
		'scorecardQuestionOptions.update',
	),
	'scorecardQuestions.create': greenhouseSchemaEntry(
		'scorecardQuestions.create',
	),
	'scorecardQuestions.list': greenhouseSchemaEntry('scorecardQuestions.list'),
	'scorecardQuestions.update': greenhouseSchemaEntry(
		'scorecardQuestions.update',
	),
	'scorecards.create': greenhouseSchemaEntry('scorecards.create'),
	'scorecards.list': greenhouseSchemaEntry('scorecards.list'),
	'scorecards.update': greenhouseSchemaEntry('scorecards.update'),
	'sources.list': greenhouseSchemaEntry('sources.list'),
	'trackingLinks.list': greenhouseSchemaEntry('trackingLinks.list'),
	'userEmails.create': greenhouseSchemaEntry('userEmails.create'),
	'userEmails.list': greenhouseSchemaEntry('userEmails.list'),
	'userJobPermissions.create': greenhouseSchemaEntry(
		'userJobPermissions.create',
	),
	'userJobPermissions.createMany': greenhouseSchemaEntry(
		'userJobPermissions.createMany',
	),
	'userJobPermissions.delete': greenhouseSchemaEntry(
		'userJobPermissions.delete',
	),
	'userJobPermissions.list': greenhouseSchemaEntry('userJobPermissions.list'),
	'userRoles.list': greenhouseSchemaEntry('userRoles.list'),
	'users.activate': greenhouseSchemaEntry('users.activate'),
	'users.activateBulk': greenhouseSchemaEntry('users.activateBulk'),
	'users.create': greenhouseSchemaEntry('users.create'),
	'users.createMany': greenhouseSchemaEntry('users.createMany'),
	'users.deactivate': greenhouseSchemaEntry('users.deactivate'),
	'users.deactivateBulk': greenhouseSchemaEntry('users.deactivateBulk'),
	'users.list': greenhouseSchemaEntry('users.list'),
	'users.revokePermissions': greenhouseSchemaEntry('users.revokePermissions'),
	'users.revokePermissionsBulk': greenhouseSchemaEntry(
		'users.revokePermissionsBulk',
	),
	'users.update': greenhouseSchemaEntry('users.update'),
	'users.updateMany': greenhouseSchemaEntry('users.updateMany'),
} satisfies RequiredPluginEndpointSchemas<typeof greenhouseEndpointsNested>;

export const greenhouseEndpointMeta = {
	'aiOptOutStatuses.list': {
		riskLevel: 'read',
		description:
			"Lists each candidate's latest confirmed decision to opt out of AI-assisted review, per job. A decision appears only once the candidate has an application on that job. A candidate who opts back in gets a new record with `opted_out: false`, so an `updated_at` sync sees the change. A candidate with no record has no confirmed decision, which is not the same as opting in. It is available only to organizations with Talent Matching. Callers must be Site Admins, service accounts, or Job Admins who can view AI opt-out status. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:ai_opt_out_statuses:list.",
	},
	'applicationStages.list': {
		riskLevel: 'read',
		description:
			"Lists one row per interview stage on each candidate application's job, with entry and exit times and days in stage. A stage the application never entered has a null `entered_at`. To list stage definitions, use `GET /v3/job_interview_stages`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:application_stages:list.",
	},
	'applications.convertToCandidate': {
		riskLevel: 'write',
		description:
			"Converts a prospect application into a candidate application on `job_id` and returns the candidate application. The prospect application stays, with its status set to `converted`. If the organization allows only one active application per job, the call returns an existing active application on `job_id` instead. In that case, the call ignores `to_job_interview_stage_id`. It copies the prospect's source and referrer onto the existing application when they are set. If the existing application was itself converted from a prospect, the call changes nothing. Requires harvest:applications:convert_to_candidate.",
	},
	'applications.create': {
		riskLevel: 'write',
		description:
			'Creates a candidate application on a job, or a prospect application, for an existing candidate and returns it. To create a candidate with their first application, use `POST /v3/candidates`. Requires harvest:applications:create.',
	},
	'applications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a candidate application with its interviews, scorecards, offers and rejection details. The candidate and their other applications remain. When it is the candidate's last application, a prospect application with the same source and referrer replaces it. Without the prospects feature, deleting a candidate's last application returns a 422 and deletes nothing. It cannot be undone. To record the outcome instead, use `POST /v3/applications/{id}/reject`. Requires harvest:applications:destroy.",
	},
	'applications.hire': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Hires a candidate application, a step the API cannot undo, and returns no body. It accepts the approved offer or creates one, and fills an opening on the job, adding an opening if needed. Filling the job's last open opening closes the job, unless it hires continuously and has not met its hiring goal. The call marks interviews awaiting feedback and sent take-home tests complete, and deletes the application's other unfinished interviews. It schedules the candidate survey email when the organization has an active survey. After the response, it sends hire notifications and webhooks, and publishes the hire to Greenhouse Onboarding for organizations using it. Requires harvest:applications:hire.",
	},
	'applications.list': {
		riskLevel: 'read',
		description:
			'Lists applications, the records that place a candidate on a job or in the prospect pipeline. To search by free text, hiring team, department or office, use `GET /v3/applications/search`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:applications:list.',
	},
	'applications.move': {
		riskLevel: 'destructive',
		description:
			"Moves an application to another stage on its job, or with `to_job_id` to another job, and returns no body. Without `to_stage_id` or `to_job_id`, it advances to the next stage. Moving to the stage it is already on does nothing. It runs the target stage's automation rules, which can email the candidate. Moving to another job deletes the application's take-home tests and interviews. Completed ones stay when their stage and step exist on the new job. Requires harvest:applications:move.",
	},
	'applications.moveBulk': {
		riskLevel: 'destructive',
		description:
			'Queues one `POST /v3/applications/{id}/move` per row of `data` and returns a `bulk_action_uuid` before any move runs. Each row succeeds or fails on its own. A row fails if its application changed after the request was created. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:applications:move.',
	},
	'applications.reject': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Rejects an in-process application with a rejection reason and returns no body. It also marks interviews awaiting feedback complete and deletes the application's other open interviews. It rejects the application's current offer and notifies the application's followers. It schedules the candidate survey email when the organization has an active survey. Requires harvest:applications:reject.",
	},
	'applications.search': {
		riskLevel: 'read',
		description:
			'Searches applications by free text and by job, hiring team, department, office, tag or stage outcome. To page through every application or fetch applications by id, use `GET /v3/applications`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:applications:list.',
	},
	'applications.unreject': {
		riskLevel: 'write',
		description:
			'Unrejects a rejected application, putting it back in process on the stage it was rejected from, and returns no body. It also clears the rejection reason and details, cancels a pending rejection email and reopens the rejected offer. It adds unscheduled interviews for steps on the current stage that have none. It does not restore interviews deleted at rejection. Requires harvest:applications:unreject.',
	},
	'applications.update': {
		riskLevel: 'write',
		description:
			"Updates an application's source, referrer, recruiter, coordinator, prospect pool, dates and custom fields, and returns it. To change its stage or status, use `POST /v3/applications/{id}/move`, `POST /v3/applications/{id}/reject`, `POST /v3/applications/{id}/unreject` or `POST /v3/applications/{id}/hire`. Requires harvest:applications:update.",
	},
	'appliedCandidateTags.create': {
		riskLevel: 'write',
		description:
			'Applies an existing candidate tag to a candidate and returns the applied candidate tag. If the candidate already has the tag, returns the existing applied candidate tag. To create a new tag first, use `POST /v3/candidate_tags`. Requires harvest:applied_candidate_tags:create.',
	},
	'appliedCandidateTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a tag from a candidate by deleting the applied candidate tag with this id, from `GET /v3/applied_candidate_tags`. The tag stays in the organization. To delete it from every candidate, use `DELETE /v3/candidate_tags/{id}`. Requires harvest:applied_candidate_tags:destroy.',
	},
	'appliedCandidateTags.list': {
		riskLevel: 'read',
		description:
			'Lists applied candidate tags, each linking one candidate to one candidate tag by id. Read tag names from `GET /v3/candidate_tags`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:applied_candidate_tags:list.',
	},
	'approvalFlows.create': {
		riskLevel: 'write',
		description:
			'Creates an approval flow on a job or offer and returns it with its approver groups. No approver is asked until `POST /v3/approval_flows/{id}/request_approvals` starts the flow. Without `offer_id`, an `offer_candidate` flow also replaces the flow on each unsent job offer whose approvals were not requested. These replacements finish after the response, so read the new offer flows from `GET /v3/approval_flows` filtered by offer ids. To change the groups of an existing flow, use `PUT /v3/approval_flows/{id}/replace_approver_groups`. The call fails with a not found error when approvals are turned off for the organization. Requires harvest:approval_flows:create.',
	},
	'approvalFlows.list': {
		riskLevel: 'read',
		description:
			"Lists approval flows on jobs and offers, with each flow's type and approval status. Read each flow's groups from `GET /v3/approver_groups` and their approvers from `GET /v3/approvers`. The call returns an empty list when approvals are turned off for the organization. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:approval_flows:list.",
	},
	'approvalFlows.replaceApproverGroups': {
		riskLevel: 'destructive',
		description:
			'Replaces every approver group on an approval flow with the given ordered groups and returns the flow with them. On a started flow, it also restarts approval, clearing earlier decisions and emailing approval requests again. To swap one approver and keep the rest, use `PUT /v3/approver_groups/{id}/replace_approver`. The call fails with a not found error when approvals are turned off for the organization. Requires harvest:approval_flows:replace_approver_groups.',
	},
	'approvalFlows.requestApprovals': {
		riskLevel: 'destructive',
		description:
			'Starts an approval flow by emailing approval requests to its first group. When the flow is not `sequential`, it emails every group instead. The call fails if the flow has no approver groups or has already started. It also fails for an `offer_candidate` flow without an `offer_id`. The call fails with a forbidden error when approvals are turned off, unless the acting user created the job. Requires harvest:approval_flows:request_approvals.',
	},
	'approvalFlows.update': {
		riskLevel: 'write',
		description:
			'Updates whether an approval flow asks its approver groups one at a time or all at once, and returns it. The flow must be `pending`, and an `approved` or `rejected` flow returns a 422 error. An `open_job` flow can change only while its job is a draft. To change the groups or their approvers, use `PUT /v3/approval_flows/{id}/replace_approver_groups`. The call fails with a not found error when approvals are turned off for the organization. Requires harvest:approval_flows:update.',
	},
	'approverGroups.list': {
		riskLevel: 'read',
		description:
			'Lists approver groups, the ordered steps of an approval flow, with how many approvals each step needs. Read the approvers in each group from `GET /v3/approvers`. The call returns an empty list when approvals are turned off for the organization. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:approver_groups:list.',
	},
	'approverGroups.replaceApprover': {
		riskLevel: 'destructive',
		description:
			"Replaces one approver in an approver group with another user, leaving the rest of the flow unchanged. When the group's approvers have already been asked, the new approver is emailed an approval request too. To replace every group on a flow, use `PUT /v3/approval_flows/{id}/replace_approver_groups`. A group that is already approved or rejected cannot be changed, and the call returns 422. A group on an `open_job` flow cannot be changed while the job is open, and the call returns 422. The call fails with a forbidden error when approvals are turned off for the organization. Requires harvest:approver_groups:replace_approver.",
	},
	'approvers.list': {
		riskLevel: 'read',
		description:
			"Lists approvers, the users assigned to approve in each approver group, with each one's status. The call returns an empty list when approvals are turned off for the organization. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:approvers:list.",
	},
	'attachments.create': {
		riskLevel: 'destructive',
		description:
			"Attaches a file to an application and returns the attachment. Uploading a `resume` or `cover_letter` turns the application's existing one of that type into `other`. A `take_home_test` submits the application's open take-home test, which can email graders, and fails when there is no open take-home test. An `offer_letter` replaces every document on the current offer, signed letters included, and may restart its approvals. A `signed_offer_letter` replaces signed letters on every offer version. Both offer letter types fail when the application has no offer. A request rejected for no open take-home test or no offer attaches nothing. Requires harvest:attachments:create.",
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an attachment from its application. Deleting a `resume` also removes the application's resume score and its parsed-resume search entry. It cannot be undone. Requires harvest:attachments:destroy.",
	},
	'attachments.list': {
		riskLevel: 'read',
		description:
			'Lists files attached to applications, such as resumes, cover letters, take-home tests and offer documents. Each `url` expires after seven days, so list the attachment again for a fresh link. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:attachments:list.',
	},
	'blockedSpamSources.create': {
		riskLevel: 'write',
		description:
			"Adds a blocklist entry that rejects job board applications from an IP address, CIDR range, email address or email domain. Applications already received from the source are not rejected. The user must be a Site Admin, and the organization must have Real Talent's Block spam sources feature. Requires harvest:blocked_spam_sources:create.",
	},
	'blockedSpamSources.createMany': {
		riskLevel: 'write',
		description:
			"Queues one blocked spam source per row of `data` and returns a `bulk_action_uuid` before any is created. Each row succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. The user must be a Site Admin, and the organization must have Real Talent's Block spam sources feature. Requires harvest:blocked_spam_sources:create.",
	},
	'blockedSpamSources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a blocked spam source, so job board applications from it stop being rejected. Applications that the source already rejected stay rejected. To restore one, use `POST /v3/applications/{id}/unreject`. It cannot be undone. The user must be a Site Admin, and the organization must have Real Talent's Block spam sources feature. Requires harvest:blocked_spam_sources:destroy.",
	},
	'blockedSpamSources.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Queues one deletion per blocked spam source id in `data` and returns a `bulk_action_uuid` before any is deleted. Each row succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Deletions cannot be undone. Applications that the deleted entries already rejected stay rejected. The user must be a Site Admin, and the organization must have Real Talent's Block spam sources feature. Requires harvest:blocked_spam_sources:destroy.",
	},
	'blockedSpamSources.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's blocked spam sources: IP addresses, CIDR ranges, email addresses and email domains. The organization must have Real Talent's Block spam sources feature. A user who is not a Site Admin gets an empty list or is refused. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:blocked_spam_sources:list.",
	},
	'blockedSpamSources.update': {
		riskLevel: 'write',
		description:
			"Updates the `note` on a blocked spam source. The user must be a Site Admin, and the organization must have Real Talent's Block spam sources feature. Requires harvest:blocked_spam_sources:update.",
	},
	'blockedSpamSources.updateMany': {
		riskLevel: 'write',
		description:
			"Queues one `note` update per row of `data` and returns a `bulk_action_uuid` before any update runs. Each row succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. The user must be a Site Admin, and the organization must have Real Talent's Block spam sources feature. Requires harvest:blocked_spam_sources:update.",
	},
	'boardApplications.submit': {
		riskLevel: 'destructive',
		description: 'Submit an application using the Greenhouse Job Board API.',
	},
	'boardDegrees.list': {
		riskLevel: 'read',
		description: 'List Degrees using the Greenhouse Job Board API.',
	},
	'boardDepartments.get': {
		riskLevel: 'read',
		description: 'Retrieve a department using the Greenhouse Job Board API.',
	},
	'boardDepartments.list': {
		riskLevel: 'read',
		description: 'List departments using the Greenhouse Job Board API.',
	},
	'boardDisciplines.list': {
		riskLevel: 'read',
		description: 'List Disciplines using the Greenhouse Job Board API.',
	},
	'boardJobs.get': {
		riskLevel: 'read',
		description: 'Retrieve a job using the Greenhouse Job Board API.',
	},
	'boardJobs.list': {
		riskLevel: 'read',
		description: 'List jobs using the Greenhouse Job Board API.',
	},
	'boardOffices.get': {
		riskLevel: 'read',
		description: 'Retrieve an office using the Greenhouse Job Board API.',
	},
	'boardOffices.list': {
		riskLevel: 'read',
		description: 'List offices using the Greenhouse Job Board API.',
	},
	'boardSchools.list': {
		riskLevel: 'read',
		description: 'List Schools using the Greenhouse Job Board API.',
	},
	'boardSections.get': {
		riskLevel: 'read',
		description: 'Retrieve a section using the Greenhouse Job Board API.',
	},
	'boardSections.list': {
		riskLevel: 'read',
		description: 'List sections using the Greenhouse Job Board API.',
	},
	'boards.get': {
		riskLevel: 'read',
		description: 'Retrieve job board using the Greenhouse Job Board API.',
	},
	'bulkRequests.get': {
		riskLevel: 'read',
		description:
			'Retrieves a bulk request as a one-item array, with its status, row counts and links to its per-row result files. It finds only requests that the calling client application started, for bulk endpoints that its scopes cover. The links expire after a few minutes, so call again for fresh ones. The request and its result files are deleted after `expires_at`. Requires harvest:openings:create.',
	},
	'bulkRequests.list': {
		riskLevel: 'read',
		description:
			"Lists the bulk requests started by the calling client application, with each request's status and row counts. It returns only requests for bulk endpoints that the token's scopes cover. For per-row result files, use `GET /v3/bulk_requests/{bulk_action_uuid}`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:openings:create.",
	},
	'candidateAttributeTypes.list': {
		riskLevel: 'read',
		description:
			"Lists candidate attribute types, a job's scorecard categories such as Skills or Qualifications that group its attributes. To list the attributes configured on a job, use `GET /v3/job_candidate_attributes`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:candidate_attribute_types:list.",
	},
	'candidateEducations.create': {
		riskLevel: 'write',
		description:
			"Adds an education entry to a candidate's profile and returns it. It also recomputes which of the candidate's educations is `latest`. Requires harvest:candidate_educations:create.",
	},
	'candidateEducations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an education entry from a candidate's profile and recomputes which remaining education is `latest`. It cannot be undone. V3 has no update endpoint for educations, so correct an entry by deleting it and calling `POST /v3/candidate_educations`. Requires harvest:candidate_educations:destroy.",
	},
	'candidateEducations.list': {
		riskLevel: 'read',
		description:
			'Lists education entries on candidate profiles, one row per entry, with school, degree and discipline as option ids. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:candidate_educations:list.',
	},
	'candidateEmployments.create': {
		riskLevel: 'write',
		description:
			"Adds a work history entry to a candidate's profile and returns it. It also recomputes which of the candidate's employments is `latest`. Requires harvest:candidate_employments:create.",
	},
	'candidateEmployments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a work history entry from a candidate's profile and recomputes which remaining employment is `latest`. It cannot be undone. V3 has no update endpoint for employments, so correct an entry by deleting it and calling `POST /v3/candidate_employments`. Requires harvest:candidate_employments:destroy.",
	},
	'candidateEmployments.list': {
		riskLevel: 'read',
		description:
			'Lists work history entries on candidate profiles, one row per employer and title. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:candidate_employments:list.',
	},
	'candidateTags.create': {
		riskLevel: 'write',
		description:
			'Creates a candidate tag in the organization and returns it. To apply it to a candidate, use `POST /v3/applied_candidate_tags`. The user must be a Site Admin or have the Manage company metadata permission. Requires harvest:candidate_tags:create.',
	},
	'candidateTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a candidate tag and removes it from every candidate that has it. To untag one candidate, use `DELETE /v3/applied_candidate_tags/{id}`. The user must be a Site Admin or have the Manage company metadata permission. The deletion finishes after the response. It cannot be undone. Requires harvest:candidate_tags:destroy.',
	},
	'candidateTags.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's candidate tags, the tag names available to apply to candidates. To see which candidates have a tag, use `GET /v3/applied_candidate_tags`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:candidate_tags:list.",
	},
	'candidates.anonymize': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Anonymizes the groups of personal data named in `fields` on a candidate and returns the candidate. For a candidate with more than five applications, anonymizing finishes after the response. In that case the response returns only a message. Read the outcome from `GET /v3/candidates`. It cannot be undone. Requires harvest:candidates:anonymize.',
	},
	'candidates.create': {
		riskLevel: 'write',
		description:
			"Creates a candidate with one application and returns both. If you leave out `application`, the candidate becomes a prospect with no job. The prospect goes into the organization's default prospect pool, if one is set. To add an application to an existing candidate, use `POST /v3/applications`. Requires harvest:candidates:create.",
	},
	'candidates.createMany': {
		riskLevel: 'write',
		description:
			'Queues one candidate creation per row of `data` and returns a `bulk_action_uuid` before any candidate is created. Each row works like `POST /v3/candidates` and succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:candidates:create.',
	},
	'candidates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a candidate with their applications, attachments and notes. To remove personal data but keep hiring records, use `PATCH /v3/candidates/{id}/anonymize`. No API call can undo it. Requires harvest:candidates:destroy.',
	},
	'candidates.list': {
		riskLevel: 'read',
		description:
			"Lists candidates and prospects with their profile fields. To filter by job, stage, recruiter or free text, use `GET /v3/candidates/search`. Read each candidate's applications from `GET /v3/applications`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:candidates:list.",
	},
	'candidates.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Merges the candidate in `secondary_candidate_id` into the candidate at `{id}` and returns the merged candidate. The secondary candidate's applications and history move to the primary, and the secondary candidate is deleted. When both candidates are active on the same job or prospect pool, the secondary's application may merge into the primary's. The merged secondary application is then deleted. If either candidate is private or cannot be emailed, the merged candidate is too. It cannot be undone. Requires harvest:candidates:merge.",
	},
	'candidates.search': {
		riskLevel: 'read',
		description:
			'Searches candidates and prospects by free text and pipeline filters such as job, stage and recruiter. It returns one result per person. To page through every candidate or filter by email, use `GET /v3/candidates`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:candidates:list.',
	},
	'candidates.update': {
		riskLevel: 'write',
		description:
			"Updates a candidate's profile fields and returns the candidate. An array field you send replaces the existing list, except `custom_fields`, which updates only the fields given. Requires harvest:candidates:update.",
	},
	'closeReasons.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's close reasons, the reasons recorded on an opening when it closes. For reasons an application was rejected, use `GET /v3/rejection_reasons`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:close_reasons:list.",
	},
	'customFieldDepartments.create': {
		riskLevel: 'write',
		description:
			'Makes a custom field visible on one more department and returns the pairing. Once a field has any department rows, it is visible only on those departments. The custom field must have a `field_type` of `job`, `offer`, `opening` or `agency_question`. The user must be a Site Admin or have the Manage custom fields permission. Requires harvest:custom_field_departments:create.',
	},
	'customFieldDepartments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes a department from a custom field's visibility list. Deleting a field's last department row makes it visible on every department again. The user must be a Site Admin or have the Manage custom fields permission. Requires harvest:custom_field_departments:destroy.",
	},
	'customFieldDepartments.list': {
		riskLevel: 'read',
		description:
			'Lists the department pairings that restrict where custom fields are visible. A custom field with no department pairings is visible on every department. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:custom_field_departments:list.',
	},
	'customFieldDependencies.list': {
		riskLevel: 'read',
		description:
			"Lists dependencies where a child custom field shows only while its parent holds a value in `parent_custom_field_option_ids` or `parent_boolean_values`. When both are empty, the child shows unless its parent is hidden, including by scoping in `/v3/custom_field_offices` or `/v3/custom_field_departments`. Only job, opening and offer field dependencies appear, and the list is empty if the organization uses no dependencies. A hidden child drops any value you write, so find its parent with `child_custom_field_ids` and set both in one request. When `option_mappings` has an entry for the parent's current option, a select child keeps only the options it lists. In organizations that use `option_mappings`, a select child's value is not kept while its single-select parent is unanswered. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:custom_field_dependencies:list.",
	},
	'customFieldOffices.create': {
		riskLevel: 'write',
		description:
			'Makes a custom field visible on one more office and returns the pairing. Once a field has any office rows, it is visible only on those offices. The custom field must have a `field_type` of `job`, `offer`, `opening` or `agency_question`. The user must be a Site Admin or have the Manage custom fields permission. Requires harvest:custom_field_offices:create.',
	},
	'customFieldOffices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes an office from a custom field's visibility list. Deleting a field's last office row makes it visible on every office again. The user must be a Site Admin or have the Manage custom fields permission. Requires harvest:custom_field_offices:destroy.",
	},
	'customFieldOffices.list': {
		riskLevel: 'read',
		description:
			'Lists the office pairings that restrict where custom fields are visible. A custom field with no office pairings is visible on every office. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:custom_field_offices:list.',
	},
	'customFieldOptions.create': {
		riskLevel: 'write',
		description:
			"Creates an option on a `single_select` or `multi_select` custom field and returns it. Sending an archived option's `name` restores that option under its original `id`. Requires harvest:custom_field_options:create.",
	},
	'customFieldOptions.createMany': {
		riskLevel: 'write',
		description:
			'Queues the creation of many options and returns a `bulk_action_uuid` before any option is created. Each row works like `POST /v3/custom_field_options` and succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:custom_field_options:create.',
	},
	'customFieldOptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archives an option so it cannot be selected. Records that already have the option selected keep it. Archiving also clears the option as a default value and removes its dependency mappings. To restore it, use `POST /v3/custom_field_options` with the same `name`. Deleting an already archived option succeeds and changes nothing, so retries are safe. Archived options still appear in `GET /v3/custom_field_options` unless you pass `active=true`. Requires harvest:custom_field_options:destroy.',
	},
	'customFieldOptions.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Queues the archiving of many options by id and returns a `bulk_action_uuid` before any option is archived. Each row works like `DELETE /v3/custom_field_options/{id}`. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:custom_field_options:destroy.',
	},
	'customFieldOptions.list': {
		riskLevel: 'read',
		description:
			'Lists the options of select custom fields, including archived options. Filter by `custom_field_ids` or `custom_field_key` to get the options of one field. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:custom_field_options:list.',
	},
	'customFieldOptions.update': {
		riskLevel: 'write',
		description:
			"Updates an option's `name`, `sort_order` or `external_id` and returns it. A request for an archived option returns a not-found error. To restore one, use `POST /v3/custom_field_options` with its `name`. Requires harvest:custom_field_options:update.",
	},
	'customFieldOptions.updateMany': {
		riskLevel: 'write',
		description:
			'Queues updates to many options and returns a `bulk_action_uuid` before any update runs. Each row succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:custom_field_options:update.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description:
			'Creates a custom field and returns it. Job, opening and offer fields also accept `required`, `office_ids` and `department_ids`, which the request schema does not list. Job fields also accept `require_approval`, `expose_in_job_board_api`, `api_only`, `use_for_job_approvals` and `use_for_offer_approvals`. Opening fields also accept `require_approval`, and offer fields accept `trigger_new_version`. Offer fields do not accept `private`, and opening fields do not accept `generate_email_token`. User attribute fields accept only `name`, `value_type`, `field_type`, `required`, `description` and `custom_field_options`. Requires harvest:custom_fields:create.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a custom field by marking it inactive, so it still appears in `GET /v3/custom_fields` with `active` false. Cleanup of its dependencies and links finishes after the response. If cleanup fails, the field becomes active again. A field used as a permission rule filter cannot be deleted: the call returns `422` until the field is removed from those rules. It cannot be restored through the API. Requires harvest:custom_fields:destroy.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Lists custom fields of every `field_type`, including archived fields. To list the options of a select field, use `GET /v3/custom_field_options`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:custom_fields:list.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description:
			'Updates a custom field and returns it. You cannot change `field_type` or `value_type`, so create a new field to change either. Job, opening and offer fields also accept `required`, which the request schema does not list. Job fields also accept `require_approval`, `expose_in_job_board_api`, `api_only`, `use_for_job_approvals` and `use_for_offer_approvals`. Opening fields also accept `require_approval`, and offer fields accept `trigger_new_version`. Offer fields do not accept `private`, and user attribute fields accept only `name`, `description` and `required`. Requires harvest:custom_fields:update.',
	},
	'defaultInterviewers.list': {
		riskLevel: 'read',
		description:
			'Lists the users pre-selected as the default interview panel for each interview kit. Defaults set as interviewer groups or hiring-team roles are not included. To list the interviewers on actual interviews, use `GET /v3/interviewers`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:default_interviewers:list.',
	},
	'demographicAnswerOptions.list': {
		riskLevel: 'read',
		description:
			'Lists the choices offered on demographic questions, including free-text and decline-to-answer options. Users who are not Site Admins get an empty list. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:demographic_answer_options:list.',
	},
	'demographicAnswers.list': {
		riskLevel: 'read',
		description:
			"Lists applicants' answers to demographic questions, one row per selected option, with any free-form text. Only Site Admins with access to private data and EEOC reports see answers. Other users get an empty list. To read the questions and choices, use `GET /v3/demographic_questions` and `GET /v3/demographic_answer_options`. For the legally mandated questionnaire, use `GET /v3/eeoc`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:demographic_answers:list.",
	},
	'demographicQuestionSets.list': {
		riskLevel: 'read',
		description:
			"Lists the groups of demographic questions that collect applicant self-identification data. Users who are not Site Admins get an empty list. To list a set's questions, filter `GET /v3/demographic_questions` by `demographic_question_set_ids`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:demographic_question_sets:list.",
	},
	'demographicQuestions.list': {
		riskLevel: 'read',
		description:
			"Lists demographic questions asked of applicants, with each question's set and answer type. Users who are not Site Admins get an empty list. To list a question's choices, use `GET /v3/demographic_answer_options`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:demographic_questions:list.",
	},
	'departments.create': {
		riskLevel: 'write',
		description:
			'Creates a department and returns it. Requires harvest:departments:create.',
	},
	'departments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a department. Child departments move up to the deleted department's parent. Pass `replacement_department_id` or `external_replacement_department_id` to move the department's jobs and users onto another department, as the Greenhouse UI does; without one, they are left without this department. The replacement can be any other department in the organization, including a child of the deleted one. Deleting sends the `Department deleted` webhook and is recorded in the change log. When the department or its replacement has more than 1,000 jobs, the deletion is queued and the endpoint returns 202. The requesting user must be a Site Admin. Requires harvest:departments:destroy.",
	},
	'departments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Queues one deletion per department id and returns before any department is deleted. Each row succeeds or fails on its own; read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Bulk delete does not support a replacement department; it only deletes, removing each department from its jobs and users. To move jobs and users onto another department instead, use `DELETE /v3/departments/{id}` with `replacement_department_id`. Child departments move up to the deleted department's parent. The user must be a Site Admin. Requires harvest:departments:destroy.",
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'Lists departments, with `parent_id` and `external_parent_id` for walking the department tree. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:departments:list.',
	},
	'departments.update': {
		riskLevel: 'write',
		description:
			'Updates a department and returns it. Changing the parent queues a sync of users and jobs for permission rules that filter by office or department. Requires harvest:departments:update.',
	},
	'departments.updateMany': {
		riskLevel: 'write',
		description:
			'Queues updates to many departments and returns a `bulk_action_uuid` before any update runs. Each row succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:departments:update.',
	},
	'eeoc.list': {
		riskLevel: 'read',
		description:
			'Lists voluntary EEOC self-identification responses, one per application, with race, gender, veteran and disability status. Only Site Admins with access to private data and EEOC reports see these responses. Every other user gets an empty list. For organization-defined questions, use `GET /v3/demographic_answers`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:eeoc:list.',
	},
	'emailTemplates.list': {
		riskLevel: 'read',
		description:
			"Lists reusable email templates for candidates and the hiring team, with subject, body, sender and cc settings. The list holds only organization-wide templates and the caller's own personal templates. Each template has either `html_body` or `body`, never both, depending on whether its `email_type` is HTML or plain text. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:email_templates:list.",
	},
	'focusCandidateAttributes.list': {
		riskLevel: 'read',
		description:
			'Lists the scorecard attributes that each interview kit marks as focus attributes. Each row holds ids only. Read attribute names from `GET /v3/job_candidate_attributes`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:focus_candidate_attributes:list.',
	},
	'futureJobPermissions.create': {
		riskLevel: 'write',
		description:
			'Grants a user a role on future jobs, optionally limited to a department, office or both, and returns the permission. A user holds one future job permission per department and office pair. Posting an existing pair replaces its role. When the granted user is a Site Admin, the call creates nothing and returns no body. The permission does not grant the role on existing jobs. For roles on existing jobs, use `POST /v3/user_job_permissions`. Requires harvest:future_job_permissions:create.',
	},
	'futureJobPermissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a future job permission, so jobs created later do not grant its role. Roles it already granted on existing jobs stay in place. To remove them, use `DELETE /v3/user_job_permissions/{id}`. The call also removes the user as a default approver from approval flows they lose access to. This can remove them from every approval flow. Requires harvest:future_job_permissions:destroy.',
	},
	'futureJobPermissions.list': {
		riskLevel: 'read',
		description:
			'Lists future job permissions, each granting one user a role on jobs created later. Users other than Site Admins and service accounts get an empty list. A null `department_id` or `office_id` matches every department or office. For roles on existing jobs, use `GET /v3/user_job_permissions`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:future_job_permissions:list.',
	},
	'interviewKits.list': {
		riskLevel: 'read',
		description:
			"Lists interview kits, the per-interview packets on a job's interview plan that hold Interview Prep and scorecard questions. Edits to Interview Prep show in `exercises` here, not in `instructions` on `GET /v3/job_interviews`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:interview_kits:list.",
	},
	'interviewKits.update': {
		riskLevel: 'write',
		description:
			"Replaces a kit's Interview Prep, the `exercises` content interviewers read before the interview, and returns the kit. To add instruction lines to the kit's question list, use `POST /v3/scorecard_questions`. The user must be a Site Admin, or a Job Admin who can edit the job's interview plan. When a kit has no Interview Prep of its own, `exercises` shows the `instructions` from its `job_interview`. Requires harvest:interview_kits:update.",
	},
	'interviewMedia.list': {
		riskLevel: 'read',
		description:
			'Lists the recordings and transcripts that Greenhouse AI notetaking created for interviews, as temporary download links. Each `video_url` and `transcript_url` expires after 7 days, so list the media again for a fresh link. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:interview_media:list.',
	},
	'interviewerTags.list': {
		riskLevel: 'read',
		description:
			'Lists the interviewer tags, called Interviewer Groups in the Greenhouse UI, defined for the organization. To see which tags a user has, request the `interviewer_tags` field on `GET /v3/users`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:interviewer_tags:list.',
	},
	'interviewers.list': {
		riskLevel: 'read',
		description:
			"Lists the panel members on interviews, one row per interviewer on each interview, whether a user or an external email. A row with a `user_id` and a null `scorecard_id` has no submitted scorecard. That scorecard is due only when the interview's `status` on `GET /v3/interviews` is `awaiting_feedback` or `received`. To read the default panel for an interview kit, use `GET /v3/default_interviewers`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:interviewers:list.",
	},
	'interviews.create': {
		riskLevel: 'destructive',
		description:
			"Records an interview already scheduled on an external calendar against an application and returns it. The call schedules scorecard reminders. If the caller can advance the application, the call also moves it to the interview's stage. Requires harvest:interviews:create.",
	},
	'interviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancels an interview that is scheduled or awaiting feedback and deletes it. If Greenhouse created a candidate calendar event for the interview, the call deletes that event and notifies the candidate. The call does not delete the interviewers' calendar event, so remove it in their calendar. Sometimes the interview is reset for rescheduling instead of deleted. That happens when it is the only interview on its step and the candidate is in that step's stage. Requires harvest:interviews:destroy.",
	},
	'interviews.list': {
		riskLevel: 'read',
		description:
			'Lists interviews on applications with their time window, location, organizer, video link and status. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:interviews:list.',
	},
	'interviews.update': {
		riskLevel: 'destructive',
		description:
			"Updates the time, location, video link, external event id, organizer or panel of an interview and returns it. If Greenhouse created a candidate calendar event for the interview, the call updates that event and notifies the candidate. The call does not change the interviewers' calendar event or notify interviewers. Make the same edit in their calendar. Changing `ends_at` schedules a new scorecard reminder. An interview whose step is inactive cannot be updated. Requires harvest:interviews:update.",
	},
	'jobBoardCustomLocations.list': {
		riskLevel: 'read',
		description:
			'Lists the custom location values that admins maintain for each job board. Job post locations of type `custom_list` use these values. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_board_custom_locations:list.',
	},
	'jobBoards.list': {
		riskLevel: 'read',
		description:
			'Lists job boards, the internal or external destinations an organization publishes job posts to. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_boards:list.',
	},
	'jobCandidateAttributes.list': {
		riskLevel: 'read',
		description:
			'Lists the scorecard attributes on jobs, the traits interviewers rate candidates on, each linked to its `candidate_attribute_type_id`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_candidate_attributes:list.',
	},
	'jobHiringManagers.create': {
		riskLevel: 'write',
		description:
			'Makes a user a hiring manager on a job and returns the job hiring manager row. To add a recruiter, coordinator or sourcer, use `POST /v3/job_owners`. Requires harvest:job_hiring_managers:create.',
	},
	'jobHiringManagers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes a user's hiring manager role on a job, given the row `id` from `GET /v3/job_hiring_managers`. To remove a recruiter, coordinator or sourcer, use `DELETE /v3/job_owners/{id}`. Requires harvest:job_hiring_managers:destroy.",
	},
	'jobHiringManagers.list': {
		riskLevel: 'read',
		description:
			'Lists job hiring managers, the rows that make a user a hiring manager on a job. For recruiters, coordinators and sourcers, use `GET /v3/job_owners`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_hiring_managers:list.',
	},
	'jobInterviewStages.list': {
		riskLevel: 'read',
		description:
			"Lists the stages of jobs' interview plans. To list the interview slots inside a stage, use `GET /v3/job_interviews`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_interview_stages:list.",
	},
	'jobInterviews.list': {
		riskLevel: 'read',
		description:
			"Lists the interview slots on jobs' interview plans, each belonging to a job interview stage. Pass a slot's `id` as `job_interview_id` to `POST /v3/interviews`. A slot's `summary` and `instructions` are copied when the slot is added. For the current Interview Prep, read `exercises` from `GET /v3/interview_kits`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_interviews:list.",
	},
	'jobNotes.create': {
		riskLevel: 'write',
		description:
			'Creates a note on a job, authored by `user_id`, and returns it. Requires harvest:job_notes:create.',
	},
	'jobNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a job note. It cannot be undone. The user must be a Site Admin or the note's author. For a private note, the user also needs private job notes access. Requires harvest:job_notes:destroy.",
	},
	'jobNotes.list': {
		riskLevel: 'read',
		description:
			'Lists notes attached to jobs. For candidate notes, use `GET /v3/notes`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_notes:list.',
	},
	'jobNotes.update': {
		riskLevel: 'write',
		description:
			"Updates the `body` or `visibility` of a job note. Omitted fields stay unchanged. The user must be a Site Admin or the note's author. For a private note, the user also needs private job notes access. Requires harvest:job_notes:update.",
	},
	'jobOwners.create': {
		riskLevel: 'write',
		description:
			"Adds a user to a job's hiring team as recruiter, coordinator or sourcer, and returns the job owner row. To add a hiring manager, use `POST /v3/job_hiring_managers`. When `candidate_responsibility` is set, the user replaces the job's responsible recruiter or coordinator. Greenhouse finishes reassigning existing candidates to that user after the response returns. Requires harvest:job_owners:create.",
	},
	'jobOwners.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a user from one hiring team role on a job, given the job owner row `id` from `GET /v3/job_owners`. To remove a hiring manager, use `DELETE /v3/job_hiring_managers/{id}`. Requires harvest:job_owners:destroy.',
	},
	'jobOwners.list': {
		riskLevel: 'read',
		description:
			"Lists job owners, the rows that put a user on a job's hiring team as recruiter, coordinator or sourcer. For hiring managers, use `GET /v3/job_hiring_managers`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_owners:list.",
	},
	'jobPostLocations.create': {
		riskLevel: 'write',
		description:
			'Adds a location to a job post and returns the new job post location. Requires harvest:job_post_locations:create.',
	},
	'jobPostLocations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a location from its job post. Pass the job post location `id` from `GET /v3/job_post_locations` filtered by `job_post_ids`, not the job post id. Requires harvest:job_post_locations:destroy.',
	},
	'jobPostLocations.list': {
		riskLevel: 'read',
		description:
			'Lists the locations attached to job posts, one row per post and location. `GET /v3/job_posts` does not return locations, so filter this list by job post. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_post_locations:list.',
	},
	'jobPostSearchableLocations.list': {
		riskLevel: 'read',
		description:
			'Lists the structured locations of job posts that job board feeds use, with city, region, postal code, country and coordinates. Job board feeds such as Indeed can identify each location as `{job_post_id}_{id}`, built from the two ids returned here. For the locations shown on a post, use `GET /v3/job_post_locations`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_post_searchable_locations:list.',
	},
	'jobPosts.create': {
		riskLevel: 'write',
		description:
			'Creates a job post by copying an existing post onto a job board, on the same job as the original. Requires harvest:job_posts:create.',
	},
	'jobPosts.list': {
		riskLevel: 'read',
		description:
			'Lists job posts, the candidate-facing listings of jobs, each published to one job board. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:job_posts:list.',
	},
	'jobPosts.update': {
		riskLevel: 'destructive',
		description:
			"Updates a job post's title or content. Use `job_application_status` to publish the post or return it to draft. Requires harvest:job_posts:update.",
	},
	'jobs.create': {
		riskLevel: 'write',
		description:
			"Creates a job as a copy of an existing job, usually a template, with `number_of_openings` new openings. The copy takes the template's hiring team, interview plan and job posts. When approvals are enabled, a non-confidential job uses the default approval flow for its department and offices, not the template's. The job stays `draft` if that flow includes an `open_job` approval, and opens at once otherwise. The job's approvals are not requested yet, so request them with `POST /v3/approval_flows/{id}/request_approvals`. Requires harvest:jobs:create.",
	},
	'jobs.createMany': {
		riskLevel: 'write',
		description:
			'Queues one job creation per row of `data` and returns a `bulk_action_uuid` before any job is created. Each row works like `POST /v3/jobs` and succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:jobs:create.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'Lists jobs, template jobs included. To match free text or filter by a hiring team member, use `GET /v3/jobs/search`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:jobs:list.',
	},
	'jobs.search': {
		riskLevel: 'read',
		description:
			'Searches jobs by name, requisition id, opening id or job post title, with hiring team and custom field filters. To page through every job or filter by timestamps, use `GET /v3/jobs`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:jobs:list.',
	},
	'jobs.update': {
		riskLevel: 'write',
		description:
			"Updates a job's details, department, offices and custom fields, and returns the updated job. Changing `requisition_id`, the department or an approval custom field restarts the job's started approvals. To open or close a job, open or close its openings with `PATCH /v3/openings/{id}`. Requires harvest:jobs:update.",
	},
	'notes.create': {
		riskLevel: 'write',
		description:
			'Creates a candidate note, logged email or activity-feed entry, chosen by `note_type`, and returns it. Requires harvest:notes:create.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a candidate note. It cannot be undone. Only `NOTE`, `EMAIL`, `FEEDBACK`, `TOUCHPOINT`, `LINKEDIN_NOTE` and `LINKEDIN_INMAIL` notes can be deleted. Other types, such as `ACTIVITY` and `INTERVIEW`, return a 422. The user must be a Site Admin or the note's author. Requires harvest:notes:destroy.",
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'Lists candidate notes of every type, including logged emails, activity entries and read-only entries such as interview notes. For structured interview feedback, use `GET /v3/scorecards`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:notes:list.',
	},
	'notes.update': {
		riskLevel: 'write',
		description:
			"Updates the `body` or `visibility` of a candidate note. Only `NOTE`, `TOUCHPOINT` and `FEEDBACK` notes can be edited, and other types return `422`. Greenhouse internal integrations can edit any note type. Omitted fields stay unchanged. The user must be a Site Admin or the note's author. Requires harvest:notes:update.",
	},
	'notes.updateMany': {
		riskLevel: 'write',
		description:
			"Queues one note update per row of `data` and returns a `bulk_action_uuid` before any update runs. Each row works like `PATCH /v3/notes/{id}` with the note's `id` added, and succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:notes:update.",
	},
	'offers.create': {
		riskLevel: 'destructive',
		description:
			'Creates an offer on an application and returns it. If the application already has an offer, the call updates it, or adds a version when a version-triggering field changes. The call clears omitted `starts_on` and `opening_id` values, and omitted custom fields on a new version, unlike `PATCH /v3/offers/{id}`. If the job has an `offer_candidate` approval flow, each new offer or version gets its own copy of that flow. Start each copy with `POST /v3/approval_flows/{id}/request_approvals`. When the token acts as a user, that user must be able to view and edit offers on the job. Requires harvest:offers:create.',
	},
	'offers.list': {
		riskLevel: 'read',
		description:
			'Lists offers on applications, including superseded `Deprecated` versions unless `current_only` is `true`. A token acting as a user gets only offers on jobs where that user can view and edit offers. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:offers:list.',
	},
	'offers.update': {
		riskLevel: 'destructive',
		description:
			"Updates an offer and returns the application's latest offer. Changing a version-triggering field creates a new version with a new `id` and marks this one `Deprecated`. If the job has an `offer_candidate` approval flow, the new version gets an unstarted copy of that flow. The new version then needs approval again. When the token acts as a user, that user must be able to view and edit offers on the job. Requires harvest:offers:update.",
	},
	'offices.create': {
		riskLevel: 'write',
		description:
			'Creates an office and returns it. A child office inherits the custom field restrictions of its parent office. Requires harvest:offices:create.',
	},
	'offices.list': {
		riskLevel: 'read',
		description:
			'Lists offices, with `parent_id` and `external_parent_id` for walking the office tree. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:offices:list.',
	},
	'offices.update': {
		riskLevel: 'write',
		description:
			'Updates an office and returns it. Changing the parent queues a sync of users and jobs for permission rules that filter by office or department. Requires harvest:offices:update.',
	},
	'offices.updateMany': {
		riskLevel: 'write',
		description:
			'Queues updates to many offices and returns a `bulk_action_uuid` before any update runs. Each row succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:offices:update.',
	},
	'openings.create': {
		riskLevel: 'write',
		description:
			'Adds one open opening to a job and returns it. The call reopens a closed job, which becomes `draft` when its `open_job` approval must be redone. For a `draft` job, the call restarts an already requested `open_job` approval. For any other job, it restarts an already requested `offer_job` approval. A restarted `offer_job` approval blocks new offers until approved again. Approvals reset by reopening the job stay unstarted, so start them with `POST /v3/approval_flows/{id}/request_approvals`. Requires harvest:openings:create.',
	},
	'openings.createMany': {
		riskLevel: 'write',
		description:
			'Queues one opening creation per row of `data` and returns a `bulk_action_uuid` before any opening is created. Each row works like `POST /v3/openings` but does not restart job approvals. Each row succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:openings:create.',
	},
	'openings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a closed opening that has no offer and is not filled. It cannot be undone. To close an opening and keep it, use `PATCH /v3/openings/{id}`. Requires harvest:openings:destroy.',
	},
	'openings.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Queues one deletion per opening id in `data` and returns a `bulk_action_uuid` before any opening is deleted. Each row works like `DELETE /v3/openings/{id}` and succeeds or fails on its own. Only closed, unfilled openings with no offer are deleted, and other rows fail. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Deletions cannot be undone. Requires harvest:openings:destroy.',
	},
	'openings.list': {
		riskLevel: 'read',
		description:
			'Lists openings, the headcount slots on each job, both open and closed. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:openings:list.',
	},
	'openings.update': {
		riskLevel: 'write',
		description:
			"Updates an opening's details, or opens or closes it with `status`, and returns the opening. Closing a job's last open opening also closes the job. Reopening an opening on a closed job reopens the job, which becomes `draft` when its `open_job` approval must be redone. Reopening, changing `opening_id` or sending an approval custom field restarts a requested job approval, as `POST /v3/openings` does. Approvals reset by reopening the job stay unstarted, so start them with `POST /v3/approval_flows/{id}/request_approvals`. Requires harvest:openings:update.",
	},
	'openings.updateMany': {
		riskLevel: 'write',
		description:
			"Queues one opening update per row of `data` and returns a `bulk_action_uuid` before any update runs. Each row works like `PATCH /v3/openings/{id}` with the opening's `id` added, but does not restart job approvals. Each row succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:openings:update.",
	},
	'payInputRanges.list': {
		riskLevel: 'read',
		description:
			'Lists the minimum and maximum amount of each pay component on each job post. A `min_cents` and `max_cents` of `0` mean the range is not filled in yet, not zero pay. For the components themselves, use `GET /v3/pay_inputs`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:pay_input_ranges:list.',
	},
	'payInputs.list': {
		riskLevel: 'read',
		description:
			'Lists the pay components, such as base salary or bonus, that make up pay transparency rules. For the amounts per job post, use `GET /v3/pay_input_ranges`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:pay_inputs:list.',
	},
	'prospectDetails.list': {
		riskLevel: 'read',
		description:
			"Lists each prospect's CRM record, with its current pool, pool stage, owner, department and office. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:prospect_details:list.",
	},
	'prospectPoolStages.list': {
		riskLevel: 'read',
		description:
			'Lists the stages prospects move through within each prospect pool. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:prospect_pool_stages:list.',
	},
	'prospectPools.list': {
		riskLevel: 'read',
		description:
			'Lists prospect pools, with the departments, offices and jobs each pool is restricted to. Users without CRM access get an empty list. A pool with empty `department_ids`, `office_ids` and `job_ids` is available organization-wide. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:prospect_pools:list.',
	},
	'referrers.create': {
		riskLevel: 'write',
		description:
			'Creates an outside referrer who is not a Greenhouse user, or returns the existing one with the same name. The user must have permission to manage custom options. Requires harvest:referrers:create.',
	},
	'referrers.list': {
		riskLevel: 'read',
		description:
			'Lists referrers, the people credited with referring candidates, including outside referrers who are not Greenhouse users. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:referrers:list.',
	},
	'rejectionDetails.list': {
		riskLevel: 'read',
		description:
			"Lists rejection details, each recording one application's rejection reason, rejecting user, rejection note and rejection question answers. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:rejection_details:list.",
	},
	'rejectionDetails.update': {
		riskLevel: 'write',
		description:
			'Updates the rejection reason or rejection question answers of a rejected application and returns its rejection detail. The path `id` is the rejection detail `id` from `GET /v3/rejection_details`, not the application id. The call also logs the edited reason in an activity note on the candidate. Requires harvest:rejection_details:update.',
	},
	'rejectionReasons.get': {
		riskLevel: 'read',
		description:
			'Retrieves a rejection reason by id with its name and `type`, such as `We rejected them` or `They rejected us`. Requires harvest:rejection_reasons:show.',
	},
	'rejectionReasons.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's rejection reasons, each with a `type` such as `We rejected them` or `They rejected us`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:rejection_reasons:list.",
	},
	'scorecardCandidateAttributes.list': {
		riskLevel: 'read',
		description:
			'Lists the ratings interviewers gave scorecard attributes on each scorecard, with their optional notes. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:scorecard_candidate_attributes:list.',
	},
	'scorecardQuestionAnswerOptions.list': {
		riskLevel: 'read',
		description:
			'Lists the options interviewers picked on select-question answers, with one row per answer and option. Each row holds ids only. For option labels, use `GET /v3/scorecard_question_options`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:scorecard_question_answer_options:list.',
	},
	'scorecardQuestionAnswers.list': {
		riskLevel: 'read',
		description:
			"Lists interviewers' answers to scorecard questions. For every `answer_type`, `value` holds the answer, including the options picked on select questions. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:scorecard_question_answers:list.",
	},
	'scorecardQuestionCandidateAttributes.create': {
		riskLevel: 'write',
		description:
			"Links an interview kit question to an attribute on its job's scorecard and returns the link. It also adds the attribute to the kit's focus attributes if needed, and returns that focus attribute's id. To record an interviewer's rating of an attribute, use `POST /v3/scorecard_candidate_attributes`. The user must be a Site Admin, or a Job Admin who can edit the job's interview plan. Requires harvest:scorecard_question_candidate_attributes:create.",
	},
	'scorecardQuestionCandidateAttributes.list': {
		riskLevel: 'read',
		description:
			"Lists the links between scorecard questions and the focus attributes they ask interviewers to assess. For interviewers' ratings of attributes, use `GET /v3/scorecard_candidate_attributes`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:scorecard_question_candidate_attributes:list.",
	},
	'scorecardQuestionCandidateAttributes.update': {
		riskLevel: 'write',
		description:
			"Moves a kit question's link to another attribute on the job's scorecard and returns the link, keeping its `id`. It also adds the new attribute to the kit's focus attributes if needed. The old attribute stays a focus attribute. To change an interviewer's rating of an attribute, use `PATCH /v3/scorecard_candidate_attributes/{id}`. The user must be a Site Admin, or a Job Admin who can edit the job's interview plan. Requires harvest:scorecard_question_candidate_attributes:update.",
	},
	'scorecardQuestionOptions.create': {
		riskLevel: 'write',
		description:
			"Adds an answer option to a `single_select` or `multi_select` question on an interview kit and returns the option. The user must be a Site Admin, or a Job Admin who can edit the job's interview plan. Requires harvest:scorecard_question_options:create.",
	},
	'scorecardQuestionOptions.list': {
		riskLevel: 'read',
		description:
			'Lists the answer options of `single_select` and `multi_select` scorecard questions. Results come newest first, not in display order. To get display order, filter by `scorecard_question_ids` and `active=true`, then sort by `sort_order`. To see which options interviewers picked, use `GET /v3/scorecard_question_answer_options`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:scorecard_question_options:list.',
	},
	'scorecardQuestionOptions.update': {
		riskLevel: 'write',
		description:
			"Renames an answer option on a kit question, moves it within the question, or both, and returns the resulting option. The user must be a Site Admin, or a Job Admin who can edit the job's interview plan. Requires harvest:scorecard_question_options:update.",
	},
	'scorecardQuestions.create': {
		riskLevel: 'write',
		description:
			"Adds a question or instruction line to an interview kit and returns it without its answer options. To edit the kit's Interview Prep instead, use `PATCH /v3/interview_kits/{id}`. The user must be a Site Admin, or a Job Admin who can edit the job's interview plan. Requires harvest:scorecard_questions:create.",
	},
	'scorecardQuestions.list': {
		riskLevel: 'read',
		description:
			"Lists the questions and instruction lines on interview kits, newest first rather than in kit order. For interviewers' responses, use `GET /v3/scorecard_question_answers`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:scorecard_questions:list.",
	},
	'scorecardQuestions.update': {
		riskLevel: 'write',
		description:
			"Edits the text, `required` flag or position of a question or instruction line on an interview kit and returns it. Submitted scorecards show the new text, because they reference the question rather than a copy. Change its answer options with `PATCH /v3/scorecard_question_options/{id}` and its linked attributes with `PATCH /v3/scorecard_question_candidate_attributes/{id}`. The user must be a Site Admin, or a Job Admin who can edit the job's interview plan. Requires harvest:scorecard_questions:update.",
	},
	'scorecards.create': {
		riskLevel: 'destructive',
		description:
			"Creates a scorecard for an application against an interview kit and returns it. If the submitter already has a draft for that kit and application, it updates that draft instead. It submits the scorecard and sends progress notifications unless `status` is `draft`. Submitting links the scorecard to an interview on the kit's interview step. If there is no such interview and that step is active, it creates a completed one. Requires harvest:scorecards:create.",
	},
	'scorecards.list': {
		riskLevel: 'read',
		description:
			'Lists scorecards with their ratings, notes and status. To find feedback still owed, use `GET /v3/interviewers` instead, because a `draft` scorecard does not mean feedback is owed. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:scorecards:list.',
	},
	'scorecards.update': {
		riskLevel: 'destructive',
		description:
			'Updates draft scorecard `{id}` and returns it. It writes only `{id}`, recording `submitter_id` on it as the submitting or last-editing user, who must be an active user you can read. It submits the scorecard when `status` is `complete`. If you leave out `status`, it keeps the current status of `{id}`. Submitting has the same side effects as `POST /v3/scorecards`. Requires harvest:scorecards:update.',
	},
	'sources.list': {
		riskLevel: 'read',
		description:
			'Lists sources, the channels candidates come through, each with its sourcing strategy as `type`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:sources:list.',
	},
	'trackingLinks.list': {
		riskLevel: 'read',
		description:
			'Lists tracking links, each with its `token` and the source, referrer, job, job board and job post it ties to. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:tracking_links:list.',
	},
	'userEmails.create': {
		riskLevel: 'destructive',
		description:
			'Adds an email address to a user and returns it. If the user already has the address unverified, setting `send_verification` to `true` returns only a message. That call may also resend the verification email. A user who is not a Site Admin can add addresses only to their own account. To make it the primary address once verified, use `PATCH /v3/users/{id}` with `primary_email`. Requires harvest:user_emails:create.',
	},
	'userEmails.list': {
		riskLevel: 'read',
		description:
			"Lists the email addresses on users, primary and secondary, with whether each is verified. To see which address is a user's primary, use `GET /v3/users`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:user_emails:list.",
	},
	'userJobPermissions.create': {
		riskLevel: 'write',
		description:
			'Grants a user a role on one job and returns the user job permission. A user holds one role per job, so this replaces any role they already have on that job. For a Site Admin it creates nothing and returns no body. To grant a role on jobs created later, use `POST /v3/future_job_permissions`. Requires harvest:user_job_permissions:create.',
	},
	'userJobPermissions.createMany': {
		riskLevel: 'write',
		description:
			'Queues many user job permission grants and returns a `bulk_action_uuid` before any grant runs. Each row works like `POST /v3/user_job_permissions` and succeeds or fails on its own. A row for a Site Admin succeeds without creating a permission. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:user_job_permissions:create.',
	},
	'userJobPermissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a user job permission, removing the user's role on that job. It does not delete the user's future job permissions, which keep granting roles on matching jobs created later. To remove them, use `DELETE /v3/future_job_permissions/{id}`. Requires harvest:user_job_permissions:destroy.",
	},
	'userJobPermissions.list': {
		riskLevel: 'read',
		description:
			'Lists user job permissions, each granting one user one role on one job. For roles granted on jobs created later, use `GET /v3/future_job_permissions`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:user_job_permissions:list.',
	},
	'userRoles.list': {
		riskLevel: 'read',
		description:
			'Lists user roles, the permission levels users can hold, such as Site Admin, Job Admin: Standard and Job Admin: Private. A user who is not a Site Admin gets an empty list or is refused. The ids of `job_admin` roles are the `role_id` values for `POST /v3/user_job_permissions` and `POST /v3/future_job_permissions`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:user_roles:list.',
	},
	'users.activate': {
		riskLevel: 'write',
		description:
			'Reactivates a deactivated user. It also restores them as the responsible recruiter or coordinator on jobs where they are the only one. The call changes nothing for an already active user and succeeds, so retries are safe. Requires harvest:users:activate.',
	},
	'users.activateBulk': {
		riskLevel: 'write',
		description:
			'Queues the reactivation of many users by id and returns a `bulk_action_uuid` before any user is reactivated. Each row works like `POST /v3/users/{id}/activate`. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:users:activate.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			"Creates a user at the Basic permission level and returns the user. To grant job access, use `POST /v3/user_job_permissions` or `POST /v3/future_job_permissions`. The organization's permission rules may grant job access after the response, based on the user's offices, departments and custom fields. Requires harvest:users:create.",
	},
	'users.createMany': {
		riskLevel: 'destructive',
		description:
			'Queues the creation of many users and returns a `bulk_action_uuid` before any user is created. Each row works like `POST /v3/users` and succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:users:create.',
	},
	'users.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivates a user and clears their hiring team responsibilities and their default approver and default interviewer assignments. Reactivating with `POST /v3/users/{id}/activate` does not restore the approver and interviewer assignments. The call changes nothing for an already deactivated user and succeeds, so retries are safe. Requires harvest:users:deactivate.',
	},
	'users.deactivateBulk': {
		riskLevel: 'destructive',
		description:
			"Queues the deactivation of many users by id and returns a `bulk_action_uuid` before any user is deactivated. Each row works like `POST /v3/users/{id}/deactivate`, which also clears the user's responsibilities and default assignments. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:users:deactivate.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's users, active and deactivated. A user who is not a Site Admin gets an empty list or is refused. To find a user by any of their addresses, use `GET /v3/user_emails`. Pass nextCursor as cursor by itself to fetch the next page. Requires harvest:users:list.",
	},
	'users.revokePermissions': {
		riskLevel: 'destructive',
		description:
			'Demotes a user to the Basic permission level, removing Site Admin access, job permissions and future job permissions. It cannot be undone, and Site Admin access cannot be granted back through this API. A repeat call on the same user changes nothing and succeeds, so retries are safe. Requires harvest:users:revoke_permissions.',
	},
	'users.revokePermissionsBulk': {
		riskLevel: 'destructive',
		description:
			'Queues the demotion of many users by id to the Basic permission level. It returns a `bulk_action_uuid` before any user is demoted. Each row works like `POST /v3/users/{id}/revoke_permissions`, removing Site Admin access, job permissions and future job permissions. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. It cannot be undone. Requires harvest:users:revoke_permissions.',
	},
	'users.update': {
		riskLevel: 'write',
		description:
			"Updates a user's profile, offices, departments, interviewer tags and custom fields, and returns the user. Changing offices, departments or custom fields can change the job access that permission rules grant. That change happens after the response. To change activation or permissions, use `POST /v3/users/{id}/deactivate`, `POST /v3/users/{id}/activate`, `POST /v3/users/{id}/revoke_permissions` or `POST /v3/user_job_permissions`. Requires harvest:users:update.",
	},
	'users.updateMany': {
		riskLevel: 'write',
		description:
			'Queues updates to many users and returns a `bulk_action_uuid` before any update runs. Each row works like `PATCH /v3/users/{id}` and succeeds or fails on its own. Read the outcome from `GET /v3/bulk_requests/{bulk_action_uuid}`. Requires harvest:users:update.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof greenhouseEndpointsNested
>;
