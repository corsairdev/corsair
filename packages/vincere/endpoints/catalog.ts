// Generated with endpoints/operation-types.ts from Vincere's OpenAPI spec:
// one entry per operation in vincere-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { vincereSchemaEntry } from './openapi-schema';
import { createVincereOperation as op } from './operations';

export const vincereEndpointsNested = {
	activities: {
		activities: {
			create: op('activities.activities.create'),
			createStatistics: op('activities.activities.createStatistics'),
			get: op('activities.activities.get'),
		},
		comment: {
			create: op('activities.comment.create'),
			createFiles: op('activities.comment.createFiles'),
			get: op('activities.comment.get'),
			listCandidates: op('activities.comment.listCandidates'),
			listCategories: op('activities.comment.listCategories'),
			listCompanies: op('activities.comment.listCompanies'),
			listContacts: op('activities.comment.listContacts'),
			listFiles: op('activities.comment.listFiles'),
			listNotifyees: op('activities.comment.listNotifyees'),
			listPositions: op('activities.comment.listPositions'),
			patch: op('activities.comment.patch'),
		},
		meeting: {
			create: op('activities.meeting.create'),
			createFiles: op('activities.meeting.createFiles'),
			delete: op('activities.meeting.delete'),
			get: op('activities.meeting.get'),
			listAttendees: op('activities.meeting.listAttendees'),
			listCandidates: op('activities.meeting.listCandidates'),
			listCategories: op('activities.meeting.listCategories'),
			listCompanies: op('activities.meeting.listCompanies'),
			listContacts: op('activities.meeting.listContacts'),
			listFiles: op('activities.meeting.listFiles'),
			listListRange: op('activities.meeting.listListRange'),
			listNotifyees: op('activities.meeting.listNotifyees'),
			listPositions: op('activities.meeting.listPositions'),
			update: op('activities.meeting.update'),
			updateStatus: op('activities.meeting.updateStatus'),
		},
		search: {
			search: op('activities.search.search'),
		},
		task: {
			create: op('activities.task.create'),
			createFiles: op('activities.task.createFiles'),
			delete: op('activities.task.delete'),
			get: op('activities.task.get'),
			listCandidates: op('activities.task.listCandidates'),
			listCategories: op('activities.task.listCategories'),
			listCompanies: op('activities.task.listCompanies'),
			listContacts: op('activities.task.listContacts'),
			listFiles: op('activities.task.listFiles'),
			listFollowers: op('activities.task.listFollowers'),
			listListRange: op('activities.task.listListRange'),
			listNotifyees: op('activities.task.listNotifyees'),
			listPositions: op('activities.task.listPositions'),
			patch: op('activities.task.patch'),
			update: op('activities.task.update'),
			updateStatus: op('activities.task.updateStatus'),
		},
	},
	applications: {
		actions: {
			create: op('applications.actions.create'),
		},
		bulk: {
			create: op('applications.bulk.create'),
		},
		create: op('applications.create'),
		delete: op('applications.delete'),
		file: {
			createOnboarding: op('applications.file.createOnboarding'),
		},
		filter: {
			countCount: op('applications.filter.countCount'),
			search: op('applications.filter.search'),
		},
		get: op('applications.get'),
		log: {
			listList: op('applications.log.listList'),
			listListRange: op('applications.log.listListRange'),
		},
		rating: {
			createSave: op('applications.rating.createSave'),
			listList: op('applications.rating.listList'),
		},
		rejectionReasons: {
			list: op('applications.rejectionReasons.list'),
		},
		renewals: {
			list: op('applications.renewals.list'),
		},
		stage: {
			createNextInterview: op('applications.stage.createNextInterview'),
			createNextOffered: op('applications.stage.createNextOffered'),
			createNextSent: op('applications.stage.createNextSent'),
			createNextShortlisted: op('applications.stage.createNextShortlisted'),
			createReject: op('applications.stage.createReject'),
		},
		substatus: {
			list: op('applications.substatus.list'),
			update: op('applications.substatus.update'),
		},
	},
	candidates: {
		activities: {
			create: op('candidates.activities.create'),
		},
		application: {
			countStageCount: op('candidates.application.countStageCount'),
			createStageList: op('candidates.application.createStageList'),
			listActive: op('candidates.application.listActive'),
		},
		applications: {
			list: op('candidates.applications.list'),
			listStatus: op('candidates.applications.listStatus'),
		},
		archive: op('candidates.archive'),
		branches: {
			list: op('candidates.branches.list'),
			update: op('candidates.branches.update'),
		},
		brands: {
			list: op('candidates.brands.list'),
			update: op('candidates.brands.update'),
		},
		candidatesourcecontact: {
			list: op('candidates.candidatesourcecontact.list'),
			update: op('candidates.candidatesourcecontact.update'),
		},
		candidatestatus: {
			list: op('candidates.candidatestatus.list'),
			update: op('candidates.candidatestatus.update'),
		},
		candidateworkingstate: {
			list: op('candidates.candidateworkingstate.list'),
			update: op('candidates.candidateworkingstate.update'),
		},
		companylocation: {
			list: op('candidates.companylocation.list'),
			update: op('candidates.companylocation.update'),
		},
		compliance: {
			list: op('candidates.compliance.list'),
		},
		compliancedata: {
			list: op('candidates.compliancedata.list'),
		},
		corefields: {
			list: op('candidates.corefields.list'),
			update: op('candidates.corefields.update'),
		},
		create: op('candidates.create'),
		currentlocation: {
			list: op('candidates.currentlocation.list'),
			update: op('candidates.currentlocation.update'),
		},
		customfields: {
			list: op('candidates.customfields.list'),
			patch: op('candidates.customfields.patch'),
			update: op('candidates.customfields.update'),
		},
		desiredJobTypes: {
			create: op('candidates.desiredJobTypes.create'),
			list: op('candidates.desiredJobTypes.list'),
			update: op('candidates.desiredJobTypes.update'),
		},
		desiredfunctionalexpertises: {
			list: op('candidates.desiredfunctionalexpertises.list'),
			update: op('candidates.desiredfunctionalexpertises.update'),
		},
		desiredindustries: {
			list: op('candidates.desiredindustries.list'),
			update: op('candidates.desiredindustries.update'),
		},
		desiredsubindustries: {
			update: op('candidates.desiredsubindustries.update'),
		},
		document: {
			searchFilter: op('candidates.document.searchFilter'),
		},
		educationdetails: {
			create: op('candidates.educationdetails.create'),
			list: op('candidates.educationdetails.list'),
			update: op('candidates.educationdetails.update'),
		},
		emailActivity: {
			list: op('candidates.emailActivity.list'),
		},
		file: {
			create: op('candidates.file.create'),
			createUrl: op('candidates.file.createUrl'),
			delete: op('candidates.file.delete'),
			deleteUrl: op('candidates.file.deleteUrl'),
			get: op('candidates.file.get'),
			update: op('candidates.file.update'),
		},
		files: {
			list: op('candidates.files.list'),
			listCustomerPortal: op('candidates.files.listCustomerPortal'),
		},
		functionalexpertise: {
			listSubfunctionalexpertises: op(
				'candidates.functionalexpertise.listSubfunctionalexpertises',
			),
			updateSubfunctionalexpertises: op(
				'candidates.functionalexpertise.updateSubfunctionalexpertises',
			),
		},
		functionalexpertises: {
			list: op('candidates.functionalexpertises.list'),
			update: op('candidates.functionalexpertises.update'),
			updateSubfunctionalexpertises: op(
				'candidates.functionalexpertises.updateSubfunctionalexpertises',
			),
		},
		gdpr: {
			listDetails: op('candidates.gdpr.listDetails'),
			listDetailsGetBulkCandidateGdprDetails: op(
				'candidates.gdpr.listDetailsGetBulkCandidateGdprDetails',
			),
			updateDetails: op('candidates.gdpr.updateDetails'),
		},
		get: op('candidates.get'),
		getEncodeDecodeId: {
			list: op('candidates.getEncodeDecodeId.list'),
		},
		hotperiod: {
			update: op('candidates.hotperiod.update'),
		},
		industries: {
			list: op('candidates.industries.list'),
			update: op('candidates.industries.update'),
		},
		languageskills: {
			list: op('candidates.languageskills.list'),
			update: op('candidates.languageskills.update'),
		},
		notes: {
			create: op('candidates.notes.create'),
			delete: op('candidates.notes.delete'),
			list: op('candidates.notes.list'),
			update: op('candidates.notes.update'),
		},
		owners: {
			create: op('candidates.owners.create'),
			list: op('candidates.owners.list'),
			update: op('candidates.owners.update'),
		},
		personallocation: {
			list: op('candidates.personallocation.list'),
			update: op('candidates.personallocation.update'),
		},
		photo: {
			create: op('candidates.photo.create'),
		},
		placementstatus: {
			list: op('candidates.placementstatus.list'),
		},
		replace: op('candidates.replace'),
		search: {
			search: op('candidates.search.search'),
		},
		subindustries: {
			list: op('candidates.subindustries.list'),
			update: op('candidates.subindustries.update'),
		},
		update: op('candidates.update'),
		visaRestriction: {
			update: op('candidates.visaRestriction.update'),
		},
		webapp: {
			listUrl: op('candidates.webapp.listUrl'),
		},
		workexperiences: {
			create: op('candidates.workexperiences.create'),
			list: op('candidates.workexperiences.list'),
			update: op('candidates.workexperiences.update'),
		},
	},
	companies: {
		activities: {
			create: op('companies.activities.create'),
		},
		branches: {
			list: op('companies.branches.list'),
			update: op('companies.branches.update'),
		},
		brands: {
			list: op('companies.brands.list'),
			update: op('companies.brands.update'),
		},
		companystatus: {
			list: op('companies.companystatus.list'),
			update: op('companies.companystatus.update'),
		},
		create: op('companies.create'),
		customfields: {
			list: op('companies.customfields.list'),
			update: op('companies.customfields.update'),
		},
		deals: {
			list: op('companies.deals.list'),
		},
		delete: op('companies.delete'),
		file: {
			create: op('companies.file.create'),
			delete: op('companies.file.delete'),
			get: op('companies.file.get'),
		},
		files: {
			list: op('companies.files.list'),
		},
		firstlocation: {
			list: op('companies.firstlocation.list'),
		},
		get: op('companies.get'),
		industries: {
			list: op('companies.industries.list'),
			update: op('companies.industries.update'),
		},
		location: {
			create: op('companies.location.create'),
			delete: op('companies.location.delete'),
			get: op('companies.location.get'),
			update: op('companies.location.update'),
		},
		locations: {
			create: op('companies.locations.create'),
			list: op('companies.locations.list'),
		},
		logo: {
			list: op('companies.logo.list'),
			update: op('companies.logo.update'),
		},
		search: {
			search: op('companies.search.search'),
		},
		subindustries: {
			list: op('companies.subindustries.list'),
			update: op('companies.subindustries.update'),
		},
		update: op('companies.update'),
	},
	contacts: {
		activities: {
			create: op('contacts.activities.create'),
		},
		branches: {
			list: op('contacts.branches.list'),
			update: op('contacts.branches.update'),
		},
		brands: {
			list: op('contacts.brands.list'),
			update: op('contacts.brands.update'),
		},
		contactstatus: {
			list: op('contacts.contactstatus.list'),
			update: op('contacts.contactstatus.update'),
		},
		create: op('contacts.create'),
		customfields: {
			list: op('contacts.customfields.list'),
			update: op('contacts.customfields.update'),
		},
		deals: {
			list: op('contacts.deals.list'),
		},
		delete: op('contacts.delete'),
		emailActivity: {
			list: op('contacts.emailActivity.list'),
		},
		externalmap: {
			update: op('contacts.externalmap.update'),
		},
		file: {
			create: op('contacts.file.create'),
			delete: op('contacts.file.delete'),
			get: op('contacts.file.get'),
		},
		files: {
			list: op('contacts.files.list'),
		},
		firstlocation: {
			update: op('contacts.firstlocation.update'),
		},
		functionalexpertise: {
			listSubfunctionalexpertises: op(
				'contacts.functionalexpertise.listSubfunctionalexpertises',
			),
			updateSubfunctionalexpertises: op(
				'contacts.functionalexpertise.updateSubfunctionalexpertises',
			),
		},
		functionalexpertises: {
			list: op('contacts.functionalexpertises.list'),
			update: op('contacts.functionalexpertises.update'),
			updateSubfunctionalexpertises: op(
				'contacts.functionalexpertises.updateSubfunctionalexpertises',
			),
		},
		get: op('contacts.get'),
		hotperiod: {
			update: op('contacts.hotperiod.update'),
		},
		industries: {
			list: op('contacts.industries.list'),
			update: op('contacts.industries.update'),
		},
		jobs: {
			list: op('contacts.jobs.list'),
		},
		patch: op('contacts.patch'),
		personallocation: {
			list: op('contacts.personallocation.list'),
			update: op('contacts.personallocation.update'),
		},
		photo: {
			list: op('contacts.photo.list'),
			update: op('contacts.photo.update'),
		},
		search: {
			search: op('contacts.search.search'),
		},
		subindustries: {
			list: op('contacts.subindustries.list'),
			update: op('contacts.subindustries.update'),
		},
		update: op('contacts.update'),
		webapp: {
			listUrl: op('contacts.webapp.listUrl'),
		},
		worklocations: {
			create: op('contacts.worklocations.create'),
			list: op('contacts.worklocations.list'),
			update: op('contacts.worklocations.update'),
		},
	},
	distributionLists: {
		contact: {
			getUser: op('distributionLists.contact.getUser'),
			updateUser: op('distributionLists.contact.updateUser'),
		},
		getContacts: {
			create: op('distributionLists.getContacts.create'),
		},
		user: {
			get: op('distributionLists.user.get'),
			listContacts: op('distributionLists.user.listContacts'),
		},
	},
	emailSubscriptions: {
		subscription: {
			update: op('emailSubscriptions.subscription.update'),
		},
	},
	files: {
		converter: {
			createHtml: op('files.converter.createHtml'),
		},
		parse: {
			create: op('files.parse.create'),
		},
	},
	invoices: {
		documents: {
			list: op('invoices.documents.list'),
		},
		filter: {
			countCount: op('invoices.filter.countCount'),
			search: op('invoices.filter.search'),
		},
		get: op('invoices.get'),
		info: {
			list: op('invoices.info.list'),
		},
		items: {
			list: op('invoices.items.list'),
		},
	},
	jobs: {
		activities: {
			create: op('jobs.activities.create'),
		},
		application: {
			countStageCount: op('jobs.application.countStageCount'),
			createStageList: op('jobs.application.createStageList'),
		},
		applications: {
			list: op('jobs.applications.list'),
		},
		branches: {
			list: op('jobs.branches.list'),
			update: op('jobs.branches.update'),
		},
		brands: {
			list: op('jobs.brands.list'),
			update: op('jobs.brands.update'),
		},
		compensation: {
			list: op('jobs.compensation.list'),
			update: op('jobs.compensation.update'),
		},
		create: op('jobs.create'),
		customfields: {
			list: op('jobs.customfields.list'),
			update: op('jobs.customfields.update'),
		},
		file: {
			create: op('jobs.file.create'),
			delete: op('jobs.file.delete'),
			get: op('jobs.file.get'),
		},
		files: {
			list: op('jobs.files.list'),
		},
		functionalexpertise: {
			listSubfunctionalexpertises: op(
				'jobs.functionalexpertise.listSubfunctionalexpertises',
			),
			updateSubfunctionalexpertises: op(
				'jobs.functionalexpertise.updateSubfunctionalexpertises',
			),
		},
		functionalexpertises: {
			list: op('jobs.functionalexpertises.list'),
			update: op('jobs.functionalexpertises.update'),
			updateSubfunctionalexpertises: op(
				'jobs.functionalexpertises.updateSubfunctionalexpertises',
			),
		},
		get: op('jobs.get'),
		logo: {
			list: op('jobs.logo.list'),
		},
		onboarding: {
			listRequireddocuments: op('jobs.onboarding.listRequireddocuments'),
		},
		owners: {
			list: op('jobs.owners.list'),
			update: op('jobs.owners.update'),
		},
		placements: {
			list: op('jobs.placements.list'),
		},
		positionstatus: {
			list: op('jobs.positionstatus.list'),
			update: op('jobs.positionstatus.update'),
		},
		ratingskill: {
			update: op('jobs.ratingskill.update'),
		},
		ratingskills: {
			list: op('jobs.ratingskills.list'),
			update: op('jobs.ratingskills.update'),
		},
		screeningquestion: {
			update: op('jobs.screeningquestion.update'),
		},
		screeningquestions: {
			list: op('jobs.screeningquestions.list'),
			update: op('jobs.screeningquestions.update'),
		},
		search: {
			search: op('jobs.search.search'),
		},
		subindustries: {
			list: op('jobs.subindustries.list'),
			update: op('jobs.subindustries.update'),
		},
		unlinkDeal: {
			update: op('jobs.unlinkDeal.update'),
		},
		update: op('jobs.update'),
	},
	placements: {
		acceptoffer: {
			create: op('placements.acceptoffer.create'),
		},
		branches: {
			list: op('placements.branches.list'),
			update: op('placements.branches.update'),
		},
		candidatedetail: {
			list: op('placements.candidatedetail.list'),
			update: op('placements.candidatedetail.update'),
		},
		companydetail: {
			list: op('placements.companydetail.list'),
			update: op('placements.companydetail.update'),
		},
		costofsales: {
			list: op('placements.costofsales.list'),
			update: op('placements.costofsales.update'),
		},
		customfields: {
			list: op('placements.customfields.list'),
			update: op('placements.customfields.update'),
		},
		get: op('placements.get'),
		invoices: {
			list: op('placements.invoices.list'),
		},
		jobsite: {
			list: op('placements.jobsite.list'),
		},
		myob: {
			list: op('placements.myob.list'),
			update: op('placements.myob.update'),
		},
		otherinvoiceitems: {
			list: op('placements.otherinvoiceitems.list'),
			update: op('placements.otherinvoiceitems.update'),
		},
		placementinvoicedetail: {
			list: op('placements.placementinvoicedetail.list'),
			update: op('placements.placementinvoicedetail.update'),
		},
		profitsplits: {
			list: op('placements.profitsplits.list'),
			update: op('placements.profitsplits.update'),
		},
		rejectoffer: {
			create: op('placements.rejectoffer.create'),
		},
		renewaldate: {
			update: op('placements.renewaldate.update'),
		},
		timesheet: {
			list: op('placements.timesheet.list'),
		},
		yourcompanydetail: {
			list: op('placements.yourcompanydetail.list'),
			update: op('placements.yourcompanydetail.update'),
		},
	},
	reference: {
		list: op('reference.list'),
		listActivityCategories: op('reference.listActivityCategories'),
		listActivityKpis: op('reference.listActivityKpis'),
		listActivityMeetingRemindertimetypes: op(
			'reference.listActivityMeetingRemindertimetypes',
		),
		listActivityNames: op('reference.listActivityNames'),
		listActivityTaskRemindertimetypes: op(
			'reference.listActivityTaskRemindertimetypes',
		),
		listAmendmentReason: op('reference.listAmendmentReason'),
		listAstutepayperiods: op('reference.listAstutepayperiods'),
		listAstuterates: op('reference.listAstuterates'),
		listAstuterules: op('reference.listAstuterules'),
		listBranches: op('reference.listBranches'),
		listBrands: op('reference.listBrands'),
		listCalculatecharges: op('reference.listCalculatecharges'),
		listCandidateDocumenttypes: op('reference.listCandidateDocumenttypes'),
		listCandidatefield: op('reference.listCandidatefield'),
		listCompanyfield: op('reference.listCompanyfield'),
		listCompanystages: op('reference.listCompanystages'),
		listComplianceConditions: op('reference.listComplianceConditions'),
		listComplianceStatuses: op('reference.listComplianceStatuses'),
		listConsentToKeep: op('reference.listConsentToKeep'),
		listContactfield: op('reference.listContactfield'),
		listContactstages: op('reference.listContactstages'),
		listContractlengthtypes: op('reference.listContractlengthtypes'),
		listCountries: op('reference.listCountries'),
		listCurrencies: op('reference.listCurrencies'),
		listCustomStatusJob: op('reference.listCustomStatusJob'),
		listDealAutoUpdateStatusTypes: op(
			'reference.listDealAutoUpdateStatusTypes',
		),
		listDealForecastFeeTypes: op('reference.listDealForecastFeeTypes'),
		listDealStatuses: op('reference.listDealStatuses'),
		listDealfield: op('reference.listDealfield'),
		listDivisions: op('reference.listDivisions'),
		listEducationlevels: op('reference.listEducationlevels'),
		listEmploymenttypes: op('reference.listEmploymenttypes'),
		listExpires: op('reference.listExpires'),
		listExplicitConsent: op('reference.listExplicitConsent'),
		listFeemodeltypes: op('reference.listFeemodeltypes'),
		listGenders: op('reference.listGenders'),
		listGetContactsources: op('reference.listGetContactsources'),
		listGetFunctionalexpertises: op('reference.listGetFunctionalexpertises'),
		listGetIndustries: op('reference.listGetIndustries'),
		listGetSubfunctionalexpertises: op(
			'reference.listGetSubfunctionalexpertises',
		),
		listGetSubindustries: op('reference.listGetSubindustries'),
		listInvoicePaymentstatuses: op('reference.listInvoicePaymentstatuses'),
		listInvoiceStatuses: op('reference.listInvoiceStatuses'),
		listInvoiceTypes: op('reference.listInvoiceTypes'),
		listJobstatus: op('reference.listJobstatus'),
		listJobsubtypes: op('reference.listJobsubtypes'),
		listJobtypes: op('reference.listJobtypes'),
		listKpiMainentitytypes: op('reference.listKpiMainentitytypes'),
		listLanguagelevels: op('reference.listLanguagelevels'),
		listLanguages: op('reference.listLanguages'),
		listLocations: op('reference.listLocations'),
		listMaritalstatuses: op('reference.listMaritalstatuses'),
		listMeetingstatuses: op('reference.listMeetingstatuses'),
		listNationalities: op('reference.listNationalities'),
		listObtainedThrough: op('reference.listObtainedThrough'),
		listPaycalculations: op('reference.listPaycalculations'),
		listPayintervals: op('reference.listPayintervals'),
		listPaymethods: op('reference.listPaymethods'),
		listPersonInformedHowToExerciseTheirRights: op(
			'reference.listPersonInformedHowToExerciseTheirRights',
		),
		listPlacementfield: op('reference.listPlacementfield'),
		listPositionfield: op('reference.listPositionfield'),
		listProfitSplitModes: op('reference.listProfitSplitModes'),
		listRelocations: op('reference.listRelocations'),
		listRequestThrough: op('reference.listRequestThrough'),
		listRightToRepresent: op('reference.listRightToRepresent'),
		listSalarytypes: op('reference.listSalarytypes'),
		listStages: op('reference.listStages'),
		listStatusCandidate: op('reference.listStatusCandidate'),
		listStatusCompany: op('reference.listStatusCompany'),
		listStatusContact: op('reference.listStatusContact'),
		listSubfunctionalexpertises: op('reference.listSubfunctionalexpertises'),
		listSubindustries: op('reference.listSubindustries'),
		listTeams: op('reference.listTeams'),
		listTimetypes: op('reference.listTimetypes'),
		listUserDocumenttypes: op('reference.listUserDocumenttypes'),
	},
	reports: {
		statistics: {
			list: op('reports.statistics.list'),
			listFilters: op('reports.statistics.listFilters'),
		},
	},
	settings: {
		offerapproval: {
			list: op('settings.offerapproval.list'),
		},
	},
	talentPools: {
		candidate: {
			getUser: op('talentPools.candidate.getUser'),
			updateUser: op('talentPools.candidate.updateUser'),
		},
		getCandidates: {
			create: op('talentPools.getCandidates.create'),
		},
		user: {
			get: op('talentPools.user.get'),
			listCandidates: op('talentPools.user.listCandidates'),
		},
	},
	timesheets: {
		filter: {
			search: op('timesheets.filter.search'),
		},
	},
	umbrellaCompanies: {
		get: op('umbrellaCompanies.get'),
		umbrellacompanies: {
			list: op('umbrellaCompanies.umbrellacompanies.list'),
		},
	},
	users: {
		activities: {
			create: op('users.activities.create'),
		},
		approvers: {
			list: op('users.approvers.list'),
		},
		exists: {
			list: op('users.exists.list'),
		},
		list: op('users.list'),
		me: {
			list: op('users.me.list'),
		},
		photo: {
			create: op('users.photo.create'),
		},
		search: {
			search: op('users.search.search'),
		},
		summaries: {
			list: op('users.summaries.list'),
			listActive: op('users.summaries.listActive'),
			listAdministrator: op('users.summaries.listAdministrator'),
			listAll: op('users.summaries.listAll'),
		},
	},
	visaSettings: {
		filter: {
			list: op('visaSettings.filter.list'),
		},
	},
	webhooks: {
		consumeFailedDeliveries: op('webhooks.consumeFailedDeliveries'),
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const vincereEndpointSchemas = {
	'activities.activities.create': vincereSchemaEntry(
		'activities.activities.create',
	),
	'activities.activities.createStatistics': vincereSchemaEntry(
		'activities.activities.createStatistics',
	),
	'activities.activities.get': vincereSchemaEntry('activities.activities.get'),
	'activities.comment.create': vincereSchemaEntry('activities.comment.create'),
	'activities.comment.createFiles': vincereSchemaEntry(
		'activities.comment.createFiles',
	),
	'activities.comment.get': vincereSchemaEntry('activities.comment.get'),
	'activities.comment.listCandidates': vincereSchemaEntry(
		'activities.comment.listCandidates',
	),
	'activities.comment.listCategories': vincereSchemaEntry(
		'activities.comment.listCategories',
	),
	'activities.comment.listCompanies': vincereSchemaEntry(
		'activities.comment.listCompanies',
	),
	'activities.comment.listContacts': vincereSchemaEntry(
		'activities.comment.listContacts',
	),
	'activities.comment.listFiles': vincereSchemaEntry(
		'activities.comment.listFiles',
	),
	'activities.comment.listNotifyees': vincereSchemaEntry(
		'activities.comment.listNotifyees',
	),
	'activities.comment.listPositions': vincereSchemaEntry(
		'activities.comment.listPositions',
	),
	'activities.comment.patch': vincereSchemaEntry('activities.comment.patch'),
	'activities.meeting.create': vincereSchemaEntry('activities.meeting.create'),
	'activities.meeting.createFiles': vincereSchemaEntry(
		'activities.meeting.createFiles',
	),
	'activities.meeting.delete': vincereSchemaEntry('activities.meeting.delete'),
	'activities.meeting.get': vincereSchemaEntry('activities.meeting.get'),
	'activities.meeting.listAttendees': vincereSchemaEntry(
		'activities.meeting.listAttendees',
	),
	'activities.meeting.listCandidates': vincereSchemaEntry(
		'activities.meeting.listCandidates',
	),
	'activities.meeting.listCategories': vincereSchemaEntry(
		'activities.meeting.listCategories',
	),
	'activities.meeting.listCompanies': vincereSchemaEntry(
		'activities.meeting.listCompanies',
	),
	'activities.meeting.listContacts': vincereSchemaEntry(
		'activities.meeting.listContacts',
	),
	'activities.meeting.listFiles': vincereSchemaEntry(
		'activities.meeting.listFiles',
	),
	'activities.meeting.listListRange': vincereSchemaEntry(
		'activities.meeting.listListRange',
	),
	'activities.meeting.listNotifyees': vincereSchemaEntry(
		'activities.meeting.listNotifyees',
	),
	'activities.meeting.listPositions': vincereSchemaEntry(
		'activities.meeting.listPositions',
	),
	'activities.meeting.update': vincereSchemaEntry('activities.meeting.update'),
	'activities.meeting.updateStatus': vincereSchemaEntry(
		'activities.meeting.updateStatus',
	),
	'activities.search.search': vincereSchemaEntry('activities.search.search'),
	'activities.task.create': vincereSchemaEntry('activities.task.create'),
	'activities.task.createFiles': vincereSchemaEntry(
		'activities.task.createFiles',
	),
	'activities.task.delete': vincereSchemaEntry('activities.task.delete'),
	'activities.task.get': vincereSchemaEntry('activities.task.get'),
	'activities.task.listCandidates': vincereSchemaEntry(
		'activities.task.listCandidates',
	),
	'activities.task.listCategories': vincereSchemaEntry(
		'activities.task.listCategories',
	),
	'activities.task.listCompanies': vincereSchemaEntry(
		'activities.task.listCompanies',
	),
	'activities.task.listContacts': vincereSchemaEntry(
		'activities.task.listContacts',
	),
	'activities.task.listFiles': vincereSchemaEntry('activities.task.listFiles'),
	'activities.task.listFollowers': vincereSchemaEntry(
		'activities.task.listFollowers',
	),
	'activities.task.listListRange': vincereSchemaEntry(
		'activities.task.listListRange',
	),
	'activities.task.listNotifyees': vincereSchemaEntry(
		'activities.task.listNotifyees',
	),
	'activities.task.listPositions': vincereSchemaEntry(
		'activities.task.listPositions',
	),
	'activities.task.patch': vincereSchemaEntry('activities.task.patch'),
	'activities.task.update': vincereSchemaEntry('activities.task.update'),
	'activities.task.updateStatus': vincereSchemaEntry(
		'activities.task.updateStatus',
	),
	'applications.actions.create': vincereSchemaEntry(
		'applications.actions.create',
	),
	'applications.bulk.create': vincereSchemaEntry('applications.bulk.create'),
	'applications.create': vincereSchemaEntry('applications.create'),
	'applications.delete': vincereSchemaEntry('applications.delete'),
	'applications.file.createOnboarding': vincereSchemaEntry(
		'applications.file.createOnboarding',
	),
	'applications.filter.countCount': vincereSchemaEntry(
		'applications.filter.countCount',
	),
	'applications.filter.search': vincereSchemaEntry(
		'applications.filter.search',
	),
	'applications.get': vincereSchemaEntry('applications.get'),
	'applications.log.listList': vincereSchemaEntry('applications.log.listList'),
	'applications.log.listListRange': vincereSchemaEntry(
		'applications.log.listListRange',
	),
	'applications.rating.createSave': vincereSchemaEntry(
		'applications.rating.createSave',
	),
	'applications.rating.listList': vincereSchemaEntry(
		'applications.rating.listList',
	),
	'applications.rejectionReasons.list': vincereSchemaEntry(
		'applications.rejectionReasons.list',
	),
	'applications.renewals.list': vincereSchemaEntry(
		'applications.renewals.list',
	),
	'applications.stage.createNextInterview': vincereSchemaEntry(
		'applications.stage.createNextInterview',
	),
	'applications.stage.createNextOffered': vincereSchemaEntry(
		'applications.stage.createNextOffered',
	),
	'applications.stage.createNextSent': vincereSchemaEntry(
		'applications.stage.createNextSent',
	),
	'applications.stage.createNextShortlisted': vincereSchemaEntry(
		'applications.stage.createNextShortlisted',
	),
	'applications.stage.createReject': vincereSchemaEntry(
		'applications.stage.createReject',
	),
	'applications.substatus.list': vincereSchemaEntry(
		'applications.substatus.list',
	),
	'applications.substatus.update': vincereSchemaEntry(
		'applications.substatus.update',
	),
	'candidates.activities.create': vincereSchemaEntry(
		'candidates.activities.create',
	),
	'candidates.application.countStageCount': vincereSchemaEntry(
		'candidates.application.countStageCount',
	),
	'candidates.application.createStageList': vincereSchemaEntry(
		'candidates.application.createStageList',
	),
	'candidates.application.listActive': vincereSchemaEntry(
		'candidates.application.listActive',
	),
	'candidates.applications.list': vincereSchemaEntry(
		'candidates.applications.list',
	),
	'candidates.applications.listStatus': vincereSchemaEntry(
		'candidates.applications.listStatus',
	),
	'candidates.archive': vincereSchemaEntry('candidates.archive'),
	'candidates.branches.list': vincereSchemaEntry('candidates.branches.list'),
	'candidates.branches.update': vincereSchemaEntry(
		'candidates.branches.update',
	),
	'candidates.brands.list': vincereSchemaEntry('candidates.brands.list'),
	'candidates.brands.update': vincereSchemaEntry('candidates.brands.update'),
	'candidates.candidatesourcecontact.list': vincereSchemaEntry(
		'candidates.candidatesourcecontact.list',
	),
	'candidates.candidatesourcecontact.update': vincereSchemaEntry(
		'candidates.candidatesourcecontact.update',
	),
	'candidates.candidatestatus.list': vincereSchemaEntry(
		'candidates.candidatestatus.list',
	),
	'candidates.candidatestatus.update': vincereSchemaEntry(
		'candidates.candidatestatus.update',
	),
	'candidates.candidateworkingstate.list': vincereSchemaEntry(
		'candidates.candidateworkingstate.list',
	),
	'candidates.candidateworkingstate.update': vincereSchemaEntry(
		'candidates.candidateworkingstate.update',
	),
	'candidates.companylocation.list': vincereSchemaEntry(
		'candidates.companylocation.list',
	),
	'candidates.companylocation.update': vincereSchemaEntry(
		'candidates.companylocation.update',
	),
	'candidates.compliance.list': vincereSchemaEntry(
		'candidates.compliance.list',
	),
	'candidates.compliancedata.list': vincereSchemaEntry(
		'candidates.compliancedata.list',
	),
	'candidates.corefields.list': vincereSchemaEntry(
		'candidates.corefields.list',
	),
	'candidates.corefields.update': vincereSchemaEntry(
		'candidates.corefields.update',
	),
	'candidates.create': vincereSchemaEntry('candidates.create'),
	'candidates.currentlocation.list': vincereSchemaEntry(
		'candidates.currentlocation.list',
	),
	'candidates.currentlocation.update': vincereSchemaEntry(
		'candidates.currentlocation.update',
	),
	'candidates.customfields.list': vincereSchemaEntry(
		'candidates.customfields.list',
	),
	'candidates.customfields.patch': vincereSchemaEntry(
		'candidates.customfields.patch',
	),
	'candidates.customfields.update': vincereSchemaEntry(
		'candidates.customfields.update',
	),
	'candidates.desiredJobTypes.create': vincereSchemaEntry(
		'candidates.desiredJobTypes.create',
	),
	'candidates.desiredJobTypes.list': vincereSchemaEntry(
		'candidates.desiredJobTypes.list',
	),
	'candidates.desiredJobTypes.update': vincereSchemaEntry(
		'candidates.desiredJobTypes.update',
	),
	'candidates.desiredfunctionalexpertises.list': vincereSchemaEntry(
		'candidates.desiredfunctionalexpertises.list',
	),
	'candidates.desiredfunctionalexpertises.update': vincereSchemaEntry(
		'candidates.desiredfunctionalexpertises.update',
	),
	'candidates.desiredindustries.list': vincereSchemaEntry(
		'candidates.desiredindustries.list',
	),
	'candidates.desiredindustries.update': vincereSchemaEntry(
		'candidates.desiredindustries.update',
	),
	'candidates.desiredsubindustries.update': vincereSchemaEntry(
		'candidates.desiredsubindustries.update',
	),
	'candidates.document.searchFilter': vincereSchemaEntry(
		'candidates.document.searchFilter',
	),
	'candidates.educationdetails.create': vincereSchemaEntry(
		'candidates.educationdetails.create',
	),
	'candidates.educationdetails.list': vincereSchemaEntry(
		'candidates.educationdetails.list',
	),
	'candidates.educationdetails.update': vincereSchemaEntry(
		'candidates.educationdetails.update',
	),
	'candidates.emailActivity.list': vincereSchemaEntry(
		'candidates.emailActivity.list',
	),
	'candidates.file.create': vincereSchemaEntry('candidates.file.create'),
	'candidates.file.createUrl': vincereSchemaEntry('candidates.file.createUrl'),
	'candidates.file.delete': vincereSchemaEntry('candidates.file.delete'),
	'candidates.file.deleteUrl': vincereSchemaEntry('candidates.file.deleteUrl'),
	'candidates.file.get': vincereSchemaEntry('candidates.file.get'),
	'candidates.file.update': vincereSchemaEntry('candidates.file.update'),
	'candidates.files.list': vincereSchemaEntry('candidates.files.list'),
	'candidates.files.listCustomerPortal': vincereSchemaEntry(
		'candidates.files.listCustomerPortal',
	),
	'candidates.functionalexpertise.listSubfunctionalexpertises':
		vincereSchemaEntry(
			'candidates.functionalexpertise.listSubfunctionalexpertises',
		),
	'candidates.functionalexpertise.updateSubfunctionalexpertises':
		vincereSchemaEntry(
			'candidates.functionalexpertise.updateSubfunctionalexpertises',
		),
	'candidates.functionalexpertises.list': vincereSchemaEntry(
		'candidates.functionalexpertises.list',
	),
	'candidates.functionalexpertises.update': vincereSchemaEntry(
		'candidates.functionalexpertises.update',
	),
	'candidates.functionalexpertises.updateSubfunctionalexpertises':
		vincereSchemaEntry(
			'candidates.functionalexpertises.updateSubfunctionalexpertises',
		),
	'candidates.gdpr.listDetails': vincereSchemaEntry(
		'candidates.gdpr.listDetails',
	),
	'candidates.gdpr.listDetailsGetBulkCandidateGdprDetails': vincereSchemaEntry(
		'candidates.gdpr.listDetailsGetBulkCandidateGdprDetails',
	),
	'candidates.gdpr.updateDetails': vincereSchemaEntry(
		'candidates.gdpr.updateDetails',
	),
	'candidates.get': vincereSchemaEntry('candidates.get'),
	'candidates.getEncodeDecodeId.list': vincereSchemaEntry(
		'candidates.getEncodeDecodeId.list',
	),
	'candidates.hotperiod.update': vincereSchemaEntry(
		'candidates.hotperiod.update',
	),
	'candidates.industries.list': vincereSchemaEntry(
		'candidates.industries.list',
	),
	'candidates.industries.update': vincereSchemaEntry(
		'candidates.industries.update',
	),
	'candidates.languageskills.list': vincereSchemaEntry(
		'candidates.languageskills.list',
	),
	'candidates.languageskills.update': vincereSchemaEntry(
		'candidates.languageskills.update',
	),
	'candidates.notes.create': vincereSchemaEntry('candidates.notes.create'),
	'candidates.notes.delete': vincereSchemaEntry('candidates.notes.delete'),
	'candidates.notes.list': vincereSchemaEntry('candidates.notes.list'),
	'candidates.notes.update': vincereSchemaEntry('candidates.notes.update'),
	'candidates.owners.create': vincereSchemaEntry('candidates.owners.create'),
	'candidates.owners.list': vincereSchemaEntry('candidates.owners.list'),
	'candidates.owners.update': vincereSchemaEntry('candidates.owners.update'),
	'candidates.personallocation.list': vincereSchemaEntry(
		'candidates.personallocation.list',
	),
	'candidates.personallocation.update': vincereSchemaEntry(
		'candidates.personallocation.update',
	),
	'candidates.photo.create': vincereSchemaEntry('candidates.photo.create'),
	'candidates.placementstatus.list': vincereSchemaEntry(
		'candidates.placementstatus.list',
	),
	'candidates.replace': vincereSchemaEntry('candidates.replace'),
	'candidates.search.search': vincereSchemaEntry('candidates.search.search'),
	'candidates.subindustries.list': vincereSchemaEntry(
		'candidates.subindustries.list',
	),
	'candidates.subindustries.update': vincereSchemaEntry(
		'candidates.subindustries.update',
	),
	'candidates.update': vincereSchemaEntry('candidates.update'),
	'candidates.visaRestriction.update': vincereSchemaEntry(
		'candidates.visaRestriction.update',
	),
	'candidates.webapp.listUrl': vincereSchemaEntry('candidates.webapp.listUrl'),
	'candidates.workexperiences.create': vincereSchemaEntry(
		'candidates.workexperiences.create',
	),
	'candidates.workexperiences.list': vincereSchemaEntry(
		'candidates.workexperiences.list',
	),
	'candidates.workexperiences.update': vincereSchemaEntry(
		'candidates.workexperiences.update',
	),
	'companies.activities.create': vincereSchemaEntry(
		'companies.activities.create',
	),
	'companies.branches.list': vincereSchemaEntry('companies.branches.list'),
	'companies.branches.update': vincereSchemaEntry('companies.branches.update'),
	'companies.brands.list': vincereSchemaEntry('companies.brands.list'),
	'companies.brands.update': vincereSchemaEntry('companies.brands.update'),
	'companies.companystatus.list': vincereSchemaEntry(
		'companies.companystatus.list',
	),
	'companies.companystatus.update': vincereSchemaEntry(
		'companies.companystatus.update',
	),
	'companies.create': vincereSchemaEntry('companies.create'),
	'companies.customfields.list': vincereSchemaEntry(
		'companies.customfields.list',
	),
	'companies.customfields.update': vincereSchemaEntry(
		'companies.customfields.update',
	),
	'companies.deals.list': vincereSchemaEntry('companies.deals.list'),
	'companies.delete': vincereSchemaEntry('companies.delete'),
	'companies.file.create': vincereSchemaEntry('companies.file.create'),
	'companies.file.delete': vincereSchemaEntry('companies.file.delete'),
	'companies.file.get': vincereSchemaEntry('companies.file.get'),
	'companies.files.list': vincereSchemaEntry('companies.files.list'),
	'companies.firstlocation.list': vincereSchemaEntry(
		'companies.firstlocation.list',
	),
	'companies.get': vincereSchemaEntry('companies.get'),
	'companies.industries.list': vincereSchemaEntry('companies.industries.list'),
	'companies.industries.update': vincereSchemaEntry(
		'companies.industries.update',
	),
	'companies.location.create': vincereSchemaEntry('companies.location.create'),
	'companies.location.delete': vincereSchemaEntry('companies.location.delete'),
	'companies.location.get': vincereSchemaEntry('companies.location.get'),
	'companies.location.update': vincereSchemaEntry('companies.location.update'),
	'companies.locations.create': vincereSchemaEntry(
		'companies.locations.create',
	),
	'companies.locations.list': vincereSchemaEntry('companies.locations.list'),
	'companies.logo.list': vincereSchemaEntry('companies.logo.list'),
	'companies.logo.update': vincereSchemaEntry('companies.logo.update'),
	'companies.search.search': vincereSchemaEntry('companies.search.search'),
	'companies.subindustries.list': vincereSchemaEntry(
		'companies.subindustries.list',
	),
	'companies.subindustries.update': vincereSchemaEntry(
		'companies.subindustries.update',
	),
	'companies.update': vincereSchemaEntry('companies.update'),
	'contacts.activities.create': vincereSchemaEntry(
		'contacts.activities.create',
	),
	'contacts.branches.list': vincereSchemaEntry('contacts.branches.list'),
	'contacts.branches.update': vincereSchemaEntry('contacts.branches.update'),
	'contacts.brands.list': vincereSchemaEntry('contacts.brands.list'),
	'contacts.brands.update': vincereSchemaEntry('contacts.brands.update'),
	'contacts.contactstatus.list': vincereSchemaEntry(
		'contacts.contactstatus.list',
	),
	'contacts.contactstatus.update': vincereSchemaEntry(
		'contacts.contactstatus.update',
	),
	'contacts.create': vincereSchemaEntry('contacts.create'),
	'contacts.customfields.list': vincereSchemaEntry(
		'contacts.customfields.list',
	),
	'contacts.customfields.update': vincereSchemaEntry(
		'contacts.customfields.update',
	),
	'contacts.deals.list': vincereSchemaEntry('contacts.deals.list'),
	'contacts.delete': vincereSchemaEntry('contacts.delete'),
	'contacts.emailActivity.list': vincereSchemaEntry(
		'contacts.emailActivity.list',
	),
	'contacts.externalmap.update': vincereSchemaEntry(
		'contacts.externalmap.update',
	),
	'contacts.file.create': vincereSchemaEntry('contacts.file.create'),
	'contacts.file.delete': vincereSchemaEntry('contacts.file.delete'),
	'contacts.file.get': vincereSchemaEntry('contacts.file.get'),
	'contacts.files.list': vincereSchemaEntry('contacts.files.list'),
	'contacts.firstlocation.update': vincereSchemaEntry(
		'contacts.firstlocation.update',
	),
	'contacts.functionalexpertise.listSubfunctionalexpertises':
		vincereSchemaEntry(
			'contacts.functionalexpertise.listSubfunctionalexpertises',
		),
	'contacts.functionalexpertise.updateSubfunctionalexpertises':
		vincereSchemaEntry(
			'contacts.functionalexpertise.updateSubfunctionalexpertises',
		),
	'contacts.functionalexpertises.list': vincereSchemaEntry(
		'contacts.functionalexpertises.list',
	),
	'contacts.functionalexpertises.update': vincereSchemaEntry(
		'contacts.functionalexpertises.update',
	),
	'contacts.functionalexpertises.updateSubfunctionalexpertises':
		vincereSchemaEntry(
			'contacts.functionalexpertises.updateSubfunctionalexpertises',
		),
	'contacts.get': vincereSchemaEntry('contacts.get'),
	'contacts.hotperiod.update': vincereSchemaEntry('contacts.hotperiod.update'),
	'contacts.industries.list': vincereSchemaEntry('contacts.industries.list'),
	'contacts.industries.update': vincereSchemaEntry(
		'contacts.industries.update',
	),
	'contacts.jobs.list': vincereSchemaEntry('contacts.jobs.list'),
	'contacts.patch': vincereSchemaEntry('contacts.patch'),
	'contacts.personallocation.list': vincereSchemaEntry(
		'contacts.personallocation.list',
	),
	'contacts.personallocation.update': vincereSchemaEntry(
		'contacts.personallocation.update',
	),
	'contacts.photo.list': vincereSchemaEntry('contacts.photo.list'),
	'contacts.photo.update': vincereSchemaEntry('contacts.photo.update'),
	'contacts.search.search': vincereSchemaEntry('contacts.search.search'),
	'contacts.subindustries.list': vincereSchemaEntry(
		'contacts.subindustries.list',
	),
	'contacts.subindustries.update': vincereSchemaEntry(
		'contacts.subindustries.update',
	),
	'contacts.update': vincereSchemaEntry('contacts.update'),
	'contacts.webapp.listUrl': vincereSchemaEntry('contacts.webapp.listUrl'),
	'contacts.worklocations.create': vincereSchemaEntry(
		'contacts.worklocations.create',
	),
	'contacts.worklocations.list': vincereSchemaEntry(
		'contacts.worklocations.list',
	),
	'contacts.worklocations.update': vincereSchemaEntry(
		'contacts.worklocations.update',
	),
	'distributionLists.contact.getUser': vincereSchemaEntry(
		'distributionLists.contact.getUser',
	),
	'distributionLists.contact.updateUser': vincereSchemaEntry(
		'distributionLists.contact.updateUser',
	),
	'distributionLists.getContacts.create': vincereSchemaEntry(
		'distributionLists.getContacts.create',
	),
	'distributionLists.user.get': vincereSchemaEntry(
		'distributionLists.user.get',
	),
	'distributionLists.user.listContacts': vincereSchemaEntry(
		'distributionLists.user.listContacts',
	),
	'emailSubscriptions.subscription.update': vincereSchemaEntry(
		'emailSubscriptions.subscription.update',
	),
	'files.converter.createHtml': vincereSchemaEntry(
		'files.converter.createHtml',
	),
	'files.parse.create': vincereSchemaEntry('files.parse.create'),
	'invoices.documents.list': vincereSchemaEntry('invoices.documents.list'),
	'invoices.filter.countCount': vincereSchemaEntry(
		'invoices.filter.countCount',
	),
	'invoices.filter.search': vincereSchemaEntry('invoices.filter.search'),
	'invoices.get': vincereSchemaEntry('invoices.get'),
	'invoices.info.list': vincereSchemaEntry('invoices.info.list'),
	'invoices.items.list': vincereSchemaEntry('invoices.items.list'),
	'jobs.activities.create': vincereSchemaEntry('jobs.activities.create'),
	'jobs.application.countStageCount': vincereSchemaEntry(
		'jobs.application.countStageCount',
	),
	'jobs.application.createStageList': vincereSchemaEntry(
		'jobs.application.createStageList',
	),
	'jobs.applications.list': vincereSchemaEntry('jobs.applications.list'),
	'jobs.branches.list': vincereSchemaEntry('jobs.branches.list'),
	'jobs.branches.update': vincereSchemaEntry('jobs.branches.update'),
	'jobs.brands.list': vincereSchemaEntry('jobs.brands.list'),
	'jobs.brands.update': vincereSchemaEntry('jobs.brands.update'),
	'jobs.compensation.list': vincereSchemaEntry('jobs.compensation.list'),
	'jobs.compensation.update': vincereSchemaEntry('jobs.compensation.update'),
	'jobs.create': vincereSchemaEntry('jobs.create'),
	'jobs.customfields.list': vincereSchemaEntry('jobs.customfields.list'),
	'jobs.customfields.update': vincereSchemaEntry('jobs.customfields.update'),
	'jobs.file.create': vincereSchemaEntry('jobs.file.create'),
	'jobs.file.delete': vincereSchemaEntry('jobs.file.delete'),
	'jobs.file.get': vincereSchemaEntry('jobs.file.get'),
	'jobs.files.list': vincereSchemaEntry('jobs.files.list'),
	'jobs.functionalexpertise.listSubfunctionalexpertises': vincereSchemaEntry(
		'jobs.functionalexpertise.listSubfunctionalexpertises',
	),
	'jobs.functionalexpertise.updateSubfunctionalexpertises': vincereSchemaEntry(
		'jobs.functionalexpertise.updateSubfunctionalexpertises',
	),
	'jobs.functionalexpertises.list': vincereSchemaEntry(
		'jobs.functionalexpertises.list',
	),
	'jobs.functionalexpertises.update': vincereSchemaEntry(
		'jobs.functionalexpertises.update',
	),
	'jobs.functionalexpertises.updateSubfunctionalexpertises': vincereSchemaEntry(
		'jobs.functionalexpertises.updateSubfunctionalexpertises',
	),
	'jobs.get': vincereSchemaEntry('jobs.get'),
	'jobs.logo.list': vincereSchemaEntry('jobs.logo.list'),
	'jobs.onboarding.listRequireddocuments': vincereSchemaEntry(
		'jobs.onboarding.listRequireddocuments',
	),
	'jobs.owners.list': vincereSchemaEntry('jobs.owners.list'),
	'jobs.owners.update': vincereSchemaEntry('jobs.owners.update'),
	'jobs.placements.list': vincereSchemaEntry('jobs.placements.list'),
	'jobs.positionstatus.list': vincereSchemaEntry('jobs.positionstatus.list'),
	'jobs.positionstatus.update': vincereSchemaEntry(
		'jobs.positionstatus.update',
	),
	'jobs.ratingskill.update': vincereSchemaEntry('jobs.ratingskill.update'),
	'jobs.ratingskills.list': vincereSchemaEntry('jobs.ratingskills.list'),
	'jobs.ratingskills.update': vincereSchemaEntry('jobs.ratingskills.update'),
	'jobs.screeningquestion.update': vincereSchemaEntry(
		'jobs.screeningquestion.update',
	),
	'jobs.screeningquestions.list': vincereSchemaEntry(
		'jobs.screeningquestions.list',
	),
	'jobs.screeningquestions.update': vincereSchemaEntry(
		'jobs.screeningquestions.update',
	),
	'jobs.search.search': vincereSchemaEntry('jobs.search.search'),
	'jobs.subindustries.list': vincereSchemaEntry('jobs.subindustries.list'),
	'jobs.subindustries.update': vincereSchemaEntry('jobs.subindustries.update'),
	'jobs.unlinkDeal.update': vincereSchemaEntry('jobs.unlinkDeal.update'),
	'jobs.update': vincereSchemaEntry('jobs.update'),
	'placements.acceptoffer.create': vincereSchemaEntry(
		'placements.acceptoffer.create',
	),
	'placements.branches.list': vincereSchemaEntry('placements.branches.list'),
	'placements.branches.update': vincereSchemaEntry(
		'placements.branches.update',
	),
	'placements.candidatedetail.list': vincereSchemaEntry(
		'placements.candidatedetail.list',
	),
	'placements.candidatedetail.update': vincereSchemaEntry(
		'placements.candidatedetail.update',
	),
	'placements.companydetail.list': vincereSchemaEntry(
		'placements.companydetail.list',
	),
	'placements.companydetail.update': vincereSchemaEntry(
		'placements.companydetail.update',
	),
	'placements.costofsales.list': vincereSchemaEntry(
		'placements.costofsales.list',
	),
	'placements.costofsales.update': vincereSchemaEntry(
		'placements.costofsales.update',
	),
	'placements.customfields.list': vincereSchemaEntry(
		'placements.customfields.list',
	),
	'placements.customfields.update': vincereSchemaEntry(
		'placements.customfields.update',
	),
	'placements.get': vincereSchemaEntry('placements.get'),
	'placements.invoices.list': vincereSchemaEntry('placements.invoices.list'),
	'placements.jobsite.list': vincereSchemaEntry('placements.jobsite.list'),
	'placements.myob.list': vincereSchemaEntry('placements.myob.list'),
	'placements.myob.update': vincereSchemaEntry('placements.myob.update'),
	'placements.otherinvoiceitems.list': vincereSchemaEntry(
		'placements.otherinvoiceitems.list',
	),
	'placements.otherinvoiceitems.update': vincereSchemaEntry(
		'placements.otherinvoiceitems.update',
	),
	'placements.placementinvoicedetail.list': vincereSchemaEntry(
		'placements.placementinvoicedetail.list',
	),
	'placements.placementinvoicedetail.update': vincereSchemaEntry(
		'placements.placementinvoicedetail.update',
	),
	'placements.profitsplits.list': vincereSchemaEntry(
		'placements.profitsplits.list',
	),
	'placements.profitsplits.update': vincereSchemaEntry(
		'placements.profitsplits.update',
	),
	'placements.rejectoffer.create': vincereSchemaEntry(
		'placements.rejectoffer.create',
	),
	'placements.renewaldate.update': vincereSchemaEntry(
		'placements.renewaldate.update',
	),
	'placements.timesheet.list': vincereSchemaEntry('placements.timesheet.list'),
	'placements.yourcompanydetail.list': vincereSchemaEntry(
		'placements.yourcompanydetail.list',
	),
	'placements.yourcompanydetail.update': vincereSchemaEntry(
		'placements.yourcompanydetail.update',
	),
	'reference.list': vincereSchemaEntry('reference.list'),
	'reference.listActivityCategories': vincereSchemaEntry(
		'reference.listActivityCategories',
	),
	'reference.listActivityKpis': vincereSchemaEntry(
		'reference.listActivityKpis',
	),
	'reference.listActivityMeetingRemindertimetypes': vincereSchemaEntry(
		'reference.listActivityMeetingRemindertimetypes',
	),
	'reference.listActivityNames': vincereSchemaEntry(
		'reference.listActivityNames',
	),
	'reference.listActivityTaskRemindertimetypes': vincereSchemaEntry(
		'reference.listActivityTaskRemindertimetypes',
	),
	'reference.listAmendmentReason': vincereSchemaEntry(
		'reference.listAmendmentReason',
	),
	'reference.listAstutepayperiods': vincereSchemaEntry(
		'reference.listAstutepayperiods',
	),
	'reference.listAstuterates': vincereSchemaEntry('reference.listAstuterates'),
	'reference.listAstuterules': vincereSchemaEntry('reference.listAstuterules'),
	'reference.listBranches': vincereSchemaEntry('reference.listBranches'),
	'reference.listBrands': vincereSchemaEntry('reference.listBrands'),
	'reference.listCalculatecharges': vincereSchemaEntry(
		'reference.listCalculatecharges',
	),
	'reference.listCandidateDocumenttypes': vincereSchemaEntry(
		'reference.listCandidateDocumenttypes',
	),
	'reference.listCandidatefield': vincereSchemaEntry(
		'reference.listCandidatefield',
	),
	'reference.listCompanyfield': vincereSchemaEntry(
		'reference.listCompanyfield',
	),
	'reference.listCompanystages': vincereSchemaEntry(
		'reference.listCompanystages',
	),
	'reference.listComplianceConditions': vincereSchemaEntry(
		'reference.listComplianceConditions',
	),
	'reference.listComplianceStatuses': vincereSchemaEntry(
		'reference.listComplianceStatuses',
	),
	'reference.listConsentToKeep': vincereSchemaEntry(
		'reference.listConsentToKeep',
	),
	'reference.listContactfield': vincereSchemaEntry(
		'reference.listContactfield',
	),
	'reference.listContactstages': vincereSchemaEntry(
		'reference.listContactstages',
	),
	'reference.listContractlengthtypes': vincereSchemaEntry(
		'reference.listContractlengthtypes',
	),
	'reference.listCountries': vincereSchemaEntry('reference.listCountries'),
	'reference.listCurrencies': vincereSchemaEntry('reference.listCurrencies'),
	'reference.listCustomStatusJob': vincereSchemaEntry(
		'reference.listCustomStatusJob',
	),
	'reference.listDealAutoUpdateStatusTypes': vincereSchemaEntry(
		'reference.listDealAutoUpdateStatusTypes',
	),
	'reference.listDealForecastFeeTypes': vincereSchemaEntry(
		'reference.listDealForecastFeeTypes',
	),
	'reference.listDealStatuses': vincereSchemaEntry(
		'reference.listDealStatuses',
	),
	'reference.listDealfield': vincereSchemaEntry('reference.listDealfield'),
	'reference.listDivisions': vincereSchemaEntry('reference.listDivisions'),
	'reference.listEducationlevels': vincereSchemaEntry(
		'reference.listEducationlevels',
	),
	'reference.listEmploymenttypes': vincereSchemaEntry(
		'reference.listEmploymenttypes',
	),
	'reference.listExpires': vincereSchemaEntry('reference.listExpires'),
	'reference.listExplicitConsent': vincereSchemaEntry(
		'reference.listExplicitConsent',
	),
	'reference.listFeemodeltypes': vincereSchemaEntry(
		'reference.listFeemodeltypes',
	),
	'reference.listGenders': vincereSchemaEntry('reference.listGenders'),
	'reference.listGetContactsources': vincereSchemaEntry(
		'reference.listGetContactsources',
	),
	'reference.listGetFunctionalexpertises': vincereSchemaEntry(
		'reference.listGetFunctionalexpertises',
	),
	'reference.listGetIndustries': vincereSchemaEntry(
		'reference.listGetIndustries',
	),
	'reference.listGetSubfunctionalexpertises': vincereSchemaEntry(
		'reference.listGetSubfunctionalexpertises',
	),
	'reference.listGetSubindustries': vincereSchemaEntry(
		'reference.listGetSubindustries',
	),
	'reference.listInvoicePaymentstatuses': vincereSchemaEntry(
		'reference.listInvoicePaymentstatuses',
	),
	'reference.listInvoiceStatuses': vincereSchemaEntry(
		'reference.listInvoiceStatuses',
	),
	'reference.listInvoiceTypes': vincereSchemaEntry(
		'reference.listInvoiceTypes',
	),
	'reference.listJobstatus': vincereSchemaEntry('reference.listJobstatus'),
	'reference.listJobsubtypes': vincereSchemaEntry('reference.listJobsubtypes'),
	'reference.listJobtypes': vincereSchemaEntry('reference.listJobtypes'),
	'reference.listKpiMainentitytypes': vincereSchemaEntry(
		'reference.listKpiMainentitytypes',
	),
	'reference.listLanguagelevels': vincereSchemaEntry(
		'reference.listLanguagelevels',
	),
	'reference.listLanguages': vincereSchemaEntry('reference.listLanguages'),
	'reference.listLocations': vincereSchemaEntry('reference.listLocations'),
	'reference.listMaritalstatuses': vincereSchemaEntry(
		'reference.listMaritalstatuses',
	),
	'reference.listMeetingstatuses': vincereSchemaEntry(
		'reference.listMeetingstatuses',
	),
	'reference.listNationalities': vincereSchemaEntry(
		'reference.listNationalities',
	),
	'reference.listObtainedThrough': vincereSchemaEntry(
		'reference.listObtainedThrough',
	),
	'reference.listPaycalculations': vincereSchemaEntry(
		'reference.listPaycalculations',
	),
	'reference.listPayintervals': vincereSchemaEntry(
		'reference.listPayintervals',
	),
	'reference.listPaymethods': vincereSchemaEntry('reference.listPaymethods'),
	'reference.listPersonInformedHowToExerciseTheirRights': vincereSchemaEntry(
		'reference.listPersonInformedHowToExerciseTheirRights',
	),
	'reference.listPlacementfield': vincereSchemaEntry(
		'reference.listPlacementfield',
	),
	'reference.listPositionfield': vincereSchemaEntry(
		'reference.listPositionfield',
	),
	'reference.listProfitSplitModes': vincereSchemaEntry(
		'reference.listProfitSplitModes',
	),
	'reference.listRelocations': vincereSchemaEntry('reference.listRelocations'),
	'reference.listRequestThrough': vincereSchemaEntry(
		'reference.listRequestThrough',
	),
	'reference.listRightToRepresent': vincereSchemaEntry(
		'reference.listRightToRepresent',
	),
	'reference.listSalarytypes': vincereSchemaEntry('reference.listSalarytypes'),
	'reference.listStages': vincereSchemaEntry('reference.listStages'),
	'reference.listStatusCandidate': vincereSchemaEntry(
		'reference.listStatusCandidate',
	),
	'reference.listStatusCompany': vincereSchemaEntry(
		'reference.listStatusCompany',
	),
	'reference.listStatusContact': vincereSchemaEntry(
		'reference.listStatusContact',
	),
	'reference.listSubfunctionalexpertises': vincereSchemaEntry(
		'reference.listSubfunctionalexpertises',
	),
	'reference.listSubindustries': vincereSchemaEntry(
		'reference.listSubindustries',
	),
	'reference.listTeams': vincereSchemaEntry('reference.listTeams'),
	'reference.listTimetypes': vincereSchemaEntry('reference.listTimetypes'),
	'reference.listUserDocumenttypes': vincereSchemaEntry(
		'reference.listUserDocumenttypes',
	),
	'reports.statistics.list': vincereSchemaEntry('reports.statistics.list'),
	'reports.statistics.listFilters': vincereSchemaEntry(
		'reports.statistics.listFilters',
	),
	'settings.offerapproval.list': vincereSchemaEntry(
		'settings.offerapproval.list',
	),
	'talentPools.candidate.getUser': vincereSchemaEntry(
		'talentPools.candidate.getUser',
	),
	'talentPools.candidate.updateUser': vincereSchemaEntry(
		'talentPools.candidate.updateUser',
	),
	'talentPools.getCandidates.create': vincereSchemaEntry(
		'talentPools.getCandidates.create',
	),
	'talentPools.user.get': vincereSchemaEntry('talentPools.user.get'),
	'talentPools.user.listCandidates': vincereSchemaEntry(
		'talentPools.user.listCandidates',
	),
	'timesheets.filter.search': vincereSchemaEntry('timesheets.filter.search'),
	'umbrellaCompanies.get': vincereSchemaEntry('umbrellaCompanies.get'),
	'umbrellaCompanies.umbrellacompanies.list': vincereSchemaEntry(
		'umbrellaCompanies.umbrellacompanies.list',
	),
	'users.activities.create': vincereSchemaEntry('users.activities.create'),
	'users.approvers.list': vincereSchemaEntry('users.approvers.list'),
	'users.exists.list': vincereSchemaEntry('users.exists.list'),
	'users.list': vincereSchemaEntry('users.list'),
	'users.me.list': vincereSchemaEntry('users.me.list'),
	'users.photo.create': vincereSchemaEntry('users.photo.create'),
	'users.search.search': vincereSchemaEntry('users.search.search'),
	'users.summaries.list': vincereSchemaEntry('users.summaries.list'),
	'users.summaries.listActive': vincereSchemaEntry(
		'users.summaries.listActive',
	),
	'users.summaries.listAdministrator': vincereSchemaEntry(
		'users.summaries.listAdministrator',
	),
	'users.summaries.listAll': vincereSchemaEntry('users.summaries.listAll'),
	'visaSettings.filter.list': vincereSchemaEntry('visaSettings.filter.list'),
	'webhooks.consumeFailedDeliveries': vincereSchemaEntry(
		'webhooks.consumeFailedDeliveries',
	),
	'webhooks.create': vincereSchemaEntry('webhooks.create'),
	'webhooks.delete': vincereSchemaEntry('webhooks.delete'),
	'webhooks.list': vincereSchemaEntry('webhooks.list'),
	'webhooks.update': vincereSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof vincereEndpointsNested>;

export const vincereEndpointMeta = {
	'activities.activities.create': {
		riskLevel: 'destructive',
		description:
			'Search all activities. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'activities.activities.createStatistics': {
		riskLevel: 'write',
		description: 'Get activity statistics for the connected Vincere tenant.',
	},
	'activities.activities.get': {
		riskLevel: 'read',
		description: 'Get details of activity.',
	},
	'activities.comment.create': {
		riskLevel: 'destructive',
		description:
			'NOTE: Depends on the value of field "main_entity_type": If "CANDIDATE", it is required that "candidate_ids" is set with ONLY 1 ID. If "COMPANY", it is required that "company_ids" is set with ONLY 1 ID. If "CONTACT", it is required that "contact_ids" is set with ONLY 1 ID. If "JOB", it is required that "position_ids" is set with ONLY 1 ID. If "DEAL", it is required that "deal_ids" is set with ONLY 1 ID.',
	},
	'activities.comment.createFiles': {
		riskLevel: 'destructive',
		description: 'Upload a comment document.',
	},
	'activities.comment.get': {
		riskLevel: 'read',
		description: 'Return information of the Comment.',
	},
	'activities.comment.listCandidates': {
		riskLevel: 'read',
		description: 'Return candidates linked the Comment.',
	},
	'activities.comment.listCategories': {
		riskLevel: 'read',
		description: 'Return categories of the Comment.',
	},
	'activities.comment.listCompanies': {
		riskLevel: 'read',
		description:
			'Return companies linked the Comment. The billing details of the primary Billing Address will be returned by default.',
	},
	'activities.comment.listContacts': {
		riskLevel: 'read',
		description: 'Return contacts linked the Comment.',
	},
	'activities.comment.listFiles': {
		riskLevel: 'read',
		description: 'Return attachments of the Comment.',
	},
	'activities.comment.listNotifyees': {
		riskLevel: 'read',
		description:
			'Return a list of user notification recipients for the Comment.',
	},
	'activities.comment.listPositions': {
		riskLevel: 'read',
		description: 'Return jobs linked the Comment.',
	},
	'activities.comment.patch': {
		riskLevel: 'write',
		description:
			'Update a specific comment. Currently, only the "content" field can be updated.',
	},
	'activities.meeting.create': {
		riskLevel: 'destructive',
		description:
			'NOTE: Depends on the value of field "main_entity_type": If "CANDIDATE", it is required that "candidate_ids" is set with ONLY 1 ID. If "CONTACT", it is required that "contact_ids" is set with ONLY 1 ID. If "OTHER_MEETING", it is required that "custom_name" is set.',
	},
	'activities.meeting.createFiles': {
		riskLevel: 'destructive',
		description: 'Upload a document and link to a meeting.',
	},
	'activities.meeting.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific meeting.',
	},
	'activities.meeting.get': {
		riskLevel: 'read',
		description: 'Return information of the Meeting.',
	},
	'activities.meeting.listAttendees': {
		riskLevel: 'read',
		description: 'Return attendees of the Meeting.',
	},
	'activities.meeting.listCandidates': {
		riskLevel: 'read',
		description: 'Return candidates linked the Meeting.',
	},
	'activities.meeting.listCategories': {
		riskLevel: 'read',
		description: 'Return categories of the Meeting.',
	},
	'activities.meeting.listCompanies': {
		riskLevel: 'read',
		description:
			'Return companies linked the Meeting. The billing details of the primary Billing Address will be returned by default.',
	},
	'activities.meeting.listContacts': {
		riskLevel: 'read',
		description: 'Return contacts linked the Meeting.',
	},
	'activities.meeting.listFiles': {
		riskLevel: 'read',
		description: 'Return attachments of the meeting.',
	},
	'activities.meeting.listListRange': {
		riskLevel: 'read',
		description: 'Return list information of the Meeting.',
	},
	'activities.meeting.listNotifyees': {
		riskLevel: 'read',
		description:
			'Return a list of user notification recipients for the Meeting.',
	},
	'activities.meeting.listPositions': {
		riskLevel: 'read',
		description: 'Return jobs linked the Meeting.',
	},
	'activities.meeting.update': {
		riskLevel: 'write',
		description: 'Update a specific meeting.',
	},
	'activities.meeting.updateStatus': {
		riskLevel: 'write',
		description: 'Complete the Meeting if not yet completed.',
	},
	'activities.search.search': {
		riskLevel: 'read',
		description:
			"Search all combined candidate, contact, job, and company activity records between two given dates. Each call returns a slice of a maximum of 25 activites. Each slice's index is in the response parameter <code>slice_index</code> and the parameter <code>last</code> indicates if it is the last slice. Repeat the call with the next slice index number to get the next slice of activities.",
	},
	'activities.task.create': {
		riskLevel: 'destructive',
		description:
			'NOTE: Depends on the value of field "main_entity_type": If "CANDIDATE", it is required that "candidate_ids" is set with ONLY 1 ID. If "CONTACT", it is required that "contact_ids" is set with ONLY 1 ID. If "JOB", it is required that "position_ids" is set with ONLY 1 ID. If "DEAL", it is required that "deal_ids" is set with ONLY 1 ID. If "PERSONAL", it is required that "custom_name" is set. If "PROJECT", it is required that "custom_name" is set.',
	},
	'activities.task.createFiles': {
		riskLevel: 'destructive',
		description: 'New document for the task for the connected Vincere tenant.',
	},
	'activities.task.delete': {
		riskLevel: 'destructive',
		description: 'Delete task for the connected Vincere tenant.',
	},
	'activities.task.get': {
		riskLevel: 'read',
		description: 'Return information of the Task.',
	},
	'activities.task.listCandidates': {
		riskLevel: 'read',
		description: 'Return candidates linked the Task.',
	},
	'activities.task.listCategories': {
		riskLevel: 'read',
		description: 'Return categories of the Task.',
	},
	'activities.task.listCompanies': {
		riskLevel: 'read',
		description:
			'Return companies linked the Task. The billing details of the primary Billing Address will be returned by default.',
	},
	'activities.task.listContacts': {
		riskLevel: 'read',
		description: 'Return contacts linked the Task.',
	},
	'activities.task.listFiles': {
		riskLevel: 'read',
		description: 'Return attachments of the Task.',
	},
	'activities.task.listFollowers': {
		riskLevel: 'read',
		description: 'Return followers of the Task.',
	},
	'activities.task.listListRange': {
		riskLevel: 'read',
		description: 'Return list information of the Task.',
	},
	'activities.task.listNotifyees': {
		riskLevel: 'read',
		description: 'Return a list of user notification recipients for the Task.',
	},
	'activities.task.listPositions': {
		riskLevel: 'read',
		description: 'Return jobs linked the Task.',
	},
	'activities.task.patch': {
		riskLevel: 'write',
		description: 'Update partially task for the connected Vincere tenant.',
	},
	'activities.task.update': {
		riskLevel: 'write',
		description: 'Update Task for the connected Vincere tenant.',
	},
	'activities.task.updateStatus': {
		riskLevel: 'write',
		description: 'Complete the Task if not yet completed.',
	},
	'applications.actions.create': {
		riskLevel: 'write',
		description: 'Get application actions for the connected Vincere tenant.',
	},
	'applications.bulk.create': {
		riskLevel: 'write',
		description:
			'Create new job applications by combining the given candidate Ids and job Ids. The maximum number of applications to be created is 10. You must choose either the shortlisted or sent stage for the application stage. To move the candidate along in the application stage, you will need to call another API object as shown below. Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up).',
	},
	'applications.create': {
		riskLevel: 'write',
		description:
			'Create a new job application. When creating a new job application in Vincere through our API v2 you must choose either the shortlisted or sent stage for the application stage. To move the candidate along in the application stage, you will need to call another API object as shown below. Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up).',
	},
	'applications.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a specific application. The applications must be in stage SHORTLISTED or SENT.',
	},
	'applications.file.createOnboarding': {
		riskLevel: 'destructive',
		description:
			'Upload an onboarding document (Resume, offer letter, ...) for an application.',
	},
	'applications.filter.countCount': {
		riskLevel: 'read',
		description:
			'Get the number of applications which are in the given filter.',
	},
	'applications.filter.search': {
		riskLevel: 'read',
		description:
			'Get applications which are in the given filter. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'applications.get': {
		riskLevel: 'read',
		description: 'Get a specific application.',
	},
	'applications.log.listList': {
		riskLevel: 'read',
		description: 'Get application stage logs for the connected Vincere tenant.',
	},
	'applications.log.listListRange': {
		riskLevel: 'read',
		description:
			'Get application logs on range for the connected Vincere tenant.',
	},
	'applications.rating.createSave': {
		riskLevel: 'write',
		description:
			'Save the ratings for the candidate for the connected Vincere tenant.',
	},
	'applications.rating.listList': {
		riskLevel: 'read',
		description: 'Get application rating list.',
	},
	'applications.rejectionReasons.list': {
		riskLevel: 'read',
		description:
			'Get list of rejection reasons for the connected Vincere tenant.',
	},
	'applications.renewals.list': {
		riskLevel: 'read',
		description: 'Get list of related renewal placements by application.',
	},
	'applications.stage.createNextInterview': {
		riskLevel: 'write',
		description:
			'Move the application forward to stage interview Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up).',
	},
	'applications.stage.createNextOffered': {
		riskLevel: 'write',
		description:
			'Move the application forward to stage offered. For stage OFFER, currently only support to create offer of job type PERMANENT and employment type FULL_TIME. Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up).',
	},
	'applications.stage.createNextSent': {
		riskLevel: 'write',
		description:
			'Move the application forward to stage sent Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up).',
	},
	'applications.stage.createNextShortlisted': {
		riskLevel: 'write',
		description:
			'Move the application forward to stage shortlisted Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up).',
	},
	'applications.stage.createReject': {
		riskLevel: 'destructive',
		description:
			'Reject the application. An application can only be rejected once. Currently, only possible to reject application in stage shortlisted or sent or in stage interviewing but does not have an on-going interview.',
	},
	'applications.substatus.list': {
		riskLevel: 'read',
		description: 'Get defined substatus of application.',
	},
	'applications.substatus.update': {
		riskLevel: 'write',
		description: 'Update substatus of an existing application.',
	},
	'candidates.activities.create': {
		riskLevel: 'write',
		description:
			'Search activities linked to a Candidate. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'candidates.application.countStageCount': {
		riskLevel: 'read',
		description:
			"Get the number of candidate's applications which are in the given stages.",
	},
	'candidates.application.createStageList': {
		riskLevel: 'write',
		description:
			"Get candidate's applications which are in the given stages. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.",
	},
	'candidates.application.listActive': {
		riskLevel: 'read',
		description:
			'Get the list of active applications Each call returns a slice of maximum 200 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'candidates.applications.list': {
		riskLevel: 'read',
		description:
			'Get candidate\'s applications. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. To filter out Floated Jobs use the parameter exclude_floated_job To filter out applications in "Application" stage use the parameter exclude_application_stage.',
	},
	'candidates.applications.listStatus': {
		riskLevel: 'read',
		description:
			'Return the summary status of each application of this candidate To filter out Floated Jobs use the parameter exclude_floated_job.',
	},
	'candidates.archive': {
		riskLevel: 'destructive',
		description:
			'Archive (soft delete) a specific candidate. It is only possible to archive a candidate who does not have any job applications.',
	},
	'candidates.branches.list': {
		riskLevel: 'read',
		description: "Get candidate's branches.",
	},
	'candidates.branches.update': {
		riskLevel: 'write',
		description: 'Set branches for a candidate.',
	},
	'candidates.brands.list': {
		riskLevel: 'read',
		description: 'Brands for the connected Vincere tenant.',
	},
	'candidates.brands.update': {
		riskLevel: 'write',
		description: 'Set brands for a candidate.',
	},
	'candidates.candidatesourcecontact.list': {
		riskLevel: 'read',
		description: 'Get candidate source contact.',
	},
	'candidates.candidatesourcecontact.update': {
		riskLevel: 'write',
		description: 'Update source contact of a candidate.',
	},
	'candidates.candidatestatus.list': {
		riskLevel: 'read',
		description: 'Candidate status for the connected Vincere tenant.',
	},
	'candidates.candidatestatus.update': {
		riskLevel: 'write',
		description: 'Update status of a candidate.',
	},
	'candidates.candidateworkingstate.list': {
		riskLevel: 'read',
		description: 'Get candidate working state.',
	},
	'candidates.candidateworkingstate.update': {
		riskLevel: 'write',
		description: 'Update working state of a candidate.',
	},
	'candidates.companylocation.list': {
		riskLevel: 'read',
		description: "Get candidate's company location.",
	},
	'candidates.companylocation.update': {
		riskLevel: 'write',
		description: 'Create or update company location of the candidate.',
	},
	'candidates.compliance.list': {
		riskLevel: 'read',
		description: 'Get layout setting for compliance by country.',
	},
	'candidates.compliancedata.list': {
		riskLevel: 'read',
		description: 'Get layout setting and data of candidate.',
	},
	'candidates.corefields.list': {
		riskLevel: 'read',
		description: "Get candidate's core fields.",
	},
	'candidates.corefields.update': {
		riskLevel: 'write',
		description:
			'Create or update core fields of the candidate. All the existing core fields of candidate will be replaced by the data given in the request body.',
	},
	'candidates.create': {
		riskLevel: 'write',
		description: 'Create candidate for the connected Vincere tenant.',
	},
	'candidates.currentlocation.list': {
		riskLevel: 'read',
		description: "Get candidate's current location.",
	},
	'candidates.currentlocation.update': {
		riskLevel: 'write',
		description: 'Create or update current location of the candidate.',
	},
	'candidates.customfields.list': {
		riskLevel: 'read',
		description: "Get candidate's custom fields.",
	},
	'candidates.customfields.patch': {
		riskLevel: 'write',
		description: 'Update custom fields of the candidates.',
	},
	'candidates.customfields.update': {
		riskLevel: 'write',
		description:
			'Create or update custom fields of the candidate. All the existing custom fields of candidate will be replaced by the data given in the request body.',
	},
	'candidates.desiredJobTypes.create': {
		riskLevel: 'write',
		description: "Add to the candidate's desired job types.",
	},
	'candidates.desiredJobTypes.list': {
		riskLevel: 'read',
		description: 'Get desired job types of the candidate.',
	},
	'candidates.desiredJobTypes.update': {
		riskLevel: 'write',
		description:
			'Create or re-create the desired job types of candidate for the connected Vincere tenant.',
	},
	'candidates.desiredfunctionalexpertises.list': {
		riskLevel: 'read',
		description:
			"Get candidate's desired functional expertise(s) and sub-functional expertise(s).",
	},
	'candidates.desiredfunctionalexpertises.update': {
		riskLevel: 'write',
		description:
			"Update a candidate's desired functional expertise(s) and sub-functional expertise(s). This method will replace all of the candidate's desired functional expertise(s) and sub-functional expertise(s).",
	},
	'candidates.desiredindustries.list': {
		riskLevel: 'read',
		description: "Get candidate's desired industries.",
	},
	'candidates.desiredindustries.update': {
		riskLevel: 'write',
		description:
			"Update a candidate's desired industries. This method will replace all of the candidate's desired industries.",
	},
	'candidates.desiredsubindustries.update': {
		riskLevel: 'write',
		description:
			"Update a candidate's desired sub-industries. This method will replace all of the candidate's desired industries and sub-industries.",
	},
	'candidates.document.searchFilter': {
		riskLevel: 'read',
		description:
			'Get candidate document which are in the given filter. Each call returns a slice of maximum 25 candidate documents. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'candidates.educationdetails.create': {
		riskLevel: 'write',
		description: "Add to the Candidate's education details.",
	},
	'candidates.educationdetails.list': {
		riskLevel: 'read',
		description: 'Get education details of the candidate.',
	},
	'candidates.educationdetails.update': {
		riskLevel: 'write',
		description:
			'Create or re-create the education details of candidate for the connected Vincere tenant.',
	},
	'candidates.emailActivity.list': {
		riskLevel: 'read',
		description:
			'Get email activity information for a specific candidate including last received and sent email dates.',
	},
	'candidates.file.create': {
		riskLevel: 'destructive',
		description: 'Upload a Candidate document (Resume, offer letter, ...).',
	},
	'candidates.file.createUrl': {
		riskLevel: 'destructive',
		description: 'Upload a Candidate Reference Web Link.',
	},
	'candidates.file.delete': {
		riskLevel: 'destructive',
		description: "Candidate's document for the connected Vincere tenant.",
	},
	'candidates.file.deleteUrl': {
		riskLevel: 'destructive',
		description: 'Delete all documents of candidate.',
	},
	'candidates.file.get': {
		riskLevel: 'read',
		description:
			"Get candidate's document detail. The url will be hidden if the user does not have permission to view the document.",
	},
	'candidates.file.update': {
		riskLevel: 'destructive',
		description: 'Update a candidate document.',
	},
	'candidates.files.list': {
		riskLevel: 'read',
		description:
			'Get detail of all documents. The url will be hidden if the user does not have permission to view the document.',
	},
	'candidates.files.listCustomerPortal': {
		riskLevel: 'read',
		description:
			"Get detail of all candidate's documents which have Customer Portal attribute turned on.",
	},
	'candidates.functionalexpertise.listSubfunctionalexpertises': {
		riskLevel: 'read',
		description: "Get a list of a candidate's Subfunctional Expertise.",
	},
	'candidates.functionalexpertise.updateSubfunctionalexpertises': {
		riskLevel: 'write',
		description:
			'Link the Subfunctional Expertise Ids (in the request body) with a candidate.',
	},
	'candidates.functionalexpertises.list': {
		riskLevel: 'read',
		description: "Get a list of a candidate's functional expertise.",
	},
	'candidates.functionalexpertises.update': {
		riskLevel: 'write',
		description:
			'Link the Functional Expertise Ids (in the request body) with a candidate.',
	},
	'candidates.functionalexpertises.updateSubfunctionalexpertises': {
		riskLevel: 'write',
		description:
			'Link the functional expertise (in the request body) as well as its sub-functional expertise with a candidate.',
	},
	'candidates.gdpr.listDetails': {
		riskLevel: 'read',
		description: "Get candidate's GDPR compliance details.",
	},
	'candidates.gdpr.listDetailsGetBulkCandidateGdprDetails': {
		riskLevel: 'read',
		description: "Get bulk candidate's GDPR compliance details.",
	},
	'candidates.gdpr.updateDetails': {
		riskLevel: 'destructive',
		description: "Update an existing candidate's GDPR compliance details.",
	},
	'candidates.get': {
		riskLevel: 'read',
		description: 'Get a specific candidate.',
	},
	'candidates.getEncodeDecodeId.list': {
		riskLevel: 'read',
		description:
			'Encode or decode <code>candidate_id</code>. If input is number, it will be encoded to string, if it is string will be decoded back to id.',
	},
	'candidates.hotperiod.update': {
		riskLevel: 'write',
		description: 'Set a candidate as hot candidate in a number of days.',
	},
	'candidates.industries.list': {
		riskLevel: 'read',
		description: "Get candidate's industries.",
	},
	'candidates.industries.update': {
		riskLevel: 'write',
		description:
			'Link the industries whose Ids are in the request body with the candidate.',
	},
	'candidates.languageskills.list': {
		riskLevel: 'read',
		description: "Get candidate's language skill(s).",
	},
	'candidates.languageskills.update': {
		riskLevel: 'write',
		description:
			"Update a candidate's language skill(s). This method will replace all of the candidate's language skill(s).",
	},
	'candidates.notes.create': {
		riskLevel: 'write',
		description: 'Add a new note into candidate.',
	},
	'candidates.notes.delete': {
		riskLevel: 'destructive',
		description: 'Delete an existing candidate note.',
	},
	'candidates.notes.list': {
		riskLevel: 'read',
		description: 'Candidate notes for the connected Vincere tenant.',
	},
	'candidates.notes.update': {
		riskLevel: 'write',
		description: 'Update an existing candidate note.',
	},
	'candidates.owners.create': {
		riskLevel: 'write',
		description: "User can have multiple candidate's owners n Vincere.",
	},
	'candidates.owners.list': {
		riskLevel: 'read',
		description: 'Get owners of the candidate.',
	},
	'candidates.owners.update': {
		riskLevel: 'write',
		description:
			'Create or re-create the owners of candidate for the connected Vincere tenant.',
	},
	'candidates.personallocation.list': {
		riskLevel: 'read',
		description: "Get candidate's personal location.",
	},
	'candidates.personallocation.update': {
		riskLevel: 'write',
		description: 'Create or update personal location of the candidate.',
	},
	'candidates.photo.create': {
		riskLevel: 'write',
		description: 'Upload a Candidate photo.',
	},
	'candidates.placementstatus.list': {
		riskLevel: 'read',
		description: "Get candidate's placement status.",
	},
	'candidates.replace': {
		riskLevel: 'write',
		description: 'Updates an existing candidate.',
	},
	'candidates.search.search': {
		riskLevel: 'read',
		description:
			'Return a list of candidate records matched with the search criterias.',
	},
	'candidates.subindustries.list': {
		riskLevel: 'read',
		description: "Get candidate's sub-industries.",
	},
	'candidates.subindustries.update': {
		riskLevel: 'write',
		description:
			'Set all industry and child sub-industry values for a candidate.',
	},
	'candidates.update': {
		riskLevel: 'write',
		description:
			'Updates partial candidate information on an existing candidate.',
	},
	'candidates.visaRestriction.update': {
		riskLevel: 'destructive',
		description: 'Sets the visa restriction type for an existing candidate.',
	},
	'candidates.webapp.listUrl': {
		riskLevel: 'read',
		description: 'Get the url of the candidate detail page.',
	},
	'candidates.workexperiences.create': {
		riskLevel: 'write',
		description: "Add to the candidate's work experiences.",
	},
	'candidates.workexperiences.list': {
		riskLevel: 'read',
		description: 'Get work experiences of the candidate.',
	},
	'candidates.workexperiences.update': {
		riskLevel: 'write',
		description: 'Create or update the work history of a candidate.',
	},
	'companies.activities.create': {
		riskLevel: 'write',
		description:
			'Search activities linked to a Company. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'companies.branches.list': {
		riskLevel: 'read',
		description: 'Branches for the connected Vincere tenant.',
	},
	'companies.branches.update': {
		riskLevel: 'write',
		description: 'Set branches for a company.',
	},
	'companies.brands.list': {
		riskLevel: 'read',
		description: 'Brands for the connected Vincere tenant.',
	},
	'companies.brands.update': {
		riskLevel: 'write',
		description: 'Set brands for a company.',
	},
	'companies.companystatus.list': {
		riskLevel: 'read',
		description: 'Company status for the connected Vincere tenant.',
	},
	'companies.companystatus.update': {
		riskLevel: 'write',
		description: 'Update status of a company.',
	},
	'companies.create': {
		riskLevel: 'write',
		description:
			'Posting companys to the Company endpoint creates the companys. Company_name is required. A new Billing Address location will be created automatically if billing details are included.',
	},
	'companies.customfields.list': {
		riskLevel: 'read',
		description: 'Custom fields for the connected Vincere tenant.',
	},
	'companies.customfields.update': {
		riskLevel: 'write',
		description:
			'Create or update custom fields of the company. All the existing custom fields of company will be replaced by the data given in the request body.',
	},
	'companies.deals.list': {
		riskLevel: 'read',
		description:
			'Filter deal list by company ID for the connected Vincere tenant.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a specific company. The company must not linked to any contact.',
	},
	'companies.file.create': {
		riskLevel: 'destructive',
		description: 'Upload a Company document (Resume, offer letter, ...).',
	},
	'companies.file.delete': {
		riskLevel: 'destructive',
		description: "Company's document for the connected Vincere tenant.",
	},
	'companies.file.get': {
		riskLevel: 'read',
		description:
			"Get company's document detail. The url will be hidden if the user does not have permission to view the document.",
	},
	'companies.files.list': {
		riskLevel: 'read',
		description:
			'Get detail of all documents. The url will be hidden if the user does not have permission to view the document.',
	},
	'companies.firstlocation.list': {
		riskLevel: 'read',
		description: 'Get first company location.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Company details for the connected Vincere tenant.',
	},
	'companies.industries.list': {
		riskLevel: 'read',
		description: "Get company's industries.",
	},
	'companies.industries.update': {
		riskLevel: 'write',
		description:
			'Link the industries whose Ids are in the request body with the company.',
	},
	'companies.location.create': {
		riskLevel: 'write',
		description: 'Create company location for the connected Vincere tenant.',
	},
	'companies.location.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific location.',
	},
	'companies.location.get': {
		riskLevel: 'read',
		description: 'The location of the company.',
	},
	'companies.location.update': {
		riskLevel: 'write',
		description: 'Update the details of the given location of the company.',
	},
	'companies.locations.create': {
		riskLevel: 'write',
		description:
			'The company locations whose ids are in the request body. An id that does not exist, and a location whose company has been deleted, are omitted from the response, so the response can hold fewer locations than the number of ids requested.',
	},
	'companies.locations.list': {
		riskLevel: 'read',
		description: 'The locations of the company.',
	},
	'companies.logo.list': {
		riskLevel: 'read',
		description: "Company's logo for the connected Vincere tenant.",
	},
	'companies.logo.update': {
		riskLevel: 'write',
		description:
			'Upload new logo for the company for the connected Vincere tenant.',
	},
	'companies.search.search': {
		riskLevel: 'read',
		description:
			'Return a list of company records matched with the search criterias.',
	},
	'companies.subindustries.list': {
		riskLevel: 'read',
		description: "Get company's sub-industries.",
	},
	'companies.subindustries.update': {
		riskLevel: 'write',
		description:
			'Set all industry and child sub-industry values for a company.',
	},
	'companies.update': {
		riskLevel: 'write',
		description:
			'Updates an existing company. The provide billing details will be set in the first of primary Billing Address location, first Billing Address location, or a new Billing Address location.',
	},
	'contacts.activities.create': {
		riskLevel: 'write',
		description:
			'Search activities linked to a Contact. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'contacts.branches.list': {
		riskLevel: 'read',
		description: 'Branches for the connected Vincere tenant.',
	},
	'contacts.branches.update': {
		riskLevel: 'write',
		description: 'Set branches for a contact.',
	},
	'contacts.brands.list': {
		riskLevel: 'read',
		description: 'Brands for the connected Vincere tenant.',
	},
	'contacts.brands.update': {
		riskLevel: 'write',
		description: 'Set brands for a contact.',
	},
	'contacts.contactstatus.list': {
		riskLevel: 'read',
		description: 'Contact status for the connected Vincere tenant.',
	},
	'contacts.contactstatus.update': {
		riskLevel: 'write',
		description: 'Update status of a contact.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create contact for the connected Vincere tenant.',
	},
	'contacts.customfields.list': {
		riskLevel: 'read',
		description: "Get contact's custom fields.",
	},
	'contacts.customfields.update': {
		riskLevel: 'write',
		description:
			'Create or update custom fields of the contact. All the existing custom fields of contact will be replaced by the data given in the request body.',
	},
	'contacts.deals.list': {
		riskLevel: 'read',
		description: 'Return deals list deals.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a specific contact. Only possible if the contact is not associated with any jobs.',
	},
	'contacts.emailActivity.list': {
		riskLevel: 'read',
		description:
			'Get email activity information for a specific contact including last received and sent email dates.',
	},
	'contacts.externalmap.update': {
		riskLevel: 'write',
		description: 'Set a contact as hot contact in a number of days.',
	},
	'contacts.file.create': {
		riskLevel: 'destructive',
		description: 'Upload a Contact document (Resume, offer letter, ...).',
	},
	'contacts.file.delete': {
		riskLevel: 'destructive',
		description: "Contact's document for the connected Vincere tenant.",
	},
	'contacts.file.get': {
		riskLevel: 'read',
		description:
			"Get contact's document detail. The url will be hidden if the user does not have permission to view the document.",
	},
	'contacts.files.list': {
		riskLevel: 'read',
		description:
			'Get detail of all documents. The url will be hidden if the user does not have permission to view the document.',
	},
	'contacts.firstlocation.update': {
		riskLevel: 'write',
		description: 'Get first contact work location.',
	},
	'contacts.functionalexpertise.listSubfunctionalexpertises': {
		riskLevel: 'read',
		description: "Get a list of contact's sub-functional expertise.",
	},
	'contacts.functionalexpertise.updateSubfunctionalexpertises': {
		riskLevel: 'write',
		description:
			'Link the Subfunctional Expertise Ids (in the request body) with a contact.',
	},
	'contacts.functionalexpertises.list': {
		riskLevel: 'read',
		description: "Get a list of contact's Functional Expertise.",
	},
	'contacts.functionalexpertises.update': {
		riskLevel: 'write',
		description:
			'Link the Functional Expertise Ids (in the request body) with a contact.',
	},
	'contacts.functionalexpertises.updateSubfunctionalexpertises': {
		riskLevel: 'write',
		description:
			'Link the Functional Expertise (in the request body) as well as its Subfunctional Expertise with a contact.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Contact details for the connected Vincere tenant.',
	},
	'contacts.hotperiod.update': {
		riskLevel: 'write',
		description: 'Set a contact as hot contact in a number of days.',
	},
	'contacts.industries.list': {
		riskLevel: 'read',
		description: "Get contact's industries.",
	},
	'contacts.industries.update': {
		riskLevel: 'write',
		description:
			'Link the industries whose Ids are in the request body with the contact.',
	},
	'contacts.jobs.list': {
		riskLevel: 'read',
		description: 'Get the jobs that linked to the given contact.',
	},
	'contacts.patch': {
		riskLevel: 'write',
		description: 'Update Partially a specific contact.',
	},
	'contacts.personallocation.list': {
		riskLevel: 'read',
		description: "Get contact's personal location.",
	},
	'contacts.personallocation.update': {
		riskLevel: 'write',
		description: 'Create or update personal location of the contact.',
	},
	'contacts.photo.list': {
		riskLevel: 'read',
		description: "Contact's photo for the connected Vincere tenant.",
	},
	'contacts.photo.update': {
		riskLevel: 'write',
		description:
			'Upload new photo for the contact for the connected Vincere tenant.',
	},
	'contacts.search.search': {
		riskLevel: 'read',
		description:
			'Return a list of contact records matched with the search criterias.',
	},
	'contacts.subindustries.list': {
		riskLevel: 'read',
		description: "Get contact's sub-industries.",
	},
	'contacts.subindustries.update': {
		riskLevel: 'write',
		description:
			'Set all industry and child sub-industry values for a contact.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Updates an existing contact.',
	},
	'contacts.webapp.listUrl': {
		riskLevel: 'read',
		description: 'Get the url of the contact detail page.',
	},
	'contacts.worklocations.create': {
		riskLevel: 'write',
		description:
			'Create new work locations for the Contact as well as its Company.',
	},
	'contacts.worklocations.list': {
		riskLevel: 'read',
		description: "Get contact's personal location.",
	},
	'contacts.worklocations.update': {
		riskLevel: 'write',
		description:
			'Replace all work locations of the Contact by the given list of company locations.',
	},
	'distributionLists.contact.getUser': {
		riskLevel: 'read',
		description:
			"Get distribution lists of a contact based on user's permission.",
	},
	'distributionLists.contact.updateUser': {
		riskLevel: 'write',
		description:
			"Update list of distribution list of a contact based on user's permission.",
	},
	'distributionLists.getContacts.create': {
		riskLevel: 'write',
		description: 'Get list of contacts by a distribution list.',
	},
	'distributionLists.user.get': {
		riskLevel: 'read',
		description: 'Get distribution lists a user can use to add contacts to.',
	},
	'distributionLists.user.listContacts': {
		riskLevel: 'read',
		description: 'Get list of contact details by a distribution list and user.',
	},
	'emailSubscriptions.subscription.update': {
		riskLevel: 'destructive',
		description:
			'Update email subscription status for the connected Vincere tenant.',
	},
	'files.converter.createHtml': {
		riskLevel: 'destructive',
		description:
			'Convert a document to HTML content for the connected Vincere tenant.',
	},
	'files.parse.create': {
		riskLevel: 'destructive',
		description:
			'Parse a resume using Daxtra parsing and we will return a candidate json object. Warning: this API will consume your Auto Parsed credits.',
	},
	'invoices.documents.list': {
		riskLevel: 'read',
		description: 'Get invoice documents for the connected Vincere tenant.',
	},
	'invoices.filter.countCount': {
		riskLevel: 'read',
		description: 'Count total number of invoices by the given filter.',
	},
	'invoices.filter.search': {
		riskLevel: 'read',
		description: 'Search invoices by the given filter.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Get invoice details for the connected Vincere tenant.',
	},
	'invoices.info.list': {
		riskLevel: 'read',
		description:
			"The endpoint will provide the invoice's detail, items and documents.",
	},
	'invoices.items.list': {
		riskLevel: 'read',
		description: 'Get invoice items for the connected Vincere tenant.',
	},
	'jobs.activities.create': {
		riskLevel: 'write',
		description:
			'Search activities linked to a Position. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'jobs.application.countStageCount': {
		riskLevel: 'read',
		description:
			"Get the number of job's applications which are in the given stages.",
	},
	'jobs.application.createStageList': {
		riskLevel: 'write',
		description:
			"Get job's applications which are in the given stages. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.",
	},
	'jobs.applications.list': {
		riskLevel: 'read',
		description:
			"Get job's applications. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.",
	},
	'jobs.branches.list': {
		riskLevel: 'read',
		description: 'Branches for the connected Vincere tenant.',
	},
	'jobs.branches.update': {
		riskLevel: 'write',
		description: 'Branches for the connected Vincere tenant.',
	},
	'jobs.brands.list': {
		riskLevel: 'read',
		description: 'Brands for the connected Vincere tenant.',
	},
	'jobs.brands.update': {
		riskLevel: 'write',
		description: 'Brands for the connected Vincere tenant.',
	},
	'jobs.compensation.list': {
		riskLevel: 'read',
		description: 'Get a specific job compensation.',
	},
	'jobs.compensation.update': {
		riskLevel: 'destructive',
		description: 'Create or update position Compensation.',
	},
	'jobs.create': {
		riskLevel: 'destructive',
		description:
			'Posting to Job endpoint creates the job. job_title is required. Either contact_id or contact_external_id need to be specified.',
	},
	'jobs.customfields.list': {
		riskLevel: 'read',
		description: 'Custom fields for the connected Vincere tenant.',
	},
	'jobs.customfields.update': {
		riskLevel: 'write',
		description:
			'Create or update custom fields of the job. All the existing custom fields of job will be replaced by the data given in the request body.',
	},
	'jobs.file.create': {
		riskLevel: 'destructive',
		description: 'Upload a Job document (Resume, offer letter, ...).',
	},
	'jobs.file.delete': {
		riskLevel: 'destructive',
		description: "Job's document for the connected Vincere tenant.",
	},
	'jobs.file.get': {
		riskLevel: 'read',
		description:
			"Get job's document detail. The url will be hidden if the user does not have permission to view the document.",
	},
	'jobs.files.list': {
		riskLevel: 'read',
		description:
			'get detail of all documents. The url will be hidden if the user does not have permission to view the document.',
	},
	'jobs.functionalexpertise.listSubfunctionalexpertises': {
		riskLevel: 'read',
		description: "Get contact's subfunctional expertises.",
	},
	'jobs.functionalexpertise.updateSubfunctionalexpertises': {
		riskLevel: 'write',
		description:
			'Link the subfunctional expertises whose Ids are in the request body with the job.',
	},
	'jobs.functionalexpertises.list': {
		riskLevel: 'read',
		description: "Get job's functional expertises.",
	},
	'jobs.functionalexpertises.update': {
		riskLevel: 'write',
		description:
			'Link the functional expertises whose Ids are in the request body with the job.',
	},
	'jobs.functionalexpertises.updateSubfunctionalexpertises': {
		riskLevel: 'write',
		description:
			'Link the Functional Expertise (in the request body) as well as its Subfunctional Expertise with a job.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'View A Job for the connected Vincere tenant.',
	},
	'jobs.logo.list': {
		riskLevel: 'read',
		description: "Job's company logo for the connected Vincere tenant.",
	},
	'jobs.onboarding.listRequireddocuments': {
		riskLevel: 'read',
		description: "Get job's required documents for onboarding.",
	},
	'jobs.owners.list': {
		riskLevel: 'read',
		description: "Job's owners for the connected Vincere tenant.",
	},
	'jobs.owners.update': {
		riskLevel: 'write',
		description:
			'Link the owners whose Ids are in the request body with the job.',
	},
	'jobs.placements.list': {
		riskLevel: 'read',
		description:
			'Get a specific job placements. Each call returns a slice of maximum 25 placements.',
	},
	'jobs.positionstatus.list': {
		riskLevel: 'read',
		description: 'Position status for the connected Vincere tenant.',
	},
	'jobs.positionstatus.update': {
		riskLevel: 'write',
		description: 'Update status of a position.',
	},
	'jobs.ratingskill.update': {
		riskLevel: 'write',
		description: 'Edit the rating skill of the job.',
	},
	'jobs.ratingskills.list': {
		riskLevel: 'read',
		description: 'Get rating skills of the job.',
	},
	'jobs.ratingskills.update': {
		riskLevel: 'write',
		description: 'Set the given rating skills to the job.',
	},
	'jobs.screeningquestion.update': {
		riskLevel: 'write',
		description: 'Edit the screening question of the job.',
	},
	'jobs.screeningquestions.list': {
		riskLevel: 'read',
		description: 'Get screening questions of the job.',
	},
	'jobs.screeningquestions.update': {
		riskLevel: 'write',
		description: 'Set the given screening questions to the job.',
	},
	'jobs.search.search': {
		riskLevel: 'read',
		description:
			'Return a list of job records matched with the search criterias.',
	},
	'jobs.subindustries.list': {
		riskLevel: 'read',
		description: "Get position's sub-industries.",
	},
	'jobs.subindustries.update': {
		riskLevel: 'write',
		description:
			'Set all industry and child sub-industry values for a job. Cannot set more than 1 industry per job.',
	},
	'jobs.unlinkDeal.update': {
		riskLevel: 'write',
		description: 'Remove relation from job to deal.',
	},
	'jobs.update': {
		riskLevel: 'destructive',
		description: 'Update job for the connected Vincere tenant.',
	},
	'placements.acceptoffer.create': {
		riskLevel: 'destructive',
		description: 'Accept an offer for the connected Vincere tenant.',
	},
	'placements.branches.list': {
		riskLevel: 'read',
		description: "Get placement's branches.",
	},
	'placements.branches.update': {
		riskLevel: 'destructive',
		description:
			"Update placement's branches for the connected Vincere tenant.",
	},
	'placements.candidatedetail.list': {
		riskLevel: 'read',
		description: "Get a specific placement's candidate.",
	},
	'placements.candidatedetail.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing placement.',
	},
	'placements.companydetail.list': {
		riskLevel: 'read',
		description:
			'Get a specific placement - company client detail. The billing details of the primary Billing Address will be returned by default.',
	},
	'placements.companydetail.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing placement The provide billing details will be set in the first of primary Billing Address location, first Billing Address location, or a new Billing Address location associated with the company.',
	},
	'placements.costofsales.list': {
		riskLevel: 'read',
		description: "Get a specific placement's cost of sales.",
	},
	'placements.costofsales.update': {
		riskLevel: 'destructive',
		description: "Update a specific placement's cost of sales.",
	},
	'placements.customfields.list': {
		riskLevel: 'read',
		description: "Get placement's custom fields.",
	},
	'placements.customfields.update': {
		riskLevel: 'destructive',
		description:
			'Create or update custom fields of the placement. All the existing custom fields of placement will be replaced by the data given in the request body.',
	},
	'placements.get': {
		riskLevel: 'read',
		description: 'Get a specific placement.',
	},
	'placements.invoices.list': {
		riskLevel: 'read',
		description: "Get placement's invoices.",
	},
	'placements.jobsite.list': {
		riskLevel: 'read',
		description: "GEt placement's job sites.",
	},
	'placements.myob.list': {
		riskLevel: 'read',
		description: "Get a specific placement's myobs.",
	},
	'placements.myob.update': {
		riskLevel: 'destructive',
		description: "Update a specific placement's myobs.",
	},
	'placements.otherinvoiceitems.list': {
		riskLevel: 'read',
		description: "Get a specific placement's other invoice items.",
	},
	'placements.otherinvoiceitems.update': {
		riskLevel: 'destructive',
		description: "Update a specific placement's other invoice items.",
	},
	'placements.placementinvoicedetail.list': {
		riskLevel: 'read',
		description: "Get a specific placement's details.",
	},
	'placements.placementinvoicedetail.update': {
		riskLevel: 'destructive',
		description: "Update a specific placement's details.",
	},
	'placements.profitsplits.list': {
		riskLevel: 'read',
		description: "Get a specific placement's revenue shares.",
	},
	'placements.profitsplits.update': {
		riskLevel: 'destructive',
		description: "Update a specific placement's revenue shares.",
	},
	'placements.rejectoffer.create': {
		riskLevel: 'destructive',
		description: 'Reject an offer for the connected Vincere tenant.',
	},
	'placements.renewaldate.update': {
		riskLevel: 'destructive',
		description:
			"Update placement's renewal dates for the connected Vincere tenant.",
	},
	'placements.timesheet.list': {
		riskLevel: 'read',
		description: "Get placement's timesheets.",
	},
	'placements.yourcompanydetail.list': {
		riskLevel: 'read',
		description: "Get a specific placement's your company detail.",
	},
	'placements.yourcompanydetail.update': {
		riskLevel: 'destructive',
		description: "Updates an existing placement's your company.",
	},
	'reference.list': {
		riskLevel: 'read',
		description: 'Get a reference list for all candidate sources.',
	},
	'reference.listActivityCategories': {
		riskLevel: 'read',
		description:
			"Reference list for activity's categories which can be set to Comment, Task, Meeting.",
	},
	'reference.listActivityKpis': {
		riskLevel: 'read',
		description:
			'Reference list for all KPI actions which can be used for the given main_entity_type.',
	},
	'reference.listActivityMeetingRemindertimetypes': {
		riskLevel: 'read',
		description:
			'Reference list for meeting reminder types for the connected Vincere tenant.',
	},
	'reference.listActivityNames': {
		riskLevel: 'read',
		description: 'Get a reference list for all Activity names.',
	},
	'reference.listActivityTaskRemindertimetypes': {
		riskLevel: 'read',
		description:
			'Reference list for task reminder types for the connected Vincere tenant.',
	},
	'reference.listAmendmentReason': {
		riskLevel: 'read',
		description: 'Get a reference list for all amendment reasons.',
	},
	'reference.listAstutepayperiods': {
		riskLevel: 'read',
		description:
			'Reference list for Astute pay cycle using on pay_cyle when Time management set is Astute Payroll.',
	},
	'reference.listAstuterates': {
		riskLevel: 'read',
		description:
			'Reference list for Astute Rate types using on compensation astute_rate_card.',
	},
	'reference.listAstuterules': {
		riskLevel: 'read',
		description:
			'Reference list for Astute rule types using on compensation astute_rule_group.',
	},
	'reference.listBranches': {
		riskLevel: 'read',
		description:
			'Reference list for all Branch in Vincere for the connected Vincere tenant.',
	},
	'reference.listBrands': {
		riskLevel: 'read',
		description:
			'Reference list for all Brand in Vincere for the connected Vincere tenant.',
	},
	'reference.listCalculatecharges': {
		riskLevel: 'read',
		description:
			'Reference list for Calculate charge types using on compensation calculate_charge_using.',
	},
	'reference.listCandidateDocumenttypes': {
		riskLevel: 'read',
		description:
			'Reference list for document types which can be used to upload document for candidate.',
	},
	'reference.listCandidatefield': {
		riskLevel: 'read',
		description: "Get candidate's custom fields.",
	},
	'reference.listCompanyfield': {
		riskLevel: 'read',
		description: "Get company's custom fields.",
	},
	'reference.listCompanystages': {
		riskLevel: 'read',
		description: 'Ordered reference list of all company stages.',
	},
	'reference.listComplianceConditions': {
		riskLevel: 'read',
		description:
			'Get a reference list for all document compliance condition values.',
	},
	'reference.listComplianceStatuses': {
		riskLevel: 'read',
		description:
			'Get a reference list for all document compliance status values.',
	},
	'reference.listConsentToKeep': {
		riskLevel: 'read',
		description: 'Get a reference list for all consent to keep values.',
	},
	'reference.listContactfield': {
		riskLevel: 'read',
		description: "Get contact's custom fields.",
	},
	'reference.listContactstages': {
		riskLevel: 'read',
		description:
			'Reference list for all Contact Stage. The list is returned in the order from the first stage to the last stage.',
	},
	'reference.listContractlengthtypes': {
		riskLevel: 'read',
		description:
			'Reference list for Contract length type using on compensation.',
	},
	'reference.listCountries': {
		riskLevel: 'read',
		description: 'Get a reference list for all countries.',
	},
	'reference.listCurrencies': {
		riskLevel: 'read',
		description: 'Get a reference list for all currencies.',
	},
	'reference.listCustomStatusJob': {
		riskLevel: 'read',
		description: 'Get a reference list for all job status values.',
	},
	'reference.listDealAutoUpdateStatusTypes': {
		riskLevel: 'read',
		description: 'Get a reference list for all Deal auto update status types.',
	},
	'reference.listDealForecastFeeTypes': {
		riskLevel: 'read',
		description: 'Get a reference list for all Deal forecast fee types.',
	},
	'reference.listDealStatuses': {
		riskLevel: 'read',
		description: 'Get a reference list for all Deal statuses.',
	},
	'reference.listDealfield': {
		riskLevel: 'read',
		description: "Get deal's custom fields.",
	},
	'reference.listDivisions': {
		riskLevel: 'read',
		description:
			'Reference list for all Division in Vincere for the connected Vincere tenant.',
	},
	'reference.listEducationlevels': {
		riskLevel: 'read',
		description: 'Get a reference list for all education levels.',
	},
	'reference.listEmploymenttypes': {
		riskLevel: 'read',
		description: 'Get a reference list for all employment types.',
	},
	'reference.listExpires': {
		riskLevel: 'read',
		description: 'Get a reference list for all expires values.',
	},
	'reference.listExplicitConsent': {
		riskLevel: 'read',
		description: 'Get a reference list for all explicit consent values.',
	},
	'reference.listFeemodeltypes': {
		riskLevel: 'read',
		description:
			'Reference list for Fee Model types using on compensation Fee Model.',
	},
	'reference.listGenders': {
		riskLevel: 'read',
		description: 'Get a reference list for all genders.',
	},
	'reference.listGetContactsources': {
		riskLevel: 'read',
		description: 'Get a reference list for all contact sources.',
	},
	'reference.listGetFunctionalexpertises': {
		riskLevel: 'read',
		description: 'Get a reference list for all functional expertise.',
	},
	'reference.listGetIndustries': {
		riskLevel: 'read',
		description: 'Get a reference list for all industries.',
	},
	'reference.listGetSubfunctionalexpertises': {
		riskLevel: 'read',
		description: 'Get a reference list for all sub-functional expertise.',
	},
	'reference.listGetSubindustries': {
		riskLevel: 'read',
		description: 'Get a reference list for all Sub-Industries.',
	},
	'reference.listInvoicePaymentstatuses': {
		riskLevel: 'read',
		description: 'Get a reference list for all Invoice payment statuses.',
	},
	'reference.listInvoiceStatuses': {
		riskLevel: 'read',
		description: 'Get a reference list for all Invoice statuses.',
	},
	'reference.listInvoiceTypes': {
		riskLevel: 'read',
		description: 'Get a reference list for all Invoice types.',
	},
	'reference.listJobstatus': {
		riskLevel: 'read',
		description: 'Get a reference list for all job statuses.',
	},
	'reference.listJobsubtypes': {
		riskLevel: 'read',
		description: 'Get a reference list for all job subtypes.',
	},
	'reference.listJobtypes': {
		riskLevel: 'read',
		description: 'Get a reference list for all job types.',
	},
	'reference.listKpiMainentitytypes': {
		riskLevel: 'read',
		description:
			'Reference list for main entity type which can be use to get corresponding reference list of KPI action.',
	},
	'reference.listLanguagelevels': {
		riskLevel: 'read',
		description: 'Get a reference list for all language skill levels.',
	},
	'reference.listLanguages': {
		riskLevel: 'read',
		description: 'Get a reference list for all languages.',
	},
	'reference.listLocations': {
		riskLevel: 'read',
		description:
			'Reference list for all user Location in Vincere for the connected Vincere tenant.',
	},
	'reference.listMaritalstatuses': {
		riskLevel: 'read',
		description: 'Get a reference list for all marital status.',
	},
	'reference.listMeetingstatuses': {
		riskLevel: 'read',
		description: 'Get a reference list for all meeting status.',
	},
	'reference.listNationalities': {
		riskLevel: 'read',
		description: 'Get a reference list for all nationalities.',
	},
	'reference.listObtainedThrough': {
		riskLevel: 'read',
		description: 'Get a reference list for all obtained through values.',
	},
	'reference.listPaycalculations': {
		riskLevel: 'read',
		description:
			'Reference list for total pay calculation using on Compensation Contract at Total Pay Calculation.',
	},
	'reference.listPayintervals': {
		riskLevel: 'read',
		description:
			'Get a reference list for all job pay interval by specific language.',
	},
	'reference.listPaymethods': {
		riskLevel: 'read',
		description: 'Reference list for Pay Method.',
	},
	'reference.listPersonInformedHowToExerciseTheirRights': {
		riskLevel: 'read',
		description: 'Get a reference list for all exercise rights values.',
	},
	'reference.listPlacementfield': {
		riskLevel: 'read',
		description: "Get placement's custom fields.",
	},
	'reference.listPositionfield': {
		riskLevel: 'read',
		description: "Job's custom fields for the connected Vincere tenant.",
	},
	'reference.listProfitSplitModes': {
		riskLevel: 'read',
		description: 'Get a reference list for all profit split modes.',
	},
	'reference.listRelocations': {
		riskLevel: 'read',
		description: 'Get a reference list for all relocation potentials.',
	},
	'reference.listRequestThrough': {
		riskLevel: 'read',
		description: 'Get a reference list for all request through values.',
	},
	'reference.listRightToRepresent': {
		riskLevel: 'read',
		description: 'Get a reference list for all right to represent values.',
	},
	'reference.listSalarytypes': {
		riskLevel: 'read',
		description:
			'Get a reference list for all job salary types by specific language.',
	},
	'reference.listStages': {
		riskLevel: 'read',
		description: 'Get a reference list for all stages.',
	},
	'reference.listStatusCandidate': {
		riskLevel: 'read',
		description: 'Get a reference list for all candidate status values.',
	},
	'reference.listStatusCompany': {
		riskLevel: 'read',
		description: 'Reference list for company statuses.',
	},
	'reference.listStatusContact': {
		riskLevel: 'read',
		description: 'Get a reference list for all contact status values.',
	},
	'reference.listSubfunctionalexpertises': {
		riskLevel: 'read',
		description: 'Get a reference list for all sub-functional expertise.',
	},
	'reference.listSubindustries': {
		riskLevel: 'read',
		description:
			'Get a reference list for all Sub-Industries given Industry ID.',
	},
	'reference.listTeams': {
		riskLevel: 'read',
		description:
			'Reference list for all Team in Vincere for the connected Vincere tenant.',
	},
	'reference.listTimetypes': {
		riskLevel: 'read',
		description:
			'Reference list for Time Management using on compensation Time Management.',
	},
	'reference.listUserDocumenttypes': {
		riskLevel: 'read',
		description:
			"Reference list of document types that can be used to upload documents for a candidate, based on the user's permissions.",
	},
	'reports.statistics.list': {
		riskLevel: 'read',
		description:
			'Get statistics of a user in given period. If the request parameter consultant_id is not specified, it means all consultants are selected. Note: for the list of allowable users to filter by, please call to this api.',
	},
	'reports.statistics.listFilters': {
		riskLevel: 'read',
		description: 'Get values that can be used as filter values for this api.',
	},
	'settings.offerapproval.list': {
		riskLevel: 'read',
		description: 'return the offer approval system option value.',
	},
	'talentPools.candidate.getUser': {
		riskLevel: 'read',
		description: "Get talent pools of a candidate based on user's permission.",
	},
	'talentPools.candidate.updateUser': {
		riskLevel: 'write',
		description:
			"Update list of talent pools of a candidate based on user's permission.",
	},
	'talentPools.getCandidates.create': {
		riskLevel: 'write',
		description: 'Get list of candidates by a talent pool.',
	},
	'talentPools.user.get': {
		riskLevel: 'read',
		description: 'Get talent pools a user can use to add candidates to.',
	},
	'talentPools.user.listCandidates': {
		riskLevel: 'read',
		description: 'Get list of candidate details by a talent pool and user.',
	},
	'timesheets.filter.search': {
		riskLevel: 'read',
		description:
			'Search timesheets by the given filter. Each call returns a slice of maximum 25 timesheets. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, repeat the call with the index of the next slice.',
	},
	'umbrellaCompanies.get': {
		riskLevel: 'read',
		description: 'Get a specific umbrella company.',
	},
	'umbrellaCompanies.umbrellacompanies.list': {
		riskLevel: 'read',
		description:
			'Get Umbrella companies. Each call returns a slice of maximum 25 umbrella companies. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'users.activities.create': {
		riskLevel: 'write',
		description:
			'Search activities linked to a User. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice.',
	},
	'users.approvers.list': {
		riskLevel: 'read',
		description: 'All approvers for the connected Vincere tenant.',
	},
	'users.exists.list': {
		riskLevel: 'read',
		description: 'Check if a user exists for the connected Vincere tenant.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'A user by email for the connected Vincere tenant.',
	},
	'users.me.list': {
		riskLevel: 'read',
		description: 'Current user for the connected Vincere tenant.',
	},
	'users.photo.create': {
		riskLevel: 'write',
		description: 'Upload new user photo for the connected Vincere tenant.',
	},
	'users.search.search': {
		riskLevel: 'read',
		description:
			'Return a list of user records matched with the search criterias.',
	},
	'users.summaries.list': {
		riskLevel: 'read',
		description:
			'Get users whose name contains a word start with the given value.',
	},
	'users.summaries.listActive': {
		riskLevel: 'read',
		description: 'Get all active users with their summary information.',
	},
	'users.summaries.listAdministrator': {
		riskLevel: 'read',
		description: 'Get all administrator users with their summary information.',
	},
	'users.summaries.listAll': {
		riskLevel: 'read',
		description: 'Get all users with their summary information.',
	},
	'visaSettings.filter.list': {
		riskLevel: 'read',
		description:
			'Returns the visa restriction templates configured for the environment, filtered by name and ordered by name (A-Z) then code. Requires the `CANDIDATE_VISA_RESTRICTION` feature to be enabled for the environment; when it is disabled the endpoint responds with `400` and error code `FEATURE_NOT_ENABLED`.',
	},
	'webhooks.consumeFailedDeliveries': {
		riskLevel: 'destructive',
		description:
			'This action will consume failed deliveries from their DLQ (dead-letter queue). Once you call it the messages that are returned to you cannot be fetched again.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook subscription that will power delivery of all subscribed webhook events to a supplied webhook URL.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific webhook.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Return the list of registered webhooks matched with the filter.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a event of a specific webhook for the connected Vincere tenant.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof vincereEndpointsNested>;
