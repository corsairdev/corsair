// Generated with endpoints/operation-types.ts from Deel's OpenAPI spec:
// one entry per operation in deel-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { deelSchemaEntry } from './openapi-schema';
import { createDeelOperation as op } from './operations';

export const deelEndpointsNested = {
	adjustments: {
		create: op('adjustments.create'),
		delete: op('adjustments.delete'),
		get: op('adjustments.get'),
		list: op('adjustments.list'),
		listCategories: op('adjustments.listCategories'),
		update: op('adjustments.update'),
	},
	atsApplicationForms: {
		get: op('atsApplicationForms.get'),
	},
	atsApplicationSources: {
		list: op('atsApplicationSources.list'),
	},
	atsApplications: {
		addNote: op('atsApplications.addNote'),
		create: op('atsApplications.create'),
		get: op('atsApplications.get'),
		list: op('atsApplications.list'),
		moveToStage: op('atsApplications.moveToStage'),
		sendInterviewBookingLink: op('atsApplications.sendInterviewBookingLink'),
		update: op('atsApplications.update'),
	},
	atsAttachments: {
		download: op('atsAttachments.download'),
		list: op('atsAttachments.list'),
	},
	atsCandidates: {
		addNote: op('atsCandidates.addNote'),
		create: op('atsCandidates.create'),
		get: op('atsCandidates.get'),
		list: op('atsCandidates.list'),
		setTags: op('atsCandidates.setTags'),
		update: op('atsCandidates.update'),
		uploadCv: op('atsCandidates.uploadCv'),
	},
	atsDepartments: {
		list: op('atsDepartments.list'),
	},
	atsEmailTemplates: {
		list: op('atsEmailTemplates.list'),
	},
	atsEmploymentTypes: {
		list: op('atsEmploymentTypes.list'),
	},
	atsFeedbacks: {
		list: op('atsFeedbacks.list'),
	},
	atsHiringMembers: {
		list: op('atsHiringMembers.list'),
	},
	atsInterviews: {
		list: op('atsInterviews.list'),
	},
	atsJobBoards: {
		list: op('atsJobBoards.list'),
	},
	atsJobPostings: {
		get: op('atsJobPostings.get'),
		list: op('atsJobPostings.list'),
		listByJobBoard: op('atsJobPostings.listByJobBoard'),
	},
	atsJobs: {
		create: op('atsJobs.create'),
		list: op('atsJobs.list'),
		listActivities: op('atsJobs.listActivities'),
		listInterviewPlanStages: op('atsJobs.listInterviewPlanStages'),
	},
	atsLocations: {
		list: op('atsLocations.list'),
	},
	atsOffers: {
		list: op('atsOffers.list'),
	},
	atsOpenings: {
		list: op('atsOpenings.list'),
	},
	atsReasons: {
		list: op('atsReasons.list'),
	},
	atsTags: {
		list: op('atsTags.list'),
		setBulk: op('atsTags.setBulk'),
	},
	atsTeams: {
		list: op('atsTeams.list'),
	},
	candidates: {
		create: op('candidates.create'),
	},
	contractCustomFields: {
		deleteForContract: op('contractCustomFields.deleteForContract'),
		get: op('contractCustomFields.get'),
		list: op('contractCustomFields.list'),
		listForContract: op('contractCustomFields.listForContract'),
		setForContract: op('contractCustomFields.setForContract'),
	},
	contractTemplates: {
		list: op('contractTemplates.list'),
	},
	contracts: {
		amend: op('contracts.amend'),
		cancelInvitation: op('contracts.cancelInvitation'),
		create: op('contracts.create'),
		get: op('contracts.get'),
		getAdditionalInfo: op('contracts.getAdditionalInfo'),
		getInviteLink: op('contracts.getInviteLink'),
		list: op('contracts.list'),
		listAmendments: op('contracts.listAmendments'),
		listPaymentCycles: op('contracts.listPaymentCycles'),
		listTerminationReasons: op('contracts.listTerminationReasons'),
		preview: op('contracts.preview'),
		sendInvitation: op('contracts.sendInvitation'),
		setExternalId: op('contracts.setExternalId'),
		sign: op('contracts.sign'),
		uploadDocument: op('contracts.uploadDocument'),
	},
	costCenters: {
		assignToContract: op('costCenters.assignToContract'),
		list: op('costCenters.list'),
		sync: op('costCenters.sync'),
	},
	departments: {
		list: op('departments.list'),
	},
	employeeInfo: {
		getTemplate: op('employeeInfo.getTemplate'),
	},
	eorAmendments: {
		accept: op('eorAmendments.accept'),
		cancel: op('eorAmendments.cancel'),
		confirm: op('eorAmendments.confirm'),
		create: op('eorAmendments.create'),
		get: op('eorAmendments.get'),
		getConfiguration: op('eorAmendments.getConfiguration'),
		getEffectiveDateLimits: op('eorAmendments.getEffectiveDateLimits'),
		getPdf: op('eorAmendments.getPdf'),
		getValidationSettings: op('eorAmendments.getValidationSettings'),
		list: op('eorAmendments.list'),
		update: op('eorAmendments.update'),
		validate: op('eorAmendments.validate'),
	},
	eorContracts: {
		cancel: op('eorContracts.cancel'),
		create: op('eorContracts.create'),
		delayOnboarding: op('eorContracts.delayOnboarding'),
		get: op('eorContracts.get'),
		getDocument: op('eorContracts.getDocument'),
		listBenefits: op('eorContracts.listBenefits'),
		listDocuments: op('eorContracts.listDocuments'),
		previewEmployeeAgreement: op('eorContracts.previewEmployeeAgreement'),
		rejectQuote: op('eorContracts.rejectQuote'),
		signDocument: op('eorContracts.signDocument'),
		update: op('eorContracts.update'),
		updateEmployeeInformation: op('eorContracts.updateEmployeeInformation'),
	},
	eorHiring: {
		calculateCost: op('eorHiring.calculateCost'),
		downloadBenefitAttachment: op('eorHiring.downloadBenefitAttachment'),
		getAdditionalCosts: op('eorHiring.getAdditionalCosts'),
		getHiringGuide: op('eorHiring.getHiringGuide'),
		getStartDate: op('eorHiring.getStartDate'),
		listBenefits: op('eorHiring.listBenefits'),
	},
	eorJobScopes: {
		list: op('eorJobScopes.list'),
		validate: op('eorJobScopes.validate'),
	},
	eorOffboarding: {
		get: op('eorOffboarding.get'),
		getAttachment: op('eorOffboarding.getAttachment'),
		getRequiredInformation: op('eorOffboarding.getRequiredInformation'),
		listRestrictedDates: op('eorOffboarding.listRestrictedDates'),
		listTimeOffs: op('eorOffboarding.listTimeOffs'),
		requestResignation: op('eorOffboarding.requestResignation'),
		reviewResignationPto: op('eorOffboarding.reviewResignationPto'),
		signOff: op('eorOffboarding.signOff'),
		terminate: op('eorOffboarding.terminate'),
	},
	eorProjectAssignments: {
		approve: op('eorProjectAssignments.approve'),
		get: op('eorProjectAssignments.get'),
		getCheckin: op('eorProjectAssignments.getCheckin'),
		submitCheckin: op('eorProjectAssignments.submitCheckin'),
	},
	eorWorkers: {
		create: op('eorWorkers.create'),
		downloadPayslip: op('eorWorkers.downloadPayslip'),
		listPayslips: op('eorWorkers.listPayslips'),
	},
	equity: {
		approveExercise: op('equity.approveExercise'),
		createTaxEvent: op('equity.createTaxEvent'),
		listAmortizations: op('equity.listAmortizations'),
		listAwards: op('equity.listAwards'),
		listExercises: op('equity.listExercises'),
		listExpenses: op('equity.listExpenses'),
		listGrants: op('equity.listGrants'),
		listOptionLedger: op('equity.listOptionLedger'),
		listParticipants: op('equity.listParticipants'),
		listValuations: op('equity.listValuations'),
		requestExercise: op('equity.requestExercise'),
	},
	files: {
		getStatus: op('files.getStatus'),
		upload: op('files.upload'),
	},
	forms: {
		getEorContractForm: op('forms.getEorContractForm'),
		getEorWorkerFields: op('forms.getEorWorkerFields'),
		getGpWorkerFields: op('forms.getGpWorkerFields'),
		listEorContractForms: op('forms.listEorContractForms'),
	},
	gpContracts: {
		create: op('gpContracts.create'),
		getBankGuide: op('gpContracts.getBankGuide'),
		listBanks: op('gpContracts.listBanks'),
		updateEmploymentType: op('gpContracts.updateEmploymentType'),
	},
	gpWorkers: {
		addAdditionalInformation: op('gpWorkers.addAdditionalInformation'),
		downloadPayslip: op('gpWorkers.downloadPayslip'),
		getBankGuide: op('gpWorkers.getBankGuide'),
		listBanks: op('gpWorkers.listBanks'),
		listPayslips: op('gpWorkers.listPayslips'),
		terminate: op('gpWorkers.terminate'),
		updateAdditionalInformation: op('gpWorkers.updateAdditionalInformation'),
		updateAddress: op('gpWorkers.updateAddress'),
		updateCompensation: op('gpWorkers.updateCompensation'),
		updateEmployeeInformation: op('gpWorkers.updateEmployeeInformation'),
		updatePtoPolicy: op('gpWorkers.updatePtoPolicy'),
	},
	groups: {
		clone: op('groups.clone'),
		create: op('groups.create'),
		delete: op('groups.delete'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	hrxDocuments: {
		download: op('hrxDocuments.download'),
		list: op('hrxDocuments.list'),
	},
	icInvoicingTaxes: {
		create: op('icInvoicingTaxes.create'),
		delete: op('icInvoicingTaxes.delete'),
		list: op('icInvoicingTaxes.list'),
		update: op('icInvoicingTaxes.update'),
	},
	immigration: {
		createCase: op('immigration.createCase'),
		downloadRightToWorkDocument: op('immigration.downloadRightToWorkDocument'),
		downloadWorkerDocument: op('immigration.downloadWorkerDocument'),
		getBusinessVisaRequirements: op('immigration.getBusinessVisaRequirements'),
		getCase: op('immigration.getCase'),
		getRightToWorkDocument: op('immigration.getRightToWorkDocument'),
		listCases: op('immigration.listCases'),
		listNotes: op('immigration.listNotes'),
		listVisaTypes: op('immigration.listVisaTypes'),
		listWorkerDocuments: op('immigration.listWorkerDocuments'),
		uploadRightToWorkDocument: op('immigration.uploadRightToWorkDocument'),
	},
	industries: {
		list: op('industries.list'),
	},
	intents: {
		cancelChildAccountOnboarding: op('intents.cancelChildAccountOnboarding'),
		createChildAccountOnboarding: op('intents.createChildAccountOnboarding'),
		createEorHire: op('intents.createEorHire'),
		getChildAccountOnboarding: op('intents.getChildAccountOnboarding'),
		getChildAccountOnboardingType: op('intents.getChildAccountOnboardingType'),
		getEorHire: op('intents.getEorHire'),
		inviteEorHireWorker: op('intents.inviteEorHireWorker'),
		list: op('intents.list'),
		runChildAccountOnboardingAction: op(
			'intents.runChildAccountOnboardingAction',
		),
		signEorHireQuote: op('intents.signEorHireQuote'),
	},
	invoiceAdjustments: {
		create: op('invoiceAdjustments.create'),
		delete: op('invoiceAdjustments.delete'),
		downloadAttachment: op('invoiceAdjustments.downloadAttachment'),
		get: op('invoiceAdjustments.get'),
		list: op('invoiceAdjustments.list'),
		listForContract: op('invoiceAdjustments.listForContract'),
		review: op('invoiceAdjustments.review'),
		update: op('invoiceAdjustments.update'),
	},
	invoices: {
		download: op('invoices.download'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		listDeel: op('invoices.listDeel'),
	},
	itAssets: {
		get: op('itAssets.get'),
		list: op('itAssets.list'),
	},
	itOrders: {
		get: op('itOrders.get'),
		list: op('itOrders.list'),
	},
	itPolicies: {
		list: op('itPolicies.list'),
	},
	itServiceRequests: {
		cancelItem: op('itServiceRequests.cancelItem'),
	},
	jobRequests: {
		list: op('jobRequests.list'),
	},
	knowledgeHub: {
		getCountryGuide: op('knowledgeHub.getCountryGuide'),
	},
	legalEntities: {
		create: op('legalEntities.create'),
		delete: op('legalEntities.delete'),
		get: op('legalEntities.get'),
		getCountryFields: op('legalEntities.getCountryFields'),
		list: op('legalEntities.list'),
		listPayrollCycles: op('legalEntities.listPayrollCycles'),
		update: op('legalEntities.update'),
		updateEmployeeAppAccess: op('legalEntities.updateEmployeeAppAccess'),
	},
	lookups: {
		list: op('lookups.list'),
		listCountries: op('lookups.listCountries'),
		listCurrencies: op('lookups.listCurrencies'),
		listJobTitles: op('lookups.listJobTitles'),
		listSeniorities: op('lookups.listSeniorities'),
		listTimeOffTypes: op('lookups.listTimeOffTypes'),
	},
	managers: {
		list: op('managers.list'),
	},
	milestones: {
		create: op('milestones.create'),
		delete: op('milestones.delete'),
		get: op('milestones.get'),
		list: op('milestones.list'),
	},
	offCyclePayments: {
		create: op('offCyclePayments.create'),
		get: op('offCyclePayments.get'),
		list: op('offCyclePayments.list'),
	},
	offboarding: {
		get: op('offboarding.get'),
		getForProfile: op('offboarding.getForProfile'),
		list: op('offboarding.list'),
	},
	onDemandPayrolls: {
		attachEntries: op('onDemandPayrolls.attachEntries'),
		cancel: op('onDemandPayrolls.cancel'),
		create: op('onDemandPayrolls.create'),
		detachEntries: op('onDemandPayrolls.detachEntries'),
		getCurrent: op('onDemandPayrolls.getCurrent'),
		listEntries: op('onDemandPayrolls.listEntries'),
		submit: op('onDemandPayrolls.submit'),
	},
	onboarding: {
		get: op('onboarding.get'),
		getForProfile: op('onboarding.getForProfile'),
		list: op('onboarding.list'),
	},
	orgStructures: {
		create: op('orgStructures.create'),
		delete: op('orgStructures.delete'),
		deleteByExternalId: op('orgStructures.deleteByExternalId'),
		get: op('orgStructures.get'),
		getByExternalId: op('orgStructures.getByExternalId'),
		list: op('orgStructures.list'),
		update: op('orgStructures.update'),
		updateByExternalId: op('orgStructures.updateByExternalId'),
	},
	organizations: {
		get: op('organizations.get'),
		listRoles: op('organizations.listRoles'),
		listTasks: op('organizations.listTasks'),
		listTeams: op('organizations.listTeams'),
		listWorkingLocations: op('organizations.listWorkingLocations'),
	},
	payments: {
		getBreakdown: op('payments.getBreakdown'),
		getStatement: op('payments.getStatement'),
		list: op('payments.list'),
		payStatement: op('payments.payStatement'),
	},
	payouts: {
		getBankTransferRequirements: op('payouts.getBankTransferRequirements'),
	},
	payrollGroups: {
		create: op('payrollGroups.create'),
		list: op('payrollGroups.list'),
	},
	payrollMigrationImports: {
		create: op('payrollMigrationImports.create'),
		get: op('payrollMigrationImports.get'),
		list: op('payrollMigrationImports.list'),
		submit: op('payrollMigrationImports.submit'),
	},
	payrollReports: {
		downloadGrossToNet: op('payrollReports.downloadGrossToNet'),
		getCycleGrossToNet: op('payrollReports.getCycleGrossToNet'),
		getCycleTotals: op('payrollReports.getCycleTotals'),
		getGrossToNet: op('payrollReports.getGrossToNet'),
		list: op('payrollReports.list'),
	},
	people: {
		createDirectEmployee: op('people.createDirectEmployee'),
		createWithoutContract: op('people.createWithoutContract'),
		get: op('people.get'),
		getMe: op('people.getMe'),
		getPersonal: op('people.getPersonal'),
		getPersonalByExternalId: op('people.getPersonalByExternalId'),
		list: op('people.list'),
		listBanks: op('people.listBanks'),
		setDepartment: op('people.setDepartment'),
		setWorkingLocation: op('people.setWorkingLocation'),
		updatePersonal: op('people.updatePersonal'),
		updatePersonalByExternalId: op('people.updatePersonalByExternalId'),
	},
	peopleCustomFields: {
		deleteForPerson: op('peopleCustomFields.deleteForPerson'),
		get: op('peopleCustomFields.get'),
		list: op('peopleCustomFields.list'),
		listForPerson: op('peopleCustomFields.listForPerson'),
		setForPerson: op('peopleCustomFields.setForPerson'),
	},
	positions: {
		applyChanges: op('positions.applyChanges'),
		listForProfile: op('positions.listForProfile'),
	},
	refundStatements: {
		getBreakdown: op('refundStatements.getBreakdown'),
		list: op('refundStatements.list'),
	},
	registrationDocuments: {
		addFiles: op('registrationDocuments.addFiles'),
		delete: op('registrationDocuments.delete'),
		deleteFiles: op('registrationDocuments.deleteFiles'),
		downloadFile: op('registrationDocuments.downloadFile'),
		downloadTemplate: op('registrationDocuments.downloadTemplate'),
		get: op('registrationDocuments.get'),
		list: op('registrationDocuments.list'),
		listForOrganization: op('registrationDocuments.listForOrganization'),
		replaceFiles: op('registrationDocuments.replaceFiles'),
		submit: op('registrationDocuments.submit'),
	},
	scopesOfWork: {
		list: op('scopesOfWork.list'),
	},
	screenings: {
		getAml: op('screenings.getAml'),
		getKyc: op('screenings.getKyc'),
		getVerificationMethod: op('screenings.getVerificationMethod'),
	},
	secureVault: {
		createFolder: op('secureVault.createFolder'),
		deleteFile: op('secureVault.deleteFile'),
		deleteFolder: op('secureVault.deleteFolder'),
		getFolder: op('secureVault.getFolder'),
		listFolderItems: op('secureVault.listFolderItems'),
		listItems: op('secureVault.listItems'),
		updateFolder: op('secureVault.updateFolder'),
		uploadFiles: op('secureVault.uploadFiles'),
		uploadFilesToFolder: op('secureVault.uploadFilesToFolder'),
	},
	shiftRates: {
		create: op('shiftRates.create'),
		delete: op('shiftRates.delete'),
		get: op('shiftRates.get'),
		list: op('shiftRates.list'),
		update: op('shiftRates.update'),
	},
	shifts: {
		create: op('shifts.create'),
		createRaw: op('shifts.createRaw'),
		delete: op('shifts.delete'),
		deleteMany: op('shifts.deleteMany'),
		get: op('shifts.get'),
		list: op('shifts.list'),
		update: op('shifts.update'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		list: op('tasks.list'),
		review: op('tasks.review'),
		reviewMany: op('tasks.reviewMany'),
		update: op('tasks.update'),
	},
	terminations: {
		cancel: op('terminations.cancel'),
		create: op('terminations.create'),
	},
	timeOffPolicies: {
		list: op('timeOffPolicies.list'),
		listAssignments: op('timeOffPolicies.listAssignments'),
		listForProfile: op('timeOffPolicies.listForProfile'),
	},
	timeOffs: {
		cancel: op('timeOffs.cancel'),
		create: op('timeOffs.create'),
		downloadAttachment: op('timeOffs.downloadAttachment'),
		getEntitlements: op('timeOffs.getEntitlements'),
		list: op('timeOffs.list'),
		listDailies: op('timeOffs.listDailies'),
		listEvents: op('timeOffs.listEvents'),
		listForProfile: op('timeOffs.listForProfile'),
		listValidationTemplates: op('timeOffs.listValidationTemplates'),
		review: op('timeOffs.review'),
		syncFromHris: op('timeOffs.syncFromHris'),
		update: op('timeOffs.update'),
		validate: op('timeOffs.validate'),
	},
	timeTracking: {
		listInterpretedHours: op('timeTracking.listInterpretedHours'),
	},
	timeTrackingProjects: {
		assignContracts: op('timeTrackingProjects.assignContracts'),
		create: op('timeTrackingProjects.create'),
		delete: op('timeTrackingProjects.delete'),
		get: op('timeTrackingProjects.get'),
		list: op('timeTrackingProjects.list'),
		listContracts: op('timeTrackingProjects.listContracts'),
		removeContract: op('timeTrackingProjects.removeContract'),
		update: op('timeTrackingProjects.update'),
	},
	timeTrackingTimesheets: {
		downloadFile: op('timeTrackingTimesheets.downloadFile'),
		get: op('timeTrackingTimesheets.get'),
		review: op('timeTrackingTimesheets.review'),
		upload: op('timeTrackingTimesheets.upload'),
	},
	timesheetPresets: {
		create: op('timesheetPresets.create'),
		createRoot: op('timesheetPresets.createRoot'),
		delete: op('timesheetPresets.delete'),
		get: op('timesheetPresets.get'),
		getRoot: op('timesheetPresets.getRoot'),
		listForContract: op('timesheetPresets.listForContract'),
		listRoot: op('timesheetPresets.listRoot'),
		update: op('timesheetPresets.update'),
	},
	timesheets: {
		create: op('timesheets.create'),
		delete: op('timesheets.delete'),
		downloadAttachment: op('timesheets.downloadAttachment'),
		get: op('timesheets.get'),
		list: op('timesheets.list'),
		listForContract: op('timesheets.listForContract'),
		review: op('timesheets.review'),
		reviewMany: op('timesheets.reviewMany'),
		update: op('timesheets.update'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
	},
	vendorBills: {
		create: op('vendorBills.create'),
		uploadAttachment: op('vendorBills.uploadAttachment'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		listEventTypes: op('webhooks.listEventTypes'),
		update: op('webhooks.update'),
	},
	workStatementPaymentPolicies: {
		create: op('workStatementPaymentPolicies.create'),
		list: op('workStatementPaymentPolicies.list'),
	},
	workerRelationTypes: {
		create: op('workerRelationTypes.create'),
		delete: op('workerRelationTypes.delete'),
		deleteByExternalId: op('workerRelationTypes.deleteByExternalId'),
		list: op('workerRelationTypes.list'),
		update: op('workerRelationTypes.update'),
		updateByExternalId: op('workerRelationTypes.updateByExternalId'),
	},
	workerRelations: {
		create: op('workerRelations.create'),
		createByExternalId: op('workerRelations.createByExternalId'),
		delete: op('workerRelations.delete'),
		deleteByExternalId: op('workerRelations.deleteByExternalId'),
		list: op('workerRelations.list'),
		listByExternalId: op('workerRelations.listByExternalId'),
		setChild: op('workerRelations.setChild'),
		setChildByExternalId: op('workerRelations.setChildByExternalId'),
		setParent: op('workerRelations.setParent'),
		setParentByExternalId: op('workerRelations.setParentByExternalId'),
	},
} as const;

export const deelEndpointSchemas = {
	'adjustments.create': deelSchemaEntry('adjustments.create'),
	'adjustments.delete': deelSchemaEntry('adjustments.delete'),
	'adjustments.get': deelSchemaEntry('adjustments.get'),
	'adjustments.list': deelSchemaEntry('adjustments.list'),
	'adjustments.listCategories': deelSchemaEntry('adjustments.listCategories'),
	'adjustments.update': deelSchemaEntry('adjustments.update'),
	'atsApplicationForms.get': deelSchemaEntry('atsApplicationForms.get'),
	'atsApplicationSources.list': deelSchemaEntry('atsApplicationSources.list'),
	'atsApplications.addNote': deelSchemaEntry('atsApplications.addNote'),
	'atsApplications.create': deelSchemaEntry('atsApplications.create'),
	'atsApplications.get': deelSchemaEntry('atsApplications.get'),
	'atsApplications.list': deelSchemaEntry('atsApplications.list'),
	'atsApplications.moveToStage': deelSchemaEntry('atsApplications.moveToStage'),
	'atsApplications.sendInterviewBookingLink': deelSchemaEntry(
		'atsApplications.sendInterviewBookingLink',
	),
	'atsApplications.update': deelSchemaEntry('atsApplications.update'),
	'atsAttachments.download': deelSchemaEntry('atsAttachments.download'),
	'atsAttachments.list': deelSchemaEntry('atsAttachments.list'),
	'atsCandidates.addNote': deelSchemaEntry('atsCandidates.addNote'),
	'atsCandidates.create': deelSchemaEntry('atsCandidates.create'),
	'atsCandidates.get': deelSchemaEntry('atsCandidates.get'),
	'atsCandidates.list': deelSchemaEntry('atsCandidates.list'),
	'atsCandidates.setTags': deelSchemaEntry('atsCandidates.setTags'),
	'atsCandidates.update': deelSchemaEntry('atsCandidates.update'),
	'atsCandidates.uploadCv': deelSchemaEntry('atsCandidates.uploadCv'),
	'atsDepartments.list': deelSchemaEntry('atsDepartments.list'),
	'atsEmailTemplates.list': deelSchemaEntry('atsEmailTemplates.list'),
	'atsEmploymentTypes.list': deelSchemaEntry('atsEmploymentTypes.list'),
	'atsFeedbacks.list': deelSchemaEntry('atsFeedbacks.list'),
	'atsHiringMembers.list': deelSchemaEntry('atsHiringMembers.list'),
	'atsInterviews.list': deelSchemaEntry('atsInterviews.list'),
	'atsJobBoards.list': deelSchemaEntry('atsJobBoards.list'),
	'atsJobPostings.get': deelSchemaEntry('atsJobPostings.get'),
	'atsJobPostings.list': deelSchemaEntry('atsJobPostings.list'),
	'atsJobPostings.listByJobBoard': deelSchemaEntry(
		'atsJobPostings.listByJobBoard',
	),
	'atsJobs.create': deelSchemaEntry('atsJobs.create'),
	'atsJobs.list': deelSchemaEntry('atsJobs.list'),
	'atsJobs.listActivities': deelSchemaEntry('atsJobs.listActivities'),
	'atsJobs.listInterviewPlanStages': deelSchemaEntry(
		'atsJobs.listInterviewPlanStages',
	),
	'atsLocations.list': deelSchemaEntry('atsLocations.list'),
	'atsOffers.list': deelSchemaEntry('atsOffers.list'),
	'atsOpenings.list': deelSchemaEntry('atsOpenings.list'),
	'atsReasons.list': deelSchemaEntry('atsReasons.list'),
	'atsTags.list': deelSchemaEntry('atsTags.list'),
	'atsTags.setBulk': deelSchemaEntry('atsTags.setBulk'),
	'atsTeams.list': deelSchemaEntry('atsTeams.list'),
	'candidates.create': deelSchemaEntry('candidates.create'),
	'contractCustomFields.deleteForContract': deelSchemaEntry(
		'contractCustomFields.deleteForContract',
	),
	'contractCustomFields.get': deelSchemaEntry('contractCustomFields.get'),
	'contractCustomFields.list': deelSchemaEntry('contractCustomFields.list'),
	'contractCustomFields.listForContract': deelSchemaEntry(
		'contractCustomFields.listForContract',
	),
	'contractCustomFields.setForContract': deelSchemaEntry(
		'contractCustomFields.setForContract',
	),
	'contractTemplates.list': deelSchemaEntry('contractTemplates.list'),
	'contracts.amend': deelSchemaEntry('contracts.amend'),
	'contracts.cancelInvitation': deelSchemaEntry('contracts.cancelInvitation'),
	'contracts.create': deelSchemaEntry('contracts.create'),
	'contracts.get': deelSchemaEntry('contracts.get'),
	'contracts.getAdditionalInfo': deelSchemaEntry('contracts.getAdditionalInfo'),
	'contracts.getInviteLink': deelSchemaEntry('contracts.getInviteLink'),
	'contracts.list': deelSchemaEntry('contracts.list'),
	'contracts.listAmendments': deelSchemaEntry('contracts.listAmendments'),
	'contracts.listPaymentCycles': deelSchemaEntry('contracts.listPaymentCycles'),
	'contracts.listTerminationReasons': deelSchemaEntry(
		'contracts.listTerminationReasons',
	),
	'contracts.preview': deelSchemaEntry('contracts.preview'),
	'contracts.sendInvitation': deelSchemaEntry('contracts.sendInvitation'),
	'contracts.setExternalId': deelSchemaEntry('contracts.setExternalId'),
	'contracts.sign': deelSchemaEntry('contracts.sign'),
	'contracts.uploadDocument': deelSchemaEntry('contracts.uploadDocument'),
	'costCenters.assignToContract': deelSchemaEntry(
		'costCenters.assignToContract',
	),
	'costCenters.list': deelSchemaEntry('costCenters.list'),
	'costCenters.sync': deelSchemaEntry('costCenters.sync'),
	'departments.list': deelSchemaEntry('departments.list'),
	'employeeInfo.getTemplate': deelSchemaEntry('employeeInfo.getTemplate'),
	'eorAmendments.accept': deelSchemaEntry('eorAmendments.accept'),
	'eorAmendments.cancel': deelSchemaEntry('eorAmendments.cancel'),
	'eorAmendments.confirm': deelSchemaEntry('eorAmendments.confirm'),
	'eorAmendments.create': deelSchemaEntry('eorAmendments.create'),
	'eorAmendments.get': deelSchemaEntry('eorAmendments.get'),
	'eorAmendments.getConfiguration': deelSchemaEntry(
		'eorAmendments.getConfiguration',
	),
	'eorAmendments.getEffectiveDateLimits': deelSchemaEntry(
		'eorAmendments.getEffectiveDateLimits',
	),
	'eorAmendments.getPdf': deelSchemaEntry('eorAmendments.getPdf'),
	'eorAmendments.getValidationSettings': deelSchemaEntry(
		'eorAmendments.getValidationSettings',
	),
	'eorAmendments.list': deelSchemaEntry('eorAmendments.list'),
	'eorAmendments.update': deelSchemaEntry('eorAmendments.update'),
	'eorAmendments.validate': deelSchemaEntry('eorAmendments.validate'),
	'eorContracts.cancel': deelSchemaEntry('eorContracts.cancel'),
	'eorContracts.create': deelSchemaEntry('eorContracts.create'),
	'eorContracts.delayOnboarding': deelSchemaEntry(
		'eorContracts.delayOnboarding',
	),
	'eorContracts.get': deelSchemaEntry('eorContracts.get'),
	'eorContracts.getDocument': deelSchemaEntry('eorContracts.getDocument'),
	'eorContracts.listBenefits': deelSchemaEntry('eorContracts.listBenefits'),
	'eorContracts.listDocuments': deelSchemaEntry('eorContracts.listDocuments'),
	'eorContracts.previewEmployeeAgreement': deelSchemaEntry(
		'eorContracts.previewEmployeeAgreement',
	),
	'eorContracts.rejectQuote': deelSchemaEntry('eorContracts.rejectQuote'),
	'eorContracts.signDocument': deelSchemaEntry('eorContracts.signDocument'),
	'eorContracts.update': deelSchemaEntry('eorContracts.update'),
	'eorContracts.updateEmployeeInformation': deelSchemaEntry(
		'eorContracts.updateEmployeeInformation',
	),
	'eorHiring.calculateCost': deelSchemaEntry('eorHiring.calculateCost'),
	'eorHiring.downloadBenefitAttachment': deelSchemaEntry(
		'eorHiring.downloadBenefitAttachment',
	),
	'eorHiring.getAdditionalCosts': deelSchemaEntry(
		'eorHiring.getAdditionalCosts',
	),
	'eorHiring.getHiringGuide': deelSchemaEntry('eorHiring.getHiringGuide'),
	'eorHiring.getStartDate': deelSchemaEntry('eorHiring.getStartDate'),
	'eorHiring.listBenefits': deelSchemaEntry('eorHiring.listBenefits'),
	'eorJobScopes.list': deelSchemaEntry('eorJobScopes.list'),
	'eorJobScopes.validate': deelSchemaEntry('eorJobScopes.validate'),
	'eorOffboarding.get': deelSchemaEntry('eorOffboarding.get'),
	'eorOffboarding.getAttachment': deelSchemaEntry(
		'eorOffboarding.getAttachment',
	),
	'eorOffboarding.getRequiredInformation': deelSchemaEntry(
		'eorOffboarding.getRequiredInformation',
	),
	'eorOffboarding.listRestrictedDates': deelSchemaEntry(
		'eorOffboarding.listRestrictedDates',
	),
	'eorOffboarding.listTimeOffs': deelSchemaEntry('eorOffboarding.listTimeOffs'),
	'eorOffboarding.requestResignation': deelSchemaEntry(
		'eorOffboarding.requestResignation',
	),
	'eorOffboarding.reviewResignationPto': deelSchemaEntry(
		'eorOffboarding.reviewResignationPto',
	),
	'eorOffboarding.signOff': deelSchemaEntry('eorOffboarding.signOff'),
	'eorOffboarding.terminate': deelSchemaEntry('eorOffboarding.terminate'),
	'eorProjectAssignments.approve': deelSchemaEntry(
		'eorProjectAssignments.approve',
	),
	'eorProjectAssignments.get': deelSchemaEntry('eorProjectAssignments.get'),
	'eorProjectAssignments.getCheckin': deelSchemaEntry(
		'eorProjectAssignments.getCheckin',
	),
	'eorProjectAssignments.submitCheckin': deelSchemaEntry(
		'eorProjectAssignments.submitCheckin',
	),
	'eorWorkers.create': deelSchemaEntry('eorWorkers.create'),
	'eorWorkers.downloadPayslip': deelSchemaEntry('eorWorkers.downloadPayslip'),
	'eorWorkers.listPayslips': deelSchemaEntry('eorWorkers.listPayslips'),
	'equity.approveExercise': deelSchemaEntry('equity.approveExercise'),
	'equity.createTaxEvent': deelSchemaEntry('equity.createTaxEvent'),
	'equity.listAmortizations': deelSchemaEntry('equity.listAmortizations'),
	'equity.listAwards': deelSchemaEntry('equity.listAwards'),
	'equity.listExercises': deelSchemaEntry('equity.listExercises'),
	'equity.listExpenses': deelSchemaEntry('equity.listExpenses'),
	'equity.listGrants': deelSchemaEntry('equity.listGrants'),
	'equity.listOptionLedger': deelSchemaEntry('equity.listOptionLedger'),
	'equity.listParticipants': deelSchemaEntry('equity.listParticipants'),
	'equity.listValuations': deelSchemaEntry('equity.listValuations'),
	'equity.requestExercise': deelSchemaEntry('equity.requestExercise'),
	'files.getStatus': deelSchemaEntry('files.getStatus'),
	'files.upload': deelSchemaEntry('files.upload'),
	'forms.getEorContractForm': deelSchemaEntry('forms.getEorContractForm'),
	'forms.getEorWorkerFields': deelSchemaEntry('forms.getEorWorkerFields'),
	'forms.getGpWorkerFields': deelSchemaEntry('forms.getGpWorkerFields'),
	'forms.listEorContractForms': deelSchemaEntry('forms.listEorContractForms'),
	'gpContracts.create': deelSchemaEntry('gpContracts.create'),
	'gpContracts.getBankGuide': deelSchemaEntry('gpContracts.getBankGuide'),
	'gpContracts.listBanks': deelSchemaEntry('gpContracts.listBanks'),
	'gpContracts.updateEmploymentType': deelSchemaEntry(
		'gpContracts.updateEmploymentType',
	),
	'gpWorkers.addAdditionalInformation': deelSchemaEntry(
		'gpWorkers.addAdditionalInformation',
	),
	'gpWorkers.downloadPayslip': deelSchemaEntry('gpWorkers.downloadPayslip'),
	'gpWorkers.getBankGuide': deelSchemaEntry('gpWorkers.getBankGuide'),
	'gpWorkers.listBanks': deelSchemaEntry('gpWorkers.listBanks'),
	'gpWorkers.listPayslips': deelSchemaEntry('gpWorkers.listPayslips'),
	'gpWorkers.terminate': deelSchemaEntry('gpWorkers.terminate'),
	'gpWorkers.updateAdditionalInformation': deelSchemaEntry(
		'gpWorkers.updateAdditionalInformation',
	),
	'gpWorkers.updateAddress': deelSchemaEntry('gpWorkers.updateAddress'),
	'gpWorkers.updateCompensation': deelSchemaEntry(
		'gpWorkers.updateCompensation',
	),
	'gpWorkers.updateEmployeeInformation': deelSchemaEntry(
		'gpWorkers.updateEmployeeInformation',
	),
	'gpWorkers.updatePtoPolicy': deelSchemaEntry('gpWorkers.updatePtoPolicy'),
	'groups.clone': deelSchemaEntry('groups.clone'),
	'groups.create': deelSchemaEntry('groups.create'),
	'groups.delete': deelSchemaEntry('groups.delete'),
	'groups.list': deelSchemaEntry('groups.list'),
	'groups.update': deelSchemaEntry('groups.update'),
	'hrxDocuments.download': deelSchemaEntry('hrxDocuments.download'),
	'hrxDocuments.list': deelSchemaEntry('hrxDocuments.list'),
	'icInvoicingTaxes.create': deelSchemaEntry('icInvoicingTaxes.create'),
	'icInvoicingTaxes.delete': deelSchemaEntry('icInvoicingTaxes.delete'),
	'icInvoicingTaxes.list': deelSchemaEntry('icInvoicingTaxes.list'),
	'icInvoicingTaxes.update': deelSchemaEntry('icInvoicingTaxes.update'),
	'immigration.createCase': deelSchemaEntry('immigration.createCase'),
	'immigration.downloadRightToWorkDocument': deelSchemaEntry(
		'immigration.downloadRightToWorkDocument',
	),
	'immigration.downloadWorkerDocument': deelSchemaEntry(
		'immigration.downloadWorkerDocument',
	),
	'immigration.getBusinessVisaRequirements': deelSchemaEntry(
		'immigration.getBusinessVisaRequirements',
	),
	'immigration.getCase': deelSchemaEntry('immigration.getCase'),
	'immigration.getRightToWorkDocument': deelSchemaEntry(
		'immigration.getRightToWorkDocument',
	),
	'immigration.listCases': deelSchemaEntry('immigration.listCases'),
	'immigration.listNotes': deelSchemaEntry('immigration.listNotes'),
	'immigration.listVisaTypes': deelSchemaEntry('immigration.listVisaTypes'),
	'immigration.listWorkerDocuments': deelSchemaEntry(
		'immigration.listWorkerDocuments',
	),
	'immigration.uploadRightToWorkDocument': deelSchemaEntry(
		'immigration.uploadRightToWorkDocument',
	),
	'industries.list': deelSchemaEntry('industries.list'),
	'intents.cancelChildAccountOnboarding': deelSchemaEntry(
		'intents.cancelChildAccountOnboarding',
	),
	'intents.createChildAccountOnboarding': deelSchemaEntry(
		'intents.createChildAccountOnboarding',
	),
	'intents.createEorHire': deelSchemaEntry('intents.createEorHire'),
	'intents.getChildAccountOnboarding': deelSchemaEntry(
		'intents.getChildAccountOnboarding',
	),
	'intents.getChildAccountOnboardingType': deelSchemaEntry(
		'intents.getChildAccountOnboardingType',
	),
	'intents.getEorHire': deelSchemaEntry('intents.getEorHire'),
	'intents.inviteEorHireWorker': deelSchemaEntry('intents.inviteEorHireWorker'),
	'intents.list': deelSchemaEntry('intents.list'),
	'intents.runChildAccountOnboardingAction': deelSchemaEntry(
		'intents.runChildAccountOnboardingAction',
	),
	'intents.signEorHireQuote': deelSchemaEntry('intents.signEorHireQuote'),
	'invoiceAdjustments.create': deelSchemaEntry('invoiceAdjustments.create'),
	'invoiceAdjustments.delete': deelSchemaEntry('invoiceAdjustments.delete'),
	'invoiceAdjustments.downloadAttachment': deelSchemaEntry(
		'invoiceAdjustments.downloadAttachment',
	),
	'invoiceAdjustments.get': deelSchemaEntry('invoiceAdjustments.get'),
	'invoiceAdjustments.list': deelSchemaEntry('invoiceAdjustments.list'),
	'invoiceAdjustments.listForContract': deelSchemaEntry(
		'invoiceAdjustments.listForContract',
	),
	'invoiceAdjustments.review': deelSchemaEntry('invoiceAdjustments.review'),
	'invoiceAdjustments.update': deelSchemaEntry('invoiceAdjustments.update'),
	'invoices.download': deelSchemaEntry('invoices.download'),
	'invoices.get': deelSchemaEntry('invoices.get'),
	'invoices.list': deelSchemaEntry('invoices.list'),
	'invoices.listDeel': deelSchemaEntry('invoices.listDeel'),
	'itAssets.get': deelSchemaEntry('itAssets.get'),
	'itAssets.list': deelSchemaEntry('itAssets.list'),
	'itOrders.get': deelSchemaEntry('itOrders.get'),
	'itOrders.list': deelSchemaEntry('itOrders.list'),
	'itPolicies.list': deelSchemaEntry('itPolicies.list'),
	'itServiceRequests.cancelItem': deelSchemaEntry(
		'itServiceRequests.cancelItem',
	),
	'jobRequests.list': deelSchemaEntry('jobRequests.list'),
	'knowledgeHub.getCountryGuide': deelSchemaEntry(
		'knowledgeHub.getCountryGuide',
	),
	'legalEntities.create': deelSchemaEntry('legalEntities.create'),
	'legalEntities.delete': deelSchemaEntry('legalEntities.delete'),
	'legalEntities.get': deelSchemaEntry('legalEntities.get'),
	'legalEntities.getCountryFields': deelSchemaEntry(
		'legalEntities.getCountryFields',
	),
	'legalEntities.list': deelSchemaEntry('legalEntities.list'),
	'legalEntities.listPayrollCycles': deelSchemaEntry(
		'legalEntities.listPayrollCycles',
	),
	'legalEntities.update': deelSchemaEntry('legalEntities.update'),
	'legalEntities.updateEmployeeAppAccess': deelSchemaEntry(
		'legalEntities.updateEmployeeAppAccess',
	),
	'lookups.list': deelSchemaEntry('lookups.list'),
	'lookups.listCountries': deelSchemaEntry('lookups.listCountries'),
	'lookups.listCurrencies': deelSchemaEntry('lookups.listCurrencies'),
	'lookups.listJobTitles': deelSchemaEntry('lookups.listJobTitles'),
	'lookups.listSeniorities': deelSchemaEntry('lookups.listSeniorities'),
	'lookups.listTimeOffTypes': deelSchemaEntry('lookups.listTimeOffTypes'),
	'managers.list': deelSchemaEntry('managers.list'),
	'milestones.create': deelSchemaEntry('milestones.create'),
	'milestones.delete': deelSchemaEntry('milestones.delete'),
	'milestones.get': deelSchemaEntry('milestones.get'),
	'milestones.list': deelSchemaEntry('milestones.list'),
	'offCyclePayments.create': deelSchemaEntry('offCyclePayments.create'),
	'offCyclePayments.get': deelSchemaEntry('offCyclePayments.get'),
	'offCyclePayments.list': deelSchemaEntry('offCyclePayments.list'),
	'offboarding.get': deelSchemaEntry('offboarding.get'),
	'offboarding.getForProfile': deelSchemaEntry('offboarding.getForProfile'),
	'offboarding.list': deelSchemaEntry('offboarding.list'),
	'onDemandPayrolls.attachEntries': deelSchemaEntry(
		'onDemandPayrolls.attachEntries',
	),
	'onDemandPayrolls.cancel': deelSchemaEntry('onDemandPayrolls.cancel'),
	'onDemandPayrolls.create': deelSchemaEntry('onDemandPayrolls.create'),
	'onDemandPayrolls.detachEntries': deelSchemaEntry(
		'onDemandPayrolls.detachEntries',
	),
	'onDemandPayrolls.getCurrent': deelSchemaEntry('onDemandPayrolls.getCurrent'),
	'onDemandPayrolls.listEntries': deelSchemaEntry(
		'onDemandPayrolls.listEntries',
	),
	'onDemandPayrolls.submit': deelSchemaEntry('onDemandPayrolls.submit'),
	'onboarding.get': deelSchemaEntry('onboarding.get'),
	'onboarding.getForProfile': deelSchemaEntry('onboarding.getForProfile'),
	'onboarding.list': deelSchemaEntry('onboarding.list'),
	'orgStructures.create': deelSchemaEntry('orgStructures.create'),
	'orgStructures.delete': deelSchemaEntry('orgStructures.delete'),
	'orgStructures.deleteByExternalId': deelSchemaEntry(
		'orgStructures.deleteByExternalId',
	),
	'orgStructures.get': deelSchemaEntry('orgStructures.get'),
	'orgStructures.getByExternalId': deelSchemaEntry(
		'orgStructures.getByExternalId',
	),
	'orgStructures.list': deelSchemaEntry('orgStructures.list'),
	'orgStructures.update': deelSchemaEntry('orgStructures.update'),
	'orgStructures.updateByExternalId': deelSchemaEntry(
		'orgStructures.updateByExternalId',
	),
	'organizations.get': deelSchemaEntry('organizations.get'),
	'organizations.listRoles': deelSchemaEntry('organizations.listRoles'),
	'organizations.listTasks': deelSchemaEntry('organizations.listTasks'),
	'organizations.listTeams': deelSchemaEntry('organizations.listTeams'),
	'organizations.listWorkingLocations': deelSchemaEntry(
		'organizations.listWorkingLocations',
	),
	'payments.getBreakdown': deelSchemaEntry('payments.getBreakdown'),
	'payments.getStatement': deelSchemaEntry('payments.getStatement'),
	'payments.list': deelSchemaEntry('payments.list'),
	'payments.payStatement': deelSchemaEntry('payments.payStatement'),
	'payouts.getBankTransferRequirements': deelSchemaEntry(
		'payouts.getBankTransferRequirements',
	),
	'payrollGroups.create': deelSchemaEntry('payrollGroups.create'),
	'payrollGroups.list': deelSchemaEntry('payrollGroups.list'),
	'payrollMigrationImports.create': deelSchemaEntry(
		'payrollMigrationImports.create',
	),
	'payrollMigrationImports.get': deelSchemaEntry('payrollMigrationImports.get'),
	'payrollMigrationImports.list': deelSchemaEntry(
		'payrollMigrationImports.list',
	),
	'payrollMigrationImports.submit': deelSchemaEntry(
		'payrollMigrationImports.submit',
	),
	'payrollReports.downloadGrossToNet': deelSchemaEntry(
		'payrollReports.downloadGrossToNet',
	),
	'payrollReports.getCycleGrossToNet': deelSchemaEntry(
		'payrollReports.getCycleGrossToNet',
	),
	'payrollReports.getCycleTotals': deelSchemaEntry(
		'payrollReports.getCycleTotals',
	),
	'payrollReports.getGrossToNet': deelSchemaEntry(
		'payrollReports.getGrossToNet',
	),
	'payrollReports.list': deelSchemaEntry('payrollReports.list'),
	'people.createDirectEmployee': deelSchemaEntry('people.createDirectEmployee'),
	'people.createWithoutContract': deelSchemaEntry(
		'people.createWithoutContract',
	),
	'people.get': deelSchemaEntry('people.get'),
	'people.getMe': deelSchemaEntry('people.getMe'),
	'people.getPersonal': deelSchemaEntry('people.getPersonal'),
	'people.getPersonalByExternalId': deelSchemaEntry(
		'people.getPersonalByExternalId',
	),
	'people.list': deelSchemaEntry('people.list'),
	'people.listBanks': deelSchemaEntry('people.listBanks'),
	'people.setDepartment': deelSchemaEntry('people.setDepartment'),
	'people.setWorkingLocation': deelSchemaEntry('people.setWorkingLocation'),
	'people.updatePersonal': deelSchemaEntry('people.updatePersonal'),
	'people.updatePersonalByExternalId': deelSchemaEntry(
		'people.updatePersonalByExternalId',
	),
	'peopleCustomFields.deleteForPerson': deelSchemaEntry(
		'peopleCustomFields.deleteForPerson',
	),
	'peopleCustomFields.get': deelSchemaEntry('peopleCustomFields.get'),
	'peopleCustomFields.list': deelSchemaEntry('peopleCustomFields.list'),
	'peopleCustomFields.listForPerson': deelSchemaEntry(
		'peopleCustomFields.listForPerson',
	),
	'peopleCustomFields.setForPerson': deelSchemaEntry(
		'peopleCustomFields.setForPerson',
	),
	'positions.applyChanges': deelSchemaEntry('positions.applyChanges'),
	'positions.listForProfile': deelSchemaEntry('positions.listForProfile'),
	'refundStatements.getBreakdown': deelSchemaEntry(
		'refundStatements.getBreakdown',
	),
	'refundStatements.list': deelSchemaEntry('refundStatements.list'),
	'registrationDocuments.addFiles': deelSchemaEntry(
		'registrationDocuments.addFiles',
	),
	'registrationDocuments.delete': deelSchemaEntry(
		'registrationDocuments.delete',
	),
	'registrationDocuments.deleteFiles': deelSchemaEntry(
		'registrationDocuments.deleteFiles',
	),
	'registrationDocuments.downloadFile': deelSchemaEntry(
		'registrationDocuments.downloadFile',
	),
	'registrationDocuments.downloadTemplate': deelSchemaEntry(
		'registrationDocuments.downloadTemplate',
	),
	'registrationDocuments.get': deelSchemaEntry('registrationDocuments.get'),
	'registrationDocuments.list': deelSchemaEntry('registrationDocuments.list'),
	'registrationDocuments.listForOrganization': deelSchemaEntry(
		'registrationDocuments.listForOrganization',
	),
	'registrationDocuments.replaceFiles': deelSchemaEntry(
		'registrationDocuments.replaceFiles',
	),
	'registrationDocuments.submit': deelSchemaEntry(
		'registrationDocuments.submit',
	),
	'scopesOfWork.list': deelSchemaEntry('scopesOfWork.list'),
	'screenings.getAml': deelSchemaEntry('screenings.getAml'),
	'screenings.getKyc': deelSchemaEntry('screenings.getKyc'),
	'screenings.getVerificationMethod': deelSchemaEntry(
		'screenings.getVerificationMethod',
	),
	'secureVault.createFolder': deelSchemaEntry('secureVault.createFolder'),
	'secureVault.deleteFile': deelSchemaEntry('secureVault.deleteFile'),
	'secureVault.deleteFolder': deelSchemaEntry('secureVault.deleteFolder'),
	'secureVault.getFolder': deelSchemaEntry('secureVault.getFolder'),
	'secureVault.listFolderItems': deelSchemaEntry('secureVault.listFolderItems'),
	'secureVault.listItems': deelSchemaEntry('secureVault.listItems'),
	'secureVault.updateFolder': deelSchemaEntry('secureVault.updateFolder'),
	'secureVault.uploadFiles': deelSchemaEntry('secureVault.uploadFiles'),
	'secureVault.uploadFilesToFolder': deelSchemaEntry(
		'secureVault.uploadFilesToFolder',
	),
	'shiftRates.create': deelSchemaEntry('shiftRates.create'),
	'shiftRates.delete': deelSchemaEntry('shiftRates.delete'),
	'shiftRates.get': deelSchemaEntry('shiftRates.get'),
	'shiftRates.list': deelSchemaEntry('shiftRates.list'),
	'shiftRates.update': deelSchemaEntry('shiftRates.update'),
	'shifts.create': deelSchemaEntry('shifts.create'),
	'shifts.createRaw': deelSchemaEntry('shifts.createRaw'),
	'shifts.delete': deelSchemaEntry('shifts.delete'),
	'shifts.deleteMany': deelSchemaEntry('shifts.deleteMany'),
	'shifts.get': deelSchemaEntry('shifts.get'),
	'shifts.list': deelSchemaEntry('shifts.list'),
	'shifts.update': deelSchemaEntry('shifts.update'),
	'tasks.create': deelSchemaEntry('tasks.create'),
	'tasks.delete': deelSchemaEntry('tasks.delete'),
	'tasks.list': deelSchemaEntry('tasks.list'),
	'tasks.review': deelSchemaEntry('tasks.review'),
	'tasks.reviewMany': deelSchemaEntry('tasks.reviewMany'),
	'tasks.update': deelSchemaEntry('tasks.update'),
	'terminations.cancel': deelSchemaEntry('terminations.cancel'),
	'terminations.create': deelSchemaEntry('terminations.create'),
	'timeOffPolicies.list': deelSchemaEntry('timeOffPolicies.list'),
	'timeOffPolicies.listAssignments': deelSchemaEntry(
		'timeOffPolicies.listAssignments',
	),
	'timeOffPolicies.listForProfile': deelSchemaEntry(
		'timeOffPolicies.listForProfile',
	),
	'timeOffs.cancel': deelSchemaEntry('timeOffs.cancel'),
	'timeOffs.create': deelSchemaEntry('timeOffs.create'),
	'timeOffs.downloadAttachment': deelSchemaEntry('timeOffs.downloadAttachment'),
	'timeOffs.getEntitlements': deelSchemaEntry('timeOffs.getEntitlements'),
	'timeOffs.list': deelSchemaEntry('timeOffs.list'),
	'timeOffs.listDailies': deelSchemaEntry('timeOffs.listDailies'),
	'timeOffs.listEvents': deelSchemaEntry('timeOffs.listEvents'),
	'timeOffs.listForProfile': deelSchemaEntry('timeOffs.listForProfile'),
	'timeOffs.listValidationTemplates': deelSchemaEntry(
		'timeOffs.listValidationTemplates',
	),
	'timeOffs.review': deelSchemaEntry('timeOffs.review'),
	'timeOffs.syncFromHris': deelSchemaEntry('timeOffs.syncFromHris'),
	'timeOffs.update': deelSchemaEntry('timeOffs.update'),
	'timeOffs.validate': deelSchemaEntry('timeOffs.validate'),
	'timeTracking.listInterpretedHours': deelSchemaEntry(
		'timeTracking.listInterpretedHours',
	),
	'timeTrackingProjects.assignContracts': deelSchemaEntry(
		'timeTrackingProjects.assignContracts',
	),
	'timeTrackingProjects.create': deelSchemaEntry('timeTrackingProjects.create'),
	'timeTrackingProjects.delete': deelSchemaEntry('timeTrackingProjects.delete'),
	'timeTrackingProjects.get': deelSchemaEntry('timeTrackingProjects.get'),
	'timeTrackingProjects.list': deelSchemaEntry('timeTrackingProjects.list'),
	'timeTrackingProjects.listContracts': deelSchemaEntry(
		'timeTrackingProjects.listContracts',
	),
	'timeTrackingProjects.removeContract': deelSchemaEntry(
		'timeTrackingProjects.removeContract',
	),
	'timeTrackingProjects.update': deelSchemaEntry('timeTrackingProjects.update'),
	'timeTrackingTimesheets.downloadFile': deelSchemaEntry(
		'timeTrackingTimesheets.downloadFile',
	),
	'timeTrackingTimesheets.get': deelSchemaEntry('timeTrackingTimesheets.get'),
	'timeTrackingTimesheets.review': deelSchemaEntry(
		'timeTrackingTimesheets.review',
	),
	'timeTrackingTimesheets.upload': deelSchemaEntry(
		'timeTrackingTimesheets.upload',
	),
	'timesheetPresets.create': deelSchemaEntry('timesheetPresets.create'),
	'timesheetPresets.createRoot': deelSchemaEntry('timesheetPresets.createRoot'),
	'timesheetPresets.delete': deelSchemaEntry('timesheetPresets.delete'),
	'timesheetPresets.get': deelSchemaEntry('timesheetPresets.get'),
	'timesheetPresets.getRoot': deelSchemaEntry('timesheetPresets.getRoot'),
	'timesheetPresets.listForContract': deelSchemaEntry(
		'timesheetPresets.listForContract',
	),
	'timesheetPresets.listRoot': deelSchemaEntry('timesheetPresets.listRoot'),
	'timesheetPresets.update': deelSchemaEntry('timesheetPresets.update'),
	'timesheets.create': deelSchemaEntry('timesheets.create'),
	'timesheets.delete': deelSchemaEntry('timesheets.delete'),
	'timesheets.downloadAttachment': deelSchemaEntry(
		'timesheets.downloadAttachment',
	),
	'timesheets.get': deelSchemaEntry('timesheets.get'),
	'timesheets.list': deelSchemaEntry('timesheets.list'),
	'timesheets.listForContract': deelSchemaEntry('timesheets.listForContract'),
	'timesheets.review': deelSchemaEntry('timesheets.review'),
	'timesheets.reviewMany': deelSchemaEntry('timesheets.reviewMany'),
	'timesheets.update': deelSchemaEntry('timesheets.update'),
	'users.get': deelSchemaEntry('users.get'),
	'users.list': deelSchemaEntry('users.list'),
	'vendorBills.create': deelSchemaEntry('vendorBills.create'),
	'vendorBills.uploadAttachment': deelSchemaEntry(
		'vendorBills.uploadAttachment',
	),
	'webhooks.create': deelSchemaEntry('webhooks.create'),
	'webhooks.delete': deelSchemaEntry('webhooks.delete'),
	'webhooks.get': deelSchemaEntry('webhooks.get'),
	'webhooks.list': deelSchemaEntry('webhooks.list'),
	'webhooks.listEventTypes': deelSchemaEntry('webhooks.listEventTypes'),
	'webhooks.update': deelSchemaEntry('webhooks.update'),
	'workStatementPaymentPolicies.create': deelSchemaEntry(
		'workStatementPaymentPolicies.create',
	),
	'workStatementPaymentPolicies.list': deelSchemaEntry(
		'workStatementPaymentPolicies.list',
	),
	'workerRelationTypes.create': deelSchemaEntry('workerRelationTypes.create'),
	'workerRelationTypes.delete': deelSchemaEntry('workerRelationTypes.delete'),
	'workerRelationTypes.deleteByExternalId': deelSchemaEntry(
		'workerRelationTypes.deleteByExternalId',
	),
	'workerRelationTypes.list': deelSchemaEntry('workerRelationTypes.list'),
	'workerRelationTypes.update': deelSchemaEntry('workerRelationTypes.update'),
	'workerRelationTypes.updateByExternalId': deelSchemaEntry(
		'workerRelationTypes.updateByExternalId',
	),
	'workerRelations.create': deelSchemaEntry('workerRelations.create'),
	'workerRelations.createByExternalId': deelSchemaEntry(
		'workerRelations.createByExternalId',
	),
	'workerRelations.delete': deelSchemaEntry('workerRelations.delete'),
	'workerRelations.deleteByExternalId': deelSchemaEntry(
		'workerRelations.deleteByExternalId',
	),
	'workerRelations.list': deelSchemaEntry('workerRelations.list'),
	'workerRelations.listByExternalId': deelSchemaEntry(
		'workerRelations.listByExternalId',
	),
	'workerRelations.setChild': deelSchemaEntry('workerRelations.setChild'),
	'workerRelations.setChildByExternalId': deelSchemaEntry(
		'workerRelations.setChildByExternalId',
	),
	'workerRelations.setParent': deelSchemaEntry('workerRelations.setParent'),
	'workerRelations.setParentByExternalId': deelSchemaEntry(
		'workerRelations.setParentByExternalId',
	),
} satisfies RequiredPluginEndpointSchemas<typeof deelEndpointsNested>;

export const deelEndpointMeta = {
	'adjustments.create': {
		riskLevel: 'destructive',
		description:
			'Creates an expense or another payroll adjustment (such as a bonus or a deduction) on a contract, to be paid on an upcoming payment cycle. Use this endpoint to submit an expense for reimbursement or to apply a one-off adjustment. Each one must reference a valid category from `adjustments.listCategories`, which determines its type and accounting treatment. Deel scopes: adjustments:write, worker:write.',
	},
	'adjustments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes an expense or other payroll adjustment by its id. Use this only when it should be removed outright; if it only needs correcting, use `adjustments.update` so it keeps its id. Deel scopes: adjustments:write, worker:write.',
	},
	'adjustments.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single adjustment by its id. Use it to track an adjustment after creation: approval happens inside Deel rather than over the API, so polling `status` is how a caller learns the outcome. Requires the `adjustments:read` scope. Deel scope: adjustments:read.',
	},
	'adjustments.list': {
		riskLevel: 'read',
		description:
			'Retrieves all adjustments associated with a specific contract, optionally scoped to a date range. Deel scope: adjustments:read.',
	},
	'adjustments.listCategories': {
		riskLevel: 'read',
		description:
			'Returns the available adjustment categories, optionally filtered by contract type or by a single contract. Send contract_id to get the categories available for that contract; contract_types is ignored when contract_id is sent. Category IDs returned here are required when creating adjustments and define the type and accounting treatment applied. Deel scope: adjustments:read.',
	},
	'adjustments.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing expense or other payroll adjustment identified by its id. Use it when one that has already been created needs correcting, such as a wrong amount, date, category or receipt, so the record keeps its id instead of being deleted with `adjustments.delete` and recreated. Applies a partial update: only fields included in the request body are modified, and omitted fields keep their current values. Deel scopes: adjustments:write, worker:write.',
	},
	'atsApplicationForms.get': {
		riskLevel: 'read',
		description:
			'Retrieves the definition of an application form, which holds the questions candidates answer when they apply to a job. Use it to interpret the form answers of an application returned by `atsApplications.get`. Deel scopes: ats:read, worker:read.',
	},
	'atsApplicationSources.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of the application sources configured in the ATS. Use it to discover the valid source slugs for the `source_slugs` filter when listing applications, and to interpret the `source_slug` returned on an application. Deel scopes: ats:read, worker:read.',
	},
	'atsApplications.addNote': {
		riskLevel: 'write',
		description:
			"Adds a note to a single application, recorded as written by the calling user. Use it to record context that applies to one job only; for a note that should stay visible across all of a candidate's applications, use `atsCandidates.addNote`. Deel scopes: ats:write, worker:write.",
	},
	'atsApplications.create': {
		riskLevel: 'write',
		description:
			'Creates an application that links an existing candidate to an existing job. Call it after creating the candidate with `atsCandidates.create`; the application can then receive notes or be moved through the stages of its interview plan. Deel scopes: ats:write, worker:write.',
	},
	'atsApplications.get': {
		riskLevel: 'read',
		description:
			'Retrieves one ATS application by application_id, including its full interview-stage timeline — when it entered and left each stage and who moved it — not just its current status. Use it to check where a candidate stands or to reconstruct how an application progressed. Deel scopes: ats:read, worker:read.',
	},
	'atsApplications.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to track where candidates sit in the hiring pipeline and to surface stalled applications that need follow-up — for instance those that entered their current stage long ago and have not advanced. The full stage-transition history can be requested per item when the current stage alone is not enough. Deel scopes: ats:read, worker:read.',
	},
	'atsApplications.moveToStage': {
		riskLevel: 'destructive',
		description:
			"Moves an application to a stage of its job's interview plan, or records a stage it already went through without changing its current stage. Use it to advance a candidate after an interview or a hiring decision; entering a stage can trigger that stage's job activities, and archiving the candidate can also send them a rejection email. Find stage ids with `atsJobs.listInterviewPlanStages`. A stage can run its job activities and archiving can email the candidate, so the call is rated destructive: with a permission policy set, it waits for approval. Deel scopes: ats:write, worker:write.",
	},
	'atsApplications.sendInterviewBookingLink': {
		riskLevel: 'destructive',
		description:
			'Emails the candidate the link to book an interview that is waiting to be scheduled, or sends it again, with a chosen email template or the one set on the interview. Interviews that ask the candidate to propose times send that link instead. Earlier links keep working, and a cancelled interview is reopened. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: ats:write, worker:write.',
	},
	'atsApplications.update': {
		riskLevel: 'write',
		description:
			'Updates an existing application. Use it to correct how the application was sourced, for example to mark it as internally sourced or as an internal referral. Deel scopes: ats:write, worker:write.',
	},
	'atsAttachments.download': {
		riskLevel: 'read',
		description:
			'Finds the file among the attachments of the candidate, offer or job activity and returns it (a CV, an offer letter). Deel answers with download links that expire; the plugin downloads the file and returns it, never the link. Deel scopes: ats:read, worker:read.',
	},
	'atsAttachments.list': {
		riskLevel: 'read',
		description:
			"Lists the files attached to an ATS candidate, offer or job activity. Use it to read back or download documents uploaded earlier; download links expire, so list the files again when one is needed later. The files' `url` (a signed link that expires within minutes) is left out of the answer; atsAttachments.download returns the file itself. Deel scopes: ats:read, worker:read.",
	},
	'atsCandidates.addNote': {
		riskLevel: 'write',
		description:
			"Adds a note to a candidate — the candidate-level counterpart to the application-notes endpoint. Use this when feedback applies to the candidate overall rather than to a single application; the note then stays visible across all of that candidate's applications. Deel scopes: ats:write, worker:write.",
	},
	'atsCandidates.create': {
		riskLevel: 'write',
		description:
			'Creates a candidate, and optionally applies them to a job and saves a note in the same request, so nothing is left half-created. To apply an existing candidate to a job use `atsApplications.create`; to change one use `atsCandidates.update`, and to add a CV to one use `atsCandidates.uploadCv`. Deel scopes: ats:write, worker:write.',
	},
	'atsCandidates.get': {
		riskLevel: 'read',
		description:
			'Retrieve the complete detail for a single candidate in one call rather than fetching each part separately. The applications included are limited to the jobs the authenticated caller is permitted to see, so the set returned can vary by caller. Deel scopes: ats:read, worker:read.',
	},
	'atsCandidates.list': {
		riskLevel: 'read',
		description:
			'Lists the candidates of the organization that the caller may see. Use it to find a candidate before reading or updating them, or to keep an external system in sync by fetching only the candidates changed since its last run. Deel scopes: ats:read, worker:read.',
	},
	'atsCandidates.setTags': {
		riskLevel: 'destructive',
		description:
			"Replaces the full set of tags on a candidate, removing any tag that is not sent. Use it to sync a candidate's labels from another system after finding tag ids with `atsTags.list` or creating them with `atsTags.setBulk`. This action is reversible: removed tags can be set again with this same endpoint. The call replaces every tag on the candidate, so it is rated destructive: with a permission policy set, it waits for approval. Deel scopes: ats:write, worker:write.",
	},
	'atsCandidates.update': {
		riskLevel: 'write',
		description:
			"Updates an existing candidate and leaves any detail that is not sent unchanged. Use it to keep a candidate's profile current or to correct how they were sourced, for example to mark them as sourced internally. Deel scopes: ats:write, worker:write.",
	},
	'atsCandidates.uploadCv': {
		riskLevel: 'write',
		description:
			"Upload a CV file for an existing candidate. Use this endpoint after creating a candidate to attach their resume or CV document. This stores the file as the candidate's primary CV attachment for later retrieval and processing. Deel scopes: ats:write, worker:write.",
	},
	'atsDepartments.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of all departments configured in the organization's ATS. Use it to resolve the department IDs accepted by the `department_ids` filter when listing jobs and by job creation, and page through results with the `cursor` and `limit` query parameters. Deel scopes: ats:read, worker:read.",
	},
	'atsEmailTemplates.list': {
		riskLevel: 'read',
		description:
			'Lists the published email templates of the organization. Use it to see which templates exist, or to keep a local copy in sync by fetching only those updated since your last check. Drafts and archived templates are not included. Deel scopes: ats:read, worker:read.',
	},
	'atsEmploymentTypes.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of employment types available in the organization's ATS. Use it to resolve the employment type IDs required when creating a job and accepted by the `employment_type_ids` filter when listing jobs. Deel scopes: ats:read, worker:read.",
	},
	'atsFeedbacks.list': {
		riskLevel: 'read',
		description:
			'Lists interview feedback across the candidates and jobs of the organization. Use it to follow up on hiring decisions, for example to see which reviewers still owe feedback or what they recommended, without reading each application one by one. Deel scopes: ats:read, worker:read.',
	},
	'atsHiringMembers.list': {
		riskLevel: 'read',
		description:
			'Returns all hiring members (everyone holding a job role) configured in the organization, to support assigning screening tasks, scheduling interviews, and configuring hiring workflows. Deel scopes: ats:read, worker:read.',
	},
	'atsInterviews.list': {
		riskLevel: 'read',
		description:
			'Lists interviews for review, including who interviewed and whether each took place or was cancelled. By default each application contributes only the interviews of the stage it is in now; filter by applications or interview stages to also get interviews from stages it has already passed. Results are limited to interviews the caller may see. Deel scopes: ats:read, worker:read.',
	},
	'atsJobBoards.list': {
		riskLevel: 'read',
		description:
			'Retrieves job boards configured on ATS for an organization. Use this to list available boards (internal, external, or LinkedIn) before selecting one for job postings or career-page configuration. Deel scopes: ats:read, worker:read.',
	},
	'atsJobPostings.get': {
		riskLevel: 'read',
		description:
			'Look up a specific job posting when you have its ID. Retrieves the complete posting details including publication status across all job boards, associated job information, and application form configuration. Use the list endpoint for discovery and filtering. Deel scopes: ats:read, worker:read.',
	},
	'atsJobPostings.list': {
		riskLevel: 'read',
		description:
			'List job postings across your organization, optionally filtered by job board or job ID. Omit filters to retrieve all postings; use the job-board-scoped endpoint instead for queries by board alone. Deel scopes: ats:read, worker:read.',
	},
	'atsJobPostings.listByJobBoard': {
		riskLevel: 'read',
		description:
			'Returns job postings for a specific job board, including publication status and nested job details, to monitor active postings on that board integration. Deel scopes: ats:read, worker:read.',
	},
	'atsJobs.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new job in the ATS. Call it once the interview plan, teams, locations and employment types the job needs exist; their ids come from `atsTeams.list`, `atsLocations.list` and `atsEmploymentTypes.list`. `status` can be APPROVED or OPEN, which skips the organization's approval rule, so the call is rated destructive: with a permission policy set, it waits for approval. Deel scopes: ats:write, worker:write.",
	},
	'atsJobs.list': {
		riskLevel: 'read',
		description:
			'Lists the jobs of the organization together with every stage of their interview plans. Use it to find a job, or to look up a stage id before filtering applications or interviews by stage, since stage names are customer-defined. Deel scopes: ats:read, worker:read.',
	},
	'atsJobs.listActivities': {
		riskLevel: 'read',
		description:
			'Returns the activities (interviews, emails, evaluations, exercises, questionnaires, documents) configured on the stages of the job interview plan. Use it to find the activity ids to pass when moving an application between stages, or to spot activities that are not fully configured and block a stage move. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: ats:read, worker:read.',
	},
	'atsJobs.listInterviewPlanStages': {
		riskLevel: 'read',
		description:
			'Returns the interview plan of a job in pipeline order, with how many applications are in each stage now and how many have ever reached it. Use it to read a pipeline snapshot of the job or to find a stage before filtering `atsApplications.list` or `atsInterviews.list` by it. Counts cover only the applications the caller may see. Deel scopes: ats:read, worker:read.',
	},
	'atsLocations.list': {
		riskLevel: 'read',
		description:
			'Lists the work locations of the organization. Use it to find location ids before creating a job with `atsJobs.create` or filtering jobs by location with `atsJobs.list`. Deel scopes: ats:read, worker:read.',
	},
	'atsOffers.list': {
		riskLevel: 'read',
		description:
			'Returns all offers associated with the organization, including worker type and offer status, to support pre-onboarding and contract creation workflows. Deel scopes: ats:read, worker:read.',
	},
	'atsOpenings.list': {
		riskLevel: 'read',
		description:
			'Lists the headcount openings (requisitions), that is the positions that jobs are hiring for. Use it to review that headcount and to see which hire filled each opening. Callers with restricted access see only the openings they may view. Deel scopes: ats:read, worker:read.',
	},
	'atsReasons.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of rejection and archivation reasons, filterable by `reason_group_slug` and `subgroup_slug`; when `include_counts` is true, each reason includes a usage count. Deel scopes: ats:read, worker:read.',
	},
	'atsTags.list': {
		riskLevel: 'read',
		description:
			'Lists the candidate tags of the organization. Use it to find tag ids before setting the tags of a candidate with `atsCandidates.setTags` or filtering candidates by tag with `atsCandidates.list`. Deel scopes: ats:read, worker:read.',
	},
	'atsTags.setBulk': {
		riskLevel: 'write',
		description:
			"Use this endpoint to keep an organization's tag vocabulary consistent — create the candidate, job and opening tags a hiring workflow needs, or rename ones already in use, in one call instead of one request per tag. It returns the tag ids the tagging endpoints expect, so an importing system can reconcile its own labels with Deel's before it tags any records. Deel scopes: ats:write, worker:write.",
	},
	'atsTeams.list': {
		riskLevel: 'read',
		description:
			'Lists the active teams in the Applicant Tracking System; archived teams are included only when requested. Use it to find the team ids to filter `atsJobs.list` or `atsOpenings.list` by team. Deel scopes: ats:read, worker:read.',
	},
	'candidates.create': {
		riskLevel: 'write',
		description:
			'Creates a candidate record for contractor onboarding outside of an ATS flow. The returned record can be used in subsequent contract creation calls. Deel scope: candidates:write.',
	},
	'contractCustomFields.deleteForContract': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Clears the value of a custom field on the specified contract, identified by the custom field `id`. Use it when the value no longer applies to the contract or was set by mistake. The cleared value is deleted and cannot be restored; to give the field a value again, set it with `contractCustomFields.setForContract`. Deel scope: contracts:write.',
	},
	'contractCustomFields.get': {
		riskLevel: 'read',
		description:
			"Retrieves a single custom field definition from a contract by its `id`, returning the field's name, type, settings, placement, and description. Deel scope: contracts:read.",
	},
	'contractCustomFields.list': {
		riskLevel: 'read',
		description:
			'Returns the list of custom field definitions configured for contracts within the organization. The response includes field metadata, not specific contract field values. It provides definitions with contract placement for supported types such as text, list, multiselect, number, percentage, currency, date, and hyperlink. Deel scope: contracts:read.',
	},
	'contractCustomFields.listForContract': {
		riskLevel: 'read',
		description:
			'Returns the custom field values set on the specified contract. Use it to read the values recorded for one contract, for example to show or sync them in your own system, rather than the contract custom field definitions; `contractCustomFields.list` lists those definitions, and `contractCustomFields.get` returns one of them. Deel scope: contracts:read.',
	},
	'contractCustomFields.setForContract': {
		riskLevel: 'destructive',
		description:
			'Creates or updates custom field values on the specified contract. This is a full replacement operation — any custom field values not included in the request body will be removed. The call replaces every custom field value on the contract, so it is rated destructive: with a permission policy set, it waits for approval. Deel scope: contracts:write.',
	},
	'contractTemplates.list': {
		riskLevel: 'read',
		description:
			'Returns all contract templates available to the organization, including fixed-rate, pay-as-you-go, and milestone-based types. Template identifiers returned here can be supplied when creating new contracts. Deel scope: contracts:read.',
	},
	'contracts.amend': {
		riskLevel: 'destructive',
		description:
			'Submits an amendment to modify the details of an existing contract. If the contract is already signed or active, the amendment must be approved and re-signed before the changes take effect. For Global Payroll contracts, calling this again while an amendment is still pending updates it in place instead of creating a new one. Deel scope: contracts:write.',
	},
	'contracts.cancelInvitation': {
		riskLevel: 'destructive',
		description:
			'Removes the active signing invitation from a contract to allow a new invitation to be issued to the worker. Deel scope: contracts:write.',
	},
	'contracts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new contractor contract and returns it with its assigned `id`. After creation, invite the contractor to sign via `contracts.sendInvitation`. The contract binds the organization once both sides sign; creating it is rated destructive: with a permission policy set, it waits for approval. Deel scope: contracts:write.',
	},
	'contracts.get': {
		riskLevel: 'read',
		description:
			'Retrieves the full record of a single contract once you know its ID, typically after finding it with `contracts.list`, which returns only summaries. Optional related data can be included when you need more than the core contract details. Deel scope: contracts:read.',
	},
	'contracts.getAdditionalInfo': {
		riskLevel: 'read',
		description:
			'Returns the values a worker submitted for the country-specific additional-information fields on a contract - details local law requires before payroll can run, such as local identifiers, demographic data and emergency contacts. The field set varies per country, so it is kept out of the core contract payload: call this to mirror those values into an external HRIS or payroll system, or to check what a worker supplied during onboarding. Use `contracts.get` for the contract terms. EOR and GP. Deel scope: contracts:read.',
	},
	'contracts.getInviteLink': {
		riskLevel: 'destructive',
		description:
			'Returns a link for the invited worker to open the contract, for a client caller on a contract that has an invited worker email and no worker attached yet. Use it when you need the link itself, since `contracts.sendInvitation` delivers the invitation by email instead. The link opens the contract for the invited worker, as sending the invitation does, so this read is rated destructive: with a permission policy set, it waits for approval. Deel scope: contracts:read.',
	},
	'contracts.list': {
		riskLevel: 'read',
		description:
			'Lists contract summaries for the organization, for finding contracts that match given criteria or browsing them in bulk. Use `contracts.get` instead when you need the full details of one contract. Deel scope: contracts:read.',
	},
	'contracts.listAmendments': {
		riskLevel: 'read',
		description:
			'Returns the amendments of a contract. For Individual Contractor contracts this may include several amendments; for Global Payroll contracts it returns only the current pending amendment, if any. Deel scope: contracts:read.',
	},
	'contracts.listPaymentCycles': {
		riskLevel: 'read',
		description:
			'Retrieves only the payment cycles of a contract, without the rest of the contract record. Use it to find out when each cycle falls due and whether it has been completed. Deel scope: contracts:read.',
	},
	'contracts.listTerminationReasons': {
		riskLevel: 'read',
		description:
			'Retrieves the standardized list of termination reasons to present when initiating a contract termination. Deel scope: contracts:read.',
	},
	'contracts.preview': {
		riskLevel: 'read',
		description:
			'Returns the rendered HTML content of an IC or EOR contract agreement for a given contract_id. If no templateId is provided, the default or currently assigned template is used. Global Payroll contract types are not supported. Deel scopes: contracts:read, worker:read.',
	},
	'contracts.sendInvitation': {
		riskLevel: 'destructive',
		description:
			'Sends a signing invitation email to a worker for the specified contract, setting their email as the expected signer. If the contract was previously rejected, resets its status back to a signing-eligible state. Can only be called if the worker has not already signed the contract. Deel scope: contracts:write.',
	},
	'contracts.setExternalId': {
		riskLevel: 'write',
		description:
			'Sets an external identifier. Link your internal reference IDs, such as employee numbers or ERP keys, to a Deel worker. The external ID must be unique and, once set, can be used as a filter when listing contracts to directly look up Deel records from an external system. Deel scope: contracts:write.',
	},
	'contracts.sign': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Signs a contract on behalf of the client (employer), advancing the contract through the hiring workflow. When the contract is awaiting the client signature, it transitions to a pending-contractor-signature state. Can also be used to sign a pending amendment on an already active contract. If a `custom_contract_file` was attached, this is an acknowledgement only — Deel never modifies the uploaded PDF. Deel scope: contracts:write.',
	},
	'contracts.uploadDocument': {
		riskLevel: 'destructive',
		description:
			'Uploads a file and attaches it as a document to the specified contract by creating an amendment with the attachment. Only supported for ongoing_time_based, milestones, payg_tasks, time_based, pay_as_you_go_time_based, and eor contract types. The upload creates an amendment, as contracts.amend does, so the call is rated destructive: with a permission policy set, it waits for approval. Deel scope: contracts:write.',
	},
	'costCenters.assignToContract': {
		riskLevel: 'write',
		description:
			'Sets how a Global Payroll (GP) employment contract is split across cost centers that already exist for its legal entity, starting from a chosen date. Use it to allocate cost centers to one contract, after reading them with `costCenters.list` or defining them with `costCenters.sync`, since neither of those allocates to contracts. Deel scope: contracts:write.',
	},
	'costCenters.list': {
		riskLevel: 'read',
		description:
			'Returns all cost centers associated with the specified legal_entity_id. Deel scope: legal-entity:read.',
	},
	'costCenters.sync': {
		riskLevel: 'destructive',
		description:
			"Update legal entity cost center's data to replicate the data provided on the request. Deel scope: legal-entity:write.",
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			"Returns the list of departments within the authenticated user's organization, including each department's identifier, name, and parent department where applicable. Deel scope: organizations:read.",
	},
	'employeeInfo.getTemplate': {
		riskLevel: 'read',
		description:
			'Retrieves the template describing which additional information fields must be collected for a worker on a given contract type in a given country. Use this endpoint when building or validating an onboarding form so the correct country- and contract-type-specific fields are requested before submitting employee information. Deel scope: contracts:read.',
	},
	'eorAmendments.accept': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Accepts a pending amendment on an EOR worker contract, formally approving the proposed modifications on the client's behalf. The amendment must already exist and be in a pending state before this operation can be called. Deel scope: contracts:write.",
	},
	'eorAmendments.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels a pending EOR contract amendment, voiding the request and preventing it from being reviewed or applied to the contract. Deel scope: contracts:write.',
	},
	'eorAmendments.confirm': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Confirms a draft amendment on an EOR contract and initiates the review process, routing it to Deel and the employee for acknowledgment and approval. The amendment must exist in a confirmable state prior to calling this endpoint. Deel scope: contracts:write.',
	},
	'eorAmendments.create': {
		riskLevel: 'destructive',
		description:
			'Use this to propose changes to the terms of an existing EOR contract, such as salary or dates. Creating an amendment starts an amendment flow, and the changes only take effect once the flow is accepted, confirmed and signed. Deel scope: contracts:write.',
	},
	'eorAmendments.get': {
		riskLevel: 'read',
		description:
			'Retrieves the full details of a single amendment on an EOR contract by its ID, including its current status, requested changes, effective date, and rejection context. Use it to inspect an amendment after creating, updating, or acting on it. Deel scope: contracts:read.',
	},
	'eorAmendments.getConfiguration': {
		riskLevel: 'read',
		description:
			'Use this endpoint to check which contract data points can be amended in each country before building or validating an amendment request. Countries with no stored configuration are treated as having every data point enabled. Deel scope: contracts:read.',
	},
	'eorAmendments.getEffectiveDateLimits': {
		riskLevel: 'read',
		description:
			'Returns the limits on when a specific amendment of an EOR contract can take effect. Use it to check the allowable timing for that one amendment; use `eorAmendments.getValidationSettings`, which returns the rules across all amendment data points. Deel scope: contracts:read.',
	},
	'eorAmendments.getPdf': {
		riskLevel: 'read',
		description:
			'Generates a secure, time-limited download URL for the PDF of a specific EOR contract amendment. The returned URL is valid for 15 minutes from the time of generation. Deel answers with a signed link valid for minutes; the plugin downloads the amendment PDF from it and returns the file itself, never the link. Deel scope: contracts:read.',
	},
	'eorAmendments.getValidationSettings': {
		riskLevel: 'read',
		description:
			'Returns the validation settings for all available amendment data points on an EOR contract, optionally scoped to a specific employment state. Use these settings to determine which fields are editable and what constraints apply before constructing an amendment request. Deel scope: contracts:read.',
	},
	'eorAmendments.list': {
		riskLevel: 'read',
		description:
			'Use this to review the change history of an EOR contract, or to find an amendment and check its status before you retrieve, update, accept or confirm it. Deel scope: contracts:read.',
	},
	'eorAmendments.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Applies a partial update to a specific EOR contract amendment. The amendment must be in DRAFT status; updates to amendments in any other state will be rejected. This operation overwrites existing draft data and cannot be undone. Deel scope: contracts:write.',
	},
	'eorAmendments.validate': {
		riskLevel: 'read',
		description:
			'Validates amendment data points for a given contract against any external validation rules before an amendment is submitted. This call should be made prior to creating an amendment to confirm that the proposed data points are acceptable. Deel scope: contracts:write.',
	},
	'eorContracts.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels the EOR contract identified by oid. The contract must be in an active or pending state to be eligible for cancellation. Deel scope: contracts:write.',
	},
	'eorContracts.create': {
		riskLevel: 'destructive',
		description:
			'Submits details for an Employee of Record (EOR) contract and returns a quote. Deel processes the submitted information and returns pricing, compensation, and health plan details before the contract is activated. Deel scope: contracts:write.',
	},
	'eorContracts.delayOnboarding': {
		riskLevel: 'destructive',
		description:
			'Use this before signing an EOR contract when you want to control when the employee is invited to Deel. With is_employee_onboarding_delayed set to true, Deel does not send the onboarding invite automatically once the contract is signed, so you can send it later. Set it to false to go back to the automatic invite. Only works while the contract is waiting for the client signature. Deel scope: contracts:write.',
	},
	'eorContracts.get': {
		riskLevel: 'read',
		description:
			'Returns the full detail view for an Employer of Record (EOR) contract, including sensitive compensation and employment-cost information; access requires permission to view sensitive contract data. Deel scope: contracts:read.',
	},
	'eorContracts.getDocument': {
		riskLevel: 'read',
		description:
			'Returns a specific document as a PDF for a given EOR contract. Currently only the `FRAMEWORK_AGREEMENT` document type is supported. Deel scope: contracts:read.',
	},
	'eorContracts.listBenefits': {
		riskLevel: 'read',
		description:
			"Returns the worker's EOR benefits enrolment details. For organisations set up as white-label with Deel, the response also includes a short-lived link to redirect the worker, who doesn't use the Deel app, to complete enrolment and manage their benefits. Call this endpoint again for a fresh link after it expires. Deel scopes: contracts:read, benefits:read.",
	},
	'eorContracts.listDocuments': {
		riskLevel: 'read',
		description:
			'Returns all documents associated with a specific EOR contract. Deel scope: contracts:read.',
	},
	'eorContracts.previewEmployeeAgreement': {
		riskLevel: 'read',
		description:
			'Initiates or polls for async generation of an employee agreement template PDF draft. On first call (no task_id), kicks off generation and returns a task_id with is_processing: true. Poll with ?task_id=<value> until is_processing is false, at which point url contains a signed download link valid for 15 minutes. Deel answers with a signed link valid for minutes; the plugin downloads the draft agreement PDF from it and returns the file itself, never the link. Deel scope: contracts:read.',
	},
	'eorContracts.rejectQuote': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Rejects the quote of an EOR contract so the client can cancel the hire. Rejection is only accepted while the contract is in one of `new`, `under_review`, `waiting_for_client_sign`, `waiting_for_eor_sign`, `waiting_for_employee_contract`, `waiting_for_employee_sign` or `awaiting_deposit_payment`. One exception: when the contract is `rejected` and its latest rejection was made by the EOR team, a client token can call this endpoint to confirm the cancellation, and the contract stays `rejected`. Otherwise rejection is terminal — there is no public endpoint to un-reject a contract, and a contract already in `rejected` cannot be rejected again. Deel scope: contracts:write.',
	},
	'eorContracts.signDocument': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Use this endpoint to add the client's signature and job title to an EOR contract document. Currently only the `FRAMEWORK_AGREEMENT` document type is supported. The document is fully signed only once the EOR has also signed it, and a fully signed document cannot be signed again. Deel scope: contracts:write.",
	},
	'eorContracts.update': {
		riskLevel: 'destructive',
		description:
			'Applies partial updates to mutable fields of an EOR contract, such as salary, job title, or benefits. Only fields included in the request body are modified; fields required for validation must still be present. Deel scope: contracts:write.',
	},
	'eorContracts.updateEmployeeInformation': {
		riskLevel: 'destructive',
		description:
			'Applies partial updates to employee information on an EOR contract. Only accepts documented fields — any undocumented fields will cause a validation error. Updates are permitted only when the contract has a status of `new`, `under_review`, `waiting_for_client_sign`, `waiting_for_eor_sign`, `waiting_for_employee_contract`, `waiting_for_employee_sign`, `awaiting_deposit_payment`, or `rejected`. Deel scope: contracts:write.',
	},
	'eorHiring.calculateCost': {
		riskLevel: 'read',
		description:
			'Calculates the total employment cost for an EOR arrangement in a specified country, returning a breakdown that includes employer costs, benefits, platform fees, and severance accrual.',
	},
	'eorHiring.downloadBenefitAttachment': {
		riskLevel: 'read',
		description:
			'Reads the benefits Deel offers for the hire (same inputs as eorHiring.listBenefits) and returns the provider or plan attachment with this id. Deel answers with a pre-signed link that expires within minutes; the plugin downloads the file and returns it, never the link. Deel scope: benefits:read.',
	},
	'eorHiring.getAdditionalCosts': {
		riskLevel: 'read',
		description:
			'Returns the allowances and non-statutory additional costs available for inclusion in an EOR contract quote for the specified country. Deel scope: contracts:read.',
	},
	'eorHiring.getHiringGuide': {
		riskLevel: 'read',
		description:
			'Returns country-specific hiring guide data — including salary requirements, holidays, probation terms, health insurance, and currency — for use in creating and validating EOR contract quotes. Deel scope: contracts:read.',
	},
	'eorHiring.getStartDate': {
		riskLevel: 'read',
		description:
			'Returns the earliest allowed start date for a new EOR contract quote based on the specified employment country, nationality, and visa requirements. The response also includes payroll timing parameters — `start_date_buffer`, `first_payroll_lock`, and `is_same_month_payment_country` — that govern when the contract can take effect. Deel scope: contracts:read.',
	},
	'eorHiring.listBenefits': {
		riskLevel: 'read',
		description:
			"Returns benefits available in a specific country, scoped by work visa requirement, weekly work hours, employment type, team, and legal entity. Attachment URLs in the response are short-lived pre-signed links that can expire within minutes; call this endpoint again for fresh URLs instead of storing them. The attachments' `url` (a signed link that expires within minutes) is left out of the answer; eorHiring.downloadBenefitAttachment returns the file itself. Deel scope: benefits:read.",
	},
	'eorJobScopes.list': {
		riskLevel: 'read',
		description:
			'Returns predefined and custom job scope templates available for EOR contracts, optionally filtered to templates belonging to a specific team. Deel scope: organizations:read.',
	},
	'eorJobScopes.validate': {
		riskLevel: 'read',
		description:
			'Validates a job scope description and returns any validation errors. When errors are present, the response also includes a `quote_validation_log_public_id` and pre-populated `data_for_corrected_job_scope_endpoint` to support subsequent correction. Deel scope: contracts:write.',
	},
	'eorOffboarding.get': {
		riskLevel: 'read',
		description:
			'Retrieves the offboarding request and termination details for one EOR contract. Use it to follow that contract through offboarding once a resignation or termination has been submitted; `offboarding.get` looks up termination details by tracker id instead. Deel scopes: contracts:read, worker:read.',
	},
	'eorOffboarding.getAttachment': {
		riskLevel: 'read',
		description:
			'Downloads the content of a specific attachment associated with the termination for a given contract. Deel scope: contracts:read.',
	},
	'eorOffboarding.getRequiredInformation': {
		riskLevel: 'read',
		description:
			'Returns country-specific mandatory and optional questions, and identifies required supporting documents, that must be provided when initiating the offboarding process for a contract. Deel scope: contracts:read.',
	},
	'eorOffboarding.listRestrictedDates': {
		riskLevel: 'read',
		description:
			'Returns the country-specific dates, such as weekends and public holidays, on which the offboarding of an EOR contract cannot end. Call it before choosing the desired end date for a termination or resignation request, so the date you submit is one that is available. Deel scope: contracts:read.',
	},
	'eorOffboarding.listTimeOffs': {
		riskLevel: 'read',
		description:
			'Returns the time off the employee on a contract has already taken and has scheduled, which is the time off information an offboarding request asks for. Use it while preparing an offboarding request so that information can be completed. Deel scope: contracts:read.',
	},
	'eorOffboarding.requestResignation': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Initiates a resignation request for an EOR contract. Deel scope: contracts:write.',
	},
	'eorOffboarding.reviewResignationPto': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Submits PTO details for a resignation request, triggers related notifications, and finalizes the PTO review step. Only callable when the resignation status is `AWAITING_PTO`. Deel scope: contracts:write.',
	},
	'eorOffboarding.signOff': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Submits a client sign-off decision—approval or change request—for the offboarding documents of a specific contract during the client sign-off step. Deel scope: contracts:write.',
	},
	'eorOffboarding.terminate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Initiates a termination request for an EOR contract, beginning the offboarding process for the employee associated with the specified contract_id. The response captures the desired and confirmed end dates along with any termination documents generated at the time of the request. Deel scope: contracts:write.',
	},
	'eorProjectAssignments.approve': {
		riskLevel: 'destructive',
		description:
			'Records client approval of a project assignment for an EOR contract once the client has reviewed the document, which `eorProjectAssignments.get` returns. This is the client-side approval. Deel scope: contracts:write.',
	},
	'eorProjectAssignments.get': {
		riskLevel: 'read',
		description:
			'Returns the project assignment PDF for an EOR contract pending client approval. The optional version parameter allows callers to confirm the retrieved document matches an expected version before proceeding with acceptance. Deel scope: contracts:read.',
	},
	'eorProjectAssignments.getCheckin': {
		riskLevel: 'read',
		description:
			'Returns the checkin questionnaire for a project assignment, including all sections and questions required for completion. The optional version parameter ensures the fetched questionnaire matches an expected version before it is rendered or submitted. Deel scope: contracts:read.',
	},
	'eorProjectAssignments.submitCheckin': {
		riskLevel: 'write',
		description:
			'Submits completed answers for a project assignment checkin questionnaire. All required questionnaire fields must be included; partial submissions are not accepted. Deel scopes: contracts:read, contracts:write.',
	},
	'eorWorkers.create': {
		riskLevel: 'destructive',
		description:
			'Creates an EOR worker record and returns the associated `user_id`, `profile_id`, and `hris_profile_id`. Deel scope: people:write.',
	},
	'eorWorkers.downloadPayslip': {
		riskLevel: 'read',
		description:
			'Returns a download link for a single payslip PDF of a worker on an EOR contract. Use it after `eorWorkers.listPayslips` to pick the payslip; for Global Payroll employees use `gpWorkers.downloadPayslip` instead. Callable by the worker themself or by a client. Deel answers with a signed link valid for minutes; the plugin downloads the payslip PDF from it and returns the file itself, never the link. Deel scopes: payslips:read, worker:read.',
	},
	'eorWorkers.listPayslips': {
		riskLevel: 'read',
		description:
			'Lists the payslips of a worker on an EOR contract, which is how you get the payslip ID to pass to `eorWorkers.downloadPayslip`. Use it for EOR workers; for Global Payroll employees use `gpWorkers.listPayslips` instead. Callable by the worker themself or by a client. Deel scopes: payslips:read, worker:read.',
	},
	'equity.approveExercise': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates the employer approval status for a pending equity exercise. This is a partial update — only `employer_approval` is accepted in the request body. Deel scope: contracts:write.',
	},
	'equity.createTaxEvent': {
		riskLevel: 'destructive',
		description:
			'Records an equity or token tax event, such as a vest or exercise, against a contract and adds it, pending verification, to an open monthly equity payroll cycle. Use it when reporting a tax event for a worker who is already onboarded to Equity & Token Services. Deel scope: equities:write.',
	},
	'equity.listAmortizations': {
		riskLevel: 'read',
		description:
			'Retrieves the period-by-period amortization of share-based compensation expense per equity grant in an organization, as ingested from Shareworks. Use it to build an expense recognition schedule, or to forecast the expense still to be accrued on outstanding grants. Each record reflects the most recently ingested reporting period; earlier periods are overwritten, so this is not a period history. Requires the `equities.view` permission at the organization level. Deel scope: equities:read.',
	},
	'equity.listAwards': {
		riskLevel: 'read',
		description:
			'Retrieves the equity awards an organization has granted, as ingested from Shareworks, in ascending employee_number order. Use it to reconcile what was granted to whom, with the grant quantity, price and fair market value at the grant date. This dataset identifies a grant by name and date rather than by grant number, so several records can share one employee and grant name; occurrence_index separates them. Requires the `equities.view` permission at the organization level. Deel scope: equities:read.',
	},
	'equity.listExercises': {
		riskLevel: 'read',
		description:
			'Retrieves the equity exercises recorded for an organization, as ingested from Shareworks, in ascending exercise_date order. Use it to report realised option gains into payroll and tax withholding, or to reconcile exercise activity against a cap table. Each record carries the shares exercised, the strike price paid and the fair market value at exercise, so the gain can be recomputed rather than taken on trust. Requires the `equities.view` permission at the organization level. Deel scope: equities:read.',
	},
	'equity.listExpenses': {
		riskLevel: 'read',
		description:
			'Retrieves the total share-based compensation expense recognised per equity grant in an organization, as ingested from Shareworks. Use it at period close to tie the equity expense in the ledger back to the individual grants that produced it. Each record reflects the most recently ingested reporting period; earlier periods are overwritten, so this is not a period history. Requires the `equities.view` permission at the organization level. Deel scope: equities:read.',
	},
	'equity.listGrants': {
		riskLevel: 'read',
		description:
			"Use this endpoint to sync an organization's equity grants into an external captable, payroll, or reporting system. Each grant includes its vesting events and any tax events recorded against it. Requires the `equities.view` permission at the organization level. Deel scope: equities:read.",
	},
	'equity.listOptionLedger': {
		riskLevel: 'read',
		description:
			'Retrieves the full option holder ledger for an organization, as ingested from Shareworks, in ascending employee_grant_number order. Use it as the per-grant system of record: it carries the vested, unvested, exercised, cancelled, expired and outstanding share counts for every grant, plus grant agreement and disqualification dates. Records carry direct identifiers, including a tax identifier and a home address. Requires the `equities.view` permission at the organization level. Deel scope: equities:read.',
	},
	'equity.listParticipants': {
		riskLevel: 'read',
		description:
			'Retrieves the people who hold equity in an organization, as ingested from Shareworks, in ascending employee_number order. Use it to reconcile equity participants against HRIS records, or to feed worker identity and residence data into equity tax calculations. Records carry direct identifiers, including a full Social Security Number where the source reports one. Requires the `equities.view` permission at the organization level. Deel scope: equities:read.',
	},
	'equity.listValuations': {
		riskLevel: 'read',
		description:
			'Retrieves the expense valuation inputs for each equity grant in an organization, as ingested from Shareworks, in ascending employee_grant_number order. Use it to reproduce or audit a grant expense figure: it carries the valuation model, amortization method, fair value per share, forfeiture rate, and the volatility, expected life, risk-free rate and dividend yield assumptions behind them. Requires the `equities.view` permission at the organization level. Deel scope: equities:read.',
	},
	'equity.requestExercise': {
		riskLevel: 'destructive',
		description:
			'Submits a new equity exercise request, associating the specified option grant and stakeholder details with a worker. The request is created in a pending state; employer approval is handled as a separate operation. Deel scope: contracts:write.',
	},
	'files.getStatus': {
		riskLevel: 'read',
		description:
			'Poll the status of a file registered via the upload endpoint. Call this after uploading to check whether the file has cleared virus scanning: pending means the scan is still running, ready means it can be claimed, and failed means the upload was rejected. Deel scopes: files:read, worker:read.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Register an upload and receive presigned S3 upload target(s) plus a file handle (file_id and one_time_secret). Use the returned upload target(s) to send the file directly, then pass the file handle to domain endpoints to claim ownership once the upload completes. The plugin registers the file and uploads it to the storage target Deel answers with, in one call, and returns the file handle (`file_id` and `one_time_secret`) that adjustments, payroll migration imports, registration documents and the secure vault take. Deel scans the file first: check files.getStatus until it reads `ready`. Deel scopes: files:write, worker:write.',
	},
	'forms.getEorContractForm': {
		riskLevel: 'read',
		description:
			'Returns the country-specific form definition for creating an EOR contract, including its fields, validation rules, and conditional logic, which vary because employment requirements differ by country. Supply the optional `state` parameter for countries that require a province/state to be specified. Deel scope: forms:read.',
	},
	'forms.getEorWorkerFields': {
		riskLevel: 'read',
		description:
			'Retrieves the additional form fields required when onboarding EOR workers in the specified country. Deel scope: forms:read.',
	},
	'forms.getGpWorkerFields': {
		riskLevel: 'read',
		description:
			'Retrieves the country-specific additional fields a Global Payroll worker must provide to stay compliant with local regulations. Call this before creating a GP contract, so you know which fields to include and whether each is required. Deel scope: forms:read.',
	},
	'forms.listEorContractForms': {
		riskLevel: 'read',
		description:
			'Retrieves paginated, versioned form definitions for creating EOR contracts across one or more specified countries. Always use the latest effective version from the response and handle pagination; this endpoint is not intended for reading or updating existing contracts. Deel scope: forms:read.',
	},
	'gpContracts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Global Payroll contract. Country-specific fields required in the request body vary by country and must be retrieved in advance from `forms.getGpWorkerFields`. Returns the created contract including its unique `id`. Deel scope: contracts:write.',
	},
	'gpContracts.getBankGuide': {
		riskLevel: 'read',
		description:
			"Call this endpoint before rendering a contract's bank account form, to determine which fields must be shown as required for that country. Deel scope: people:read.",
	},
	'gpContracts.listBanks': {
		riskLevel: 'read',
		description:
			"Retrieves the bank accounts configured for a specific contract, including how each account's share of the salary is split via funds_distribution — use this when a worker has multiple accounts under one contract to see how pay is being distributed across them. Deel scope: people:read.",
	},
	'gpContracts.updateEmploymentType': {
		riskLevel: 'destructive',
		description:
			'Changes the employment type of a Global Payroll contract (full-time, part-time or on leave) together with the share of full-time hours the worker is on, taking effect from a date you choose. Use it when a worker changes working pattern. Deel scope: contracts:write.',
	},
	'gpWorkers.addAdditionalInformation': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to provide the country-specific additional information a Global Payroll worker contract needs before payroll can run, typically right after the contract is created, for example tax identifiers, marital status or bank-related declarations. Send the values under `data`, keyed by the additional-information fields defined for the contract country (see `forms.getGpWorkerFields`). For fields the organization has configured as effective-dated, supply a date in `effective_dates` (`YYYY-MM-DD`) when setting a new value: today or a past date applies immediately, a future date schedules the change. Unchanged values and clears need no date. Deel scope: people:write.',
	},
	'gpWorkers.downloadPayslip': {
		riskLevel: 'read',
		description:
			'Returns a pre-signed download URL for a specific Global Payroll (GP) employee payslip PDF. Use this after calling Retrieve employee payslips to obtain the payslipId. Requires the worker id (UUID) and the payslipId from the list response. The returned URL is temporary and should be used promptly to download the file. Supports only GP contract types. Deel answers with a signed link valid for minutes; the plugin downloads the payslip PDF from it and returns the file itself, never the link. Deel scopes: payslips:read, worker:read.',
	},
	'gpWorkers.getBankGuide': {
		riskLevel: 'read',
		description:
			"Returns the country-specific field requirements for a worker's bank account form, which determines the fields required when adding a bank account. Deel scope: people:read.",
	},
	'gpWorkers.listBanks': {
		riskLevel: 'read',
		description:
			'Returns the bank accounts of a worker across all Global Payroll contracts of that worker that have not been terminated. Use it when you start from the worker rather than a specific contract; to see the accounts of one contract only, use `gpContracts.listBanks` instead. Use the result to show the worker where their salary is paid, or to find the `bank_id` to update. Deel scope: people:read.',
	},
	'gpWorkers.listPayslips': {
		riskLevel: 'read',
		description:
			"Returns the payslip history for a GP employee, including each payslip's date range and status. Restricted to GP contract types. Each payslip in the response includes an `id` required by the payslip download endpoint. Deel scopes: payslips:read, worker:read.",
	},
	'gpWorkers.terminate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Initiates the termination process for a Global Payroll worker. A successful response confirms the request was accepted and the process has begun, but does not indicate that termination is complete. Deel scope: global-payroll:write.',
	},
	'gpWorkers.updateAdditionalInformation': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to correct or change country-specific additional information already held on a Global Payroll worker contract, for example after the worker reports a new marital status or a tax identifier changes. Only the fields sent under `data` are modified; everything else is left untouched. Field keys must belong to the additional-information fields defined for the contract country (see `forms.getGpWorkerFields`). Deel scope: people:write.',
	},
	'gpWorkers.updateAddress': {
		riskLevel: 'destructive',
		description:
			'Partially updates the address on record for the GP employee. Deel scope: people:write.',
	},
	'gpWorkers.updateCompensation': {
		riskLevel: 'destructive',
		description:
			'Updates the compensation for the GP employee and returns the complete compensation history including the applied change. Deel scope: people:write.',
	},
	'gpWorkers.updateEmployeeInformation': {
		riskLevel: 'destructive',
		description:
			'Updates the employee number recorded for a Global Payroll worker. Use it when only the employee number needs to change; to change the home address, use `gpWorkers.updateAddress`, and to change the country-specific contract details of the worker, use `gpWorkers.updateAdditionalInformation`. Deel scope: people:write.',
	},
	'gpWorkers.updatePtoPolicy': {
		riskLevel: 'destructive',
		description:
			'Applies a partial update to the PTO policy assigned to a Global Payroll worker. Only fields included in the request body are modified; omitted fields retain their current values. Deel scope: people:write.',
	},
	'groups.clone': {
		riskLevel: 'write',
		description:
			'Creates a new group by copying the structure and settings of an existing group. The cloned group is independent of the source after creation. Deel scope: groups:write.',
	},
	'groups.create': {
		riskLevel: 'write',
		description:
			'Creates a new group in the organization. Use it when the group does not exist yet and its name is not already taken by another group in the organization; to change an existing group use `groups.update`, and to see which groups already exist use `groups.list`. Deel scopes: groups:read, groups:write.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft-deletes a group by archiving it. The group is not permanently removed and the response includes the `archived_at` timestamp reflecting when the archive occurred. Deel scope: groups:write.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Lists the groups available to the caller, including archived ones by default; set the `include_archived_groups` query parameter to false to exclude them. Use it for full group details; use `organizations.listTeams` when you only need a lightweight list. Deel scope: groups:read.',
	},
	'groups.update': {
		riskLevel: 'write',
		description:
			"Applies a partial update to an existing group's details. Only fields included in the request body are modified; omitted fields retain their current values. Deel scopes: groups:read, groups:write.",
	},
	'hrxDocuments.download': {
		riskLevel: 'read',
		description:
			'Generates a pre-signed URL for downloading a specific HRX document as a PDF associated with an EOR contract. The URL expires 15 minutes after generation. Deel answers with a signed link valid for minutes; the plugin downloads the document PDF from it and returns the file itself, never the link. Deel scopes: contracts:read, worker:read.',
	},
	'hrxDocuments.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of HRX documents shared with an employee under a specific EOR contract. Deel scopes: worker:read, contracts:read.',
	},
	'icInvoicingTaxes.create': {
		riskLevel: 'destructive',
		description:
			'Adds a tax not yet set on an in-progress independent contractor contract so its invoices include it; to change a tax already set, use `icInvoicingTaxes.update` instead. Adding it invalidates the invoices of the affected payment cycles: the active cycle for VAT, or every active, overdue and awaiting-payment cycle for withholding tax. Withholding tax needs a non-shielded contract in a client country that supports it. VAT can be added on top of the amounts or included in them. Deel scope: invoice-adjustments:write.',
	},
	'icInvoicingTaxes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Permanently removes the specified `tax_type` from the contract's invoicing tax configuration; this action is irreversible and takes effect on future invoices. Deel scope: invoice-adjustments:write.",
	},
	'icInvoicingTaxes.list': {
		riskLevel: 'read',
		description:
			'Retrieves the withholding tax and VAT currently applied to an in-progress independent contractor contract, so a caller can check what is in effect before creating, updating or deleting a tax. VAT reflects only the active payment cycle. A tax type that has not been set comes back empty. VAT also says whether it is added on top of the amounts or already included in them. Deel scope: invoice-adjustments:read.',
	},
	'icInvoicingTaxes.update': {
		riskLevel: 'destructive',
		description:
			"Changes a tax that is already set on an in-progress independent contractor contract, for example its percentage or, for VAT, whether it is added on top or included, so the contractor's invoices reflect it; to set a tax for the first time, use `icInvoicingTaxes.create` instead. Saving the change invalidates the existing invoices of the affected payment cycles: the active cycle for VAT, or every active, overdue and awaiting-payment cycle for withholding tax. Deel scope: invoice-adjustments:write.",
	},
	'immigration.createCase': {
		riskLevel: 'destructive',
		description:
			'Creates a new immigration case for a worker. The appropriate visa type must be determined before calling this endpoint. Deel scope: immigration:write.',
	},
	'immigration.downloadRightToWorkDocument': {
		riskLevel: 'read',
		description:
			"Reads the case's right to work document and returns one of its files. Deel answers with a short-lived download link; the plugin downloads the file from it and returns the file, never the link. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: immigration:read, worker:read.",
	},
	'immigration.downloadWorkerDocument': {
		riskLevel: 'read',
		description:
			"Reads the worker's immigration documents and returns one file of the identity or right to work document. Deel answers with short-lived download links; the plugin downloads the file and returns it, never the link. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: immigration:read, worker:read.",
	},
	'immigration.getBusinessVisaRequirements': {
		riskLevel: 'read',
		description:
			'Assesses whether a planned business trip needs a business visa and which visa type applies, so you can decide whether to create a business visa case with `immigration.createCase`. Use it for business travel to check the business visa rules. Deel scope: immigration:read.',
	},
	'immigration.getCase': {
		riskLevel: 'read',
		description:
			'Retrieves one immigration case of the calling organization to check its status and progress, using a case id returned by `immigration.createCase` or `immigration.listCases`. Use it when acting for the organization. Deel scope: immigration:read.',
	},
	'immigration.getRightToWorkDocument': {
		riskLevel: 'read',
		description:
			"Retrieves the right to work requirement of a case. Use it to find which document to upload, or to read the approved document. The document's `download_link` (a signed link that expires within minutes) is left out of the answer; immigration.downloadRightToWorkDocument returns the file itself. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: immigration:read, worker:read.",
	},
	'immigration.listCases': {
		riskLevel: 'read',
		description:
			"Use this endpoint to track the progress of your organization's immigration cases and identify ones that need attention, such as those currently on hold. Deel scope: immigration:read.",
	},
	'immigration.listNotes': {
		riskLevel: 'read',
		description:
			'Retrieves the notes Deel shared on a case, most recent first, including notes shared only with your organization. Notes written by your organization or the worker are not returned. Use it to read the updates on a case you found in the case list. Deel scope: immigration:read.',
	},
	'immigration.listVisaTypes': {
		riskLevel: 'read',
		description:
			'Returns the visa types supported for immigration processing in a country, identified by its Alpha-2 country code. Deel scope: immigration:read.',
	},
	'immigration.listWorkerDocuments': {
		riskLevel: 'read',
		description:
			"Retrieves the current right to work document and the latest identity document of a worker. Use it to check whether a worker can work and when their documents expire. It is not tied to a case. The documents' `download_link` (a signed link that expires within minutes) is left out of the answer; immigration.downloadWorkerDocument returns the file itself. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: immigration:read, worker:read.",
	},
	'immigration.uploadRightToWorkDocument': {
		riskLevel: 'write',
		description:
			'Uploads the files of the right to work document Deel asked for on a case, which then goes into review. Use it when the right to work document Deel asked for is still waiting for an upload. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: immigration:write, worker:write.',
	},
	'industries.list': {
		riskLevel: 'read',
		description:
			'Lists NAICS industry subcategories along with the name of each parent category. Use it to find the industry classification to attach when creating or editing a legal entity with `legalEntities.create` or `legalEntities.update`. Deel scope: legal-entity:read.',
	},
	'intents.cancelChildAccountOnboarding': {
		riskLevel: 'destructive',
		description:
			'Cancels an intent that has not succeeded. The signer link stops working and the intent stays readable with status CANCELED. Canceling a canceled intent returns it unchanged. Answers 404 while the feature is not open to your organization. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: organizations:write.',
	},
	'intents.createChildAccountOnboarding': {
		riskLevel: 'destructive',
		description:
			'Opens the intent that sets up the payment method of a Child Account. Name the Child Account and the person who signs for it. The answer lists the steps that are due. A Child Account has one open intent at a time. A repeat with the same Idempotency-Key and body returns the first intent. When version 2 (client onboarding) is open to your organization, send `billing_model`; `payment_method` is then optional, and the intent walks the Child Account to ready to hire. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: organizations:write.',
	},
	'intents.createEorHire': {
		riskLevel: 'destructive',
		description:
			'Start an EOR hire and get its intent in one call. The body goes to `eorContracts.create` unchanged and with your token, so it takes the same fields and gets the same checks. The response is the new hire’s intent, which says what comes next. Equivalent to `eorContracts.create` followed by `intents.getEorHire`. Send a new Idempotency-Key when you change the body. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: contracts:write, contracts:read.',
	},
	'intents.getChildAccountOnboarding': {
		riskLevel: 'read',
		description:
			'Returns a Child Account onboarding intent that your organization opened, with its status, the steps still due and the next calls to make. Use it after opening the intent to check how far the onboarding has progressed and what to do next. With include=steps the answer also lists every step with its status. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: organizations:read.',
	},
	'intents.getChildAccountOnboardingType': {
		riskLevel: 'read',
		description:
			'Returns the definition of the Child Account onboarding intent type. Use it before opening an intent to learn what the onboarding involves, which steps a person must complete by hand and which steps the partner can do through the API. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: organizations:read.',
	},
	'intents.getEorHire': {
		riskLevel: 'read',
		description:
			'Read where an EOR hire stands and what comes next, without learning the order of calls yourself. The intent returns the hire’s status, whom it waits on, the next action with its public call, body schema and deel-cli command, what is due now, being verified or due later and by when, and every step. A step with no public endpoint yet is a REDIRECT into the Deel app, or MANUAL with written instructions. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: contracts:read.',
	},
	'intents.inviteEorHireWorker': {
		riskLevel: 'destructive',
		description:
			'Send the invite to the worker of an EOR hire again, then read the hire intent again. Use it when the worker did not get the invite. A second invite within 60 minutes gets 400. The token needs contracts:read and contracts:write; only contracts:write is listed. Send an Idempotency-Key to retry safely. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: contracts:write.',
	},
	'intents.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to monitor the onboarding intents of your Child Accounts and find the ones that are stuck, without keeping every intent id. Only intents opened by your own organization are listed, newest first. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: organizations:read.',
	},
	'intents.runChildAccountOnboardingAction': {
		riskLevel: 'destructive',
		description:
			"Does the action of a step that is due. A signer step answers a one-time link in action_result.url: send the signer there. The link runs every signer step that is due. A new call stops the previous link if the signer has not opened it yet. A repeat with the same Idempotency-Key and body returns the first answer with a new token for the same link, or 409 ACTION_RESULT_EXPIRED when that link no longer works. An action that is not due answers 409. Answers 404 while the feature is not open to you. For a signer step the answer carries `url`, a one-time link to the signer's session: send it only to that signer. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: organizations:write.",
	},
	'intents.signEorHireQuote': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sign the quote of an EOR hire as the client, then read the hire intent again. Use it when the intent names sign_quote as the next action. The token needs the contracts:read and contracts:write scopes; only contracts:write is listed, because the gateway accepts a token with any one listed scope, and a token without contracts:read gets 403 INSUFFICIENT_SCOPES before the signature. Send an Idempotency-Key to retry safely. The response is the hire intent after the signature. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: contracts:write.',
	},
	'invoiceAdjustments.create': {
		riskLevel: 'destructive',
		description:
			'Creates an invoice adjustment — such as a bonus, commission, VAT percentage, or deduction — against a contract. Pass the `recurring` query parameter to apply the adjustment automatically to future invoices. Deel scopes: invoice-adjustments:write, worker:write.',
	},
	'invoiceAdjustments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes an invoice adjustment that is still new, pending, approved or declined, and it cannot be undone through the API. Use `invoiceAdjustments.update` instead if you only need to change the adjustment. Deel scope: invoice-adjustments:write.',
	},
	'invoiceAdjustments.downloadAttachment': {
		riskLevel: 'read',
		description:
			'Reads the invoice adjustment and returns its attached file. Deel answers with a time-limited link; the plugin downloads the file and returns it, never the link. Deel scopes: invoice-adjustments:read, worker:read.',
	},
	'invoiceAdjustments.get': {
		riskLevel: 'read',
		description:
			"Returns the full details of one invoice adjustment when you already know its id. Use `invoiceAdjustments.list` to discover adjustments across contracts, or `invoiceAdjustments.listForContract` to browse a single contract. The attachment's `download_url` (a signed link that expires within minutes) is left out of the answer; invoiceAdjustments.downloadAttachment returns the file itself. Deel scopes: invoice-adjustments:read, worker:read.",
	},
	'invoiceAdjustments.list': {
		riskLevel: 'read',
		description:
			"Lists invoice adjustments across contracts, so you can find them without knowing the contract in advance. Use `invoiceAdjustments.listForContract` when you only need one contract, or `invoiceAdjustments.get` when you already know the adjustment id. The attachments' `download_url` (a signed link that expires within minutes) is left out of the answer; invoiceAdjustments.downloadAttachment returns the file itself. Deel scope: invoice-adjustments:read.",
	},
	'invoiceAdjustments.listForContract': {
		riskLevel: 'read',
		description:
			'Retrieves invoice line items (adjustments) associated with a given contract_id, with support for filtering by contract type, adjustment type, status, invoice, reporter, and submission date range. Deel scope: invoice-adjustments:read.',
	},
	'invoiceAdjustments.review': {
		riskLevel: 'destructive',
		description:
			'Records an approve or decline decision on a single invoice adjustment, as opposed to editing its fields. Depending on the organization approval configuration, the review may be processed asynchronously, so the adjustment status may not change immediately. Deel scope: invoice-adjustments:write.',
	},
	'invoiceAdjustments.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing invoice adjustment in place. Use it when an adjustment needs correcting instead of deleting it and creating a new one. VAT adjustments cannot be edited and must be deleted and created again, and work adjustments can be edited only on ongoing time-based or pay-as-you-go time-based contracts, since other contracts manage them through timesheets. Deel scopes: invoice-adjustments:write, worker:write.',
	},
	'invoices.download': {
		riskLevel: 'read',
		description:
			'Returns a temporary download URL for an invoice PDF. Use this endpoint when a caller needs to fetch or display the PDF for a specific invoice; the URL expires at the time indicated by `expires_at` in the response, after which it must be re-requested. Deel answers with a signed link valid for minutes; the plugin downloads the invoice PDF from it and returns the file itself, never the link. Deel scope: accounting:read.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single invoice when you already hold its identifier, which `invoices.list` returns, instead of scanning that list. Deel scope: accounting:read.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Lists the invoices the caller can access, returning only paid and refunded invoices by default. Deel scope: accounting:read.',
	},
	'invoices.listDeel': {
		riskLevel: 'read',
		description:
			'Returns the Deel platform fee invoices for your organization, meaning the fees Deel charges for its services rather than the regular invoices returned by `invoices.list`. Use it to reconcile or audit the platform fees your organization is charged. Deel scope: accounting:read.',
	},
	'itAssets.get': {
		riskLevel: 'read',
		description:
			"Retrieves details of a single IT asset. Use it to reconcile a device against your own inventory record, or to pull asset details into a procurement or support tool. While the asset has an open collection, `collection_survey` shows the worker's survey status; its `link` is returned only to tokens that can also collect assets (`it-service-requests:write`). Deel scope: it-assets:read.",
	},
	'itAssets.list': {
		riskLevel: 'read',
		description:
			"Lists the IT assets your organization owns or rents, current and historical, with status and assignment metadata. Use it to reconcile Deel's inventory against your own MDM or CMDB, or to find an asset to reassign. Filter by holder, location, category, status, keyboard layout, or operating system, or search by product name or brand. Deel scope: it-assets:read.",
	},
	'itOrders.get': {
		riskLevel: 'read',
		description:
			'Retrieves one order with its fulfilment status, shipping details, and the product ordered. Call this to answer "where is my device?" for a specific worker, or to poll a single order through to delivery. Deel scope: it-orders:read.',
	},
	'itOrders.list': {
		riskLevel: 'read',
		description:
			"Lists your organization's IT equipment orders with their current fulfilment status. Use it to surface order progress — pending, approved, shipped, delivered — inside your own service desk or onboarding workflow, so a worker can be told where their device is without logging into Deel. Deel scope: it-orders:read.",
	},
	'itPolicies.list': {
		riskLevel: 'read',
		description:
			"Lists your organization's IT hardware policies, which cap what equipment each worker is eligible to order. Call this to resolve a worker's policy and the products it allows before raising an equipment request on their behalf. Deel scope: it-policies:read.",
	},
	'itServiceRequests.cancelItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels a service request for an item, such as a collection or a repair. Canceling is final and results in the service request item status being set to `CANCELED`. A new service request will need to be raised if it is decided that the service is required later. Not all service request items can be canceled: only `COLLECTION`, `STORE`, `TRANSFER`, `RETURN_TO_DEEL`, `REUSE` and `REPAIR`. These can only be canceled while they are in a `REQUESTED` or `PROCESSING` state; after that they are not cancelable. `COLLECTION` and `RETURN_TO_DEEL` items can only be canceled when they collect the asset at the end of its contract. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: it-service-requests:write.',
	},
	'jobRequests.list': {
		riskLevel: 'read',
		description:
			'Returns a cursor-paginated list of Deel Talent job requests for the organization. Use filters to find requests by hiring criteria or approval status, then use the results to populate a dashboard, synchronize an external system, or identify requests needing follow-up. Pass the cursor from each response to retrieve the next page. Deel scope: talents:read.',
	},
	'knowledgeHub.getCountryGuide': {
		riskLevel: 'read',
		description:
			'Returns country guides segmented by audience and contract type for the specified `country_code`. Deel scope: knowledge-hub:read.',
	},
	'legalEntities.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new legal entity under the organization and returns the entity record including its assigned id. Deel scopes: legal-entity:write, legal-entity:read.',
	},
	'legalEntities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archives the legal entity identified by id, marking it as inactive without permanently removing it; the response includes the archived_at timestamp. Deel scopes: legal-entity:read, legal-entity:write.',
	},
	'legalEntities.get': {
		riskLevel: 'read',
		description:
			'Returns the full record for a single legal entity by id: registration and tax identifiers, address, industry, incorporation date and lifecycle status. `cdd_status` carries the raw Customer Due Diligence value (coalesced to `PENDING` when CDD is required, `NOT_REQUIRED` for Tier-0/SaaS entities before verification starts) and `status` the mapped lifecycle status, so integrations can poll entity clearance. Deel scope: legal-entity:read.',
	},
	'legalEntities.getCountryFields': {
		riskLevel: 'read',
		description:
			'Retrieve which registration and tax identifier fields a country requires before you submit a legal entity to Deel, so you can collect the right values ahead of the entity-creation call. Each field returns its name, kind (`registration_id`/`tax_id`), an optional validation regex, and a requirement level (`mandatory`/`optional`/`bypass`). Deel scope: legal-entity:read.',
	},
	'legalEntities.list': {
		riskLevel: 'read',
		description:
			'Lists the legal entities under the calling organization so an integration can resolve which entity a worker, contract, payroll cycle or invoice belongs to. The ids returned are the legal entity ids other Deel endpoints expect; use the single-entity endpoint when you already hold an id and need the full record. Deel scopes: organizations:read, accounting:read.',
	},
	'legalEntities.listPayrollCycles': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of payroll events for the specified legal entity, optionally filtered by a date range; date_start must not be earlier than 5 years ago and date_end must not exceed 5 years in the future. Deel scope: legal-entity:read.',
	},
	'legalEntities.update': {
		riskLevel: 'destructive',
		description:
			'Applies a partial update to an existing legal entity identified by id; only fields included in the request body are modified. Deel scope: legal-entity:write.',
	},
	'legalEntities.updateEmployeeAppAccess': {
		riskLevel: 'destructive',
		description:
			'Controls whether employees under this legal entity can access the Deel employee app for self-service tasks such as viewing payslips and managing personal information. Use this endpoint after you have finished configuring a Global Payroll legal entity and its workforce and are ready to grant or revoke employee app access. Set value to "true" to allow employees to log in to the app, or "false" to block access — for example, during a compliance review or when offboarding a cohort. Deel scope: legal-entity:write.',
	},
	'lookups.list': {
		riskLevel: 'read',
		description:
			'Returns reference data of the type specified by the `documents` query parameter; supported values are `currencies`, `countries`, `entity_types`, and `sic`. Deel scope: legal-entity:read.',
	},
	'lookups.listCountries': {
		riskLevel: 'read',
		description:
			"Returns all countries supported by the platform, including each country's visa support status, Employer of Record availability, sub-territories, and classification.",
	},
	'lookups.listCurrencies': {
		riskLevel: 'read',
		description:
			'Returns all currencies supported by the platform, including their ISO codes and names.',
	},
	'lookups.listJobTitles': {
		riskLevel: 'read',
		description:
			"Returns the platform's catalogue of predefined job titles. Results are paginated using cursor-based navigation via `after_cursor`.",
	},
	'lookups.listSeniorities': {
		riskLevel: 'read',
		description:
			'Returns predefined seniority levels including their names, hierarchical positions, and identifiers. When `is_eor_contract` is `true`, C-level seniorities are excluded from the response.',
	},
	'lookups.listTimeOffTypes': {
		riskLevel: 'read',
		description:
			'Returns the predefined time-off types available for registration on the platform.',
	},
	'managers.list': {
		riskLevel: 'read',
		description:
			'Lists the managers of the calling organization, including managers who have not logged in yet, so you can see who currently manages the organization. The caller needs permission to view team managers. Deel scope: organizations:read.',
	},
	'milestones.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new payment milestone on a milestone-based contract. After creation, the milestone enters a review workflow before payment is processed. Deel scope: milestones:write.',
	},
	'milestones.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a specific milestone from a contract. This operation is irreversible and removes all associated milestone data. Deel scope: milestones:write.',
	},
	'milestones.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single milestone identified by milestone_id within a specific contract. Deel scope: milestones:read.',
	},
	'milestones.list': {
		riskLevel: 'read',
		description:
			"Retrieves all milestones associated with a specific contract, including each milestone's title, amount, status, relevant dates, and creator and reviewer information. Deel scope: milestones:read.",
	},
	'offCyclePayments.create': {
		riskLevel: 'destructive',
		description:
			'Adds a one-off payment to a contract outside its regular payment cycle, such as a bonus, a reimbursement or a correction that the contractor should receive on top of the scheduled amount. Set is_auto_approved to skip the manual approval step. Use `offCyclePayments.get` to follow the payment afterwards. Deel scope: off-cycle-payments:write.',
	},
	'offCyclePayments.get': {
		riskLevel: 'read',
		description:
			'Retrieves one off-cycle payment on a contract by its id. Use it to check whether a payment you created with `offCyclePayments.create` has been approved, declined or paid, instead of listing every off-cycle payment on the contract. Deel scope: off-cycle-payments:read.',
	},
	'offCyclePayments.list': {
		riskLevel: 'read',
		description:
			'Lists the off-cycle payments recorded for a contract, so use it when you need every payment on the contract or want to find a payment id. To fetch one payment you already have the id for, use `offCyclePayments.get` instead. Requires a client profile with the hourly reports view permission on the contract. Deel scope: off-cycle-payments:read.',
	},
	'offboarding.get': {
		riskLevel: 'read',
		description:
			'Retrieves the termination overview of one offboarding when you already have its tracker token from `offboarding.list`. Deel scopes: contracts:read, people:read.',
	},
	'offboarding.getForProfile': {
		riskLevel: 'read',
		description:
			'Returns the termination details for a contract looked up by its HRIS profile identifier. Use this when the offboarding tracker id is not known. If you already have the tracker id, use `offboarding.get` instead. Deel scopes: contracts:read, people:read.',
	},
	'offboarding.list': {
		riskLevel: 'read',
		description:
			'Returns a list of contracts currently in the offboarding process. By default, results are scoped to a 45-day date range; set `ignore_date_range` to `true` to retrieve all terminations regardless of date. Deel scopes: contracts:read, people:read.',
	},
	'onDemandPayrolls.attachEntries': {
		riskLevel: 'destructive',
		description:
			'Attaches existing eligible entries to an On-Demand Payroll that is awaiting client review before submission. Deel scope: on-demand-payroll:write.',
	},
	'onDemandPayrolls.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels an On-Demand Payroll, optionally keeping the specified entries available for a future regular payroll cycle. Deel scope: on-demand-payroll:write.',
	},
	'onDemandPayrolls.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new On-Demand Payroll for a contract from existing eligible entries and/or a salary advance. Use it when the contract has no active On-Demand Payroll yet, choosing entries from the eligible entries listed by `onDemandPayrolls.listEntries`; to add entries to a payroll that already exists, use `onDemandPayrolls.attachEntries` instead. New adjustments cannot be created inline. Deel scope: on-demand-payroll:write.',
	},
	'onDemandPayrolls.detachEntries': {
		riskLevel: 'destructive',
		description:
			'Detaches entries from an On-Demand Payroll, keeping or removing the specified entries before the ODP is submitted. Deel scope: on-demand-payroll:write.',
	},
	'onDemandPayrolls.getCurrent': {
		riskLevel: 'read',
		description:
			'Retrieves the active On-Demand Payroll for a contract. Use it to check the current state of that payroll and to get the identifier needed to attach or detach entries, or to submit or cancel it. Deel scope: on-demand-payroll:read.',
	},
	'onDemandPayrolls.listEntries': {
		riskLevel: 'read',
		description:
			"Use this endpoint to discover which adjustments are currently eligible for On-Demand Payroll on a contract, together with the contract's eligibility details and limits. Call it before creating an On-Demand Payroll or attaching entries to an existing one: the returned entry IDs are the values you pass as existing_entry_ids. Deel scope: on-demand-payroll:read.",
	},
	'onDemandPayrolls.submit': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Submits an On-Demand Payroll for Deel processing after the client has reviewed and approved all of its entries. Deel scope: on-demand-payroll:write.',
	},
	'onboarding.get': {
		riskLevel: 'read',
		description:
			"Use this endpoint to see where one worker is in onboarding and what is needed next, when you hold their tracker ID, the `unique_id` of a row on the onboarding tracker list. It covers the contract that row is about and lists the worker's other contracts. Deel scopes: contracts:read, people:read.",
	},
	'onboarding.getForProfile': {
		riskLevel: 'read',
		description:
			"Use this endpoint to see where one worker is in onboarding and what is needed next, when you hold their HRIS profile ID, for example from `people.list` or `hris_profile.oid` on the onboarding tracker list. It covers the worker's main contract and lists their other contracts. Deel scopes: contracts:read, people:read.",
	},
	'onboarding.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to monitor workers as they progress through onboarding and identify onboarding records that require follow-up. Deel scopes: contracts:read, people:read.',
	},
	'orgStructures.create': {
		riskLevel: 'write',
		description:
			'Creates a new organization structure within the HRIS, returning the created record including its assigned `id` and `organization_id`. The `is_multi_select` and `enable_roles` flags on the request body control whether the structure supports multiple team assignments and role management respectively. Deel scope: organizations:write.',
	},
	'orgStructures.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an organization structure identified by its Deel identifier. This action is irreversible. By default the deletion is checked against profiles still assigned to the structure, and that check can be overridden to remove the structure anyway; to delete by your own external identifier, use `orgStructures.deleteByExternalId` instead. Deel scope: organizations:write.',
	},
	'orgStructures.deleteByExternalId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an organization structure identified by the external identifier your own system uses for it, so the Deel identifier is not needed. This action is irreversible. By default the deletion is checked against profiles still assigned to the structure, and that check can be overridden to remove it anyway; to delete by Deel identifier, use `orgStructures.delete` instead. Deel scope: organizations:write.',
	},
	'orgStructures.get': {
		riskLevel: 'read',
		description:
			'Retrieves detailed information about a specific organizational structure including its teams and roles. Deel scope: organizations:read.',
	},
	'orgStructures.getByExternalId': {
		riskLevel: 'read',
		description:
			'Fetches a single organization structure, returning associated roles and teams alongside structure metadata. Deel scope: organizations:read.',
	},
	'orgStructures.list': {
		riskLevel: 'read',
		description:
			"Returns the organization's hierarchical structure, including departments and teams, with offset-based pagination. Deel scopes: organizations:read, worker:read.",
	},
	'orgStructures.update': {
		riskLevel: 'destructive',
		description:
			'Avoid this endpoint for team changes. Here a team sent with only its id is deleted, and one call can rename, move or delete many teams. Use this only for the structure name or settings, or a deliberate bulk change to the whole hierarchy. A team sent with only its id is deleted, so the call is rated destructive: with a permission policy set, it waits for approval. Deel scope: organizations:write.',
	},
	'orgStructures.updateByExternalId': {
		riskLevel: 'destructive',
		description:
			'Avoid this endpoint for team changes. Here a team sent with only its id is deleted, and one call can rename, move or delete many teams. Use this only for the structure name or settings, or a deliberate bulk change to the whole hierarchy. Fields left out of the body keep their current values. A team sent with only its id is deleted, so the call is rated destructive: with a permission policy set, it waits for approval. Deel scope: organizations:write.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Returns details of the organization associated with the authentication token; the organization is resolved automatically from the token and requires no additional identifier. Deel scope: organizations:read.',
	},
	'organizations.listRoles': {
		riskLevel: 'read',
		description:
			'Retrieves all roles defined within the current organization. Deel scope: organizations:read.',
	},
	'organizations.listTasks': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of all tasks for the current organization, not limited to those assigned to the caller; intended for callers with the `organization.manage` permission. Supports both offset/limit and cursor-based pagination, which are mutually exclusive — do not supply `cursor` together with an offset parameter. Deel scope: tasks:read.',
	},
	'organizations.listTeams': {
		riskLevel: 'read',
		description:
			"Returns the list of teams within the authenticated user's organization, with each entry including the team's ID and name. Deel scope: organizations:read.",
	},
	'organizations.listWorkingLocations': {
		riskLevel: 'read',
		description:
			'Returns the list of available work location labels for the organization. Populate options when creating or editing people or contract records. Deel scope: organizations:read.',
	},
	'payments.getBreakdown': {
		riskLevel: 'read',
		description:
			'Returns the per-invoice breakdown of a single payment, including the worker each invoice relates to and the amounts. Use it after finding a payment with `payments.list` when invoice or worker detail is needed, since that response does not always include them. Deel scope: accounting:read.',
	},
	'payments.getStatement': {
		riskLevel: 'read',
		description:
			"Retrieves a payment statement's status and settlement details. Use it to check whether a statement has been paid, to see which invoices it covers, including any invoices Deel added automatically, and to get where to send the funds: the beneficiary bank account for bank transfers and Mercury, the deposit address for stablecoin, or the account email for Coinbase and Wise. Deel scope: payment-statements:read.",
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			'Lists payment statements to Deel with status, totals, currency and payment method, so use it to find payments first. Use `payments.getBreakdown` to retrieve the child invoices and per-worker details breakdown of a payment. Deel scope: accounting:read.',
	},
	'payments.payStatement': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a payment statement for the requested invoices and pays it in a single call, instead of creating and paying in two separate steps. The statement is paid by bank transfer unless payment.method names another push method, such as a stablecoin transfer. Use it when all invoices belong in one statement, grouped by statement type and legal entity. Every invoice must also be pending and not already locked in another payment. Submit invoices that span more than one statement in separate calls. Deel scope: payment-statements:write.',
	},
	'payouts.getBankTransferRequirements': {
		riskLevel: 'read',
		description:
			'Returns the static bank transfer requirements for a bank country and currency, as resolved for employee payouts: the preferred transfer type (BTS, then local bank account, IBAN or SWIFT) with its input fields and validation rules. Needs no employee or contract context, so organization tokens can call it. Returns no fees and does not re-evaluate requirements as values change. Deel scope: payments:read.',
	},
	'payrollGroups.create': {
		riskLevel: 'destructive',
		description:
			'Creates an active Global Payroll group for a legal entity, with its regular payroll calendars generated from the first pay period start date and the employee pay date. Take `team_id` from `organizations.listTeams`; the first payroll group of a legal entity sets up Global Payroll on that team. Names are unique among the active groups of the legal entity. Send an `Idempotency-Key` header so a retried request does not create a second group. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: global-payroll:write.',
	},
	'payrollGroups.list': {
		riskLevel: 'read',
		description:
			'Lists the active payroll groups of a legal entity, with the REGULAR payroll calendars of each group that start in the chosen year (the current year by default). Use it to find the payroll groups of a legal entity and their calendars for a given year; leave the calendars out when you only need the groups. Deel scope: global-payroll:read.',
	},
	'payrollMigrationImports.create': {
		riskLevel: 'destructive',
		description:
			"Attach year-to-date payroll files to a legal entity's payroll migration import, created on the first call. Upload each file to the Deel file service first and pass the id and secret it returns. The import stays IN_PROGRESS until submitted; attaching files to a submitted one reopens it. Atomic: one rejected file stores nothing. Attaching files to a submitted import reopens it, so the call is rated destructive: with a permission policy set, it waits for approval. Deel scope: global-payroll:write.",
	},
	'payrollMigrationImports.get': {
		riskLevel: 'read',
		description:
			'Read back one payroll migration import: its state, when it was submitted, and the files attached to it. There is no webhook today, so this is how a caller follows a submission after submitting it. Deel scope: global-payroll:read.',
	},
	'payrollMigrationImports.list': {
		riskLevel: 'read',
		description:
			'Use this to check on the status of payroll migration imports for a legal entity before starting a new one — for example, to confirm previously submitted files have been reviewed, or to see files a partner already added before uploading more. Deel scope: global-payroll:read.',
	},
	'payrollMigrationImports.submit': {
		riskLevel: 'destructive',
		description:
			'Submit a payroll migration import for review, handing its files to the Deel Payroll Implementation Manager working on the legal entity. An import already submitted is refused rather than submitted twice - treat that as success. Attaching more files reopens an import, so it can be submitted again once it has changed. Deel scope: global-payroll:write.',
	},
	'payrollReports.downloadGrossToNet': {
		riskLevel: 'read',
		description:
			'Downloads the gross-to-net report for a payroll event as a CSV file, using an event id taken from the list returned by `payrollReports.list`. Use it when you need a file export, use `payrollReports.getGrossToNet` for the rows as JSON, or use `payrollReports.getCycleGrossToNet` when you start from a payroll cycle. Deel scope: global-payroll:read.',
	},
	'payrollReports.getCycleGrossToNet': {
		riskLevel: 'read',
		description:
			'Returns the gross-to-net breakdown for a payroll cycle so you can reconcile payroll cost against your own accounting, finance, or reporting systems. Use it once the cycle is published and its gross-to-net report is available, taking the cycle identifier from `legalEntities.listPayrollCycles`. To work from a payroll report rather than a cycle, use `payrollReports.getGrossToNet`, or `payrollReports.downloadGrossToNet` for a CSV download. Deel scope: payslips:read.',
	},
	'payrollReports.getCycleTotals': {
		riskLevel: 'read',
		description:
			"Returns the totals of a published payroll cycle, one entry per currency, to reconcile payroll cost against your accounting or finance systems. `net_salary_payments` sums each contract's `Totals / Net Pay` line and `total_employer_cost` sums each contract's `Totals / Employer Cost` line of the gross-to-net report. Contracts without a line are not counted as 0: they are reported in `contracts_missing_*`. Requires access to every contract of the cycle. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: payslips:read.",
	},
	'payrollReports.getGrossToNet': {
		riskLevel: 'read',
		description:
			'Returns one page of gross-to-net calculation rows for a payroll event, using an event id taken from the list returned by `payrollReports.list`. Use it when you start from a payroll event and want JSON, use `payrollReports.downloadGrossToNet` for a file export, or use `payrollReports.getCycleGrossToNet` when you start from a payroll cycle. Deel scope: global-payroll:read.',
	},
	'payrollReports.list': {
		riskLevel: 'read',
		description:
			'Retrieves payroll events associated with the specified legal entity, suitable for preparing payroll reports or auditing pay cycles. Deel scope: global-payroll:read.',
	},
	'people.createDirectEmployee': {
		riskLevel: 'destructive',
		description:
			"Creates a direct employee record in Deel's HRIS, hired under the organization's own legal entity. Provisions both a person and an associated employment contract. Applicable when onboarding employees managed through your own payroll providers. It can support downstream integrations, such as IT equipment orders. Deel scope: people:write.",
	},
	'people.createWithoutContract': {
		riskLevel: 'destructive',
		description:
			"Adds a person record in Deel's HRIS without an associated employment contract. It creates a people-only record, allowing you to track individuals in your organization's directory before or without formalizing an employment or agreement. Suitable for pre-boarding, contingent workers, or other scenarios where a contract is not yet applicable. Deel emails the hire an invitation unless `invitation.action` says otherwise (it defaults to IMMEDIATE), so the call is rated destructive: with a permission policy set, it waits for approval. Deel scope: people:write.",
	},
	'people.get': {
		riskLevel: 'read',
		description:
			"Retrieves the full profile of a single person by their unique ID — use this when you already hold a person's identifier and need their complete record, rather than the `people.list` list endpoint. Deel scopes: people:read, worker:read.",
	},
	'people.getMe': {
		riskLevel: 'read',
		description:
			'Returns the profile of the currently authenticated user, including identity, organizational membership, and integration identifiers for connected services such as Slack. Use it to look up the HRIS profile id of the authenticated user, which the other people endpoints accept, for example to find the people who report to them. Deel scopes: worker:read, people:read.',
	},
	'people.getPersonal': {
		riskLevel: 'read',
		description:
			"Returns the personal information of a worker profile addressed by its Deel public worker ID, limited to profiles in the caller organization and legal entities the caller is allowed to access. Use it to read a worker's personal details, for example to sync them into your own system, when you hold the Deel public ID; `people.getPersonalByExternalId`, which returns the same information for a profile addressed by your own external worker ID, is the alternative when you only hold that external ID. Deel scope: people:read.",
	},
	'people.getPersonalByExternalId': {
		riskLevel: 'read',
		description:
			'Retrieves a worker profile record using a system-wide external worker identifier. Deel scope: people:read.',
	},
	'people.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of people records in the organization. Supports filtering by search term, teams, custom fields, and other query parameters. Build people directories, sync HR data, or power search interfaces across your workforce records. Deel scopes: people:read, worker:read.',
	},
	'people.listBanks': {
		riskLevel: 'read',
		description:
			'Use this endpoint when processing payroll for an HRIS worker to retrieve the active bank account details needed for payment disbursement. Deel scope: people:read.',
	},
	'people.setDepartment': {
		riskLevel: 'destructive',
		description:
			'Assigns a worker to a department by their HRIS profile ID. By default the new assignment appends to existing positions; set `replace_other_positions` to true to replace all current positions instead. With `replace_other_positions: true` the call removes every other position, so it is rated destructive: with a permission policy set, it waits for approval. Deel scope: people:write.',
	},
	'people.setWorkingLocation': {
		riskLevel: 'destructive',
		description:
			'Sets the working location for a worker identified by their HRIS profile ID. Deel scope: people:write.',
	},
	'people.updatePersonal': {
		riskLevel: 'destructive',
		description:
			"Partially updates personal information for a worker by their worker ID; only fields included in the request body are modified. Use it to keep a worker's personal details current in Deel, for example after they change. Deel scope: people:write.",
	},
	'people.updatePersonalByExternalId': {
		riskLevel: 'destructive',
		description:
			"Partially updates a worker's personal information using an external identifier. Only fields included in the request body are modified. Use it to keep a worker's personal details current in Deel when you track the worker by your own external ID. Deel scope: people:write.",
	},
	'peopleCustomFields.deleteForPerson': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Clears the value of one custom field on the specified worker only; the field definition and the values on other workers stay untouched. Use it to remove a single worker value without deleting the field itself. This action is irreversible. Deel scope: people:write.',
	},
	'peopleCustomFields.get': {
		riskLevel: 'read',
		description:
			"Retrieves one people custom field definition by its `id`, with its type, options, settings and description. Use it to check a field's type and allowed options before you set a worker's value with the Update custom field value endpoint. To find field ids, use List all people custom fields. Deel scope: people:read.",
	},
	'peopleCustomFields.list': {
		riskLevel: 'read',
		description:
			'Returns the list of custom field definitions configured for people within the organization. The response includes field metadata, not specific person field values. It provides definitions with people placement for supported types such as text, list, multiselect, number, percentage, currency, date, and hyperlink. Deel scope: people:read.',
	},
	'peopleCustomFields.listForPerson': {
		riskLevel: 'read',
		description:
			'Returns the custom field values recorded on a worker profile. Use it to read the values recorded for one specific worker, for example to show or sync them in your own system, rather than the custom field definitions available across the organization. Deel scope: people:read.',
	},
	'peopleCustomFields.setForPerson': {
		riskLevel: 'write',
		description:
			'Creates or updates a custom field value for a worker; if a value for the specified field already exists it is overwritten. Deel scope: people:write.',
	},
	'positions.applyChanges': {
		riskLevel: 'destructive',
		description:
			'Applies a batch of add, edit, and delete operations to positions within a single request. Multiple operation types may be submitted together; callers should ensure each operation in the batch targets a valid, existing position where applicable. A batch can delete positions, so the call is rated destructive: with a permission policy set, it waits for approval. Deel scope: profile:write.',
	},
	'positions.listForProfile': {
		riskLevel: 'read',
		description:
			'Returns the positions held by one HRIS profile, optionally within a single organization structure. Use it before editing or removing a profile position with `positions.applyChanges`, which applies a batch of add, edit and delete operations to positions by the identifiers this call returns. Deel scopes: profile:read, worker:read.',
	},
	'refundStatements.getBreakdown': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve a detailed breakdown of credit notes associated with a specific refund statement. It provides comprehensive details for financial tracking and reconciliation. Deel scope: accounting:read.',
	},
	'refundStatements.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve a list of refund statements. This allows review of past transactions and reconciliation of accounts. Deel scope: accounting:read.',
	},
	'registrationDocuments.addFiles': {
		riskLevel: 'destructive',
		description:
			'Attaches more files to an existing submission, keeping the files already on it. Use this when a document was submitted incomplete — a missing page or an extra supporting file — and it is still awaiting review. To replace a rejected submission outright, use the replace-files endpoint instead. Deel scope: legal-entity:write.',
	},
	'registrationDocuments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Withdraws a document submission and removes its files. Use this when something was submitted in error — against the wrong requirement or for the wrong entity. Deletion is permanent: the submission and its files cannot be recovered, and the underlying requirement returns to being outstanding. Deel scope: legal-entity:write.',
	},
	'registrationDocuments.deleteFiles': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes specific files from a submission. Use this to drop a page that was uploaded by mistake without withdrawing the whole document. Removal is permanent — the files cannot be recovered. Removing the last file of a submission also deletes the submission. Deel scope: legal-entity:write.',
	},
	'registrationDocuments.downloadFile': {
		riskLevel: 'read',
		description:
			'Issues a time-limited download URL for one file attached to a submission. Use this to retrieve a document already on file — for an audit, or to re-file it in your own system. The URL expires shortly after it is issued, so fetch it rather than storing it; request a new one when it lapses. Deel answers with a signed link valid for minutes; the plugin downloads the file from it and returns the file itself, never the link. Deel scope: legal-entity:read.',
	},
	'registrationDocuments.downloadTemplate': {
		riskLevel: 'read',
		description:
			'Issues a time-limited download URL for the blank template provided for a document requirement. Some requirements must be submitted on a supplied form; this returns that form so it can be completed and submitted back. Check `requirement.has_template` on a document before calling this endpoint. Deel answers with a signed link valid for minutes; the plugin downloads the template from it and returns the file itself, never the link. Deel scope: legal-entity:read.',
	},
	'registrationDocuments.get': {
		riskLevel: 'read',
		description:
			'Returns a single document submission, including its review status, attached files and any superseded revisions. Use this to poll one submission after uploading, rather than re-listing every document for the entity. Archived submissions are returned by this endpoint as well as active ones. Deel scope: legal-entity:read.',
	},
	'registrationDocuments.list': {
		riskLevel: 'read',
		description:
			'Lists the registration documents required from a legal entity, together with what has been submitted and how far through review it is. Use this to find out what is still outstanding before a first payroll, or to reconcile submission status. Requirements that have not been answered yet are included with a null `id`. Deel scope: legal-entity:read.',
	},
	'registrationDocuments.listForOrganization': {
		riskLevel: 'read',
		description:
			'Lists the registration documents required across every legal entity in the organization, in one call. Use this to see what is still outstanding organization-wide — to drive an onboarding status dashboard, or to reconcile records — rather than requesting each legal entity in turn. Pass `legal_entity_id` to narrow to specific entities. Requirements that have not been answered yet are included with a null `id`. Deel scope: legal-entity:read.',
	},
	'registrationDocuments.replaceFiles': {
		riskLevel: 'destructive',
		description:
			'Replaces the files on a legal entity document with newly uploaded ones, typically after the document was rejected. The previous submission is archived rather than deleted, so the review history is preserved, and a new submission id is returned. Use the add-files endpoint instead when attaching a missing page to a document that is still under review. Deel scope: legal-entity:write.',
	},
	'registrationDocuments.submit': {
		riskLevel: 'destructive',
		description:
			'Submits one or more documents for a legal entity, each answering a document requirement. Upload the file contents to the File Service first, then reference each file by its `file_id` and `one_time_secret`. A requirement that needs approval enters review as `AWAITING_REVIEW`; other submissions are accepted as `COMPLETED`. Read `requirement.is_approval_required`, then poll the get-document endpoint. A new submission supersedes a rejected attempt for the same requirement. Deel scope: legal-entity:write.',
	},
	'scopesOfWork.list': {
		riskLevel: 'read',
		description:
			'Lists the Scope of Work templates available to the authenticated organization, so you can pick an existing template to reuse when creating an independent contractor contract with `contracts.create`. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: organizations:read.',
	},
	'screenings.getAml': {
		riskLevel: 'read',
		description:
			'Returns the most recent AML screening result for the specified entity. The `entity_type` must be one of `profile`, `hris_profile`, or `legal_entity`. Deel scope: screenings:read.',
	},
	'screenings.getKyc': {
		riskLevel: 'read',
		description:
			'Retrieves the KYC verification details of a worker identified by `worker_profile_id` or `profile_id`, which are mutually exclusive, so a client can see whether the worker passed identity verification and, for organizations with KYC via API enabled, why a check failed and what to do next. `contract_id` is required when multiple profiles are associated with the worker. Deel scope: screenings:read.',
	},
	'screenings.getVerificationMethod': {
		riskLevel: 'read',
		description:
			'Tells you whether an identity document can go through the automated Veriff flow or needs the manual verification flow. Deel scopes: screenings:read, worker:read.',
	},
	'secureVault.createFolder': {
		riskLevel: 'write',
		description:
			'Creates a folder in the Organization Secure Vault. Omit `parent_folder_id` to create a root folder, or provide it to create a sub-folder. Deel scope: organizations:write.',
	},
	'secureVault.deleteFile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a single file from the Organization Secure Vault, such as an obsolete draft or duplicate that is no longer needed. This action is permanent and the file cannot be recovered. Deel scope: organizations:write.',
	},
	'secureVault.deleteFolder': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an Organization Secure Vault folder that is no longer needed, such as a temporary or misfiled folder structure, along with all of its sub-folders. Files that can be deleted are permanently removed and cannot be recovered; files that cannot be deleted (e.g. signed documents) are moved into the "Other Files" folder instead. The system-managed "Other Files" folder cannot be deleted. Deel scope: organizations:write.',
	},
	'secureVault.getFolder': {
		riskLevel: 'read',
		description:
			'Returns a single Organization Secure Vault folder, including its ancestor chain from the root folder down to its parent. Deel scope: organizations:read.',
	},
	'secureVault.listFolderItems': {
		riskLevel: 'read',
		description:
			'Lists the files and sub-folders contained in a specific Organization Secure Vault folder. Use this endpoint to browse or paginate the contents of a single folder; to list items at the vault root instead, use the root-listing endpoint. Deel scope: organizations:read.',
	},
	'secureVault.listItems': {
		riskLevel: 'read',
		description:
			'Lists the folders and files at the root of the Organization Secure Vault. Pass `parent_folder_id` to list the contents of a specific folder instead. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: organizations:read.',
	},
	'secureVault.updateFolder': {
		riskLevel: 'write',
		description:
			'Renames an Organization Secure Vault folder and updates its description. The system-managed "Other Files" folder cannot be modified. Deel scope: organizations:write.',
	},
	'secureVault.uploadFiles': {
		riskLevel: 'write',
		description:
			'Uploads one or more files to the Organization Secure Vault root. Files are stored in the organization\'s "Other Files" folder. To upload into a specific folder, use the folder-scoped upload endpoint instead. Upload the file contents to the File Service first, then reference each file here by its `file_id` and `one_time_secret`. Deel scope: organizations:write.',
	},
	'secureVault.uploadFilesToFolder': {
		riskLevel: 'write',
		description:
			'Uploads one or more files into a specific folder of the Organization Secure Vault. Upload the file contents to the File Service first, then reference each file here by its `file_id` and `one_time_secret`. Deel scope: organizations:write.',
	},
	'shiftRates.create': {
		riskLevel: 'destructive',
		description:
			'Create a new shift rate with the specified attributes such as name, type, value, and a unique external identifier. Deel scope: time-tracking:write.',
	},
	'shiftRates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a shift rate identified by its external_id, which is the custom identifier assigned at creation time. Deletion is blocked if the shift rate is currently associated with any active shift. Deel scope: time-tracking:write.',
	},
	'shiftRates.get': {
		riskLevel: 'read',
		description:
			'Retrieves a shift rate by its external ID. Use it to review the details of a rate before creating shifts that use it; to find the ID, use `shiftRates.list`. Deel scope: time-tracking:read.',
	},
	'shiftRates.list': {
		riskLevel: 'read',
		description:
			'Lists the shift rates of your organization. Use it to find the external ID of a rate, which you need to retrieve or update the rate and to reference it on a shift. Deel scope: time-tracking:read.',
	},
	'shiftRates.update': {
		riskLevel: 'destructive',
		description:
			'Changes the details of an existing shift rate. Use it to adjust a rate before attaching it to any shift, since a rate cannot be updated while any non-deleted shift uses it. Deel scope: time-tracking:write.',
	},
	'shifts.create': {
		riskLevel: 'destructive',
		description:
			'Creates categorised shifts, each with a shift type and rate, for a Global Payroll contract, including corrections to shifts already exported to payroll. Shifts are saved first and exported to payroll in the background, so the call returns before the export finishes. To create shifts with only clock-in and clock-out times, use `shifts.createRaw`. Deel scope: time-tracking:write.',
	},
	'shifts.createRaw': {
		riskLevel: 'destructive',
		description:
			'Create raw shifts for the specified contract ID. "Raw shifts" refers to uncategorized entries—simply submit the clock-in and clock-out times. The classification of those hours (e.g., regular or overtime) will be handled by the Deel platform. Deel scope: time-tracking:write.',
	},
	'shifts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a shift identified by its external_id. Once deleted, the shift cannot be retrieved or modified. Deletion is blocked once the payroll cycle the shift belongs to has closed. Deel scope: time-tracking:write.',
	},
	'shifts.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes multiple shifts in a single call using their external IDs; once deleted, the shifts cannot be retrieved or modified. Deletion is blocked once the payroll cycle a shift belongs to has closed. The call is all-or-nothing: if any referenced shift has a closed payroll cycle or cannot be found, no shifts are deleted and the request fails. Deel scope: time-tracking:write.',
	},
	'shifts.get': {
		riskLevel: 'read',
		description:
			'Retrieves a shift by its external ID. Use it to review a single shift you created before correcting or removing it; to find the ID, use `shifts.list`. Deel scope: time-tracking:read.',
	},
	'shifts.list': {
		riskLevel: 'read',
		description:
			'Lists the shifts of your organization. Use it to review or reconcile the shifts of a contract; use `shifts.get` for a single shift. Only shifts created through this API are included; shifts from integrations or Deel time tracking are not. Deel scope: time-tracking:read.',
	},
	'shifts.update': {
		riskLevel: 'destructive',
		description:
			'Applies a partial update to an existing shift, modifying only the fields supplied in the request body. Fields omitted from the request are left unchanged. Correction shifts cannot be updated through this endpoint, the update is blocked once the payroll cycle the shift belongs to has closed, and `summary.shift_rate_external_id` cannot be repointed to a shift rate of a different type than the shift currently has. Deel scope: time-tracking:write.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new task to a contract. Use it to record new work; to change a task that already exists, use `tasks.update`, and for a one-off payment that is not a task, use `offCyclePayments.create` instead. Deel scope: contracts:write.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a task from a contract when it should be dropped altogether rather than edited, and records an optional explanation with the removal. This removal cannot be undone through the API, so use it only when the task is not needed any more. Deel scope: contracts:write.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			"Retrieves all tasks associated with a specific contract, including each task's ID, amount, submission date, status, and description. Deel scope: contracts:read.",
	},
	'tasks.review': {
		riskLevel: 'destructive',
		description:
			'Submits an approval or rejection review for a task associated with a contract. If the review status is declined, an optional reason may be included in the request body. Deel scope: contracts:write.',
	},
	'tasks.reviewMany': {
		riskLevel: 'destructive',
		description:
			'Approves or declines multiple submitted tasks associated with a contract in a single request. Each task review must include a status of approved or declined, with an optional reason required when declining. Deel scope: contracts:write.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing task identified by its id, changing only the fields you send. Use it to change a task that was already submitted; to submit new work, use `tasks.create` instead. Follow-up processing of the update runs asynchronously after the call returns. Deel scope: tasks:write.',
	},
	'terminations.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels a pending termination request for the specified contract, reverting the contract to its pre-termination state. Only termination requests that have not yet reached their effective date can be cancelled. Deel scope: contracts:write.',
	},
	'terminations.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Starts the termination of a contractor contract, either immediately or on a future date, in which case the termination stays pending until that date. A pending termination can be cancelled with `terminations.cancel` before it takes effect, but once it has taken effect this action is irreversible through the public API. Use `contracts.listTerminationReasons` to get the reasons to present. Deel scope: contracts:write.',
	},
	'timeOffPolicies.list': {
		riskLevel: 'read',
		description:
			'Lists the time-off policies of the organization, with the rules of each policy and how many workers are assigned to it. Use it to find the ID of a policy, which you need to see its workers with `timeOffPolicies.listAssignments`, or to review how policies are configured. Deel scope: time-off:read.',
	},
	'timeOffPolicies.listAssignments': {
		riskLevel: 'read',
		description:
			'Lists the workers currently assigned to a time-off policy. Use it to check which workers a policy covers; to find the ID of a policy, use `timeOffPolicies.list`. Deel scope: time-off:read.',
	},
	'timeOffPolicies.listForProfile': {
		riskLevel: 'read',
		description:
			'Returns the time-off policies assigned to a worker, with the rules of each policy and whether a request under it needs an attachment, a description or custom field answers. Use it before creating a time-off request to know what the request must include; for the balances of the worker use `timeOffs.getEntitlements`. Deel scope: time-off:read.',
	},
	'timeOffs.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels the time-off request identified by time_off_id. Use this when a previously submitted or approved time off needs to be withdrawn. This action immediately sets the request to CANCELED regardless of its current status and cannot be reversed. Deel scopes: time-off:write, worker:write.',
	},
	'timeOffs.create': {
		riskLevel: 'destructive',
		description:
			'Creates a time-off request for a worker under a policy; without a status it is created as approved. Use `timeOffs.validate` first to check the request without creating it. A request created as REQUESTED stays pending until it is reviewed with `timeOffs.review`, or handled through the Deel approval flow when you opt into it. Deel scopes: time-off:write, worker:write.',
	},
	'timeOffs.downloadAttachment': {
		riskLevel: 'read',
		description:
			'Returns a short-lived presigned URL to download a time-off attachment. The attachment_id is the id field returned in the attachments array of time-off responses. Deel answers with a signed link valid for minutes; the plugin downloads the attachment from it and returns the file itself, never the link. Deel scope: time-off:read.',
	},
	'timeOffs.getEntitlements': {
		riskLevel: 'read',
		description:
			"Use this endpoint to check a worker's current leave balance — total entitlement granted, days used, and days remaining — across all active policies for a given tracking period. Call it before approving a leave request to verify available balance, to surface entitlement data in an HR portal, or to sync leave balances to an external system. Filter by `policy_type_name` to scope results to a specific leave category, or pass `tracking_period_date` to retrieve the balance as of a past tracking period. Deel scope: time-off:read.",
	},
	'timeOffs.list': {
		riskLevel: 'read',
		description:
			"Returns time-off requests across the entire authenticated organization; to list a single worker's requests, use `timeOffs.listForProfile` instead. Intended for bulk synchronization or auditing into an external HRIS, payroll, or reporting system. Only requests belonging to workers with an active primary employment are returned, and pending requests are included alongside approved and closed ones unless you filter by status. Deel scope: time-off:read.",
	},
	'timeOffs.listDailies': {
		riskLevel: 'read',
		description:
			'Returns working, non-working and holiday days over a date range for many workers in one call, based on each worker schedule and holidays, or holidays only when queried by country. Use it when you need several workers or country-level holidays in one call rather than a single worker schedule. It does not return time-off requests, which `timeOffs.list` returns. Deel scope: time-off:read.',
	},
	'timeOffs.listEvents': {
		riskLevel: 'read',
		description:
			'Returns the parental-leave events linked to the time-off requests of a worker, which carry the birth or adoption context behind that leave. Use it when you need the parental-leave event behind a worker request; the requests themselves come from `timeOffs.listForProfile`. Only parental-leave events are currently supported. Deel scope: time-off:read.',
	},
	'timeOffs.listForProfile': {
		riskLevel: 'read',
		description:
			"Use this endpoint to retrieve a specific worker's time-off history or upcoming requests — e.g. to build a worker-facing view, check availability before scheduling, or reconcile attendance during payroll. Unlike `timeOffs.list`, which lists requests org-wide, this scopes to a single hris_profile_id. Deel scope: time-off:read.",
	},
	'timeOffs.listValidationTemplates': {
		riskLevel: 'read',
		description:
			'Use this endpoint to see the leave types that Deel supports in a country and the rules a policy of each type must follow. Call it before you set up time-off policies for workers in a new country, or to show the available leave types and their limits in an external HRIS. Only published templates are returned. The templates are country rules, not the policies of your organization: to get the policies of one worker, use `timeOffPolicies.listForProfile`. Deel scope: time-off:read.',
	},
	'timeOffs.review': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Approves or rejects a batch of time-off requests in a single call. The desired status must be either APPROVED or REJECTED for each entry. Only time-offs currently in REQUESTED status can be reviewed; entries in any other status are returned as not reviewed. Rejecting a time-off request is irreversible: once rejected, its status cannot be changed through this API. The response distinguishes successfully processed requests from those that encountered errors. Deel scope: time-off:write.',
	},
	'timeOffs.syncFromHris': {
		riskLevel: 'destructive',
		description:
			'Synchronizes time-off requests from an external HRIS into Deel for Global Payroll contracts only. Each record is upserted or deleted based on its external ID — records carrying `deleted: true` are removed while all others are inserted or updated — and Deel calculates the payroll cycle impact of each operation. Deel scope: time-off:write.',
	},
	'timeOffs.update': {
		riskLevel: 'destructive',
		description:
			'Corrects details of an existing time-off request, such as its dates, amount, reason, or time-off type, without requiring the worker to cancel and resubmit it. Applies a partial update identified by time_off_id; only fields included in the request body are modified. Deel scopes: time-off:write, worker:write.',
	},
	'timeOffs.validate': {
		riskLevel: 'read',
		description:
			'Validates a time-off request against policy compliance, available balance, blackout dates, and other rules before the request is created. Call this ahead of submitting the actual time-off request to catch validation errors early and avoid a failed creation attempt. Deel scope: time-off:read.',
	},
	'timeTracking.listInterpretedHours': {
		riskLevel: 'read',
		description:
			'Returns the interpreted approved hours in one of two forms. Cycle form (contract_ids and payroll_event_id): the shifts of a payroll cycle for the given contracts, one page of whole shifts at a time; pass next_cursor back as cursor to read the next page, which is null on the last page. Shift form (contract_id and shift_ids): the named shifts of one contract in one response. Each shift lists its pay lines (category, amount, unit, rate) and whether it was approved on time or late. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: time-tracking:read.',
	},
	'timeTrackingProjects.assignContracts': {
		riskLevel: 'write',
		description:
			'Assigns the project to up to 100 contracts, so their workers can record shifts against it. All or nothing: if any contract cannot take it, nothing is assigned. Contracts already assigned are kept, so a retry gets the same answer. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: time-tracking:write.',
	},
	'timeTrackingProjects.create': {
		riskLevel: 'write',
		description:
			'Creates a project from an external system, with the same rules as a project created in Settings. It is assigned to no contract: assign it through the contracts sub-collection before shifts can use it. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: time-tracking:write.',
	},
	'timeTrackingProjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archives the project and removes it from every contract, so no new shift can use it; existing shifts keep it. This action cannot be undone. Deleting a project already deleted succeeds again and changes nothing. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: time-tracking:write.',
	},
	'timeTrackingProjects.get': {
		riskLevel: 'read',
		description:
			"Retrieves one project, archived ones included, such as the project a shift's project_id points to. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: time-tracking:read, worker:read.",
	},
	'timeTrackingProjects.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's projects, active ones by default, to keep a project catalogue in an ERP or PSA in sync with Deel. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scopes: time-tracking:read, worker:read.",
	},
	'timeTrackingProjects.listContracts': {
		riskLevel: 'read',
		description:
			'Lists the contracts a project is assigned to, with the date each was assigned, to check which workers can record time against it. An archived project has none. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: time-tracking:read.',
	},
	'timeTrackingProjects.removeContract': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the project from one contract when its worker stops working on it, such as when they leave the project in your ERP or PSA, so new shifts on that contract can no longer use it; existing shifts keep it. Removing it from a contract it is not on succeeds and changes nothing. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: time-tracking:write.',
	},
	'timeTrackingProjects.update': {
		riskLevel: 'write',
		description:
			"Changes a project's title, description or external_id; fields not sent keep their value and its contracts are not touched. An archived project cannot change. Beta in Deel: the plugin sends `X-Beta: true`, and Deel may change the route before it becomes stable. Deel scope: time-tracking:write.",
	},
	'timeTrackingTimesheets.downloadFile': {
		riskLevel: 'read',
		description:
			'Reads the timesheet with its file details and returns the uploaded file. Deel answers with a pre-signed S3 link; the plugin downloads the file and returns it, never the link. Deel scope: time-tracking:read.',
	},
	'timeTrackingTimesheets.get': {
		riskLevel: 'read',
		description:
			"Retrieves a timesheet by `timesheet_id`, including its submission, review, and processing status. Pass `expand=file_data` to include file name and download URL in the response. The file's `download_url` (a signed link that expires within minutes) is left out of the answer; timeTrackingTimesheets.downloadFile returns the file itself. Deel scope: time-tracking:read.",
	},
	'timeTrackingTimesheets.review': {
		riskLevel: 'destructive',
		description:
			'Approves or rejects a submitted timesheet; only timesheets in `PENDING_REVIEW` status are eligible, and all associated hours are approved or rejected as a single operation. Deel scope: time-tracking:write.',
	},
	'timeTrackingTimesheets.upload': {
		riskLevel: 'destructive',
		description:
			'Accepts timesheet file metadata and returns a pre-signed `upload_url` together with a new timesheet record `id`. Currently limited to EOR contracts. The plugin asks Deel for an upload form and sends the CSV to it in one call; the answer is the new timesheet record (the signed form is never returned). Deel scope: time-tracking:write.',
	},
	'timesheetPresets.create': {
		riskLevel: 'write',
		description:
			'Attaches one existing root preset to one work statement, creating a contract-level hourly report preset. Requires contracts.edit on the work statement, and each work statement and root preset pair can be attached only once. To create a root preset use `timesheetPresets.createRoot`, or to change an attached preset use `timesheetPresets.update`. Deel scope: timesheets:write.',
	},
	'timesheetPresets.createRoot': {
		riskLevel: 'write',
		description:
			'Creates a new hourly report root preset and initiates asynchronous processing; the response includes an async_task object that can be used to track completion. Deel scope: timesheets:write.',
	},
	'timesheetPresets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes an hourly report preset identified by id. Use this endpoint to disassociate a preset from a contract. Deel scope: timesheets:write.',
	},
	'timesheetPresets.get': {
		riskLevel: 'read',
		description:
			'Retrieves one contract-level hourly report preset, with its root preset details, when you already hold its id. Only active presets are found, and contracts.view_sensitive is needed on the work statement of the preset. To browse the presets of a contract use `timesheetPresets.listForContract`, and for a root preset template use `timesheetPresets.getRoot`. Deel scope: timesheets:read.',
	},
	'timesheetPresets.getRoot': {
		riskLevel: 'read',
		description:
			'Retrieves a single hourly report root preset from your organization when you already know which one you need. Use it to inspect that root preset after choosing it from `timesheetPresets.listRoot`; it does not return presets already attached to a contract. Deel scope: timesheets:read.',
	},
	'timesheetPresets.listForContract': {
		riskLevel: 'read',
		description:
			'Lists the active contract-level hourly report presets of a contract, each with its root preset template details. Use it to find the presets of a contract when you do not already hold a preset id. Requires contracts.view_sensitive on the contract. Deel scope: timesheets:read.',
	},
	'timesheetPresets.listRoot': {
		riskLevel: 'read',
		description:
			'Lists the active hourly report root presets in your organization, which are the templates that can be attached to contract work statements. Use it to find the root preset to attach. Use `timesheetPresets.getRoot` when you already know which one you need. Deel scope: timesheets:read.',
	},
	'timesheetPresets.update': {
		riskLevel: 'write',
		description:
			'Applies a partial update to an existing hourly report preset identified by id. Only fields included in the request body are modified. Deel scope: timesheets:write.',
	},
	'timesheets.create': {
		riskLevel: 'destructive',
		description:
			'Creates a timesheet entry for an hourly contractor, recording the contract, date, hours worked, and an optional description. The entry is immediately placed into a review workflow upon creation. Deel scope: timesheets:write.',
	},
	'timesheets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a timesheet entry. An optional `reason` query parameter may be provided to record the rationale for deletion. Deel scope: timesheets:write.',
	},
	'timesheets.downloadAttachment': {
		riskLevel: 'read',
		description:
			"Finds the timesheet entry in the contract's timesheets (Deel has no single-entry route that carries the attachment; the filters narrow the search) and returns its attached file. Deel answers with a time-limited link; the plugin downloads the file and returns it, never the link. Deel scope: timesheets:read.",
	},
	'timesheets.get': {
		riskLevel: 'read',
		description:
			'Returns a single timesheet entry. Deel scope: timesheets:read.',
	},
	'timesheets.list': {
		riskLevel: 'read',
		description:
			"Lists timesheet entries across all contracts you can access, for a cross-contract view. Organization admins get the organization-wide set, while other callers get only the entries they can access. To stay within one contract use `timesheets.listForContract`, or use `timesheets.get` when you already have an id. The attachments' `download_url` (a signed link that expires within minutes) is left out of the answer; timesheets.downloadAttachment returns the file itself. Deel scope: timesheets:read.",
	},
	'timesheets.listForContract': {
		riskLevel: 'read',
		description:
			"Lists the timesheet entries of one contract, for when you already know the contract. It applies the same access rules as `timesheets.list`, which is the cross-contract list. Use `timesheets.get` when you already have an id. The attachments' `download_url` (a signed link that expires within minutes) is left out of the answer; timesheets.downloadAttachment returns the file itself. Deel scope: timesheets:read.",
	},
	'timesheets.review': {
		riskLevel: 'destructive',
		description:
			'Submits an approve or reject decision for a timesheet entry. Approved timesheets are queued for inclusion in the next payment cycle. Deel scope: timesheets:write.',
	},
	'timesheets.reviewMany': {
		riskLevel: 'destructive',
		description:
			'Review a batch of timesheets to approve or reject submitted work. Deel scope: timesheets:write.',
	},
	'timesheets.update': {
		riskLevel: 'destructive',
		description:
			'Partially updates an existing timesheet entry; only fields supplied in the request body are modified. Both clients and contractors may perform this operation. Deel scope: timesheets:write.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Fetch one worker's SCIM-formatted user profile by their HRIS profile ID. Reach for this when an identity provider or other SCIM client already holds the profile ID.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Lists users in the Deel HRIS using the SCIM user format. Use it to read the list of users through the SCIM interface or to search users by email address.',
	},
	'vendorBills.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new vendor bill in accounts payable, associating it with your organization. Attachments can be added to the bill via a subsequent call using the returned id. Deel scope: treasury-vendorbill:write.',
	},
	'vendorBills.uploadAttachment': {
		riskLevel: 'write',
		description:
			'Attaches a PDF invoice file to an existing vendor bill, submitted as multipart/form-data. The target bill must already exist before this call is made. Deel scope: treasury-vendorbill:write.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Register a webhook subscription so Deel delivers events to your endpoint as they occur, letting you react to changes in real time instead of polling for them. Each delivery is signed so your endpoint can verify it originated from Deel. Deel sends this organization's events (people, contracts, pay) to the URL, so the call is rated destructive: with a permission policy set, it waits for approval. The signing key is not returned: the plugin passes it to the `onSigningKey` option. Deel scope: webhooks:write.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes the specified webhook subscription by its unique identifier. This action cannot be undone. Deel scope: webhooks:write.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			"Retrieves the full configuration of a single webhook subscription by its id, including its signing key for verifying incoming payload signatures. Use this to check the current status and events of a subscription before updating it via PATCH or deleting it via `webhooks.delete`. The subscription's signing key is not returned: the plugin passes it to the `onSigningKey` option. Deel scope: webhooks:read.",
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Lists every webhook subscription configured for the organization. Use this to find the id of a specific subscription before retrieving, updating, or deleting it, or to audit which events are currently wired up. The signing key is not returned: the plugin passes it to the `onSigningKey` option. Deel scope: webhooks:read.',
	},
	'webhooks.listEventTypes': {
		riskLevel: 'read',
		description:
			'Lists the catalog of webhook event types available on the platform. Use this to discover valid event identifiers before populating the events array when creating a webhook via `webhooks.create` or updating one via `webhooks.update`. Deel scope: webhooks:read.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Updates one or more fields of an existing webhook subscription without recreating it — for example, enabling or disabling delivery, changing the events it is subscribed to, or opting it in to also receive events from child organizations. Use this after creating a webhook via `webhooks.create` whenever its configuration needs to change. Changing the URL or events changes where this organization's events go, so the call is rated destructive: with a permission policy set, it waits for approval. The signing key is not returned: the plugin passes it to the `onSigningKey` option. Deel scope: webhooks:write.",
	},
	'workStatementPaymentPolicies.create': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to define a payment cycle once and reuse it, rather than repeating the same cycle fields on every contract you create. The returned policy ID can be referenced when creating contracts. Both the policy name and the combination of cycle settings must be unique within the organization. Deel scope: contracts:write.',
	},
	'workStatementPaymentPolicies.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to discover the payment policies configured for the authenticated organization and to pick the policy ID to reference when creating a contract. A payment policy is a reusable payment cycle configuration — when a cycle ends, when payment falls due, and whether payment moves earlier when the due date lands on a weekend. Deel scope: contracts:read.',
	},
	'workerRelationTypes.create': {
		riskLevel: 'write',
		description:
			'Creates a worker relation type for your HRIS organization, defining a named parent-child relationship. Use it before linking profiles to each other, because creating worker relations between profiles requires an existing relation type. Deel scope: organizations:write.',
	},
	'workerRelationTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a worker relation type that is identified by its Deel type id. Use it when you hold the Deel type id; `workerRelationTypes.deleteByExternalId`, which deletes the type by its external id, is the alternative when the type is tracked by your own external id. This action is irreversible. Deel scope: organizations:write.',
	},
	'workerRelationTypes.deleteByExternalId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes the worker relation type. Deel scope: organizations:write.',
	},
	'workerRelationTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all configured worker relation types available in the organization, which define the valid relationship categories that can be assigned when creating or upserting worker relations. Deel scope: organizations:read.',
	},
	'workerRelationTypes.update': {
		riskLevel: 'write',
		description:
			'Applies a partial update to an existing worker relation type. Only fields provided in the request body are modified; omitted fields retain their current values. Deel scope: organizations:write.',
	},
	'workerRelationTypes.updateByExternalId': {
		riskLevel: 'write',
		description:
			'Applies a partial update to a worker relation type. Only fields included in the request body are modified; omitted fields retain their current values. Deel scope: organizations:write.',
	},
	'workerRelations.create': {
		riskLevel: 'write',
		description:
			'Establishes a hierarchical relationship between a worker and one or more subordinates. The request body must identify both the parent worker and the subordinate profiles to be linked. Deel scope: profile:write.',
	},
	'workerRelations.createByExternalId': {
		riskLevel: 'write',
		description:
			'Creates a hierarchical worker relation between a worker and their subordinates, using external IDs to identify all parties. The request body must supply the external IDs of both the parent and child workers along with the relation type. Deel scope: profile:write.',
	},
	'workerRelations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the worker relation. This operation removes all hierarchical associations (parent and child) linked to that profile. Deel scope: profile:write.',
	},
	'workerRelations.deleteByExternalId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the worker relation identified by the given external ID. This operation removes all hierarchical associations (parent and child) linked to that relation. Deel scope: profile:write.',
	},
	'workerRelations.list': {
		riskLevel: 'read',
		description:
			'Returns all worker relations associated with the HrisProfile, including both parent and child relationships. Deel scope: profile:read.',
	},
	'workerRelations.listByExternalId': {
		riskLevel: 'read',
		description:
			'Lists the parent and child worker relations of a profile that is identified by its external id, with external ids included alongside the Deel ids. Use it when your system holds the external id rather than the Deel id; to look the profile up by its Deel id, use `workerRelations.list` instead, which lists the same relations for a profile addressed by its Deel id. Deel scope: profile:read.',
	},
	'workerRelations.setChild': {
		riskLevel: 'destructive',
		description:
			'Replaces all child relationships of a given type for the specified HRIS profile. Any existing child relationships of that type not included in the request will be removed. The call replaces every child relation of that type, so it is rated destructive: with a permission policy set, it waits for approval. Deel scope: profile:write.',
	},
	'workerRelations.setChildByExternalId': {
		riskLevel: 'destructive',
		description:
			'Creates or replaces the child worker relation for the HrisProfile identified by the given external ID. If a child relation already exists for this profile, it is overwritten with the supplied data. The call replaces the child relation, so it is rated destructive: with a permission policy set, it waits for approval. Deel scope: profile:write.',
	},
	'workerRelations.setParent': {
		riskLevel: 'write',
		description:
			'Creates or replaces the parent worker relation for the HrisProfile. If a parent relation already exists for this profile, it is overwritten with the supplied data. Deel scope: profile:write.',
	},
	'workerRelations.setParentByExternalId': {
		riskLevel: 'write',
		description:
			'Sets or replaces the parent relationship for the specified HRIS profile, using external identifiers. Pass null as parent_profile_external_id to remove the existing parent relationship. Deel scope: profile:write.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof deelEndpointsNested>;
