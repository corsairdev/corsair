// Generated with endpoints/operation-types.ts from JobDiva's OpenAPI spec:
// one entry per operation in jobdiva-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { jobdivaSchemaEntry } from './openapi-schema';
import { createJobDivaOperation as op } from './operations';

export const jobdivaEndpointsNested = {
	activities: {
		createOrUpdateCandidateScreener: op(
			'activities.createOrUpdateCandidateScreener',
		),
		deleteActivity: op('activities.deleteActivity'),
		screenerQuestions: op('activities.screenerQuestions'),
		updateActivityStartStatus: op('activities.updateActivityStartStatus'),
	},
	applications: {
		createWithResume: op('applications.createWithResume'),
	},
	candidates: {
		addCandidateNoteAction: op('candidates.addCandidateNoteAction'),
		addCandidatePreferredLocations: op(
			'candidates.addCandidatePreferredLocations',
		),
		addCandidateReferences: op('candidates.addCandidateReferences'),
		addCandidatesToHotlist: op('candidates.addCandidatesToHotlist'),
		addCertificationToCandidate: op('candidates.addCertificationToCandidate'),
		candidateApplicationsList: op('candidates.candidateApplicationsList'),
		candidateDynamicHotlist: op('candidates.candidateDynamicHotlist'),
		candidatesApplicationsList: op('candidates.candidatesApplicationsList'),
		create: op('candidates.create'),
		createCandidateHotlist: op('candidates.createCandidateHotlist'),
		createCandidateNote: op('candidates.createCandidateNote'),
		deleteCandidateNotes: op('candidates.deleteCandidateNotes'),
		deleteCandidateResume: op('candidates.deleteCandidateResume'),
		deletedCandidatesFromHotlist: op('candidates.deletedCandidatesFromHotlist'),
		insertCandidateEmailMerge: op('candidates.insertCandidateEmailMerge'),
		markCandidateAsInterested: op('candidates.markCandidateAsInterested'),
		pinUnPinCandidateNotes: op('candidates.pinUnPinCandidateNotes'),
		quickCandidateProfileSearch: op('candidates.quickCandidateProfileSearch'),
		rejectApplicant: op('candidates.rejectApplicant'),
		rejectInterestedCandidate: op('candidates.rejectInterestedCandidate'),
		removeCandidatesFromHotlist: op('candidates.removeCandidatesFromHotlist'),
		search: op('candidates.search'),
		talentSearch: op('candidates.talentSearch'),
		unassignCandidateQualifications: op(
			'candidates.unassignCandidateQualifications',
		),
		undoCandidateApplicationRejection: op(
			'candidates.undoCandidateApplicationRejection',
		),
		undoRequirementAcceptance: op('candidates.undoRequirementAcceptance'),
		update: op('candidates.update'),
		updateCandidateAttachment: op('candidates.updateCandidateAttachment'),
		updateCandidateAttribute: op('candidates.updateCandidateAttribute'),
		updateCandidateEmailCampaign: op('candidates.updateCandidateEmailCampaign'),
		updateCandidateEmailMerge: op('candidates.updateCandidateEmailMerge'),
		updateCandidateLicenses: op('candidates.updateCandidateLicenses'),
		updateCandidateQualifications: op(
			'candidates.updateCandidateQualifications',
		),
		updateCandidateReferences: op('candidates.updateCandidateReferences'),
		updateCandidateSNLinks: op('candidates.updateCandidateSNLinks'),
		updateCandidateUserfields: op('candidates.updateCandidateUserfields'),
		updateCertificationExpiry: op('candidates.updateCertificationExpiry'),
		updateTextingOptInOut: op('candidates.updateTextingOptInOut'),
		uploadCandidateAttachment: op('candidates.uploadCandidateAttachment'),
		uploadCertificationAttachments: op(
			'candidates.uploadCertificationAttachments',
		),
		uploadLicenseAttachments: op('candidates.uploadLicenseAttachments'),
		uploadResume: op('candidates.uploadResume'),
	},
	companies: {
		addCompanyNote: op('companies.addCompanyNote'),
		create: op('companies.create'),
		deleteCompanyNote: op('companies.deleteCompanyNote'),
		getCompanyCurrentEmployeeList: op(
			'companies.getCompanyCurrentEmployeeList',
		),
		mergeCompany: op('companies.mergeCompany'),
		search: op('companies.search'),
		update: op('companies.update'),
	},
	contacts: {
		addContactNoteAction: op('contacts.addContactNoteAction'),
		addContactToHotlist: op('contacts.addContactToHotlist'),
		addContactsToHotlist: op('contacts.addContactsToHotlist'),
		addListValuesToContactUDF: op('contacts.addListValuesToContactUDF'),
		create: op('contacts.create'),
		createContactHotlist: op('contacts.createContactHotlist'),
		createContactNote: op('contacts.createContactNote'),
		createContacts: op('contacts.createContacts'),
		deleteContact: op('contacts.deleteContact'),
		deleteContactNotes: op('contacts.deleteContactNotes'),
		deleteContactsEmail: op('contacts.deleteContactsEmail'),
		deleteListValueFromContactUDF: op('contacts.deleteListValueFromContactUDF'),
		deletedContactsFromHotlists: op('contacts.deletedContactsFromHotlists'),
		get: op('contacts.get'),
		getSocialNetworkTypes: op('contacts.getSocialNetworkTypes'),
		mergeContact: op('contacts.mergeContact'),
		quickContactProfileSearch: op('contacts.quickContactProfileSearch'),
		removeContactsFromHotlist: op('contacts.removeContactsFromHotlist'),
		search: op('contacts.search'),
		update: op('contacts.update'),
		updateContactSNLinks: op('contacts.updateContactSNLinks'),
		updateContacts: op('contacts.updateContacts'),
	},
	divisions: {
		getDivisionGroups: op('divisions.getDivisionGroups'),
		getDivisions: op('divisions.getDivisions'),
		getJobSectors: op('divisions.getJobSectors'),
		getPortals: op('divisions.getPortals'),
		updateDivision: op('divisions.updateDivision'),
		updateDivisionGroup: op('divisions.updateDivisionGroup'),
	},
	jobs: {
		cloneJob: op('jobs.cloneJob'),
		create: op('jobs.create'),
		createJobNote: op('jobs.createJobNote'),
		deleteJobCatalog: op('jobs.deleteJobCatalog'),
		getJobCatalogs: op('jobs.getJobCatalogs'),
		jobAgentSearch: op('jobs.jobAgentSearch'),
		postUnpostJob: op('jobs.postUnpostJob'),
		quickJobSearch: op('jobs.quickJobSearch'),
		search: op('jobs.search'),
		update: op('jobs.update'),
		updateJobCatalog: op('jobs.updateJobCatalog'),
		uploadJobAttachment: op('jobs.uploadJobAttachment'),
	},
	leads: {
		approveLead: op('leads.approveLead'),
		create: op('leads.create'),
		deleteLead: op('leads.deleteLead'),
		get: op('leads.get'),
		rejectLead: op('leads.rejectLead'),
		undoRejectLead: op('leads.undoRejectLead'),
		update: op('leads.update'),
	},
	opportunities: {
		create: op('opportunities.create'),
	},
	reference: {
		addListValuesToUDF: op('reference.addListValuesToUDF'),
		addResumeSource: op('reference.addResumeSource'),
		apiLimits: op('reference.apiLimits'),
		createJobApplication: op('reference.createJobApplication'),
		deleteListValueFromUDF: op('reference.deleteListValueFromUDF'),
		getCountries: op('reference.getCountries'),
		getCountriesWithStates: op('reference.getCountriesWithStates'),
		getTimezones: op('reference.getTimezones'),
		saveEmail: op('reference.saveEmail'),
		updateCoddlerStatus: op('reference.updateCoddlerStatus'),
		updateUDFNames: op('reference.updateUDFNames'),
		userfieldsList: op('reference.userfieldsList'),
	},
	starts: {
		cancelStart: op('starts.cancelStart'),
		create: op('starts.create'),
		createSubmittal: op('starts.createSubmittal'),
		search: op('starts.search'),
		searchSubmittal: op('starts.searchSubmittal'),
		setStart: op('starts.setStart'),
		terminateStart: op('starts.terminateStart'),
		update: op('starts.update'),
		updateSubmittal: op('starts.updateSubmittal'),
	},
	users: {
		updateEmailSignature: op('users.updateEmailSignature'),
		updateUserProfile: op('users.updateUserProfile'),
		updateUserUDFs: op('users.updateUserUDFs'),
	},
} as const;

export const jobdivaEndpointSchemas = {
	'activities.createOrUpdateCandidateScreener': jobdivaSchemaEntry(
		'activities.createOrUpdateCandidateScreener',
	),
	'activities.deleteActivity': jobdivaSchemaEntry('activities.deleteActivity'),
	'activities.screenerQuestions': jobdivaSchemaEntry(
		'activities.screenerQuestions',
	),
	'activities.updateActivityStartStatus': jobdivaSchemaEntry(
		'activities.updateActivityStartStatus',
	),
	'applications.createWithResume': jobdivaSchemaEntry(
		'applications.createWithResume',
	),
	'candidates.addCandidateNoteAction': jobdivaSchemaEntry(
		'candidates.addCandidateNoteAction',
	),
	'candidates.addCandidatePreferredLocations': jobdivaSchemaEntry(
		'candidates.addCandidatePreferredLocations',
	),
	'candidates.addCandidateReferences': jobdivaSchemaEntry(
		'candidates.addCandidateReferences',
	),
	'candidates.addCandidatesToHotlist': jobdivaSchemaEntry(
		'candidates.addCandidatesToHotlist',
	),
	'candidates.addCertificationToCandidate': jobdivaSchemaEntry(
		'candidates.addCertificationToCandidate',
	),
	'candidates.candidateApplicationsList': jobdivaSchemaEntry(
		'candidates.candidateApplicationsList',
	),
	'candidates.candidateDynamicHotlist': jobdivaSchemaEntry(
		'candidates.candidateDynamicHotlist',
	),
	'candidates.candidatesApplicationsList': jobdivaSchemaEntry(
		'candidates.candidatesApplicationsList',
	),
	'candidates.create': jobdivaSchemaEntry('candidates.create'),
	'candidates.createCandidateHotlist': jobdivaSchemaEntry(
		'candidates.createCandidateHotlist',
	),
	'candidates.createCandidateNote': jobdivaSchemaEntry(
		'candidates.createCandidateNote',
	),
	'candidates.deleteCandidateNotes': jobdivaSchemaEntry(
		'candidates.deleteCandidateNotes',
	),
	'candidates.deleteCandidateResume': jobdivaSchemaEntry(
		'candidates.deleteCandidateResume',
	),
	'candidates.deletedCandidatesFromHotlist': jobdivaSchemaEntry(
		'candidates.deletedCandidatesFromHotlist',
	),
	'candidates.insertCandidateEmailMerge': jobdivaSchemaEntry(
		'candidates.insertCandidateEmailMerge',
	),
	'candidates.markCandidateAsInterested': jobdivaSchemaEntry(
		'candidates.markCandidateAsInterested',
	),
	'candidates.pinUnPinCandidateNotes': jobdivaSchemaEntry(
		'candidates.pinUnPinCandidateNotes',
	),
	'candidates.quickCandidateProfileSearch': jobdivaSchemaEntry(
		'candidates.quickCandidateProfileSearch',
	),
	'candidates.rejectApplicant': jobdivaSchemaEntry(
		'candidates.rejectApplicant',
	),
	'candidates.rejectInterestedCandidate': jobdivaSchemaEntry(
		'candidates.rejectInterestedCandidate',
	),
	'candidates.removeCandidatesFromHotlist': jobdivaSchemaEntry(
		'candidates.removeCandidatesFromHotlist',
	),
	'candidates.search': jobdivaSchemaEntry('candidates.search'),
	'candidates.talentSearch': jobdivaSchemaEntry('candidates.talentSearch'),
	'candidates.unassignCandidateQualifications': jobdivaSchemaEntry(
		'candidates.unassignCandidateQualifications',
	),
	'candidates.undoCandidateApplicationRejection': jobdivaSchemaEntry(
		'candidates.undoCandidateApplicationRejection',
	),
	'candidates.undoRequirementAcceptance': jobdivaSchemaEntry(
		'candidates.undoRequirementAcceptance',
	),
	'candidates.update': jobdivaSchemaEntry('candidates.update'),
	'candidates.updateCandidateAttachment': jobdivaSchemaEntry(
		'candidates.updateCandidateAttachment',
	),
	'candidates.updateCandidateAttribute': jobdivaSchemaEntry(
		'candidates.updateCandidateAttribute',
	),
	'candidates.updateCandidateEmailCampaign': jobdivaSchemaEntry(
		'candidates.updateCandidateEmailCampaign',
	),
	'candidates.updateCandidateEmailMerge': jobdivaSchemaEntry(
		'candidates.updateCandidateEmailMerge',
	),
	'candidates.updateCandidateLicenses': jobdivaSchemaEntry(
		'candidates.updateCandidateLicenses',
	),
	'candidates.updateCandidateQualifications': jobdivaSchemaEntry(
		'candidates.updateCandidateQualifications',
	),
	'candidates.updateCandidateReferences': jobdivaSchemaEntry(
		'candidates.updateCandidateReferences',
	),
	'candidates.updateCandidateSNLinks': jobdivaSchemaEntry(
		'candidates.updateCandidateSNLinks',
	),
	'candidates.updateCandidateUserfields': jobdivaSchemaEntry(
		'candidates.updateCandidateUserfields',
	),
	'candidates.updateCertificationExpiry': jobdivaSchemaEntry(
		'candidates.updateCertificationExpiry',
	),
	'candidates.updateTextingOptInOut': jobdivaSchemaEntry(
		'candidates.updateTextingOptInOut',
	),
	'candidates.uploadCandidateAttachment': jobdivaSchemaEntry(
		'candidates.uploadCandidateAttachment',
	),
	'candidates.uploadCertificationAttachments': jobdivaSchemaEntry(
		'candidates.uploadCertificationAttachments',
	),
	'candidates.uploadLicenseAttachments': jobdivaSchemaEntry(
		'candidates.uploadLicenseAttachments',
	),
	'candidates.uploadResume': jobdivaSchemaEntry('candidates.uploadResume'),
	'companies.addCompanyNote': jobdivaSchemaEntry('companies.addCompanyNote'),
	'companies.create': jobdivaSchemaEntry('companies.create'),
	'companies.deleteCompanyNote': jobdivaSchemaEntry(
		'companies.deleteCompanyNote',
	),
	'companies.getCompanyCurrentEmployeeList': jobdivaSchemaEntry(
		'companies.getCompanyCurrentEmployeeList',
	),
	'companies.mergeCompany': jobdivaSchemaEntry('companies.mergeCompany'),
	'companies.search': jobdivaSchemaEntry('companies.search'),
	'companies.update': jobdivaSchemaEntry('companies.update'),
	'contacts.addContactNoteAction': jobdivaSchemaEntry(
		'contacts.addContactNoteAction',
	),
	'contacts.addContactToHotlist': jobdivaSchemaEntry(
		'contacts.addContactToHotlist',
	),
	'contacts.addContactsToHotlist': jobdivaSchemaEntry(
		'contacts.addContactsToHotlist',
	),
	'contacts.addListValuesToContactUDF': jobdivaSchemaEntry(
		'contacts.addListValuesToContactUDF',
	),
	'contacts.create': jobdivaSchemaEntry('contacts.create'),
	'contacts.createContactHotlist': jobdivaSchemaEntry(
		'contacts.createContactHotlist',
	),
	'contacts.createContactNote': jobdivaSchemaEntry(
		'contacts.createContactNote',
	),
	'contacts.createContacts': jobdivaSchemaEntry('contacts.createContacts'),
	'contacts.deleteContact': jobdivaSchemaEntry('contacts.deleteContact'),
	'contacts.deleteContactNotes': jobdivaSchemaEntry(
		'contacts.deleteContactNotes',
	),
	'contacts.deleteContactsEmail': jobdivaSchemaEntry(
		'contacts.deleteContactsEmail',
	),
	'contacts.deleteListValueFromContactUDF': jobdivaSchemaEntry(
		'contacts.deleteListValueFromContactUDF',
	),
	'contacts.deletedContactsFromHotlists': jobdivaSchemaEntry(
		'contacts.deletedContactsFromHotlists',
	),
	'contacts.get': jobdivaSchemaEntry('contacts.get'),
	'contacts.getSocialNetworkTypes': jobdivaSchemaEntry(
		'contacts.getSocialNetworkTypes',
	),
	'contacts.mergeContact': jobdivaSchemaEntry('contacts.mergeContact'),
	'contacts.quickContactProfileSearch': jobdivaSchemaEntry(
		'contacts.quickContactProfileSearch',
	),
	'contacts.removeContactsFromHotlist': jobdivaSchemaEntry(
		'contacts.removeContactsFromHotlist',
	),
	'contacts.search': jobdivaSchemaEntry('contacts.search'),
	'contacts.update': jobdivaSchemaEntry('contacts.update'),
	'contacts.updateContactSNLinks': jobdivaSchemaEntry(
		'contacts.updateContactSNLinks',
	),
	'contacts.updateContacts': jobdivaSchemaEntry('contacts.updateContacts'),
	'divisions.getDivisionGroups': jobdivaSchemaEntry(
		'divisions.getDivisionGroups',
	),
	'divisions.getDivisions': jobdivaSchemaEntry('divisions.getDivisions'),
	'divisions.getJobSectors': jobdivaSchemaEntry('divisions.getJobSectors'),
	'divisions.getPortals': jobdivaSchemaEntry('divisions.getPortals'),
	'divisions.updateDivision': jobdivaSchemaEntry('divisions.updateDivision'),
	'divisions.updateDivisionGroup': jobdivaSchemaEntry(
		'divisions.updateDivisionGroup',
	),
	'jobs.cloneJob': jobdivaSchemaEntry('jobs.cloneJob'),
	'jobs.create': jobdivaSchemaEntry('jobs.create'),
	'jobs.createJobNote': jobdivaSchemaEntry('jobs.createJobNote'),
	'jobs.deleteJobCatalog': jobdivaSchemaEntry('jobs.deleteJobCatalog'),
	'jobs.getJobCatalogs': jobdivaSchemaEntry('jobs.getJobCatalogs'),
	'jobs.jobAgentSearch': jobdivaSchemaEntry('jobs.jobAgentSearch'),
	'jobs.postUnpostJob': jobdivaSchemaEntry('jobs.postUnpostJob'),
	'jobs.quickJobSearch': jobdivaSchemaEntry('jobs.quickJobSearch'),
	'jobs.search': jobdivaSchemaEntry('jobs.search'),
	'jobs.update': jobdivaSchemaEntry('jobs.update'),
	'jobs.updateJobCatalog': jobdivaSchemaEntry('jobs.updateJobCatalog'),
	'jobs.uploadJobAttachment': jobdivaSchemaEntry('jobs.uploadJobAttachment'),
	'leads.approveLead': jobdivaSchemaEntry('leads.approveLead'),
	'leads.create': jobdivaSchemaEntry('leads.create'),
	'leads.deleteLead': jobdivaSchemaEntry('leads.deleteLead'),
	'leads.get': jobdivaSchemaEntry('leads.get'),
	'leads.rejectLead': jobdivaSchemaEntry('leads.rejectLead'),
	'leads.undoRejectLead': jobdivaSchemaEntry('leads.undoRejectLead'),
	'leads.update': jobdivaSchemaEntry('leads.update'),
	'opportunities.create': jobdivaSchemaEntry('opportunities.create'),
	'reference.addListValuesToUDF': jobdivaSchemaEntry(
		'reference.addListValuesToUDF',
	),
	'reference.addResumeSource': jobdivaSchemaEntry('reference.addResumeSource'),
	'reference.apiLimits': jobdivaSchemaEntry('reference.apiLimits'),
	'reference.createJobApplication': jobdivaSchemaEntry(
		'reference.createJobApplication',
	),
	'reference.deleteListValueFromUDF': jobdivaSchemaEntry(
		'reference.deleteListValueFromUDF',
	),
	'reference.getCountries': jobdivaSchemaEntry('reference.getCountries'),
	'reference.getCountriesWithStates': jobdivaSchemaEntry(
		'reference.getCountriesWithStates',
	),
	'reference.getTimezones': jobdivaSchemaEntry('reference.getTimezones'),
	'reference.saveEmail': jobdivaSchemaEntry('reference.saveEmail'),
	'reference.updateCoddlerStatus': jobdivaSchemaEntry(
		'reference.updateCoddlerStatus',
	),
	'reference.updateUDFNames': jobdivaSchemaEntry('reference.updateUDFNames'),
	'reference.userfieldsList': jobdivaSchemaEntry('reference.userfieldsList'),
	'starts.cancelStart': jobdivaSchemaEntry('starts.cancelStart'),
	'starts.create': jobdivaSchemaEntry('starts.create'),
	'starts.createSubmittal': jobdivaSchemaEntry('starts.createSubmittal'),
	'starts.search': jobdivaSchemaEntry('starts.search'),
	'starts.searchSubmittal': jobdivaSchemaEntry('starts.searchSubmittal'),
	'starts.setStart': jobdivaSchemaEntry('starts.setStart'),
	'starts.terminateStart': jobdivaSchemaEntry('starts.terminateStart'),
	'starts.update': jobdivaSchemaEntry('starts.update'),
	'starts.updateSubmittal': jobdivaSchemaEntry('starts.updateSubmittal'),
	'users.updateEmailSignature': jobdivaSchemaEntry(
		'users.updateEmailSignature',
	),
	'users.updateUserProfile': jobdivaSchemaEntry('users.updateUserProfile'),
	'users.updateUserUDFs': jobdivaSchemaEntry('users.updateUserUDFs'),
} satisfies RequiredPluginEndpointSchemas<typeof jobdivaEndpointsNested>;

export const jobdivaEndpointMeta = {
	'activities.createOrUpdateCandidateScreener': {
		riskLevel: 'write',
		description: 'Create or Update Candidate Screener.',
	},
	'activities.deleteActivity': {
		riskLevel: 'destructive',
		description: 'Delete Candidate Activity by Activity ID.',
	},
	'activities.screenerQuestions': {
		riskLevel: 'read',
		description: 'Screener questions for the connected JobDiva account.',
	},
	'activities.updateActivityStartStatus': {
		riskLevel: 'write',
		description: 'Update Activity Start Status.',
	},
	'applications.createWithResume': {
		riskLevel: 'write',
		description: 'Create Job Application With Resume.',
	},
	'candidates.addCandidateNoteAction': {
		riskLevel: 'write',
		description: 'Add Candidate Note Action.',
	},
	'candidates.addCandidatePreferredLocations': {
		riskLevel: 'write',
		description: 'Add Candidate Preferred Locations.',
	},
	'candidates.addCandidateReferences': {
		riskLevel: 'write',
		description: 'Add Candidate References.',
	},
	'candidates.addCandidatesToHotlist': {
		riskLevel: 'write',
		description: 'Add Candidates To Hotlist.',
	},
	'candidates.addCertificationToCandidate': {
		riskLevel: 'write',
		description: 'Add Certifications to Candidate.',
	},
	'candidates.candidateApplicationsList': {
		riskLevel: 'read',
		description: 'Get Candidate Application List.',
	},
	'candidates.candidateDynamicHotlist': {
		riskLevel: 'write',
		description: 'Get Candidate Dynamic Hotlist by Hotlist ID.',
	},
	'candidates.candidatesApplicationsList': {
		riskLevel: 'read',
		description: 'Get List of Candidates Applications.',
	},
	'candidates.create': {
		riskLevel: 'write',
		description: 'Create candidate for the connected JobDiva account.',
	},
	'candidates.createCandidateHotlist': {
		riskLevel: 'write',
		description: 'Create Candidate Hotlist.',
	},
	'candidates.createCandidateNote': {
		riskLevel: 'write',
		description: 'Create candidate note for the connected JobDiva account.',
	},
	'candidates.deleteCandidateNotes': {
		riskLevel: 'destructive',
		description: 'Delete Candidate Notes.',
	},
	'candidates.deleteCandidateResume': {
		riskLevel: 'destructive',
		description: 'Delete Candidate Resume.',
	},
	'candidates.deletedCandidatesFromHotlist': {
		riskLevel: 'destructive',
		description: 'Deleted Candidates From Hotlists.',
	},
	'candidates.insertCandidateEmailMerge': {
		riskLevel: 'destructive',
		description: 'Insert Candidate Email Merge.',
	},
	'candidates.markCandidateAsInterested': {
		riskLevel: 'destructive',
		description: 'Mark Candidate as Interested.',
	},
	'candidates.pinUnPinCandidateNotes': {
		riskLevel: 'destructive',
		description: 'Pin/UnPin Candidate Notes.',
	},
	'candidates.quickCandidateProfileSearch': {
		riskLevel: 'read',
		description: 'Quick Candidate Profile Search.',
	},
	'candidates.rejectApplicant': {
		riskLevel: 'destructive',
		description: 'Reject Candidate Application.',
	},
	'candidates.rejectInterestedCandidate': {
		riskLevel: 'destructive',
		description: 'Reject Interested Candidate by Job ID and Candidate ID.',
	},
	'candidates.removeCandidatesFromHotlist': {
		riskLevel: 'destructive',
		description: 'Remove Candidates From Hotlist.',
	},
	'candidates.search': {
		riskLevel: 'read',
		description: 'Search Candidate Profile.',
	},
	'candidates.talentSearch': {
		riskLevel: 'read',
		description: 'Talent search for the connected JobDiva account.',
	},
	'candidates.unassignCandidateQualifications': {
		riskLevel: 'destructive',
		description: 'Unassign Candidate Qualifications.',
	},
	'candidates.undoCandidateApplicationRejection': {
		riskLevel: 'destructive',
		description: 'Undo Candidate Application Rejection.',
	},
	'candidates.undoRequirementAcceptance': {
		riskLevel: 'destructive',
		description: 'Undo Requirement Acceptance.',
	},
	'candidates.update': {
		riskLevel: 'write',
		description: 'Update Candidate Profile.',
	},
	'candidates.updateCandidateAttachment': {
		riskLevel: 'write',
		description: 'Update Candidate Attachment Information.',
	},
	'candidates.updateCandidateAttribute': {
		riskLevel: 'write',
		description: 'Update Candidate Attribute.',
	},
	'candidates.updateCandidateEmailCampaign': {
		riskLevel: 'destructive',
		description: 'Update Candidate Email Campaign Preferences.',
	},
	'candidates.updateCandidateEmailMerge': {
		riskLevel: 'destructive',
		description: 'Update Candidate Email Merge Preferences.',
	},
	'candidates.updateCandidateLicenses': {
		riskLevel: 'write',
		description: 'Update candidate Licenses.',
	},
	'candidates.updateCandidateQualifications': {
		riskLevel: 'write',
		description: 'Update Candidate Qualifications.',
	},
	'candidates.updateCandidateReferences': {
		riskLevel: 'write',
		description: 'Update Candidate References.',
	},
	'candidates.updateCandidateSNLinks': {
		riskLevel: 'write',
		description: 'Update Candidate Social Network Links.',
	},
	'candidates.updateCandidateUserfields': {
		riskLevel: 'write',
		description: 'Update Candidate UDFs (User-Defined Fields).',
	},
	'candidates.updateCertificationExpiry': {
		riskLevel: 'write',
		description: 'Update Certification Expiry Date.',
	},
	'candidates.updateTextingOptInOut': {
		riskLevel: 'destructive',
		description: 'Update Texting Opt In Out.',
	},
	'candidates.uploadCandidateAttachment': {
		riskLevel: 'destructive',
		description: 'Upload Candidate Attachment.',
	},
	'candidates.uploadCertificationAttachments': {
		riskLevel: 'destructive',
		description: 'Upload Candidate Certification Attachments.',
	},
	'candidates.uploadLicenseAttachments': {
		riskLevel: 'destructive',
		description: 'Update Candidate License Attachments.',
	},
	'candidates.uploadResume': {
		riskLevel: 'destructive',
		description: 'Upload resume for the connected JobDiva account.',
	},
	'companies.addCompanyNote': {
		riskLevel: 'write',
		description: 'Add company note for the connected JobDiva account.',
	},
	'companies.create': {
		riskLevel: 'write',
		description: 'Create company for the connected JobDiva account.',
	},
	'companies.deleteCompanyNote': {
		riskLevel: 'destructive',
		description: 'Delete company note for the connected JobDiva account.',
	},
	'companies.getCompanyCurrentEmployeeList': {
		riskLevel: 'read',
		description: 'Get Company Current Employee List.',
	},
	'companies.mergeCompany': {
		riskLevel: 'destructive',
		description: 'Merge company for the connected JobDiva account.',
	},
	'companies.search': {
		riskLevel: 'read',
		description: 'Search company for the connected JobDiva account.',
	},
	'companies.update': {
		riskLevel: 'write',
		description: 'Update Company Profile.',
	},
	'contacts.addContactNoteAction': {
		riskLevel: 'write',
		description: 'Add Contact Note Action.',
	},
	'contacts.addContactToHotlist': {
		riskLevel: 'write',
		description: 'Add Contact to Hotlist.',
	},
	'contacts.addContactsToHotlist': {
		riskLevel: 'write',
		description: 'Add Contacts to Hotlist.',
	},
	'contacts.addListValuesToContactUDF': {
		riskLevel: 'write',
		description: 'Add values to List (Multiple Selection) Contact UDFs.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create contact for the connected JobDiva account.',
	},
	'contacts.createContactHotlist': {
		riskLevel: 'write',
		description: 'Create Contact Hotlist.',
	},
	'contacts.createContactNote': {
		riskLevel: 'write',
		description: 'Create contact note for the connected JobDiva account.',
	},
	'contacts.createContacts': {
		riskLevel: 'write',
		description: 'Create contacts for the connected JobDiva account.',
	},
	'contacts.deleteContact': {
		riskLevel: 'destructive',
		description: 'Delete contact for the connected JobDiva account.',
	},
	'contacts.deleteContactNotes': {
		riskLevel: 'destructive',
		description: 'Delete Contact Notes by Note IDs.',
	},
	'contacts.deleteContactsEmail': {
		riskLevel: 'destructive',
		description: 'Delete Contact Primary/Alternate Emails by Contact ID(s).',
	},
	'contacts.deleteListValueFromContactUDF': {
		riskLevel: 'destructive',
		description: 'Delete value from List (Multiple Selection) Contact UDF.',
	},
	'contacts.deletedContactsFromHotlists': {
		riskLevel: 'destructive',
		description: 'Get Contacts Removed from Hotlist.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get Contact Data by ID.',
	},
	'contacts.getSocialNetworkTypes': {
		riskLevel: 'read',
		description: 'Get Social Network Types.',
	},
	'contacts.mergeContact': {
		riskLevel: 'destructive',
		description: 'Merge contact for the connected JobDiva account.',
	},
	'contacts.quickContactProfileSearch': {
		riskLevel: 'read',
		description: 'Quick Contact Profile Search.',
	},
	'contacts.removeContactsFromHotlist': {
		riskLevel: 'destructive',
		description: 'Remove Contacts From Hotlist.',
	},
	'contacts.search': {
		riskLevel: 'read',
		description: 'Search contacts for the connected JobDiva account.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update Contact Profile.',
	},
	'contacts.updateContactSNLinks': {
		riskLevel: 'write',
		description: 'Update Contact Social Network Links.',
	},
	'contacts.updateContacts': {
		riskLevel: 'write',
		description: 'Update Contacts Profile.',
	},
	'divisions.getDivisionGroups': {
		riskLevel: 'read',
		description: 'Get List of Division Groups.',
	},
	'divisions.getDivisions': {
		riskLevel: 'read',
		description: 'Get List of all Divisions.',
	},
	'divisions.getJobSectors': {
		riskLevel: 'read',
		description: 'Get job sectors for the connected JobDiva account.',
	},
	'divisions.getPortals': {
		riskLevel: 'read',
		description: 'Get List of Candidate Portals.',
	},
	'divisions.updateDivision': {
		riskLevel: 'write',
		description: 'Update division for the connected JobDiva account.',
	},
	'divisions.updateDivisionGroup': {
		riskLevel: 'write',
		description: 'Update Division Group.',
	},
	'jobs.cloneJob': {
		riskLevel: 'write',
		description: 'Clone job for the connected JobDiva account.',
	},
	'jobs.create': {
		riskLevel: 'write',
		description: 'Create job for the connected JobDiva account.',
	},
	'jobs.createJobNote': {
		riskLevel: 'write',
		description: 'Create job note for the connected JobDiva account.',
	},
	'jobs.deleteJobCatalog': {
		riskLevel: 'destructive',
		description: 'Delete job catalog for the connected JobDiva account.',
	},
	'jobs.getJobCatalogs': {
		riskLevel: 'read',
		description: 'Get job catalogs for the connected JobDiva account.',
	},
	'jobs.jobAgentSearch': {
		riskLevel: 'read',
		description: 'Job agent search for the connected JobDiva account.',
	},
	'jobs.postUnpostJob': {
		riskLevel: 'destructive',
		description: 'Post or Unpost Job to Candidate Portal.',
	},
	'jobs.quickJobSearch': {
		riskLevel: 'read',
		description: 'Quick job search for the connected JobDiva account.',
	},
	'jobs.search': {
		riskLevel: 'read',
		description: 'Search job for the connected JobDiva account.',
	},
	'jobs.update': {
		riskLevel: 'write',
		description: 'Update job for the connected JobDiva account.',
	},
	'jobs.updateJobCatalog': {
		riskLevel: 'write',
		description: 'Update job catalog for the connected JobDiva account.',
	},
	'jobs.uploadJobAttachment': {
		riskLevel: 'destructive',
		description: 'Upload Job Attachment.',
	},
	'leads.approveLead': {
		riskLevel: 'destructive',
		description: 'Approve lead for the connected JobDiva account.',
	},
	'leads.create': {
		riskLevel: 'write',
		description: 'Create lead for the connected JobDiva account.',
	},
	'leads.deleteLead': {
		riskLevel: 'destructive',
		description: 'Delete lead for the connected JobDiva account.',
	},
	'leads.get': {
		riskLevel: 'read',
		description: 'Get Lead Information.',
	},
	'leads.rejectLead': {
		riskLevel: 'destructive',
		description: 'Reject lead for the connected JobDiva account.',
	},
	'leads.undoRejectLead': {
		riskLevel: 'destructive',
		description: 'Undo reject lead for the connected JobDiva account.',
	},
	'leads.update': {
		riskLevel: 'write',
		description: 'Update lead for the connected JobDiva account.',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description: 'Create New Opportunity.',
	},
	'reference.addListValuesToUDF': {
		riskLevel: 'write',
		description: 'Add values to List (Multiple Selection) UDFs.',
	},
	'reference.addResumeSource': {
		riskLevel: 'write',
		description: 'Add resume source for the connected JobDiva account.',
	},
	'reference.apiLimits': {
		riskLevel: 'read',
		description: 'Get API Limits for Team.',
	},
	'reference.createJobApplication': {
		riskLevel: 'write',
		description: 'Create Job Application.',
	},
	'reference.deleteListValueFromUDF': {
		riskLevel: 'destructive',
		description: 'Delete value from List (Multiple Selection) UDF.',
	},
	'reference.getCountries': {
		riskLevel: 'read',
		description: 'Get countries for the connected JobDiva account.',
	},
	'reference.getCountriesWithStates': {
		riskLevel: 'read',
		description: 'Get Countries and their States.',
	},
	'reference.getTimezones': {
		riskLevel: 'read',
		description: 'Get timezones for the connected JobDiva account.',
	},
	'reference.saveEmail': {
		riskLevel: 'destructive',
		description: 'Save email for the connected JobDiva account.',
	},
	'reference.updateCoddlerStatus': {
		riskLevel: 'write',
		description: 'Update Coddler Status.',
	},
	'reference.updateUDFNames': {
		riskLevel: 'write',
		description: 'Update udfnames for the connected JobDiva account.',
	},
	'reference.userfieldsList': {
		riskLevel: 'read',
		description: 'Get List of UDFs (User-Defined Fields).',
	},
	'starts.cancelStart': {
		riskLevel: 'destructive',
		description: 'Cancel Candidate Start.',
	},
	'starts.create': {
		riskLevel: 'destructive',
		description: 'Create start for the connected JobDiva account.',
	},
	'starts.createSubmittal': {
		riskLevel: 'write',
		description: 'Create submittal for the connected JobDiva account.',
	},
	'starts.search': {
		riskLevel: 'read',
		description: 'Search start for the connected JobDiva account.',
	},
	'starts.searchSubmittal': {
		riskLevel: 'read',
		description: 'Search submittal for the connected JobDiva account.',
	},
	'starts.setStart': {
		riskLevel: 'destructive',
		description: 'Set start for the connected JobDiva account.',
	},
	'starts.terminateStart': {
		riskLevel: 'destructive',
		description: 'Terminate start for the connected JobDiva account.',
	},
	'starts.update': {
		riskLevel: 'write',
		description: 'Update start for the connected JobDiva account.',
	},
	'starts.updateSubmittal': {
		riskLevel: 'write',
		description: 'Update submittal for the connected JobDiva account.',
	},
	'users.updateEmailSignature': {
		riskLevel: 'destructive',
		description: 'Update Recruiter Email Signature.',
	},
	'users.updateUserProfile': {
		riskLevel: 'write',
		description: 'Update Existing User Profile Data.',
	},
	'users.updateUserUDFs': {
		riskLevel: 'write',
		description: 'Update user udfs for the connected JobDiva account.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof jobdivaEndpointsNested>;
