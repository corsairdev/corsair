// Generated with endpoints/operation-types.ts from SmartRecruiters's OpenAPI spec:
// one entry per operation in smartrecruiters-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { smartrecruitersSchemaEntry } from './openapi-schema';
import { createSmartRecruitersOperation as op } from './operations';

export const smartrecruitersEndpointsNested = {
	accessGroups: {
		create: op('accessGroups.create'),
		delete: op('accessGroups.delete'),
		get: op('accessGroups.get'),
		list: op('accessGroups.list'),
		update: op('accessGroups.update'),
	},
	approvals: {
		addComment: op('approvals.addComment'),
		approve: op('approvals.approve'),
		create: op('approvals.create'),
		get: op('approvals.get'),
		list: op('approvals.list'),
		listComments: op('approvals.listComments'),
		reject: op('approvals.reject'),
	},
	assessmentOrders: {
		list: op('assessmentOrders.list'),
	},
	auditEvents: {
		list: op('auditEvents.list'),
	},
	candidateAttachments: {
		createForJob: op('candidateAttachments.createForJob'),
		delete: op('candidateAttachments.delete'),
		get: op('candidateAttachments.get'),
		list: op('candidateAttachments.list'),
		listForJob: op('candidateAttachments.listForJob'),
	},
	candidateProperties: {
		createValue: op('candidateProperties.createValue'),
		deleteValue: op('candidateProperties.deleteValue'),
		get: op('candidateProperties.get'),
		getValue: op('candidateProperties.getValue'),
		list: op('candidateProperties.list'),
		listValues: op('candidateProperties.listValues'),
		updateValue: op('candidateProperties.updateValue'),
	},
	candidateStatus: {
		get: op('candidateStatus.get'),
	},
	candidates: {
		addTags: op('candidates.addTags'),
		create: op('candidates.create'),
		createForJob: op('candidates.createForJob'),
		createFromResume: op('candidates.createFromResume'),
		createFromResumeForJob: op('candidates.createFromResumeForJob'),
		delete: op('candidates.delete'),
		deleteApplication: op('candidates.deleteApplication'),
		deleteTags: op('candidates.deleteTags'),
		get: op('candidates.get'),
		getApplication: op('candidates.getApplication'),
		getConsentStatus: op('candidates.getConsentStatus'),
		getOnboardingStatus: op('candidates.getOnboardingStatus'),
		getProperties: op('candidates.getProperties'),
		getScreeningAnswers: op('candidates.getScreeningAnswers'),
		getStatusHistory: op('candidates.getStatusHistory'),
		getTags: op('candidates.getTags'),
		list: op('candidates.list'),
		listConsentDecisions: op('candidates.listConsentDecisions'),
		parseResume: op('candidates.parseResume'),
		replaceTags: op('candidates.replaceTags'),
		requestConsent: op('candidates.requestConsent'),
		update: op('candidates.update'),
		updateOnboardingStatus: op('candidates.updateOnboardingStatus'),
		updateProperties: op('candidates.updateProperties'),
		updateSource: op('candidates.updateSource'),
		updateStatus: op('candidates.updateStatus'),
	},
	careerSites: {
		get: op('careerSites.get'),
		list: op('careerSites.list'),
	},
	company: {
		get: op('company.get'),
	},
	countryScopes: {
		create: op('countryScopes.create'),
		delete: op('countryScopes.delete'),
		list: op('countryScopes.list'),
		replace: op('countryScopes.replace'),
	},
	departments: {
		create: op('departments.create'),
		get: op('departments.get'),
		list: op('departments.list'),
	},
	events: {
		addApplicants: op('events.addApplicants'),
		addSessionApplicants: op('events.addSessionApplicants'),
		addSessionInterviewers: op('events.addSessionInterviewers'),
		create: op('events.create'),
		delete: op('events.delete'),
		deleteSession: op('events.deleteSession'),
		get: op('events.get'),
		getSession: op('events.getSession'),
		list: op('events.list'),
		listApplicants: op('events.listApplicants'),
		listForApplication: op('events.listForApplication'),
		listForCandidate: op('events.listForCandidate'),
		listPoolApplicants: op('events.listPoolApplicants'),
		moveSessionApplicants: op('events.moveSessionApplicants'),
		removeSessionInterviewers: op('events.removeSessionInterviewers'),
		update: op('events.update'),
	},
	hiringProcesses: {
		get: op('hiringProcesses.get'),
		list: op('hiringProcesses.list'),
	},
	hiringTeam: {
		add: op('hiringTeam.add'),
		list: op('hiringTeam.list'),
		remove: op('hiringTeam.remove'),
	},
	interviewTemplates: {
		create: op('interviewTemplates.create'),
		delete: op('interviewTemplates.delete'),
		get: op('interviewTemplates.get'),
		list: op('interviewTemplates.list'),
		update: op('interviewTemplates.update'),
	},
	interviewTimeslots: {
		create: op('interviewTimeslots.create'),
		delete: op('interviewTimeslots.delete'),
		get: op('interviewTimeslots.get'),
		setNoShow: op('interviewTimeslots.setNoShow'),
		update: op('interviewTimeslots.update'),
	},
	interviewTypes: {
		delete: op('interviewTypes.delete'),
		list: op('interviewTypes.list'),
		update: op('interviewTypes.update'),
	},
	interviews: {
		create: op('interviews.create'),
		delete: op('interviews.delete'),
		get: op('interviews.get'),
		list: op('interviews.list'),
		setCandidateStatus: op('interviews.setCandidateStatus'),
		setInterviewerStatus: op('interviews.setInterviewerStatus'),
		update: op('interviews.update'),
	},
	jobAdFields: {
		get: op('jobAdFields.get'),
		update: op('jobAdFields.update'),
	},
	jobAds: {
		create: op('jobAds.create'),
		get: op('jobAds.get'),
		list: op('jobAds.list'),
		listPostings: op('jobAds.listPostings'),
		publish: op('jobAds.publish'),
		unpublish: op('jobAds.unpublish'),
		update: op('jobAds.update'),
	},
	jobApplications: {
		delete: op('jobApplications.delete'),
		get: op('jobApplications.get'),
		getConsentDecision: op('jobApplications.getConsentDecision'),
		requestConsent: op('jobApplications.requestConsent'),
	},
	jobInterviewTemplates: {
		getForApplication: op('jobInterviewTemplates.getForApplication'),
		getForStage: op('jobInterviewTemplates.getForStage'),
		listForJob: op('jobInterviewTemplates.listForJob'),
		searchByApplications: op('jobInterviewTemplates.searchByApplications'),
		update: op('jobInterviewTemplates.update'),
		updateInterviewers: op('jobInterviewTemplates.updateInterviewers'),
		upsertForStage: op('jobInterviewTemplates.upsertForStage'),
	},
	jobProperties: {
		activate: op('jobProperties.activate'),
		addDependentValues: op('jobProperties.addDependentValues'),
		addDependents: op('jobProperties.addDependents'),
		archiveValue: op('jobProperties.archiveValue'),
		create: op('jobProperties.create'),
		createValue: op('jobProperties.createValue'),
		deactivate: op('jobProperties.deactivate'),
		get: op('jobProperties.get'),
		getDependentValues: op('jobProperties.getDependentValues'),
		list: op('jobProperties.list'),
		listDependentValues: op('jobProperties.listDependentValues'),
		listDependents: op('jobProperties.listDependents'),
		listValues: op('jobProperties.listValues'),
		removeDependent: op('jobProperties.removeDependent'),
		removeDependentValue: op('jobProperties.removeDependentValue'),
		unarchiveValue: op('jobProperties.unarchiveValue'),
		update: op('jobProperties.update'),
		updateTranslations: op('jobProperties.updateTranslations'),
		updateValue: op('jobProperties.updateValue'),
		updateValueTranslations: op('jobProperties.updateValueTranslations'),
	},
	jobs: {
		clearUnpublishDate: op('jobs.clearUnpublishDate'),
		create: op('jobs.create'),
		get: op('jobs.get'),
		getLatestApproval: op('jobs.getLatestApproval'),
		getNote: op('jobs.getNote'),
		getStatusHistory: op('jobs.getStatusHistory'),
		getUnpublishDate: op('jobs.getUnpublishDate'),
		list: op('jobs.list'),
		listPublications: op('jobs.listPublications'),
		publish: op('jobs.publish'),
		replace: op('jobs.replace'),
		setUnpublishDate: op('jobs.setUnpublishDate'),
		unpublish: op('jobs.unpublish'),
		update: op('jobs.update'),
		updateHeadcount: op('jobs.updateHeadcount'),
		updateNote: op('jobs.updateNote'),
		updateStatus: op('jobs.updateStatus'),
	},
	managedSteps: {
		get: op('managedSteps.get'),
		update: op('managedSteps.update'),
	},
	messageTemplates: {
		create: op('messageTemplates.create'),
		delete: op('messageTemplates.delete'),
		get: op('messageTemplates.get'),
		list: op('messageTemplates.list'),
		update: op('messageTemplates.update'),
	},
	messages: {
		deleteShare: op('messages.deleteShare'),
		list: op('messages.list'),
		share: op('messages.share'),
	},
	notificationPreferences: {
		getEmployee: op('notificationPreferences.getEmployee'),
		getGlobal: op('notificationPreferences.getGlobal'),
		listEmployees: op('notificationPreferences.listEmployees'),
		listTypes: op('notificationPreferences.listTypes'),
		saveEmployee: op('notificationPreferences.saveEmployee'),
		updateEmployee: op('notificationPreferences.updateEmployee'),
		updateGlobal: op('notificationPreferences.updateGlobal'),
		updatePreference: op('notificationPreferences.updatePreference'),
	},
	offerProperties: {
		list: op('offerProperties.list'),
	},
	offers: {
		get: op('offers.get'),
		getDocument: op('offers.getDocument'),
		getLatestApproval: op('offers.getLatestApproval'),
		list: op('offers.list'),
		listDocuments: op('offers.listDocuments'),
		listForApplication: op('offers.listForApplication'),
	},
	onboarding: {
		getActivityAttachment: op('onboarding.getActivityAttachment'),
		getAssignment: op('onboarding.getAssignment'),
		getNewHire: op('onboarding.getNewHire'),
		getPdfFormAnswers: op('onboarding.getPdfFormAnswers'),
		getProcess: op('onboarding.getProcess'),
		getWebFormAnswers: op('onboarding.getWebFormAnswers'),
		getWebFormFields: op('onboarding.getWebFormFields'),
		listActivityAttachments: op('onboarding.listActivityAttachments'),
		listAssignments: op('onboarding.listAssignments'),
	},
	positions: {
		create: op('positions.create'),
		delete: op('positions.delete'),
		get: op('positions.get'),
		list: op('positions.list'),
		update: op('positions.update'),
	},
	postings: {
		apply: op('postings.apply'),
		get: op('postings.get'),
		getApplicationStatus: op('postings.getApplicationStatus'),
		getApplyConfiguration: op('postings.getApplyConfiguration'),
		list: op('postings.list'),
		listDepartments: op('postings.listDepartments'),
	},
	predefinedLocations: {
		create: op('predefinedLocations.create'),
		delete: op('predefinedLocations.delete'),
		deleteMany: op('predefinedLocations.deleteMany'),
		get: op('predefinedLocations.get'),
		list: op('predefinedLocations.list'),
		update: op('predefinedLocations.update'),
	},
	rejectionReasons: {
		list: op('rejectionReasons.list'),
	},
	reports: {
		downloadFile: op('reports.downloadFile'),
		downloadLatestFile: op('reports.downloadLatestFile'),
		generateFile: op('reports.generateFile'),
		get: op('reports.get'),
		getFile: op('reports.getFile'),
		getLatestFile: op('reports.getLatestFile'),
		list: op('reports.list'),
		listFiles: op('reports.listFiles'),
	},
	reviews: {
		create: op('reviews.create'),
		delete: op('reviews.delete'),
		get: op('reviews.get'),
		list: op('reviews.list'),
		update: op('reviews.update'),
	},
	schedulePreferences: {
		get: op('schedulePreferences.get'),
	},
	scorecards: {
		listCriteria: op('scorecards.listCriteria'),
	},
	selfSchedules: {
		bookInterview: op('selfSchedules.bookInterview'),
		cancel: op('selfSchedules.cancel'),
		countSlotsByRole: op('selfSchedules.countSlotsByRole'),
		createAutomated: op('selfSchedules.createAutomated'),
		get: op('selfSchedules.get'),
		getForApplication: op('selfSchedules.getForApplication'),
		getInterview: op('selfSchedules.getInterview'),
		list: op('selfSchedules.list'),
		listSlots: op('selfSchedules.listSlots'),
		requestReschedule: op('selfSchedules.requestReschedule'),
		updateInterview: op('selfSchedules.updateInterview'),
		updateInvite: op('selfSchedules.updateInvite'),
	},
	sources: {
		getByIdentifier: op('sources.getByIdentifier'),
		getValue: op('sources.getValue'),
		listTypes: op('sources.listTypes'),
		listValues: op('sources.listValues'),
	},
	subscriptions: {
		activate: op('subscriptions.activate'),
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		generateSecretKey: op('subscriptions.generateSecretKey'),
		get: op('subscriptions.get'),
		getSecretKey: op('subscriptions.getSecretKey'),
		list: op('subscriptions.list'),
		listCallbackLog: op('subscriptions.listCallbackLog'),
	},
	systemRoles: {
		list: op('systemRoles.list'),
	},
	urls: {
		shorten: op('urls.shorten'),
	},
	userAccessGroups: {
		addUsers: op('userAccessGroups.addUsers'),
		list: op('userAccessGroups.list'),
		removeUser: op('userAccessGroups.removeUser'),
	},
	users: {
		activate: op('users.activate'),
		create: op('users.create'),
		deactivate: op('users.deactivate'),
		get: op('users.get'),
		getMe: op('users.getMe'),
		list: op('users.list'),
		resetPassword: op('users.resetPassword'),
		sendActivationEmail: op('users.sendActivationEmail'),
		update: op('users.update'),
		updateAvatar: op('users.updateAvatar'),
	},
	withdrawalReasons: {
		list: op('withdrawalReasons.list'),
	},
} as const;

export const smartrecruitersEndpointSchemas = {
	'accessGroups.create': smartrecruitersSchemaEntry('accessGroups.create'),
	'accessGroups.delete': smartrecruitersSchemaEntry('accessGroups.delete'),
	'accessGroups.get': smartrecruitersSchemaEntry('accessGroups.get'),
	'accessGroups.list': smartrecruitersSchemaEntry('accessGroups.list'),
	'accessGroups.update': smartrecruitersSchemaEntry('accessGroups.update'),
	'approvals.addComment': smartrecruitersSchemaEntry('approvals.addComment'),
	'approvals.approve': smartrecruitersSchemaEntry('approvals.approve'),
	'approvals.create': smartrecruitersSchemaEntry('approvals.create'),
	'approvals.get': smartrecruitersSchemaEntry('approvals.get'),
	'approvals.list': smartrecruitersSchemaEntry('approvals.list'),
	'approvals.listComments': smartrecruitersSchemaEntry(
		'approvals.listComments',
	),
	'approvals.reject': smartrecruitersSchemaEntry('approvals.reject'),
	'assessmentOrders.list': smartrecruitersSchemaEntry('assessmentOrders.list'),
	'auditEvents.list': smartrecruitersSchemaEntry('auditEvents.list'),
	'candidateAttachments.createForJob': smartrecruitersSchemaEntry(
		'candidateAttachments.createForJob',
	),
	'candidateAttachments.delete': smartrecruitersSchemaEntry(
		'candidateAttachments.delete',
	),
	'candidateAttachments.get': smartrecruitersSchemaEntry(
		'candidateAttachments.get',
	),
	'candidateAttachments.list': smartrecruitersSchemaEntry(
		'candidateAttachments.list',
	),
	'candidateAttachments.listForJob': smartrecruitersSchemaEntry(
		'candidateAttachments.listForJob',
	),
	'candidateProperties.createValue': smartrecruitersSchemaEntry(
		'candidateProperties.createValue',
	),
	'candidateProperties.deleteValue': smartrecruitersSchemaEntry(
		'candidateProperties.deleteValue',
	),
	'candidateProperties.get': smartrecruitersSchemaEntry(
		'candidateProperties.get',
	),
	'candidateProperties.getValue': smartrecruitersSchemaEntry(
		'candidateProperties.getValue',
	),
	'candidateProperties.list': smartrecruitersSchemaEntry(
		'candidateProperties.list',
	),
	'candidateProperties.listValues': smartrecruitersSchemaEntry(
		'candidateProperties.listValues',
	),
	'candidateProperties.updateValue': smartrecruitersSchemaEntry(
		'candidateProperties.updateValue',
	),
	'candidateStatus.get': smartrecruitersSchemaEntry('candidateStatus.get'),
	'candidates.addTags': smartrecruitersSchemaEntry('candidates.addTags'),
	'candidates.create': smartrecruitersSchemaEntry('candidates.create'),
	'candidates.createForJob': smartrecruitersSchemaEntry(
		'candidates.createForJob',
	),
	'candidates.createFromResume': smartrecruitersSchemaEntry(
		'candidates.createFromResume',
	),
	'candidates.createFromResumeForJob': smartrecruitersSchemaEntry(
		'candidates.createFromResumeForJob',
	),
	'candidates.delete': smartrecruitersSchemaEntry('candidates.delete'),
	'candidates.deleteApplication': smartrecruitersSchemaEntry(
		'candidates.deleteApplication',
	),
	'candidates.deleteTags': smartrecruitersSchemaEntry('candidates.deleteTags'),
	'candidates.get': smartrecruitersSchemaEntry('candidates.get'),
	'candidates.getApplication': smartrecruitersSchemaEntry(
		'candidates.getApplication',
	),
	'candidates.getConsentStatus': smartrecruitersSchemaEntry(
		'candidates.getConsentStatus',
	),
	'candidates.getOnboardingStatus': smartrecruitersSchemaEntry(
		'candidates.getOnboardingStatus',
	),
	'candidates.getProperties': smartrecruitersSchemaEntry(
		'candidates.getProperties',
	),
	'candidates.getScreeningAnswers': smartrecruitersSchemaEntry(
		'candidates.getScreeningAnswers',
	),
	'candidates.getStatusHistory': smartrecruitersSchemaEntry(
		'candidates.getStatusHistory',
	),
	'candidates.getTags': smartrecruitersSchemaEntry('candidates.getTags'),
	'candidates.list': smartrecruitersSchemaEntry('candidates.list'),
	'candidates.listConsentDecisions': smartrecruitersSchemaEntry(
		'candidates.listConsentDecisions',
	),
	'candidates.parseResume': smartrecruitersSchemaEntry(
		'candidates.parseResume',
	),
	'candidates.replaceTags': smartrecruitersSchemaEntry(
		'candidates.replaceTags',
	),
	'candidates.requestConsent': smartrecruitersSchemaEntry(
		'candidates.requestConsent',
	),
	'candidates.update': smartrecruitersSchemaEntry('candidates.update'),
	'candidates.updateOnboardingStatus': smartrecruitersSchemaEntry(
		'candidates.updateOnboardingStatus',
	),
	'candidates.updateProperties': smartrecruitersSchemaEntry(
		'candidates.updateProperties',
	),
	'candidates.updateSource': smartrecruitersSchemaEntry(
		'candidates.updateSource',
	),
	'candidates.updateStatus': smartrecruitersSchemaEntry(
		'candidates.updateStatus',
	),
	'careerSites.get': smartrecruitersSchemaEntry('careerSites.get'),
	'careerSites.list': smartrecruitersSchemaEntry('careerSites.list'),
	'company.get': smartrecruitersSchemaEntry('company.get'),
	'countryScopes.create': smartrecruitersSchemaEntry('countryScopes.create'),
	'countryScopes.delete': smartrecruitersSchemaEntry('countryScopes.delete'),
	'countryScopes.list': smartrecruitersSchemaEntry('countryScopes.list'),
	'countryScopes.replace': smartrecruitersSchemaEntry('countryScopes.replace'),
	'departments.create': smartrecruitersSchemaEntry('departments.create'),
	'departments.get': smartrecruitersSchemaEntry('departments.get'),
	'departments.list': smartrecruitersSchemaEntry('departments.list'),
	'events.addApplicants': smartrecruitersSchemaEntry('events.addApplicants'),
	'events.addSessionApplicants': smartrecruitersSchemaEntry(
		'events.addSessionApplicants',
	),
	'events.addSessionInterviewers': smartrecruitersSchemaEntry(
		'events.addSessionInterviewers',
	),
	'events.create': smartrecruitersSchemaEntry('events.create'),
	'events.delete': smartrecruitersSchemaEntry('events.delete'),
	'events.deleteSession': smartrecruitersSchemaEntry('events.deleteSession'),
	'events.get': smartrecruitersSchemaEntry('events.get'),
	'events.getSession': smartrecruitersSchemaEntry('events.getSession'),
	'events.list': smartrecruitersSchemaEntry('events.list'),
	'events.listApplicants': smartrecruitersSchemaEntry('events.listApplicants'),
	'events.listForApplication': smartrecruitersSchemaEntry(
		'events.listForApplication',
	),
	'events.listForCandidate': smartrecruitersSchemaEntry(
		'events.listForCandidate',
	),
	'events.listPoolApplicants': smartrecruitersSchemaEntry(
		'events.listPoolApplicants',
	),
	'events.moveSessionApplicants': smartrecruitersSchemaEntry(
		'events.moveSessionApplicants',
	),
	'events.removeSessionInterviewers': smartrecruitersSchemaEntry(
		'events.removeSessionInterviewers',
	),
	'events.update': smartrecruitersSchemaEntry('events.update'),
	'hiringProcesses.get': smartrecruitersSchemaEntry('hiringProcesses.get'),
	'hiringProcesses.list': smartrecruitersSchemaEntry('hiringProcesses.list'),
	'hiringTeam.add': smartrecruitersSchemaEntry('hiringTeam.add'),
	'hiringTeam.list': smartrecruitersSchemaEntry('hiringTeam.list'),
	'hiringTeam.remove': smartrecruitersSchemaEntry('hiringTeam.remove'),
	'interviewTemplates.create': smartrecruitersSchemaEntry(
		'interviewTemplates.create',
	),
	'interviewTemplates.delete': smartrecruitersSchemaEntry(
		'interviewTemplates.delete',
	),
	'interviewTemplates.get': smartrecruitersSchemaEntry(
		'interviewTemplates.get',
	),
	'interviewTemplates.list': smartrecruitersSchemaEntry(
		'interviewTemplates.list',
	),
	'interviewTemplates.update': smartrecruitersSchemaEntry(
		'interviewTemplates.update',
	),
	'interviewTimeslots.create': smartrecruitersSchemaEntry(
		'interviewTimeslots.create',
	),
	'interviewTimeslots.delete': smartrecruitersSchemaEntry(
		'interviewTimeslots.delete',
	),
	'interviewTimeslots.get': smartrecruitersSchemaEntry(
		'interviewTimeslots.get',
	),
	'interviewTimeslots.setNoShow': smartrecruitersSchemaEntry(
		'interviewTimeslots.setNoShow',
	),
	'interviewTimeslots.update': smartrecruitersSchemaEntry(
		'interviewTimeslots.update',
	),
	'interviewTypes.delete': smartrecruitersSchemaEntry('interviewTypes.delete'),
	'interviewTypes.list': smartrecruitersSchemaEntry('interviewTypes.list'),
	'interviewTypes.update': smartrecruitersSchemaEntry('interviewTypes.update'),
	'interviews.create': smartrecruitersSchemaEntry('interviews.create'),
	'interviews.delete': smartrecruitersSchemaEntry('interviews.delete'),
	'interviews.get': smartrecruitersSchemaEntry('interviews.get'),
	'interviews.list': smartrecruitersSchemaEntry('interviews.list'),
	'interviews.setCandidateStatus': smartrecruitersSchemaEntry(
		'interviews.setCandidateStatus',
	),
	'interviews.setInterviewerStatus': smartrecruitersSchemaEntry(
		'interviews.setInterviewerStatus',
	),
	'interviews.update': smartrecruitersSchemaEntry('interviews.update'),
	'jobAdFields.get': smartrecruitersSchemaEntry('jobAdFields.get'),
	'jobAdFields.update': smartrecruitersSchemaEntry('jobAdFields.update'),
	'jobAds.create': smartrecruitersSchemaEntry('jobAds.create'),
	'jobAds.get': smartrecruitersSchemaEntry('jobAds.get'),
	'jobAds.list': smartrecruitersSchemaEntry('jobAds.list'),
	'jobAds.listPostings': smartrecruitersSchemaEntry('jobAds.listPostings'),
	'jobAds.publish': smartrecruitersSchemaEntry('jobAds.publish'),
	'jobAds.unpublish': smartrecruitersSchemaEntry('jobAds.unpublish'),
	'jobAds.update': smartrecruitersSchemaEntry('jobAds.update'),
	'jobApplications.delete': smartrecruitersSchemaEntry(
		'jobApplications.delete',
	),
	'jobApplications.get': smartrecruitersSchemaEntry('jobApplications.get'),
	'jobApplications.getConsentDecision': smartrecruitersSchemaEntry(
		'jobApplications.getConsentDecision',
	),
	'jobApplications.requestConsent': smartrecruitersSchemaEntry(
		'jobApplications.requestConsent',
	),
	'jobInterviewTemplates.getForApplication': smartrecruitersSchemaEntry(
		'jobInterviewTemplates.getForApplication',
	),
	'jobInterviewTemplates.getForStage': smartrecruitersSchemaEntry(
		'jobInterviewTemplates.getForStage',
	),
	'jobInterviewTemplates.listForJob': smartrecruitersSchemaEntry(
		'jobInterviewTemplates.listForJob',
	),
	'jobInterviewTemplates.searchByApplications': smartrecruitersSchemaEntry(
		'jobInterviewTemplates.searchByApplications',
	),
	'jobInterviewTemplates.update': smartrecruitersSchemaEntry(
		'jobInterviewTemplates.update',
	),
	'jobInterviewTemplates.updateInterviewers': smartrecruitersSchemaEntry(
		'jobInterviewTemplates.updateInterviewers',
	),
	'jobInterviewTemplates.upsertForStage': smartrecruitersSchemaEntry(
		'jobInterviewTemplates.upsertForStage',
	),
	'jobProperties.activate': smartrecruitersSchemaEntry(
		'jobProperties.activate',
	),
	'jobProperties.addDependentValues': smartrecruitersSchemaEntry(
		'jobProperties.addDependentValues',
	),
	'jobProperties.addDependents': smartrecruitersSchemaEntry(
		'jobProperties.addDependents',
	),
	'jobProperties.archiveValue': smartrecruitersSchemaEntry(
		'jobProperties.archiveValue',
	),
	'jobProperties.create': smartrecruitersSchemaEntry('jobProperties.create'),
	'jobProperties.createValue': smartrecruitersSchemaEntry(
		'jobProperties.createValue',
	),
	'jobProperties.deactivate': smartrecruitersSchemaEntry(
		'jobProperties.deactivate',
	),
	'jobProperties.get': smartrecruitersSchemaEntry('jobProperties.get'),
	'jobProperties.getDependentValues': smartrecruitersSchemaEntry(
		'jobProperties.getDependentValues',
	),
	'jobProperties.list': smartrecruitersSchemaEntry('jobProperties.list'),
	'jobProperties.listDependentValues': smartrecruitersSchemaEntry(
		'jobProperties.listDependentValues',
	),
	'jobProperties.listDependents': smartrecruitersSchemaEntry(
		'jobProperties.listDependents',
	),
	'jobProperties.listValues': smartrecruitersSchemaEntry(
		'jobProperties.listValues',
	),
	'jobProperties.removeDependent': smartrecruitersSchemaEntry(
		'jobProperties.removeDependent',
	),
	'jobProperties.removeDependentValue': smartrecruitersSchemaEntry(
		'jobProperties.removeDependentValue',
	),
	'jobProperties.unarchiveValue': smartrecruitersSchemaEntry(
		'jobProperties.unarchiveValue',
	),
	'jobProperties.update': smartrecruitersSchemaEntry('jobProperties.update'),
	'jobProperties.updateTranslations': smartrecruitersSchemaEntry(
		'jobProperties.updateTranslations',
	),
	'jobProperties.updateValue': smartrecruitersSchemaEntry(
		'jobProperties.updateValue',
	),
	'jobProperties.updateValueTranslations': smartrecruitersSchemaEntry(
		'jobProperties.updateValueTranslations',
	),
	'jobs.clearUnpublishDate': smartrecruitersSchemaEntry(
		'jobs.clearUnpublishDate',
	),
	'jobs.create': smartrecruitersSchemaEntry('jobs.create'),
	'jobs.get': smartrecruitersSchemaEntry('jobs.get'),
	'jobs.getLatestApproval': smartrecruitersSchemaEntry(
		'jobs.getLatestApproval',
	),
	'jobs.getNote': smartrecruitersSchemaEntry('jobs.getNote'),
	'jobs.getStatusHistory': smartrecruitersSchemaEntry('jobs.getStatusHistory'),
	'jobs.getUnpublishDate': smartrecruitersSchemaEntry('jobs.getUnpublishDate'),
	'jobs.list': smartrecruitersSchemaEntry('jobs.list'),
	'jobs.listPublications': smartrecruitersSchemaEntry('jobs.listPublications'),
	'jobs.publish': smartrecruitersSchemaEntry('jobs.publish'),
	'jobs.replace': smartrecruitersSchemaEntry('jobs.replace'),
	'jobs.setUnpublishDate': smartrecruitersSchemaEntry('jobs.setUnpublishDate'),
	'jobs.unpublish': smartrecruitersSchemaEntry('jobs.unpublish'),
	'jobs.update': smartrecruitersSchemaEntry('jobs.update'),
	'jobs.updateHeadcount': smartrecruitersSchemaEntry('jobs.updateHeadcount'),
	'jobs.updateNote': smartrecruitersSchemaEntry('jobs.updateNote'),
	'jobs.updateStatus': smartrecruitersSchemaEntry('jobs.updateStatus'),
	'managedSteps.get': smartrecruitersSchemaEntry('managedSteps.get'),
	'managedSteps.update': smartrecruitersSchemaEntry('managedSteps.update'),
	'messageTemplates.create': smartrecruitersSchemaEntry(
		'messageTemplates.create',
	),
	'messageTemplates.delete': smartrecruitersSchemaEntry(
		'messageTemplates.delete',
	),
	'messageTemplates.get': smartrecruitersSchemaEntry('messageTemplates.get'),
	'messageTemplates.list': smartrecruitersSchemaEntry('messageTemplates.list'),
	'messageTemplates.update': smartrecruitersSchemaEntry(
		'messageTemplates.update',
	),
	'messages.deleteShare': smartrecruitersSchemaEntry('messages.deleteShare'),
	'messages.list': smartrecruitersSchemaEntry('messages.list'),
	'messages.share': smartrecruitersSchemaEntry('messages.share'),
	'notificationPreferences.getEmployee': smartrecruitersSchemaEntry(
		'notificationPreferences.getEmployee',
	),
	'notificationPreferences.getGlobal': smartrecruitersSchemaEntry(
		'notificationPreferences.getGlobal',
	),
	'notificationPreferences.listEmployees': smartrecruitersSchemaEntry(
		'notificationPreferences.listEmployees',
	),
	'notificationPreferences.listTypes': smartrecruitersSchemaEntry(
		'notificationPreferences.listTypes',
	),
	'notificationPreferences.saveEmployee': smartrecruitersSchemaEntry(
		'notificationPreferences.saveEmployee',
	),
	'notificationPreferences.updateEmployee': smartrecruitersSchemaEntry(
		'notificationPreferences.updateEmployee',
	),
	'notificationPreferences.updateGlobal': smartrecruitersSchemaEntry(
		'notificationPreferences.updateGlobal',
	),
	'notificationPreferences.updatePreference': smartrecruitersSchemaEntry(
		'notificationPreferences.updatePreference',
	),
	'offerProperties.list': smartrecruitersSchemaEntry('offerProperties.list'),
	'offers.get': smartrecruitersSchemaEntry('offers.get'),
	'offers.getDocument': smartrecruitersSchemaEntry('offers.getDocument'),
	'offers.getLatestApproval': smartrecruitersSchemaEntry(
		'offers.getLatestApproval',
	),
	'offers.list': smartrecruitersSchemaEntry('offers.list'),
	'offers.listDocuments': smartrecruitersSchemaEntry('offers.listDocuments'),
	'offers.listForApplication': smartrecruitersSchemaEntry(
		'offers.listForApplication',
	),
	'onboarding.getActivityAttachment': smartrecruitersSchemaEntry(
		'onboarding.getActivityAttachment',
	),
	'onboarding.getAssignment': smartrecruitersSchemaEntry(
		'onboarding.getAssignment',
	),
	'onboarding.getNewHire': smartrecruitersSchemaEntry('onboarding.getNewHire'),
	'onboarding.getPdfFormAnswers': smartrecruitersSchemaEntry(
		'onboarding.getPdfFormAnswers',
	),
	'onboarding.getProcess': smartrecruitersSchemaEntry('onboarding.getProcess'),
	'onboarding.getWebFormAnswers': smartrecruitersSchemaEntry(
		'onboarding.getWebFormAnswers',
	),
	'onboarding.getWebFormFields': smartrecruitersSchemaEntry(
		'onboarding.getWebFormFields',
	),
	'onboarding.listActivityAttachments': smartrecruitersSchemaEntry(
		'onboarding.listActivityAttachments',
	),
	'onboarding.listAssignments': smartrecruitersSchemaEntry(
		'onboarding.listAssignments',
	),
	'positions.create': smartrecruitersSchemaEntry('positions.create'),
	'positions.delete': smartrecruitersSchemaEntry('positions.delete'),
	'positions.get': smartrecruitersSchemaEntry('positions.get'),
	'positions.list': smartrecruitersSchemaEntry('positions.list'),
	'positions.update': smartrecruitersSchemaEntry('positions.update'),
	'postings.apply': smartrecruitersSchemaEntry('postings.apply'),
	'postings.get': smartrecruitersSchemaEntry('postings.get'),
	'postings.getApplicationStatus': smartrecruitersSchemaEntry(
		'postings.getApplicationStatus',
	),
	'postings.getApplyConfiguration': smartrecruitersSchemaEntry(
		'postings.getApplyConfiguration',
	),
	'postings.list': smartrecruitersSchemaEntry('postings.list'),
	'postings.listDepartments': smartrecruitersSchemaEntry(
		'postings.listDepartments',
	),
	'predefinedLocations.create': smartrecruitersSchemaEntry(
		'predefinedLocations.create',
	),
	'predefinedLocations.delete': smartrecruitersSchemaEntry(
		'predefinedLocations.delete',
	),
	'predefinedLocations.deleteMany': smartrecruitersSchemaEntry(
		'predefinedLocations.deleteMany',
	),
	'predefinedLocations.get': smartrecruitersSchemaEntry(
		'predefinedLocations.get',
	),
	'predefinedLocations.list': smartrecruitersSchemaEntry(
		'predefinedLocations.list',
	),
	'predefinedLocations.update': smartrecruitersSchemaEntry(
		'predefinedLocations.update',
	),
	'rejectionReasons.list': smartrecruitersSchemaEntry('rejectionReasons.list'),
	'reports.downloadFile': smartrecruitersSchemaEntry('reports.downloadFile'),
	'reports.downloadLatestFile': smartrecruitersSchemaEntry(
		'reports.downloadLatestFile',
	),
	'reports.generateFile': smartrecruitersSchemaEntry('reports.generateFile'),
	'reports.get': smartrecruitersSchemaEntry('reports.get'),
	'reports.getFile': smartrecruitersSchemaEntry('reports.getFile'),
	'reports.getLatestFile': smartrecruitersSchemaEntry('reports.getLatestFile'),
	'reports.list': smartrecruitersSchemaEntry('reports.list'),
	'reports.listFiles': smartrecruitersSchemaEntry('reports.listFiles'),
	'reviews.create': smartrecruitersSchemaEntry('reviews.create'),
	'reviews.delete': smartrecruitersSchemaEntry('reviews.delete'),
	'reviews.get': smartrecruitersSchemaEntry('reviews.get'),
	'reviews.list': smartrecruitersSchemaEntry('reviews.list'),
	'reviews.update': smartrecruitersSchemaEntry('reviews.update'),
	'schedulePreferences.get': smartrecruitersSchemaEntry(
		'schedulePreferences.get',
	),
	'scorecards.listCriteria': smartrecruitersSchemaEntry(
		'scorecards.listCriteria',
	),
	'selfSchedules.bookInterview': smartrecruitersSchemaEntry(
		'selfSchedules.bookInterview',
	),
	'selfSchedules.cancel': smartrecruitersSchemaEntry('selfSchedules.cancel'),
	'selfSchedules.countSlotsByRole': smartrecruitersSchemaEntry(
		'selfSchedules.countSlotsByRole',
	),
	'selfSchedules.createAutomated': smartrecruitersSchemaEntry(
		'selfSchedules.createAutomated',
	),
	'selfSchedules.get': smartrecruitersSchemaEntry('selfSchedules.get'),
	'selfSchedules.getForApplication': smartrecruitersSchemaEntry(
		'selfSchedules.getForApplication',
	),
	'selfSchedules.getInterview': smartrecruitersSchemaEntry(
		'selfSchedules.getInterview',
	),
	'selfSchedules.list': smartrecruitersSchemaEntry('selfSchedules.list'),
	'selfSchedules.listSlots': smartrecruitersSchemaEntry(
		'selfSchedules.listSlots',
	),
	'selfSchedules.requestReschedule': smartrecruitersSchemaEntry(
		'selfSchedules.requestReschedule',
	),
	'selfSchedules.updateInterview': smartrecruitersSchemaEntry(
		'selfSchedules.updateInterview',
	),
	'selfSchedules.updateInvite': smartrecruitersSchemaEntry(
		'selfSchedules.updateInvite',
	),
	'sources.getByIdentifier': smartrecruitersSchemaEntry(
		'sources.getByIdentifier',
	),
	'sources.getValue': smartrecruitersSchemaEntry('sources.getValue'),
	'sources.listTypes': smartrecruitersSchemaEntry('sources.listTypes'),
	'sources.listValues': smartrecruitersSchemaEntry('sources.listValues'),
	'subscriptions.activate': smartrecruitersSchemaEntry(
		'subscriptions.activate',
	),
	'subscriptions.create': smartrecruitersSchemaEntry('subscriptions.create'),
	'subscriptions.delete': smartrecruitersSchemaEntry('subscriptions.delete'),
	'subscriptions.generateSecretKey': smartrecruitersSchemaEntry(
		'subscriptions.generateSecretKey',
	),
	'subscriptions.get': smartrecruitersSchemaEntry('subscriptions.get'),
	'subscriptions.getSecretKey': smartrecruitersSchemaEntry(
		'subscriptions.getSecretKey',
	),
	'subscriptions.list': smartrecruitersSchemaEntry('subscriptions.list'),
	'subscriptions.listCallbackLog': smartrecruitersSchemaEntry(
		'subscriptions.listCallbackLog',
	),
	'systemRoles.list': smartrecruitersSchemaEntry('systemRoles.list'),
	'urls.shorten': smartrecruitersSchemaEntry('urls.shorten'),
	'userAccessGroups.addUsers': smartrecruitersSchemaEntry(
		'userAccessGroups.addUsers',
	),
	'userAccessGroups.list': smartrecruitersSchemaEntry('userAccessGroups.list'),
	'userAccessGroups.removeUser': smartrecruitersSchemaEntry(
		'userAccessGroups.removeUser',
	),
	'users.activate': smartrecruitersSchemaEntry('users.activate'),
	'users.create': smartrecruitersSchemaEntry('users.create'),
	'users.deactivate': smartrecruitersSchemaEntry('users.deactivate'),
	'users.get': smartrecruitersSchemaEntry('users.get'),
	'users.getMe': smartrecruitersSchemaEntry('users.getMe'),
	'users.list': smartrecruitersSchemaEntry('users.list'),
	'users.resetPassword': smartrecruitersSchemaEntry('users.resetPassword'),
	'users.sendActivationEmail': smartrecruitersSchemaEntry(
		'users.sendActivationEmail',
	),
	'users.update': smartrecruitersSchemaEntry('users.update'),
	'users.updateAvatar': smartrecruitersSchemaEntry('users.updateAvatar'),
	'withdrawalReasons.list': smartrecruitersSchemaEntry(
		'withdrawalReasons.list',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof smartrecruitersEndpointsNested
>;

export const smartrecruitersEndpointMeta = {
	'accessGroups.create': {
		riskLevel: 'write',
		description:
			'Create access group. Creates new access group with given properties and criteria.',
	},
	'accessGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete access group. Deletes access group by id.',
	},
	'accessGroups.get': {
		riskLevel: 'read',
		description: 'Get access group. Gets access group with given id.',
	},
	'accessGroups.list': {
		riskLevel: 'read',
		description: 'List access groups. Lists access groups using pagination.',
	},
	'accessGroups.update': {
		riskLevel: 'destructive',
		description:
			'Update access group. Updates access group by id. The criteria set which jobs and candidates every member of the group can see.',
	},
	'approvals.addComment': {
		riskLevel: 'write',
		description: 'Add comment to given approval request.',
	},
	'approvals.approve': {
		riskLevel: 'destructive',
		description:
			'Approve the approval request by id. The decision is recorded for the approver and moves the request on.',
	},
	'approvals.create': {
		riskLevel: 'destructive',
		description:
			'Create approval request. The new approval request will be created based on approval request with provided baseId. If base approval request is pending, it will be abandoned. The newly created request will contain new id, type, decision mode and steps, as well as PENDING statuses and decisions. It abandons the pending request it is based on and asks the approvers for a decision.',
	},
	'approvals.get': {
		riskLevel: 'read',
		description: 'Get approval request by id.',
	},
	'approvals.list': {
		riskLevel: 'read',
		description:
			'Get pending approvals requests where you are an approver. The max number of returned approval requests is 100.',
	},
	'approvals.listComments': {
		riskLevel: 'read',
		description: 'Get comments for given approval request.',
	},
	'approvals.reject': {
		riskLevel: 'destructive',
		description:
			'Reject the approval request by id. The decision is recorded for the approver and closes the request.',
	},
	'assessmentOrders.list': {
		riskLevel: 'read',
		description: 'Retrieves all assessment orders for specified application.',
	},
	'auditEvents.list': {
		riskLevel: 'read',
		description:
			'List audit events. The ADMINISTRATOR role is required to access the Audit API. Data collected via the Audit API will be retained at least 26 months. When eventDateAfter and eventDateBefore are not set, by default, the time range is set to the last 7 days.',
	},
	'candidateAttachments.createForJob': {
		riskLevel: 'write',
		description: 'Attach file to candidate in context of given job.',
	},
	'candidateAttachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a candidate attachment by its id.',
	},
	'candidateAttachments.get': {
		riskLevel: 'read',
		description: "Get candidate's attachment.",
	},
	'candidateAttachments.list': {
		riskLevel: 'read',
		description:
			"Get list candidate's attachments. Get list of candidate's attachments.",
	},
	'candidateAttachments.listForJob': {
		riskLevel: 'read',
		description: "Get list of candidate's attachments in context of given job.",
	},
	'candidateProperties.createValue': {
		riskLevel: 'write',
		description:
			'Create candidate property value for selection type property types (SINGLE_SELECT and MULTI_SELECT). [ALPHA] MULTI_SELECT is available to a limited set of customers under early access.',
	},
	'candidateProperties.deleteValue': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove candidate property value label. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access.',
	},
	'candidateProperties.get': {
		riskLevel: 'read',
		description:
			'Get candidate property details and its configuration by id. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access.',
	},
	'candidateProperties.getValue': {
		riskLevel: 'read',
		description:
			'Get Candidate Property value by its id. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access.',
	},
	'candidateProperties.list': {
		riskLevel: 'read',
		description:
			'Get a list of available candidate properties. Get all candidate properties and their configuration for a company. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access.',
	},
	'candidateProperties.listValues': {
		riskLevel: 'read',
		description:
			'Get Candidate Property values. Lists all available values for given candidate property id. This endpoint is available only for selection-type candidate property types (SINGLE_SELECT and MULTI_SELECT). [ALPHA] MULTI_SELECT is available to a limited set of customers under early access.',
	},
	'candidateProperties.updateValue': {
		riskLevel: 'write',
		description:
			'Update candidate property value label. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access.',
	},
	'candidateStatus.get': {
		riskLevel: 'read',
		description:
			'Get candidate status. Get candidates application status from the candidate perspective. Possible statuses are: NEW, IN_REVIEW, INTERVIEW, OFFERED, HIRED, ARCHIVED. For ARCHIVED there is also substatus returned: REJECTED, WITHDRAWN_BY_APPLICANT, TRANSFERRED, DELETED_BY_COMPANY.',
	},
	'candidates.addTags': {
		riskLevel: 'write',
		description:
			"Add tags to a candidate. Add new tags to a given candidate. It doesn't replace existing tags.",
	},
	'candidates.create': {
		riskLevel: 'write',
		description:
			"Create a new candidate and assign to a Talent Pool. Tracking candidate source When adding a new candidate, it's very important you track its source appropriately.",
	},
	'candidates.createForJob': {
		riskLevel: 'write',
		description:
			"Create a new candidate and assign to a job. Tracking candidate source When adding a new candidate, it's very important you track its source appropriately.",
	},
	'candidates.createFromResume': {
		riskLevel: 'write',
		description:
			'Parse a resume, create a candidate and assign to a Talent Pool.',
	},
	'candidates.createFromResumeForJob': {
		riskLevel: 'write',
		description: 'Parse a resume, create a candidate and assign to a job.',
	},
	'candidates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a candidate by their id.',
	},
	'candidates.deleteApplication': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete candidate's application to a job.",
	},
	'candidates.deleteTags': {
		riskLevel: 'destructive',
		description:
			'Delete tags for a candidate. Delete tags for a given candidate. All tags associated with a candidate are removed.',
	},
	'candidates.get': {
		riskLevel: 'read',
		description: 'Get details of a candidate.',
	},
	'candidates.getApplication': {
		riskLevel: 'read',
		description: "Get details of a candidate's application to a job.",
	},
	'candidates.getConsentStatus': {
		riskLevel: 'read',
		description: 'Status of candidate consent. Get candidate consent status.',
	},
	'candidates.getOnboardingStatus': {
		riskLevel: 'read',
		description:
			'Get Onboarding Status for a candidate associated with given job.',
	},
	'candidates.getProperties': {
		riskLevel: 'read',
		description:
			"Get candidate property values for a candidate's job. Returns {} when there is no value set for a candidate property. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access.",
	},
	'candidates.getScreeningAnswers': {
		riskLevel: 'read',
		description:
			"Get candidate screening answers for a candidate's job. Returns candidate screening question answers for a candidate's job. Returns an empty array when there is no screening answers for given candidate's job. UUID in question category indicates custom question. Other value indicates predefined library question. In order to create human readable format of answers please use label properties. Ignore labels for answers with single field.",
	},
	'candidates.getStatusHistory': {
		riskLevel: 'read',
		description: "Get candidate's status history for a candidate's job.",
	},
	'candidates.getTags': {
		riskLevel: 'read',
		description: 'Get tags for a candidate.',
	},
	'candidates.list': {
		riskLevel: 'read',
		description:
			'Search candidates. Only candidates matching all specified criteria and having at least one job application are returned.',
	},
	'candidates.listConsentDecisions': {
		riskLevel: 'read',
		description:
			'Candidate consent decisions. Depending on the consent approach which a customer chooses, the response will either contain one candidates\' consent decision - known as "single consent" - or contain one candidates\' consent broken out by the data scopes which the customer has subscribed to - such as SmartRecruit and SmartCRM. This is referred to as "separated consent". Provided there is at least one pending consent request (without a decision) for a candidate, the response contains a date and time of the most recent of such consent requests.',
	},
	'candidates.parseResume': {
		riskLevel: 'read',
		description:
			'Parse a resume file (multipart file) and return the candidate data SmartRecruiters reads from it, without creating a candidate.',
	},
	'candidates.replaceTags': {
		riskLevel: 'write',
		description:
			'Update tags for a candidate. Update tags for a given candidate. It replaces all existing tags with the new array provided.',
	},
	'candidates.requestConsent': {
		riskLevel: 'destructive',
		description:
			'Request consent from multiple candidates. Read more about GDPR tools on SmartRecruiters Help Center. SmartRecruiters emails each candidate a consent request.',
	},
	'candidates.update': {
		riskLevel: 'write',
		description:
			'Update candidate personal information. Update candidate details.',
	},
	'candidates.updateOnboardingStatus': {
		riskLevel: 'write',
		description:
			'Sets Onboarding Status for a candidate associated with given job.',
	},
	'candidates.updateProperties': {
		riskLevel: 'write',
		description:
			'Add/update candidate properties values. Set candidate properties values for the candidate\'s job Below you can find a list of value examples, dependent on different candidate property types. ### BOOLEAN [{ "id": "propertyId", "value": true }] Value has to be true or false. ### COUNTRY [{ "id": "propertyId", "value": "us" }] Value has to be lowercase string in ISO 3166-1 alpha-2 format. ### CURRENCY [{ "id": "propertyId", "value": { "code": "GBP", "value": 23232 } }] Code of value is a currency code in ISO 4217 format.',
	},
	'candidates.updateSource': {
		riskLevel: 'write',
		description: "Update a candidate's source.",
	},
	'candidates.updateStatus': {
		riskLevel: 'destructive',
		description:
			"Update a candidate's status. A status such as REJECTED ends the application, and the company's hiring process can message the candidate about it.",
	},
	'careerSites.get': {
		riskLevel: 'read',
		description:
			'Get details of career site configuration. Get details of a single career site configuration by id.',
	},
	'careerSites.list': {
		riskLevel: 'read',
		description:
			'List career sites configurations. Lists career sites configurations using pagination.',
	},
	'company.get': {
		riskLevel: 'read',
		description:
			'Get company information. Get all information about your company.',
	},
	'countryScopes.create': {
		riskLevel: 'write',
		description: 'Create a custom data scope.',
	},
	'countryScopes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom data scope.',
	},
	'countryScopes.list': {
		riskLevel: 'read',
		description:
			'List custom data scopes. Returns country-specific overrides of custom data scopes for the given country code.',
	},
	'countryScopes.replace': {
		riskLevel: 'write',
		description: 'Replace a custom data scope.',
	},
	'departments.create': {
		riskLevel: 'write',
		description:
			'Create a department with a label (and optional id and description).',
	},
	'departments.get': {
		riskLevel: 'read',
		description:
			'Get one department (label, description, archived flag) by its id.',
	},
	'departments.list': {
		riskLevel: 'read',
		description: "List the company's departments.",
	},
	'events.addApplicants': {
		riskLevel: 'destructive',
		description:
			'Add applicants to event pool. Use this endpoint to add applicants event applicants pool. Applicants added to an event can be sent the event invitation.',
	},
	'events.addSessionApplicants': {
		riskLevel: 'destructive',
		description:
			'Add applicants from event pool to session. Use this endpoint to add applicants to session. Applicants added to a session can be sent the session invitation.',
	},
	'events.addSessionInterviewers': {
		riskLevel: 'destructive',
		description:
			"Add interviewers to event's session. Use this endpoint to add interviewers to session. Interviewers added to a session are scheduled for it.",
	},
	'events.create': {
		riskLevel: 'write',
		description: 'Create event. Use this endpoint to create event.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete event. Use this endpoint to delete event.',
	},
	'events.deleteSession': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete event's session. Use this endpoint to delete session.",
	},
	'events.get': {
		riskLevel: 'read',
		description:
			"Get event's details. Use this endpoint to fetch event details.",
	},
	'events.getSession': {
		riskLevel: 'read',
		description:
			"Get event's session details. Use this endpoint to get session details.",
	},
	'events.list': {
		riskLevel: 'read',
		description: "Get job's events. Use this endpoint to fetch job events.",
	},
	'events.listApplicants': {
		riskLevel: 'read',
		description:
			"Get all applicants (both event-applicants-pool and session-applicants) for specified event. Use this endpoint to fetch all of the event's applicants.",
	},
	'events.listForApplication': {
		riskLevel: 'read',
		description:
			'Get application events. Use this endpoint to fetch application events.',
	},
	'events.listForCandidate': {
		riskLevel: 'read',
		description: 'Get candidate events. Use this endpoint to candidate events.',
	},
	'events.listPoolApplicants': {
		riskLevel: 'read',
		description:
			"Get event's applicants. Use this endpoint to fetch event applicants.",
	},
	'events.moveSessionApplicants': {
		riskLevel: 'destructive',
		description:
			'Move applicants from session to session. Use this endpoint to move applicants from one session to another. Moved applicants can be sent the session update.',
	},
	'events.removeSessionInterviewers': {
		riskLevel: 'destructive',
		description:
			"Remove interviewers from event's session. Use this endpoint to remove interviewers from session.",
	},
	'events.update': {
		riskLevel: 'destructive',
		description:
			'Update event. Use this endpoint to update event. Applicants and interviewers already in the event can be sent the update.',
	},
	'hiringProcesses.get': {
		riskLevel: 'read',
		description:
			'Get a hiring process (its name, active flag and the sub-statuses of each stage) by its id.',
	},
	'hiringProcesses.list': {
		riskLevel: 'read',
		description: 'Get list of hiring process.',
	},
	'hiringTeam.add': {
		riskLevel: 'destructive',
		description:
			'Add hiring team member of a job with a given id. The user gets access to the job and its candidates.',
	},
	'hiringTeam.list': {
		riskLevel: 'read',
		description: 'Get hiring team of a job with a given id.',
	},
	'hiringTeam.remove': {
		riskLevel: 'destructive',
		description: 'Removes hiring team member of a job with a given id.',
	},
	'interviewTemplates.create': {
		riskLevel: 'write',
		description:
			'Create a interview template. Creates a new interview template.',
	},
	'interviewTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes interview template. Delete interview template.',
	},
	'interviewTemplates.get': {
		riskLevel: 'read',
		description:
			'Get interview template by id. Returns a interview template by id.',
	},
	'interviewTemplates.list': {
		riskLevel: 'read',
		description:
			'Get interview templates for the current company. Finds interview templates for the current company.',
	},
	'interviewTemplates.update': {
		riskLevel: 'write',
		description: 'Update interview template.',
	},
	'interviewTimeslots.create': {
		riskLevel: 'destructive',
		description:
			'Creates a timeslot. Supported only for interviews created via the Public API. It schedules people for the new timeslot.',
	},
	'interviewTimeslots.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a timeslot. Supported only for interviews created via the Public API.',
	},
	'interviewTimeslots.get': {
		riskLevel: 'read',
		description:
			'Retrieves a timeslot. Supported only for interviews created via the Public API.',
	},
	'interviewTimeslots.setNoShow': {
		riskLevel: 'write',
		description: 'Changes no-show value in a timeslot.',
	},
	'interviewTimeslots.update': {
		riskLevel: 'destructive',
		description:
			'Modifies a timeslot. Supported only for interviews created via the Public API. The people in the timeslot can be sent the change.',
	},
	'interviewTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes interview type with given name.',
	},
	'interviewTypes.list': {
		riskLevel: 'read',
		description: 'Retrieves interview types.',
	},
	'interviewTypes.update': {
		riskLevel: 'write',
		description: 'Adds interview types to already existing ones.',
	},
	'interviews.create': {
		riskLevel: 'destructive',
		description:
			'Creates an interview. It schedules the candidate and interviewers, who can be sent the interview invitation.',
	},
	'interviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an interview. Supported only for interviews created via the Public API.',
	},
	'interviews.get': {
		riskLevel: 'read',
		description: 'Retrieves an interview. Interview details.',
	},
	'interviews.list': {
		riskLevel: 'read',
		description: 'Retrieves a list of interviews. List of interviews.',
	},
	'interviews.setCandidateStatus': {
		riskLevel: 'write',
		description:
			"Changes a candidate's status in given timeslot. Supported only for interviews created via the Public API.",
	},
	'interviews.setInterviewerStatus': {
		riskLevel: 'write',
		description:
			"Changes a interviewer's status in given timeslot. Supported only for interviews created via the Public API.",
	},
	'interviews.update': {
		riskLevel: 'destructive',
		description:
			'Modifies an interview. Supported only for interviews created via the Public API. The candidate and interviewers can be sent the change.',
	},
	'jobAdFields.get': {
		riskLevel: 'read',
		description:
			'Get job ad fields configuration. Returns job ad fields configuration for the company.',
	},
	'jobAdFields.update': {
		riskLevel: 'write',
		description:
			'Update job ad fields configuration. Updates job ad fields configuration for the company.',
	},
	'jobAds.create': {
		riskLevel: 'write',
		description: 'Create a new job ad.',
	},
	'jobAds.get': {
		riskLevel: 'read',
		description:
			'Get one job ad of a job (title, language, location, job ad sections, apply URL and posting status) by its id.',
	},
	'jobAds.list': {
		riskLevel: 'read',
		description: 'Find and list job ads for a given job.',
	},
	'jobAds.listPostings': {
		riskLevel: 'read',
		description: 'List publications for a job ad.',
	},
	'jobAds.publish': {
		riskLevel: 'destructive',
		description:
			"Publishes a job ad to internal sources (Career Pages, Job Widget, Facebook App, WordPress Plugin, Posting API) and optionally to all free job aggregators. By default it's set to publish to job aggregators and internal sources It reflects a Publish action available in the SmartRecruiters UI. Note: Internal sources depend on a company's payment plan. It publishes the job ad to the career pages and, by default, free job aggregators.",
	},
	'jobAds.unpublish': {
		riskLevel: 'destructive',
		description:
			'Unpublish a job ad. Unpublishes a job ad from all sources. Unpublishing a default job ad will unpublish all other job ads within that job.',
	},
	'jobAds.update': {
		riskLevel: 'write',
		description:
			'Update a job ad. Enables you to update an existing job ad. NOTE: In order for a job ad changes to be reflected on internal sources (Career Sites, Job Widgets etc.) and Job Aggregators, you need to Publish the job ad after making an update.',
	},
	'jobApplications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a job application identified by given job application ID.',
	},
	'jobApplications.get': {
		riskLevel: 'read',
		description: 'Get a job application for given job application ID.',
	},
	'jobApplications.getConsentDecision': {
		riskLevel: 'read',
		description:
			'Get consent decisions. Depending on the consent approach which a customer chooses, the response will either contain one application consent decision - known as "single consent" - or contain one application consent broken out by the data scopes which the customer has subscribed to - such as SmartRecruit and SmartCRM. This is referred to as "separated consent". Provided there is at least one pending consent request (without a decision) for a candidate, the response contains a date and time of the most recent of such consent requests. Read more about GDPR tools on SmartRecruiters Help Center.',
	},
	'jobApplications.requestConsent': {
		riskLevel: 'destructive',
		description:
			'Request consent for a job application. Read more about GDPR tools on SmartRecruiters Help Center. SmartRecruiters emails the candidate a consent request.',
	},
	'jobInterviewTemplates.getForApplication': {
		riskLevel: 'read',
		description:
			'Finds job level interview templates that suppose to be used for interview / group interview scheduling. Finds by job application UUID.',
	},
	'jobInterviewTemplates.getForStage': {
		riskLevel: 'read',
		description:
			'Finds job level interview templates that suppose to be used for interview / group interview creation.',
	},
	'jobInterviewTemplates.listForJob': {
		riskLevel: 'read',
		description:
			'Finds job level interview templates for a job, grouped and ordered by hiring stage and hiring step.',
	},
	'jobInterviewTemplates.searchByApplications': {
		riskLevel: 'read',
		description:
			'Finds job level interview templates that suppose to be used for interview / group interview creation by jobId and application IDs.',
	},
	'jobInterviewTemplates.update': {
		riskLevel: 'write',
		description:
			'Update job level interview template. Updates job level interview template.',
	},
	'jobInterviewTemplates.updateInterviewers': {
		riskLevel: 'write',
		description: "Patches job level interview template's interviewers pool.",
	},
	'jobInterviewTemplates.upsertForStage': {
		riskLevel: 'write',
		description:
			'Save / replace job level interview templates for job id, hiring step and hiring stage.',
	},
	'jobProperties.activate': {
		riskLevel: 'write',
		description:
			'Activate a job property. Activates a job property with given id. Id parameter is a job property id or key.',
	},
	'jobProperties.addDependentValues': {
		riskLevel: 'write',
		description:
			"Add job property's dependent value for specific job property's value. Id and dependentId parameters are the job property id or key.",
	},
	'jobProperties.addDependents': {
		riskLevel: 'write',
		description:
			'Create job property dependents. Create dependencies between job properties. Id parameter is a job property id or key.',
	},
	'jobProperties.archiveValue': {
		riskLevel: 'write',
		description:
			'Archive a job property value. Id parameter is a job property id or key.',
	},
	'jobProperties.create': {
		riskLevel: 'write',
		description: 'Create a job property. Creates a job property.',
	},
	'jobProperties.createValue': {
		riskLevel: 'write',
		description: 'Create a job property value. Creates a job property value.',
	},
	'jobProperties.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a job property. Deactivates a job property. Id parameter is a job property id or key.',
	},
	'jobProperties.get': {
		riskLevel: 'read',
		description:
			'Get job property by id. Id parameter is a job property id or key.',
	},
	'jobProperties.getDependentValues': {
		riskLevel: 'read',
		description:
			"Get job property's dependent values. Get list of job property's dependent values for specific job property's value. Id and dependentId parameters are the job property id or key.",
	},
	'jobProperties.list': {
		riskLevel: 'read',
		description: 'Get a list of available job properties.',
	},
	'jobProperties.listDependentValues': {
		riskLevel: 'read',
		description:
			"Get dependent job property's values with correlation to the parent field. Id and dependentId parameters are the job property id or key.",
	},
	'jobProperties.listDependents': {
		riskLevel: 'read',
		description:
			"Get job property's dependents. Get list of job property's dependents. Id parameter is a job property id or key.",
	},
	'jobProperties.listValues': {
		riskLevel: 'read',
		description:
			'Get available job property values. Id parameter is a job property id or key.',
	},
	'jobProperties.removeDependent': {
		riskLevel: 'destructive',
		description:
			"Remove job property's dependent. Remove dependency between job properties. Id and dependentId parameters are the job property id or key.",
	},
	'jobProperties.removeDependentValue': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove job property's dependent values relationship. Remove relationship between dependent job properties values. Id and dependentId parameters are the job property id or key.",
	},
	'jobProperties.unarchiveValue': {
		riskLevel: 'destructive',
		description:
			'Unarchive a job property value. Id parameter is a job property id or key.',
	},
	'jobProperties.update': {
		riskLevel: 'write',
		description:
			'Update a job property. Updates a job property. Id parameter is a job property id or key.',
	},
	'jobProperties.updateTranslations': {
		riskLevel: 'write',
		description:
			"Add a job property's translations. Submit a job property's translations to different languages.",
	},
	'jobProperties.updateValue': {
		riskLevel: 'write',
		description:
			'Update a job property value. Returns an updated job property value object. Id parameter is a job property id or key.',
	},
	'jobProperties.updateValueTranslations': {
		riskLevel: 'write',
		description:
			"Add a job property value's translations. Submit a job property value's translations to different languages.",
	},
	'jobs.clearUnpublishDate': {
		riskLevel: 'destructive',
		description: 'Cancel scheduled auto-unpublish for a job.',
	},
	'jobs.create': {
		riskLevel: 'write',
		description:
			'Create a new job. Ignores all nonexistent job properties and job properties values.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get content of a job with a given id.',
	},
	'jobs.getLatestApproval': {
		riskLevel: 'read',
		description: 'Get latest approval request for given job.',
	},
	'jobs.getNote': {
		riskLevel: 'read',
		description: 'Get the note attached to a job.',
	},
	'jobs.getStatusHistory': {
		riskLevel: 'read',
		description: "Get the history of a job's status changes.",
	},
	'jobs.getUnpublishDate': {
		riskLevel: 'read',
		description: 'Get scheduled auto-unpublish date for a job.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'Search jobs by params.',
	},
	'jobs.listPublications': {
		riskLevel: 'read',
		description: 'Find and list publications for a job.',
	},
	'jobs.publish': {
		riskLevel: 'destructive',
		description:
			"Publishes a default job ad. Publishes default job ad to internal sources and to free job aggregators. It reflects a Publish action available in the SmartRecruiters UI. Note: Internal sources: Career Pages, Job Widget, Facebook App, WordPress Plugin, Posting API depend on a company's payment plan. It publishes the job ad to the career pages and free job aggregators.",
	},
	'jobs.replace': {
		riskLevel: 'destructive',
		description:
			"Updates job. Enables you to update job and it's jobAd. This operation requires passing a job id within path and job's new state within body of the PUT request. Ignores all nonexistent job properties and job properties values. However jobAd and all it's properties need to be provided. All jobAd's properties will be removed if not provided. Returns an updated job with jobAd. It replaces the whole job with its job ad: job ad fields left out of the body are removed (use jobs.update to change single fields).",
	},
	'jobs.setUnpublishDate': {
		riskLevel: 'write',
		description: 'Set scheduled auto-unpublish date for a job.',
	},
	'jobs.unpublish': {
		riskLevel: 'destructive',
		description: 'Unpublishes a job from all sources.',
	},
	'jobs.update': {
		riskLevel: 'write',
		description:
			'Update a job per JSON Patch (RFC 6902). The endpoint ignores all absent job properties.',
	},
	'jobs.updateHeadcount': {
		riskLevel: 'write',
		description: 'Update job headcount.',
	},
	'jobs.updateNote': {
		riskLevel: 'write',
		description: 'Update note of a job.',
	},
	'jobs.updateStatus': {
		riskLevel: 'write',
		description:
			"Update a job's status: CREATED, SOURCING, INTERVIEW, OFFER, FILLED, ON_HOLD or CANCELLED.",
	},
	'managedSteps.get': {
		riskLevel: 'read',
		description:
			"Get managed hiring process steps for the job. Gets managed hiring process steps for the job's hiring process. Managed steps are used to control whether for given hiring stage and step is is required to have an interview template assigned.",
	},
	'managedSteps.update': {
		riskLevel: 'write',
		description:
			"Update managed steps for the job. Updates managed steps for the job's hiring process. Allows to decide whether for given hiring stage and step it is required to have an interview template assigned.",
	},
	'messageTemplates.create': {
		riskLevel: 'write',
		description:
			'Create Message Template. Use this endpoint to create new Message Template.',
	},
	'messageTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a message template by id. Use this endpoint to remove message template.',
	},
	'messageTemplates.get': {
		riskLevel: 'read',
		description:
			'Get a message template by id. Use this endpoint to fetch a message template.',
	},
	'messageTemplates.list': {
		riskLevel: 'read',
		description:
			'Get Message Templates. Use this endpoint to get Message Templates.',
	},
	'messageTemplates.update': {
		riskLevel: 'write',
		description:
			'Update Message Template. Use this endpoint to update existing Message Template.',
	},
	'messages.deleteShare': {
		riskLevel: 'destructive',
		description:
			'Delete a message with a given id. Deleted message is no longer visible on Hireloop.',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'Fetch messages. Search for messages of given candidate. Use jobId parameter to filter results to messages only for specific job application. Accessible only for users with ADMINISTRATOR role.',
	},
	'messages.share': {
		riskLevel: 'destructive',
		description:
			'Shares new messages on Hireloop with Users, Hiring Teams or Everyone and sends emails. How does it work: * In content field, provide a text to be shared. * @-mention users to send them an email * In content field use @[USER:id] to mention a User, e.g. @[USER:324132421] * Email responses are added as comments to your update * \\#-tag candidates to link updates to their profiles * In content field use #[CANDIDATE:id] to tag a candidate, e.g. It posts the message on Hireloop and emails every @-mentioned user.',
	},
	'notificationPreferences.getEmployee': {
		riskLevel: 'read',
		description:
			'Get list of employee notifications preferences for a specific channel.',
	},
	'notificationPreferences.getGlobal': {
		riskLevel: 'read',
		description: 'Find global notification preferences.',
	},
	'notificationPreferences.listEmployees': {
		riskLevel: 'read',
		description: 'Get list of all employee notifications preferences.',
	},
	'notificationPreferences.listTypes': {
		riskLevel: 'read',
		description:
			'Find all supported notification types along with applicable roles and channels they can be delivered.',
	},
	'notificationPreferences.saveEmployee': {
		riskLevel: 'write',
		description: 'Save employee notifications preferences.',
	},
	'notificationPreferences.updateEmployee': {
		riskLevel: 'write',
		description:
			'Activate or deactivate employee notification preferences for hiring roles and notification channels in bulk.',
	},
	'notificationPreferences.updateGlobal': {
		riskLevel: 'write',
		description:
			'Activate or deactivate global notification preferences for hiring roles and notification channels in bulk.',
	},
	'notificationPreferences.updatePreference': {
		riskLevel: 'write',
		description: 'Update employee notifications preferences.',
	},
	'offerProperties.list': {
		riskLevel: 'read',
		description: 'Get a list of available offer properties.',
	},
	'offers.get': {
		riskLevel: 'read',
		description: "Get candidate's offer.",
	},
	'offers.getDocument': {
		riskLevel: 'read',
		description: 'Get a given document in a given sent offer.',
	},
	'offers.getLatestApproval': {
		riskLevel: 'read',
		description: "Get latest approval request for candidate's offer.",
	},
	'offers.list': {
		riskLevel: 'read',
		description:
			'Search offers. This endpoint can only be used with the credentials created for the user with the Extended or Admin system roles.',
	},
	'offers.listDocuments': {
		riskLevel: 'read',
		description: 'Get a list of documents related to sent offer.',
	},
	'offers.listForApplication': {
		riskLevel: 'read',
		description: "Get candidate's offers.",
	},
	'onboarding.getActivityAttachment': {
		riskLevel: 'read',
		description: 'Returns single Attachment for specific Activity Assignment.',
	},
	'onboarding.getAssignment': {
		riskLevel: 'read',
		description:
			'Returns specific Assignment associated with a single Onboarding Process.',
	},
	'onboarding.getNewHire': {
		riskLevel: 'read',
		description: 'Returns details for a single New Hire.',
	},
	'onboarding.getPdfFormAnswers': {
		riskLevel: 'read',
		description:
			'Returns answers submitted for a single Fillable PDF Form Assignment.',
	},
	'onboarding.getProcess': {
		riskLevel: 'read',
		description: 'Returns details of a single Onboarding Process.',
	},
	'onboarding.getWebFormAnswers': {
		riskLevel: 'read',
		description: 'Returns answers submitted for a single Web Form Assignment.',
	},
	'onboarding.getWebFormFields': {
		riskLevel: 'read',
		description:
			'Returns metadata for the fields that belong to a single Web Form Assignment.',
	},
	'onboarding.listActivityAttachments': {
		riskLevel: 'read',
		description:
			'Returns list of Attachments submitted for a single Activity Assignment.',
	},
	'onboarding.listAssignments': {
		riskLevel: 'read',
		description:
			'Returns Assignments associated with a single Onboarding Process.',
	},
	'positions.create': {
		riskLevel: 'write',
		description: 'Create a new position for a job.',
	},
	'positions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a position of a job.',
	},
	'positions.get': {
		riskLevel: 'read',
		description: 'Get a single position.',
	},
	'positions.list': {
		riskLevel: 'read',
		description: 'Positions for a job.',
	},
	'positions.update': {
		riskLevel: 'write',
		description:
			'Update a position of a job: its type, open date, target start date, incumbent and hiring manager.',
	},
	'postings.apply': {
		riskLevel: 'destructive',
		description:
			"Create a New Candidate Application. Operation is done on behalf of a candidate – they can access and edit the data, including attachments. It submits an application on the candidate's behalf; SmartRecruiters can send the candidate the company's new-applicant message.",
	},
	'postings.get': {
		riskLevel: 'read',
		description:
			'Get posting by posting id or uuid for given company. Note: In order to update content of a job posting available via the Posting API, you need to re-post the job in SmartRecruiters application. The internal_postings_read OAuth scope is only required when the requested posting is internal.',
	},
	'postings.getApplicationStatus': {
		riskLevel: 'read',
		description: 'Get candidate status.',
	},
	'postings.getApplyConfiguration': {
		riskLevel: 'read',
		description:
			'Get application configuration for posting. Returns application configuration for posting. Configuration contains screening questions, privacy policies and settings. Optionally, conditional questions can be included in the response.',
	},
	'postings.list': {
		riskLevel: 'read',
		description:
			'Lists active postings published by given company. Return PostingList. The internal_postings_read OAuth scope is only required when the destination query parameter is INTERNAL or INTERNAL_OR_PUBLIC.',
	},
	'postings.listDepartments': {
		riskLevel: 'read',
		description: 'List departments for given company.',
	},
	'predefinedLocations.create': {
		riskLevel: 'write',
		description: 'Create predefined location. Creates new predefined location.',
	},
	'predefinedLocations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove predefined location. Removes predefined location by id.',
	},
	'predefinedLocations.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove multiple predefined locations. Removes multiple predefined locations by ids.',
	},
	'predefinedLocations.get': {
		riskLevel: 'read',
		description:
			'Get predefined location by id. Gets predefined location by id.',
	},
	'predefinedLocations.list': {
		riskLevel: 'read',
		description:
			'Get list of predefined locations. Gets paginated list of predefined locations.',
	},
	'predefinedLocations.update': {
		riskLevel: 'write',
		description:
			'Update predefined location. Updates predefined location by id.',
	},
	'rejectionReasons.list': {
		riskLevel: 'read',
		description: 'Get rejection reasons.',
	},
	'reports.downloadFile': {
		riskLevel: 'read',
		description:
			'Download report file. Use this endpoint to download a specific report file. The response contains report data in CSV format. ### Note It is not recommended to attempt downloading large report files via Live Docs or Internet Browser. To get a large report file, use command line tools or native HTTP clients.',
	},
	'reports.downloadLatestFile': {
		riskLevel: 'read',
		description:
			'Download most recent report file. Use this endpoint to download the most recent report file for a specific report. The response contains report data in CSV format. In order to get a successful response, there have to be at least 1 successfully generated report file for the report.',
	},
	'reports.generateFile': {
		riskLevel: 'write',
		description:
			'Generate ad-hoc report. Use this endpoint to generate ad-hoc report. NOTE: Report files are generated asynchronously. Ensure the report file status is: COMPLETED before fetching the data. To check the report file status use the GET /reports/{reportId}/files/recent endpoint.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Get report. Use this endpoint to get a specific report details.',
	},
	'reports.getFile': {
		riskLevel: 'read',
		description:
			'Get report file. Use this endpoint to get a specific report file details.',
	},
	'reports.getLatestFile': {
		riskLevel: 'read',
		description:
			'Get most recent report file. Use this endpoint to get the most recent report file details for a specific report. In order to get a successful response, there have to be at least 1 successfully generated report file for the report.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Get reports. Use this endpoint to fetch a list of reports. Reports are sorted by modification date (newer reports first). ### Paging Whenever there\'s more data to be returned, the nextPage property will contain an opaque identifier of the next page. The value can be then passed as a page query parameter in a subsequent request. Another option is to use the response\'s Link HTTP header, which contains a web link to the following page, example: ; rel="link".',
	},
	'reports.listFiles': {
		riskLevel: 'read',
		description:
			'Get report files. Use this endpoint to fetch a list of report files of a specific report. Report files are sorted by generation date (newer report files first). ### Paging Whenever there\'s more data to be returned, the nextPage property will contain an opaque identifier of the next page. The value can be then passed as a page query parameter in a subsequent request. Another option is to use the response\'s Link HTTP header, which contains a web link to the following page, example: ; rel="link".',
	},
	'reviews.create': {
		riskLevel: 'write',
		description:
			'Create a review of a candidate for a job, with an overall rating and an optional comment.',
	},
	'reviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a review by its id.',
	},
	'reviews.get': {
		riskLevel: 'read',
		description: 'Get a review (rating, comment, reviewer) by its id.',
	},
	'reviews.list': {
		riskLevel: 'read',
		description: 'Retrieves all reviews for specified candidate and job.',
	},
	'reviews.update': {
		riskLevel: 'write',
		description: "Update a review's overall rating or comment.",
	},
	'schedulePreferences.get': {
		riskLevel: 'read',
		description:
			'Find schedule preferences. Finds schedule preferences for provided user.',
	},
	'scorecards.listCriteria': {
		riskLevel: 'read',
		description: 'Retrieves all criteria for specified job.',
	},
	'selfSchedules.bookInterview': {
		riskLevel: 'destructive',
		description:
			'Create a self schedule interview by ID and application UUID. It books the interview for the candidate and the interviewers.',
	},
	'selfSchedules.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancels self schedule.',
	},
	'selfSchedules.countSlotsByRole': {
		riskLevel: 'read',
		description:
			'Returns the automated schedule available slots count based on interviewers availability and specified date params. Returns automated reschedule available slots count based on interviewers availability and specified date params.',
	},
	'selfSchedules.createAutomated': {
		riskLevel: 'destructive',
		description:
			'Creates automated self schedule. SmartRecruiters sends the candidate a self-scheduling invitation.',
	},
	'selfSchedules.get': {
		riskLevel: 'read',
		description: 'Gets self schedule by id. Gets self schedule.',
	},
	'selfSchedules.getForApplication': {
		riskLevel: 'read',
		description:
			'Retrieve application-related details for a self-scheduling instance.',
	},
	'selfSchedules.getInterview': {
		riskLevel: 'read',
		description:
			'Returns self-scheduled interview by self schedule id and application id.',
	},
	'selfSchedules.list': {
		riskLevel: 'read',
		description: 'Search for a self-schedules.',
	},
	'selfSchedules.listSlots': {
		riskLevel: 'read',
		description:
			'Get self-schedule slots for application. Returns available self-schedule slots for application.',
	},
	'selfSchedules.requestReschedule': {
		riskLevel: 'destructive',
		description:
			'Requests self reschedule for candidate for automated self-schedule. Requests automated self-reschedule for application by cancelling existing interview and updating existing self-schedule. Interview must exist. Old link to self-schedule will be valid. It cancels the booked interview and asks the candidate to pick a new slot.',
	},
	'selfSchedules.updateInterview': {
		riskLevel: 'destructive',
		description:
			'Update a self schedule interview by ID and application UUID. The candidate and interviewers can be sent the change.',
	},
	'selfSchedules.updateInvite': {
		riskLevel: 'destructive',
		description:
			'Requests invite update for automated self-schedule. Requests automated self-schedule update for candidate. Interview must NOT exist. If interview exists request self-reschedule must be used instead. Old link to self-schedule will be valid. SmartRecruiters sends the candidate the updated self-scheduling invitation.',
	},
	'sources.getByIdentifier': {
		riskLevel: 'read',
		description:
			'Get a candidate source by identifier. Get a single candidate source for a given identifier (included deleted source).',
	},
	'sources.getValue': {
		riskLevel: 'read',
		description:
			'Get a candidate source. Get a single candidate sources for a given type.',
	},
	'sources.listTypes': {
		riskLevel: 'read',
		description:
			'List candidate source types with subtypes. Get a list of all available candidate source type with subtypes.',
	},
	'sources.listValues': {
		riskLevel: 'read',
		description:
			'List candidate sources. Get a list of all available candidate sources by type.',
	},
	'subscriptions.activate': {
		riskLevel: 'destructive',
		description:
			"Activate a webhook subscription. SmartRecruiters POSTs an X-Hook-Secret header to the callback URL and expects a 200 response carrying the same X-Hook-Secret header within 20 seconds; the subscriptions.activation webhook answers it. SmartRecruiters starts sending events to the subscription's callback URL.",
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Subscribe to a webhook. Please be aware that before any event is delivered each subscription needs to be activated. See subscription activation. We do limit number of subscriptions each subscriber can register. It means that: * individual user can register up to 20 subscriptions * OAuth application can register up to 20 subscriptions on behalf of a single user Alerting email address and callback authentication properties are optional. SmartRecruiters starts sending candidate and job events to the callback URL once it is activated; the body can carry the callback's credentials.",
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete webhook subscription.',
	},
	'subscriptions.generateSecretKey': {
		riskLevel: 'destructive',
		description:
			'Generate a secret key for a webhook subscription. We allow you to generate a secret key for the subscription. You can use it to verify the author of callback messages. When you have a secret key already defined - a creation of a new one will make the old one deprecated - it will still be active for 24 hours though. You can have up to 16 non-expired secret keys. A signature will be included in header smartrecruiters-signature of callback request. Additionally, we will send smartrecruiters-timestamp header with timestamp (seconds) of request. It returns a new signing key; the previous one stops working 24 hours later.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Retrieve single webhook subscription.',
	},
	'subscriptions.getSecretKey': {
		riskLevel: 'destructive',
		description:
			"Retrieve subscription secret key. Retrieves the last secret key for webhook subscription. It returns the subscription's signing keys in clear text.",
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'Retrieve webhook subscriptions.',
	},
	'subscriptions.listCallbackLog': {
		riskLevel: 'read',
		description: 'Retrieve callback request details starting from the newest.',
	},
	'systemRoles.list': {
		riskLevel: 'read',
		description: 'List the system roles that can be given to users.',
	},
	'urls.shorten': {
		riskLevel: 'write',
		description:
			'Shorten URL. Shorten provided long url and returns new url as json. Allows to shorten only URLs with smartrecruiters.com domain.',
	},
	'userAccessGroups.addUsers': {
		riskLevel: 'destructive',
		description:
			'Assign users to access group. The users get the access the group grants.',
	},
	'userAccessGroups.list': {
		riskLevel: 'read',
		description: 'List access groups configured in your company.',
	},
	'userAccessGroups.removeUser': {
		riskLevel: 'destructive',
		description: 'Remove user from access group.',
	},
	'users.activate': {
		riskLevel: 'destructive',
		description:
			"Activate a user with given id. Users created via an API are not active. This method allows activating a user so he/she can sign in straight away. The user can sign in to the company's SmartRecruiters account.",
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			"Create a new user with an email, name, system role and language. The body can carry the new user's password, and the user can sign in to the company's account.",
	},
	'users.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a user so they can no longer sign in.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get details of a user with given id.',
	},
	'users.getMe': {
		riskLevel: 'read',
		description: 'Get details of my user.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users of your company.',
	},
	'users.resetPassword': {
		riskLevel: 'destructive',
		description:
			'Send a password reset email to a user. Send password recovery instruction to the email address associated with a user with a given id. The password will not be reset until the user with a given id creates a new password. SmartRecruiters emails the user password recovery instructions.',
	},
	'users.sendActivationEmail': {
		riskLevel: 'destructive',
		description:
			'Send an activation email to a user with given id. Users created via an API are not active. This method is an alternative to activating a user directly and allows sending an activation email in which a user will have to open a link and follow instructions on a screen to activate his/her account. SmartRecruiters emails the user an activation link.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			"Update a user with JSON Patch operations (for example their name, email or system role). The patch can change the user's email (their sign-in) and system role, which sets what they can see and do.",
	},
	'users.updateAvatar': {
		riskLevel: 'write',
		description: "Update a user's avatar image (multipart file).",
	},
	'withdrawalReasons.list': {
		riskLevel: 'read',
		description: 'Get withdrawal reasons.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof smartrecruitersEndpointsNested
>;
