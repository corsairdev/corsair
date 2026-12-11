// Generated with endpoints/operation-types.ts from Factorial's OpenAPI spec:
// one entry per operation in factorial-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { factorialSchemaEntry } from './openapi-schema';
import { createFactorialOperation as op } from './operations';

export const factorialEndpointsNested = {
	absences: {
		get: op('absences.get'),
		list: op('absences.list'),
	},
	accountingSettings: {
		get: op('accountingSettings.get'),
		list: op('accountingSettings.list'),
		upsert: op('accountingSettings.upsert'),
	},
	accounts: {
		create: op('accounts.create'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		update: op('accounts.update'),
	},
	additionalCompensations: {
		create: op('additionalCompensations.create'),
		delete: op('additionalCompensations.delete'),
		get: op('additionalCompensations.get'),
		list: op('additionalCompensations.list'),
		update: op('additionalCompensations.update'),
	},
	agreements: {
		bulkInitiate: op('agreements.bulkInitiate'),
		get: op('agreements.get'),
		initiate: op('agreements.initiate'),
		list: op('agreements.list'),
	},
	allowanceIncidences: {
		create: op('allowanceIncidences.create'),
		delete: op('allowanceIncidences.delete'),
		get: op('allowanceIncidences.get'),
		list: op('allowanceIncidences.list'),
		update: op('allowanceIncidences.update'),
	},
	allowanceStats: {
		get: op('allowanceStats.get'),
		list: op('allowanceStats.list'),
	},
	allowances: {
		create: op('allowances.create'),
		delete: op('allowances.delete'),
		deleteWithAltAllowance: op('allowances.deleteWithAltAllowance'),
		get: op('allowances.get'),
		list: op('allowances.list'),
		update: op('allowances.update'),
	},
	answers: {
		create: op('answers.create'),
		get: op('answers.get'),
		list: op('answers.list'),
	},
	applicationPhases: {
		get: op('applicationPhases.get'),
		list: op('applicationPhases.list'),
	},
	applications: {
		apply: op('applications.apply'),
		create: op('applications.create'),
		delete: op('applications.delete'),
		get: op('applications.get'),
		list: op('applications.list'),
		moveToPhase: op('applications.moveToPhase'),
		update: op('applications.update'),
	},
	assetCategories: {
		get: op('assetCategories.get'),
		list: op('assetCategories.list'),
	},
	bankAccounts: {
		createManual: op('bankAccounts.createManual'),
		get: op('bankAccounts.get'),
		list: op('bankAccounts.list'),
	},
	blockedPeriods: {
		create: op('blockedPeriods.create'),
		delete: op('blockedPeriods.delete'),
		get: op('blockedPeriods.get'),
		list: op('blockedPeriods.list'),
		update: op('blockedPeriods.update'),
	},
	breakConfigurations: {
		create: op('breakConfigurations.create'),
		get: op('breakConfigurations.get'),
		list: op('breakConfigurations.list'),
		update: op('breakConfigurations.update'),
	},
	budgetOptions: {
		get: op('budgetOptions.get'),
		list: op('budgetOptions.list'),
	},
	budgetStrategies: {
		create: op('budgetStrategies.create'),
		delete: op('budgetStrategies.delete'),
		get: op('budgetStrategies.get'),
		list: op('budgetStrategies.list'),
		update: op('budgetStrategies.update'),
	},
	candidateSources: {
		get: op('candidateSources.get'),
		list: op('candidateSources.list'),
	},
	candidates: {
		create: op('candidates.create'),
		delete: op('candidates.delete'),
		get: op('candidates.get'),
		list: op('candidates.list'),
		update: op('candidates.update'),
	},
	cardPayments: {
		get: op('cardPayments.get'),
		list: op('cardPayments.list'),
	},
	categories: {
		get: op('categories.get'),
		list: op('categories.list'),
	},
	codes: {
		create: op('codes.create'),
		delete: op('codes.delete'),
		list: op('codes.list'),
		update: op('codes.update'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
		update: op('comments.update'),
	},
	companyEmployeeScoreScales: {
		get: op('companyEmployeeScoreScales.get'),
		list: op('companyEmployeeScoreScales.list'),
		set: op('companyEmployeeScoreScales.set'),
	},
	companyHolidays: {
		get: op('companyHolidays.get'),
		list: op('companyHolidays.list'),
	},
	compensations: {
		create: op('compensations.create'),
		delete: op('compensations.delete'),
		get: op('compensations.get'),
		list: op('compensations.list'),
		update: op('compensations.update'),
	},
	concepts: {
		create: op('concepts.create'),
		get: op('concepts.get'),
		list: op('concepts.list'),
		update: op('concepts.update'),
	},
	contacts: {
		create: op('contacts.create'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	contractActivityPeriods: {
		list: op('contractActivityPeriods.list'),
	},
	contractChanges: {
		get: op('contractChanges.get'),
		list: op('contractChanges.list'),
	},
	contractTemplates: {
		get: op('contractTemplates.get'),
		list: op('contractTemplates.list'),
	},
	contractVersionHistories: {
		get: op('contractVersionHistories.get'),
		list: op('contractVersionHistories.list'),
	},
	contractVersionMetaData: {
		list: op('contractVersionMetaData.list'),
	},
	contractVersions: {
		create: op('contractVersions.create'),
		delete: op('contractVersions.delete'),
		get: op('contractVersions.get'),
		list: op('contractVersions.list'),
		update: op('contractVersions.update'),
	},
	contracts: {
		get: op('contracts.get'),
		list: op('contracts.list'),
	},
	costCenterMemberships: {
		bulkCreateUpdate: op('costCenterMemberships.bulkCreateUpdate'),
		list: op('costCenterMemberships.list'),
	},
	costCenters: {
		create: op('costCenters.create'),
		delete: op('costCenters.delete'),
		edit: op('costCenters.edit'),
		get: op('costCenters.get'),
		list: op('costCenters.list'),
	},
	credentials: {
		list: op('credentials.list'),
	},
	customResourcesValues: {
		create: op('customResourcesValues.create'),
		get: op('customResourcesValues.get'),
		list: op('customResourcesValues.list'),
	},
	cycles: {
		get: op('cycles.get'),
		list: op('cycles.list'),
	},
	dayConfigurations: {
		bulkCud: op('dayConfigurations.bulkCud'),
		get: op('dayConfigurations.get'),
		list: op('dayConfigurations.list'),
	},
	documents: {
		delete: op('documents.delete'),
		get: op('documents.get'),
		list: op('documents.list'),
		moveToTrashBin: op('documents.moveToTrashBin'),
		restoreFromTrashBin: op('documents.restoreFromTrashBin'),
		update: op('documents.update'),
	},
	editTimesheetRequests: {
		create: op('editTimesheetRequests.create'),
		delete: op('editTimesheetRequests.delete'),
		get: op('editTimesheetRequests.get'),
		list: op('editTimesheetRequests.list'),
		update: op('editTimesheetRequests.update'),
	},
	employeeScoreScales: {
		get: op('employeeScoreScales.get'),
		list: op('employeeScoreScales.list'),
	},
	employees: {
		createWithContract: op('employees.createWithContract'),
		get: op('employees.get'),
		invite: op('employees.invite'),
		list: op('employees.list'),
		setRegularAccessStartDate: op('employees.setRegularAccessStartDate'),
		terminate: op('employees.terminate'),
		unterminate: op('employees.unterminate'),
		update: op('employees.update'),
	},
	employeesCompensations: {
		create: op('employeesCompensations.create'),
		delete: op('employeesCompensations.delete'),
		get: op('employeesCompensations.get'),
		list: op('employeesCompensations.list'),
		update: op('employeesCompensations.update'),
	},
	estimatedTimes: {
		list: op('estimatedTimes.list'),
	},
	evaluationForms: {
		get: op('evaluationForms.get'),
		list: op('evaluationForms.list'),
		saveAsTemplate: op('evaluationForms.saveAsTemplate'),
	},
	expensables: {
		bulkSetToPaid: op('expensables.bulkSetToPaid'),
		get: op('expensables.get'),
		list: op('expensables.list'),
		updateReimbursableAmount: op('expensables.updateReimbursableAmount'),
	},
	expenseRecords: {
		get: op('expenseRecords.get'),
		list: op('expenseRecords.list'),
	},
	expenses: {
		get: op('expenses.get'),
		list: op('expenses.list'),
	},
	exportableExpenses: {
		list: op('exportableExpenses.list'),
	},
	familySituations: {
		create: op('familySituations.create'),
		list: op('familySituations.list'),
		update: op('familySituations.update'),
	},
	feedbacks: {
		create: op('feedbacks.create'),
		delete: op('feedbacks.delete'),
		get: op('feedbacks.get'),
		list: op('feedbacks.list'),
		update: op('feedbacks.update'),
	},
	fields: {
		create: op('fields.create'),
		delete: op('fields.delete'),
		get: op('fields.get'),
		list: op('fields.list'),
	},
	financialDocuments: {
		get: op('financialDocuments.get'),
		list: op('financialDocuments.list'),
		update: op('financialDocuments.update'),
	},
	folders: {
		create: op('folders.create'),
		get: op('folders.get'),
		list: op('folders.list'),
		update: op('folders.update'),
	},
	frenchContractTypes: {
		get: op('frenchContractTypes.get'),
		list: op('frenchContractTypes.list'),
	},
	frenchLeaveDayCounts: {
		list: op('frenchLeaveDayCounts.list'),
	},
	germanContractTypes: {
		get: op('germanContractTypes.get'),
		list: op('germanContractTypes.list'),
	},
	germanEmployeeData: {
		create: op('germanEmployeeData.create'),
		get: op('germanEmployeeData.get'),
		list: op('germanEmployeeData.list'),
		update: op('germanEmployeeData.update'),
	},
	groups: {
		archive: op('groups.archive'),
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	hiringStages: {
		get: op('hiringStages.get'),
		list: op('hiringStages.list'),
	},
	identifiers: {
		create: op('identifiers.create'),
		delete: op('identifiers.delete'),
		get: op('identifiers.get'),
		list: op('identifiers.list'),
		update: op('identifiers.update'),
	},
	imputableProjects: {
		get: op('imputableProjects.get'),
		list: op('imputableProjects.list'),
	},
	incidences: {
		get: op('incidences.get'),
		list: op('incidences.list'),
		update: op('incidences.update'),
	},
	installationSettings: {
		list: op('installationSettings.list'),
	},
	installations: {
		create: op('installations.create'),
	},
	itAssetModels: {
		create: op('itAssetModels.create'),
		get: op('itAssetModels.get'),
		list: op('itAssetModels.list'),
		update: op('itAssetModels.update'),
	},
	itAssets: {
		create: op('itAssets.create'),
		delete: op('itAssets.delete'),
		get: op('itAssets.get'),
		list: op('itAssets.list'),
		update: op('itAssets.update'),
	},
	jobPostings: {
		create: op('jobPostings.create'),
		delete: op('jobPostings.delete'),
		duplicate: op('jobPostings.duplicate'),
		get: op('jobPostings.get'),
		list: op('jobPostings.list'),
		update: op('jobPostings.update'),
	},
	journalEntries: {
		create: op('journalEntries.create'),
		get: op('journalEntries.get'),
		list: op('journalEntries.list'),
	},
	journalLines: {
		get: op('journalLines.get'),
		list: op('journalLines.list'),
	},
	leaveTypes: {
		create: op('leaveTypes.create'),
		get: op('leaveTypes.get'),
		list: op('leaveTypes.list'),
		update: op('leaveTypes.update'),
	},
	leaves: {
		approve: op('leaves.approve'),
		approveAll: op('leaves.approveAll'),
		bulkDelete: op('leaves.bulkDelete'),
		create: op('leaves.create'),
		delete: op('leaves.delete'),
		get: op('leaves.get'),
		list: op('leaves.list'),
		reject: op('leaves.reject'),
		update: op('leaves.update'),
	},
	ledgerAccountResources: {
		get: op('ledgerAccountResources.get'),
		list: op('ledgerAccountResources.list'),
		upsert: op('ledgerAccountResources.upsert'),
	},
	legalEntities: {
		create: op('legalEntities.create'),
		get: op('legalEntities.get'),
		list: op('legalEntities.list'),
	},
	legalEntityChanges: {
		create: op('legalEntityChanges.create'),
	},
	levels: {
		get: op('levels.get'),
		list: op('levels.list'),
	},
	locations: {
		create: op('locations.create'),
		delete: op('locations.delete'),
		get: op('locations.get'),
		list: op('locations.list'),
		update: op('locations.update'),
	},
	materializedApprovalsFlows: {
		approveResource: op('materializedApprovalsFlows.approveResource'),
		rejectResource: op('materializedApprovalsFlows.rejectResource'),
	},
	materializedProcesses: {
		create: op('materializedProcesses.create'),
	},
	materializedTemplates: {
		list: op('materializedTemplates.list'),
	},
	memberships: {
		create: op('memberships.create'),
		delete: op('memberships.delete'),
		get: op('memberships.get'),
		list: op('memberships.list'),
		move: op('memberships.move'),
		update: op('memberships.update'),
	},
	messages: {
		get: op('messages.get'),
		list: op('messages.list'),
	},
	mileages: {
		get: op('mileages.get'),
		list: op('mileages.list'),
	},
	newHires: {
		get: op('newHires.get'),
		list: op('newHires.list'),
	},
	nodeAttributes: {
		list: op('nodeAttributes.list'),
	},
	openShifts: {
		list: op('openShifts.list'),
	},
	options: {
		create: op('options.create'),
		get: op('options.get'),
		list: op('options.list'),
	},
	overlapPeriods: {
		create: op('overlapPeriods.create'),
		delete: op('overlapPeriods.delete'),
		get: op('overlapPeriods.get'),
		list: op('overlapPeriods.list'),
		update: op('overlapPeriods.update'),
	},
	overtimeRequests: {
		approve: op('overtimeRequests.approve'),
		create: op('overtimeRequests.create'),
		delete: op('overtimeRequests.delete'),
		get: op('overtimeRequests.get'),
		list: op('overtimeRequests.list'),
		reject: op('overtimeRequests.reject'),
		update: op('overtimeRequests.update'),
	},
	payrollResults: {
		bulkCreate: op('payrollResults.bulkCreate'),
		get: op('payrollResults.get'),
		list: op('payrollResults.list'),
	},
	payrollRunEmployeesCompensations: {
		get: op('payrollRunEmployeesCompensations.get'),
		list: op('payrollRunEmployeesCompensations.list'),
	},
	payrollRuns: {
		get: op('payrollRuns.get'),
		list: op('payrollRuns.list'),
	},
	perDiems: {
		get: op('perDiems.get'),
		list: op('perDiems.list'),
	},
	personalChanges: {
		get: op('personalChanges.get'),
		list: op('personalChanges.list'),
	},
	plannedBreaks: {
		bulkCreate: op('plannedBreaks.bulkCreate'),
		get: op('plannedBreaks.get'),
		list: op('plannedBreaks.list'),
	},
	plannedRecords: {
		bulkCreate: op('plannedRecords.bulkCreate'),
		delete: op('plannedRecords.delete'),
		get: op('plannedRecords.get'),
		list: op('plannedRecords.list'),
		update: op('plannedRecords.update'),
	},
	planningVersions: {
		bulkCreate: op('planningVersions.bulkCreate'),
		create: op('planningVersions.create'),
		delete: op('planningVersions.delete'),
		list: op('planningVersions.list'),
		update: op('planningVersions.update'),
	},
	poFieldValues: {
		get: op('poFieldValues.get'),
		list: op('poFieldValues.list'),
	},
	poLineItems: {
		get: op('poLineItems.get'),
		list: op('poLineItems.list'),
	},
	poTemplateFieldDefinitions: {
		get: op('poTemplateFieldDefinitions.get'),
		list: op('poTemplateFieldDefinitions.list'),
	},
	poTemplateVersions: {
		get: op('poTemplateVersions.get'),
		list: op('poTemplateVersions.list'),
	},
	poTemplates: {
		get: op('poTemplates.get'),
		list: op('poTemplates.list'),
	},
	policies: {
		create: op('policies.create'),
		delete: op('policies.delete'),
		get: op('policies.get'),
		list: op('policies.list'),
		update: op('policies.update'),
	},
	policyAssignments: {
		create: op('policyAssignments.create'),
		delete: op('policyAssignments.delete'),
		get: op('policyAssignments.get'),
		list: op('policyAssignments.list'),
		update: op('policyAssignments.update'),
	},
	policyPeriods: {
		changeStatus: op('policyPeriods.changeStatus'),
	},
	policyTimelines: {
		list: op('policyTimelines.list'),
	},
	portugueseContractTypes: {
		get: op('portugueseContractTypes.get'),
		list: op('portugueseContractTypes.list'),
	},
	posts: {
		create: op('posts.create'),
		delete: op('posts.delete'),
		get: op('posts.get'),
		list: op('posts.list'),
		update: op('posts.update'),
	},
	processes: {
		get: op('processes.get'),
		list: op('processes.list'),
	},
	projectTasks: {
		bulkDestroy: op('projectTasks.bulkDestroy'),
		bulkDuplicate: op('projectTasks.bulkDuplicate'),
		get: op('projectTasks.get'),
		list: op('projectTasks.list'),
	},
	projectWorkers: {
		bulkAssign: op('projectWorkers.bulkAssign'),
		bulkCreate: op('projectWorkers.bulkCreate'),
		create: op('projectWorkers.create'),
		get: op('projectWorkers.get'),
		list: op('projectWorkers.list'),
		unassign: op('projectWorkers.unassign'),
	},
	projects: {
		activate: op('projects.activate'),
		changeAssignment: op('projects.changeAssignment'),
		changeStatus: op('projects.changeStatus'),
		close: op('projects.close'),
		create: op('projects.create'),
		get: op('projects.get'),
		list: op('projects.list'),
		softDelete: op('projects.softDelete'),
		update: op('projects.update'),
	},
	purchaseOrders: {
		create: op('purchaseOrders.create'),
		get: op('purchaseOrders.get'),
		list: op('purchaseOrders.list'),
		update: op('purchaseOrders.update'),
	},
	purchaseRequests: {
		get: op('purchaseRequests.get'),
		list: op('purchaseRequests.list'),
	},
	questions: {
		create: op('questions.create'),
		delete: op('questions.delete'),
		get: op('questions.get'),
		list: op('questions.list'),
		update: op('questions.update'),
	},
	rates: {
		get: op('rates.get'),
		list: op('rates.list'),
	},
	referenceContracts: {
		list: op('referenceContracts.list'),
	},
	rejectionReasons: {
		get: op('rejectionReasons.get'),
		list: op('rejectionReasons.list'),
	},
	resourceFields: {
		create: op('resourceFields.create'),
		get: op('resourceFields.get'),
		list: op('resourceFields.list'),
	},
	resources: {
		get: op('resources.get'),
		list: op('resources.list'),
	},
	reviewEvaluationAnswers: {
		list: op('reviewEvaluationAnswers.list'),
	},
	reviewEvaluationScores: {
		get: op('reviewEvaluationScores.get'),
		list: op('reviewEvaluationScores.list'),
	},
	reviewEvaluations: {
		get: op('reviewEvaluations.get'),
		list: op('reviewEvaluations.list'),
		replaceReviewer: op('reviewEvaluations.replaceReviewer'),
	},
	reviewOwners: {
		bulkCreate: op('reviewOwners.bulkCreate'),
		delete: op('reviewOwners.delete'),
		list: op('reviewOwners.list'),
	},
	reviewProcessCustomTemplates: {
		get: op('reviewProcessCustomTemplates.get'),
		list: op('reviewProcessCustomTemplates.list'),
	},
	reviewProcessEstimatedTargets: {
		list: op('reviewProcessEstimatedTargets.list'),
	},
	reviewProcessTargets: {
		addPeers: op('reviewProcessTargets.addPeers'),
		bulkCreate: op('reviewProcessTargets.bulkCreate'),
		delete: op('reviewProcessTargets.delete'),
		get: op('reviewProcessTargets.get'),
		list: op('reviewProcessTargets.list'),
		removePeerEvaluations: op('reviewProcessTargets.removePeerEvaluations'),
	},
	reviewProcesses: {
		create: op('reviewProcesses.create'),
		createFromTemplate: op('reviewProcesses.createFromTemplate'),
		delete: op('reviewProcesses.delete'),
		duplicate: op('reviewProcesses.duplicate'),
		get: op('reviewProcesses.get'),
		list: op('reviewProcesses.list'),
		remindInBulk: op('reviewProcesses.remindInBulk'),
		removeSchedule: op('reviewProcesses.removeSchedule'),
		reopen: op('reviewProcesses.reopen'),
		schedule: op('reviewProcesses.schedule'),
		start: op('reviewProcesses.start'),
		stop: op('reviewProcesses.stop'),
		toggleArchive: op('reviewProcesses.toggleArchive'),
		updateAgreementsConfiguration: op(
			'reviewProcesses.updateAgreementsConfiguration',
		),
		updateBasicInfo: op('reviewProcesses.updateBasicInfo'),
		updateCompetenciesAssessmentsConfiguration: op(
			'reviewProcesses.updateCompetenciesAssessmentsConfiguration',
		),
		updateDeadline: op('reviewProcesses.updateDeadline'),
		updateEmployeeScoreConfiguration: op(
			'reviewProcesses.updateEmployeeScoreConfiguration',
		),
		updateReviewerStrategies: op('reviewProcesses.updateReviewerStrategies'),
		updateSchedule: op('reviewProcesses.updateSchedule'),
		updateTargetStrategy: op('reviewProcesses.updateTargetStrategy'),
	},
	reviewQuestionnaireByStrategies: {
		get: op('reviewQuestionnaireByStrategies.get'),
		list: op('reviewQuestionnaireByStrategies.list'),
		updateDefaultRatingScale: op(
			'reviewQuestionnaireByStrategies.updateDefaultRatingScale',
		),
		updateQuestionnaireForStrategy: op(
			'reviewQuestionnaireByStrategies.updateQuestionnaireForStrategy',
		),
	},
	reviewVisibilitySettings: {
		list: op('reviewVisibilitySettings.list'),
		update: op('reviewVisibilitySettings.update'),
	},
	reviews: {
		bulkCreate: op('reviews.bulkCreate'),
		bulkDestroy: op('reviews.bulkDestroy'),
		list: op('reviews.list'),
	},
	roles: {
		get: op('roles.get'),
		list: op('roles.list'),
	},
	schedules: {
		create: op('schedules.create'),
		get: op('schedules.get'),
		list: op('schedules.list'),
		toggleArchive: op('schedules.toggleArchive'),
		update: op('schedules.update'),
	},
	schemas: {
		create: op('schemas.create'),
		get: op('schemas.get'),
		list: op('schemas.list'),
	},
	sessionAccessMemberships: {
		bulkCreate: op('sessionAccessMemberships.bulkCreate'),
		bulkDestroy: op('sessionAccessMemberships.bulkDestroy'),
		get: op('sessionAccessMemberships.get'),
		list: op('sessionAccessMemberships.list'),
	},
	sessionAttendances: {
		bulkUpdate: op('sessionAttendances.bulkUpdate'),
		get: op('sessionAttendances.get'),
		list: op('sessionAttendances.list'),
	},
	sessions: {
		create: op('sessions.create'),
		delete: op('sessions.delete'),
		get: op('sessions.get'),
		list: op('sessions.list'),
		update: op('sessions.update'),
	},
	shiftManagementShifts: {
		bulkCreate: op('shiftManagementShifts.bulkCreate'),
		bulkDelete: op('shiftManagementShifts.bulkDelete'),
		create: op('shiftManagementShifts.create'),
		delete: op('shiftManagementShifts.delete'),
		get: op('shiftManagementShifts.get'),
		list: op('shiftManagementShifts.list'),
	},
	shifts: {
		autofill: op('shifts.autofill'),
		breakEnd: op('shifts.breakEnd'),
		breakStart: op('shifts.breakStart'),
		clockIn: op('shifts.clockIn'),
		clockOut: op('shifts.clockOut'),
		create: op('shifts.create'),
		delete: op('shifts.delete'),
		get: op('shifts.get'),
		list: op('shifts.list'),
		toggleClock: op('shifts.toggleClock'),
		update: op('shifts.update'),
	},
	spanishContractTypes: {
		create: op('spanishContractTypes.create'),
		get: op('spanishContractTypes.get'),
		list: op('spanishContractTypes.list'),
	},
	spanishEducationLevels: {
		create: op('spanishEducationLevels.create'),
		get: op('spanishEducationLevels.get'),
		list: op('spanishEducationLevels.list'),
	},
	spanishProfessionalCategories: {
		create: op('spanishProfessionalCategories.create'),
		get: op('spanishProfessionalCategories.get'),
		list: op('spanishProfessionalCategories.list'),
	},
	spanishWorkingDayTypes: {
		create: op('spanishWorkingDayTypes.create'),
		get: op('spanishWorkingDayTypes.get'),
		list: op('spanishWorkingDayTypes.list'),
	},
	splitCustomTimeRangeCategories: {
		get: op('splitCustomTimeRangeCategories.get'),
		list: op('splitCustomTimeRangeCategories.list'),
	},
	subprojects: {
		create: op('subprojects.create'),
		delete: op('subprojects.delete'),
		get: op('subprojects.get'),
		list: op('subprojects.list'),
		rename: op('subprojects.rename'),
		update: op('subprojects.update'),
	},
	summaries: {
		get: op('summaries.get'),
		list: op('summaries.list'),
	},
	supplements: {
		create: op('supplements.create'),
		delete: op('supplements.delete'),
		get: op('supplements.get'),
		list: op('supplements.list'),
		update: op('supplements.update'),
	},
	syncRuns: {
		create: op('syncRuns.create'),
		get: op('syncRuns.get'),
		list: op('syncRuns.list'),
	},
	syncableStates: {
		get: op('syncableStates.get'),
		list: op('syncableStates.list'),
	},
	syncableSyncRuns: {
		bulkUpsert: op('syncableSyncRuns.bulkUpsert'),
		get: op('syncableSyncRuns.get'),
		list: op('syncableSyncRuns.list'),
		update: op('syncableSyncRuns.update'),
	},
	targetManagers: {
		get: op('targetManagers.get'),
		list: op('targetManagers.list'),
	},
	taskFiles: {
		delete: op('taskFiles.delete'),
		get: op('taskFiles.get'),
		list: op('taskFiles.list'),
	},
	tasks: {
		bulkCreate: op('tasks.bulkCreate'),
		bulkDelete: op('tasks.bulkDelete'),
		bulkUpdate: op('tasks.bulkUpdate'),
		copy: op('tasks.copy'),
		create: op('tasks.create'),
		createComment: op('tasks.createComment'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
	taxRates: {
		create: op('taxRates.create'),
		get: op('taxRates.get'),
		list: op('taxRates.list'),
		update: op('taxRates.update'),
	},
	taxTypes: {
		create: op('taxTypes.create'),
		get: op('taxTypes.get'),
		list: op('taxTypes.list'),
		update: op('taxTypes.update'),
	},
	taxonomies: {
		get: op('taxonomies.get'),
		list: op('taxonomies.list'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		move: op('teams.move'),
		update: op('teams.update'),
	},
	terminations: {
		get: op('terminations.get'),
		list: op('terminations.list'),
	},
	timeRecords: {
		bulkDelete: op('timeRecords.bulkDelete'),
		bulkProcess: op('timeRecords.bulkProcess'),
		create: op('timeRecords.create'),
		delete: op('timeRecords.delete'),
		get: op('timeRecords.get'),
		list: op('timeRecords.list'),
		updateObservations: op('timeRecords.updateObservations'),
		updateProjectWorker: op('timeRecords.updateProjectWorker'),
	},
	timeSettingsBreakConfigurations: {
		create: op('timeSettingsBreakConfigurations.create'),
		get: op('timeSettingsBreakConfigurations.get'),
		list: op('timeSettingsBreakConfigurations.list'),
		update: op('timeSettingsBreakConfigurations.update'),
	},
	trainingClasses: {
		create: op('trainingClasses.create'),
		delete: op('trainingClasses.delete'),
		get: op('trainingClasses.get'),
		list: op('trainingClasses.list'),
		update: op('trainingClasses.update'),
	},
	trainingMemberships: {
		bulkCreate: op('trainingMemberships.bulkCreate'),
		bulkDestroy: op('trainingMemberships.bulkDestroy'),
		get: op('trainingMemberships.get'),
		list: op('trainingMemberships.list'),
		update: op('trainingMemberships.update'),
	},
	trainings: {
		bulkDelete: op('trainings.bulkDelete'),
		bulkUpdateCatalog: op('trainings.bulkUpdateCatalog'),
		create: op('trainings.create'),
		delete: op('trainings.delete'),
		get: op('trainings.get'),
		list: op('trainings.list'),
		update: op('trainings.update'),
		updateStatus: op('trainings.updateStatus'),
	},
	trainingsCategories: {
		create: op('trainingsCategories.create'),
		delete: op('trainingsCategories.delete'),
		get: op('trainingsCategories.get'),
		list: op('trainingsCategories.list'),
	},
	transactions: {
		get: op('transactions.get'),
		list: op('transactions.list'),
	},
	treeNodes: {
		list: op('treeNodes.list'),
	},
	types: {
		get: op('types.get'),
		list: op('types.list'),
	},
	values: {
		create: op('values.create'),
		get: op('values.get'),
		list: op('values.list'),
		update: op('values.update'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
	workAreas: {
		archive: op('workAreas.archive'),
		create: op('workAreas.create'),
		get: op('workAreas.get'),
		list: op('workAreas.list'),
		unarchive: op('workAreas.unarchive'),
		update: op('workAreas.update'),
	},
	workedTimes: {
		get: op('workedTimes.get'),
		list: op('workedTimes.list'),
	},
} as const;

export const factorialEndpointSchemas = {
	'absences.get': factorialSchemaEntry('absences.get'),
	'absences.list': factorialSchemaEntry('absences.list'),
	'accountingSettings.get': factorialSchemaEntry('accountingSettings.get'),
	'accountingSettings.list': factorialSchemaEntry('accountingSettings.list'),
	'accountingSettings.upsert': factorialSchemaEntry(
		'accountingSettings.upsert',
	),
	'accounts.create': factorialSchemaEntry('accounts.create'),
	'accounts.get': factorialSchemaEntry('accounts.get'),
	'accounts.list': factorialSchemaEntry('accounts.list'),
	'accounts.update': factorialSchemaEntry('accounts.update'),
	'additionalCompensations.create': factorialSchemaEntry(
		'additionalCompensations.create',
	),
	'additionalCompensations.delete': factorialSchemaEntry(
		'additionalCompensations.delete',
	),
	'additionalCompensations.get': factorialSchemaEntry(
		'additionalCompensations.get',
	),
	'additionalCompensations.list': factorialSchemaEntry(
		'additionalCompensations.list',
	),
	'additionalCompensations.update': factorialSchemaEntry(
		'additionalCompensations.update',
	),
	'agreements.bulkInitiate': factorialSchemaEntry('agreements.bulkInitiate'),
	'agreements.get': factorialSchemaEntry('agreements.get'),
	'agreements.initiate': factorialSchemaEntry('agreements.initiate'),
	'agreements.list': factorialSchemaEntry('agreements.list'),
	'allowanceIncidences.create': factorialSchemaEntry(
		'allowanceIncidences.create',
	),
	'allowanceIncidences.delete': factorialSchemaEntry(
		'allowanceIncidences.delete',
	),
	'allowanceIncidences.get': factorialSchemaEntry('allowanceIncidences.get'),
	'allowanceIncidences.list': factorialSchemaEntry('allowanceIncidences.list'),
	'allowanceIncidences.update': factorialSchemaEntry(
		'allowanceIncidences.update',
	),
	'allowanceStats.get': factorialSchemaEntry('allowanceStats.get'),
	'allowanceStats.list': factorialSchemaEntry('allowanceStats.list'),
	'allowances.create': factorialSchemaEntry('allowances.create'),
	'allowances.delete': factorialSchemaEntry('allowances.delete'),
	'allowances.deleteWithAltAllowance': factorialSchemaEntry(
		'allowances.deleteWithAltAllowance',
	),
	'allowances.get': factorialSchemaEntry('allowances.get'),
	'allowances.list': factorialSchemaEntry('allowances.list'),
	'allowances.update': factorialSchemaEntry('allowances.update'),
	'answers.create': factorialSchemaEntry('answers.create'),
	'answers.get': factorialSchemaEntry('answers.get'),
	'answers.list': factorialSchemaEntry('answers.list'),
	'applicationPhases.get': factorialSchemaEntry('applicationPhases.get'),
	'applicationPhases.list': factorialSchemaEntry('applicationPhases.list'),
	'applications.apply': factorialSchemaEntry('applications.apply'),
	'applications.create': factorialSchemaEntry('applications.create'),
	'applications.delete': factorialSchemaEntry('applications.delete'),
	'applications.get': factorialSchemaEntry('applications.get'),
	'applications.list': factorialSchemaEntry('applications.list'),
	'applications.moveToPhase': factorialSchemaEntry('applications.moveToPhase'),
	'applications.update': factorialSchemaEntry('applications.update'),
	'assetCategories.get': factorialSchemaEntry('assetCategories.get'),
	'assetCategories.list': factorialSchemaEntry('assetCategories.list'),
	'bankAccounts.createManual': factorialSchemaEntry(
		'bankAccounts.createManual',
	),
	'bankAccounts.get': factorialSchemaEntry('bankAccounts.get'),
	'bankAccounts.list': factorialSchemaEntry('bankAccounts.list'),
	'blockedPeriods.create': factorialSchemaEntry('blockedPeriods.create'),
	'blockedPeriods.delete': factorialSchemaEntry('blockedPeriods.delete'),
	'blockedPeriods.get': factorialSchemaEntry('blockedPeriods.get'),
	'blockedPeriods.list': factorialSchemaEntry('blockedPeriods.list'),
	'blockedPeriods.update': factorialSchemaEntry('blockedPeriods.update'),
	'breakConfigurations.create': factorialSchemaEntry(
		'breakConfigurations.create',
	),
	'breakConfigurations.get': factorialSchemaEntry('breakConfigurations.get'),
	'breakConfigurations.list': factorialSchemaEntry('breakConfigurations.list'),
	'breakConfigurations.update': factorialSchemaEntry(
		'breakConfigurations.update',
	),
	'budgetOptions.get': factorialSchemaEntry('budgetOptions.get'),
	'budgetOptions.list': factorialSchemaEntry('budgetOptions.list'),
	'budgetStrategies.create': factorialSchemaEntry('budgetStrategies.create'),
	'budgetStrategies.delete': factorialSchemaEntry('budgetStrategies.delete'),
	'budgetStrategies.get': factorialSchemaEntry('budgetStrategies.get'),
	'budgetStrategies.list': factorialSchemaEntry('budgetStrategies.list'),
	'budgetStrategies.update': factorialSchemaEntry('budgetStrategies.update'),
	'candidateSources.get': factorialSchemaEntry('candidateSources.get'),
	'candidateSources.list': factorialSchemaEntry('candidateSources.list'),
	'candidates.create': factorialSchemaEntry('candidates.create'),
	'candidates.delete': factorialSchemaEntry('candidates.delete'),
	'candidates.get': factorialSchemaEntry('candidates.get'),
	'candidates.list': factorialSchemaEntry('candidates.list'),
	'candidates.update': factorialSchemaEntry('candidates.update'),
	'cardPayments.get': factorialSchemaEntry('cardPayments.get'),
	'cardPayments.list': factorialSchemaEntry('cardPayments.list'),
	'categories.get': factorialSchemaEntry('categories.get'),
	'categories.list': factorialSchemaEntry('categories.list'),
	'codes.create': factorialSchemaEntry('codes.create'),
	'codes.delete': factorialSchemaEntry('codes.delete'),
	'codes.list': factorialSchemaEntry('codes.list'),
	'codes.update': factorialSchemaEntry('codes.update'),
	'comments.create': factorialSchemaEntry('comments.create'),
	'comments.delete': factorialSchemaEntry('comments.delete'),
	'comments.get': factorialSchemaEntry('comments.get'),
	'comments.list': factorialSchemaEntry('comments.list'),
	'comments.update': factorialSchemaEntry('comments.update'),
	'companyEmployeeScoreScales.get': factorialSchemaEntry(
		'companyEmployeeScoreScales.get',
	),
	'companyEmployeeScoreScales.list': factorialSchemaEntry(
		'companyEmployeeScoreScales.list',
	),
	'companyEmployeeScoreScales.set': factorialSchemaEntry(
		'companyEmployeeScoreScales.set',
	),
	'companyHolidays.get': factorialSchemaEntry('companyHolidays.get'),
	'companyHolidays.list': factorialSchemaEntry('companyHolidays.list'),
	'compensations.create': factorialSchemaEntry('compensations.create'),
	'compensations.delete': factorialSchemaEntry('compensations.delete'),
	'compensations.get': factorialSchemaEntry('compensations.get'),
	'compensations.list': factorialSchemaEntry('compensations.list'),
	'compensations.update': factorialSchemaEntry('compensations.update'),
	'concepts.create': factorialSchemaEntry('concepts.create'),
	'concepts.get': factorialSchemaEntry('concepts.get'),
	'concepts.list': factorialSchemaEntry('concepts.list'),
	'concepts.update': factorialSchemaEntry('concepts.update'),
	'contacts.create': factorialSchemaEntry('contacts.create'),
	'contacts.get': factorialSchemaEntry('contacts.get'),
	'contacts.list': factorialSchemaEntry('contacts.list'),
	'contacts.update': factorialSchemaEntry('contacts.update'),
	'contractActivityPeriods.list': factorialSchemaEntry(
		'contractActivityPeriods.list',
	),
	'contractChanges.get': factorialSchemaEntry('contractChanges.get'),
	'contractChanges.list': factorialSchemaEntry('contractChanges.list'),
	'contractTemplates.get': factorialSchemaEntry('contractTemplates.get'),
	'contractTemplates.list': factorialSchemaEntry('contractTemplates.list'),
	'contractVersionHistories.get': factorialSchemaEntry(
		'contractVersionHistories.get',
	),
	'contractVersionHistories.list': factorialSchemaEntry(
		'contractVersionHistories.list',
	),
	'contractVersionMetaData.list': factorialSchemaEntry(
		'contractVersionMetaData.list',
	),
	'contractVersions.create': factorialSchemaEntry('contractVersions.create'),
	'contractVersions.delete': factorialSchemaEntry('contractVersions.delete'),
	'contractVersions.get': factorialSchemaEntry('contractVersions.get'),
	'contractVersions.list': factorialSchemaEntry('contractVersions.list'),
	'contractVersions.update': factorialSchemaEntry('contractVersions.update'),
	'contracts.get': factorialSchemaEntry('contracts.get'),
	'contracts.list': factorialSchemaEntry('contracts.list'),
	'costCenterMemberships.bulkCreateUpdate': factorialSchemaEntry(
		'costCenterMemberships.bulkCreateUpdate',
	),
	'costCenterMemberships.list': factorialSchemaEntry(
		'costCenterMemberships.list',
	),
	'costCenters.create': factorialSchemaEntry('costCenters.create'),
	'costCenters.delete': factorialSchemaEntry('costCenters.delete'),
	'costCenters.edit': factorialSchemaEntry('costCenters.edit'),
	'costCenters.get': factorialSchemaEntry('costCenters.get'),
	'costCenters.list': factorialSchemaEntry('costCenters.list'),
	'credentials.list': factorialSchemaEntry('credentials.list'),
	'customResourcesValues.create': factorialSchemaEntry(
		'customResourcesValues.create',
	),
	'customResourcesValues.get': factorialSchemaEntry(
		'customResourcesValues.get',
	),
	'customResourcesValues.list': factorialSchemaEntry(
		'customResourcesValues.list',
	),
	'cycles.get': factorialSchemaEntry('cycles.get'),
	'cycles.list': factorialSchemaEntry('cycles.list'),
	'dayConfigurations.bulkCud': factorialSchemaEntry(
		'dayConfigurations.bulkCud',
	),
	'dayConfigurations.get': factorialSchemaEntry('dayConfigurations.get'),
	'dayConfigurations.list': factorialSchemaEntry('dayConfigurations.list'),
	'documents.delete': factorialSchemaEntry('documents.delete'),
	'documents.get': factorialSchemaEntry('documents.get'),
	'documents.list': factorialSchemaEntry('documents.list'),
	'documents.moveToTrashBin': factorialSchemaEntry('documents.moveToTrashBin'),
	'documents.restoreFromTrashBin': factorialSchemaEntry(
		'documents.restoreFromTrashBin',
	),
	'documents.update': factorialSchemaEntry('documents.update'),
	'editTimesheetRequests.create': factorialSchemaEntry(
		'editTimesheetRequests.create',
	),
	'editTimesheetRequests.delete': factorialSchemaEntry(
		'editTimesheetRequests.delete',
	),
	'editTimesheetRequests.get': factorialSchemaEntry(
		'editTimesheetRequests.get',
	),
	'editTimesheetRequests.list': factorialSchemaEntry(
		'editTimesheetRequests.list',
	),
	'editTimesheetRequests.update': factorialSchemaEntry(
		'editTimesheetRequests.update',
	),
	'employeeScoreScales.get': factorialSchemaEntry('employeeScoreScales.get'),
	'employeeScoreScales.list': factorialSchemaEntry('employeeScoreScales.list'),
	'employees.createWithContract': factorialSchemaEntry(
		'employees.createWithContract',
	),
	'employees.get': factorialSchemaEntry('employees.get'),
	'employees.invite': factorialSchemaEntry('employees.invite'),
	'employees.list': factorialSchemaEntry('employees.list'),
	'employees.setRegularAccessStartDate': factorialSchemaEntry(
		'employees.setRegularAccessStartDate',
	),
	'employees.terminate': factorialSchemaEntry('employees.terminate'),
	'employees.unterminate': factorialSchemaEntry('employees.unterminate'),
	'employees.update': factorialSchemaEntry('employees.update'),
	'employeesCompensations.create': factorialSchemaEntry(
		'employeesCompensations.create',
	),
	'employeesCompensations.delete': factorialSchemaEntry(
		'employeesCompensations.delete',
	),
	'employeesCompensations.get': factorialSchemaEntry(
		'employeesCompensations.get',
	),
	'employeesCompensations.list': factorialSchemaEntry(
		'employeesCompensations.list',
	),
	'employeesCompensations.update': factorialSchemaEntry(
		'employeesCompensations.update',
	),
	'estimatedTimes.list': factorialSchemaEntry('estimatedTimes.list'),
	'evaluationForms.get': factorialSchemaEntry('evaluationForms.get'),
	'evaluationForms.list': factorialSchemaEntry('evaluationForms.list'),
	'evaluationForms.saveAsTemplate': factorialSchemaEntry(
		'evaluationForms.saveAsTemplate',
	),
	'expensables.bulkSetToPaid': factorialSchemaEntry(
		'expensables.bulkSetToPaid',
	),
	'expensables.get': factorialSchemaEntry('expensables.get'),
	'expensables.list': factorialSchemaEntry('expensables.list'),
	'expensables.updateReimbursableAmount': factorialSchemaEntry(
		'expensables.updateReimbursableAmount',
	),
	'expenseRecords.get': factorialSchemaEntry('expenseRecords.get'),
	'expenseRecords.list': factorialSchemaEntry('expenseRecords.list'),
	'expenses.get': factorialSchemaEntry('expenses.get'),
	'expenses.list': factorialSchemaEntry('expenses.list'),
	'exportableExpenses.list': factorialSchemaEntry('exportableExpenses.list'),
	'familySituations.create': factorialSchemaEntry('familySituations.create'),
	'familySituations.list': factorialSchemaEntry('familySituations.list'),
	'familySituations.update': factorialSchemaEntry('familySituations.update'),
	'feedbacks.create': factorialSchemaEntry('feedbacks.create'),
	'feedbacks.delete': factorialSchemaEntry('feedbacks.delete'),
	'feedbacks.get': factorialSchemaEntry('feedbacks.get'),
	'feedbacks.list': factorialSchemaEntry('feedbacks.list'),
	'feedbacks.update': factorialSchemaEntry('feedbacks.update'),
	'fields.create': factorialSchemaEntry('fields.create'),
	'fields.delete': factorialSchemaEntry('fields.delete'),
	'fields.get': factorialSchemaEntry('fields.get'),
	'fields.list': factorialSchemaEntry('fields.list'),
	'financialDocuments.get': factorialSchemaEntry('financialDocuments.get'),
	'financialDocuments.list': factorialSchemaEntry('financialDocuments.list'),
	'financialDocuments.update': factorialSchemaEntry(
		'financialDocuments.update',
	),
	'folders.create': factorialSchemaEntry('folders.create'),
	'folders.get': factorialSchemaEntry('folders.get'),
	'folders.list': factorialSchemaEntry('folders.list'),
	'folders.update': factorialSchemaEntry('folders.update'),
	'frenchContractTypes.get': factorialSchemaEntry('frenchContractTypes.get'),
	'frenchContractTypes.list': factorialSchemaEntry('frenchContractTypes.list'),
	'frenchLeaveDayCounts.list': factorialSchemaEntry(
		'frenchLeaveDayCounts.list',
	),
	'germanContractTypes.get': factorialSchemaEntry('germanContractTypes.get'),
	'germanContractTypes.list': factorialSchemaEntry('germanContractTypes.list'),
	'germanEmployeeData.create': factorialSchemaEntry(
		'germanEmployeeData.create',
	),
	'germanEmployeeData.get': factorialSchemaEntry('germanEmployeeData.get'),
	'germanEmployeeData.list': factorialSchemaEntry('germanEmployeeData.list'),
	'germanEmployeeData.update': factorialSchemaEntry(
		'germanEmployeeData.update',
	),
	'groups.archive': factorialSchemaEntry('groups.archive'),
	'groups.create': factorialSchemaEntry('groups.create'),
	'groups.delete': factorialSchemaEntry('groups.delete'),
	'groups.get': factorialSchemaEntry('groups.get'),
	'groups.list': factorialSchemaEntry('groups.list'),
	'groups.update': factorialSchemaEntry('groups.update'),
	'hiringStages.get': factorialSchemaEntry('hiringStages.get'),
	'hiringStages.list': factorialSchemaEntry('hiringStages.list'),
	'identifiers.create': factorialSchemaEntry('identifiers.create'),
	'identifiers.delete': factorialSchemaEntry('identifiers.delete'),
	'identifiers.get': factorialSchemaEntry('identifiers.get'),
	'identifiers.list': factorialSchemaEntry('identifiers.list'),
	'identifiers.update': factorialSchemaEntry('identifiers.update'),
	'imputableProjects.get': factorialSchemaEntry('imputableProjects.get'),
	'imputableProjects.list': factorialSchemaEntry('imputableProjects.list'),
	'incidences.get': factorialSchemaEntry('incidences.get'),
	'incidences.list': factorialSchemaEntry('incidences.list'),
	'incidences.update': factorialSchemaEntry('incidences.update'),
	'installationSettings.list': factorialSchemaEntry(
		'installationSettings.list',
	),
	'installations.create': factorialSchemaEntry('installations.create'),
	'itAssetModels.create': factorialSchemaEntry('itAssetModels.create'),
	'itAssetModels.get': factorialSchemaEntry('itAssetModels.get'),
	'itAssetModels.list': factorialSchemaEntry('itAssetModels.list'),
	'itAssetModels.update': factorialSchemaEntry('itAssetModels.update'),
	'itAssets.create': factorialSchemaEntry('itAssets.create'),
	'itAssets.delete': factorialSchemaEntry('itAssets.delete'),
	'itAssets.get': factorialSchemaEntry('itAssets.get'),
	'itAssets.list': factorialSchemaEntry('itAssets.list'),
	'itAssets.update': factorialSchemaEntry('itAssets.update'),
	'jobPostings.create': factorialSchemaEntry('jobPostings.create'),
	'jobPostings.delete': factorialSchemaEntry('jobPostings.delete'),
	'jobPostings.duplicate': factorialSchemaEntry('jobPostings.duplicate'),
	'jobPostings.get': factorialSchemaEntry('jobPostings.get'),
	'jobPostings.list': factorialSchemaEntry('jobPostings.list'),
	'jobPostings.update': factorialSchemaEntry('jobPostings.update'),
	'journalEntries.create': factorialSchemaEntry('journalEntries.create'),
	'journalEntries.get': factorialSchemaEntry('journalEntries.get'),
	'journalEntries.list': factorialSchemaEntry('journalEntries.list'),
	'journalLines.get': factorialSchemaEntry('journalLines.get'),
	'journalLines.list': factorialSchemaEntry('journalLines.list'),
	'leaveTypes.create': factorialSchemaEntry('leaveTypes.create'),
	'leaveTypes.get': factorialSchemaEntry('leaveTypes.get'),
	'leaveTypes.list': factorialSchemaEntry('leaveTypes.list'),
	'leaveTypes.update': factorialSchemaEntry('leaveTypes.update'),
	'leaves.approve': factorialSchemaEntry('leaves.approve'),
	'leaves.approveAll': factorialSchemaEntry('leaves.approveAll'),
	'leaves.bulkDelete': factorialSchemaEntry('leaves.bulkDelete'),
	'leaves.create': factorialSchemaEntry('leaves.create'),
	'leaves.delete': factorialSchemaEntry('leaves.delete'),
	'leaves.get': factorialSchemaEntry('leaves.get'),
	'leaves.list': factorialSchemaEntry('leaves.list'),
	'leaves.reject': factorialSchemaEntry('leaves.reject'),
	'leaves.update': factorialSchemaEntry('leaves.update'),
	'ledgerAccountResources.get': factorialSchemaEntry(
		'ledgerAccountResources.get',
	),
	'ledgerAccountResources.list': factorialSchemaEntry(
		'ledgerAccountResources.list',
	),
	'ledgerAccountResources.upsert': factorialSchemaEntry(
		'ledgerAccountResources.upsert',
	),
	'legalEntities.create': factorialSchemaEntry('legalEntities.create'),
	'legalEntities.get': factorialSchemaEntry('legalEntities.get'),
	'legalEntities.list': factorialSchemaEntry('legalEntities.list'),
	'legalEntityChanges.create': factorialSchemaEntry(
		'legalEntityChanges.create',
	),
	'levels.get': factorialSchemaEntry('levels.get'),
	'levels.list': factorialSchemaEntry('levels.list'),
	'locations.create': factorialSchemaEntry('locations.create'),
	'locations.delete': factorialSchemaEntry('locations.delete'),
	'locations.get': factorialSchemaEntry('locations.get'),
	'locations.list': factorialSchemaEntry('locations.list'),
	'locations.update': factorialSchemaEntry('locations.update'),
	'materializedApprovalsFlows.approveResource': factorialSchemaEntry(
		'materializedApprovalsFlows.approveResource',
	),
	'materializedApprovalsFlows.rejectResource': factorialSchemaEntry(
		'materializedApprovalsFlows.rejectResource',
	),
	'materializedProcesses.create': factorialSchemaEntry(
		'materializedProcesses.create',
	),
	'materializedTemplates.list': factorialSchemaEntry(
		'materializedTemplates.list',
	),
	'memberships.create': factorialSchemaEntry('memberships.create'),
	'memberships.delete': factorialSchemaEntry('memberships.delete'),
	'memberships.get': factorialSchemaEntry('memberships.get'),
	'memberships.list': factorialSchemaEntry('memberships.list'),
	'memberships.move': factorialSchemaEntry('memberships.move'),
	'memberships.update': factorialSchemaEntry('memberships.update'),
	'messages.get': factorialSchemaEntry('messages.get'),
	'messages.list': factorialSchemaEntry('messages.list'),
	'mileages.get': factorialSchemaEntry('mileages.get'),
	'mileages.list': factorialSchemaEntry('mileages.list'),
	'newHires.get': factorialSchemaEntry('newHires.get'),
	'newHires.list': factorialSchemaEntry('newHires.list'),
	'nodeAttributes.list': factorialSchemaEntry('nodeAttributes.list'),
	'openShifts.list': factorialSchemaEntry('openShifts.list'),
	'options.create': factorialSchemaEntry('options.create'),
	'options.get': factorialSchemaEntry('options.get'),
	'options.list': factorialSchemaEntry('options.list'),
	'overlapPeriods.create': factorialSchemaEntry('overlapPeriods.create'),
	'overlapPeriods.delete': factorialSchemaEntry('overlapPeriods.delete'),
	'overlapPeriods.get': factorialSchemaEntry('overlapPeriods.get'),
	'overlapPeriods.list': factorialSchemaEntry('overlapPeriods.list'),
	'overlapPeriods.update': factorialSchemaEntry('overlapPeriods.update'),
	'overtimeRequests.approve': factorialSchemaEntry('overtimeRequests.approve'),
	'overtimeRequests.create': factorialSchemaEntry('overtimeRequests.create'),
	'overtimeRequests.delete': factorialSchemaEntry('overtimeRequests.delete'),
	'overtimeRequests.get': factorialSchemaEntry('overtimeRequests.get'),
	'overtimeRequests.list': factorialSchemaEntry('overtimeRequests.list'),
	'overtimeRequests.reject': factorialSchemaEntry('overtimeRequests.reject'),
	'overtimeRequests.update': factorialSchemaEntry('overtimeRequests.update'),
	'payrollResults.bulkCreate': factorialSchemaEntry(
		'payrollResults.bulkCreate',
	),
	'payrollResults.get': factorialSchemaEntry('payrollResults.get'),
	'payrollResults.list': factorialSchemaEntry('payrollResults.list'),
	'payrollRunEmployeesCompensations.get': factorialSchemaEntry(
		'payrollRunEmployeesCompensations.get',
	),
	'payrollRunEmployeesCompensations.list': factorialSchemaEntry(
		'payrollRunEmployeesCompensations.list',
	),
	'payrollRuns.get': factorialSchemaEntry('payrollRuns.get'),
	'payrollRuns.list': factorialSchemaEntry('payrollRuns.list'),
	'perDiems.get': factorialSchemaEntry('perDiems.get'),
	'perDiems.list': factorialSchemaEntry('perDiems.list'),
	'personalChanges.get': factorialSchemaEntry('personalChanges.get'),
	'personalChanges.list': factorialSchemaEntry('personalChanges.list'),
	'plannedBreaks.bulkCreate': factorialSchemaEntry('plannedBreaks.bulkCreate'),
	'plannedBreaks.get': factorialSchemaEntry('plannedBreaks.get'),
	'plannedBreaks.list': factorialSchemaEntry('plannedBreaks.list'),
	'plannedRecords.bulkCreate': factorialSchemaEntry(
		'plannedRecords.bulkCreate',
	),
	'plannedRecords.delete': factorialSchemaEntry('plannedRecords.delete'),
	'plannedRecords.get': factorialSchemaEntry('plannedRecords.get'),
	'plannedRecords.list': factorialSchemaEntry('plannedRecords.list'),
	'plannedRecords.update': factorialSchemaEntry('plannedRecords.update'),
	'planningVersions.bulkCreate': factorialSchemaEntry(
		'planningVersions.bulkCreate',
	),
	'planningVersions.create': factorialSchemaEntry('planningVersions.create'),
	'planningVersions.delete': factorialSchemaEntry('planningVersions.delete'),
	'planningVersions.list': factorialSchemaEntry('planningVersions.list'),
	'planningVersions.update': factorialSchemaEntry('planningVersions.update'),
	'poFieldValues.get': factorialSchemaEntry('poFieldValues.get'),
	'poFieldValues.list': factorialSchemaEntry('poFieldValues.list'),
	'poLineItems.get': factorialSchemaEntry('poLineItems.get'),
	'poLineItems.list': factorialSchemaEntry('poLineItems.list'),
	'poTemplateFieldDefinitions.get': factorialSchemaEntry(
		'poTemplateFieldDefinitions.get',
	),
	'poTemplateFieldDefinitions.list': factorialSchemaEntry(
		'poTemplateFieldDefinitions.list',
	),
	'poTemplateVersions.get': factorialSchemaEntry('poTemplateVersions.get'),
	'poTemplateVersions.list': factorialSchemaEntry('poTemplateVersions.list'),
	'poTemplates.get': factorialSchemaEntry('poTemplates.get'),
	'poTemplates.list': factorialSchemaEntry('poTemplates.list'),
	'policies.create': factorialSchemaEntry('policies.create'),
	'policies.delete': factorialSchemaEntry('policies.delete'),
	'policies.get': factorialSchemaEntry('policies.get'),
	'policies.list': factorialSchemaEntry('policies.list'),
	'policies.update': factorialSchemaEntry('policies.update'),
	'policyAssignments.create': factorialSchemaEntry('policyAssignments.create'),
	'policyAssignments.delete': factorialSchemaEntry('policyAssignments.delete'),
	'policyAssignments.get': factorialSchemaEntry('policyAssignments.get'),
	'policyAssignments.list': factorialSchemaEntry('policyAssignments.list'),
	'policyAssignments.update': factorialSchemaEntry('policyAssignments.update'),
	'policyPeriods.changeStatus': factorialSchemaEntry(
		'policyPeriods.changeStatus',
	),
	'policyTimelines.list': factorialSchemaEntry('policyTimelines.list'),
	'portugueseContractTypes.get': factorialSchemaEntry(
		'portugueseContractTypes.get',
	),
	'portugueseContractTypes.list': factorialSchemaEntry(
		'portugueseContractTypes.list',
	),
	'posts.create': factorialSchemaEntry('posts.create'),
	'posts.delete': factorialSchemaEntry('posts.delete'),
	'posts.get': factorialSchemaEntry('posts.get'),
	'posts.list': factorialSchemaEntry('posts.list'),
	'posts.update': factorialSchemaEntry('posts.update'),
	'processes.get': factorialSchemaEntry('processes.get'),
	'processes.list': factorialSchemaEntry('processes.list'),
	'projectTasks.bulkDestroy': factorialSchemaEntry('projectTasks.bulkDestroy'),
	'projectTasks.bulkDuplicate': factorialSchemaEntry(
		'projectTasks.bulkDuplicate',
	),
	'projectTasks.get': factorialSchemaEntry('projectTasks.get'),
	'projectTasks.list': factorialSchemaEntry('projectTasks.list'),
	'projectWorkers.bulkAssign': factorialSchemaEntry(
		'projectWorkers.bulkAssign',
	),
	'projectWorkers.bulkCreate': factorialSchemaEntry(
		'projectWorkers.bulkCreate',
	),
	'projectWorkers.create': factorialSchemaEntry('projectWorkers.create'),
	'projectWorkers.get': factorialSchemaEntry('projectWorkers.get'),
	'projectWorkers.list': factorialSchemaEntry('projectWorkers.list'),
	'projectWorkers.unassign': factorialSchemaEntry('projectWorkers.unassign'),
	'projects.activate': factorialSchemaEntry('projects.activate'),
	'projects.changeAssignment': factorialSchemaEntry(
		'projects.changeAssignment',
	),
	'projects.changeStatus': factorialSchemaEntry('projects.changeStatus'),
	'projects.close': factorialSchemaEntry('projects.close'),
	'projects.create': factorialSchemaEntry('projects.create'),
	'projects.get': factorialSchemaEntry('projects.get'),
	'projects.list': factorialSchemaEntry('projects.list'),
	'projects.softDelete': factorialSchemaEntry('projects.softDelete'),
	'projects.update': factorialSchemaEntry('projects.update'),
	'purchaseOrders.create': factorialSchemaEntry('purchaseOrders.create'),
	'purchaseOrders.get': factorialSchemaEntry('purchaseOrders.get'),
	'purchaseOrders.list': factorialSchemaEntry('purchaseOrders.list'),
	'purchaseOrders.update': factorialSchemaEntry('purchaseOrders.update'),
	'purchaseRequests.get': factorialSchemaEntry('purchaseRequests.get'),
	'purchaseRequests.list': factorialSchemaEntry('purchaseRequests.list'),
	'questions.create': factorialSchemaEntry('questions.create'),
	'questions.delete': factorialSchemaEntry('questions.delete'),
	'questions.get': factorialSchemaEntry('questions.get'),
	'questions.list': factorialSchemaEntry('questions.list'),
	'questions.update': factorialSchemaEntry('questions.update'),
	'rates.get': factorialSchemaEntry('rates.get'),
	'rates.list': factorialSchemaEntry('rates.list'),
	'referenceContracts.list': factorialSchemaEntry('referenceContracts.list'),
	'rejectionReasons.get': factorialSchemaEntry('rejectionReasons.get'),
	'rejectionReasons.list': factorialSchemaEntry('rejectionReasons.list'),
	'resourceFields.create': factorialSchemaEntry('resourceFields.create'),
	'resourceFields.get': factorialSchemaEntry('resourceFields.get'),
	'resourceFields.list': factorialSchemaEntry('resourceFields.list'),
	'resources.get': factorialSchemaEntry('resources.get'),
	'resources.list': factorialSchemaEntry('resources.list'),
	'reviewEvaluationAnswers.list': factorialSchemaEntry(
		'reviewEvaluationAnswers.list',
	),
	'reviewEvaluationScores.get': factorialSchemaEntry(
		'reviewEvaluationScores.get',
	),
	'reviewEvaluationScores.list': factorialSchemaEntry(
		'reviewEvaluationScores.list',
	),
	'reviewEvaluations.get': factorialSchemaEntry('reviewEvaluations.get'),
	'reviewEvaluations.list': factorialSchemaEntry('reviewEvaluations.list'),
	'reviewEvaluations.replaceReviewer': factorialSchemaEntry(
		'reviewEvaluations.replaceReviewer',
	),
	'reviewOwners.bulkCreate': factorialSchemaEntry('reviewOwners.bulkCreate'),
	'reviewOwners.delete': factorialSchemaEntry('reviewOwners.delete'),
	'reviewOwners.list': factorialSchemaEntry('reviewOwners.list'),
	'reviewProcessCustomTemplates.get': factorialSchemaEntry(
		'reviewProcessCustomTemplates.get',
	),
	'reviewProcessCustomTemplates.list': factorialSchemaEntry(
		'reviewProcessCustomTemplates.list',
	),
	'reviewProcessEstimatedTargets.list': factorialSchemaEntry(
		'reviewProcessEstimatedTargets.list',
	),
	'reviewProcessTargets.addPeers': factorialSchemaEntry(
		'reviewProcessTargets.addPeers',
	),
	'reviewProcessTargets.bulkCreate': factorialSchemaEntry(
		'reviewProcessTargets.bulkCreate',
	),
	'reviewProcessTargets.delete': factorialSchemaEntry(
		'reviewProcessTargets.delete',
	),
	'reviewProcessTargets.get': factorialSchemaEntry('reviewProcessTargets.get'),
	'reviewProcessTargets.list': factorialSchemaEntry(
		'reviewProcessTargets.list',
	),
	'reviewProcessTargets.removePeerEvaluations': factorialSchemaEntry(
		'reviewProcessTargets.removePeerEvaluations',
	),
	'reviewProcesses.create': factorialSchemaEntry('reviewProcesses.create'),
	'reviewProcesses.createFromTemplate': factorialSchemaEntry(
		'reviewProcesses.createFromTemplate',
	),
	'reviewProcesses.delete': factorialSchemaEntry('reviewProcesses.delete'),
	'reviewProcesses.duplicate': factorialSchemaEntry(
		'reviewProcesses.duplicate',
	),
	'reviewProcesses.get': factorialSchemaEntry('reviewProcesses.get'),
	'reviewProcesses.list': factorialSchemaEntry('reviewProcesses.list'),
	'reviewProcesses.remindInBulk': factorialSchemaEntry(
		'reviewProcesses.remindInBulk',
	),
	'reviewProcesses.removeSchedule': factorialSchemaEntry(
		'reviewProcesses.removeSchedule',
	),
	'reviewProcesses.reopen': factorialSchemaEntry('reviewProcesses.reopen'),
	'reviewProcesses.schedule': factorialSchemaEntry('reviewProcesses.schedule'),
	'reviewProcesses.start': factorialSchemaEntry('reviewProcesses.start'),
	'reviewProcesses.stop': factorialSchemaEntry('reviewProcesses.stop'),
	'reviewProcesses.toggleArchive': factorialSchemaEntry(
		'reviewProcesses.toggleArchive',
	),
	'reviewProcesses.updateAgreementsConfiguration': factorialSchemaEntry(
		'reviewProcesses.updateAgreementsConfiguration',
	),
	'reviewProcesses.updateBasicInfo': factorialSchemaEntry(
		'reviewProcesses.updateBasicInfo',
	),
	'reviewProcesses.updateCompetenciesAssessmentsConfiguration':
		factorialSchemaEntry(
			'reviewProcesses.updateCompetenciesAssessmentsConfiguration',
		),
	'reviewProcesses.updateDeadline': factorialSchemaEntry(
		'reviewProcesses.updateDeadline',
	),
	'reviewProcesses.updateEmployeeScoreConfiguration': factorialSchemaEntry(
		'reviewProcesses.updateEmployeeScoreConfiguration',
	),
	'reviewProcesses.updateReviewerStrategies': factorialSchemaEntry(
		'reviewProcesses.updateReviewerStrategies',
	),
	'reviewProcesses.updateSchedule': factorialSchemaEntry(
		'reviewProcesses.updateSchedule',
	),
	'reviewProcesses.updateTargetStrategy': factorialSchemaEntry(
		'reviewProcesses.updateTargetStrategy',
	),
	'reviewQuestionnaireByStrategies.get': factorialSchemaEntry(
		'reviewQuestionnaireByStrategies.get',
	),
	'reviewQuestionnaireByStrategies.list': factorialSchemaEntry(
		'reviewQuestionnaireByStrategies.list',
	),
	'reviewQuestionnaireByStrategies.updateDefaultRatingScale':
		factorialSchemaEntry(
			'reviewQuestionnaireByStrategies.updateDefaultRatingScale',
		),
	'reviewQuestionnaireByStrategies.updateQuestionnaireForStrategy':
		factorialSchemaEntry(
			'reviewQuestionnaireByStrategies.updateQuestionnaireForStrategy',
		),
	'reviewVisibilitySettings.list': factorialSchemaEntry(
		'reviewVisibilitySettings.list',
	),
	'reviewVisibilitySettings.update': factorialSchemaEntry(
		'reviewVisibilitySettings.update',
	),
	'reviews.bulkCreate': factorialSchemaEntry('reviews.bulkCreate'),
	'reviews.bulkDestroy': factorialSchemaEntry('reviews.bulkDestroy'),
	'reviews.list': factorialSchemaEntry('reviews.list'),
	'roles.get': factorialSchemaEntry('roles.get'),
	'roles.list': factorialSchemaEntry('roles.list'),
	'schedules.create': factorialSchemaEntry('schedules.create'),
	'schedules.get': factorialSchemaEntry('schedules.get'),
	'schedules.list': factorialSchemaEntry('schedules.list'),
	'schedules.toggleArchive': factorialSchemaEntry('schedules.toggleArchive'),
	'schedules.update': factorialSchemaEntry('schedules.update'),
	'schemas.create': factorialSchemaEntry('schemas.create'),
	'schemas.get': factorialSchemaEntry('schemas.get'),
	'schemas.list': factorialSchemaEntry('schemas.list'),
	'sessionAccessMemberships.bulkCreate': factorialSchemaEntry(
		'sessionAccessMemberships.bulkCreate',
	),
	'sessionAccessMemberships.bulkDestroy': factorialSchemaEntry(
		'sessionAccessMemberships.bulkDestroy',
	),
	'sessionAccessMemberships.get': factorialSchemaEntry(
		'sessionAccessMemberships.get',
	),
	'sessionAccessMemberships.list': factorialSchemaEntry(
		'sessionAccessMemberships.list',
	),
	'sessionAttendances.bulkUpdate': factorialSchemaEntry(
		'sessionAttendances.bulkUpdate',
	),
	'sessionAttendances.get': factorialSchemaEntry('sessionAttendances.get'),
	'sessionAttendances.list': factorialSchemaEntry('sessionAttendances.list'),
	'sessions.create': factorialSchemaEntry('sessions.create'),
	'sessions.delete': factorialSchemaEntry('sessions.delete'),
	'sessions.get': factorialSchemaEntry('sessions.get'),
	'sessions.list': factorialSchemaEntry('sessions.list'),
	'sessions.update': factorialSchemaEntry('sessions.update'),
	'shiftManagementShifts.bulkCreate': factorialSchemaEntry(
		'shiftManagementShifts.bulkCreate',
	),
	'shiftManagementShifts.bulkDelete': factorialSchemaEntry(
		'shiftManagementShifts.bulkDelete',
	),
	'shiftManagementShifts.create': factorialSchemaEntry(
		'shiftManagementShifts.create',
	),
	'shiftManagementShifts.delete': factorialSchemaEntry(
		'shiftManagementShifts.delete',
	),
	'shiftManagementShifts.get': factorialSchemaEntry(
		'shiftManagementShifts.get',
	),
	'shiftManagementShifts.list': factorialSchemaEntry(
		'shiftManagementShifts.list',
	),
	'shifts.autofill': factorialSchemaEntry('shifts.autofill'),
	'shifts.breakEnd': factorialSchemaEntry('shifts.breakEnd'),
	'shifts.breakStart': factorialSchemaEntry('shifts.breakStart'),
	'shifts.clockIn': factorialSchemaEntry('shifts.clockIn'),
	'shifts.clockOut': factorialSchemaEntry('shifts.clockOut'),
	'shifts.create': factorialSchemaEntry('shifts.create'),
	'shifts.delete': factorialSchemaEntry('shifts.delete'),
	'shifts.get': factorialSchemaEntry('shifts.get'),
	'shifts.list': factorialSchemaEntry('shifts.list'),
	'shifts.toggleClock': factorialSchemaEntry('shifts.toggleClock'),
	'shifts.update': factorialSchemaEntry('shifts.update'),
	'spanishContractTypes.create': factorialSchemaEntry(
		'spanishContractTypes.create',
	),
	'spanishContractTypes.get': factorialSchemaEntry('spanishContractTypes.get'),
	'spanishContractTypes.list': factorialSchemaEntry(
		'spanishContractTypes.list',
	),
	'spanishEducationLevels.create': factorialSchemaEntry(
		'spanishEducationLevels.create',
	),
	'spanishEducationLevels.get': factorialSchemaEntry(
		'spanishEducationLevels.get',
	),
	'spanishEducationLevels.list': factorialSchemaEntry(
		'spanishEducationLevels.list',
	),
	'spanishProfessionalCategories.create': factorialSchemaEntry(
		'spanishProfessionalCategories.create',
	),
	'spanishProfessionalCategories.get': factorialSchemaEntry(
		'spanishProfessionalCategories.get',
	),
	'spanishProfessionalCategories.list': factorialSchemaEntry(
		'spanishProfessionalCategories.list',
	),
	'spanishWorkingDayTypes.create': factorialSchemaEntry(
		'spanishWorkingDayTypes.create',
	),
	'spanishWorkingDayTypes.get': factorialSchemaEntry(
		'spanishWorkingDayTypes.get',
	),
	'spanishWorkingDayTypes.list': factorialSchemaEntry(
		'spanishWorkingDayTypes.list',
	),
	'splitCustomTimeRangeCategories.get': factorialSchemaEntry(
		'splitCustomTimeRangeCategories.get',
	),
	'splitCustomTimeRangeCategories.list': factorialSchemaEntry(
		'splitCustomTimeRangeCategories.list',
	),
	'subprojects.create': factorialSchemaEntry('subprojects.create'),
	'subprojects.delete': factorialSchemaEntry('subprojects.delete'),
	'subprojects.get': factorialSchemaEntry('subprojects.get'),
	'subprojects.list': factorialSchemaEntry('subprojects.list'),
	'subprojects.rename': factorialSchemaEntry('subprojects.rename'),
	'subprojects.update': factorialSchemaEntry('subprojects.update'),
	'summaries.get': factorialSchemaEntry('summaries.get'),
	'summaries.list': factorialSchemaEntry('summaries.list'),
	'supplements.create': factorialSchemaEntry('supplements.create'),
	'supplements.delete': factorialSchemaEntry('supplements.delete'),
	'supplements.get': factorialSchemaEntry('supplements.get'),
	'supplements.list': factorialSchemaEntry('supplements.list'),
	'supplements.update': factorialSchemaEntry('supplements.update'),
	'syncRuns.create': factorialSchemaEntry('syncRuns.create'),
	'syncRuns.get': factorialSchemaEntry('syncRuns.get'),
	'syncRuns.list': factorialSchemaEntry('syncRuns.list'),
	'syncableStates.get': factorialSchemaEntry('syncableStates.get'),
	'syncableStates.list': factorialSchemaEntry('syncableStates.list'),
	'syncableSyncRuns.bulkUpsert': factorialSchemaEntry(
		'syncableSyncRuns.bulkUpsert',
	),
	'syncableSyncRuns.get': factorialSchemaEntry('syncableSyncRuns.get'),
	'syncableSyncRuns.list': factorialSchemaEntry('syncableSyncRuns.list'),
	'syncableSyncRuns.update': factorialSchemaEntry('syncableSyncRuns.update'),
	'targetManagers.get': factorialSchemaEntry('targetManagers.get'),
	'targetManagers.list': factorialSchemaEntry('targetManagers.list'),
	'taskFiles.delete': factorialSchemaEntry('taskFiles.delete'),
	'taskFiles.get': factorialSchemaEntry('taskFiles.get'),
	'taskFiles.list': factorialSchemaEntry('taskFiles.list'),
	'tasks.bulkCreate': factorialSchemaEntry('tasks.bulkCreate'),
	'tasks.bulkDelete': factorialSchemaEntry('tasks.bulkDelete'),
	'tasks.bulkUpdate': factorialSchemaEntry('tasks.bulkUpdate'),
	'tasks.copy': factorialSchemaEntry('tasks.copy'),
	'tasks.create': factorialSchemaEntry('tasks.create'),
	'tasks.createComment': factorialSchemaEntry('tasks.createComment'),
	'tasks.delete': factorialSchemaEntry('tasks.delete'),
	'tasks.get': factorialSchemaEntry('tasks.get'),
	'tasks.list': factorialSchemaEntry('tasks.list'),
	'tasks.update': factorialSchemaEntry('tasks.update'),
	'taxRates.create': factorialSchemaEntry('taxRates.create'),
	'taxRates.get': factorialSchemaEntry('taxRates.get'),
	'taxRates.list': factorialSchemaEntry('taxRates.list'),
	'taxRates.update': factorialSchemaEntry('taxRates.update'),
	'taxTypes.create': factorialSchemaEntry('taxTypes.create'),
	'taxTypes.get': factorialSchemaEntry('taxTypes.get'),
	'taxTypes.list': factorialSchemaEntry('taxTypes.list'),
	'taxTypes.update': factorialSchemaEntry('taxTypes.update'),
	'taxonomies.get': factorialSchemaEntry('taxonomies.get'),
	'taxonomies.list': factorialSchemaEntry('taxonomies.list'),
	'teams.create': factorialSchemaEntry('teams.create'),
	'teams.delete': factorialSchemaEntry('teams.delete'),
	'teams.get': factorialSchemaEntry('teams.get'),
	'teams.list': factorialSchemaEntry('teams.list'),
	'teams.move': factorialSchemaEntry('teams.move'),
	'teams.update': factorialSchemaEntry('teams.update'),
	'terminations.get': factorialSchemaEntry('terminations.get'),
	'terminations.list': factorialSchemaEntry('terminations.list'),
	'timeRecords.bulkDelete': factorialSchemaEntry('timeRecords.bulkDelete'),
	'timeRecords.bulkProcess': factorialSchemaEntry('timeRecords.bulkProcess'),
	'timeRecords.create': factorialSchemaEntry('timeRecords.create'),
	'timeRecords.delete': factorialSchemaEntry('timeRecords.delete'),
	'timeRecords.get': factorialSchemaEntry('timeRecords.get'),
	'timeRecords.list': factorialSchemaEntry('timeRecords.list'),
	'timeRecords.updateObservations': factorialSchemaEntry(
		'timeRecords.updateObservations',
	),
	'timeRecords.updateProjectWorker': factorialSchemaEntry(
		'timeRecords.updateProjectWorker',
	),
	'timeSettingsBreakConfigurations.create': factorialSchemaEntry(
		'timeSettingsBreakConfigurations.create',
	),
	'timeSettingsBreakConfigurations.get': factorialSchemaEntry(
		'timeSettingsBreakConfigurations.get',
	),
	'timeSettingsBreakConfigurations.list': factorialSchemaEntry(
		'timeSettingsBreakConfigurations.list',
	),
	'timeSettingsBreakConfigurations.update': factorialSchemaEntry(
		'timeSettingsBreakConfigurations.update',
	),
	'trainingClasses.create': factorialSchemaEntry('trainingClasses.create'),
	'trainingClasses.delete': factorialSchemaEntry('trainingClasses.delete'),
	'trainingClasses.get': factorialSchemaEntry('trainingClasses.get'),
	'trainingClasses.list': factorialSchemaEntry('trainingClasses.list'),
	'trainingClasses.update': factorialSchemaEntry('trainingClasses.update'),
	'trainingMemberships.bulkCreate': factorialSchemaEntry(
		'trainingMemberships.bulkCreate',
	),
	'trainingMemberships.bulkDestroy': factorialSchemaEntry(
		'trainingMemberships.bulkDestroy',
	),
	'trainingMemberships.get': factorialSchemaEntry('trainingMemberships.get'),
	'trainingMemberships.list': factorialSchemaEntry('trainingMemberships.list'),
	'trainingMemberships.update': factorialSchemaEntry(
		'trainingMemberships.update',
	),
	'trainings.bulkDelete': factorialSchemaEntry('trainings.bulkDelete'),
	'trainings.bulkUpdateCatalog': factorialSchemaEntry(
		'trainings.bulkUpdateCatalog',
	),
	'trainings.create': factorialSchemaEntry('trainings.create'),
	'trainings.delete': factorialSchemaEntry('trainings.delete'),
	'trainings.get': factorialSchemaEntry('trainings.get'),
	'trainings.list': factorialSchemaEntry('trainings.list'),
	'trainings.update': factorialSchemaEntry('trainings.update'),
	'trainings.updateStatus': factorialSchemaEntry('trainings.updateStatus'),
	'trainingsCategories.create': factorialSchemaEntry(
		'trainingsCategories.create',
	),
	'trainingsCategories.delete': factorialSchemaEntry(
		'trainingsCategories.delete',
	),
	'trainingsCategories.get': factorialSchemaEntry('trainingsCategories.get'),
	'trainingsCategories.list': factorialSchemaEntry('trainingsCategories.list'),
	'transactions.get': factorialSchemaEntry('transactions.get'),
	'transactions.list': factorialSchemaEntry('transactions.list'),
	'treeNodes.list': factorialSchemaEntry('treeNodes.list'),
	'types.get': factorialSchemaEntry('types.get'),
	'types.list': factorialSchemaEntry('types.list'),
	'values.create': factorialSchemaEntry('values.create'),
	'values.get': factorialSchemaEntry('values.get'),
	'values.list': factorialSchemaEntry('values.list'),
	'values.update': factorialSchemaEntry('values.update'),
	'webhookSubscriptions.create': factorialSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': factorialSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': factorialSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': factorialSchemaEntry(
		'webhookSubscriptions.list',
	),
	'webhookSubscriptions.update': factorialSchemaEntry(
		'webhookSubscriptions.update',
	),
	'workAreas.archive': factorialSchemaEntry('workAreas.archive'),
	'workAreas.create': factorialSchemaEntry('workAreas.create'),
	'workAreas.get': factorialSchemaEntry('workAreas.get'),
	'workAreas.list': factorialSchemaEntry('workAreas.list'),
	'workAreas.unarchive': factorialSchemaEntry('workAreas.unarchive'),
	'workAreas.update': factorialSchemaEntry('workAreas.update'),
	'workedTimes.get': factorialSchemaEntry('workedTimes.get'),
	'workedTimes.list': factorialSchemaEntry('workedTimes.list'),
} satisfies RequiredPluginEndpointSchemas<typeof factorialEndpointsNested>;

export const factorialEndpointMeta = {
	'absences.get': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of absence `employee updates`.',
	},
	'absences.list': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of absence `employee updates`. Follow the next cursor using after_id.',
	},
	'accountingSettings.get': {
		riskLevel: 'read',
		description: 'Reads a single Accounting setting.',
	},
	'accountingSettings.list': {
		riskLevel: 'read',
		description:
			'Reads all Accounting settings. Follow the next cursor using after_id.',
	},
	'accountingSettings.upsert': {
		riskLevel: 'destructive',
		description: 'Upserts an Accounting setting.',
	},
	'accounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a ledger account for the company legal_entity. To avoid duplicates use the external_id field to set the ID of the ledger account in the external system.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Fetch one or all ledger accounts for the company legal_entities.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Fetch one or all ledger accounts for the company legal_entities. Follow the next cursor using after_id.',
	},
	'accounts.update': {
		riskLevel: 'destructive',
		description: 'Update a ledger account.',
	},
	'additionalCompensations.create': {
		riskLevel: 'destructive',
		description: 'Creates an additional compensation for a contract version.',
	},
	'additionalCompensations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an additional compensation. Cascades to the linked amount strategy and (when applicable) per-worked-day definition, and re-points any compensation policies that referenced the destroyed strategy.',
	},
	'additionalCompensations.get': {
		riskLevel: 'read',
		description:
			'Retrieves additional compensations. At least one of `ids`, `contract_version_ids`, `employee_ids`, or `payroll_concept_ids` must be supplied to scope the response.',
	},
	'additionalCompensations.list': {
		riskLevel: 'read',
		description:
			'Retrieves additional compensations. At least one of `ids`, `contract_version_ids`, `employee_ids`, or `payroll_concept_ids` must be supplied to scope the response. Follow the next cursor using after_id.',
	},
	'additionalCompensations.update': {
		riskLevel: 'destructive',
		description:
			'Updates an additional compensation. Identity fields (`contract_version_id`, `payroll_concept_id`, `company_id`) are immutable once created.',
	},
	'agreements.bulkInitiate': {
		riskLevel: 'write',
		description:
			'Initiate the action plan for all your direct reports in a review process. If you are acting as a company, the action plan from all employees in the review process will be initiated.',
	},
	'agreements.get': {
		riskLevel: 'read',
		description: 'Retrieves the action plans of review processes.',
	},
	'agreements.initiate': {
		riskLevel: 'write',
		description:
			'Initiate the action plan for a review process target ID in a review process.',
	},
	'agreements.list': {
		riskLevel: 'read',
		description:
			'Retrieves the action plans of review processes. Follow the next cursor using after_id.',
	},
	'allowanceIncidences.create': {
		riskLevel: 'destructive',
		description:
			'Creates an allowance incidence, also known as an Allowance Adjustment in the Employee Time off Page. They are hours or days added or subtracted from the time off allowance.',
	},
	'allowanceIncidences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an allowance incidence.',
	},
	'allowanceIncidences.get': {
		riskLevel: 'read',
		description: 'Reads a single Allowance incidence.',
	},
	'allowanceIncidences.list': {
		riskLevel: 'read',
		description:
			'Reads all Allowance incidences. Follow the next cursor using after_id.',
	},
	'allowanceIncidences.update': {
		riskLevel: 'destructive',
		description: 'Updates an allowance incidence.',
	},
	'allowanceStats.get': {
		riskLevel: 'read',
		description:
			'Retrieves the employee time off counters for a specific allowance with a reference date. Read without employee_ids it pages by employee with a cursor: limit and meta.total count employees rather than stats, so a page carries every stat those employees have, and the page parameter is not supported there - follow meta.end_cursor instead.',
	},
	'allowanceStats.list': {
		riskLevel: 'read',
		description:
			'Retrieves the employee time off counters for a specific allowance with a reference date. Read without employee_ids it pages by employee with a cursor: limit and meta.total count employees rather than stats, so a page carries every stat those employees have, and the page parameter is not supported there - follow meta.end_cursor instead. Follow the next cursor using after_id.',
	},
	'allowances.create': {
		riskLevel: 'destructive',
		description: 'Creates a new Time off allowance.',
	},
	'allowances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an allowance.',
	},
	'allowances.deleteWithAltAllowance': {
		riskLevel: 'destructive',
		description:
			'Deletes an allowance and migrate the existing incidences in the alternative allowance.',
	},
	'allowances.get': {
		riskLevel: 'read',
		description: 'Retrieves allowances.',
	},
	'allowances.list': {
		riskLevel: 'read',
		description: 'Retrieves allowances. Follow the next cursor using after_id.',
	},
	'allowances.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing Time Off Allowance.',
	},
	'answers.create': {
		riskLevel: 'write',
		description: 'Creates an Answer.',
	},
	'answers.get': {
		riskLevel: 'read',
		description: 'Reads a single Answer.',
	},
	'answers.list': {
		riskLevel: 'read',
		description: 'Reads all Answers. Follow the next cursor using after_id.',
	},
	'applicationPhases.get': {
		riskLevel: 'read',
		description: 'Reads a single Application phase.',
	},
	'applicationPhases.list': {
		riskLevel: 'read',
		description:
			'Reads all Application phases. Follow the next cursor using after_id.',
	},
	'applications.apply': {
		riskLevel: 'destructive',
		description: 'Apply to a job posting.',
	},
	'applications.create': {
		riskLevel: 'write',
		description: 'Creates an Application.',
	},
	'applications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an Application.',
	},
	'applications.get': {
		riskLevel: 'read',
		description: 'Reads a single Application.',
	},
	'applications.list': {
		riskLevel: 'read',
		description:
			'Reads all Applications. Follow the next cursor using after_id.',
	},
	'applications.moveToPhase': {
		riskLevel: 'write',
		description:
			'Move an application to a different phase within the same job posting. Triggers the same side effects as moving a candidate in the product: configured phase-change automations and emails (smart actions) are executed.',
	},
	'applications.update': {
		riskLevel: 'write',
		description: 'Updates an Application.',
	},
	'assetCategories.get': {
		riskLevel: 'read',
		description: 'Reads a single Asset category.',
	},
	'assetCategories.list': {
		riskLevel: 'read',
		description:
			'Reads all Asset categories. Follow the next cursor using after_id.',
	},
	'bankAccounts.createManual': {
		riskLevel: 'destructive',
		description: 'Create a manual bank account.',
	},
	'bankAccounts.get': {
		riskLevel: 'read',
		description: 'Fetch one or all bank accounts for the company.',
	},
	'bankAccounts.list': {
		riskLevel: 'read',
		description:
			'Fetch one or all bank accounts for the company. Follow the next cursor using after_id.',
	},
	'blockedPeriods.create': {
		riskLevel: 'destructive',
		description:
			"Creates a blocked period is add a range of dates during which employees cannot submit time off requests. This allows to better plan your team's work throughout the year and ensure that time off requests are in line with the company's needs.",
	},
	'blockedPeriods.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a blocked period.',
	},
	'blockedPeriods.get': {
		riskLevel: 'read',
		description: 'Retrieves blocked periods.',
	},
	'blockedPeriods.list': {
		riskLevel: 'read',
		description:
			'Retrieves blocked periods. Follow the next cursor using after_id.',
	},
	'blockedPeriods.update': {
		riskLevel: 'destructive',
		description: 'Updates a blocked period.',
	},
	'breakConfigurations.create': {
		riskLevel: 'destructive',
		description: 'Creates a Break configuration.',
	},
	'breakConfigurations.get': {
		riskLevel: 'read',
		description: 'Reads a single Break configuration.',
	},
	'breakConfigurations.list': {
		riskLevel: 'read',
		description:
			'Reads all Break configurations. Follow the next cursor using after_id.',
	},
	'breakConfigurations.update': {
		riskLevel: 'write',
		description: 'Updates a Break configuration.',
	},
	'budgetOptions.get': {
		riskLevel: 'read',
		description: 'Fetch budget options for the company.',
	},
	'budgetOptions.list': {
		riskLevel: 'read',
		description:
			'Fetch budget options for the company. Follow the next cursor using after_id.',
	},
	'budgetStrategies.create': {
		riskLevel: 'write',
		description:
			'Creates a Budget strategy. Use a company API key for this operation.',
	},
	'budgetStrategies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Budget strategy. Use a company API key for this operation.',
	},
	'budgetStrategies.get': {
		riskLevel: 'read',
		description:
			'Reads a single Budget strategy. Use a company API key for this operation.',
	},
	'budgetStrategies.list': {
		riskLevel: 'read',
		description:
			'Reads all Budget strategies. Follow the next cursor using after_id. Use a company API key for this operation.',
	},
	'budgetStrategies.update': {
		riskLevel: 'write',
		description:
			'Updates a Budget strategy. Use a company API key for this operation.',
	},
	'candidateSources.get': {
		riskLevel: 'read',
		description: 'Reads a single Candidate source.',
	},
	'candidateSources.list': {
		riskLevel: 'read',
		description:
			'Reads all Candidate sources. Follow the next cursor using after_id.',
	},
	'candidates.create': {
		riskLevel: 'destructive',
		description:
			'Creates candidates related to a particular company in an ATS.',
	},
	'candidates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a candidate from the ATS.',
	},
	'candidates.get': {
		riskLevel: 'read',
		description:
			'Fetches candidates data from Factorial. When using administrator-level API Credentials, all candidates associated with a company will be returned. When using non-admin level API credentials, only candidates that applied to a job for which the user is a hiring manager will be returned.',
	},
	'candidates.list': {
		riskLevel: 'read',
		description:
			'Fetches candidates data from Factorial. When using administrator-level API Credentials, all candidates associated with a company will be returned. When using non-admin level API credentials, only candidates that applied to a job for which the user is a hiring manager will be returned. Follow the next cursor using after_id.',
	},
	'candidates.update': {
		riskLevel: 'destructive',
		description: 'Updates ATS Candidates data.',
	},
	'cardPayments.get': {
		riskLevel: 'read',
		description:
			'Reads a single Card payment. Use a company API key for this operation.',
	},
	'cardPayments.list': {
		riskLevel: 'read',
		description:
			'Reads all Card payments. Follow the next cursor using after_id. Use a company API key for this operation.',
	},
	'categories.get': {
		riskLevel: 'read',
		description: 'Fetch expense categories and subcategories for the company.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'Fetch expense categories and subcategories for the company. Follow the next cursor using after_id.',
	},
	'codes.create': {
		riskLevel: 'destructive',
		description: 'Creates a Code.',
	},
	'codes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Code.',
	},
	'codes.list': {
		riskLevel: 'read',
		description: 'Reads all Codes. Follow the next cursor using after_id.',
	},
	'codes.update': {
		riskLevel: 'write',
		description: 'Updates a Code.',
	},
	'comments.create': {
		riskLevel: 'write',
		description: 'Creates a Comment.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Comment.',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Reads a single Comment.',
	},
	'comments.list': {
		riskLevel: 'read',
		description: 'Reads all Comments. Follow the next cursor using after_id.',
	},
	'comments.update': {
		riskLevel: 'write',
		description: 'Updates a Comment.',
	},
	'companyEmployeeScoreScales.get': {
		riskLevel: 'read',
		description:
			'Retrieves the predefined scale set for the company and used when scoring the employee inside a review.',
	},
	'companyEmployeeScoreScales.list': {
		riskLevel: 'read',
		description:
			'Retrieves the predefined scale set for the company and used when scoring the employee inside a review. Follow the next cursor using after_id.',
	},
	'companyEmployeeScoreScales.set': {
		riskLevel: 'destructive',
		description: 'Set the predefined employee score scale for the company.',
	},
	'companyHolidays.get': {
		riskLevel: 'read',
		description: 'Retrieves company holidays.',
	},
	'companyHolidays.list': {
		riskLevel: 'read',
		description:
			'Retrieves company holidays. Follow the next cursor using after_id.',
	},
	'compensations.create': {
		riskLevel: 'destructive',
		description: 'Creates a Compensation.',
	},
	'compensations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Compensation.',
	},
	'compensations.get': {
		riskLevel: 'read',
		description: 'Reads a single Compensation.',
	},
	'compensations.list': {
		riskLevel: 'read',
		description:
			'Reads all Compensations. Follow the next cursor using after_id.',
	},
	'compensations.update': {
		riskLevel: 'destructive',
		description: 'Updates a Compensation.',
	},
	'concepts.create': {
		riskLevel: 'destructive',
		description: 'Creates a new custom compensation concept.',
	},
	'concepts.get': {
		riskLevel: 'read',
		description: 'Retrieves compensation concepts (custom and default).',
	},
	'concepts.list': {
		riskLevel: 'read',
		description:
			'Retrieves compensation concepts (custom and default). Follow the next cursor using after_id.',
	},
	'concepts.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing concept. For default concepts, only the `enabled` flag may be changed. The unit type can't be changed once the concept is created; send the current one or leave it out.",
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description: 'Creates a Contact.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Reads a single Contact.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'Reads all Contacts. Follow the next cursor using after_id.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description: 'Updates a Contact. Use a company API key for this operation.',
	},
	'contractActivityPeriods.list': {
		riskLevel: 'read',
		description:
			"Returns the activity and inactivity periods of a single contract, most recent first. Periods are derived from the contract's approved versions, so they reflect the contract as it stands today. A contract that does not exist, or that the caller is not allowed to see, returns an empty list.",
	},
	'contractChanges.get': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of contract changes `employee updates` details.',
	},
	'contractChanges.list': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of contract changes `employee updates` details. Follow the next cursor using after_id.',
	},
	'contractTemplates.get': {
		riskLevel: 'read',
		description: 'Read Contract Template.',
	},
	'contractTemplates.list': {
		riskLevel: 'read',
		description:
			'Read Contract Template. Follow the next cursor using after_id.',
	},
	'contractVersionHistories.get': {
		riskLevel: 'read',
		description: 'Reads a single Contract version history.',
	},
	'contractVersionHistories.list': {
		riskLevel: 'read',
		description:
			'Reads all Contract version histories. Follow the next cursor using after_id.',
	},
	'contractVersionMetaData.list': {
		riskLevel: 'read',
		description:
			'Reads all Contract version meta data. Follow the next cursor using after_id.',
	},
	'contractVersions.create': {
		riskLevel: 'destructive',
		description: 'Creates a Contract version.',
	},
	'contractVersions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Contract version.',
	},
	'contractVersions.get': {
		riskLevel: 'read',
		description: 'Reads a single Contract version.',
	},
	'contractVersions.list': {
		riskLevel: 'read',
		description:
			'Reads all Contract versions. Follow the next cursor using after_id.',
	},
	'contractVersions.update': {
		riskLevel: 'destructive',
		description: 'Updates a Contract version.',
	},
	'contracts.get': {
		riskLevel: 'read',
		description: 'Reads a single Contract.',
	},
	'contracts.list': {
		riskLevel: 'read',
		description: 'Reads all Contracts. Follow the next cursor using after_id.',
	},
	'costCenterMemberships.bulkCreateUpdate': {
		riskLevel: 'destructive',
		description:
			'###### **What does it do?** Performs an update of cost center memberships for an employee. The action creates new memberships starting from today, terminating any pre-existing memberships for the employee. This ensures a history of cost center memberships is preserved. ###### **What does the `memberships` array look like?** An array of objects with these properties: - `cost_center_id` - `percentage`: A float between 0 and 1 representing the percentage that the employee is assigned to the cost center. For multiple assignments, the sum of percentages must equal 1.0. For example, for an employee assigned to cost center 1 during 30% of their time and cost center 2 during 70% of their time, the request parameters would look like: `memberships: [{"cost_center_id": 1, "percentage": 0.3} ,{"cost_center_id": 2, "percentage": 0.7}]`.',
	},
	'costCenterMemberships.list': {
		riskLevel: 'read',
		description:
			'Reads all Cost center memberships. Follow the next cursor using after_id.',
	},
	'costCenters.create': {
		riskLevel: 'write',
		description: 'Creates a Cost center.',
	},
	'costCenters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Cost center.',
	},
	'costCenters.edit': {
		riskLevel: 'write',
		description: 'Edits a Cost center.',
	},
	'costCenters.get': {
		riskLevel: 'read',
		description: 'Reads a single Cost center.',
	},
	'costCenters.list': {
		riskLevel: 'read',
		description:
			'Reads all Cost centers. Follow the next cursor using after_id.',
	},
	'credentials.list': {
		riskLevel: 'read',
		description:
			'Reads all Credentials. Follow the next cursor using after_id.',
	},
	'customResourcesValues.create': {
		riskLevel: 'destructive',
		description: 'Creates a Value.',
	},
	'customResourcesValues.get': {
		riskLevel: 'read',
		description: 'Reads a single Value.',
	},
	'customResourcesValues.list': {
		riskLevel: 'read',
		description: 'Reads all Values. Follow the next cursor using after_id.',
	},
	'cycles.get': {
		riskLevel: 'read',
		description: 'Retrieves compensation cycles.',
	},
	'cycles.list': {
		riskLevel: 'read',
		description:
			'Retrieves compensation cycles. Follow the next cursor using after_id.',
	},
	'dayConfigurations.bulkCud': {
		riskLevel: 'destructive',
		description: 'Bulk cuds a Day configuration.',
	},
	'dayConfigurations.get': {
		riskLevel: 'read',
		description: 'Reads a single Day configuration.',
	},
	'dayConfigurations.list': {
		riskLevel: 'read',
		description:
			'Reads all Day configurations. Follow the next cursor using after_id.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Document.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Reads a single Document.',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'Reads all Documents. Follow the next cursor using after_id.',
	},
	'documents.moveToTrashBin': {
		riskLevel: 'write',
		description:
			'This endpoint moves the documents to the trash bin, after 30 days they will be deleted from the system.',
	},
	'documents.restoreFromTrashBin': {
		riskLevel: 'write',
		description:
			'This endpoint restores the documents from the trash bin, remember that a document in the trash bin will be deleted from the system after 30 days.',
	},
	'documents.update': {
		riskLevel: 'destructive',
		description: 'Updates a Document.',
	},
	'editTimesheetRequests.create': {
		riskLevel: 'destructive',
		description:
			'Creates an edit timesheet request by specifying the type of the request and the fields required to create or update the shift.',
	},
	'editTimesheetRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an edit timesheet.',
	},
	'editTimesheetRequests.get': {
		riskLevel: 'read',
		description:
			'Reads a single Edit timesheet request. Follow the next cursor using after_id.',
	},
	'editTimesheetRequests.list': {
		riskLevel: 'read',
		description:
			'Reads all Edit timesheet requests. Follow the next cursor using after_id.',
	},
	'editTimesheetRequests.update': {
		riskLevel: 'destructive',
		description:
			'Updates an edit timesheet request by specifying the fields required to update the shift.',
	},
	'employeeScoreScales.get': {
		riskLevel: 'read',
		description:
			'Retrieves the predefined employee score scales that can be set for the company to be used when scoring the employee inside a review.',
	},
	'employeeScoreScales.list': {
		riskLevel: 'read',
		description:
			'Retrieves the predefined employee score scales that can be set for the company to be used when scoring the employee inside a review. Follow the next cursor using after_id.',
	},
	'employees.createWithContract': {
		riskLevel: 'destructive',
		description: 'Create an employee with a contract.',
	},
	'employees.get': {
		riskLevel: 'read',
		description:
			"Only admins can see all the employees' information, regular users will get a restricted version of the payload as a response based on the permission set by the admin.",
	},
	'employees.invite': {
		riskLevel: 'destructive',
		description:
			'Send an email invitation to an unconfirmed employee to join Factorial.',
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			"Only admins can see all the employees' information, regular users will get a restricted version of the payload as a response based on the permission set by the admin. Follow the next cursor using after_id.",
	},
	'employees.setRegularAccessStartDate': {
		riskLevel: 'destructive',
		description: 'Set regular access start dates an Employee.',
	},
	'employees.terminate': {
		riskLevel: 'destructive',
		description: 'Terminates an Employee.',
	},
	'employees.unterminate': {
		riskLevel: 'destructive',
		description: 'Unterminates an Employee.',
	},
	'employees.update': {
		riskLevel: 'destructive',
		description: 'Updates an Employee.',
	},
	'employeesCompensations.create': {
		riskLevel: 'destructive',
		description:
			'Creates an employee compensation (dashboard-created, no source).',
	},
	'employeesCompensations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a dashboard-created employee compensation.',
	},
	'employeesCompensations.get': {
		riskLevel: 'read',
		description: 'Retrieves employee compensations (result_type=compensation).',
	},
	'employeesCompensations.list': {
		riskLevel: 'read',
		description:
			'Retrieves employee compensations (result_type=compensation). Follow the next cursor using after_id.',
	},
	'employeesCompensations.update': {
		riskLevel: 'destructive',
		description: 'Updates a dashboard-created employee compensation.',
	},
	'estimatedTimes.list': {
		riskLevel: 'read',
		description:
			'Get information about estimated data for a given date range and a bunch of employees. Follow the next cursor using after_id.',
	},
	'evaluationForms.get': {
		riskLevel: 'read',
		description: 'Reads a single Evaluation form.',
	},
	'evaluationForms.list': {
		riskLevel: 'read',
		description:
			'Reads all Evaluation forms. Follow the next cursor using after_id.',
	},
	'evaluationForms.saveAsTemplate': {
		riskLevel: 'write',
		description: 'Save an evaluation form as a template.',
	},
	'expensables.bulkSetToPaid': {
		riskLevel: 'destructive',
		description: 'Bulk set to paids an Expensable.',
	},
	'expensables.get': {
		riskLevel: 'read',
		description: 'Reads a single Expensable.',
	},
	'expensables.list': {
		riskLevel: 'read',
		description:
			'Reads all Expensables. Follow the next cursor using after_id.',
	},
	'expensables.updateReimbursableAmount': {
		riskLevel: 'write',
		description:
			'Update the reimbursable amount on an expensable. Only expense-type expensables with reimbursable payment are supported.',
	},
	'expenseRecords.get': {
		riskLevel: 'read',
		description: 'Reads a single Expense record.',
	},
	'expenseRecords.list': {
		riskLevel: 'read',
		description:
			'Reads all Expense records. Follow the next cursor using after_id.',
	},
	'expenses.get': {
		riskLevel: 'read',
		description: 'Reads a single Expense.',
	},
	'expenses.list': {
		riskLevel: 'read',
		description: 'Reads all Expenses. Follow the next cursor using after_id.',
	},
	'exportableExpenses.list': {
		riskLevel: 'read',
		description:
			"###### **What does it do?** This will generate an export of the type **\"Project's expenses\"**. You will have to pass the start and end date to determine the range for which htis information will be exported; as well as the projects ids to get the information of specifically given projects. ###### **What params does it accept?** - `start_date`: It's mandatory to pass this data, being start date to delimit the range of information exported. - `end_date`: It's mandatory to pass this data, corresponding to an end date for the date range of data to be exported. - `project_ids`: Mandatory data to pass to the export, specifying the projects to be exported from. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. Follow the next cursor using after_id.",
	},
	'familySituations.create': {
		riskLevel: 'destructive',
		description:
			'Create a family situation. Use a company API key for this operation.',
	},
	'familySituations.list': {
		riskLevel: 'read',
		description:
			'Get all family situations. Follow the next cursor using after_id.',
	},
	'familySituations.update': {
		riskLevel: 'destructive',
		description: 'Update a family situation.',
	},
	'feedbacks.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows to create new feedback entries for candidates.',
	},
	'feedbacks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This endpoint allows to delete a specific feedback entry associated with a candidate's application.",
	},
	'feedbacks.get': {
		riskLevel: 'read',
		description:
			"This endpoint retrieves all feedbacks associated with a candidate's applications.",
	},
	'feedbacks.list': {
		riskLevel: 'read',
		description:
			"This endpoint retrieves all feedbacks associated with a candidate's applications. Follow the next cursor using after_id.",
	},
	'feedbacks.update': {
		riskLevel: 'write',
		description:
			"This endpoint allows to update existing feedback entries associated with candidates' applications.",
	},
	'fields.create': {
		riskLevel: 'destructive',
		description: 'Creates a Field.',
	},
	'fields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Field.',
	},
	'fields.get': {
		riskLevel: 'read',
		description: 'Reads a single Field.',
	},
	'fields.list': {
		riskLevel: 'read',
		description: 'Reads all Fields. Follow the next cursor using after_id.',
	},
	'financialDocuments.get': {
		riskLevel: 'read',
		description: 'Fetch one or all financial documents for the company.',
	},
	'financialDocuments.list': {
		riskLevel: 'read',
		description:
			'Fetch one or all financial documents for the company. Follow the next cursor using after_id.',
	},
	'financialDocuments.update': {
		riskLevel: 'destructive',
		description:
			'Update a purchase financial document with PUT semantics: read the document, modify it, and send the complete resource back — the fields are replaced as sent. Status transitions are accepted and have their real side effects. Fields required on a validated document are only enforced when the document is validated (validated_at present in the payload), not before.',
	},
	'folders.create': {
		riskLevel: 'destructive',
		description: 'Create a folder.',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Get all folders.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'Get all folders. Follow the next cursor using after_id.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Update a folder.',
	},
	'frenchContractTypes.get': {
		riskLevel: 'read',
		description: 'Reads a single French contract type.',
	},
	'frenchContractTypes.list': {
		riskLevel: 'read',
		description:
			'Reads all French contract types. Follow the next cursor using after_id.',
	},
	'frenchLeaveDayCounts.list': {
		riskLevel: 'read',
		description:
			'Returns the French day count for each requested leave. Leaves whose details the requester cannot see are omitted rather than rejected, so a partial result is normal. A leave with no computable count is also omitted. The request must be bounded — send either `leave_ids` or both `from` and `to`. Follow the next cursor using after_id.',
	},
	'germanContractTypes.get': {
		riskLevel: 'read',
		description: 'Reads a single German contract type.',
	},
	'germanContractTypes.list': {
		riskLevel: 'read',
		description:
			'Reads all German contract types. Follow the next cursor using after_id.',
	},
	'germanEmployeeData.create': {
		riskLevel: 'destructive',
		description:
			'Creates the German-specific payroll data record for an employee.',
	},
	'germanEmployeeData.get': {
		riskLevel: 'read',
		description: 'Reads German-specific payroll data records for employees.',
	},
	'germanEmployeeData.list': {
		riskLevel: 'read',
		description:
			'Reads German-specific payroll data records for employees. Follow the next cursor using after_id.',
	},
	'germanEmployeeData.update': {
		riskLevel: 'destructive',
		description:
			'Updates the German-specific payroll data record for an employee.',
	},
	'groups.archive': {
		riskLevel: 'write',
		description: 'Archives a group but keeps the data.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Creates a Group.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Group.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'> ###### **What does it do?** > These endpoints will allow you to retrieve groups > ###### **What can you do with groups?** > Increase visibility and communication within the company by creating events and announcements. You can create groups for different departments, teams, or projects. > ###### **Who can use it?** > For having this funcionality available, you need to have Communities V2 feature enabled.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'> ###### **What does it do?** > These endpoints will allow you to retrieve groups > ###### **What can you do with groups?** > Increase visibility and communication within the company by creating events and announcements. You can create groups for different departments, teams, or projects. > ###### **Who can use it?** > For having this funcionality available, you need to have Communities V2 feature enabled. Follow the next cursor using after_id.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Updates a Group.',
	},
	'hiringStages.get': {
		riskLevel: 'read',
		description: 'Reads a single Hiring stage.',
	},
	'hiringStages.list': {
		riskLevel: 'read',
		description:
			'Reads all Hiring stages. Follow the next cursor using after_id.',
	},
	'identifiers.create': {
		riskLevel: 'destructive',
		description:
			'Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany.',
	},
	'identifiers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany.',
	},
	'identifiers.get': {
		riskLevel: 'read',
		description:
			'Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany.',
	},
	'identifiers.list': {
		riskLevel: 'read',
		description:
			'Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany. Follow the next cursor using after_id.',
	},
	'identifiers.update': {
		riskLevel: 'destructive',
		description:
			'Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany.',
	},
	'imputableProjects.get': {
		riskLevel: 'read',
		description: 'Reads a single Imputable project.',
	},
	'imputableProjects.list': {
		riskLevel: 'read',
		description:
			'Reads all Imputable projects. Follow the next cursor using after_id.',
	},
	'incidences.get': {
		riskLevel: 'read',
		description: 'Reads a single Incidence.',
	},
	'incidences.list': {
		riskLevel: 'read',
		description: 'Reads all Incidences. Follow the next cursor using after_id.',
	},
	'incidences.update': {
		riskLevel: 'destructive',
		description: 'Updates an Incidence.',
	},
	'installationSettings.list': {
		riskLevel: 'read',
		description:
			'Reads all Installation settings. Follow the next cursor using after_id.',
	},
	'installations.create': {
		riskLevel: 'write',
		description: 'Creates an Installation.',
	},
	'itAssetModels.create': {
		riskLevel: 'write',
		description: 'Creates an It asset model.',
	},
	'itAssetModels.get': {
		riskLevel: 'read',
		description: 'Reads a single It asset model.',
	},
	'itAssetModels.list': {
		riskLevel: 'read',
		description:
			'Reads all It asset models. Follow the next cursor using after_id.',
	},
	'itAssetModels.update': {
		riskLevel: 'write',
		description: 'Updates an It asset model.',
	},
	'itAssets.create': {
		riskLevel: 'destructive',
		description: 'Creates an It asset.',
	},
	'itAssets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an It asset.',
	},
	'itAssets.get': {
		riskLevel: 'read',
		description: 'Reads a single It asset.',
	},
	'itAssets.list': {
		riskLevel: 'read',
		description: 'Reads all It assets. Follow the next cursor using after_id.',
	},
	'itAssets.update': {
		riskLevel: 'destructive',
		description: 'Updates an It asset.',
	},
	'jobPostings.create': {
		riskLevel: 'destructive',
		description: 'Create a new job posting.',
	},
	'jobPostings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a job posting.',
	},
	'jobPostings.duplicate': {
		riskLevel: 'write',
		description: 'Duplicate an existing job posting.',
	},
	'jobPostings.get': {
		riskLevel: 'read',
		description: 'Reads a single Job posting.',
	},
	'jobPostings.list': {
		riskLevel: 'read',
		description:
			'Reads all Job postings. Follow the next cursor using after_id.',
	},
	'jobPostings.update': {
		riskLevel: 'destructive',
		description: 'Update a job posting.',
	},
	'journalEntries.create': {
		riskLevel: 'destructive',
		description: 'Creates a Journal entry.',
	},
	'journalEntries.get': {
		riskLevel: 'read',
		description: 'Reads a single Journal entry.',
	},
	'journalEntries.list': {
		riskLevel: 'read',
		description:
			'Reads all Journal entries. Follow the next cursor using after_id.',
	},
	'journalLines.get': {
		riskLevel: 'read',
		description: 'Reads a single Journal line.',
	},
	'journalLines.list': {
		riskLevel: 'read',
		description:
			'Reads all Journal lines. Follow the next cursor using after_id.',
	},
	'leaveTypes.create': {
		riskLevel: 'destructive',
		description: 'Creates a Leave type.',
	},
	'leaveTypes.get': {
		riskLevel: 'read',
		description: 'Reads a single Leave type.',
	},
	'leaveTypes.list': {
		riskLevel: 'read',
		description:
			'Reads all Leave types. Follow the next cursor using after_id.',
	},
	'leaveTypes.update': {
		riskLevel: 'destructive',
		description: 'Updates a Leave type.',
	},
	'leaves.approve': {
		riskLevel: 'destructive',
		description:
			'Allows authorized users to approve employee time-off requests by approving the corresponding approval flow if it exists.',
	},
	'leaves.approveAll': {
		riskLevel: 'destructive',
		description:
			'Allows authorized users to approve employee time-off requests by directly approving the leave.',
	},
	'leaves.bulkDelete': {
		riskLevel: 'destructive',
		description:
			'Cancels several time-off leaves in one call. All or nothing — if any leave cannot be cancelled, none of them are.',
	},
	'leaves.create': {
		riskLevel: 'destructive',
		description: 'Creates a Leave.',
	},
	'leaves.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Leave.',
	},
	'leaves.get': {
		riskLevel: 'read',
		description: 'Reads a single Leave.',
	},
	'leaves.list': {
		riskLevel: 'read',
		description: 'Reads all Leaves. Follow the next cursor using after_id.',
	},
	'leaves.reject': {
		riskLevel: 'write',
		description:
			'Allows authorized users to reject employee time-off requests.',
	},
	'leaves.update': {
		riskLevel: 'destructive',
		description: 'Updates a Leave.',
	},
	'ledgerAccountResources.get': {
		riskLevel: 'read',
		description: 'Fetch one or all ledger account resource for the company.',
	},
	'ledgerAccountResources.list': {
		riskLevel: 'read',
		description:
			'Fetch one or all ledger account resource for the company. Follow the next cursor using after_id.',
	},
	'ledgerAccountResources.upsert': {
		riskLevel: 'destructive',
		description:
			'Create or update a ledger account resource. Use a company API key for this operation.',
	},
	'legalEntities.create': {
		riskLevel: 'write',
		description:
			'Creates a Legal entity. Use a company API key for this operation.',
	},
	'legalEntities.get': {
		riskLevel: 'read',
		description: 'Reads a single Legal entity.',
	},
	'legalEntities.list': {
		riskLevel: 'read',
		description:
			'Reads all Legal entities. Follow the next cursor using after_id.',
	},
	'legalEntityChanges.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new contract under the target legal entity, plus its first contract version, effective on the given date. The employee's own legal entity follows on that date, when the new version becomes their reference contract version — so the employee still belongs to the previous legal entity until then. The country data of the new version is resolved against the target legal entity's template, so fields that only existed under the previous one are dropped. Requires the legal entity change feature to be enabled for the company.",
	},
	'levels.get': {
		riskLevel: 'read',
		description: 'This returns the job catalog levels.',
	},
	'levels.list': {
		riskLevel: 'read',
		description:
			'This returns the job catalog levels. Follow the next cursor using after_id.',
	},
	'locations.create': {
		riskLevel: 'write',
		description: 'Creates a Location.',
	},
	'locations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Location.',
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Reads a single Location.',
	},
	'locations.list': {
		riskLevel: 'read',
		description: 'Reads all Locations. Follow the next cursor using after_id.',
	},
	'locations.update': {
		riskLevel: 'write',
		description: 'Updates a Location.',
	},
	'materializedApprovalsFlows.approveResource': {
		riskLevel: 'destructive',
		description:
			'Approves the current pending step of an approval flow identified by resource_id and resource_type, without needing to know the materialized_approval_flow_id.',
	},
	'materializedApprovalsFlows.rejectResource': {
		riskLevel: 'write',
		description:
			'Rejects the current pending step of an approval flow identified by resource_id and resource_type, without needing to know the materialized_approval_flow_id.',
	},
	'materializedProcesses.create': {
		riskLevel: 'destructive',
		description: 'Creates a Materialized process.',
	},
	'materializedTemplates.list': {
		riskLevel: 'read',
		description:
			'Reads all Materialized templates. Follow the next cursor using after_id.',
	},
	'memberships.create': {
		riskLevel: 'destructive',
		description:
			"Assign an employee to a team, meaning create a membership. For companies with nested teams, two extra semantics apply. Propagation: memberships are inherited upwards, so after adding an employee to a sub-team, inherited membership rows for its ancestor teams are materialized asynchronously — rows you did not create will appear in later reads. Reuse: if the employee already has a membership row on that team (typically an inherited one), no new row is created — the employee becomes a direct member of the team, the `lead` flag is applied when you send one, and the existing row (with its existing id) is returned instead of a new resource. Omitting `lead` leaves a reused row's leadership as it was, so replaying an addition never demotes a current lead; a genuinely new row is created without it. The response is still `201` when an existing row is reused, so compare the returned `id` against what you already hold to tell the two cases apart.",
	},
	'memberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete the membership to remove the employee from the team. For companies with nested teams what actually gets deleted depends on the kind of row: deleting a direct membership removes it, and the inherited copies it produced in the ancestor teams are cleaned up asynchronously. Deleting an INHERITED membership instead removes the employee's direct membership in EVERY sub-team that row originates from — rows with other ids, in teams you did not name — and the request is rejected altogether if you cannot manage one of those sub-teams. The inherited row you named also disappears asynchronously rather than in the request, so an immediate re-read may still return it; repeating the DELETE is safe rather than an error. A row that no sub-team and no direct membership accounts for any more is deleted on its own, without touching any team's member list. Read that employee's memberships with `with_source_attribution` before deleting to see what is at stake: `direct` indicates which kind of row it is, and `source_team_ids` where the deletion would land. Both are advisory — the read and the delete resolve their answers independently, so re-read after deleting rather than assuming which branch ran.",
	},
	'memberships.get': {
		riskLevel: 'read',
		description: 'Get all memberships.',
	},
	'memberships.list': {
		riskLevel: 'read',
		description: 'Get all memberships. Follow the next cursor using after_id.',
	},
	'memberships.move': {
		riskLevel: 'destructive',
		description:
			'Move a membership to a different team in one operation (the employee is removed from the current team and added to the destination). Requires the nested teams feature and permission to manage both teams. Only direct memberships can be moved — moving an inherited row is rejected.',
	},
	'memberships.update': {
		riskLevel: 'destructive',
		description:
			'Update the membership to either make the employee a lead of the team or remove them as a lead. For companies with nested teams, promoting an inherited membership (`lead: true`) first converts the employee into a direct member of the team (leads must be direct members), so the row becomes direct as a side effect. Demoting (`lead: false`) only removes the lead flag and keeps the membership.',
	},
	'messages.get': {
		riskLevel: 'read',
		description: 'Reads a single Message.',
	},
	'messages.list': {
		riskLevel: 'read',
		description: 'Reads all Messages. Follow the next cursor using after_id.',
	},
	'mileages.get': {
		riskLevel: 'read',
		description: 'Reads a single Mileage.',
	},
	'mileages.list': {
		riskLevel: 'read',
		description: 'Reads all Mileages. Follow the next cursor using after_id.',
	},
	'newHires.get': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a detail of new hire `employee updates`.',
	},
	'newHires.list': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a detail of new hire `employee updates`. Follow the next cursor using after_id.',
	},
	'nodeAttributes.list': {
		riskLevel: 'read',
		description:
			'Fetch Attributes for a node (Family, Function, role or level) in the Job Catalog Tree. Follow the next cursor using after_id.',
	},
	'openShifts.list': {
		riskLevel: 'read',
		description:
			'Returns the currently open shifts. If `employee_ids` is provided, results are filtered to those employees. If `employee_ids` is omitted, callers holding the SeeAttendancePeriods permission (e.g. admin API keys) receive every open shift in the company; other callers receive only their own open shift. Follow the next cursor using after_id.',
	},
	'options.create': {
		riskLevel: 'write',
		description: 'Creates an Option.',
	},
	'options.get': {
		riskLevel: 'read',
		description: 'Reads a single Option.',
	},
	'options.list': {
		riskLevel: 'read',
		description: 'Reads all Options. Follow the next cursor using after_id.',
	},
	'overlapPeriods.create': {
		riskLevel: 'destructive',
		description: 'Creates an Overlap period.',
	},
	'overlapPeriods.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an Overlap period.',
	},
	'overlapPeriods.get': {
		riskLevel: 'read',
		description: 'Reads a single Overlap period.',
	},
	'overlapPeriods.list': {
		riskLevel: 'read',
		description:
			'Reads all Overlap periods. Follow the next cursor using after_id.',
	},
	'overlapPeriods.update': {
		riskLevel: 'write',
		description: 'Updates an Overlap period.',
	},
	'overtimeRequests.approve': {
		riskLevel: 'destructive',
		description: 'Approves an Overtime request.',
	},
	'overtimeRequests.create': {
		riskLevel: 'destructive',
		description: 'Creates an Overtime request.',
	},
	'overtimeRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an Overtime request.',
	},
	'overtimeRequests.get': {
		riskLevel: 'read',
		description: 'Reads a single Overtime request.',
	},
	'overtimeRequests.list': {
		riskLevel: 'read',
		description:
			'Reads all Overtime requests. Follow the next cursor using after_id.',
	},
	'overtimeRequests.reject': {
		riskLevel: 'destructive',
		description: 'Rejects an Overtime request.',
	},
	'overtimeRequests.update': {
		riskLevel: 'destructive',
		description: 'Updates an Overtime request.',
	},
	'payrollResults.bulkCreate': {
		riskLevel: 'destructive',
		description:
			"Imports payroll result amounts for employees of an existing payroll run, for example the figures returned by an external payroll provider. Only Factorial ids are accepted. The import is atomic: the whole request is validated before anything is written, and any error rejects it entirely. A 4xx or 5xx response means nothing was written, so a failed request can be retried as is. The request is rejected when: - it has no results, an employee entry has no items, it carries more than 1,000 amounts, or it repeats an employee or a concept for the same employee - the payroll run, an employee or a payroll concept does not exist in the company - an employee is not part of the payroll run, that is, is not one of the employees Factorial lists in that run. On regular runs the employee's contract must cover the run period, they must not have been terminated more than 60 days before the run starts and, when the run's cycle is limited to a people group, they must belong to it. Off-cycle runs only apply the people group and a 365-day termination window. The error lists these employees in `errors.employee_ids`, so they can be removed and the rest resent. - a concept is a base salary concept or is disabled - an employee entry does not include the company's net_pay concept (find its id with compensations/concepts) - an amount is outside the signed 32-bit integer range Re-posting an (employee, concept) pair replaces its amount and keeps the row id. Pairs not included in the request are left untouched; there is no delete. Split larger payrolls into requests of up to 1,000 amounts, keeping all of an employee's items in the same request. Requires the \"Import payroll results\" permission.",
	},
	'payrollResults.get': {
		riskLevel: 'read',
		description: 'Retrieves payroll result rows (result_type=payroll_result).',
	},
	'payrollResults.list': {
		riskLevel: 'read',
		description:
			'Retrieves payroll result rows (result_type=payroll_result). Follow the next cursor using after_id.',
	},
	'payrollRunEmployeesCompensations.get': {
		riskLevel: 'read',
		description: 'Retrieves payroll-run employee compensation records.',
	},
	'payrollRunEmployeesCompensations.list': {
		riskLevel: 'read',
		description:
			'Retrieves payroll-run employee compensation records. Follow the next cursor using after_id.',
	},
	'payrollRuns.get': {
		riskLevel: 'read',
		description: 'Retrieves payroll runs.',
	},
	'payrollRuns.list': {
		riskLevel: 'read',
		description:
			'Retrieves payroll runs. Follow the next cursor using after_id.',
	},
	'perDiems.get': {
		riskLevel: 'read',
		description: 'Reads a single Per diem.',
	},
	'perDiems.list': {
		riskLevel: 'read',
		description: 'Reads all Per diems. Follow the next cursor using after_id.',
	},
	'personalChanges.get': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of personal changes `employee updates`.',
	},
	'personalChanges.list': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of personal changes `employee updates`. Follow the next cursor using after_id.',
	},
	'plannedBreaks.bulkCreate': {
		riskLevel: 'destructive',
		description: 'Bulk creates a Planned break.',
	},
	'plannedBreaks.get': {
		riskLevel: 'read',
		description: 'Reads a single Planned break.',
	},
	'plannedBreaks.list': {
		riskLevel: 'read',
		description:
			'Reads all Planned breaks. Follow the next cursor using after_id.',
	},
	'plannedRecords.bulkCreate': {
		riskLevel: 'write',
		description:
			'Bulk creates a Planned record. Use a company API key for this operation.',
	},
	'plannedRecords.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Planned record. Use a company API key for this operation.',
	},
	'plannedRecords.get': {
		riskLevel: 'read',
		description:
			'Reads a single Planned record. Use a company API key for this operation.',
	},
	'plannedRecords.list': {
		riskLevel: 'read',
		description:
			'Reads all Planned records. Follow the next cursor using after_id. Use a company API key for this operation.',
	},
	'plannedRecords.update': {
		riskLevel: 'write',
		description:
			'Updates a Planned record. Use a company API key for this operation.',
	},
	'planningVersions.bulkCreate': {
		riskLevel: 'destructive',
		description: 'Bulk creates a Planning version.',
	},
	'planningVersions.create': {
		riskLevel: 'destructive',
		description: 'Creates a Planning version.',
	},
	'planningVersions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Planning version.',
	},
	'planningVersions.list': {
		riskLevel: 'read',
		description:
			'Reads all Planning versions. Follow the next cursor using after_id.',
	},
	'planningVersions.update': {
		riskLevel: 'destructive',
		description: 'Updates a Planning version.',
	},
	'poFieldValues.get': {
		riskLevel: 'read',
		description: 'Fetch field values for a purchase order.',
	},
	'poFieldValues.list': {
		riskLevel: 'read',
		description:
			'Fetch field values for a purchase order. Follow the next cursor using after_id.',
	},
	'poLineItems.get': {
		riskLevel: 'read',
		description: 'Fetch line items for a purchase order.',
	},
	'poLineItems.list': {
		riskLevel: 'read',
		description:
			'Fetch line items for a purchase order. Follow the next cursor using after_id.',
	},
	'poTemplateFieldDefinitions.get': {
		riskLevel: 'read',
		description:
			'Fetch the field definitions of a PO template version. Together these describe the schema a purchase order created against that version must comply with: which fields exist, their keys, types, whether they are required, and the allowed values for select fields. Filter by po_template_version_ids to introspect the schema of a specific version (active or historical).',
	},
	'poTemplateFieldDefinitions.list': {
		riskLevel: 'read',
		description:
			'Fetch the field definitions of a PO template version. Together these describe the schema a purchase order created against that version must comply with: which fields exist, their keys, types, whether they are required, and the allowed values for select fields. Filter by po_template_version_ids to introspect the schema of a specific version (active or historical). Follow the next cursor using after_id.',
	},
	'poTemplateVersions.get': {
		riskLevel: 'read',
		description:
			"Fetch PO template versions for the company. A version is the immutable snapshot of a template's schema: it owns the field definitions a purchase order created against it must comply with. To introspect the schema an integrator will write POs against, request the active version (status=active) and read its field definitions. To update a purchase order created with an older template, request the specific historical version by id (purchase_order.po_template_version_id) so the correct schema is used.",
	},
	'poTemplateVersions.list': {
		riskLevel: 'read',
		description:
			"Fetch PO template versions for the company. A version is the immutable snapshot of a template's schema: it owns the field definitions a purchase order created against it must comply with. To introspect the schema an integrator will write POs against, request the active version (status=active) and read its field definitions. To update a purchase order created with an older template, request the specific historical version by id (purchase_order.po_template_version_id) so the correct schema is used. Follow the next cursor using after_id.",
	},
	'poTemplates.get': {
		riskLevel: 'read',
		description: 'Fetch one or all PO templates for the company.',
	},
	'poTemplates.list': {
		riskLevel: 'read',
		description:
			'Fetch one or all PO templates for the company. Follow the next cursor using after_id.',
	},
	'policies.create': {
		riskLevel: 'destructive',
		description: 'Creates a Policy.',
	},
	'policies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Policy.',
	},
	'policies.get': {
		riskLevel: 'read',
		description: 'Reads a single Policy.',
	},
	'policies.list': {
		riskLevel: 'read',
		description: 'Reads all Policies. Follow the next cursor using after_id.',
	},
	'policies.update': {
		riskLevel: 'destructive',
		description: 'Updates a Policy.',
	},
	'policyAssignments.create': {
		riskLevel: 'destructive',
		description: 'Create a Time off Policy Assignment.',
	},
	'policyAssignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Time off Policy Assignment.',
	},
	'policyAssignments.get': {
		riskLevel: 'read',
		description: 'Read Time off Policy Assignments.',
	},
	'policyAssignments.list': {
		riskLevel: 'read',
		description:
			'Read Time off Policy Assignments. Follow the next cursor using after_id.',
	},
	'policyAssignments.update': {
		riskLevel: 'write',
		description: 'Update a Time off Policy Assignment.',
	},
	'policyPeriods.changeStatus': {
		riskLevel: 'destructive',
		description: 'Change statuses a Policy period.',
	},
	'policyTimelines.list': {
		riskLevel: 'read',
		description:
			'Reads all Policy timelines. Follow the next cursor using after_id.',
	},
	'portugueseContractTypes.get': {
		riskLevel: 'read',
		description: 'Reads a single Portuguese contract type.',
	},
	'portugueseContractTypes.list': {
		riskLevel: 'read',
		description:
			'Reads all Portuguese contract types. Follow the next cursor using after_id.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		description: 'Creates a Post.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Post.',
	},
	'posts.get': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** These endpoints allow you to retrieve posts of a community ###### **What can you do with groups?** Increase visibility and communication within the company by creating interaction and community within your company. ###### **Who can use it?** For having this funcionality available, you need to have Communities V2 feature available.',
	},
	'posts.list': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** These endpoints allow you to retrieve posts of a community ###### **What can you do with groups?** Increase visibility and communication within the company by creating interaction and community within your company. ###### **Who can use it?** For having this funcionality available, you need to have Communities V2 feature available. Follow the next cursor using after_id.',
	},
	'posts.update': {
		riskLevel: 'write',
		description: 'Updates a Post.',
	},
	'processes.get': {
		riskLevel: 'read',
		description: 'Reads a single Process.',
	},
	'processes.list': {
		riskLevel: 'read',
		description: 'Reads all Processes. Follow the next cursor using after_id.',
	},
	'projectTasks.bulkDestroy': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'###### **What does it do?** This will delete the project tasks with the ids passed as an argument. ###### **What params does it accept?** - `ids`: Project task ids ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects.',
	},
	'projectTasks.bulkDuplicate': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** This will create new project tasks with the same attributes as the project task ids passed as an argument. ###### **What params does it accept?** - `ids`: Project task ids ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects.',
	},
	'projectTasks.get': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This reads the data of projects tasks, and retrieves the information based on permissions: - If the user can see all company projects for everybody, the endpoint will return a list with the tasks from the related projects. - If the user can create projects for everybody, the endpoint will return a list with the tasks from the related projects. - If the user has any role (editor or owner) on the project, the endpoint will return a list with the tasks from the related projects where the user has that role. - If those conditions are not matched, the endpoint will return an empty list. ###### **What params does it accept?** - `ids`: retrieve only the projects tasks that matches the ids passed in the request. - `project_ids`: retrieve only the projects tasks from the projects that matched the ids passed in the request. - `subproject_ids`: retrieve only the projects tasks from the subprojects that matched the ids passed in the request. - `completed`: boolean - retrieve only the projects tasks with the status completed. - `overdue`: boolean - retrieve only the projects tasks that are overdue. - `search`: retrieve only the projects tasks that their name match with the content passed as argument. - `due_status`: retrieve only the project tasks that their due status match with the content passed as argument. - `client_ids`: retrieve only the projects tasks from the clients that matched the ids passed in the request. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects.',
	},
	'projectTasks.list': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This reads the data of projects tasks, and retrieves the information based on permissions: - If the user can see all company projects for everybody, the endpoint will return a list with the tasks from the related projects. - If the user can create projects for everybody, the endpoint will return a list with the tasks from the related projects. - If the user has any role (editor or owner) on the project, the endpoint will return a list with the tasks from the related projects where the user has that role. - If those conditions are not matched, the endpoint will return an empty list. ###### **What params does it accept?** - `ids`: retrieve only the projects tasks that matches the ids passed in the request. - `project_ids`: retrieve only the projects tasks from the projects that matched the ids passed in the request. - `subproject_ids`: retrieve only the projects tasks from the subprojects that matched the ids passed in the request. - `completed`: boolean - retrieve only the projects tasks with the status completed. - `overdue`: boolean - retrieve only the projects tasks that are overdue. - `search`: retrieve only the projects tasks that their name match with the content passed as argument. - `due_status`: retrieve only the project tasks that their due status match with the content passed as argument. - `client_ids`: retrieve only the projects tasks from the clients that matched the ids passed in the request. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. Follow the next cursor using after_id.',
	},
	'projectWorkers.bulkAssign': {
		riskLevel: 'destructive',
		description:
			'###### **What does it do?** This method is used to specify a set of employees that should be assigned as a result of the execution. All the employees in the list will be assigned and all others will be unassigned. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the given project.',
	},
	'projectWorkers.bulkCreate': {
		riskLevel: 'destructive',
		description: 'Bulk creates a Project worker.',
	},
	'projectWorkers.create': {
		riskLevel: 'destructive',
		description:
			'###### **What does it do?** This creates a new project worker. By default, the project worker will be created with the status `assigned`. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the given project.',
	},
	'projectWorkers.get': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This endpoint reads and retrieves a list of project workers. You can utilize URL parameters to filter the results. ###### **Is it related to other entities?** A project_worker is always related to a project and a employee. Only a `project worker` is able to add time to a project using the `time_record` entity. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to read project workers.',
	},
	'projectWorkers.list': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This endpoint reads and retrieves a list of project workers. You can utilize URL parameters to filter the results. ###### **Is it related to other entities?** A project_worker is always related to a project and a employee. Only a `project worker` is able to add time to a project using the `time_record` entity. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to read project workers. Follow the next cursor using after_id.',
	},
	'projectWorkers.unassign': {
		riskLevel: 'write',
		description: 'Unassigns a Project worker.',
	},
	'projects.activate': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** This endpoint can be used to set a project as `Active`. ###### **What body params do you need?** - `id`: mandatory. The id of the project aimed to be activated. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the project.',
	},
	'projects.changeAssignment': {
		riskLevel: 'destructive',
		description:
			'###### **What does it do?** **DEPRECATED**; this endpoint will be removed soon. This changes assignment type to a project. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of assign employees.',
	},
	'projects.changeStatus': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** This update the project status. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with owner permission.',
	},
	'projects.close': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** This endpoint can be used to set a project as `Closed`. ###### **What body params do you need?** - `id`: mandatory. The id of the project aimed to be closed. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the project.',
	},
	'projects.create': {
		riskLevel: 'destructive',
		description:
			'###### **What does it do?** This creates a new project. By default, the project will be created with the status `active`. ###### **What body params do you need?** - `name`: is mandatory to pass a name of the project. - `code`: optional unique code for the project to be identifiable and searchable. - `start_date`: optional start date for the project. If given must be in iso-8601 format (YYYY-MM-DD). - `due_date`: optional due date for the project. If given must be in iso-8601 format (YYYY-MM-DD). - `status`: a project can have the status `active` or `closed`. By default, the project will be created with the status `active`. - `employees_assignment`: optional param to define the kind of assignation the project has. Its possible values are: [`manual`, `company`]. A project can have `manual` assignation or can be defined to be assigned to the whole `company`. Defaults to `manual`. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of create projects.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This reads the data of projects, and retrieves the information based on the permissions: - If the user has the `team_leader` permission, he will only be able to read the projects that he is the team leader. - If the user has the `reportees` permission, he will only be able to read the projects that he is the team leader or the projects that he is a team member. - If the user has `everyone` permission, he will be able to read all projects. - If the user has the `owned` permission, he will only be able to read the projects that he is the assigned. ###### **Is it related to other entities?** A project is always related to a company, so you can use the query params to list only the projects that are related to a specific company. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This reads the data of projects, and retrieves the information based on the permissions: - If the user has the `team_leader` permission, he will only be able to read the projects that he is the team leader. - If the user has the `reportees` permission, he will only be able to read the projects that he is the team leader or the projects that he is a team member. - If the user has `everyone` permission, he will be able to read all projects. - If the user has the `owned` permission, he will only be able to read the projects that he is the assigned. ###### **Is it related to other entities?** A project is always related to a company, so you can use the query params to list only the projects that are related to a specific company. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. Follow the next cursor using after_id.',
	},
	'projects.softDelete': {
		riskLevel: 'destructive',
		description:
			'###### **What does it do?** This soft deletes a project. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of delete projects.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** This updates a project with the given params. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the project.',
	},
	'purchaseOrders.create': {
		riskLevel: 'destructive',
		description:
			"Create a standalone purchase order (e.g. pushed by an ERP integrator), not linked to any purchase request. The purchase order is pinned to the company's ACTIVE purchase order template version; template fields are addressed by their stable field_key and validated against that version: unknown field keys, missing required fields and reference values that do not resolve in the company are all rejected with a field-keyed 422. A vendor_id or legal_entity_id that does not exist or is not visible to the credential is rejected earlier by the platform resource check (400).",
	},
	'purchaseOrders.get': {
		riskLevel: 'read',
		description: 'Fetch one or all purchase orders for the company.',
	},
	'purchaseOrders.list': {
		riskLevel: 'read',
		description:
			'Fetch one or all purchase orders for the company. Follow the next cursor using after_id.',
	},
	'purchaseOrders.update': {
		riskLevel: 'destructive',
		description:
			'Update a purchase order with PUT semantics: read the purchase order, modify it, and send the complete resource back. Template fields are addressed by their stable field_key and validated against the template version the purchase order was created with. Line items are addressed by id. Omission semantics: `status`, `date` and `deadline` omitted or null keep their current value; `header_field_values_by_key` and `line_items_by_key` omitted keep the current values, while an empty array `[]` deletes them all (full replace). Within a sent block, what you send is what remains. Errors: validation problems are a 422 with `{"errors": { : [messages]}}` (unknown/computed/predefined keys, missing required fields, unresolvable reference values, foreign line-item ids, mixing by_key and legacy addressing). A vendor_id or legal_entity_id that does not exist or is not visible to the credential is rejected by the platform resource check with a 400 (`{"errors": [{"error": ...}]}`). Lifecycle conflicts are a 409: purchase orders in `closed` or `processing` (still being generated — retry later) status cannot be updated. `processing` is not accepted as a new status (422). Purchase orders without a template only accept data edits while in `draft` status (409 afterwards).',
	},
	'purchaseRequests.get': {
		riskLevel: 'read',
		description: 'Fetch one or all purchase requests for the company.',
	},
	'purchaseRequests.list': {
		riskLevel: 'read',
		description:
			'Fetch one or all purchase requests for the company. Follow the next cursor using after_id.',
	},
	'questions.create': {
		riskLevel: 'write',
		description: 'Creates a Question.',
	},
	'questions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Question.',
	},
	'questions.get': {
		riskLevel: 'read',
		description: 'Reads a single Question.',
	},
	'questions.list': {
		riskLevel: 'read',
		description: 'Reads all Questions. Follow the next cursor using after_id.',
	},
	'questions.update': {
		riskLevel: 'write',
		description: 'Updates a Question.',
	},
	'rates.get': {
		riskLevel: 'read',
		description: 'Read rates.',
	},
	'rates.list': {
		riskLevel: 'read',
		description: 'Read rates. Follow the next cursor using after_id.',
	},
	'referenceContracts.list': {
		riskLevel: 'read',
		description:
			'Reads all Reference Contracts. The reference contract is the contract that applies today. If no contract applies today, we will return the nearest upcoming contract. If there are no upcoming contracts, we will provide the most recent past contract. Follow the next cursor using after_id.',
	},
	'rejectionReasons.get': {
		riskLevel: 'read',
		description: 'Reads a single Rejection reason.',
	},
	'rejectionReasons.list': {
		riskLevel: 'read',
		description:
			'Reads all Rejection reasons. Follow the next cursor using after_id.',
	},
	'resourceFields.create': {
		riskLevel: 'write',
		description: 'Creates an schema custom field.',
	},
	'resourceFields.get': {
		riskLevel: 'read',
		description: 'Reads schema custom fields.',
	},
	'resourceFields.list': {
		riskLevel: 'read',
		description:
			'Reads schema custom fields. Follow the next cursor using after_id.',
	},
	'resources.get': {
		riskLevel: 'read',
		description:
			'Reads a single Resource. Use a company API key for this operation.',
	},
	'resources.list': {
		riskLevel: 'read',
		description:
			'Reads all Resources. Follow the next cursor using after_id. Use a company API key for this operation.',
	},
	'reviewEvaluationAnswers.list': {
		riskLevel: 'read',
		description:
			'Retrieves the questions and answers of review evaluations. Follow the next cursor using after_id.',
	},
	'reviewEvaluationScores.get': {
		riskLevel: 'read',
		description:
			'Retrieves the published evaluation scores of performance reviews.',
	},
	'reviewEvaluationScores.list': {
		riskLevel: 'read',
		description:
			'Retrieves the published evaluation scores of performance reviews. Follow the next cursor using after_id.',
	},
	'reviewEvaluations.get': {
		riskLevel: 'read',
		description:
			'Retrieves the pending and published review evaluations. The evaluations are created based on the participants and the review types when the review process is started. For example, if the defined review types are "self-review" and "manager review," two evaluations will be created for each participant when the review process starts. One will be for the self-review, where the participant is both the target and the reviewer. The other will be for the manager review, where the participant is the target, and the manager is the reviewer.',
	},
	'reviewEvaluations.list': {
		riskLevel: 'read',
		description:
			'Retrieves the pending and published review evaluations. The evaluations are created based on the participants and the review types when the review process is started. For example, if the defined review types are "self-review" and "manager review," two evaluations will be created for each participant when the review process starts. One will be for the self-review, where the participant is both the target and the reviewer. The other will be for the manager review, where the participant is the target, and the manager is the reviewer. Follow the next cursor using after_id.',
	},
	'reviewEvaluations.replaceReviewer': {
		riskLevel: 'write',
		description:
			'Define a new reviewer for the evaluation that will only be able to leave feedback about the employee. This can only be done if the process is active, the evaluation is not published and the evaluation type is not "self".',
	},
	'reviewOwners.bulkCreate': {
		riskLevel: 'write',
		description: 'Add multiple owners to a review process.',
	},
	'reviewOwners.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove an owner from a review process. The review process must have at least one owner.',
	},
	'reviewOwners.list': {
		riskLevel: 'read',
		description:
			'Retrieves the review owners of review processes (each process has at least one owner). The owners can edit the review process and access its results. Follow the next cursor using after_id.',
	},
	'reviewProcessCustomTemplates.get': {
		riskLevel: 'read',
		description:
			'Retrieves the templates for the company. Use a company API key for this operation.',
	},
	'reviewProcessCustomTemplates.list': {
		riskLevel: 'read',
		description:
			'Retrieves the templates for the company. Follow the next cursor using after_id. Use a company API key for this operation.',
	},
	'reviewProcessEstimatedTargets.list': {
		riskLevel: 'read',
		description:
			'Retrieve review process estimated target before the review process is launched. Follow the next cursor using after_id.',
	},
	'reviewProcessTargets.addPeers': {
		riskLevel: 'write',
		description: 'Assign peers to evaluate a specific participant.',
	},
	'reviewProcessTargets.bulkCreate': {
		riskLevel: 'write',
		description:
			'Add multiple participants to the active review process and create the evaluations for them.',
	},
	'reviewProcessTargets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a participant from the active review process. This will also remove all previously submitted evaluations about the participant.',
	},
	'reviewProcessTargets.get': {
		riskLevel: 'read',
		description: 'Retrieves the participants of active review processes.',
	},
	'reviewProcessTargets.list': {
		riskLevel: 'read',
		description:
			'Retrieves the participants of active review processes. Follow the next cursor using after_id.',
	},
	'reviewProcessTargets.removePeerEvaluations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove peers and their evaluations from a specific participant.',
	},
	'reviewProcesses.create': {
		riskLevel: 'destructive',
		description: 'Create a new review process.',
	},
	'reviewProcesses.createFromTemplate': {
		riskLevel: 'write',
		description:
			'Create a new review process from a template. Use a company API key for this operation.',
	},
	'reviewProcesses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing review process.',
	},
	'reviewProcesses.duplicate': {
		riskLevel: 'write',
		description: 'Duplicate an existing review process.',
	},
	'reviewProcesses.get': {
		riskLevel: 'read',
		description: 'Reads a single Review process.',
	},
	'reviewProcesses.list': {
		riskLevel: 'read',
		description:
			'Reads all Review processes. Follow the next cursor using after_id.',
	},
	'reviewProcesses.remindInBulk': {
		riskLevel: 'destructive',
		description:
			"Send bulk reminders to the reviewers that haven't answered their evaluations in a review process.",
	},
	'reviewProcesses.removeSchedule': {
		riskLevel: 'destructive',
		description:
			'Removes the schedule job for a review process. This is only allowed if the process is scheduled.',
	},
	'reviewProcesses.reopen': {
		riskLevel: 'write',
		description: 'Reopen a finished review process.',
	},
	'reviewProcesses.schedule': {
		riskLevel: 'destructive',
		description:
			'Schedule a review process to start at a given date. This is only allowed if the process is in draft.',
	},
	'reviewProcesses.start': {
		riskLevel: 'write',
		description:
			'Start a review process. This is only allowed if the process is in draft or scheduled.',
	},
	'reviewProcesses.stop': {
		riskLevel: 'write',
		description: 'Stop a review process.',
	},
	'reviewProcesses.toggleArchive': {
		riskLevel: 'write',
		description: 'Archive or unarchive a review process.',
	},
	'reviewProcesses.updateAgreementsConfiguration': {
		riskLevel: 'write',
		description: 'Enable or disable action plans in a review process.',
	},
	'reviewProcesses.updateBasicInfo': {
		riskLevel: 'write',
		description: 'Update the basic information of an existing review process.',
	},
	'reviewProcesses.updateCompetenciesAssessmentsConfiguration': {
		riskLevel: 'write',
		description:
			'Allows to assess employees based on their assigned competencies through both manager and self-reviews.',
	},
	'reviewProcesses.updateDeadline': {
		riskLevel: 'write',
		description: 'Update the deadline of a review process.',
	},
	'reviewProcesses.updateEmployeeScoreConfiguration': {
		riskLevel: 'destructive',
		description:
			"Includes or not one question at the end of the review to rate participants' performance.",
	},
	'reviewProcesses.updateReviewerStrategies': {
		riskLevel: 'write',
		description:
			'Update the review types of a review process. This is only allowed while the process is in draft.',
	},
	'reviewProcesses.updateSchedule': {
		riskLevel: 'destructive',
		description:
			'Update the starting date of a scheduled review process. This is only allowed if the process is scheduled.',
	},
	'reviewProcesses.updateTargetStrategy': {
		riskLevel: 'destructive',
		description:
			'Update the criteria for calculating the participants of a review process. This is only allowed while the process is in draft.',
	},
	'reviewQuestionnaireByStrategies.get': {
		riskLevel: 'read',
		description:
			'Retrieves the questionnaires by reviewer strategy for review processes.',
	},
	'reviewQuestionnaireByStrategies.list': {
		riskLevel: 'read',
		description:
			'Retrieves the questionnaires by reviewer strategy for review processes. Follow the next cursor using after_id.',
	},
	'reviewQuestionnaireByStrategies.updateDefaultRatingScale': {
		riskLevel: 'destructive',
		description:
			'Update the scoring range used in rating questions for all reviewer strategies.',
	},
	'reviewQuestionnaireByStrategies.updateQuestionnaireForStrategy': {
		riskLevel: 'destructive',
		description:
			'Update the review process questionnaire for a specific reviewer strategy (review type). It can be used to add, edit or delete questions from a draft review process.',
	},
	'reviewVisibilitySettings.list': {
		riskLevel: 'read',
		description:
			'Retrieves the visibility settings of review processes. Follow the next cursor using after_id.',
	},
	'reviewVisibilitySettings.update': {
		riskLevel: 'destructive',
		description: 'Modifiy the visibility settings of the review process.',
	},
	'reviews.bulkCreate': {
		riskLevel: 'destructive',
		description: 'Bulk creates a Review.',
	},
	'reviews.bulkDestroy': {
		riskLevel: 'destructive',
		description: 'Bulk destroys a Review.',
	},
	'reviews.list': {
		riskLevel: 'read',
		description: 'Reads all Reviews. Follow the next cursor using after_id.',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Reads a single Role.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'Reads all Roles. Follow the next cursor using after_id.',
	},
	'schedules.create': {
		riskLevel: 'destructive',
		description: 'Creates a Schedule.',
	},
	'schedules.get': {
		riskLevel: 'read',
		description: 'Reads a single Schedule.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: 'Reads all Schedules. Follow the next cursor using after_id.',
	},
	'schedules.toggleArchive': {
		riskLevel: 'destructive',
		description: 'Toggle archives a Schedule.',
	},
	'schedules.update': {
		riskLevel: 'destructive',
		description: 'Updates a Schedule.',
	},
	'schemas.create': {
		riskLevel: 'destructive',
		description: 'Creates a Schema.',
	},
	'schemas.get': {
		riskLevel: 'read',
		description: 'Reads a single Schema.',
	},
	'schemas.list': {
		riskLevel: 'read',
		description: 'Reads all Schemas. Follow the next cursor using after_id.',
	},
	'sessionAccessMemberships.bulkCreate': {
		riskLevel: 'destructive',
		description: 'Bulk creates a Session access membership.',
	},
	'sessionAccessMemberships.bulkDestroy': {
		riskLevel: 'destructive',
		description: 'Bulk destroys a Session access membership.',
	},
	'sessionAccessMemberships.get': {
		riskLevel: 'read',
		description: 'Reads a single Session access membership.',
	},
	'sessionAccessMemberships.list': {
		riskLevel: 'read',
		description:
			'Reads all Session access memberships. Follow the next cursor using after_id.',
	},
	'sessionAttendances.bulkUpdate': {
		riskLevel: 'write',
		description:
			'Updates the status or completed duration of multiple session attendances. When status is set to completed, completed_duration is automatically set to session duration. When only completed_duration is provided, attendances must already be in completed status.',
	},
	'sessionAttendances.get': {
		riskLevel: 'read',
		description: 'Reads a single Session attendance.',
	},
	'sessionAttendances.list': {
		riskLevel: 'read',
		description:
			'Reads all Session attendances. Follow the next cursor using after_id.',
	},
	'sessions.create': {
		riskLevel: 'destructive',
		description:
			'Create a new training session, do not forget to make it child from a training class if you want it to be displayed in the frontend application.',
	},
	'sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Session.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description: 'Reads a single Session.',
	},
	'sessions.list': {
		riskLevel: 'read',
		description: 'Reads all Sessions. Follow the next cursor using after_id.',
	},
	'sessions.update': {
		riskLevel: 'destructive',
		description: 'Update fields from a training session.',
	},
	'shiftManagementShifts.bulkCreate': {
		riskLevel: 'destructive',
		description: 'Bulk creates a Shift.',
	},
	'shiftManagementShifts.bulkDelete': {
		riskLevel: 'destructive',
		description: 'Bulk deletes a Shift.',
	},
	'shiftManagementShifts.create': {
		riskLevel: 'destructive',
		description: 'Creates a Shift.',
	},
	'shiftManagementShifts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Shift.',
	},
	'shiftManagementShifts.get': {
		riskLevel: 'read',
		description: 'Reads a single Shift.',
	},
	'shiftManagementShifts.list': {
		riskLevel: 'read',
		description: 'Reads all Shifts. Follow the next cursor using after_id.',
	},
	'shifts.autofill': {
		riskLevel: 'destructive',
		description: 'Autofills a Shift.',
	},
	'shifts.breakEnd': {
		riskLevel: 'destructive',
		description:
			'Given that attendance breaks are enabled, this endpoint ends a break in an open shift.',
	},
	'shifts.breakStart': {
		riskLevel: 'destructive',
		description:
			'Given that attendance breaks are enabled, this endpoint starts a break in an open shift.',
	},
	'shifts.clockIn': {
		riskLevel: 'destructive',
		description:
			'Records the start of a shift by setting the current time as the clock-in. The shift remains open and will not have a clock-out time until explicitly updated. If you need to clock out directly, consider using or subscribing to the clock-out endpoint.',
	},
	'shifts.clockOut': {
		riskLevel: 'destructive',
		description:
			'Completes an open shift by setting the current time as the clock-out. This action only applies to shifts that were previously started using clock_in. If you need to clock in directly, consider using or subscribing to the clock-in endpoint.',
	},
	'shifts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a complete shift by specifying both the clock-in and clock-out times. If you need to clock in directly, consider using or subscribing to the clock-in endpoint.',
	},
	'shifts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Shift.',
	},
	'shifts.get': {
		riskLevel: 'read',
		description: 'Reads a single Shift.',
	},
	'shifts.list': {
		riskLevel: 'read',
		description: 'Reads all Shifts. Follow the next cursor using after_id.',
	},
	'shifts.toggleClock': {
		riskLevel: 'destructive',
		description: 'Use this endpoint to toggle shift (it will clock in or out).',
	},
	'shifts.update': {
		riskLevel: 'write',
		description: 'Updates a Shift.',
	},
	'spanishContractTypes.create': {
		riskLevel: 'write',
		description: 'Creates a Spanish contract type.',
	},
	'spanishContractTypes.get': {
		riskLevel: 'read',
		description: 'Reads a single Spanish contract type.',
	},
	'spanishContractTypes.list': {
		riskLevel: 'read',
		description:
			'Reads all Spanish contract types. Follow the next cursor using after_id.',
	},
	'spanishEducationLevels.create': {
		riskLevel: 'write',
		description: 'Creates a Spanish education level.',
	},
	'spanishEducationLevels.get': {
		riskLevel: 'read',
		description: 'Reads a single Spanish education level.',
	},
	'spanishEducationLevels.list': {
		riskLevel: 'read',
		description:
			'Reads all Spanish education levels. Follow the next cursor using after_id.',
	},
	'spanishProfessionalCategories.create': {
		riskLevel: 'write',
		description: 'Creates a Spanish professional category.',
	},
	'spanishProfessionalCategories.get': {
		riskLevel: 'read',
		description: 'Reads a single Spanish professional category.',
	},
	'spanishProfessionalCategories.list': {
		riskLevel: 'read',
		description:
			'Reads all Spanish professional categories. Follow the next cursor using after_id.',
	},
	'spanishWorkingDayTypes.create': {
		riskLevel: 'write',
		description: 'Creates a Spanish working day type.',
	},
	'spanishWorkingDayTypes.get': {
		riskLevel: 'read',
		description: 'Reads a single Spanish working day type.',
	},
	'spanishWorkingDayTypes.list': {
		riskLevel: 'read',
		description:
			'Reads all Spanish working day types. Follow the next cursor using after_id.',
	},
	'splitCustomTimeRangeCategories.get': {
		riskLevel: 'read',
		description: 'Reads a single Split custom time range category.',
	},
	'splitCustomTimeRangeCategories.list': {
		riskLevel: 'read',
		description:
			'Reads all Split custom time range categories. Follow the next cursor using after_id.',
	},
	'subprojects.create': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** This creates a new subproject. ###### **Is it related to other entities?** A subproject is always related to a project. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with a role in the project owning the subproject.',
	},
	'subprojects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'###### **What does it do?** This deletes a subproject. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with a role in the project owning the subproject.',
	},
	'subprojects.get': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This reads all subprojects created ###### **What params does it accept?** - `ids`: retrieve only the subprojects that matches the ids passed in the request.\\n - `include_inputed_minutes`: if `true` we will perform the minutes calculations and will be return the total `inputed_minutes`. If the param is not passed in the request, its default value is `FALSE` so it will return `inputed_minutes: 0` and no minutes calculations will be performed. - `updated_after`: this parameter is needed to filter subprojects created or updated after a date. ###### **Is it related to other entities?** A subproject is always related to a project, so you can use the query params to list only the subprojects that are related to a specific project. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with the permission of read subprojects.',
	},
	'subprojects.list': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This reads all subprojects created ###### **What params does it accept?** - `ids`: retrieve only the subprojects that matches the ids passed in the request.\\n - `include_inputed_minutes`: if `true` we will perform the minutes calculations and will be return the total `inputed_minutes`. If the param is not passed in the request, its default value is `FALSE` so it will return `inputed_minutes: 0` and no minutes calculations will be performed. - `updated_after`: this parameter is needed to filter subprojects created or updated after a date. ###### **Is it related to other entities?** A subproject is always related to a project, so you can use the query params to list only the subprojects that are related to a specific project. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with the permission of read subprojects. Follow the next cursor using after_id.',
	},
	'subprojects.rename': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** This renames a subproject. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with a role in the project owning the subproject.',
	},
	'subprojects.update': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** This updates the subproject details.',
	},
	'summaries.get': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of `employee updates`.',
	},
	'summaries.list': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of `employee updates`. Follow the next cursor using after_id.',
	},
	'supplements.create': {
		riskLevel: 'destructive',
		description: 'Creates a Supplement.',
	},
	'supplements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Supplement.',
	},
	'supplements.get': {
		riskLevel: 'read',
		description: 'Reads a single Supplement.',
	},
	'supplements.list': {
		riskLevel: 'read',
		description:
			'Reads all Supplements. Follow the next cursor using after_id.',
	},
	'supplements.update': {
		riskLevel: 'destructive',
		description:
			'Updates a Supplement unless it is an additional compensation supplement (In such case, you need to create a new one, then remove the old compensation supplement from the contract and add the newly created one to it).',
	},
	'syncRuns.create': {
		riskLevel: 'destructive',
		description: 'Creates a Sync run.',
	},
	'syncRuns.get': {
		riskLevel: 'read',
		description: 'Reads a single Sync run.',
	},
	'syncRuns.list': {
		riskLevel: 'read',
		description: 'Reads all Sync runs. Follow the next cursor using after_id.',
	},
	'syncableStates.get': {
		riskLevel: 'read',
		description: 'Reads a single Syncable state.',
	},
	'syncableStates.list': {
		riskLevel: 'read',
		description:
			'Reads all Syncable states. Follow the next cursor using after_id.',
	},
	'syncableSyncRuns.bulkUpsert': {
		riskLevel: 'destructive',
		description: 'Bulk upserts a Syncable sync run.',
	},
	'syncableSyncRuns.get': {
		riskLevel: 'read',
		description: 'Reads a single Syncable sync run.',
	},
	'syncableSyncRuns.list': {
		riskLevel: 'read',
		description:
			'Reads all Syncable sync runs. Follow the next cursor using after_id.',
	},
	'syncableSyncRuns.update': {
		riskLevel: 'destructive',
		description: 'Updates a Syncable sync run.',
	},
	'targetManagers.get': {
		riskLevel: 'read',
		description: "Retrieves the participants' managers of a review process.",
	},
	'targetManagers.list': {
		riskLevel: 'read',
		description:
			"Retrieves the participants' managers of a review process. Follow the next cursor using after_id.",
	},
	'taskFiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Task file.',
	},
	'taskFiles.get': {
		riskLevel: 'read',
		description: 'Reads a single Task file.',
	},
	'taskFiles.list': {
		riskLevel: 'read',
		description: 'Reads all Task files. Follow the next cursor using after_id.',
	},
	'tasks.bulkCreate': {
		riskLevel: 'destructive',
		description:
			'This endpoint creates a new task for each assignee. Use author_employee_id to set who authors the tasks, otherwise the first active employee of the company is used.',
	},
	'tasks.bulkDelete': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows to delete a list of tasks given the ids.',
	},
	'tasks.bulkUpdate': {
		riskLevel: 'write',
		description: 'Bulk updates a Task.',
	},
	'tasks.copy': {
		riskLevel: 'write',
		description: 'This endpoint duplicates a task.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint creates a new task. Use author_employee_id to set who authors the task, otherwise the first active employee of the company is used.',
	},
	'tasks.createComment': {
		riskLevel: 'write',
		description: 'Create comments a Task.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This endpoint deletes a task.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'This endpoint retrieves all tasks created.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'This endpoint retrieves all tasks created. Follow the next cursor using after_id.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description: 'This endpoint updates an existing task.',
	},
	'taxRates.create': {
		riskLevel: 'write',
		description: 'Creates a Tax rate.',
	},
	'taxRates.get': {
		riskLevel: 'read',
		description: 'Reads a single Tax rate.',
	},
	'taxRates.list': {
		riskLevel: 'read',
		description: 'Reads all Tax rates. Follow the next cursor using after_id.',
	},
	'taxRates.update': {
		riskLevel: 'write',
		description:
			'Updates a Tax rate. Use a company API key for this operation.',
	},
	'taxTypes.create': {
		riskLevel: 'write',
		description: 'Creates a Tax type.',
	},
	'taxTypes.get': {
		riskLevel: 'read',
		description: 'Reads a single Tax type.',
	},
	'taxTypes.list': {
		riskLevel: 'read',
		description: 'Reads all Tax types. Follow the next cursor using after_id.',
	},
	'taxTypes.update': {
		riskLevel: 'write',
		description:
			'Updates a Tax type. Use a company API key for this operation.',
	},
	'taxonomies.get': {
		riskLevel: 'read',
		description: 'Reads a single Taxonomy.',
	},
	'taxonomies.list': {
		riskLevel: 'read',
		description: 'Reads all Taxonomies. Follow the next cursor using after_id.',
	},
	'teams.create': {
		riskLevel: 'destructive',
		description:
			'Create a team with a given name. Passing `parent_team_id` creates it as a sub-team of that parent (nested teams): it requires the nested teams feature — companies without it get a validation error — plus permission to manage the parent team, and the hierarchy is capped at 4 levels.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a team. Its memberships are deleted with it. For companies with nested teams, a team that still has sub-teams cannot be deleted: the request fails and lists them, so move them to another parent team (or to the root) first. Deletion never cascades — sub-teams are never deleted along with their parent.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Gets all the teams.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'Gets all the teams. Follow the next cursor using after_id.',
	},
	'teams.move': {
		riskLevel: 'write',
		description:
			'Move a team under a different parent team, or to the root of the hierarchy. Requires the nested teams feature — companies without it get a forbidden error — plus permission to manage the moved team and both parents involved; the hierarchy is capped at 4 levels. The team keeps its direct members; inherited memberships are re-propagated asynchronously to the new ancestors.',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Update a team.',
	},
	'terminations.get': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of termination `employee updates`.',
	},
	'terminations.list': {
		riskLevel: 'read',
		description:
			'This endpoint can be used to retrieve a list of termination `employee updates`. Follow the next cursor using after_id.',
	},
	'timeRecords.bulkDelete': {
		riskLevel: 'destructive',
		description:
			'###### **What does it do?** This endpoint is used to bulk delete all the time records in a particular `date` for a specific `project_worker_id`.',
	},
	'timeRecords.bulkProcess': {
		riskLevel: 'destructive',
		description:
			'###### **What does it do?** This versatile endpoint allows for the creation, update, or deletion of a time record associated with an `attendance_shift_id`. To achieve this, provide an array of items with the following structure: ```json [{ "time_record_id": number | null, "attendance_shift_id": number | null, "project_worker_id": number | null, "subproject_id": number | null }] ``` - If no `time_record_id` provided, a created will be performed with the other data that will be required (except for `subproject_id`, that is always optional). - If `time_record_id but no other data provided, then the action will be a **delete**. - If `time_record_id` and more data, then it\'s an **update**. Please note: The relationship between `time_record` and `attendance_shift` is unique. In the provided array of items, if two items have exactly the same `attendance_shift_id`, only the last action specified will be executed, **unless the first action is a delete and the second one an update**. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature.',
	},
	'timeRecords.create': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** "This endpoint is used to create time records. A time record is an entity that establishes a mandatory relationship between `project_worker` and `attendance_shift_id`, and optionally with `subproject`. For a successful creation of a `time_record`, the `project_worker` must be **assigned**, and the associated `project` must be **active**." ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to create `time_records`.',
	},
	'timeRecords.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Time record.',
	},
	'timeRecords.get': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This endpoint reads and retrieves a list of time records. You can utilize URL parameters to filter the results. ###### **What params does it accept?** - `ids`: retrieve only the time records that matches the `ids` passed in the request. - `project_workers_ids`: Retrieve only the time records assigned to any `project_workers_ids` passed in the request. - `subproject_ids`: retrieve only the time records related with any `subproject_ids` passed in the request. - `attendance_shift_ids`: retrieve only the time records related with any `attendance_shift_ids` passed in the request. - `employee_ids`: ⚠️ This param, will be deprecated soon. **Please use `project_worker_ids` param instead.** - `month`: Filter time records created in a specific month of the year. - `year`: To be used with the `month` parameter to filter time records created in a particular period. - `updated_after`: this parameter is needed to filter time records created or updated after a date. ###### **Is it related to other entities?** A `time_record` is mandatory related to a `project_worker_id` and an `attendance_shift_id`. Optionally, it can be related to a subproject. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to read time_records.',
	},
	'timeRecords.list': {
		riskLevel: 'read',
		description:
			'###### **What does it do?** This endpoint reads and retrieves a list of time records. You can utilize URL parameters to filter the results. ###### **What params does it accept?** - `ids`: retrieve only the time records that matches the `ids` passed in the request. - `project_workers_ids`: Retrieve only the time records assigned to any `project_workers_ids` passed in the request. - `subproject_ids`: retrieve only the time records related with any `subproject_ids` passed in the request. - `attendance_shift_ids`: retrieve only the time records related with any `attendance_shift_ids` passed in the request. - `employee_ids`: ⚠️ This param, will be deprecated soon. **Please use `project_worker_ids` param instead.** - `month`: Filter time records created in a specific month of the year. - `year`: To be used with the `month` parameter to filter time records created in a particular period. - `updated_after`: this parameter is needed to filter time records created or updated after a date. ###### **Is it related to other entities?** A `time_record` is mandatory related to a `project_worker_id` and an `attendance_shift_id`. Optionally, it can be related to a subproject. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to read time_records. Follow the next cursor using after_id.',
	},
	'timeRecords.updateObservations': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** Sets or clears the comment (observations) for a flexible time record (one without an attendance shift). Pass `observations: null` to delete the comment. ###### **What params does it accept?** - `observations`: the comment content, or `null` to remove the comment. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature.',
	},
	'timeRecords.updateProjectWorker': {
		riskLevel: 'write',
		description:
			'###### **What does it do?** This endpoint is used to change the project that an employee (`project_worker`) has assigned to an `attendance_shift`.',
	},
	'timeSettingsBreakConfigurations.create': {
		riskLevel: 'write',
		description: 'Creates a Break configuration.',
	},
	'timeSettingsBreakConfigurations.get': {
		riskLevel: 'read',
		description: 'Reads a single Break configuration.',
	},
	'timeSettingsBreakConfigurations.list': {
		riskLevel: 'read',
		description:
			'Reads all Break configurations. Follow the next cursor using after_id.',
	},
	'timeSettingsBreakConfigurations.update': {
		riskLevel: 'write',
		description: 'Updates a Break configuration.',
	},
	'trainingClasses.create': {
		riskLevel: 'destructive',
		description: 'Creates a Training class.',
	},
	'trainingClasses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Training class.',
	},
	'trainingClasses.get': {
		riskLevel: 'read',
		description: 'Reads a single Training class.',
	},
	'trainingClasses.list': {
		riskLevel: 'read',
		description:
			'Reads all Training classes. Follow the next cursor using after_id.',
	},
	'trainingClasses.update': {
		riskLevel: 'destructive',
		description: 'Updates a Training class.',
	},
	'trainingMemberships.bulkCreate': {
		riskLevel: 'destructive',
		description: 'Creates training memberships in bulk.',
	},
	'trainingMemberships.bulkDestroy': {
		riskLevel: 'destructive',
		description: 'Deletes training memberships in bulk.',
	},
	'trainingMemberships.get': {
		riskLevel: 'read',
		description: 'Reads a single Training membership.',
	},
	'trainingMemberships.list': {
		riskLevel: 'read',
		description:
			'Reads all Training memberships. Follow the next cursor using after_id.',
	},
	'trainingMemberships.update': {
		riskLevel: 'destructive',
		description:
			'Update a training membership. Use a company API key for this operation.',
	},
	'trainings.bulkDelete': {
		riskLevel: 'destructive',
		description: 'Bulk deletes a Training.',
	},
	'trainings.bulkUpdateCatalog': {
		riskLevel: 'write',
		description: 'Bulk update catalogs a Training.',
	},
	'trainings.create': {
		riskLevel: 'destructive',
		description: 'Creates a Training.',
	},
	'trainings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Training.',
	},
	'trainings.get': {
		riskLevel: 'read',
		description: 'Reads a single Training.',
	},
	'trainings.list': {
		riskLevel: 'read',
		description: 'Reads all Trainings. Follow the next cursor using after_id.',
	},
	'trainings.update': {
		riskLevel: 'write',
		description: 'Updates a Training.',
	},
	'trainings.updateStatus': {
		riskLevel: 'destructive',
		description: 'Update statuses a Training.',
	},
	'trainingsCategories.create': {
		riskLevel: 'write',
		description: 'Creates a Category.',
	},
	'trainingsCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Category.',
	},
	'trainingsCategories.get': {
		riskLevel: 'read',
		description: 'Reads a single Category.',
	},
	'trainingsCategories.list': {
		riskLevel: 'read',
		description: 'Reads all Categories. Follow the next cursor using after_id.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description: 'Reads a single Transaction.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'Reads all Transactions. Follow the next cursor using after_id.',
	},
	'treeNodes.list': {
		riskLevel: 'read',
		description:
			"Fetch Job Catalog Tree Node. For now only admins can see all the nodes' information, regular users won't have access to the nodes' information. In general there are four node types level, function, role and family. Follow the next cursor using after_id.",
	},
	'types.get': {
		riskLevel: 'read',
		description: 'Fetch one or all procurement types for the company.',
	},
	'types.list': {
		riskLevel: 'read',
		description:
			'Fetch one or all procurement types for the company. Follow the next cursor using after_id.',
	},
	'values.create': {
		riskLevel: 'destructive',
		description: 'Creates a Value.',
	},
	'values.get': {
		riskLevel: 'read',
		description: 'Reads a single Value.',
	},
	'values.list': {
		riskLevel: 'read',
		description: 'Reads all Values. Follow the next cursor using after_id.',
	},
	'values.update': {
		riskLevel: 'write',
		description: 'Updates a Value.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Webhook subscription. The request takes the verification challenge from the connected tenant.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Webhook subscription.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description: 'Reads a single Webhook subscription.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'Reads all Webhook subscriptions. Follow the next cursor using after_id.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description: 'Updates a Webhook subscription.',
	},
	'workAreas.archive': {
		riskLevel: 'write',
		description: 'Archives a Work area.',
	},
	'workAreas.create': {
		riskLevel: 'write',
		description: 'Creates a Work area.',
	},
	'workAreas.get': {
		riskLevel: 'read',
		description: 'Reads a single Work area.',
	},
	'workAreas.list': {
		riskLevel: 'read',
		description: 'Reads all Work areas. Follow the next cursor using after_id.',
	},
	'workAreas.unarchive': {
		riskLevel: 'write',
		description: 'Unarchives a Work area.',
	},
	'workAreas.update': {
		riskLevel: 'write',
		description: 'Updates a Work area.',
	},
	'workedTimes.get': {
		riskLevel: 'read',
		description: 'Reads a single Worked time.',
	},
	'workedTimes.list': {
		riskLevel: 'read',
		description:
			'Reads all Worked times. Follow the next cursor using after_id.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof factorialEndpointsNested
>;
