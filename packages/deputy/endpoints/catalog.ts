// Generated with endpoints/operation-types.ts from Deputy's OpenAPI spec:
// one entry per operation in deputy-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { deputySchemaEntry } from './openapi-schema';
import { createDeputyOperation as op } from './operations';

export const deputyEndpointsNested = {
	accessRoles: {
		create: op('accessRoles.create'),
		delete: op('accessRoles.delete'),
		get: op('accessRoles.get'),
		getPrivilegeHierarchy: op('accessRoles.getPrivilegeHierarchy'),
		list: op('accessRoles.list'),
		listEmployees: op('accessRoles.listEmployees'),
		listHistory: op('accessRoles.listHistory'),
		update: op('accessRoles.update'),
	},
	accountStats: {
		getPayCalendarCoverage: op('accountStats.getPayCalendarCoverage'),
		getPayRateCoverage: op('accountStats.getPayRateCoverage'),
	},
	agreedHours: {
		archiveVersion: op('agreedHours.archiveVersion'),
		consent: op('agreedHours.consent'),
		delete: op('agreedHours.delete'),
		diffVersions: op('agreedHours.diffVersions'),
		get: op('agreedHours.get'),
		getConfiguration: op('agreedHours.getConfiguration'),
		getConsentRecords: op('agreedHours.getConsentRecords'),
		getCurrent: op('agreedHours.getCurrent'),
		getVersion: op('agreedHours.getVersion'),
		listCommonAreas: op('agreedHours.listCommonAreas'),
		notify: op('agreedHours.notify'),
		set: op('agreedHours.set'),
		updateMany: op('agreedHours.updateMany'),
	},
	aiAssistant: {
		getSettings: op('aiAssistant.getSettings'),
	},
	areaRates: {
		batchSave: op('areaRates.batchSave'),
		get: op('areaRates.get'),
	},
	areas: {
		create: op('areas.create'),
		delete: op('areas.delete'),
		get: op('areas.get'),
		list: op('areas.list'),
		listByEmployee: op('areas.listByEmployee'),
		listInUse: op('areas.listInUse'),
		listTrainedEmployees: op('areas.listTrainedEmployees'),
		update: op('areas.update'),
	},
	availability: {
		delete: op('availability.delete'),
		get: op('availability.get'),
		list: op('availability.list'),
	},
	business: {
		getDetails: op('business.getDetails'),
		updateDetails: op('business.updateDetails'),
	},
	businessSettings: {
		get: op('businessSettings.get'),
		getTemplate: op('businessSettings.getTemplate'),
		listRoleIdsWithTwoFactor: op('businessSettings.listRoleIdsWithTwoFactor'),
		listVisibleEmployeeRoles: op('businessSettings.listVisibleEmployeeRoles'),
		listVisibleEmployeeRolesWithAdvisor: op(
			'businessSettings.listVisibleEmployeeRolesWithAdvisor',
		),
	},
	chat: {
		getEmployeesShiftStatus: op('chat.getEmployeesShiftStatus'),
	},
	compliance: {
		associateLeaveRules: op('compliance.associateLeaveRules'),
		batchSaveContractConfigs: op('compliance.batchSaveContractConfigs'),
		batchSavePayRules: op('compliance.batchSavePayRules'),
		deletePayRule: op('compliance.deletePayRule'),
		exportContractJson: op('compliance.exportContractJson'),
		getContract: op('compliance.getContract'),
		getPayPolicyLatestVersion: op('compliance.getPayPolicyLatestVersion'),
		importContractJson: op('compliance.importContractJson'),
		listAwards: op('compliance.listAwards'),
		listCalculationTypes: op('compliance.listCalculationTypes'),
		listContractEmployees: op('compliance.listContractEmployees'),
		listContracts: op('compliance.listContracts'),
		listEmployeeRates: op('compliance.listEmployeeRates'),
		listLeaveRules: op('compliance.listLeaveRules'),
		listPayPolicies: op('compliance.listPayPolicies'),
		saveContractPayRuleOrder: op('compliance.saveContractPayRuleOrder'),
		unassociateLeaveRule: op('compliance.unassociateLeaveRule'),
		unassociatePayRule: op('compliance.unassociatePayRule'),
		updateContract: op('compliance.updateContract'),
		updateContractJson: op('compliance.updateContractJson'),
		updateEmployeeRates: op('compliance.updateEmployeeRates'),
	},
	contractLevels: {
		get: op('contractLevels.get'),
		listEmployees: op('contractLevels.listEmployees'),
		saveMany: op('contractLevels.saveMany'),
		update: op('contractLevels.update'),
	},
	customFields: {
		list: op('customFields.list'),
		listByRecordType: op('customFields.listByRecordType'),
	},
	embeddedReports: {
		copyWorkbook: op('embeddedReports.copyWorkbook'),
		createWorkbook: op('embeddedReports.createWorkbook'),
		deleteWorkbook: op('embeddedReports.deleteWorkbook'),
		generateEmbedUrl: op('embeddedReports.generateEmbedUrl'),
		list: op('embeddedReports.list'),
		listClassicReports: op('embeddedReports.listClassicReports'),
		listHomeFolderWorkbooks: op('embeddedReports.listHomeFolderWorkbooks'),
		listSharedWith: op('embeddedReports.listSharedWith'),
		listSharedWithMe: op('embeddedReports.listSharedWithMe'),
		listUsersByPermission: op('embeddedReports.listUsersByPermission'),
		removeSharedAccess: op('embeddedReports.removeSharedAccess'),
		renameWorkbook: op('embeddedReports.renameWorkbook'),
		shareWorkbook: op('embeddedReports.shareWorkbook'),
	},
	employeeAgreements: {
		delete: op('employeeAgreements.delete'),
		get: op('employeeAgreements.get'),
		list: op('employeeAgreements.list'),
	},
	employeeOnboarding: {
		countRemainingPromoUsages: op(
			'employeeOnboarding.countRemainingPromoUsages',
		),
		listStatus: op('employeeOnboarding.listStatus'),
		listUpdatedBetween: op('employeeOnboarding.listUpdatedBetween'),
	},
	employeeProfiles: {
		get: op('employeeProfiles.get'),
		list: op('employeeProfiles.list'),
		listByIds: op('employeeProfiles.listByIds'),
		listHistory: op('employeeProfiles.listHistory'),
	},
	employeeSentiment: {
		getLocationSummary: op('employeeSentiment.getLocationSummary'),
		getLocationWeeklySummary: op('employeeSentiment.getLocationWeeklySummary'),
		getSettings: op('employeeSentiment.getSettings'),
		getSummary: op('employeeSentiment.getSummary'),
		getWeeklySummary: op('employeeSentiment.getWeeklySummary'),
	},
	employees: {
		create: op('employees.create'),
		createMany: op('employees.createMany'),
		get: op('employees.get'),
		getStandardDayHours: op('employees.getStandardDayHours'),
		list: op('employees.list'),
		listPreferences: op('employees.listPreferences'),
		update: op('employees.update'),
		updateMany: op('employees.updateMany'),
		validateEmails: op('employees.validateEmails'),
	},
	employmentConditions: {
		get: op('employmentConditions.get'),
		list: op('employmentConditions.list'),
	},
	employmentContracts: {
		create: op('employmentContracts.create'),
		delete: op('employmentContracts.delete'),
		get: op('employmentContracts.get'),
		list: op('employmentContracts.list'),
		update: op('employmentContracts.update'),
	},
	files: {
		upload: op('files.upload'),
	},
	hr: {
		performOnboardingAction: op('hr.performOnboardingAction'),
	},
	laborModelRules: {
		copy: op('laborModelRules.copy'),
		create: op('laborModelRules.create'),
		delete: op('laborModelRules.delete'),
		deleteMany: op('laborModelRules.deleteMany'),
		list: op('laborModelRules.list'),
		listPendingJobs: op('laborModelRules.listPendingJobs'),
		run: op('laborModelRules.run'),
		update: op('laborModelRules.update'),
	},
	leave: {
		absences: {
			validate: op('leave.absences.validate'),
		},
		accruals: {
			previewAgreedHoursRecalculation: op(
				'leave.accruals.previewAgreedHoursRecalculation',
			),
		},
		auditLog: {
			list: op('leave.auditLog.list'),
		},
		balances: {
			create: op('leave.balances.create'),
			get: op('leave.balances.get'),
			listForEmployee: op('leave.balances.listForEmployee'),
		},
		concurrentCap: {
			get: op('leave.concurrentCap.get'),
		},
		config: {
			get: op('leave.config.get'),
			update: op('leave.config.update'),
		},
		entitlements: {
			listEmployeesForRule: op('leave.entitlements.listEmployeesForRule'),
			listForEmployee: op('leave.entitlements.listForEmployee'),
		},
		locationSettings: {
			get: op('leave.locationSettings.get'),
		},
		nonWorkingDays: {
			list: op('leave.nonWorkingDays.list'),
		},
		payRules: {
			countOvertime: op('leave.payRules.countOvertime'),
		},
		requests: {
			create: op('leave.requests.create'),
			delete: op('leave.requests.delete'),
			get: op('leave.requests.get'),
			list: op('leave.requests.list'),
			listUpcoming: op('leave.requests.listUpcoming'),
			update: op('leave.requests.update'),
			updateExternalId: op('leave.requests.updateExternalId'),
		},
		rules: {
			listToil: op('leave.rules.listToil'),
		},
	},
	locations: {
		fetchSettingValues: op('locations.fetchSettingValues'),
		fetchSettings: op('locations.fetchSettings'),
		get: op('locations.get'),
		list: op('locations.list'),
		unarchive: op('locations.unarchive'),
		updateAddress: op('locations.updateAddress'),
		updateBusinessNumber: op('locations.updateBusinessNumber'),
	},
	me: {
		getIncomingShiftOffer: op('me.getIncomingShiftOffer'),
		listAlsoWorking: op('me.listAlsoWorking'),
		listPendingSwaps: op('me.listPendingSwaps'),
	},
	metrics: {
		delete: op('metrics.delete'),
		download: op('metrics.download'),
		getBudgetStatus: op('metrics.getBudgetStatus'),
		getRaw: op('metrics.getRaw'),
		upsert: op('metrics.upsert'),
		upsertMany: op('metrics.upsertMany'),
	},
	my: {
		leave: {
			list: op('my.leave.list'),
		},
		locations: {
			get: op('my.locations.get'),
			list: op('my.locations.list'),
		},
		rosters: {
			listUpcoming: op('my.rosters.listUpcoming'),
		},
		tasks: {
			list: op('my.tasks.list'),
		},
		timesheets: {
			list: op('my.timesheets.list'),
		},
		unavailability: {
			list: op('my.unavailability.list'),
		},
	},
	payCalendars: {
		assignEmployees: op('payCalendars.assignEmployees'),
		create: op('payCalendars.create'),
		deactivate: op('payCalendars.deactivate'),
		get: op('payCalendars.get'),
		list: op('payCalendars.list'),
		listEmployees: op('payCalendars.listEmployees'),
		listPayPeriods: op('payCalendars.listPayPeriods'),
		searchEmployees: op('payCalendars.searchEmployees'),
		update: op('payCalendars.update'),
	},
	payComparison: {
		cancelReports: op('payComparison.cancelReports'),
		deleteReports: op('payComparison.deleteReports'),
		downloadReport: op('payComparison.downloadReport'),
		listEmployees: op('payComparison.listEmployees'),
		listReports: op('payComparison.listReports'),
		resubmitReports: op('payComparison.resubmitReports'),
		submitReport: op('payComparison.submitReport'),
	},
	payroll: {
		listAwardsLibrary: op('payroll.listAwardsLibrary'),
	},
	payrollExportTemplates: {
		create: op('payrollExportTemplates.create'),
		delete: op('payrollExportTemplates.delete'),
		get: op('payrollExportTemplates.get'),
		list: op('payrollExportTemplates.list'),
		update: op('payrollExportTemplates.update'),
	},
	people: {
		listCompanies: op('people.listCompanies'),
		listContracts: op('people.listContracts'),
	},
	permissions: {
		list: op('permissions.list'),
		listEmployeesWithPrivilege: op('permissions.listEmployeesWithPrivilege'),
		listUsersWithPrivilege: op('permissions.listUsersWithPrivilege'),
	},
	reactions: {
		create: op('reactions.create'),
		delete: op('reactions.delete'),
	},
	reports: {
		create: op('reports.create'),
		exportScheduleVariance: op('reports.exportScheduleVariance'),
		getUrl: op('reports.getUrl'),
		list: op('reports.list'),
	},
	resource: {
		address: {
			addComment: op('resource.address.addComment'),
			bulkUpsert: op('resource.address.bulkUpsert'),
			create: op('resource.address.create'),
			createOrReplace: op('resource.address.createOrReplace'),
			delete: op('resource.address.delete'),
			deleteComment: op('resource.address.deleteComment'),
			get: op('resource.address.get'),
			getAsOf: op('resource.address.getAsOf'),
			getFieldInfo: op('resource.address.getFieldInfo'),
			list: op('resource.address.list'),
			listComments: op('resource.address.listComments'),
			listHistory: op('resource.address.listHistory'),
			predict: op('resource.address.predict'),
			replace: op('resource.address.replace'),
			search: op('resource.address.search'),
			update: op('resource.address.update'),
		},
		category: {
			addComment: op('resource.category.addComment'),
			deleteComment: op('resource.category.deleteComment'),
			get: op('resource.category.get'),
			getAsOf: op('resource.category.getAsOf'),
			getFieldInfo: op('resource.category.getFieldInfo'),
			list: op('resource.category.list'),
			listComments: op('resource.category.listComments'),
			listHistory: op('resource.category.listHistory'),
			predict: op('resource.category.predict'),
			search: op('resource.category.search'),
		},
		comment: {
			addComment: op('resource.comment.addComment'),
			deleteComment: op('resource.comment.deleteComment'),
			get: op('resource.comment.get'),
			getAsOf: op('resource.comment.getAsOf'),
			getFieldInfo: op('resource.comment.getFieldInfo'),
			list: op('resource.comment.list'),
			listComments: op('resource.comment.listComments'),
			listHistory: op('resource.comment.listHistory'),
			predict: op('resource.comment.predict'),
			search: op('resource.comment.search'),
		},
		company: {
			addComment: op('resource.company.addComment'),
			deleteComment: op('resource.company.deleteComment'),
			get: op('resource.company.get'),
			getAsOf: op('resource.company.getAsOf'),
			getFieldInfo: op('resource.company.getFieldInfo'),
			list: op('resource.company.list'),
			listComments: op('resource.company.listComments'),
			listHistory: op('resource.company.listHistory'),
			predict: op('resource.company.predict'),
			search: op('resource.company.search'),
		},
		companyPeriod: {
			addComment: op('resource.companyPeriod.addComment'),
			deleteComment: op('resource.companyPeriod.deleteComment'),
			get: op('resource.companyPeriod.get'),
			getAsOf: op('resource.companyPeriod.getAsOf'),
			getFieldInfo: op('resource.companyPeriod.getFieldInfo'),
			list: op('resource.companyPeriod.list'),
			listComments: op('resource.companyPeriod.listComments'),
			listHistory: op('resource.companyPeriod.listHistory'),
			predict: op('resource.companyPeriod.predict'),
			search: op('resource.companyPeriod.search'),
		},
		contact: {
			addComment: op('resource.contact.addComment'),
			bulkUpsert: op('resource.contact.bulkUpsert'),
			create: op('resource.contact.create'),
			createOrReplace: op('resource.contact.createOrReplace'),
			delete: op('resource.contact.delete'),
			deleteComment: op('resource.contact.deleteComment'),
			get: op('resource.contact.get'),
			getAsOf: op('resource.contact.getAsOf'),
			getFieldInfo: op('resource.contact.getFieldInfo'),
			list: op('resource.contact.list'),
			listComments: op('resource.contact.listComments'),
			listHistory: op('resource.contact.listHistory'),
			predict: op('resource.contact.predict'),
			replace: op('resource.contact.replace'),
			search: op('resource.contact.search'),
			update: op('resource.contact.update'),
		},
		country: {
			addComment: op('resource.country.addComment'),
			deleteComment: op('resource.country.deleteComment'),
			get: op('resource.country.get'),
			getAsOf: op('resource.country.getAsOf'),
			getFieldInfo: op('resource.country.getFieldInfo'),
			list: op('resource.country.list'),
			listComments: op('resource.country.listComments'),
			listHistory: op('resource.country.listHistory'),
			predict: op('resource.country.predict'),
			search: op('resource.country.search'),
		},
		customAppData: {
			addComment: op('resource.customAppData.addComment'),
			deleteComment: op('resource.customAppData.deleteComment'),
			get: op('resource.customAppData.get'),
			getAsOf: op('resource.customAppData.getAsOf'),
			getFieldInfo: op('resource.customAppData.getFieldInfo'),
			list: op('resource.customAppData.list'),
			listComments: op('resource.customAppData.listComments'),
			listHistory: op('resource.customAppData.listHistory'),
			predict: op('resource.customAppData.predict'),
			search: op('resource.customAppData.search'),
		},
		customField: {
			addComment: op('resource.customField.addComment'),
			bulkUpsert: op('resource.customField.bulkUpsert'),
			create: op('resource.customField.create'),
			createOrReplace: op('resource.customField.createOrReplace'),
			delete: op('resource.customField.delete'),
			deleteComment: op('resource.customField.deleteComment'),
			get: op('resource.customField.get'),
			getAsOf: op('resource.customField.getAsOf'),
			getFieldInfo: op('resource.customField.getFieldInfo'),
			list: op('resource.customField.list'),
			listComments: op('resource.customField.listComments'),
			listHistory: op('resource.customField.listHistory'),
			predict: op('resource.customField.predict'),
			replace: op('resource.customField.replace'),
			search: op('resource.customField.search'),
			update: op('resource.customField.update'),
		},
		customFieldData: {
			addComment: op('resource.customFieldData.addComment'),
			bulkUpsert: op('resource.customFieldData.bulkUpsert'),
			create: op('resource.customFieldData.create'),
			createOrReplace: op('resource.customFieldData.createOrReplace'),
			delete: op('resource.customFieldData.delete'),
			deleteComment: op('resource.customFieldData.deleteComment'),
			get: op('resource.customFieldData.get'),
			getAsOf: op('resource.customFieldData.getAsOf'),
			getFieldInfo: op('resource.customFieldData.getFieldInfo'),
			list: op('resource.customFieldData.list'),
			listComments: op('resource.customFieldData.listComments'),
			listHistory: op('resource.customFieldData.listHistory'),
			predict: op('resource.customFieldData.predict'),
			replace: op('resource.customFieldData.replace'),
			search: op('resource.customFieldData.search'),
			update: op('resource.customFieldData.update'),
		},
		employee: {
			addComment: op('resource.employee.addComment'),
			bulkUpsert: op('resource.employee.bulkUpsert'),
			create: op('resource.employee.create'),
			createOrReplace: op('resource.employee.createOrReplace'),
			delete: op('resource.employee.delete'),
			deleteComment: op('resource.employee.deleteComment'),
			get: op('resource.employee.get'),
			getAsOf: op('resource.employee.getAsOf'),
			getFieldInfo: op('resource.employee.getFieldInfo'),
			list: op('resource.employee.list'),
			listComments: op('resource.employee.listComments'),
			listHistory: op('resource.employee.listHistory'),
			predict: op('resource.employee.predict'),
			replace: op('resource.employee.replace'),
			search: op('resource.employee.search'),
			update: op('resource.employee.update'),
		},
		employeeAgreement: {
			addComment: op('resource.employeeAgreement.addComment'),
			bulkUpsert: op('resource.employeeAgreement.bulkUpsert'),
			create: op('resource.employeeAgreement.create'),
			createOrReplace: op('resource.employeeAgreement.createOrReplace'),
			delete: op('resource.employeeAgreement.delete'),
			deleteComment: op('resource.employeeAgreement.deleteComment'),
			get: op('resource.employeeAgreement.get'),
			getAsOf: op('resource.employeeAgreement.getAsOf'),
			getFieldInfo: op('resource.employeeAgreement.getFieldInfo'),
			list: op('resource.employeeAgreement.list'),
			listComments: op('resource.employeeAgreement.listComments'),
			listHistory: op('resource.employeeAgreement.listHistory'),
			predict: op('resource.employeeAgreement.predict'),
			replace: op('resource.employeeAgreement.replace'),
			search: op('resource.employeeAgreement.search'),
			update: op('resource.employeeAgreement.update'),
		},
		employeeAgreementAreaRate: {
			addComment: op('resource.employeeAgreementAreaRate.addComment'),
			deleteComment: op('resource.employeeAgreementAreaRate.deleteComment'),
			get: op('resource.employeeAgreementAreaRate.get'),
			getAsOf: op('resource.employeeAgreementAreaRate.getAsOf'),
			getFieldInfo: op('resource.employeeAgreementAreaRate.getFieldInfo'),
			list: op('resource.employeeAgreementAreaRate.list'),
			listComments: op('resource.employeeAgreementAreaRate.listComments'),
			listHistory: op('resource.employeeAgreementAreaRate.listHistory'),
			predict: op('resource.employeeAgreementAreaRate.predict'),
			search: op('resource.employeeAgreementAreaRate.search'),
		},
		employeeAgreementHistory: {
			addComment: op('resource.employeeAgreementHistory.addComment'),
			deleteComment: op('resource.employeeAgreementHistory.deleteComment'),
			get: op('resource.employeeAgreementHistory.get'),
			getAsOf: op('resource.employeeAgreementHistory.getAsOf'),
			getFieldInfo: op('resource.employeeAgreementHistory.getFieldInfo'),
			list: op('resource.employeeAgreementHistory.list'),
			listComments: op('resource.employeeAgreementHistory.listComments'),
			listHistory: op('resource.employeeAgreementHistory.listHistory'),
			predict: op('resource.employeeAgreementHistory.predict'),
			search: op('resource.employeeAgreementHistory.search'),
		},
		employeeAppraisal: {
			addComment: op('resource.employeeAppraisal.addComment'),
			bulkUpsert: op('resource.employeeAppraisal.bulkUpsert'),
			create: op('resource.employeeAppraisal.create'),
			createOrReplace: op('resource.employeeAppraisal.createOrReplace'),
			delete: op('resource.employeeAppraisal.delete'),
			deleteComment: op('resource.employeeAppraisal.deleteComment'),
			get: op('resource.employeeAppraisal.get'),
			getAsOf: op('resource.employeeAppraisal.getAsOf'),
			getFieldInfo: op('resource.employeeAppraisal.getFieldInfo'),
			list: op('resource.employeeAppraisal.list'),
			listComments: op('resource.employeeAppraisal.listComments'),
			listHistory: op('resource.employeeAppraisal.listHistory'),
			predict: op('resource.employeeAppraisal.predict'),
			replace: op('resource.employeeAppraisal.replace'),
			search: op('resource.employeeAppraisal.search'),
			update: op('resource.employeeAppraisal.update'),
		},
		employeeAvailability: {
			addComment: op('resource.employeeAvailability.addComment'),
			bulkUpsert: op('resource.employeeAvailability.bulkUpsert'),
			create: op('resource.employeeAvailability.create'),
			createOrReplace: op('resource.employeeAvailability.createOrReplace'),
			delete: op('resource.employeeAvailability.delete'),
			deleteComment: op('resource.employeeAvailability.deleteComment'),
			get: op('resource.employeeAvailability.get'),
			getAsOf: op('resource.employeeAvailability.getAsOf'),
			getFieldInfo: op('resource.employeeAvailability.getFieldInfo'),
			list: op('resource.employeeAvailability.list'),
			listComments: op('resource.employeeAvailability.listComments'),
			listHistory: op('resource.employeeAvailability.listHistory'),
			predict: op('resource.employeeAvailability.predict'),
			replace: op('resource.employeeAvailability.replace'),
			search: op('resource.employeeAvailability.search'),
			update: op('resource.employeeAvailability.update'),
		},
		employeeContractedHours: {
			addComment: op('resource.employeeContractedHours.addComment'),
			bulkUpsert: op('resource.employeeContractedHours.bulkUpsert'),
			create: op('resource.employeeContractedHours.create'),
			createOrReplace: op('resource.employeeContractedHours.createOrReplace'),
			delete: op('resource.employeeContractedHours.delete'),
			deleteComment: op('resource.employeeContractedHours.deleteComment'),
			get: op('resource.employeeContractedHours.get'),
			getAsOf: op('resource.employeeContractedHours.getAsOf'),
			getFieldInfo: op('resource.employeeContractedHours.getFieldInfo'),
			list: op('resource.employeeContractedHours.list'),
			listComments: op('resource.employeeContractedHours.listComments'),
			listHistory: op('resource.employeeContractedHours.listHistory'),
			predict: op('resource.employeeContractedHours.predict'),
			replace: op('resource.employeeContractedHours.replace'),
			search: op('resource.employeeContractedHours.search'),
			update: op('resource.employeeContractedHours.update'),
		},
		employeeContractedHoursShift: {
			addComment: op('resource.employeeContractedHoursShift.addComment'),
			bulkUpsert: op('resource.employeeContractedHoursShift.bulkUpsert'),
			create: op('resource.employeeContractedHoursShift.create'),
			createOrReplace: op(
				'resource.employeeContractedHoursShift.createOrReplace',
			),
			delete: op('resource.employeeContractedHoursShift.delete'),
			deleteComment: op('resource.employeeContractedHoursShift.deleteComment'),
			get: op('resource.employeeContractedHoursShift.get'),
			getAsOf: op('resource.employeeContractedHoursShift.getAsOf'),
			getFieldInfo: op('resource.employeeContractedHoursShift.getFieldInfo'),
			list: op('resource.employeeContractedHoursShift.list'),
			listComments: op('resource.employeeContractedHoursShift.listComments'),
			listHistory: op('resource.employeeContractedHoursShift.listHistory'),
			predict: op('resource.employeeContractedHoursShift.predict'),
			replace: op('resource.employeeContractedHoursShift.replace'),
			search: op('resource.employeeContractedHoursShift.search'),
			update: op('resource.employeeContractedHoursShift.update'),
		},
		employeeHistory: {
			addComment: op('resource.employeeHistory.addComment'),
			deleteComment: op('resource.employeeHistory.deleteComment'),
			get: op('resource.employeeHistory.get'),
			getAsOf: op('resource.employeeHistory.getAsOf'),
			getFieldInfo: op('resource.employeeHistory.getFieldInfo'),
			list: op('resource.employeeHistory.list'),
			listComments: op('resource.employeeHistory.listComments'),
			listHistory: op('resource.employeeHistory.listHistory'),
			predict: op('resource.employeeHistory.predict'),
			search: op('resource.employeeHistory.search'),
		},
		employeePaycycle: {
			addComment: op('resource.employeePaycycle.addComment'),
			deleteComment: op('resource.employeePaycycle.deleteComment'),
			get: op('resource.employeePaycycle.get'),
			getAsOf: op('resource.employeePaycycle.getAsOf'),
			getFieldInfo: op('resource.employeePaycycle.getFieldInfo'),
			list: op('resource.employeePaycycle.list'),
			listComments: op('resource.employeePaycycle.listComments'),
			listHistory: op('resource.employeePaycycle.listHistory'),
			predict: op('resource.employeePaycycle.predict'),
			search: op('resource.employeePaycycle.search'),
		},
		employeePaycycleReturn: {
			addComment: op('resource.employeePaycycleReturn.addComment'),
			bulkUpsert: op('resource.employeePaycycleReturn.bulkUpsert'),
			create: op('resource.employeePaycycleReturn.create'),
			createOrReplace: op('resource.employeePaycycleReturn.createOrReplace'),
			delete: op('resource.employeePaycycleReturn.delete'),
			deleteComment: op('resource.employeePaycycleReturn.deleteComment'),
			get: op('resource.employeePaycycleReturn.get'),
			getAsOf: op('resource.employeePaycycleReturn.getAsOf'),
			getFieldInfo: op('resource.employeePaycycleReturn.getFieldInfo'),
			list: op('resource.employeePaycycleReturn.list'),
			listComments: op('resource.employeePaycycleReturn.listComments'),
			listHistory: op('resource.employeePaycycleReturn.listHistory'),
			predict: op('resource.employeePaycycleReturn.predict'),
			replace: op('resource.employeePaycycleReturn.replace'),
			search: op('resource.employeePaycycleReturn.search'),
			update: op('resource.employeePaycycleReturn.update'),
		},
		employeeRole: {
			addComment: op('resource.employeeRole.addComment'),
			deleteComment: op('resource.employeeRole.deleteComment'),
			get: op('resource.employeeRole.get'),
			getAsOf: op('resource.employeeRole.getAsOf'),
			getFieldInfo: op('resource.employeeRole.getFieldInfo'),
			list: op('resource.employeeRole.list'),
			listComments: op('resource.employeeRole.listComments'),
			listHistory: op('resource.employeeRole.listHistory'),
			predict: op('resource.employeeRole.predict'),
			search: op('resource.employeeRole.search'),
		},
		employeeSalaryOpunitCosting: {
			addComment: op('resource.employeeSalaryOpunitCosting.addComment'),
			bulkUpsert: op('resource.employeeSalaryOpunitCosting.bulkUpsert'),
			create: op('resource.employeeSalaryOpunitCosting.create'),
			createOrReplace: op(
				'resource.employeeSalaryOpunitCosting.createOrReplace',
			),
			delete: op('resource.employeeSalaryOpunitCosting.delete'),
			deleteComment: op('resource.employeeSalaryOpunitCosting.deleteComment'),
			get: op('resource.employeeSalaryOpunitCosting.get'),
			getAsOf: op('resource.employeeSalaryOpunitCosting.getAsOf'),
			getFieldInfo: op('resource.employeeSalaryOpunitCosting.getFieldInfo'),
			list: op('resource.employeeSalaryOpunitCosting.list'),
			listComments: op('resource.employeeSalaryOpunitCosting.listComments'),
			listHistory: op('resource.employeeSalaryOpunitCosting.listHistory'),
			predict: op('resource.employeeSalaryOpunitCosting.predict'),
			replace: op('resource.employeeSalaryOpunitCosting.replace'),
			search: op('resource.employeeSalaryOpunitCosting.search'),
			update: op('resource.employeeSalaryOpunitCosting.update'),
		},
		employeeWorkplace: {
			addComment: op('resource.employeeWorkplace.addComment'),
			bulkUpsert: op('resource.employeeWorkplace.bulkUpsert'),
			create: op('resource.employeeWorkplace.create'),
			createOrReplace: op('resource.employeeWorkplace.createOrReplace'),
			delete: op('resource.employeeWorkplace.delete'),
			deleteComment: op('resource.employeeWorkplace.deleteComment'),
			get: op('resource.employeeWorkplace.get'),
			getAsOf: op('resource.employeeWorkplace.getAsOf'),
			getFieldInfo: op('resource.employeeWorkplace.getFieldInfo'),
			list: op('resource.employeeWorkplace.list'),
			listComments: op('resource.employeeWorkplace.listComments'),
			listHistory: op('resource.employeeWorkplace.listHistory'),
			predict: op('resource.employeeWorkplace.predict'),
			replace: op('resource.employeeWorkplace.replace'),
			search: op('resource.employeeWorkplace.search'),
			update: op('resource.employeeWorkplace.update'),
		},
		employmentCondition: {
			addComment: op('resource.employmentCondition.addComment'),
			deleteComment: op('resource.employmentCondition.deleteComment'),
			get: op('resource.employmentCondition.get'),
			getAsOf: op('resource.employmentCondition.getAsOf'),
			getFieldInfo: op('resource.employmentCondition.getFieldInfo'),
			list: op('resource.employmentCondition.list'),
			listComments: op('resource.employmentCondition.listComments'),
			listHistory: op('resource.employmentCondition.listHistory'),
			predict: op('resource.employmentCondition.predict'),
			search: op('resource.employmentCondition.search'),
		},
		employmentContract: {
			addComment: op('resource.employmentContract.addComment'),
			bulkUpsert: op('resource.employmentContract.bulkUpsert'),
			create: op('resource.employmentContract.create'),
			createOrReplace: op('resource.employmentContract.createOrReplace'),
			delete: op('resource.employmentContract.delete'),
			deleteComment: op('resource.employmentContract.deleteComment'),
			get: op('resource.employmentContract.get'),
			getAsOf: op('resource.employmentContract.getAsOf'),
			getFieldInfo: op('resource.employmentContract.getFieldInfo'),
			list: op('resource.employmentContract.list'),
			listComments: op('resource.employmentContract.listComments'),
			listHistory: op('resource.employmentContract.listHistory'),
			predict: op('resource.employmentContract.predict'),
			replace: op('resource.employmentContract.replace'),
			search: op('resource.employmentContract.search'),
			update: op('resource.employmentContract.update'),
		},
		employmentContractConfig: {
			addComment: op('resource.employmentContractConfig.addComment'),
			deleteComment: op('resource.employmentContractConfig.deleteComment'),
			get: op('resource.employmentContractConfig.get'),
			getAsOf: op('resource.employmentContractConfig.getAsOf'),
			getFieldInfo: op('resource.employmentContractConfig.getFieldInfo'),
			list: op('resource.employmentContractConfig.list'),
			listComments: op('resource.employmentContractConfig.listComments'),
			listHistory: op('resource.employmentContractConfig.listHistory'),
			predict: op('resource.employmentContractConfig.predict'),
			search: op('resource.employmentContractConfig.search'),
		},
		employmentContractLeaveRules: {
			addComment: op('resource.employmentContractLeaveRules.addComment'),
			bulkUpsert: op('resource.employmentContractLeaveRules.bulkUpsert'),
			create: op('resource.employmentContractLeaveRules.create'),
			createOrReplace: op(
				'resource.employmentContractLeaveRules.createOrReplace',
			),
			delete: op('resource.employmentContractLeaveRules.delete'),
			deleteComment: op('resource.employmentContractLeaveRules.deleteComment'),
			get: op('resource.employmentContractLeaveRules.get'),
			getAsOf: op('resource.employmentContractLeaveRules.getAsOf'),
			getFieldInfo: op('resource.employmentContractLeaveRules.getFieldInfo'),
			list: op('resource.employmentContractLeaveRules.list'),
			listComments: op('resource.employmentContractLeaveRules.listComments'),
			listHistory: op('resource.employmentContractLeaveRules.listHistory'),
			predict: op('resource.employmentContractLeaveRules.predict'),
			replace: op('resource.employmentContractLeaveRules.replace'),
			search: op('resource.employmentContractLeaveRules.search'),
			update: op('resource.employmentContractLeaveRules.update'),
		},
		event: {
			addComment: op('resource.event.addComment'),
			bulkUpsert: op('resource.event.bulkUpsert'),
			create: op('resource.event.create'),
			createOrReplace: op('resource.event.createOrReplace'),
			delete: op('resource.event.delete'),
			deleteComment: op('resource.event.deleteComment'),
			get: op('resource.event.get'),
			getAsOf: op('resource.event.getAsOf'),
			getFieldInfo: op('resource.event.getFieldInfo'),
			list: op('resource.event.list'),
			listComments: op('resource.event.listComments'),
			listHistory: op('resource.event.listHistory'),
			predict: op('resource.event.predict'),
			replace: op('resource.event.replace'),
			search: op('resource.event.search'),
			update: op('resource.event.update'),
		},
		geo: {
			addComment: op('resource.geo.addComment'),
			deleteComment: op('resource.geo.deleteComment'),
			get: op('resource.geo.get'),
			getAsOf: op('resource.geo.getAsOf'),
			getFieldInfo: op('resource.geo.getFieldInfo'),
			list: op('resource.geo.list'),
			listComments: op('resource.geo.listComments'),
			listHistory: op('resource.geo.listHistory'),
			predict: op('resource.geo.predict'),
			search: op('resource.geo.search'),
		},
		journal: {
			addComment: op('resource.journal.addComment'),
			bulkUpsert: op('resource.journal.bulkUpsert'),
			create: op('resource.journal.create'),
			createOrReplace: op('resource.journal.createOrReplace'),
			delete: op('resource.journal.delete'),
			deleteComment: op('resource.journal.deleteComment'),
			get: op('resource.journal.get'),
			getAsOf: op('resource.journal.getAsOf'),
			getFieldInfo: op('resource.journal.getFieldInfo'),
			list: op('resource.journal.list'),
			listComments: op('resource.journal.listComments'),
			listHistory: op('resource.journal.listHistory'),
			predict: op('resource.journal.predict'),
			replace: op('resource.journal.replace'),
			search: op('resource.journal.search'),
			update: op('resource.journal.update'),
		},
		kiosk: {
			addComment: op('resource.kiosk.addComment'),
			deleteComment: op('resource.kiosk.deleteComment'),
			get: op('resource.kiosk.get'),
			getAsOf: op('resource.kiosk.getAsOf'),
			getFieldInfo: op('resource.kiosk.getFieldInfo'),
			list: op('resource.kiosk.list'),
			listComments: op('resource.kiosk.listComments'),
			listHistory: op('resource.kiosk.listHistory'),
			predict: op('resource.kiosk.predict'),
			search: op('resource.kiosk.search'),
		},
		leave: {
			addComment: op('resource.leave.addComment'),
			bulkUpsert: op('resource.leave.bulkUpsert'),
			create: op('resource.leave.create'),
			createOrReplace: op('resource.leave.createOrReplace'),
			delete: op('resource.leave.delete'),
			deleteComment: op('resource.leave.deleteComment'),
			get: op('resource.leave.get'),
			getAsOf: op('resource.leave.getAsOf'),
			getFieldInfo: op('resource.leave.getFieldInfo'),
			list: op('resource.leave.list'),
			listComments: op('resource.leave.listComments'),
			listHistory: op('resource.leave.listHistory'),
			predict: op('resource.leave.predict'),
			replace: op('resource.leave.replace'),
			search: op('resource.leave.search'),
			update: op('resource.leave.update'),
		},
		leaveAccrual: {
			addComment: op('resource.leaveAccrual.addComment'),
			bulkUpsert: op('resource.leaveAccrual.bulkUpsert'),
			create: op('resource.leaveAccrual.create'),
			createOrReplace: op('resource.leaveAccrual.createOrReplace'),
			delete: op('resource.leaveAccrual.delete'),
			deleteComment: op('resource.leaveAccrual.deleteComment'),
			get: op('resource.leaveAccrual.get'),
			getAsOf: op('resource.leaveAccrual.getAsOf'),
			getFieldInfo: op('resource.leaveAccrual.getFieldInfo'),
			list: op('resource.leaveAccrual.list'),
			listComments: op('resource.leaveAccrual.listComments'),
			listHistory: op('resource.leaveAccrual.listHistory'),
			predict: op('resource.leaveAccrual.predict'),
			replace: op('resource.leaveAccrual.replace'),
			search: op('resource.leaveAccrual.search'),
			update: op('resource.leaveAccrual.update'),
		},
		leavePayLine: {
			addComment: op('resource.leavePayLine.addComment'),
			bulkUpsert: op('resource.leavePayLine.bulkUpsert'),
			create: op('resource.leavePayLine.create'),
			createOrReplace: op('resource.leavePayLine.createOrReplace'),
			delete: op('resource.leavePayLine.delete'),
			deleteComment: op('resource.leavePayLine.deleteComment'),
			get: op('resource.leavePayLine.get'),
			getAsOf: op('resource.leavePayLine.getAsOf'),
			getFieldInfo: op('resource.leavePayLine.getFieldInfo'),
			list: op('resource.leavePayLine.list'),
			listComments: op('resource.leavePayLine.listComments'),
			listHistory: op('resource.leavePayLine.listHistory'),
			predict: op('resource.leavePayLine.predict'),
			replace: op('resource.leavePayLine.replace'),
			search: op('resource.leavePayLine.search'),
			update: op('resource.leavePayLine.update'),
		},
		leaveRules: {
			addComment: op('resource.leaveRules.addComment'),
			bulkUpsert: op('resource.leaveRules.bulkUpsert'),
			create: op('resource.leaveRules.create'),
			createOrReplace: op('resource.leaveRules.createOrReplace'),
			delete: op('resource.leaveRules.delete'),
			deleteComment: op('resource.leaveRules.deleteComment'),
			get: op('resource.leaveRules.get'),
			getAsOf: op('resource.leaveRules.getAsOf'),
			getFieldInfo: op('resource.leaveRules.getFieldInfo'),
			list: op('resource.leaveRules.list'),
			listComments: op('resource.leaveRules.listComments'),
			listHistory: op('resource.leaveRules.listHistory'),
			predict: op('resource.leaveRules.predict'),
			replace: op('resource.leaveRules.replace'),
			search: op('resource.leaveRules.search'),
			update: op('resource.leaveRules.update'),
		},
		memo: {
			addComment: op('resource.memo.addComment'),
			deleteComment: op('resource.memo.deleteComment'),
			get: op('resource.memo.get'),
			getAsOf: op('resource.memo.getAsOf'),
			getFieldInfo: op('resource.memo.getFieldInfo'),
			list: op('resource.memo.list'),
			listComments: op('resource.memo.listComments'),
			listHistory: op('resource.memo.listHistory'),
			predict: op('resource.memo.predict'),
			search: op('resource.memo.search'),
		},
		operationalUnit: {
			addComment: op('resource.operationalUnit.addComment'),
			bulkUpsert: op('resource.operationalUnit.bulkUpsert'),
			create: op('resource.operationalUnit.create'),
			createOrReplace: op('resource.operationalUnit.createOrReplace'),
			delete: op('resource.operationalUnit.delete'),
			deleteComment: op('resource.operationalUnit.deleteComment'),
			get: op('resource.operationalUnit.get'),
			getAsOf: op('resource.operationalUnit.getAsOf'),
			getFieldInfo: op('resource.operationalUnit.getFieldInfo'),
			list: op('resource.operationalUnit.list'),
			listComments: op('resource.operationalUnit.listComments'),
			listHistory: op('resource.operationalUnit.listHistory'),
			predict: op('resource.operationalUnit.predict'),
			replace: op('resource.operationalUnit.replace'),
			search: op('resource.operationalUnit.search'),
			update: op('resource.operationalUnit.update'),
		},
		payPeriod: {
			addComment: op('resource.payPeriod.addComment'),
			deleteComment: op('resource.payPeriod.deleteComment'),
			get: op('resource.payPeriod.get'),
			getAsOf: op('resource.payPeriod.getAsOf'),
			getFieldInfo: op('resource.payPeriod.getFieldInfo'),
			list: op('resource.payPeriod.list'),
			listComments: op('resource.payPeriod.listComments'),
			listHistory: op('resource.payPeriod.listHistory'),
			predict: op('resource.payPeriod.predict'),
			search: op('resource.payPeriod.search'),
		},
		payRules: {
			addComment: op('resource.payRules.addComment'),
			bulkUpsert: op('resource.payRules.bulkUpsert'),
			create: op('resource.payRules.create'),
			createOrReplace: op('resource.payRules.createOrReplace'),
			delete: op('resource.payRules.delete'),
			deleteComment: op('resource.payRules.deleteComment'),
			get: op('resource.payRules.get'),
			getAsOf: op('resource.payRules.getAsOf'),
			getFieldInfo: op('resource.payRules.getFieldInfo'),
			list: op('resource.payRules.list'),
			listComments: op('resource.payRules.listComments'),
			listHistory: op('resource.payRules.listHistory'),
			predict: op('resource.payRules.predict'),
			replace: op('resource.payRules.replace'),
			search: op('resource.payRules.search'),
			update: op('resource.payRules.update'),
		},
		publicHoliday: {
			addComment: op('resource.publicHoliday.addComment'),
			bulkUpsert: op('resource.publicHoliday.bulkUpsert'),
			create: op('resource.publicHoliday.create'),
			createOrReplace: op('resource.publicHoliday.createOrReplace'),
			delete: op('resource.publicHoliday.delete'),
			deleteComment: op('resource.publicHoliday.deleteComment'),
			get: op('resource.publicHoliday.get'),
			getAsOf: op('resource.publicHoliday.getAsOf'),
			getFieldInfo: op('resource.publicHoliday.getFieldInfo'),
			list: op('resource.publicHoliday.list'),
			listComments: op('resource.publicHoliday.listComments'),
			listHistory: op('resource.publicHoliday.listHistory'),
			predict: op('resource.publicHoliday.predict'),
			replace: op('resource.publicHoliday.replace'),
			search: op('resource.publicHoliday.search'),
			update: op('resource.publicHoliday.update'),
		},
		roster: {
			addComment: op('resource.roster.addComment'),
			bulkUpsert: op('resource.roster.bulkUpsert'),
			create: op('resource.roster.create'),
			createOrReplace: op('resource.roster.createOrReplace'),
			delete: op('resource.roster.delete'),
			deleteComment: op('resource.roster.deleteComment'),
			get: op('resource.roster.get'),
			getAsOf: op('resource.roster.getAsOf'),
			getFieldInfo: op('resource.roster.getFieldInfo'),
			list: op('resource.roster.list'),
			listComments: op('resource.roster.listComments'),
			listHistory: op('resource.roster.listHistory'),
			predict: op('resource.roster.predict'),
			replace: op('resource.roster.replace'),
			search: op('resource.roster.search'),
			update: op('resource.roster.update'),
		},
		rosterOpen: {
			addComment: op('resource.rosterOpen.addComment'),
			deleteComment: op('resource.rosterOpen.deleteComment'),
			get: op('resource.rosterOpen.get'),
			getAsOf: op('resource.rosterOpen.getAsOf'),
			getFieldInfo: op('resource.rosterOpen.getFieldInfo'),
			list: op('resource.rosterOpen.list'),
			listComments: op('resource.rosterOpen.listComments'),
			listHistory: op('resource.rosterOpen.listHistory'),
			predict: op('resource.rosterOpen.predict'),
			search: op('resource.rosterOpen.search'),
		},
		rosterSwap: {
			addComment: op('resource.rosterSwap.addComment'),
			deleteComment: op('resource.rosterSwap.deleteComment'),
			get: op('resource.rosterSwap.get'),
			getAsOf: op('resource.rosterSwap.getAsOf'),
			getFieldInfo: op('resource.rosterSwap.getFieldInfo'),
			list: op('resource.rosterSwap.list'),
			listComments: op('resource.rosterSwap.listComments'),
			listHistory: op('resource.rosterSwap.listHistory'),
			predict: op('resource.rosterSwap.predict'),
			search: op('resource.rosterSwap.search'),
		},
		rosterTemplate: {
			addComment: op('resource.rosterTemplate.addComment'),
			bulkUpsert: op('resource.rosterTemplate.bulkUpsert'),
			create: op('resource.rosterTemplate.create'),
			createOrReplace: op('resource.rosterTemplate.createOrReplace'),
			delete: op('resource.rosterTemplate.delete'),
			deleteComment: op('resource.rosterTemplate.deleteComment'),
			get: op('resource.rosterTemplate.get'),
			getAsOf: op('resource.rosterTemplate.getAsOf'),
			getFieldInfo: op('resource.rosterTemplate.getFieldInfo'),
			list: op('resource.rosterTemplate.list'),
			listComments: op('resource.rosterTemplate.listComments'),
			listHistory: op('resource.rosterTemplate.listHistory'),
			predict: op('resource.rosterTemplate.predict'),
			replace: op('resource.rosterTemplate.replace'),
			search: op('resource.rosterTemplate.search'),
			update: op('resource.rosterTemplate.update'),
		},
		salesData: {
			addComment: op('resource.salesData.addComment'),
			bulkUpsert: op('resource.salesData.bulkUpsert'),
			create: op('resource.salesData.create'),
			createOrReplace: op('resource.salesData.createOrReplace'),
			delete: op('resource.salesData.delete'),
			deleteComment: op('resource.salesData.deleteComment'),
			get: op('resource.salesData.get'),
			getAsOf: op('resource.salesData.getAsOf'),
			getFieldInfo: op('resource.salesData.getFieldInfo'),
			list: op('resource.salesData.list'),
			listComments: op('resource.salesData.listComments'),
			listHistory: op('resource.salesData.listHistory'),
			predict: op('resource.salesData.predict'),
			replace: op('resource.salesData.replace'),
			search: op('resource.salesData.search'),
			update: op('resource.salesData.update'),
		},
		schedule: {
			addComment: op('resource.schedule.addComment'),
			bulkUpsert: op('resource.schedule.bulkUpsert'),
			create: op('resource.schedule.create'),
			createOrReplace: op('resource.schedule.createOrReplace'),
			delete: op('resource.schedule.delete'),
			deleteComment: op('resource.schedule.deleteComment'),
			get: op('resource.schedule.get'),
			getAsOf: op('resource.schedule.getAsOf'),
			getFieldInfo: op('resource.schedule.getFieldInfo'),
			list: op('resource.schedule.list'),
			listComments: op('resource.schedule.listComments'),
			listHistory: op('resource.schedule.listHistory'),
			predict: op('resource.schedule.predict'),
			replace: op('resource.schedule.replace'),
			search: op('resource.schedule.search'),
			update: op('resource.schedule.update'),
		},
		session: {
			addComment: op('resource.session.addComment'),
			deleteComment: op('resource.session.deleteComment'),
			get: op('resource.session.get'),
			getAsOf: op('resource.session.getAsOf'),
			getFieldInfo: op('resource.session.getFieldInfo'),
			list: op('resource.session.list'),
			listComments: op('resource.session.listComments'),
			listHistory: op('resource.session.listHistory'),
			predict: op('resource.session.predict'),
			search: op('resource.session.search'),
		},
		shiftTemplate: {
			addComment: op('resource.shiftTemplate.addComment'),
			bulkUpsert: op('resource.shiftTemplate.bulkUpsert'),
			create: op('resource.shiftTemplate.create'),
			createOrReplace: op('resource.shiftTemplate.createOrReplace'),
			delete: op('resource.shiftTemplate.delete'),
			deleteComment: op('resource.shiftTemplate.deleteComment'),
			get: op('resource.shiftTemplate.get'),
			getAsOf: op('resource.shiftTemplate.getAsOf'),
			getFieldInfo: op('resource.shiftTemplate.getFieldInfo'),
			list: op('resource.shiftTemplate.list'),
			listComments: op('resource.shiftTemplate.listComments'),
			listHistory: op('resource.shiftTemplate.listHistory'),
			predict: op('resource.shiftTemplate.predict'),
			replace: op('resource.shiftTemplate.replace'),
			search: op('resource.shiftTemplate.search'),
			update: op('resource.shiftTemplate.update'),
		},
		smsLog: {
			addComment: op('resource.smsLog.addComment'),
			deleteComment: op('resource.smsLog.deleteComment'),
			get: op('resource.smsLog.get'),
			getAsOf: op('resource.smsLog.getAsOf'),
			getFieldInfo: op('resource.smsLog.getFieldInfo'),
			list: op('resource.smsLog.list'),
			listComments: op('resource.smsLog.listComments'),
			listHistory: op('resource.smsLog.listHistory'),
			predict: op('resource.smsLog.predict'),
			search: op('resource.smsLog.search'),
		},
		state: {
			addComment: op('resource.state.addComment'),
			deleteComment: op('resource.state.deleteComment'),
			get: op('resource.state.get'),
			getAsOf: op('resource.state.getAsOf'),
			getFieldInfo: op('resource.state.getFieldInfo'),
			list: op('resource.state.list'),
			listComments: op('resource.state.listComments'),
			listHistory: op('resource.state.listHistory'),
			predict: op('resource.state.predict'),
			search: op('resource.state.search'),
		},
		stressProfile: {
			addComment: op('resource.stressProfile.addComment'),
			bulkUpsert: op('resource.stressProfile.bulkUpsert'),
			create: op('resource.stressProfile.create'),
			createOrReplace: op('resource.stressProfile.createOrReplace'),
			delete: op('resource.stressProfile.delete'),
			deleteComment: op('resource.stressProfile.deleteComment'),
			get: op('resource.stressProfile.get'),
			getAsOf: op('resource.stressProfile.getAsOf'),
			getFieldInfo: op('resource.stressProfile.getFieldInfo'),
			list: op('resource.stressProfile.list'),
			listComments: op('resource.stressProfile.listComments'),
			listHistory: op('resource.stressProfile.listHistory'),
			predict: op('resource.stressProfile.predict'),
			replace: op('resource.stressProfile.replace'),
			search: op('resource.stressProfile.search'),
			update: op('resource.stressProfile.update'),
		},
		systemUsageBalance: {
			addComment: op('resource.systemUsageBalance.addComment'),
			deleteComment: op('resource.systemUsageBalance.deleteComment'),
			get: op('resource.systemUsageBalance.get'),
			getAsOf: op('resource.systemUsageBalance.getAsOf'),
			getFieldInfo: op('resource.systemUsageBalance.getFieldInfo'),
			list: op('resource.systemUsageBalance.list'),
			listComments: op('resource.systemUsageBalance.listComments'),
			listHistory: op('resource.systemUsageBalance.listHistory'),
			predict: op('resource.systemUsageBalance.predict'),
			search: op('resource.systemUsageBalance.search'),
		},
		systemUsageTracking: {
			addComment: op('resource.systemUsageTracking.addComment'),
			deleteComment: op('resource.systemUsageTracking.deleteComment'),
			get: op('resource.systemUsageTracking.get'),
			getAsOf: op('resource.systemUsageTracking.getAsOf'),
			getFieldInfo: op('resource.systemUsageTracking.getFieldInfo'),
			list: op('resource.systemUsageTracking.list'),
			listComments: op('resource.systemUsageTracking.listComments'),
			listHistory: op('resource.systemUsageTracking.listHistory'),
			predict: op('resource.systemUsageTracking.predict'),
			search: op('resource.systemUsageTracking.search'),
		},
		task: {
			addComment: op('resource.task.addComment'),
			bulkUpsert: op('resource.task.bulkUpsert'),
			create: op('resource.task.create'),
			createOrReplace: op('resource.task.createOrReplace'),
			delete: op('resource.task.delete'),
			deleteComment: op('resource.task.deleteComment'),
			get: op('resource.task.get'),
			getAsOf: op('resource.task.getAsOf'),
			getFieldInfo: op('resource.task.getFieldInfo'),
			list: op('resource.task.list'),
			listComments: op('resource.task.listComments'),
			listHistory: op('resource.task.listHistory'),
			predict: op('resource.task.predict'),
			replace: op('resource.task.replace'),
			search: op('resource.task.search'),
			update: op('resource.task.update'),
		},
		taskGroup: {
			addComment: op('resource.taskGroup.addComment'),
			bulkUpsert: op('resource.taskGroup.bulkUpsert'),
			create: op('resource.taskGroup.create'),
			createOrReplace: op('resource.taskGroup.createOrReplace'),
			delete: op('resource.taskGroup.delete'),
			deleteComment: op('resource.taskGroup.deleteComment'),
			get: op('resource.taskGroup.get'),
			getAsOf: op('resource.taskGroup.getAsOf'),
			getFieldInfo: op('resource.taskGroup.getFieldInfo'),
			list: op('resource.taskGroup.list'),
			listComments: op('resource.taskGroup.listComments'),
			listHistory: op('resource.taskGroup.listHistory'),
			predict: op('resource.taskGroup.predict'),
			replace: op('resource.taskGroup.replace'),
			search: op('resource.taskGroup.search'),
			update: op('resource.taskGroup.update'),
		},
		taskGroupSetup: {
			addComment: op('resource.taskGroupSetup.addComment'),
			bulkUpsert: op('resource.taskGroupSetup.bulkUpsert'),
			create: op('resource.taskGroupSetup.create'),
			createOrReplace: op('resource.taskGroupSetup.createOrReplace'),
			delete: op('resource.taskGroupSetup.delete'),
			deleteComment: op('resource.taskGroupSetup.deleteComment'),
			get: op('resource.taskGroupSetup.get'),
			getAsOf: op('resource.taskGroupSetup.getAsOf'),
			getFieldInfo: op('resource.taskGroupSetup.getFieldInfo'),
			list: op('resource.taskGroupSetup.list'),
			listComments: op('resource.taskGroupSetup.listComments'),
			listHistory: op('resource.taskGroupSetup.listHistory'),
			predict: op('resource.taskGroupSetup.predict'),
			replace: op('resource.taskGroupSetup.replace'),
			search: op('resource.taskGroupSetup.search'),
			update: op('resource.taskGroupSetup.update'),
		},
		taskOpunitConfig: {
			addComment: op('resource.taskOpunitConfig.addComment'),
			deleteComment: op('resource.taskOpunitConfig.deleteComment'),
			get: op('resource.taskOpunitConfig.get'),
			getAsOf: op('resource.taskOpunitConfig.getAsOf'),
			getFieldInfo: op('resource.taskOpunitConfig.getFieldInfo'),
			list: op('resource.taskOpunitConfig.list'),
			listComments: op('resource.taskOpunitConfig.listComments'),
			listHistory: op('resource.taskOpunitConfig.listHistory'),
			predict: op('resource.taskOpunitConfig.predict'),
			search: op('resource.taskOpunitConfig.search'),
		},
		taskSetup: {
			addComment: op('resource.taskSetup.addComment'),
			bulkUpsert: op('resource.taskSetup.bulkUpsert'),
			create: op('resource.taskSetup.create'),
			createOrReplace: op('resource.taskSetup.createOrReplace'),
			delete: op('resource.taskSetup.delete'),
			deleteComment: op('resource.taskSetup.deleteComment'),
			get: op('resource.taskSetup.get'),
			getAsOf: op('resource.taskSetup.getAsOf'),
			getFieldInfo: op('resource.taskSetup.getFieldInfo'),
			list: op('resource.taskSetup.list'),
			listComments: op('resource.taskSetup.listComments'),
			listHistory: op('resource.taskSetup.listHistory'),
			predict: op('resource.taskSetup.predict'),
			replace: op('resource.taskSetup.replace'),
			search: op('resource.taskSetup.search'),
			update: op('resource.taskSetup.update'),
		},
		team: {
			addComment: op('resource.team.addComment'),
			bulkUpsert: op('resource.team.bulkUpsert'),
			create: op('resource.team.create'),
			createOrReplace: op('resource.team.createOrReplace'),
			delete: op('resource.team.delete'),
			deleteComment: op('resource.team.deleteComment'),
			get: op('resource.team.get'),
			getAsOf: op('resource.team.getAsOf'),
			getFieldInfo: op('resource.team.getFieldInfo'),
			list: op('resource.team.list'),
			listComments: op('resource.team.listComments'),
			listHistory: op('resource.team.listHistory'),
			predict: op('resource.team.predict'),
			replace: op('resource.team.replace'),
			search: op('resource.team.search'),
			update: op('resource.team.update'),
		},
		timesheet: {
			addComment: op('resource.timesheet.addComment'),
			bulkUpsert: op('resource.timesheet.bulkUpsert'),
			create: op('resource.timesheet.create'),
			createOrReplace: op('resource.timesheet.createOrReplace'),
			delete: op('resource.timesheet.delete'),
			deleteComment: op('resource.timesheet.deleteComment'),
			get: op('resource.timesheet.get'),
			getAsOf: op('resource.timesheet.getAsOf'),
			getFieldInfo: op('resource.timesheet.getFieldInfo'),
			list: op('resource.timesheet.list'),
			listComments: op('resource.timesheet.listComments'),
			listHistory: op('resource.timesheet.listHistory'),
			predict: op('resource.timesheet.predict'),
			replace: op('resource.timesheet.replace'),
			search: op('resource.timesheet.search'),
			update: op('resource.timesheet.update'),
		},
		timesheetExport: {
			addComment: op('resource.timesheetExport.addComment'),
			deleteComment: op('resource.timesheetExport.deleteComment'),
			get: op('resource.timesheetExport.get'),
			getAsOf: op('resource.timesheetExport.getAsOf'),
			getFieldInfo: op('resource.timesheetExport.getFieldInfo'),
			list: op('resource.timesheetExport.list'),
			listComments: op('resource.timesheetExport.listComments'),
			listHistory: op('resource.timesheetExport.listHistory'),
			predict: op('resource.timesheetExport.predict'),
			search: op('resource.timesheetExport.search'),
		},
		timesheetPayForecast: {
			addComment: op('resource.timesheetPayForecast.addComment'),
			bulkUpsert: op('resource.timesheetPayForecast.bulkUpsert'),
			create: op('resource.timesheetPayForecast.create'),
			createOrReplace: op('resource.timesheetPayForecast.createOrReplace'),
			delete: op('resource.timesheetPayForecast.delete'),
			deleteComment: op('resource.timesheetPayForecast.deleteComment'),
			get: op('resource.timesheetPayForecast.get'),
			getAsOf: op('resource.timesheetPayForecast.getAsOf'),
			getFieldInfo: op('resource.timesheetPayForecast.getFieldInfo'),
			list: op('resource.timesheetPayForecast.list'),
			listComments: op('resource.timesheetPayForecast.listComments'),
			listHistory: op('resource.timesheetPayForecast.listHistory'),
			predict: op('resource.timesheetPayForecast.predict'),
			replace: op('resource.timesheetPayForecast.replace'),
			search: op('resource.timesheetPayForecast.search'),
			update: op('resource.timesheetPayForecast.update'),
		},
		timesheetPayReturn: {
			addComment: op('resource.timesheetPayReturn.addComment'),
			bulkUpsert: op('resource.timesheetPayReturn.bulkUpsert'),
			create: op('resource.timesheetPayReturn.create'),
			createOrReplace: op('resource.timesheetPayReturn.createOrReplace'),
			delete: op('resource.timesheetPayReturn.delete'),
			deleteComment: op('resource.timesheetPayReturn.deleteComment'),
			get: op('resource.timesheetPayReturn.get'),
			getAsOf: op('resource.timesheetPayReturn.getAsOf'),
			getFieldInfo: op('resource.timesheetPayReturn.getFieldInfo'),
			list: op('resource.timesheetPayReturn.list'),
			listComments: op('resource.timesheetPayReturn.listComments'),
			listHistory: op('resource.timesheetPayReturn.listHistory'),
			predict: op('resource.timesheetPayReturn.predict'),
			replace: op('resource.timesheetPayReturn.replace'),
			search: op('resource.timesheetPayReturn.search'),
			update: op('resource.timesheetPayReturn.update'),
		},
		timesheetPayReturnDetail: {
			addComment: op('resource.timesheetPayReturnDetail.addComment'),
			deleteComment: op('resource.timesheetPayReturnDetail.deleteComment'),
			get: op('resource.timesheetPayReturnDetail.get'),
			getAsOf: op('resource.timesheetPayReturnDetail.getAsOf'),
			getFieldInfo: op('resource.timesheetPayReturnDetail.getFieldInfo'),
			list: op('resource.timesheetPayReturnDetail.list'),
			listComments: op('resource.timesheetPayReturnDetail.listComments'),
			listHistory: op('resource.timesheetPayReturnDetail.listHistory'),
			predict: op('resource.timesheetPayReturnDetail.predict'),
			search: op('resource.timesheetPayReturnDetail.search'),
		},
		trainingModule: {
			addComment: op('resource.trainingModule.addComment'),
			bulkUpsert: op('resource.trainingModule.bulkUpsert'),
			create: op('resource.trainingModule.create'),
			createOrReplace: op('resource.trainingModule.createOrReplace'),
			delete: op('resource.trainingModule.delete'),
			deleteComment: op('resource.trainingModule.deleteComment'),
			get: op('resource.trainingModule.get'),
			getAsOf: op('resource.trainingModule.getAsOf'),
			getFieldInfo: op('resource.trainingModule.getFieldInfo'),
			list: op('resource.trainingModule.list'),
			listComments: op('resource.trainingModule.listComments'),
			listHistory: op('resource.trainingModule.listHistory'),
			predict: op('resource.trainingModule.predict'),
			replace: op('resource.trainingModule.replace'),
			search: op('resource.trainingModule.search'),
			update: op('resource.trainingModule.update'),
		},
		trainingRecord: {
			addComment: op('resource.trainingRecord.addComment'),
			bulkUpsert: op('resource.trainingRecord.bulkUpsert'),
			create: op('resource.trainingRecord.create'),
			createOrReplace: op('resource.trainingRecord.createOrReplace'),
			delete: op('resource.trainingRecord.delete'),
			deleteComment: op('resource.trainingRecord.deleteComment'),
			get: op('resource.trainingRecord.get'),
			getAsOf: op('resource.trainingRecord.getAsOf'),
			getFieldInfo: op('resource.trainingRecord.getFieldInfo'),
			list: op('resource.trainingRecord.list'),
			listComments: op('resource.trainingRecord.listComments'),
			listHistory: op('resource.trainingRecord.listHistory'),
			predict: op('resource.trainingRecord.predict'),
			replace: op('resource.trainingRecord.replace'),
			search: op('resource.trainingRecord.search'),
			update: op('resource.trainingRecord.update'),
		},
		webhook: {
			addComment: op('resource.webhook.addComment'),
			bulkUpsert: op('resource.webhook.bulkUpsert'),
			create: op('resource.webhook.create'),
			createOrReplace: op('resource.webhook.createOrReplace'),
			delete: op('resource.webhook.delete'),
			deleteComment: op('resource.webhook.deleteComment'),
			get: op('resource.webhook.get'),
			getAsOf: op('resource.webhook.getAsOf'),
			getFieldInfo: op('resource.webhook.getFieldInfo'),
			list: op('resource.webhook.list'),
			listComments: op('resource.webhook.listComments'),
			listHistory: op('resource.webhook.listHistory'),
			predict: op('resource.webhook.predict'),
			replace: op('resource.webhook.replace'),
			search: op('resource.webhook.search'),
			update: op('resource.webhook.update'),
		},
	},
	schedule: {
		getFilters: op('schedule.getFilters'),
	},
	scheduleAgent: {
		listLate: op('scheduleAgent.listLate'),
		upsertShifts: op('scheduleAgent.upsertShifts'),
	},
	scheduleTemplates: {
		create: op('scheduleTemplates.create'),
		deleteMany: op('scheduleTemplates.deleteMany'),
		load: op('scheduleTemplates.load'),
	},
	sessions: {
		listHistory: op('sessions.listHistory'),
	},
	shifts: {
		approveBids: op('shifts.approveBids'),
		autoBuild: op('shifts.autoBuild'),
		autoFill: op('shifts.autoFill'),
		cancelOffers: op('shifts.cancelOffers'),
		checkConsent: op('shifts.checkConsent'),
		confirmSwap: op('shifts.confirmSwap'),
		copy: op('shifts.copy'),
		create: op('shifts.create'),
		createConsents: op('shifts.createConsents'),
		declineBids: op('shifts.declineBids'),
		declineSwap: op('shifts.declineSwap'),
		delete: op('shifts.delete'),
		deleteMatching: op('shifts.deleteMatching'),
		deleteOpenInvitations: op('shifts.deleteOpenInvitations'),
		get: op('shifts.get'),
		getBidsStatusCounts: op('shifts.getBidsStatusCounts'),
		getCopyStatus: op('shifts.getCopyStatus'),
		getDefaults: op('shifts.getDefaults'),
		getManyDefaults: op('shifts.getManyDefaults'),
		getOpenStatusCounts: op('shifts.getOpenStatusCounts'),
		getPendingSwap: op('shifts.getPendingSwap'),
		getPermissions: op('shifts.getPermissions'),
		getPublishStatus: op('shifts.getPublishStatus'),
		link: op('shifts.link'),
		list: op('shifts.list'),
		listAggregated: op('shifts.listAggregated'),
		listHistory: op('shifts.listHistory'),
		listLog: op('shifts.listLog'),
		listOpen: op('shifts.listOpen'),
		listOpenInvitations: op('shifts.listOpenInvitations'),
		listOpenPendingApproval: op('shifts.listOpenPendingApproval'),
		listRosters: op('shifts.listRosters'),
		listSwapsPendingApproval: op('shifts.listSwapsPendingApproval'),
		notifyOffers: op('shifts.notifyOffers'),
		patchMany: op('shifts.patchMany'),
		previewPublish: op('shifts.previewPublish'),
		publish: op('shifts.publish'),
		recommendSwap: op('shifts.recommendSwap'),
		resave: op('shifts.resave'),
		resumePublish: op('shifts.resumePublish'),
		searchMine: op('shifts.searchMine'),
		split: op('shifts.split'),
		suggestEmployees: op('shifts.suggestEmployees'),
		update: op('shifts.update'),
		updateMany: op('shifts.updateMany'),
		updateOpenShiftStatus: op('shifts.updateOpenShiftStatus'),
		upsertMany: op('shifts.upsertMany'),
		validate: op('shifts.validate'),
	},
	subscription: {
		get: op('subscription.get'),
		listAddOns: op('subscription.listAddOns'),
		updateAddOns: op('subscription.updateAddOns'),
	},
	supervise: {
		employees: {
			addLocation: op('supervise.employees.addLocation'),
			delete: op('supervise.employees.delete'),
			get: op('supervise.employees.get'),
			getShiftInfo: op('supervise.employees.getShiftInfo'),
			invite: op('supervise.employees.invite'),
			list: op('supervise.employees.list'),
			reactivate: op('supervise.employees.reactivate'),
			removeLocation: op('supervise.employees.removeLocation'),
			setAwardFromLibrary: op('supervise.employees.setAwardFromLibrary'),
			terminate: op('supervise.employees.terminate'),
			update: op('supervise.employees.update'),
		},
		leave: {
			listForEmployee: op('supervise.leave.listForEmployee'),
		},
		rosters: {
			getRecommendations: op('supervise.rosters.getRecommendations'),
			listRecent: op('supervise.rosters.listRecent'),
		},
		timesheets: {
			end: op('supervise.timesheets.end'),
			getDetails: op('supervise.timesheets.getDetails'),
			pause: op('supervise.timesheets.pause'),
			start: op('supervise.timesheets.start'),
		},
		unavailability: {
			listForEmployee: op('supervise.unavailability.listForEmployee'),
		},
	},
	time: {
		get: op('time.get'),
		getForLocation: op('time.getForLocation'),
	},
	timesheetApproval: {
		addComment: op('timesheetApproval.addComment'),
		approve: op('timesheetApproval.approve'),
		approveMany: op('timesheetApproval.approveMany'),
		approveRoster: op('timesheetApproval.approveRoster'),
		approveRosterSync: op('timesheetApproval.approveRosterSync'),
		approveSync: op('timesheetApproval.approveSync'),
		approveTime: op('timesheetApproval.approveTime'),
		approveTimeMany: op('timesheetApproval.approveTimeMany'),
		approveTimeRoster: op('timesheetApproval.approveTimeRoster'),
		approveTimeRosterSync: op('timesheetApproval.approveTimeRosterSync'),
		approveTimeSync: op('timesheetApproval.approveTimeSync'),
		cancelDisputeAttestation: op('timesheetApproval.cancelDisputeAttestation'),
		confirmAttestation: op('timesheetApproval.confirmAttestation'),
		create: op('timesheetApproval.create'),
		discard: op('timesheetApproval.discard'),
		discardMany: op('timesheetApproval.discardMany'),
		discardRoster: op('timesheetApproval.discardRoster'),
		disputeAttestation: op('timesheetApproval.disputeAttestation'),
		endShift: op('timesheetApproval.endShift'),
		forecastMany: op('timesheetApproval.forecastMany'),
		getApplicableRangeSummary: op(
			'timesheetApproval.getApplicableRangeSummary',
		),
		getConfig: op('timesheetApproval.getConfig'),
		getPayReturnRates: op('timesheetApproval.getPayReturnRates'),
		getPaySuggestion: op('timesheetApproval.getPaySuggestion'),
		getRoster: op('timesheetApproval.getRoster'),
		listEmployeesByStatus: op('timesheetApproval.listEmployeesByStatus'),
		listQuestions: op('timesheetApproval.listQuestions'),
		markPaid: op('timesheetApproval.markPaid'),
		markPaidMany: op('timesheetApproval.markPaidMany'),
		markUnpaid: op('timesheetApproval.markUnpaid'),
		markUnpaidMany: op('timesheetApproval.markUnpaidMany'),
		reapprove: op('timesheetApproval.reapprove'),
		reinstate: op('timesheetApproval.reinstate'),
		resolveDisputedAttestation: op(
			'timesheetApproval.resolveDisputedAttestation',
		),
		suggestRounding: op('timesheetApproval.suggestRounding'),
		unapprovePay: op('timesheetApproval.unapprovePay'),
		unapprovePayMany: op('timesheetApproval.unapprovePayMany'),
		unapproveTime: op('timesheetApproval.unapproveTime'),
		unapproveTimeMany: op('timesheetApproval.unapproveTimeMany'),
		update: op('timesheetApproval.update'),
		validateCreate: op('timesheetApproval.validateCreate'),
		validateUpdate: op('timesheetApproval.validateUpdate'),
	},
	timesheetExport: {
		getConfig: op('timesheetExport.getConfig'),
		getFeatureStatus: op('timesheetExport.getFeatureStatus'),
		getRateSummary: op('timesheetExport.getRateSummary'),
		getSummary: op('timesheetExport.getSummary'),
		listPayPeriodFilters: op('timesheetExport.listPayPeriodFilters'),
		refreshEmployeeFilters: op('timesheetExport.refreshEmployeeFilters'),
		refreshLocationFilters: op('timesheetExport.refreshLocationFilters'),
		refreshPayCenterFilters: op('timesheetExport.refreshPayCenterFilters'),
	},
	timesheets: {
		autoEnd: op('timesheets.autoEnd'),
		create: op('timesheets.create'),
		delete: op('timesheets.delete'),
		end: op('timesheets.end'),
		export: op('timesheets.export'),
		get: op('timesheets.get'),
		list: op('timesheets.list'),
		listForExport: op('timesheets.listForExport'),
		pause: op('timesheets.pause'),
		start: op('timesheets.start'),
		update: op('timesheets.update'),
	},
	weather: {
		getLocationDaily: op('weather.getLocationDaily'),
	},
	webhooks: {
		trigger: op('webhooks.trigger'),
		triggerBulk: op('webhooks.triggerBulk'),
	},
} as const;

export const deputyEndpointSchemas = {
	'accessRoles.create': deputySchemaEntry('accessRoles.create'),
	'accessRoles.delete': deputySchemaEntry('accessRoles.delete'),
	'accessRoles.get': deputySchemaEntry('accessRoles.get'),
	'accessRoles.getPrivilegeHierarchy': deputySchemaEntry(
		'accessRoles.getPrivilegeHierarchy',
	),
	'accessRoles.list': deputySchemaEntry('accessRoles.list'),
	'accessRoles.listEmployees': deputySchemaEntry('accessRoles.listEmployees'),
	'accessRoles.listHistory': deputySchemaEntry('accessRoles.listHistory'),
	'accessRoles.update': deputySchemaEntry('accessRoles.update'),
	'accountStats.getPayCalendarCoverage': deputySchemaEntry(
		'accountStats.getPayCalendarCoverage',
	),
	'accountStats.getPayRateCoverage': deputySchemaEntry(
		'accountStats.getPayRateCoverage',
	),
	'agreedHours.archiveVersion': deputySchemaEntry('agreedHours.archiveVersion'),
	'agreedHours.consent': deputySchemaEntry('agreedHours.consent'),
	'agreedHours.delete': deputySchemaEntry('agreedHours.delete'),
	'agreedHours.diffVersions': deputySchemaEntry('agreedHours.diffVersions'),
	'agreedHours.get': deputySchemaEntry('agreedHours.get'),
	'agreedHours.getConfiguration': deputySchemaEntry(
		'agreedHours.getConfiguration',
	),
	'agreedHours.getConsentRecords': deputySchemaEntry(
		'agreedHours.getConsentRecords',
	),
	'agreedHours.getCurrent': deputySchemaEntry('agreedHours.getCurrent'),
	'agreedHours.getVersion': deputySchemaEntry('agreedHours.getVersion'),
	'agreedHours.listCommonAreas': deputySchemaEntry(
		'agreedHours.listCommonAreas',
	),
	'agreedHours.notify': deputySchemaEntry('agreedHours.notify'),
	'agreedHours.set': deputySchemaEntry('agreedHours.set'),
	'agreedHours.updateMany': deputySchemaEntry('agreedHours.updateMany'),
	'aiAssistant.getSettings': deputySchemaEntry('aiAssistant.getSettings'),
	'areaRates.batchSave': deputySchemaEntry('areaRates.batchSave'),
	'areaRates.get': deputySchemaEntry('areaRates.get'),
	'areas.create': deputySchemaEntry('areas.create'),
	'areas.delete': deputySchemaEntry('areas.delete'),
	'areas.get': deputySchemaEntry('areas.get'),
	'areas.list': deputySchemaEntry('areas.list'),
	'areas.listByEmployee': deputySchemaEntry('areas.listByEmployee'),
	'areas.listInUse': deputySchemaEntry('areas.listInUse'),
	'areas.listTrainedEmployees': deputySchemaEntry('areas.listTrainedEmployees'),
	'areas.update': deputySchemaEntry('areas.update'),
	'availability.delete': deputySchemaEntry('availability.delete'),
	'availability.get': deputySchemaEntry('availability.get'),
	'availability.list': deputySchemaEntry('availability.list'),
	'business.getDetails': deputySchemaEntry('business.getDetails'),
	'business.updateDetails': deputySchemaEntry('business.updateDetails'),
	'businessSettings.get': deputySchemaEntry('businessSettings.get'),
	'businessSettings.getTemplate': deputySchemaEntry(
		'businessSettings.getTemplate',
	),
	'businessSettings.listRoleIdsWithTwoFactor': deputySchemaEntry(
		'businessSettings.listRoleIdsWithTwoFactor',
	),
	'businessSettings.listVisibleEmployeeRoles': deputySchemaEntry(
		'businessSettings.listVisibleEmployeeRoles',
	),
	'businessSettings.listVisibleEmployeeRolesWithAdvisor': deputySchemaEntry(
		'businessSettings.listVisibleEmployeeRolesWithAdvisor',
	),
	'chat.getEmployeesShiftStatus': deputySchemaEntry(
		'chat.getEmployeesShiftStatus',
	),
	'compliance.associateLeaveRules': deputySchemaEntry(
		'compliance.associateLeaveRules',
	),
	'compliance.batchSaveContractConfigs': deputySchemaEntry(
		'compliance.batchSaveContractConfigs',
	),
	'compliance.batchSavePayRules': deputySchemaEntry(
		'compliance.batchSavePayRules',
	),
	'compliance.deletePayRule': deputySchemaEntry('compliance.deletePayRule'),
	'compliance.exportContractJson': deputySchemaEntry(
		'compliance.exportContractJson',
	),
	'compliance.getContract': deputySchemaEntry('compliance.getContract'),
	'compliance.getPayPolicyLatestVersion': deputySchemaEntry(
		'compliance.getPayPolicyLatestVersion',
	),
	'compliance.importContractJson': deputySchemaEntry(
		'compliance.importContractJson',
	),
	'compliance.listAwards': deputySchemaEntry('compliance.listAwards'),
	'compliance.listCalculationTypes': deputySchemaEntry(
		'compliance.listCalculationTypes',
	),
	'compliance.listContractEmployees': deputySchemaEntry(
		'compliance.listContractEmployees',
	),
	'compliance.listContracts': deputySchemaEntry('compliance.listContracts'),
	'compliance.listEmployeeRates': deputySchemaEntry(
		'compliance.listEmployeeRates',
	),
	'compliance.listLeaveRules': deputySchemaEntry('compliance.listLeaveRules'),
	'compliance.listPayPolicies': deputySchemaEntry('compliance.listPayPolicies'),
	'compliance.saveContractPayRuleOrder': deputySchemaEntry(
		'compliance.saveContractPayRuleOrder',
	),
	'compliance.unassociateLeaveRule': deputySchemaEntry(
		'compliance.unassociateLeaveRule',
	),
	'compliance.unassociatePayRule': deputySchemaEntry(
		'compliance.unassociatePayRule',
	),
	'compliance.updateContract': deputySchemaEntry('compliance.updateContract'),
	'compliance.updateContractJson': deputySchemaEntry(
		'compliance.updateContractJson',
	),
	'compliance.updateEmployeeRates': deputySchemaEntry(
		'compliance.updateEmployeeRates',
	),
	'contractLevels.get': deputySchemaEntry('contractLevels.get'),
	'contractLevels.listEmployees': deputySchemaEntry(
		'contractLevels.listEmployees',
	),
	'contractLevels.saveMany': deputySchemaEntry('contractLevels.saveMany'),
	'contractLevels.update': deputySchemaEntry('contractLevels.update'),
	'customFields.list': deputySchemaEntry('customFields.list'),
	'customFields.listByRecordType': deputySchemaEntry(
		'customFields.listByRecordType',
	),
	'embeddedReports.copyWorkbook': deputySchemaEntry(
		'embeddedReports.copyWorkbook',
	),
	'embeddedReports.createWorkbook': deputySchemaEntry(
		'embeddedReports.createWorkbook',
	),
	'embeddedReports.deleteWorkbook': deputySchemaEntry(
		'embeddedReports.deleteWorkbook',
	),
	'embeddedReports.generateEmbedUrl': deputySchemaEntry(
		'embeddedReports.generateEmbedUrl',
	),
	'embeddedReports.list': deputySchemaEntry('embeddedReports.list'),
	'embeddedReports.listClassicReports': deputySchemaEntry(
		'embeddedReports.listClassicReports',
	),
	'embeddedReports.listHomeFolderWorkbooks': deputySchemaEntry(
		'embeddedReports.listHomeFolderWorkbooks',
	),
	'embeddedReports.listSharedWith': deputySchemaEntry(
		'embeddedReports.listSharedWith',
	),
	'embeddedReports.listSharedWithMe': deputySchemaEntry(
		'embeddedReports.listSharedWithMe',
	),
	'embeddedReports.listUsersByPermission': deputySchemaEntry(
		'embeddedReports.listUsersByPermission',
	),
	'embeddedReports.removeSharedAccess': deputySchemaEntry(
		'embeddedReports.removeSharedAccess',
	),
	'embeddedReports.renameWorkbook': deputySchemaEntry(
		'embeddedReports.renameWorkbook',
	),
	'embeddedReports.shareWorkbook': deputySchemaEntry(
		'embeddedReports.shareWorkbook',
	),
	'employeeAgreements.delete': deputySchemaEntry('employeeAgreements.delete'),
	'employeeAgreements.get': deputySchemaEntry('employeeAgreements.get'),
	'employeeAgreements.list': deputySchemaEntry('employeeAgreements.list'),
	'employeeOnboarding.countRemainingPromoUsages': deputySchemaEntry(
		'employeeOnboarding.countRemainingPromoUsages',
	),
	'employeeOnboarding.listStatus': deputySchemaEntry(
		'employeeOnboarding.listStatus',
	),
	'employeeOnboarding.listUpdatedBetween': deputySchemaEntry(
		'employeeOnboarding.listUpdatedBetween',
	),
	'employeeProfiles.get': deputySchemaEntry('employeeProfiles.get'),
	'employeeProfiles.list': deputySchemaEntry('employeeProfiles.list'),
	'employeeProfiles.listByIds': deputySchemaEntry('employeeProfiles.listByIds'),
	'employeeProfiles.listHistory': deputySchemaEntry(
		'employeeProfiles.listHistory',
	),
	'employeeSentiment.getLocationSummary': deputySchemaEntry(
		'employeeSentiment.getLocationSummary',
	),
	'employeeSentiment.getLocationWeeklySummary': deputySchemaEntry(
		'employeeSentiment.getLocationWeeklySummary',
	),
	'employeeSentiment.getSettings': deputySchemaEntry(
		'employeeSentiment.getSettings',
	),
	'employeeSentiment.getSummary': deputySchemaEntry(
		'employeeSentiment.getSummary',
	),
	'employeeSentiment.getWeeklySummary': deputySchemaEntry(
		'employeeSentiment.getWeeklySummary',
	),
	'employees.create': deputySchemaEntry('employees.create'),
	'employees.createMany': deputySchemaEntry('employees.createMany'),
	'employees.get': deputySchemaEntry('employees.get'),
	'employees.getStandardDayHours': deputySchemaEntry(
		'employees.getStandardDayHours',
	),
	'employees.list': deputySchemaEntry('employees.list'),
	'employees.listPreferences': deputySchemaEntry('employees.listPreferences'),
	'employees.update': deputySchemaEntry('employees.update'),
	'employees.updateMany': deputySchemaEntry('employees.updateMany'),
	'employees.validateEmails': deputySchemaEntry('employees.validateEmails'),
	'employmentConditions.get': deputySchemaEntry('employmentConditions.get'),
	'employmentConditions.list': deputySchemaEntry('employmentConditions.list'),
	'employmentContracts.create': deputySchemaEntry('employmentContracts.create'),
	'employmentContracts.delete': deputySchemaEntry('employmentContracts.delete'),
	'employmentContracts.get': deputySchemaEntry('employmentContracts.get'),
	'employmentContracts.list': deputySchemaEntry('employmentContracts.list'),
	'employmentContracts.update': deputySchemaEntry('employmentContracts.update'),
	'files.upload': deputySchemaEntry('files.upload'),
	'hr.performOnboardingAction': deputySchemaEntry('hr.performOnboardingAction'),
	'laborModelRules.copy': deputySchemaEntry('laborModelRules.copy'),
	'laborModelRules.create': deputySchemaEntry('laborModelRules.create'),
	'laborModelRules.delete': deputySchemaEntry('laborModelRules.delete'),
	'laborModelRules.deleteMany': deputySchemaEntry('laborModelRules.deleteMany'),
	'laborModelRules.list': deputySchemaEntry('laborModelRules.list'),
	'laborModelRules.listPendingJobs': deputySchemaEntry(
		'laborModelRules.listPendingJobs',
	),
	'laborModelRules.run': deputySchemaEntry('laborModelRules.run'),
	'laborModelRules.update': deputySchemaEntry('laborModelRules.update'),
	'leave.absences.validate': deputySchemaEntry('leave.absences.validate'),
	'leave.accruals.previewAgreedHoursRecalculation': deputySchemaEntry(
		'leave.accruals.previewAgreedHoursRecalculation',
	),
	'leave.auditLog.list': deputySchemaEntry('leave.auditLog.list'),
	'leave.balances.create': deputySchemaEntry('leave.balances.create'),
	'leave.balances.get': deputySchemaEntry('leave.balances.get'),
	'leave.balances.listForEmployee': deputySchemaEntry(
		'leave.balances.listForEmployee',
	),
	'leave.concurrentCap.get': deputySchemaEntry('leave.concurrentCap.get'),
	'leave.config.get': deputySchemaEntry('leave.config.get'),
	'leave.config.update': deputySchemaEntry('leave.config.update'),
	'leave.entitlements.listEmployeesForRule': deputySchemaEntry(
		'leave.entitlements.listEmployeesForRule',
	),
	'leave.entitlements.listForEmployee': deputySchemaEntry(
		'leave.entitlements.listForEmployee',
	),
	'leave.locationSettings.get': deputySchemaEntry('leave.locationSettings.get'),
	'leave.nonWorkingDays.list': deputySchemaEntry('leave.nonWorkingDays.list'),
	'leave.payRules.countOvertime': deputySchemaEntry(
		'leave.payRules.countOvertime',
	),
	'leave.requests.create': deputySchemaEntry('leave.requests.create'),
	'leave.requests.delete': deputySchemaEntry('leave.requests.delete'),
	'leave.requests.get': deputySchemaEntry('leave.requests.get'),
	'leave.requests.list': deputySchemaEntry('leave.requests.list'),
	'leave.requests.listUpcoming': deputySchemaEntry(
		'leave.requests.listUpcoming',
	),
	'leave.requests.update': deputySchemaEntry('leave.requests.update'),
	'leave.requests.updateExternalId': deputySchemaEntry(
		'leave.requests.updateExternalId',
	),
	'leave.rules.listToil': deputySchemaEntry('leave.rules.listToil'),
	'locations.fetchSettingValues': deputySchemaEntry(
		'locations.fetchSettingValues',
	),
	'locations.fetchSettings': deputySchemaEntry('locations.fetchSettings'),
	'locations.get': deputySchemaEntry('locations.get'),
	'locations.list': deputySchemaEntry('locations.list'),
	'locations.unarchive': deputySchemaEntry('locations.unarchive'),
	'locations.updateAddress': deputySchemaEntry('locations.updateAddress'),
	'locations.updateBusinessNumber': deputySchemaEntry(
		'locations.updateBusinessNumber',
	),
	'me.getIncomingShiftOffer': deputySchemaEntry('me.getIncomingShiftOffer'),
	'me.listAlsoWorking': deputySchemaEntry('me.listAlsoWorking'),
	'me.listPendingSwaps': deputySchemaEntry('me.listPendingSwaps'),
	'metrics.delete': deputySchemaEntry('metrics.delete'),
	'metrics.download': deputySchemaEntry('metrics.download'),
	'metrics.getBudgetStatus': deputySchemaEntry('metrics.getBudgetStatus'),
	'metrics.getRaw': deputySchemaEntry('metrics.getRaw'),
	'metrics.upsert': deputySchemaEntry('metrics.upsert'),
	'metrics.upsertMany': deputySchemaEntry('metrics.upsertMany'),
	'my.leave.list': deputySchemaEntry('my.leave.list'),
	'my.locations.get': deputySchemaEntry('my.locations.get'),
	'my.locations.list': deputySchemaEntry('my.locations.list'),
	'my.rosters.listUpcoming': deputySchemaEntry('my.rosters.listUpcoming'),
	'my.tasks.list': deputySchemaEntry('my.tasks.list'),
	'my.timesheets.list': deputySchemaEntry('my.timesheets.list'),
	'my.unavailability.list': deputySchemaEntry('my.unavailability.list'),
	'payCalendars.assignEmployees': deputySchemaEntry(
		'payCalendars.assignEmployees',
	),
	'payCalendars.create': deputySchemaEntry('payCalendars.create'),
	'payCalendars.deactivate': deputySchemaEntry('payCalendars.deactivate'),
	'payCalendars.get': deputySchemaEntry('payCalendars.get'),
	'payCalendars.list': deputySchemaEntry('payCalendars.list'),
	'payCalendars.listEmployees': deputySchemaEntry('payCalendars.listEmployees'),
	'payCalendars.listPayPeriods': deputySchemaEntry(
		'payCalendars.listPayPeriods',
	),
	'payCalendars.searchEmployees': deputySchemaEntry(
		'payCalendars.searchEmployees',
	),
	'payCalendars.update': deputySchemaEntry('payCalendars.update'),
	'payComparison.cancelReports': deputySchemaEntry(
		'payComparison.cancelReports',
	),
	'payComparison.deleteReports': deputySchemaEntry(
		'payComparison.deleteReports',
	),
	'payComparison.downloadReport': deputySchemaEntry(
		'payComparison.downloadReport',
	),
	'payComparison.listEmployees': deputySchemaEntry(
		'payComparison.listEmployees',
	),
	'payComparison.listReports': deputySchemaEntry('payComparison.listReports'),
	'payComparison.resubmitReports': deputySchemaEntry(
		'payComparison.resubmitReports',
	),
	'payComparison.submitReport': deputySchemaEntry('payComparison.submitReport'),
	'payroll.listAwardsLibrary': deputySchemaEntry('payroll.listAwardsLibrary'),
	'payrollExportTemplates.create': deputySchemaEntry(
		'payrollExportTemplates.create',
	),
	'payrollExportTemplates.delete': deputySchemaEntry(
		'payrollExportTemplates.delete',
	),
	'payrollExportTemplates.get': deputySchemaEntry('payrollExportTemplates.get'),
	'payrollExportTemplates.list': deputySchemaEntry(
		'payrollExportTemplates.list',
	),
	'payrollExportTemplates.update': deputySchemaEntry(
		'payrollExportTemplates.update',
	),
	'people.listCompanies': deputySchemaEntry('people.listCompanies'),
	'people.listContracts': deputySchemaEntry('people.listContracts'),
	'permissions.list': deputySchemaEntry('permissions.list'),
	'permissions.listEmployeesWithPrivilege': deputySchemaEntry(
		'permissions.listEmployeesWithPrivilege',
	),
	'permissions.listUsersWithPrivilege': deputySchemaEntry(
		'permissions.listUsersWithPrivilege',
	),
	'reactions.create': deputySchemaEntry('reactions.create'),
	'reactions.delete': deputySchemaEntry('reactions.delete'),
	'reports.create': deputySchemaEntry('reports.create'),
	'reports.exportScheduleVariance': deputySchemaEntry(
		'reports.exportScheduleVariance',
	),
	'reports.getUrl': deputySchemaEntry('reports.getUrl'),
	'reports.list': deputySchemaEntry('reports.list'),
	'resource.address.addComment': deputySchemaEntry(
		'resource.address.addComment',
	),
	'resource.address.bulkUpsert': deputySchemaEntry(
		'resource.address.bulkUpsert',
	),
	'resource.address.create': deputySchemaEntry('resource.address.create'),
	'resource.address.createOrReplace': deputySchemaEntry(
		'resource.address.createOrReplace',
	),
	'resource.address.delete': deputySchemaEntry('resource.address.delete'),
	'resource.address.deleteComment': deputySchemaEntry(
		'resource.address.deleteComment',
	),
	'resource.address.get': deputySchemaEntry('resource.address.get'),
	'resource.address.getAsOf': deputySchemaEntry('resource.address.getAsOf'),
	'resource.address.getFieldInfo': deputySchemaEntry(
		'resource.address.getFieldInfo',
	),
	'resource.address.list': deputySchemaEntry('resource.address.list'),
	'resource.address.listComments': deputySchemaEntry(
		'resource.address.listComments',
	),
	'resource.address.listHistory': deputySchemaEntry(
		'resource.address.listHistory',
	),
	'resource.address.predict': deputySchemaEntry('resource.address.predict'),
	'resource.address.replace': deputySchemaEntry('resource.address.replace'),
	'resource.address.search': deputySchemaEntry('resource.address.search'),
	'resource.address.update': deputySchemaEntry('resource.address.update'),
	'resource.category.addComment': deputySchemaEntry(
		'resource.category.addComment',
	),
	'resource.category.deleteComment': deputySchemaEntry(
		'resource.category.deleteComment',
	),
	'resource.category.get': deputySchemaEntry('resource.category.get'),
	'resource.category.getAsOf': deputySchemaEntry('resource.category.getAsOf'),
	'resource.category.getFieldInfo': deputySchemaEntry(
		'resource.category.getFieldInfo',
	),
	'resource.category.list': deputySchemaEntry('resource.category.list'),
	'resource.category.listComments': deputySchemaEntry(
		'resource.category.listComments',
	),
	'resource.category.listHistory': deputySchemaEntry(
		'resource.category.listHistory',
	),
	'resource.category.predict': deputySchemaEntry('resource.category.predict'),
	'resource.category.search': deputySchemaEntry('resource.category.search'),
	'resource.comment.addComment': deputySchemaEntry(
		'resource.comment.addComment',
	),
	'resource.comment.deleteComment': deputySchemaEntry(
		'resource.comment.deleteComment',
	),
	'resource.comment.get': deputySchemaEntry('resource.comment.get'),
	'resource.comment.getAsOf': deputySchemaEntry('resource.comment.getAsOf'),
	'resource.comment.getFieldInfo': deputySchemaEntry(
		'resource.comment.getFieldInfo',
	),
	'resource.comment.list': deputySchemaEntry('resource.comment.list'),
	'resource.comment.listComments': deputySchemaEntry(
		'resource.comment.listComments',
	),
	'resource.comment.listHistory': deputySchemaEntry(
		'resource.comment.listHistory',
	),
	'resource.comment.predict': deputySchemaEntry('resource.comment.predict'),
	'resource.comment.search': deputySchemaEntry('resource.comment.search'),
	'resource.company.addComment': deputySchemaEntry(
		'resource.company.addComment',
	),
	'resource.company.deleteComment': deputySchemaEntry(
		'resource.company.deleteComment',
	),
	'resource.company.get': deputySchemaEntry('resource.company.get'),
	'resource.company.getAsOf': deputySchemaEntry('resource.company.getAsOf'),
	'resource.company.getFieldInfo': deputySchemaEntry(
		'resource.company.getFieldInfo',
	),
	'resource.company.list': deputySchemaEntry('resource.company.list'),
	'resource.company.listComments': deputySchemaEntry(
		'resource.company.listComments',
	),
	'resource.company.listHistory': deputySchemaEntry(
		'resource.company.listHistory',
	),
	'resource.company.predict': deputySchemaEntry('resource.company.predict'),
	'resource.company.search': deputySchemaEntry('resource.company.search'),
	'resource.companyPeriod.addComment': deputySchemaEntry(
		'resource.companyPeriod.addComment',
	),
	'resource.companyPeriod.deleteComment': deputySchemaEntry(
		'resource.companyPeriod.deleteComment',
	),
	'resource.companyPeriod.get': deputySchemaEntry('resource.companyPeriod.get'),
	'resource.companyPeriod.getAsOf': deputySchemaEntry(
		'resource.companyPeriod.getAsOf',
	),
	'resource.companyPeriod.getFieldInfo': deputySchemaEntry(
		'resource.companyPeriod.getFieldInfo',
	),
	'resource.companyPeriod.list': deputySchemaEntry(
		'resource.companyPeriod.list',
	),
	'resource.companyPeriod.listComments': deputySchemaEntry(
		'resource.companyPeriod.listComments',
	),
	'resource.companyPeriod.listHistory': deputySchemaEntry(
		'resource.companyPeriod.listHistory',
	),
	'resource.companyPeriod.predict': deputySchemaEntry(
		'resource.companyPeriod.predict',
	),
	'resource.companyPeriod.search': deputySchemaEntry(
		'resource.companyPeriod.search',
	),
	'resource.contact.addComment': deputySchemaEntry(
		'resource.contact.addComment',
	),
	'resource.contact.bulkUpsert': deputySchemaEntry(
		'resource.contact.bulkUpsert',
	),
	'resource.contact.create': deputySchemaEntry('resource.contact.create'),
	'resource.contact.createOrReplace': deputySchemaEntry(
		'resource.contact.createOrReplace',
	),
	'resource.contact.delete': deputySchemaEntry('resource.contact.delete'),
	'resource.contact.deleteComment': deputySchemaEntry(
		'resource.contact.deleteComment',
	),
	'resource.contact.get': deputySchemaEntry('resource.contact.get'),
	'resource.contact.getAsOf': deputySchemaEntry('resource.contact.getAsOf'),
	'resource.contact.getFieldInfo': deputySchemaEntry(
		'resource.contact.getFieldInfo',
	),
	'resource.contact.list': deputySchemaEntry('resource.contact.list'),
	'resource.contact.listComments': deputySchemaEntry(
		'resource.contact.listComments',
	),
	'resource.contact.listHistory': deputySchemaEntry(
		'resource.contact.listHistory',
	),
	'resource.contact.predict': deputySchemaEntry('resource.contact.predict'),
	'resource.contact.replace': deputySchemaEntry('resource.contact.replace'),
	'resource.contact.search': deputySchemaEntry('resource.contact.search'),
	'resource.contact.update': deputySchemaEntry('resource.contact.update'),
	'resource.country.addComment': deputySchemaEntry(
		'resource.country.addComment',
	),
	'resource.country.deleteComment': deputySchemaEntry(
		'resource.country.deleteComment',
	),
	'resource.country.get': deputySchemaEntry('resource.country.get'),
	'resource.country.getAsOf': deputySchemaEntry('resource.country.getAsOf'),
	'resource.country.getFieldInfo': deputySchemaEntry(
		'resource.country.getFieldInfo',
	),
	'resource.country.list': deputySchemaEntry('resource.country.list'),
	'resource.country.listComments': deputySchemaEntry(
		'resource.country.listComments',
	),
	'resource.country.listHistory': deputySchemaEntry(
		'resource.country.listHistory',
	),
	'resource.country.predict': deputySchemaEntry('resource.country.predict'),
	'resource.country.search': deputySchemaEntry('resource.country.search'),
	'resource.customAppData.addComment': deputySchemaEntry(
		'resource.customAppData.addComment',
	),
	'resource.customAppData.deleteComment': deputySchemaEntry(
		'resource.customAppData.deleteComment',
	),
	'resource.customAppData.get': deputySchemaEntry('resource.customAppData.get'),
	'resource.customAppData.getAsOf': deputySchemaEntry(
		'resource.customAppData.getAsOf',
	),
	'resource.customAppData.getFieldInfo': deputySchemaEntry(
		'resource.customAppData.getFieldInfo',
	),
	'resource.customAppData.list': deputySchemaEntry(
		'resource.customAppData.list',
	),
	'resource.customAppData.listComments': deputySchemaEntry(
		'resource.customAppData.listComments',
	),
	'resource.customAppData.listHistory': deputySchemaEntry(
		'resource.customAppData.listHistory',
	),
	'resource.customAppData.predict': deputySchemaEntry(
		'resource.customAppData.predict',
	),
	'resource.customAppData.search': deputySchemaEntry(
		'resource.customAppData.search',
	),
	'resource.customField.addComment': deputySchemaEntry(
		'resource.customField.addComment',
	),
	'resource.customField.bulkUpsert': deputySchemaEntry(
		'resource.customField.bulkUpsert',
	),
	'resource.customField.create': deputySchemaEntry(
		'resource.customField.create',
	),
	'resource.customField.createOrReplace': deputySchemaEntry(
		'resource.customField.createOrReplace',
	),
	'resource.customField.delete': deputySchemaEntry(
		'resource.customField.delete',
	),
	'resource.customField.deleteComment': deputySchemaEntry(
		'resource.customField.deleteComment',
	),
	'resource.customField.get': deputySchemaEntry('resource.customField.get'),
	'resource.customField.getAsOf': deputySchemaEntry(
		'resource.customField.getAsOf',
	),
	'resource.customField.getFieldInfo': deputySchemaEntry(
		'resource.customField.getFieldInfo',
	),
	'resource.customField.list': deputySchemaEntry('resource.customField.list'),
	'resource.customField.listComments': deputySchemaEntry(
		'resource.customField.listComments',
	),
	'resource.customField.listHistory': deputySchemaEntry(
		'resource.customField.listHistory',
	),
	'resource.customField.predict': deputySchemaEntry(
		'resource.customField.predict',
	),
	'resource.customField.replace': deputySchemaEntry(
		'resource.customField.replace',
	),
	'resource.customField.search': deputySchemaEntry(
		'resource.customField.search',
	),
	'resource.customField.update': deputySchemaEntry(
		'resource.customField.update',
	),
	'resource.customFieldData.addComment': deputySchemaEntry(
		'resource.customFieldData.addComment',
	),
	'resource.customFieldData.bulkUpsert': deputySchemaEntry(
		'resource.customFieldData.bulkUpsert',
	),
	'resource.customFieldData.create': deputySchemaEntry(
		'resource.customFieldData.create',
	),
	'resource.customFieldData.createOrReplace': deputySchemaEntry(
		'resource.customFieldData.createOrReplace',
	),
	'resource.customFieldData.delete': deputySchemaEntry(
		'resource.customFieldData.delete',
	),
	'resource.customFieldData.deleteComment': deputySchemaEntry(
		'resource.customFieldData.deleteComment',
	),
	'resource.customFieldData.get': deputySchemaEntry(
		'resource.customFieldData.get',
	),
	'resource.customFieldData.getAsOf': deputySchemaEntry(
		'resource.customFieldData.getAsOf',
	),
	'resource.customFieldData.getFieldInfo': deputySchemaEntry(
		'resource.customFieldData.getFieldInfo',
	),
	'resource.customFieldData.list': deputySchemaEntry(
		'resource.customFieldData.list',
	),
	'resource.customFieldData.listComments': deputySchemaEntry(
		'resource.customFieldData.listComments',
	),
	'resource.customFieldData.listHistory': deputySchemaEntry(
		'resource.customFieldData.listHistory',
	),
	'resource.customFieldData.predict': deputySchemaEntry(
		'resource.customFieldData.predict',
	),
	'resource.customFieldData.replace': deputySchemaEntry(
		'resource.customFieldData.replace',
	),
	'resource.customFieldData.search': deputySchemaEntry(
		'resource.customFieldData.search',
	),
	'resource.customFieldData.update': deputySchemaEntry(
		'resource.customFieldData.update',
	),
	'resource.employee.addComment': deputySchemaEntry(
		'resource.employee.addComment',
	),
	'resource.employee.bulkUpsert': deputySchemaEntry(
		'resource.employee.bulkUpsert',
	),
	'resource.employee.create': deputySchemaEntry('resource.employee.create'),
	'resource.employee.createOrReplace': deputySchemaEntry(
		'resource.employee.createOrReplace',
	),
	'resource.employee.delete': deputySchemaEntry('resource.employee.delete'),
	'resource.employee.deleteComment': deputySchemaEntry(
		'resource.employee.deleteComment',
	),
	'resource.employee.get': deputySchemaEntry('resource.employee.get'),
	'resource.employee.getAsOf': deputySchemaEntry('resource.employee.getAsOf'),
	'resource.employee.getFieldInfo': deputySchemaEntry(
		'resource.employee.getFieldInfo',
	),
	'resource.employee.list': deputySchemaEntry('resource.employee.list'),
	'resource.employee.listComments': deputySchemaEntry(
		'resource.employee.listComments',
	),
	'resource.employee.listHistory': deputySchemaEntry(
		'resource.employee.listHistory',
	),
	'resource.employee.predict': deputySchemaEntry('resource.employee.predict'),
	'resource.employee.replace': deputySchemaEntry('resource.employee.replace'),
	'resource.employee.search': deputySchemaEntry('resource.employee.search'),
	'resource.employee.update': deputySchemaEntry('resource.employee.update'),
	'resource.employeeAgreement.addComment': deputySchemaEntry(
		'resource.employeeAgreement.addComment',
	),
	'resource.employeeAgreement.bulkUpsert': deputySchemaEntry(
		'resource.employeeAgreement.bulkUpsert',
	),
	'resource.employeeAgreement.create': deputySchemaEntry(
		'resource.employeeAgreement.create',
	),
	'resource.employeeAgreement.createOrReplace': deputySchemaEntry(
		'resource.employeeAgreement.createOrReplace',
	),
	'resource.employeeAgreement.delete': deputySchemaEntry(
		'resource.employeeAgreement.delete',
	),
	'resource.employeeAgreement.deleteComment': deputySchemaEntry(
		'resource.employeeAgreement.deleteComment',
	),
	'resource.employeeAgreement.get': deputySchemaEntry(
		'resource.employeeAgreement.get',
	),
	'resource.employeeAgreement.getAsOf': deputySchemaEntry(
		'resource.employeeAgreement.getAsOf',
	),
	'resource.employeeAgreement.getFieldInfo': deputySchemaEntry(
		'resource.employeeAgreement.getFieldInfo',
	),
	'resource.employeeAgreement.list': deputySchemaEntry(
		'resource.employeeAgreement.list',
	),
	'resource.employeeAgreement.listComments': deputySchemaEntry(
		'resource.employeeAgreement.listComments',
	),
	'resource.employeeAgreement.listHistory': deputySchemaEntry(
		'resource.employeeAgreement.listHistory',
	),
	'resource.employeeAgreement.predict': deputySchemaEntry(
		'resource.employeeAgreement.predict',
	),
	'resource.employeeAgreement.replace': deputySchemaEntry(
		'resource.employeeAgreement.replace',
	),
	'resource.employeeAgreement.search': deputySchemaEntry(
		'resource.employeeAgreement.search',
	),
	'resource.employeeAgreement.update': deputySchemaEntry(
		'resource.employeeAgreement.update',
	),
	'resource.employeeAgreementAreaRate.addComment': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.addComment',
	),
	'resource.employeeAgreementAreaRate.deleteComment': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.deleteComment',
	),
	'resource.employeeAgreementAreaRate.get': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.get',
	),
	'resource.employeeAgreementAreaRate.getAsOf': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.getAsOf',
	),
	'resource.employeeAgreementAreaRate.getFieldInfo': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.getFieldInfo',
	),
	'resource.employeeAgreementAreaRate.list': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.list',
	),
	'resource.employeeAgreementAreaRate.listComments': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.listComments',
	),
	'resource.employeeAgreementAreaRate.listHistory': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.listHistory',
	),
	'resource.employeeAgreementAreaRate.predict': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.predict',
	),
	'resource.employeeAgreementAreaRate.search': deputySchemaEntry(
		'resource.employeeAgreementAreaRate.search',
	),
	'resource.employeeAgreementHistory.addComment': deputySchemaEntry(
		'resource.employeeAgreementHistory.addComment',
	),
	'resource.employeeAgreementHistory.deleteComment': deputySchemaEntry(
		'resource.employeeAgreementHistory.deleteComment',
	),
	'resource.employeeAgreementHistory.get': deputySchemaEntry(
		'resource.employeeAgreementHistory.get',
	),
	'resource.employeeAgreementHistory.getAsOf': deputySchemaEntry(
		'resource.employeeAgreementHistory.getAsOf',
	),
	'resource.employeeAgreementHistory.getFieldInfo': deputySchemaEntry(
		'resource.employeeAgreementHistory.getFieldInfo',
	),
	'resource.employeeAgreementHistory.list': deputySchemaEntry(
		'resource.employeeAgreementHistory.list',
	),
	'resource.employeeAgreementHistory.listComments': deputySchemaEntry(
		'resource.employeeAgreementHistory.listComments',
	),
	'resource.employeeAgreementHistory.listHistory': deputySchemaEntry(
		'resource.employeeAgreementHistory.listHistory',
	),
	'resource.employeeAgreementHistory.predict': deputySchemaEntry(
		'resource.employeeAgreementHistory.predict',
	),
	'resource.employeeAgreementHistory.search': deputySchemaEntry(
		'resource.employeeAgreementHistory.search',
	),
	'resource.employeeAppraisal.addComment': deputySchemaEntry(
		'resource.employeeAppraisal.addComment',
	),
	'resource.employeeAppraisal.bulkUpsert': deputySchemaEntry(
		'resource.employeeAppraisal.bulkUpsert',
	),
	'resource.employeeAppraisal.create': deputySchemaEntry(
		'resource.employeeAppraisal.create',
	),
	'resource.employeeAppraisal.createOrReplace': deputySchemaEntry(
		'resource.employeeAppraisal.createOrReplace',
	),
	'resource.employeeAppraisal.delete': deputySchemaEntry(
		'resource.employeeAppraisal.delete',
	),
	'resource.employeeAppraisal.deleteComment': deputySchemaEntry(
		'resource.employeeAppraisal.deleteComment',
	),
	'resource.employeeAppraisal.get': deputySchemaEntry(
		'resource.employeeAppraisal.get',
	),
	'resource.employeeAppraisal.getAsOf': deputySchemaEntry(
		'resource.employeeAppraisal.getAsOf',
	),
	'resource.employeeAppraisal.getFieldInfo': deputySchemaEntry(
		'resource.employeeAppraisal.getFieldInfo',
	),
	'resource.employeeAppraisal.list': deputySchemaEntry(
		'resource.employeeAppraisal.list',
	),
	'resource.employeeAppraisal.listComments': deputySchemaEntry(
		'resource.employeeAppraisal.listComments',
	),
	'resource.employeeAppraisal.listHistory': deputySchemaEntry(
		'resource.employeeAppraisal.listHistory',
	),
	'resource.employeeAppraisal.predict': deputySchemaEntry(
		'resource.employeeAppraisal.predict',
	),
	'resource.employeeAppraisal.replace': deputySchemaEntry(
		'resource.employeeAppraisal.replace',
	),
	'resource.employeeAppraisal.search': deputySchemaEntry(
		'resource.employeeAppraisal.search',
	),
	'resource.employeeAppraisal.update': deputySchemaEntry(
		'resource.employeeAppraisal.update',
	),
	'resource.employeeAvailability.addComment': deputySchemaEntry(
		'resource.employeeAvailability.addComment',
	),
	'resource.employeeAvailability.bulkUpsert': deputySchemaEntry(
		'resource.employeeAvailability.bulkUpsert',
	),
	'resource.employeeAvailability.create': deputySchemaEntry(
		'resource.employeeAvailability.create',
	),
	'resource.employeeAvailability.createOrReplace': deputySchemaEntry(
		'resource.employeeAvailability.createOrReplace',
	),
	'resource.employeeAvailability.delete': deputySchemaEntry(
		'resource.employeeAvailability.delete',
	),
	'resource.employeeAvailability.deleteComment': deputySchemaEntry(
		'resource.employeeAvailability.deleteComment',
	),
	'resource.employeeAvailability.get': deputySchemaEntry(
		'resource.employeeAvailability.get',
	),
	'resource.employeeAvailability.getAsOf': deputySchemaEntry(
		'resource.employeeAvailability.getAsOf',
	),
	'resource.employeeAvailability.getFieldInfo': deputySchemaEntry(
		'resource.employeeAvailability.getFieldInfo',
	),
	'resource.employeeAvailability.list': deputySchemaEntry(
		'resource.employeeAvailability.list',
	),
	'resource.employeeAvailability.listComments': deputySchemaEntry(
		'resource.employeeAvailability.listComments',
	),
	'resource.employeeAvailability.listHistory': deputySchemaEntry(
		'resource.employeeAvailability.listHistory',
	),
	'resource.employeeAvailability.predict': deputySchemaEntry(
		'resource.employeeAvailability.predict',
	),
	'resource.employeeAvailability.replace': deputySchemaEntry(
		'resource.employeeAvailability.replace',
	),
	'resource.employeeAvailability.search': deputySchemaEntry(
		'resource.employeeAvailability.search',
	),
	'resource.employeeAvailability.update': deputySchemaEntry(
		'resource.employeeAvailability.update',
	),
	'resource.employeeContractedHours.addComment': deputySchemaEntry(
		'resource.employeeContractedHours.addComment',
	),
	'resource.employeeContractedHours.bulkUpsert': deputySchemaEntry(
		'resource.employeeContractedHours.bulkUpsert',
	),
	'resource.employeeContractedHours.create': deputySchemaEntry(
		'resource.employeeContractedHours.create',
	),
	'resource.employeeContractedHours.createOrReplace': deputySchemaEntry(
		'resource.employeeContractedHours.createOrReplace',
	),
	'resource.employeeContractedHours.delete': deputySchemaEntry(
		'resource.employeeContractedHours.delete',
	),
	'resource.employeeContractedHours.deleteComment': deputySchemaEntry(
		'resource.employeeContractedHours.deleteComment',
	),
	'resource.employeeContractedHours.get': deputySchemaEntry(
		'resource.employeeContractedHours.get',
	),
	'resource.employeeContractedHours.getAsOf': deputySchemaEntry(
		'resource.employeeContractedHours.getAsOf',
	),
	'resource.employeeContractedHours.getFieldInfo': deputySchemaEntry(
		'resource.employeeContractedHours.getFieldInfo',
	),
	'resource.employeeContractedHours.list': deputySchemaEntry(
		'resource.employeeContractedHours.list',
	),
	'resource.employeeContractedHours.listComments': deputySchemaEntry(
		'resource.employeeContractedHours.listComments',
	),
	'resource.employeeContractedHours.listHistory': deputySchemaEntry(
		'resource.employeeContractedHours.listHistory',
	),
	'resource.employeeContractedHours.predict': deputySchemaEntry(
		'resource.employeeContractedHours.predict',
	),
	'resource.employeeContractedHours.replace': deputySchemaEntry(
		'resource.employeeContractedHours.replace',
	),
	'resource.employeeContractedHours.search': deputySchemaEntry(
		'resource.employeeContractedHours.search',
	),
	'resource.employeeContractedHours.update': deputySchemaEntry(
		'resource.employeeContractedHours.update',
	),
	'resource.employeeContractedHoursShift.addComment': deputySchemaEntry(
		'resource.employeeContractedHoursShift.addComment',
	),
	'resource.employeeContractedHoursShift.bulkUpsert': deputySchemaEntry(
		'resource.employeeContractedHoursShift.bulkUpsert',
	),
	'resource.employeeContractedHoursShift.create': deputySchemaEntry(
		'resource.employeeContractedHoursShift.create',
	),
	'resource.employeeContractedHoursShift.createOrReplace': deputySchemaEntry(
		'resource.employeeContractedHoursShift.createOrReplace',
	),
	'resource.employeeContractedHoursShift.delete': deputySchemaEntry(
		'resource.employeeContractedHoursShift.delete',
	),
	'resource.employeeContractedHoursShift.deleteComment': deputySchemaEntry(
		'resource.employeeContractedHoursShift.deleteComment',
	),
	'resource.employeeContractedHoursShift.get': deputySchemaEntry(
		'resource.employeeContractedHoursShift.get',
	),
	'resource.employeeContractedHoursShift.getAsOf': deputySchemaEntry(
		'resource.employeeContractedHoursShift.getAsOf',
	),
	'resource.employeeContractedHoursShift.getFieldInfo': deputySchemaEntry(
		'resource.employeeContractedHoursShift.getFieldInfo',
	),
	'resource.employeeContractedHoursShift.list': deputySchemaEntry(
		'resource.employeeContractedHoursShift.list',
	),
	'resource.employeeContractedHoursShift.listComments': deputySchemaEntry(
		'resource.employeeContractedHoursShift.listComments',
	),
	'resource.employeeContractedHoursShift.listHistory': deputySchemaEntry(
		'resource.employeeContractedHoursShift.listHistory',
	),
	'resource.employeeContractedHoursShift.predict': deputySchemaEntry(
		'resource.employeeContractedHoursShift.predict',
	),
	'resource.employeeContractedHoursShift.replace': deputySchemaEntry(
		'resource.employeeContractedHoursShift.replace',
	),
	'resource.employeeContractedHoursShift.search': deputySchemaEntry(
		'resource.employeeContractedHoursShift.search',
	),
	'resource.employeeContractedHoursShift.update': deputySchemaEntry(
		'resource.employeeContractedHoursShift.update',
	),
	'resource.employeeHistory.addComment': deputySchemaEntry(
		'resource.employeeHistory.addComment',
	),
	'resource.employeeHistory.deleteComment': deputySchemaEntry(
		'resource.employeeHistory.deleteComment',
	),
	'resource.employeeHistory.get': deputySchemaEntry(
		'resource.employeeHistory.get',
	),
	'resource.employeeHistory.getAsOf': deputySchemaEntry(
		'resource.employeeHistory.getAsOf',
	),
	'resource.employeeHistory.getFieldInfo': deputySchemaEntry(
		'resource.employeeHistory.getFieldInfo',
	),
	'resource.employeeHistory.list': deputySchemaEntry(
		'resource.employeeHistory.list',
	),
	'resource.employeeHistory.listComments': deputySchemaEntry(
		'resource.employeeHistory.listComments',
	),
	'resource.employeeHistory.listHistory': deputySchemaEntry(
		'resource.employeeHistory.listHistory',
	),
	'resource.employeeHistory.predict': deputySchemaEntry(
		'resource.employeeHistory.predict',
	),
	'resource.employeeHistory.search': deputySchemaEntry(
		'resource.employeeHistory.search',
	),
	'resource.employeePaycycle.addComment': deputySchemaEntry(
		'resource.employeePaycycle.addComment',
	),
	'resource.employeePaycycle.deleteComment': deputySchemaEntry(
		'resource.employeePaycycle.deleteComment',
	),
	'resource.employeePaycycle.get': deputySchemaEntry(
		'resource.employeePaycycle.get',
	),
	'resource.employeePaycycle.getAsOf': deputySchemaEntry(
		'resource.employeePaycycle.getAsOf',
	),
	'resource.employeePaycycle.getFieldInfo': deputySchemaEntry(
		'resource.employeePaycycle.getFieldInfo',
	),
	'resource.employeePaycycle.list': deputySchemaEntry(
		'resource.employeePaycycle.list',
	),
	'resource.employeePaycycle.listComments': deputySchemaEntry(
		'resource.employeePaycycle.listComments',
	),
	'resource.employeePaycycle.listHistory': deputySchemaEntry(
		'resource.employeePaycycle.listHistory',
	),
	'resource.employeePaycycle.predict': deputySchemaEntry(
		'resource.employeePaycycle.predict',
	),
	'resource.employeePaycycle.search': deputySchemaEntry(
		'resource.employeePaycycle.search',
	),
	'resource.employeePaycycleReturn.addComment': deputySchemaEntry(
		'resource.employeePaycycleReturn.addComment',
	),
	'resource.employeePaycycleReturn.bulkUpsert': deputySchemaEntry(
		'resource.employeePaycycleReturn.bulkUpsert',
	),
	'resource.employeePaycycleReturn.create': deputySchemaEntry(
		'resource.employeePaycycleReturn.create',
	),
	'resource.employeePaycycleReturn.createOrReplace': deputySchemaEntry(
		'resource.employeePaycycleReturn.createOrReplace',
	),
	'resource.employeePaycycleReturn.delete': deputySchemaEntry(
		'resource.employeePaycycleReturn.delete',
	),
	'resource.employeePaycycleReturn.deleteComment': deputySchemaEntry(
		'resource.employeePaycycleReturn.deleteComment',
	),
	'resource.employeePaycycleReturn.get': deputySchemaEntry(
		'resource.employeePaycycleReturn.get',
	),
	'resource.employeePaycycleReturn.getAsOf': deputySchemaEntry(
		'resource.employeePaycycleReturn.getAsOf',
	),
	'resource.employeePaycycleReturn.getFieldInfo': deputySchemaEntry(
		'resource.employeePaycycleReturn.getFieldInfo',
	),
	'resource.employeePaycycleReturn.list': deputySchemaEntry(
		'resource.employeePaycycleReturn.list',
	),
	'resource.employeePaycycleReturn.listComments': deputySchemaEntry(
		'resource.employeePaycycleReturn.listComments',
	),
	'resource.employeePaycycleReturn.listHistory': deputySchemaEntry(
		'resource.employeePaycycleReturn.listHistory',
	),
	'resource.employeePaycycleReturn.predict': deputySchemaEntry(
		'resource.employeePaycycleReturn.predict',
	),
	'resource.employeePaycycleReturn.replace': deputySchemaEntry(
		'resource.employeePaycycleReturn.replace',
	),
	'resource.employeePaycycleReturn.search': deputySchemaEntry(
		'resource.employeePaycycleReturn.search',
	),
	'resource.employeePaycycleReturn.update': deputySchemaEntry(
		'resource.employeePaycycleReturn.update',
	),
	'resource.employeeRole.addComment': deputySchemaEntry(
		'resource.employeeRole.addComment',
	),
	'resource.employeeRole.deleteComment': deputySchemaEntry(
		'resource.employeeRole.deleteComment',
	),
	'resource.employeeRole.get': deputySchemaEntry('resource.employeeRole.get'),
	'resource.employeeRole.getAsOf': deputySchemaEntry(
		'resource.employeeRole.getAsOf',
	),
	'resource.employeeRole.getFieldInfo': deputySchemaEntry(
		'resource.employeeRole.getFieldInfo',
	),
	'resource.employeeRole.list': deputySchemaEntry('resource.employeeRole.list'),
	'resource.employeeRole.listComments': deputySchemaEntry(
		'resource.employeeRole.listComments',
	),
	'resource.employeeRole.listHistory': deputySchemaEntry(
		'resource.employeeRole.listHistory',
	),
	'resource.employeeRole.predict': deputySchemaEntry(
		'resource.employeeRole.predict',
	),
	'resource.employeeRole.search': deputySchemaEntry(
		'resource.employeeRole.search',
	),
	'resource.employeeSalaryOpunitCosting.addComment': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.addComment',
	),
	'resource.employeeSalaryOpunitCosting.bulkUpsert': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.bulkUpsert',
	),
	'resource.employeeSalaryOpunitCosting.create': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.create',
	),
	'resource.employeeSalaryOpunitCosting.createOrReplace': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.createOrReplace',
	),
	'resource.employeeSalaryOpunitCosting.delete': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.delete',
	),
	'resource.employeeSalaryOpunitCosting.deleteComment': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.deleteComment',
	),
	'resource.employeeSalaryOpunitCosting.get': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.get',
	),
	'resource.employeeSalaryOpunitCosting.getAsOf': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.getAsOf',
	),
	'resource.employeeSalaryOpunitCosting.getFieldInfo': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.getFieldInfo',
	),
	'resource.employeeSalaryOpunitCosting.list': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.list',
	),
	'resource.employeeSalaryOpunitCosting.listComments': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.listComments',
	),
	'resource.employeeSalaryOpunitCosting.listHistory': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.listHistory',
	),
	'resource.employeeSalaryOpunitCosting.predict': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.predict',
	),
	'resource.employeeSalaryOpunitCosting.replace': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.replace',
	),
	'resource.employeeSalaryOpunitCosting.search': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.search',
	),
	'resource.employeeSalaryOpunitCosting.update': deputySchemaEntry(
		'resource.employeeSalaryOpunitCosting.update',
	),
	'resource.employeeWorkplace.addComment': deputySchemaEntry(
		'resource.employeeWorkplace.addComment',
	),
	'resource.employeeWorkplace.bulkUpsert': deputySchemaEntry(
		'resource.employeeWorkplace.bulkUpsert',
	),
	'resource.employeeWorkplace.create': deputySchemaEntry(
		'resource.employeeWorkplace.create',
	),
	'resource.employeeWorkplace.createOrReplace': deputySchemaEntry(
		'resource.employeeWorkplace.createOrReplace',
	),
	'resource.employeeWorkplace.delete': deputySchemaEntry(
		'resource.employeeWorkplace.delete',
	),
	'resource.employeeWorkplace.deleteComment': deputySchemaEntry(
		'resource.employeeWorkplace.deleteComment',
	),
	'resource.employeeWorkplace.get': deputySchemaEntry(
		'resource.employeeWorkplace.get',
	),
	'resource.employeeWorkplace.getAsOf': deputySchemaEntry(
		'resource.employeeWorkplace.getAsOf',
	),
	'resource.employeeWorkplace.getFieldInfo': deputySchemaEntry(
		'resource.employeeWorkplace.getFieldInfo',
	),
	'resource.employeeWorkplace.list': deputySchemaEntry(
		'resource.employeeWorkplace.list',
	),
	'resource.employeeWorkplace.listComments': deputySchemaEntry(
		'resource.employeeWorkplace.listComments',
	),
	'resource.employeeWorkplace.listHistory': deputySchemaEntry(
		'resource.employeeWorkplace.listHistory',
	),
	'resource.employeeWorkplace.predict': deputySchemaEntry(
		'resource.employeeWorkplace.predict',
	),
	'resource.employeeWorkplace.replace': deputySchemaEntry(
		'resource.employeeWorkplace.replace',
	),
	'resource.employeeWorkplace.search': deputySchemaEntry(
		'resource.employeeWorkplace.search',
	),
	'resource.employeeWorkplace.update': deputySchemaEntry(
		'resource.employeeWorkplace.update',
	),
	'resource.employmentCondition.addComment': deputySchemaEntry(
		'resource.employmentCondition.addComment',
	),
	'resource.employmentCondition.deleteComment': deputySchemaEntry(
		'resource.employmentCondition.deleteComment',
	),
	'resource.employmentCondition.get': deputySchemaEntry(
		'resource.employmentCondition.get',
	),
	'resource.employmentCondition.getAsOf': deputySchemaEntry(
		'resource.employmentCondition.getAsOf',
	),
	'resource.employmentCondition.getFieldInfo': deputySchemaEntry(
		'resource.employmentCondition.getFieldInfo',
	),
	'resource.employmentCondition.list': deputySchemaEntry(
		'resource.employmentCondition.list',
	),
	'resource.employmentCondition.listComments': deputySchemaEntry(
		'resource.employmentCondition.listComments',
	),
	'resource.employmentCondition.listHistory': deputySchemaEntry(
		'resource.employmentCondition.listHistory',
	),
	'resource.employmentCondition.predict': deputySchemaEntry(
		'resource.employmentCondition.predict',
	),
	'resource.employmentCondition.search': deputySchemaEntry(
		'resource.employmentCondition.search',
	),
	'resource.employmentContract.addComment': deputySchemaEntry(
		'resource.employmentContract.addComment',
	),
	'resource.employmentContract.bulkUpsert': deputySchemaEntry(
		'resource.employmentContract.bulkUpsert',
	),
	'resource.employmentContract.create': deputySchemaEntry(
		'resource.employmentContract.create',
	),
	'resource.employmentContract.createOrReplace': deputySchemaEntry(
		'resource.employmentContract.createOrReplace',
	),
	'resource.employmentContract.delete': deputySchemaEntry(
		'resource.employmentContract.delete',
	),
	'resource.employmentContract.deleteComment': deputySchemaEntry(
		'resource.employmentContract.deleteComment',
	),
	'resource.employmentContract.get': deputySchemaEntry(
		'resource.employmentContract.get',
	),
	'resource.employmentContract.getAsOf': deputySchemaEntry(
		'resource.employmentContract.getAsOf',
	),
	'resource.employmentContract.getFieldInfo': deputySchemaEntry(
		'resource.employmentContract.getFieldInfo',
	),
	'resource.employmentContract.list': deputySchemaEntry(
		'resource.employmentContract.list',
	),
	'resource.employmentContract.listComments': deputySchemaEntry(
		'resource.employmentContract.listComments',
	),
	'resource.employmentContract.listHistory': deputySchemaEntry(
		'resource.employmentContract.listHistory',
	),
	'resource.employmentContract.predict': deputySchemaEntry(
		'resource.employmentContract.predict',
	),
	'resource.employmentContract.replace': deputySchemaEntry(
		'resource.employmentContract.replace',
	),
	'resource.employmentContract.search': deputySchemaEntry(
		'resource.employmentContract.search',
	),
	'resource.employmentContract.update': deputySchemaEntry(
		'resource.employmentContract.update',
	),
	'resource.employmentContractConfig.addComment': deputySchemaEntry(
		'resource.employmentContractConfig.addComment',
	),
	'resource.employmentContractConfig.deleteComment': deputySchemaEntry(
		'resource.employmentContractConfig.deleteComment',
	),
	'resource.employmentContractConfig.get': deputySchemaEntry(
		'resource.employmentContractConfig.get',
	),
	'resource.employmentContractConfig.getAsOf': deputySchemaEntry(
		'resource.employmentContractConfig.getAsOf',
	),
	'resource.employmentContractConfig.getFieldInfo': deputySchemaEntry(
		'resource.employmentContractConfig.getFieldInfo',
	),
	'resource.employmentContractConfig.list': deputySchemaEntry(
		'resource.employmentContractConfig.list',
	),
	'resource.employmentContractConfig.listComments': deputySchemaEntry(
		'resource.employmentContractConfig.listComments',
	),
	'resource.employmentContractConfig.listHistory': deputySchemaEntry(
		'resource.employmentContractConfig.listHistory',
	),
	'resource.employmentContractConfig.predict': deputySchemaEntry(
		'resource.employmentContractConfig.predict',
	),
	'resource.employmentContractConfig.search': deputySchemaEntry(
		'resource.employmentContractConfig.search',
	),
	'resource.employmentContractLeaveRules.addComment': deputySchemaEntry(
		'resource.employmentContractLeaveRules.addComment',
	),
	'resource.employmentContractLeaveRules.bulkUpsert': deputySchemaEntry(
		'resource.employmentContractLeaveRules.bulkUpsert',
	),
	'resource.employmentContractLeaveRules.create': deputySchemaEntry(
		'resource.employmentContractLeaveRules.create',
	),
	'resource.employmentContractLeaveRules.createOrReplace': deputySchemaEntry(
		'resource.employmentContractLeaveRules.createOrReplace',
	),
	'resource.employmentContractLeaveRules.delete': deputySchemaEntry(
		'resource.employmentContractLeaveRules.delete',
	),
	'resource.employmentContractLeaveRules.deleteComment': deputySchemaEntry(
		'resource.employmentContractLeaveRules.deleteComment',
	),
	'resource.employmentContractLeaveRules.get': deputySchemaEntry(
		'resource.employmentContractLeaveRules.get',
	),
	'resource.employmentContractLeaveRules.getAsOf': deputySchemaEntry(
		'resource.employmentContractLeaveRules.getAsOf',
	),
	'resource.employmentContractLeaveRules.getFieldInfo': deputySchemaEntry(
		'resource.employmentContractLeaveRules.getFieldInfo',
	),
	'resource.employmentContractLeaveRules.list': deputySchemaEntry(
		'resource.employmentContractLeaveRules.list',
	),
	'resource.employmentContractLeaveRules.listComments': deputySchemaEntry(
		'resource.employmentContractLeaveRules.listComments',
	),
	'resource.employmentContractLeaveRules.listHistory': deputySchemaEntry(
		'resource.employmentContractLeaveRules.listHistory',
	),
	'resource.employmentContractLeaveRules.predict': deputySchemaEntry(
		'resource.employmentContractLeaveRules.predict',
	),
	'resource.employmentContractLeaveRules.replace': deputySchemaEntry(
		'resource.employmentContractLeaveRules.replace',
	),
	'resource.employmentContractLeaveRules.search': deputySchemaEntry(
		'resource.employmentContractLeaveRules.search',
	),
	'resource.employmentContractLeaveRules.update': deputySchemaEntry(
		'resource.employmentContractLeaveRules.update',
	),
	'resource.event.addComment': deputySchemaEntry('resource.event.addComment'),
	'resource.event.bulkUpsert': deputySchemaEntry('resource.event.bulkUpsert'),
	'resource.event.create': deputySchemaEntry('resource.event.create'),
	'resource.event.createOrReplace': deputySchemaEntry(
		'resource.event.createOrReplace',
	),
	'resource.event.delete': deputySchemaEntry('resource.event.delete'),
	'resource.event.deleteComment': deputySchemaEntry(
		'resource.event.deleteComment',
	),
	'resource.event.get': deputySchemaEntry('resource.event.get'),
	'resource.event.getAsOf': deputySchemaEntry('resource.event.getAsOf'),
	'resource.event.getFieldInfo': deputySchemaEntry(
		'resource.event.getFieldInfo',
	),
	'resource.event.list': deputySchemaEntry('resource.event.list'),
	'resource.event.listComments': deputySchemaEntry(
		'resource.event.listComments',
	),
	'resource.event.listHistory': deputySchemaEntry('resource.event.listHistory'),
	'resource.event.predict': deputySchemaEntry('resource.event.predict'),
	'resource.event.replace': deputySchemaEntry('resource.event.replace'),
	'resource.event.search': deputySchemaEntry('resource.event.search'),
	'resource.event.update': deputySchemaEntry('resource.event.update'),
	'resource.geo.addComment': deputySchemaEntry('resource.geo.addComment'),
	'resource.geo.deleteComment': deputySchemaEntry('resource.geo.deleteComment'),
	'resource.geo.get': deputySchemaEntry('resource.geo.get'),
	'resource.geo.getAsOf': deputySchemaEntry('resource.geo.getAsOf'),
	'resource.geo.getFieldInfo': deputySchemaEntry('resource.geo.getFieldInfo'),
	'resource.geo.list': deputySchemaEntry('resource.geo.list'),
	'resource.geo.listComments': deputySchemaEntry('resource.geo.listComments'),
	'resource.geo.listHistory': deputySchemaEntry('resource.geo.listHistory'),
	'resource.geo.predict': deputySchemaEntry('resource.geo.predict'),
	'resource.geo.search': deputySchemaEntry('resource.geo.search'),
	'resource.journal.addComment': deputySchemaEntry(
		'resource.journal.addComment',
	),
	'resource.journal.bulkUpsert': deputySchemaEntry(
		'resource.journal.bulkUpsert',
	),
	'resource.journal.create': deputySchemaEntry('resource.journal.create'),
	'resource.journal.createOrReplace': deputySchemaEntry(
		'resource.journal.createOrReplace',
	),
	'resource.journal.delete': deputySchemaEntry('resource.journal.delete'),
	'resource.journal.deleteComment': deputySchemaEntry(
		'resource.journal.deleteComment',
	),
	'resource.journal.get': deputySchemaEntry('resource.journal.get'),
	'resource.journal.getAsOf': deputySchemaEntry('resource.journal.getAsOf'),
	'resource.journal.getFieldInfo': deputySchemaEntry(
		'resource.journal.getFieldInfo',
	),
	'resource.journal.list': deputySchemaEntry('resource.journal.list'),
	'resource.journal.listComments': deputySchemaEntry(
		'resource.journal.listComments',
	),
	'resource.journal.listHistory': deputySchemaEntry(
		'resource.journal.listHistory',
	),
	'resource.journal.predict': deputySchemaEntry('resource.journal.predict'),
	'resource.journal.replace': deputySchemaEntry('resource.journal.replace'),
	'resource.journal.search': deputySchemaEntry('resource.journal.search'),
	'resource.journal.update': deputySchemaEntry('resource.journal.update'),
	'resource.kiosk.addComment': deputySchemaEntry('resource.kiosk.addComment'),
	'resource.kiosk.deleteComment': deputySchemaEntry(
		'resource.kiosk.deleteComment',
	),
	'resource.kiosk.get': deputySchemaEntry('resource.kiosk.get'),
	'resource.kiosk.getAsOf': deputySchemaEntry('resource.kiosk.getAsOf'),
	'resource.kiosk.getFieldInfo': deputySchemaEntry(
		'resource.kiosk.getFieldInfo',
	),
	'resource.kiosk.list': deputySchemaEntry('resource.kiosk.list'),
	'resource.kiosk.listComments': deputySchemaEntry(
		'resource.kiosk.listComments',
	),
	'resource.kiosk.listHistory': deputySchemaEntry('resource.kiosk.listHistory'),
	'resource.kiosk.predict': deputySchemaEntry('resource.kiosk.predict'),
	'resource.kiosk.search': deputySchemaEntry('resource.kiosk.search'),
	'resource.leave.addComment': deputySchemaEntry('resource.leave.addComment'),
	'resource.leave.bulkUpsert': deputySchemaEntry('resource.leave.bulkUpsert'),
	'resource.leave.create': deputySchemaEntry('resource.leave.create'),
	'resource.leave.createOrReplace': deputySchemaEntry(
		'resource.leave.createOrReplace',
	),
	'resource.leave.delete': deputySchemaEntry('resource.leave.delete'),
	'resource.leave.deleteComment': deputySchemaEntry(
		'resource.leave.deleteComment',
	),
	'resource.leave.get': deputySchemaEntry('resource.leave.get'),
	'resource.leave.getAsOf': deputySchemaEntry('resource.leave.getAsOf'),
	'resource.leave.getFieldInfo': deputySchemaEntry(
		'resource.leave.getFieldInfo',
	),
	'resource.leave.list': deputySchemaEntry('resource.leave.list'),
	'resource.leave.listComments': deputySchemaEntry(
		'resource.leave.listComments',
	),
	'resource.leave.listHistory': deputySchemaEntry('resource.leave.listHistory'),
	'resource.leave.predict': deputySchemaEntry('resource.leave.predict'),
	'resource.leave.replace': deputySchemaEntry('resource.leave.replace'),
	'resource.leave.search': deputySchemaEntry('resource.leave.search'),
	'resource.leave.update': deputySchemaEntry('resource.leave.update'),
	'resource.leaveAccrual.addComment': deputySchemaEntry(
		'resource.leaveAccrual.addComment',
	),
	'resource.leaveAccrual.bulkUpsert': deputySchemaEntry(
		'resource.leaveAccrual.bulkUpsert',
	),
	'resource.leaveAccrual.create': deputySchemaEntry(
		'resource.leaveAccrual.create',
	),
	'resource.leaveAccrual.createOrReplace': deputySchemaEntry(
		'resource.leaveAccrual.createOrReplace',
	),
	'resource.leaveAccrual.delete': deputySchemaEntry(
		'resource.leaveAccrual.delete',
	),
	'resource.leaveAccrual.deleteComment': deputySchemaEntry(
		'resource.leaveAccrual.deleteComment',
	),
	'resource.leaveAccrual.get': deputySchemaEntry('resource.leaveAccrual.get'),
	'resource.leaveAccrual.getAsOf': deputySchemaEntry(
		'resource.leaveAccrual.getAsOf',
	),
	'resource.leaveAccrual.getFieldInfo': deputySchemaEntry(
		'resource.leaveAccrual.getFieldInfo',
	),
	'resource.leaveAccrual.list': deputySchemaEntry('resource.leaveAccrual.list'),
	'resource.leaveAccrual.listComments': deputySchemaEntry(
		'resource.leaveAccrual.listComments',
	),
	'resource.leaveAccrual.listHistory': deputySchemaEntry(
		'resource.leaveAccrual.listHistory',
	),
	'resource.leaveAccrual.predict': deputySchemaEntry(
		'resource.leaveAccrual.predict',
	),
	'resource.leaveAccrual.replace': deputySchemaEntry(
		'resource.leaveAccrual.replace',
	),
	'resource.leaveAccrual.search': deputySchemaEntry(
		'resource.leaveAccrual.search',
	),
	'resource.leaveAccrual.update': deputySchemaEntry(
		'resource.leaveAccrual.update',
	),
	'resource.leavePayLine.addComment': deputySchemaEntry(
		'resource.leavePayLine.addComment',
	),
	'resource.leavePayLine.bulkUpsert': deputySchemaEntry(
		'resource.leavePayLine.bulkUpsert',
	),
	'resource.leavePayLine.create': deputySchemaEntry(
		'resource.leavePayLine.create',
	),
	'resource.leavePayLine.createOrReplace': deputySchemaEntry(
		'resource.leavePayLine.createOrReplace',
	),
	'resource.leavePayLine.delete': deputySchemaEntry(
		'resource.leavePayLine.delete',
	),
	'resource.leavePayLine.deleteComment': deputySchemaEntry(
		'resource.leavePayLine.deleteComment',
	),
	'resource.leavePayLine.get': deputySchemaEntry('resource.leavePayLine.get'),
	'resource.leavePayLine.getAsOf': deputySchemaEntry(
		'resource.leavePayLine.getAsOf',
	),
	'resource.leavePayLine.getFieldInfo': deputySchemaEntry(
		'resource.leavePayLine.getFieldInfo',
	),
	'resource.leavePayLine.list': deputySchemaEntry('resource.leavePayLine.list'),
	'resource.leavePayLine.listComments': deputySchemaEntry(
		'resource.leavePayLine.listComments',
	),
	'resource.leavePayLine.listHistory': deputySchemaEntry(
		'resource.leavePayLine.listHistory',
	),
	'resource.leavePayLine.predict': deputySchemaEntry(
		'resource.leavePayLine.predict',
	),
	'resource.leavePayLine.replace': deputySchemaEntry(
		'resource.leavePayLine.replace',
	),
	'resource.leavePayLine.search': deputySchemaEntry(
		'resource.leavePayLine.search',
	),
	'resource.leavePayLine.update': deputySchemaEntry(
		'resource.leavePayLine.update',
	),
	'resource.leaveRules.addComment': deputySchemaEntry(
		'resource.leaveRules.addComment',
	),
	'resource.leaveRules.bulkUpsert': deputySchemaEntry(
		'resource.leaveRules.bulkUpsert',
	),
	'resource.leaveRules.create': deputySchemaEntry('resource.leaveRules.create'),
	'resource.leaveRules.createOrReplace': deputySchemaEntry(
		'resource.leaveRules.createOrReplace',
	),
	'resource.leaveRules.delete': deputySchemaEntry('resource.leaveRules.delete'),
	'resource.leaveRules.deleteComment': deputySchemaEntry(
		'resource.leaveRules.deleteComment',
	),
	'resource.leaveRules.get': deputySchemaEntry('resource.leaveRules.get'),
	'resource.leaveRules.getAsOf': deputySchemaEntry(
		'resource.leaveRules.getAsOf',
	),
	'resource.leaveRules.getFieldInfo': deputySchemaEntry(
		'resource.leaveRules.getFieldInfo',
	),
	'resource.leaveRules.list': deputySchemaEntry('resource.leaveRules.list'),
	'resource.leaveRules.listComments': deputySchemaEntry(
		'resource.leaveRules.listComments',
	),
	'resource.leaveRules.listHistory': deputySchemaEntry(
		'resource.leaveRules.listHistory',
	),
	'resource.leaveRules.predict': deputySchemaEntry(
		'resource.leaveRules.predict',
	),
	'resource.leaveRules.replace': deputySchemaEntry(
		'resource.leaveRules.replace',
	),
	'resource.leaveRules.search': deputySchemaEntry('resource.leaveRules.search'),
	'resource.leaveRules.update': deputySchemaEntry('resource.leaveRules.update'),
	'resource.memo.addComment': deputySchemaEntry('resource.memo.addComment'),
	'resource.memo.deleteComment': deputySchemaEntry(
		'resource.memo.deleteComment',
	),
	'resource.memo.get': deputySchemaEntry('resource.memo.get'),
	'resource.memo.getAsOf': deputySchemaEntry('resource.memo.getAsOf'),
	'resource.memo.getFieldInfo': deputySchemaEntry('resource.memo.getFieldInfo'),
	'resource.memo.list': deputySchemaEntry('resource.memo.list'),
	'resource.memo.listComments': deputySchemaEntry('resource.memo.listComments'),
	'resource.memo.listHistory': deputySchemaEntry('resource.memo.listHistory'),
	'resource.memo.predict': deputySchemaEntry('resource.memo.predict'),
	'resource.memo.search': deputySchemaEntry('resource.memo.search'),
	'resource.operationalUnit.addComment': deputySchemaEntry(
		'resource.operationalUnit.addComment',
	),
	'resource.operationalUnit.bulkUpsert': deputySchemaEntry(
		'resource.operationalUnit.bulkUpsert',
	),
	'resource.operationalUnit.create': deputySchemaEntry(
		'resource.operationalUnit.create',
	),
	'resource.operationalUnit.createOrReplace': deputySchemaEntry(
		'resource.operationalUnit.createOrReplace',
	),
	'resource.operationalUnit.delete': deputySchemaEntry(
		'resource.operationalUnit.delete',
	),
	'resource.operationalUnit.deleteComment': deputySchemaEntry(
		'resource.operationalUnit.deleteComment',
	),
	'resource.operationalUnit.get': deputySchemaEntry(
		'resource.operationalUnit.get',
	),
	'resource.operationalUnit.getAsOf': deputySchemaEntry(
		'resource.operationalUnit.getAsOf',
	),
	'resource.operationalUnit.getFieldInfo': deputySchemaEntry(
		'resource.operationalUnit.getFieldInfo',
	),
	'resource.operationalUnit.list': deputySchemaEntry(
		'resource.operationalUnit.list',
	),
	'resource.operationalUnit.listComments': deputySchemaEntry(
		'resource.operationalUnit.listComments',
	),
	'resource.operationalUnit.listHistory': deputySchemaEntry(
		'resource.operationalUnit.listHistory',
	),
	'resource.operationalUnit.predict': deputySchemaEntry(
		'resource.operationalUnit.predict',
	),
	'resource.operationalUnit.replace': deputySchemaEntry(
		'resource.operationalUnit.replace',
	),
	'resource.operationalUnit.search': deputySchemaEntry(
		'resource.operationalUnit.search',
	),
	'resource.operationalUnit.update': deputySchemaEntry(
		'resource.operationalUnit.update',
	),
	'resource.payPeriod.addComment': deputySchemaEntry(
		'resource.payPeriod.addComment',
	),
	'resource.payPeriod.deleteComment': deputySchemaEntry(
		'resource.payPeriod.deleteComment',
	),
	'resource.payPeriod.get': deputySchemaEntry('resource.payPeriod.get'),
	'resource.payPeriod.getAsOf': deputySchemaEntry('resource.payPeriod.getAsOf'),
	'resource.payPeriod.getFieldInfo': deputySchemaEntry(
		'resource.payPeriod.getFieldInfo',
	),
	'resource.payPeriod.list': deputySchemaEntry('resource.payPeriod.list'),
	'resource.payPeriod.listComments': deputySchemaEntry(
		'resource.payPeriod.listComments',
	),
	'resource.payPeriod.listHistory': deputySchemaEntry(
		'resource.payPeriod.listHistory',
	),
	'resource.payPeriod.predict': deputySchemaEntry('resource.payPeriod.predict'),
	'resource.payPeriod.search': deputySchemaEntry('resource.payPeriod.search'),
	'resource.payRules.addComment': deputySchemaEntry(
		'resource.payRules.addComment',
	),
	'resource.payRules.bulkUpsert': deputySchemaEntry(
		'resource.payRules.bulkUpsert',
	),
	'resource.payRules.create': deputySchemaEntry('resource.payRules.create'),
	'resource.payRules.createOrReplace': deputySchemaEntry(
		'resource.payRules.createOrReplace',
	),
	'resource.payRules.delete': deputySchemaEntry('resource.payRules.delete'),
	'resource.payRules.deleteComment': deputySchemaEntry(
		'resource.payRules.deleteComment',
	),
	'resource.payRules.get': deputySchemaEntry('resource.payRules.get'),
	'resource.payRules.getAsOf': deputySchemaEntry('resource.payRules.getAsOf'),
	'resource.payRules.getFieldInfo': deputySchemaEntry(
		'resource.payRules.getFieldInfo',
	),
	'resource.payRules.list': deputySchemaEntry('resource.payRules.list'),
	'resource.payRules.listComments': deputySchemaEntry(
		'resource.payRules.listComments',
	),
	'resource.payRules.listHistory': deputySchemaEntry(
		'resource.payRules.listHistory',
	),
	'resource.payRules.predict': deputySchemaEntry('resource.payRules.predict'),
	'resource.payRules.replace': deputySchemaEntry('resource.payRules.replace'),
	'resource.payRules.search': deputySchemaEntry('resource.payRules.search'),
	'resource.payRules.update': deputySchemaEntry('resource.payRules.update'),
	'resource.publicHoliday.addComment': deputySchemaEntry(
		'resource.publicHoliday.addComment',
	),
	'resource.publicHoliday.bulkUpsert': deputySchemaEntry(
		'resource.publicHoliday.bulkUpsert',
	),
	'resource.publicHoliday.create': deputySchemaEntry(
		'resource.publicHoliday.create',
	),
	'resource.publicHoliday.createOrReplace': deputySchemaEntry(
		'resource.publicHoliday.createOrReplace',
	),
	'resource.publicHoliday.delete': deputySchemaEntry(
		'resource.publicHoliday.delete',
	),
	'resource.publicHoliday.deleteComment': deputySchemaEntry(
		'resource.publicHoliday.deleteComment',
	),
	'resource.publicHoliday.get': deputySchemaEntry('resource.publicHoliday.get'),
	'resource.publicHoliday.getAsOf': deputySchemaEntry(
		'resource.publicHoliday.getAsOf',
	),
	'resource.publicHoliday.getFieldInfo': deputySchemaEntry(
		'resource.publicHoliday.getFieldInfo',
	),
	'resource.publicHoliday.list': deputySchemaEntry(
		'resource.publicHoliday.list',
	),
	'resource.publicHoliday.listComments': deputySchemaEntry(
		'resource.publicHoliday.listComments',
	),
	'resource.publicHoliday.listHistory': deputySchemaEntry(
		'resource.publicHoliday.listHistory',
	),
	'resource.publicHoliday.predict': deputySchemaEntry(
		'resource.publicHoliday.predict',
	),
	'resource.publicHoliday.replace': deputySchemaEntry(
		'resource.publicHoliday.replace',
	),
	'resource.publicHoliday.search': deputySchemaEntry(
		'resource.publicHoliday.search',
	),
	'resource.publicHoliday.update': deputySchemaEntry(
		'resource.publicHoliday.update',
	),
	'resource.roster.addComment': deputySchemaEntry('resource.roster.addComment'),
	'resource.roster.bulkUpsert': deputySchemaEntry('resource.roster.bulkUpsert'),
	'resource.roster.create': deputySchemaEntry('resource.roster.create'),
	'resource.roster.createOrReplace': deputySchemaEntry(
		'resource.roster.createOrReplace',
	),
	'resource.roster.delete': deputySchemaEntry('resource.roster.delete'),
	'resource.roster.deleteComment': deputySchemaEntry(
		'resource.roster.deleteComment',
	),
	'resource.roster.get': deputySchemaEntry('resource.roster.get'),
	'resource.roster.getAsOf': deputySchemaEntry('resource.roster.getAsOf'),
	'resource.roster.getFieldInfo': deputySchemaEntry(
		'resource.roster.getFieldInfo',
	),
	'resource.roster.list': deputySchemaEntry('resource.roster.list'),
	'resource.roster.listComments': deputySchemaEntry(
		'resource.roster.listComments',
	),
	'resource.roster.listHistory': deputySchemaEntry(
		'resource.roster.listHistory',
	),
	'resource.roster.predict': deputySchemaEntry('resource.roster.predict'),
	'resource.roster.replace': deputySchemaEntry('resource.roster.replace'),
	'resource.roster.search': deputySchemaEntry('resource.roster.search'),
	'resource.roster.update': deputySchemaEntry('resource.roster.update'),
	'resource.rosterOpen.addComment': deputySchemaEntry(
		'resource.rosterOpen.addComment',
	),
	'resource.rosterOpen.deleteComment': deputySchemaEntry(
		'resource.rosterOpen.deleteComment',
	),
	'resource.rosterOpen.get': deputySchemaEntry('resource.rosterOpen.get'),
	'resource.rosterOpen.getAsOf': deputySchemaEntry(
		'resource.rosterOpen.getAsOf',
	),
	'resource.rosterOpen.getFieldInfo': deputySchemaEntry(
		'resource.rosterOpen.getFieldInfo',
	),
	'resource.rosterOpen.list': deputySchemaEntry('resource.rosterOpen.list'),
	'resource.rosterOpen.listComments': deputySchemaEntry(
		'resource.rosterOpen.listComments',
	),
	'resource.rosterOpen.listHistory': deputySchemaEntry(
		'resource.rosterOpen.listHistory',
	),
	'resource.rosterOpen.predict': deputySchemaEntry(
		'resource.rosterOpen.predict',
	),
	'resource.rosterOpen.search': deputySchemaEntry('resource.rosterOpen.search'),
	'resource.rosterSwap.addComment': deputySchemaEntry(
		'resource.rosterSwap.addComment',
	),
	'resource.rosterSwap.deleteComment': deputySchemaEntry(
		'resource.rosterSwap.deleteComment',
	),
	'resource.rosterSwap.get': deputySchemaEntry('resource.rosterSwap.get'),
	'resource.rosterSwap.getAsOf': deputySchemaEntry(
		'resource.rosterSwap.getAsOf',
	),
	'resource.rosterSwap.getFieldInfo': deputySchemaEntry(
		'resource.rosterSwap.getFieldInfo',
	),
	'resource.rosterSwap.list': deputySchemaEntry('resource.rosterSwap.list'),
	'resource.rosterSwap.listComments': deputySchemaEntry(
		'resource.rosterSwap.listComments',
	),
	'resource.rosterSwap.listHistory': deputySchemaEntry(
		'resource.rosterSwap.listHistory',
	),
	'resource.rosterSwap.predict': deputySchemaEntry(
		'resource.rosterSwap.predict',
	),
	'resource.rosterSwap.search': deputySchemaEntry('resource.rosterSwap.search'),
	'resource.rosterTemplate.addComment': deputySchemaEntry(
		'resource.rosterTemplate.addComment',
	),
	'resource.rosterTemplate.bulkUpsert': deputySchemaEntry(
		'resource.rosterTemplate.bulkUpsert',
	),
	'resource.rosterTemplate.create': deputySchemaEntry(
		'resource.rosterTemplate.create',
	),
	'resource.rosterTemplate.createOrReplace': deputySchemaEntry(
		'resource.rosterTemplate.createOrReplace',
	),
	'resource.rosterTemplate.delete': deputySchemaEntry(
		'resource.rosterTemplate.delete',
	),
	'resource.rosterTemplate.deleteComment': deputySchemaEntry(
		'resource.rosterTemplate.deleteComment',
	),
	'resource.rosterTemplate.get': deputySchemaEntry(
		'resource.rosterTemplate.get',
	),
	'resource.rosterTemplate.getAsOf': deputySchemaEntry(
		'resource.rosterTemplate.getAsOf',
	),
	'resource.rosterTemplate.getFieldInfo': deputySchemaEntry(
		'resource.rosterTemplate.getFieldInfo',
	),
	'resource.rosterTemplate.list': deputySchemaEntry(
		'resource.rosterTemplate.list',
	),
	'resource.rosterTemplate.listComments': deputySchemaEntry(
		'resource.rosterTemplate.listComments',
	),
	'resource.rosterTemplate.listHistory': deputySchemaEntry(
		'resource.rosterTemplate.listHistory',
	),
	'resource.rosterTemplate.predict': deputySchemaEntry(
		'resource.rosterTemplate.predict',
	),
	'resource.rosterTemplate.replace': deputySchemaEntry(
		'resource.rosterTemplate.replace',
	),
	'resource.rosterTemplate.search': deputySchemaEntry(
		'resource.rosterTemplate.search',
	),
	'resource.rosterTemplate.update': deputySchemaEntry(
		'resource.rosterTemplate.update',
	),
	'resource.salesData.addComment': deputySchemaEntry(
		'resource.salesData.addComment',
	),
	'resource.salesData.bulkUpsert': deputySchemaEntry(
		'resource.salesData.bulkUpsert',
	),
	'resource.salesData.create': deputySchemaEntry('resource.salesData.create'),
	'resource.salesData.createOrReplace': deputySchemaEntry(
		'resource.salesData.createOrReplace',
	),
	'resource.salesData.delete': deputySchemaEntry('resource.salesData.delete'),
	'resource.salesData.deleteComment': deputySchemaEntry(
		'resource.salesData.deleteComment',
	),
	'resource.salesData.get': deputySchemaEntry('resource.salesData.get'),
	'resource.salesData.getAsOf': deputySchemaEntry('resource.salesData.getAsOf'),
	'resource.salesData.getFieldInfo': deputySchemaEntry(
		'resource.salesData.getFieldInfo',
	),
	'resource.salesData.list': deputySchemaEntry('resource.salesData.list'),
	'resource.salesData.listComments': deputySchemaEntry(
		'resource.salesData.listComments',
	),
	'resource.salesData.listHistory': deputySchemaEntry(
		'resource.salesData.listHistory',
	),
	'resource.salesData.predict': deputySchemaEntry('resource.salesData.predict'),
	'resource.salesData.replace': deputySchemaEntry('resource.salesData.replace'),
	'resource.salesData.search': deputySchemaEntry('resource.salesData.search'),
	'resource.salesData.update': deputySchemaEntry('resource.salesData.update'),
	'resource.schedule.addComment': deputySchemaEntry(
		'resource.schedule.addComment',
	),
	'resource.schedule.bulkUpsert': deputySchemaEntry(
		'resource.schedule.bulkUpsert',
	),
	'resource.schedule.create': deputySchemaEntry('resource.schedule.create'),
	'resource.schedule.createOrReplace': deputySchemaEntry(
		'resource.schedule.createOrReplace',
	),
	'resource.schedule.delete': deputySchemaEntry('resource.schedule.delete'),
	'resource.schedule.deleteComment': deputySchemaEntry(
		'resource.schedule.deleteComment',
	),
	'resource.schedule.get': deputySchemaEntry('resource.schedule.get'),
	'resource.schedule.getAsOf': deputySchemaEntry('resource.schedule.getAsOf'),
	'resource.schedule.getFieldInfo': deputySchemaEntry(
		'resource.schedule.getFieldInfo',
	),
	'resource.schedule.list': deputySchemaEntry('resource.schedule.list'),
	'resource.schedule.listComments': deputySchemaEntry(
		'resource.schedule.listComments',
	),
	'resource.schedule.listHistory': deputySchemaEntry(
		'resource.schedule.listHistory',
	),
	'resource.schedule.predict': deputySchemaEntry('resource.schedule.predict'),
	'resource.schedule.replace': deputySchemaEntry('resource.schedule.replace'),
	'resource.schedule.search': deputySchemaEntry('resource.schedule.search'),
	'resource.schedule.update': deputySchemaEntry('resource.schedule.update'),
	'resource.session.addComment': deputySchemaEntry(
		'resource.session.addComment',
	),
	'resource.session.deleteComment': deputySchemaEntry(
		'resource.session.deleteComment',
	),
	'resource.session.get': deputySchemaEntry('resource.session.get'),
	'resource.session.getAsOf': deputySchemaEntry('resource.session.getAsOf'),
	'resource.session.getFieldInfo': deputySchemaEntry(
		'resource.session.getFieldInfo',
	),
	'resource.session.list': deputySchemaEntry('resource.session.list'),
	'resource.session.listComments': deputySchemaEntry(
		'resource.session.listComments',
	),
	'resource.session.listHistory': deputySchemaEntry(
		'resource.session.listHistory',
	),
	'resource.session.predict': deputySchemaEntry('resource.session.predict'),
	'resource.session.search': deputySchemaEntry('resource.session.search'),
	'resource.shiftTemplate.addComment': deputySchemaEntry(
		'resource.shiftTemplate.addComment',
	),
	'resource.shiftTemplate.bulkUpsert': deputySchemaEntry(
		'resource.shiftTemplate.bulkUpsert',
	),
	'resource.shiftTemplate.create': deputySchemaEntry(
		'resource.shiftTemplate.create',
	),
	'resource.shiftTemplate.createOrReplace': deputySchemaEntry(
		'resource.shiftTemplate.createOrReplace',
	),
	'resource.shiftTemplate.delete': deputySchemaEntry(
		'resource.shiftTemplate.delete',
	),
	'resource.shiftTemplate.deleteComment': deputySchemaEntry(
		'resource.shiftTemplate.deleteComment',
	),
	'resource.shiftTemplate.get': deputySchemaEntry('resource.shiftTemplate.get'),
	'resource.shiftTemplate.getAsOf': deputySchemaEntry(
		'resource.shiftTemplate.getAsOf',
	),
	'resource.shiftTemplate.getFieldInfo': deputySchemaEntry(
		'resource.shiftTemplate.getFieldInfo',
	),
	'resource.shiftTemplate.list': deputySchemaEntry(
		'resource.shiftTemplate.list',
	),
	'resource.shiftTemplate.listComments': deputySchemaEntry(
		'resource.shiftTemplate.listComments',
	),
	'resource.shiftTemplate.listHistory': deputySchemaEntry(
		'resource.shiftTemplate.listHistory',
	),
	'resource.shiftTemplate.predict': deputySchemaEntry(
		'resource.shiftTemplate.predict',
	),
	'resource.shiftTemplate.replace': deputySchemaEntry(
		'resource.shiftTemplate.replace',
	),
	'resource.shiftTemplate.search': deputySchemaEntry(
		'resource.shiftTemplate.search',
	),
	'resource.shiftTemplate.update': deputySchemaEntry(
		'resource.shiftTemplate.update',
	),
	'resource.smsLog.addComment': deputySchemaEntry('resource.smsLog.addComment'),
	'resource.smsLog.deleteComment': deputySchemaEntry(
		'resource.smsLog.deleteComment',
	),
	'resource.smsLog.get': deputySchemaEntry('resource.smsLog.get'),
	'resource.smsLog.getAsOf': deputySchemaEntry('resource.smsLog.getAsOf'),
	'resource.smsLog.getFieldInfo': deputySchemaEntry(
		'resource.smsLog.getFieldInfo',
	),
	'resource.smsLog.list': deputySchemaEntry('resource.smsLog.list'),
	'resource.smsLog.listComments': deputySchemaEntry(
		'resource.smsLog.listComments',
	),
	'resource.smsLog.listHistory': deputySchemaEntry(
		'resource.smsLog.listHistory',
	),
	'resource.smsLog.predict': deputySchemaEntry('resource.smsLog.predict'),
	'resource.smsLog.search': deputySchemaEntry('resource.smsLog.search'),
	'resource.state.addComment': deputySchemaEntry('resource.state.addComment'),
	'resource.state.deleteComment': deputySchemaEntry(
		'resource.state.deleteComment',
	),
	'resource.state.get': deputySchemaEntry('resource.state.get'),
	'resource.state.getAsOf': deputySchemaEntry('resource.state.getAsOf'),
	'resource.state.getFieldInfo': deputySchemaEntry(
		'resource.state.getFieldInfo',
	),
	'resource.state.list': deputySchemaEntry('resource.state.list'),
	'resource.state.listComments': deputySchemaEntry(
		'resource.state.listComments',
	),
	'resource.state.listHistory': deputySchemaEntry('resource.state.listHistory'),
	'resource.state.predict': deputySchemaEntry('resource.state.predict'),
	'resource.state.search': deputySchemaEntry('resource.state.search'),
	'resource.stressProfile.addComment': deputySchemaEntry(
		'resource.stressProfile.addComment',
	),
	'resource.stressProfile.bulkUpsert': deputySchemaEntry(
		'resource.stressProfile.bulkUpsert',
	),
	'resource.stressProfile.create': deputySchemaEntry(
		'resource.stressProfile.create',
	),
	'resource.stressProfile.createOrReplace': deputySchemaEntry(
		'resource.stressProfile.createOrReplace',
	),
	'resource.stressProfile.delete': deputySchemaEntry(
		'resource.stressProfile.delete',
	),
	'resource.stressProfile.deleteComment': deputySchemaEntry(
		'resource.stressProfile.deleteComment',
	),
	'resource.stressProfile.get': deputySchemaEntry('resource.stressProfile.get'),
	'resource.stressProfile.getAsOf': deputySchemaEntry(
		'resource.stressProfile.getAsOf',
	),
	'resource.stressProfile.getFieldInfo': deputySchemaEntry(
		'resource.stressProfile.getFieldInfo',
	),
	'resource.stressProfile.list': deputySchemaEntry(
		'resource.stressProfile.list',
	),
	'resource.stressProfile.listComments': deputySchemaEntry(
		'resource.stressProfile.listComments',
	),
	'resource.stressProfile.listHistory': deputySchemaEntry(
		'resource.stressProfile.listHistory',
	),
	'resource.stressProfile.predict': deputySchemaEntry(
		'resource.stressProfile.predict',
	),
	'resource.stressProfile.replace': deputySchemaEntry(
		'resource.stressProfile.replace',
	),
	'resource.stressProfile.search': deputySchemaEntry(
		'resource.stressProfile.search',
	),
	'resource.stressProfile.update': deputySchemaEntry(
		'resource.stressProfile.update',
	),
	'resource.systemUsageBalance.addComment': deputySchemaEntry(
		'resource.systemUsageBalance.addComment',
	),
	'resource.systemUsageBalance.deleteComment': deputySchemaEntry(
		'resource.systemUsageBalance.deleteComment',
	),
	'resource.systemUsageBalance.get': deputySchemaEntry(
		'resource.systemUsageBalance.get',
	),
	'resource.systemUsageBalance.getAsOf': deputySchemaEntry(
		'resource.systemUsageBalance.getAsOf',
	),
	'resource.systemUsageBalance.getFieldInfo': deputySchemaEntry(
		'resource.systemUsageBalance.getFieldInfo',
	),
	'resource.systemUsageBalance.list': deputySchemaEntry(
		'resource.systemUsageBalance.list',
	),
	'resource.systemUsageBalance.listComments': deputySchemaEntry(
		'resource.systemUsageBalance.listComments',
	),
	'resource.systemUsageBalance.listHistory': deputySchemaEntry(
		'resource.systemUsageBalance.listHistory',
	),
	'resource.systemUsageBalance.predict': deputySchemaEntry(
		'resource.systemUsageBalance.predict',
	),
	'resource.systemUsageBalance.search': deputySchemaEntry(
		'resource.systemUsageBalance.search',
	),
	'resource.systemUsageTracking.addComment': deputySchemaEntry(
		'resource.systemUsageTracking.addComment',
	),
	'resource.systemUsageTracking.deleteComment': deputySchemaEntry(
		'resource.systemUsageTracking.deleteComment',
	),
	'resource.systemUsageTracking.get': deputySchemaEntry(
		'resource.systemUsageTracking.get',
	),
	'resource.systemUsageTracking.getAsOf': deputySchemaEntry(
		'resource.systemUsageTracking.getAsOf',
	),
	'resource.systemUsageTracking.getFieldInfo': deputySchemaEntry(
		'resource.systemUsageTracking.getFieldInfo',
	),
	'resource.systemUsageTracking.list': deputySchemaEntry(
		'resource.systemUsageTracking.list',
	),
	'resource.systemUsageTracking.listComments': deputySchemaEntry(
		'resource.systemUsageTracking.listComments',
	),
	'resource.systemUsageTracking.listHistory': deputySchemaEntry(
		'resource.systemUsageTracking.listHistory',
	),
	'resource.systemUsageTracking.predict': deputySchemaEntry(
		'resource.systemUsageTracking.predict',
	),
	'resource.systemUsageTracking.search': deputySchemaEntry(
		'resource.systemUsageTracking.search',
	),
	'resource.task.addComment': deputySchemaEntry('resource.task.addComment'),
	'resource.task.bulkUpsert': deputySchemaEntry('resource.task.bulkUpsert'),
	'resource.task.create': deputySchemaEntry('resource.task.create'),
	'resource.task.createOrReplace': deputySchemaEntry(
		'resource.task.createOrReplace',
	),
	'resource.task.delete': deputySchemaEntry('resource.task.delete'),
	'resource.task.deleteComment': deputySchemaEntry(
		'resource.task.deleteComment',
	),
	'resource.task.get': deputySchemaEntry('resource.task.get'),
	'resource.task.getAsOf': deputySchemaEntry('resource.task.getAsOf'),
	'resource.task.getFieldInfo': deputySchemaEntry('resource.task.getFieldInfo'),
	'resource.task.list': deputySchemaEntry('resource.task.list'),
	'resource.task.listComments': deputySchemaEntry('resource.task.listComments'),
	'resource.task.listHistory': deputySchemaEntry('resource.task.listHistory'),
	'resource.task.predict': deputySchemaEntry('resource.task.predict'),
	'resource.task.replace': deputySchemaEntry('resource.task.replace'),
	'resource.task.search': deputySchemaEntry('resource.task.search'),
	'resource.task.update': deputySchemaEntry('resource.task.update'),
	'resource.taskGroup.addComment': deputySchemaEntry(
		'resource.taskGroup.addComment',
	),
	'resource.taskGroup.bulkUpsert': deputySchemaEntry(
		'resource.taskGroup.bulkUpsert',
	),
	'resource.taskGroup.create': deputySchemaEntry('resource.taskGroup.create'),
	'resource.taskGroup.createOrReplace': deputySchemaEntry(
		'resource.taskGroup.createOrReplace',
	),
	'resource.taskGroup.delete': deputySchemaEntry('resource.taskGroup.delete'),
	'resource.taskGroup.deleteComment': deputySchemaEntry(
		'resource.taskGroup.deleteComment',
	),
	'resource.taskGroup.get': deputySchemaEntry('resource.taskGroup.get'),
	'resource.taskGroup.getAsOf': deputySchemaEntry('resource.taskGroup.getAsOf'),
	'resource.taskGroup.getFieldInfo': deputySchemaEntry(
		'resource.taskGroup.getFieldInfo',
	),
	'resource.taskGroup.list': deputySchemaEntry('resource.taskGroup.list'),
	'resource.taskGroup.listComments': deputySchemaEntry(
		'resource.taskGroup.listComments',
	),
	'resource.taskGroup.listHistory': deputySchemaEntry(
		'resource.taskGroup.listHistory',
	),
	'resource.taskGroup.predict': deputySchemaEntry('resource.taskGroup.predict'),
	'resource.taskGroup.replace': deputySchemaEntry('resource.taskGroup.replace'),
	'resource.taskGroup.search': deputySchemaEntry('resource.taskGroup.search'),
	'resource.taskGroup.update': deputySchemaEntry('resource.taskGroup.update'),
	'resource.taskGroupSetup.addComment': deputySchemaEntry(
		'resource.taskGroupSetup.addComment',
	),
	'resource.taskGroupSetup.bulkUpsert': deputySchemaEntry(
		'resource.taskGroupSetup.bulkUpsert',
	),
	'resource.taskGroupSetup.create': deputySchemaEntry(
		'resource.taskGroupSetup.create',
	),
	'resource.taskGroupSetup.createOrReplace': deputySchemaEntry(
		'resource.taskGroupSetup.createOrReplace',
	),
	'resource.taskGroupSetup.delete': deputySchemaEntry(
		'resource.taskGroupSetup.delete',
	),
	'resource.taskGroupSetup.deleteComment': deputySchemaEntry(
		'resource.taskGroupSetup.deleteComment',
	),
	'resource.taskGroupSetup.get': deputySchemaEntry(
		'resource.taskGroupSetup.get',
	),
	'resource.taskGroupSetup.getAsOf': deputySchemaEntry(
		'resource.taskGroupSetup.getAsOf',
	),
	'resource.taskGroupSetup.getFieldInfo': deputySchemaEntry(
		'resource.taskGroupSetup.getFieldInfo',
	),
	'resource.taskGroupSetup.list': deputySchemaEntry(
		'resource.taskGroupSetup.list',
	),
	'resource.taskGroupSetup.listComments': deputySchemaEntry(
		'resource.taskGroupSetup.listComments',
	),
	'resource.taskGroupSetup.listHistory': deputySchemaEntry(
		'resource.taskGroupSetup.listHistory',
	),
	'resource.taskGroupSetup.predict': deputySchemaEntry(
		'resource.taskGroupSetup.predict',
	),
	'resource.taskGroupSetup.replace': deputySchemaEntry(
		'resource.taskGroupSetup.replace',
	),
	'resource.taskGroupSetup.search': deputySchemaEntry(
		'resource.taskGroupSetup.search',
	),
	'resource.taskGroupSetup.update': deputySchemaEntry(
		'resource.taskGroupSetup.update',
	),
	'resource.taskOpunitConfig.addComment': deputySchemaEntry(
		'resource.taskOpunitConfig.addComment',
	),
	'resource.taskOpunitConfig.deleteComment': deputySchemaEntry(
		'resource.taskOpunitConfig.deleteComment',
	),
	'resource.taskOpunitConfig.get': deputySchemaEntry(
		'resource.taskOpunitConfig.get',
	),
	'resource.taskOpunitConfig.getAsOf': deputySchemaEntry(
		'resource.taskOpunitConfig.getAsOf',
	),
	'resource.taskOpunitConfig.getFieldInfo': deputySchemaEntry(
		'resource.taskOpunitConfig.getFieldInfo',
	),
	'resource.taskOpunitConfig.list': deputySchemaEntry(
		'resource.taskOpunitConfig.list',
	),
	'resource.taskOpunitConfig.listComments': deputySchemaEntry(
		'resource.taskOpunitConfig.listComments',
	),
	'resource.taskOpunitConfig.listHistory': deputySchemaEntry(
		'resource.taskOpunitConfig.listHistory',
	),
	'resource.taskOpunitConfig.predict': deputySchemaEntry(
		'resource.taskOpunitConfig.predict',
	),
	'resource.taskOpunitConfig.search': deputySchemaEntry(
		'resource.taskOpunitConfig.search',
	),
	'resource.taskSetup.addComment': deputySchemaEntry(
		'resource.taskSetup.addComment',
	),
	'resource.taskSetup.bulkUpsert': deputySchemaEntry(
		'resource.taskSetup.bulkUpsert',
	),
	'resource.taskSetup.create': deputySchemaEntry('resource.taskSetup.create'),
	'resource.taskSetup.createOrReplace': deputySchemaEntry(
		'resource.taskSetup.createOrReplace',
	),
	'resource.taskSetup.delete': deputySchemaEntry('resource.taskSetup.delete'),
	'resource.taskSetup.deleteComment': deputySchemaEntry(
		'resource.taskSetup.deleteComment',
	),
	'resource.taskSetup.get': deputySchemaEntry('resource.taskSetup.get'),
	'resource.taskSetup.getAsOf': deputySchemaEntry('resource.taskSetup.getAsOf'),
	'resource.taskSetup.getFieldInfo': deputySchemaEntry(
		'resource.taskSetup.getFieldInfo',
	),
	'resource.taskSetup.list': deputySchemaEntry('resource.taskSetup.list'),
	'resource.taskSetup.listComments': deputySchemaEntry(
		'resource.taskSetup.listComments',
	),
	'resource.taskSetup.listHistory': deputySchemaEntry(
		'resource.taskSetup.listHistory',
	),
	'resource.taskSetup.predict': deputySchemaEntry('resource.taskSetup.predict'),
	'resource.taskSetup.replace': deputySchemaEntry('resource.taskSetup.replace'),
	'resource.taskSetup.search': deputySchemaEntry('resource.taskSetup.search'),
	'resource.taskSetup.update': deputySchemaEntry('resource.taskSetup.update'),
	'resource.team.addComment': deputySchemaEntry('resource.team.addComment'),
	'resource.team.bulkUpsert': deputySchemaEntry('resource.team.bulkUpsert'),
	'resource.team.create': deputySchemaEntry('resource.team.create'),
	'resource.team.createOrReplace': deputySchemaEntry(
		'resource.team.createOrReplace',
	),
	'resource.team.delete': deputySchemaEntry('resource.team.delete'),
	'resource.team.deleteComment': deputySchemaEntry(
		'resource.team.deleteComment',
	),
	'resource.team.get': deputySchemaEntry('resource.team.get'),
	'resource.team.getAsOf': deputySchemaEntry('resource.team.getAsOf'),
	'resource.team.getFieldInfo': deputySchemaEntry('resource.team.getFieldInfo'),
	'resource.team.list': deputySchemaEntry('resource.team.list'),
	'resource.team.listComments': deputySchemaEntry('resource.team.listComments'),
	'resource.team.listHistory': deputySchemaEntry('resource.team.listHistory'),
	'resource.team.predict': deputySchemaEntry('resource.team.predict'),
	'resource.team.replace': deputySchemaEntry('resource.team.replace'),
	'resource.team.search': deputySchemaEntry('resource.team.search'),
	'resource.team.update': deputySchemaEntry('resource.team.update'),
	'resource.timesheet.addComment': deputySchemaEntry(
		'resource.timesheet.addComment',
	),
	'resource.timesheet.bulkUpsert': deputySchemaEntry(
		'resource.timesheet.bulkUpsert',
	),
	'resource.timesheet.create': deputySchemaEntry('resource.timesheet.create'),
	'resource.timesheet.createOrReplace': deputySchemaEntry(
		'resource.timesheet.createOrReplace',
	),
	'resource.timesheet.delete': deputySchemaEntry('resource.timesheet.delete'),
	'resource.timesheet.deleteComment': deputySchemaEntry(
		'resource.timesheet.deleteComment',
	),
	'resource.timesheet.get': deputySchemaEntry('resource.timesheet.get'),
	'resource.timesheet.getAsOf': deputySchemaEntry('resource.timesheet.getAsOf'),
	'resource.timesheet.getFieldInfo': deputySchemaEntry(
		'resource.timesheet.getFieldInfo',
	),
	'resource.timesheet.list': deputySchemaEntry('resource.timesheet.list'),
	'resource.timesheet.listComments': deputySchemaEntry(
		'resource.timesheet.listComments',
	),
	'resource.timesheet.listHistory': deputySchemaEntry(
		'resource.timesheet.listHistory',
	),
	'resource.timesheet.predict': deputySchemaEntry('resource.timesheet.predict'),
	'resource.timesheet.replace': deputySchemaEntry('resource.timesheet.replace'),
	'resource.timesheet.search': deputySchemaEntry('resource.timesheet.search'),
	'resource.timesheet.update': deputySchemaEntry('resource.timesheet.update'),
	'resource.timesheetExport.addComment': deputySchemaEntry(
		'resource.timesheetExport.addComment',
	),
	'resource.timesheetExport.deleteComment': deputySchemaEntry(
		'resource.timesheetExport.deleteComment',
	),
	'resource.timesheetExport.get': deputySchemaEntry(
		'resource.timesheetExport.get',
	),
	'resource.timesheetExport.getAsOf': deputySchemaEntry(
		'resource.timesheetExport.getAsOf',
	),
	'resource.timesheetExport.getFieldInfo': deputySchemaEntry(
		'resource.timesheetExport.getFieldInfo',
	),
	'resource.timesheetExport.list': deputySchemaEntry(
		'resource.timesheetExport.list',
	),
	'resource.timesheetExport.listComments': deputySchemaEntry(
		'resource.timesheetExport.listComments',
	),
	'resource.timesheetExport.listHistory': deputySchemaEntry(
		'resource.timesheetExport.listHistory',
	),
	'resource.timesheetExport.predict': deputySchemaEntry(
		'resource.timesheetExport.predict',
	),
	'resource.timesheetExport.search': deputySchemaEntry(
		'resource.timesheetExport.search',
	),
	'resource.timesheetPayForecast.addComment': deputySchemaEntry(
		'resource.timesheetPayForecast.addComment',
	),
	'resource.timesheetPayForecast.bulkUpsert': deputySchemaEntry(
		'resource.timesheetPayForecast.bulkUpsert',
	),
	'resource.timesheetPayForecast.create': deputySchemaEntry(
		'resource.timesheetPayForecast.create',
	),
	'resource.timesheetPayForecast.createOrReplace': deputySchemaEntry(
		'resource.timesheetPayForecast.createOrReplace',
	),
	'resource.timesheetPayForecast.delete': deputySchemaEntry(
		'resource.timesheetPayForecast.delete',
	),
	'resource.timesheetPayForecast.deleteComment': deputySchemaEntry(
		'resource.timesheetPayForecast.deleteComment',
	),
	'resource.timesheetPayForecast.get': deputySchemaEntry(
		'resource.timesheetPayForecast.get',
	),
	'resource.timesheetPayForecast.getAsOf': deputySchemaEntry(
		'resource.timesheetPayForecast.getAsOf',
	),
	'resource.timesheetPayForecast.getFieldInfo': deputySchemaEntry(
		'resource.timesheetPayForecast.getFieldInfo',
	),
	'resource.timesheetPayForecast.list': deputySchemaEntry(
		'resource.timesheetPayForecast.list',
	),
	'resource.timesheetPayForecast.listComments': deputySchemaEntry(
		'resource.timesheetPayForecast.listComments',
	),
	'resource.timesheetPayForecast.listHistory': deputySchemaEntry(
		'resource.timesheetPayForecast.listHistory',
	),
	'resource.timesheetPayForecast.predict': deputySchemaEntry(
		'resource.timesheetPayForecast.predict',
	),
	'resource.timesheetPayForecast.replace': deputySchemaEntry(
		'resource.timesheetPayForecast.replace',
	),
	'resource.timesheetPayForecast.search': deputySchemaEntry(
		'resource.timesheetPayForecast.search',
	),
	'resource.timesheetPayForecast.update': deputySchemaEntry(
		'resource.timesheetPayForecast.update',
	),
	'resource.timesheetPayReturn.addComment': deputySchemaEntry(
		'resource.timesheetPayReturn.addComment',
	),
	'resource.timesheetPayReturn.bulkUpsert': deputySchemaEntry(
		'resource.timesheetPayReturn.bulkUpsert',
	),
	'resource.timesheetPayReturn.create': deputySchemaEntry(
		'resource.timesheetPayReturn.create',
	),
	'resource.timesheetPayReturn.createOrReplace': deputySchemaEntry(
		'resource.timesheetPayReturn.createOrReplace',
	),
	'resource.timesheetPayReturn.delete': deputySchemaEntry(
		'resource.timesheetPayReturn.delete',
	),
	'resource.timesheetPayReturn.deleteComment': deputySchemaEntry(
		'resource.timesheetPayReturn.deleteComment',
	),
	'resource.timesheetPayReturn.get': deputySchemaEntry(
		'resource.timesheetPayReturn.get',
	),
	'resource.timesheetPayReturn.getAsOf': deputySchemaEntry(
		'resource.timesheetPayReturn.getAsOf',
	),
	'resource.timesheetPayReturn.getFieldInfo': deputySchemaEntry(
		'resource.timesheetPayReturn.getFieldInfo',
	),
	'resource.timesheetPayReturn.list': deputySchemaEntry(
		'resource.timesheetPayReturn.list',
	),
	'resource.timesheetPayReturn.listComments': deputySchemaEntry(
		'resource.timesheetPayReturn.listComments',
	),
	'resource.timesheetPayReturn.listHistory': deputySchemaEntry(
		'resource.timesheetPayReturn.listHistory',
	),
	'resource.timesheetPayReturn.predict': deputySchemaEntry(
		'resource.timesheetPayReturn.predict',
	),
	'resource.timesheetPayReturn.replace': deputySchemaEntry(
		'resource.timesheetPayReturn.replace',
	),
	'resource.timesheetPayReturn.search': deputySchemaEntry(
		'resource.timesheetPayReturn.search',
	),
	'resource.timesheetPayReturn.update': deputySchemaEntry(
		'resource.timesheetPayReturn.update',
	),
	'resource.timesheetPayReturnDetail.addComment': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.addComment',
	),
	'resource.timesheetPayReturnDetail.deleteComment': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.deleteComment',
	),
	'resource.timesheetPayReturnDetail.get': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.get',
	),
	'resource.timesheetPayReturnDetail.getAsOf': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.getAsOf',
	),
	'resource.timesheetPayReturnDetail.getFieldInfo': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.getFieldInfo',
	),
	'resource.timesheetPayReturnDetail.list': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.list',
	),
	'resource.timesheetPayReturnDetail.listComments': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.listComments',
	),
	'resource.timesheetPayReturnDetail.listHistory': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.listHistory',
	),
	'resource.timesheetPayReturnDetail.predict': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.predict',
	),
	'resource.timesheetPayReturnDetail.search': deputySchemaEntry(
		'resource.timesheetPayReturnDetail.search',
	),
	'resource.trainingModule.addComment': deputySchemaEntry(
		'resource.trainingModule.addComment',
	),
	'resource.trainingModule.bulkUpsert': deputySchemaEntry(
		'resource.trainingModule.bulkUpsert',
	),
	'resource.trainingModule.create': deputySchemaEntry(
		'resource.trainingModule.create',
	),
	'resource.trainingModule.createOrReplace': deputySchemaEntry(
		'resource.trainingModule.createOrReplace',
	),
	'resource.trainingModule.delete': deputySchemaEntry(
		'resource.trainingModule.delete',
	),
	'resource.trainingModule.deleteComment': deputySchemaEntry(
		'resource.trainingModule.deleteComment',
	),
	'resource.trainingModule.get': deputySchemaEntry(
		'resource.trainingModule.get',
	),
	'resource.trainingModule.getAsOf': deputySchemaEntry(
		'resource.trainingModule.getAsOf',
	),
	'resource.trainingModule.getFieldInfo': deputySchemaEntry(
		'resource.trainingModule.getFieldInfo',
	),
	'resource.trainingModule.list': deputySchemaEntry(
		'resource.trainingModule.list',
	),
	'resource.trainingModule.listComments': deputySchemaEntry(
		'resource.trainingModule.listComments',
	),
	'resource.trainingModule.listHistory': deputySchemaEntry(
		'resource.trainingModule.listHistory',
	),
	'resource.trainingModule.predict': deputySchemaEntry(
		'resource.trainingModule.predict',
	),
	'resource.trainingModule.replace': deputySchemaEntry(
		'resource.trainingModule.replace',
	),
	'resource.trainingModule.search': deputySchemaEntry(
		'resource.trainingModule.search',
	),
	'resource.trainingModule.update': deputySchemaEntry(
		'resource.trainingModule.update',
	),
	'resource.trainingRecord.addComment': deputySchemaEntry(
		'resource.trainingRecord.addComment',
	),
	'resource.trainingRecord.bulkUpsert': deputySchemaEntry(
		'resource.trainingRecord.bulkUpsert',
	),
	'resource.trainingRecord.create': deputySchemaEntry(
		'resource.trainingRecord.create',
	),
	'resource.trainingRecord.createOrReplace': deputySchemaEntry(
		'resource.trainingRecord.createOrReplace',
	),
	'resource.trainingRecord.delete': deputySchemaEntry(
		'resource.trainingRecord.delete',
	),
	'resource.trainingRecord.deleteComment': deputySchemaEntry(
		'resource.trainingRecord.deleteComment',
	),
	'resource.trainingRecord.get': deputySchemaEntry(
		'resource.trainingRecord.get',
	),
	'resource.trainingRecord.getAsOf': deputySchemaEntry(
		'resource.trainingRecord.getAsOf',
	),
	'resource.trainingRecord.getFieldInfo': deputySchemaEntry(
		'resource.trainingRecord.getFieldInfo',
	),
	'resource.trainingRecord.list': deputySchemaEntry(
		'resource.trainingRecord.list',
	),
	'resource.trainingRecord.listComments': deputySchemaEntry(
		'resource.trainingRecord.listComments',
	),
	'resource.trainingRecord.listHistory': deputySchemaEntry(
		'resource.trainingRecord.listHistory',
	),
	'resource.trainingRecord.predict': deputySchemaEntry(
		'resource.trainingRecord.predict',
	),
	'resource.trainingRecord.replace': deputySchemaEntry(
		'resource.trainingRecord.replace',
	),
	'resource.trainingRecord.search': deputySchemaEntry(
		'resource.trainingRecord.search',
	),
	'resource.trainingRecord.update': deputySchemaEntry(
		'resource.trainingRecord.update',
	),
	'resource.webhook.addComment': deputySchemaEntry(
		'resource.webhook.addComment',
	),
	'resource.webhook.bulkUpsert': deputySchemaEntry(
		'resource.webhook.bulkUpsert',
	),
	'resource.webhook.create': deputySchemaEntry('resource.webhook.create'),
	'resource.webhook.createOrReplace': deputySchemaEntry(
		'resource.webhook.createOrReplace',
	),
	'resource.webhook.delete': deputySchemaEntry('resource.webhook.delete'),
	'resource.webhook.deleteComment': deputySchemaEntry(
		'resource.webhook.deleteComment',
	),
	'resource.webhook.get': deputySchemaEntry('resource.webhook.get'),
	'resource.webhook.getAsOf': deputySchemaEntry('resource.webhook.getAsOf'),
	'resource.webhook.getFieldInfo': deputySchemaEntry(
		'resource.webhook.getFieldInfo',
	),
	'resource.webhook.list': deputySchemaEntry('resource.webhook.list'),
	'resource.webhook.listComments': deputySchemaEntry(
		'resource.webhook.listComments',
	),
	'resource.webhook.listHistory': deputySchemaEntry(
		'resource.webhook.listHistory',
	),
	'resource.webhook.predict': deputySchemaEntry('resource.webhook.predict'),
	'resource.webhook.replace': deputySchemaEntry('resource.webhook.replace'),
	'resource.webhook.search': deputySchemaEntry('resource.webhook.search'),
	'resource.webhook.update': deputySchemaEntry('resource.webhook.update'),
	'schedule.getFilters': deputySchemaEntry('schedule.getFilters'),
	'scheduleAgent.listLate': deputySchemaEntry('scheduleAgent.listLate'),
	'scheduleAgent.upsertShifts': deputySchemaEntry('scheduleAgent.upsertShifts'),
	'scheduleTemplates.create': deputySchemaEntry('scheduleTemplates.create'),
	'scheduleTemplates.deleteMany': deputySchemaEntry(
		'scheduleTemplates.deleteMany',
	),
	'scheduleTemplates.load': deputySchemaEntry('scheduleTemplates.load'),
	'sessions.listHistory': deputySchemaEntry('sessions.listHistory'),
	'shifts.approveBids': deputySchemaEntry('shifts.approveBids'),
	'shifts.autoBuild': deputySchemaEntry('shifts.autoBuild'),
	'shifts.autoFill': deputySchemaEntry('shifts.autoFill'),
	'shifts.cancelOffers': deputySchemaEntry('shifts.cancelOffers'),
	'shifts.checkConsent': deputySchemaEntry('shifts.checkConsent'),
	'shifts.confirmSwap': deputySchemaEntry('shifts.confirmSwap'),
	'shifts.copy': deputySchemaEntry('shifts.copy'),
	'shifts.create': deputySchemaEntry('shifts.create'),
	'shifts.createConsents': deputySchemaEntry('shifts.createConsents'),
	'shifts.declineBids': deputySchemaEntry('shifts.declineBids'),
	'shifts.declineSwap': deputySchemaEntry('shifts.declineSwap'),
	'shifts.delete': deputySchemaEntry('shifts.delete'),
	'shifts.deleteMatching': deputySchemaEntry('shifts.deleteMatching'),
	'shifts.deleteOpenInvitations': deputySchemaEntry(
		'shifts.deleteOpenInvitations',
	),
	'shifts.get': deputySchemaEntry('shifts.get'),
	'shifts.getBidsStatusCounts': deputySchemaEntry('shifts.getBidsStatusCounts'),
	'shifts.getCopyStatus': deputySchemaEntry('shifts.getCopyStatus'),
	'shifts.getDefaults': deputySchemaEntry('shifts.getDefaults'),
	'shifts.getManyDefaults': deputySchemaEntry('shifts.getManyDefaults'),
	'shifts.getOpenStatusCounts': deputySchemaEntry('shifts.getOpenStatusCounts'),
	'shifts.getPendingSwap': deputySchemaEntry('shifts.getPendingSwap'),
	'shifts.getPermissions': deputySchemaEntry('shifts.getPermissions'),
	'shifts.getPublishStatus': deputySchemaEntry('shifts.getPublishStatus'),
	'shifts.link': deputySchemaEntry('shifts.link'),
	'shifts.list': deputySchemaEntry('shifts.list'),
	'shifts.listAggregated': deputySchemaEntry('shifts.listAggregated'),
	'shifts.listHistory': deputySchemaEntry('shifts.listHistory'),
	'shifts.listLog': deputySchemaEntry('shifts.listLog'),
	'shifts.listOpen': deputySchemaEntry('shifts.listOpen'),
	'shifts.listOpenInvitations': deputySchemaEntry('shifts.listOpenInvitations'),
	'shifts.listOpenPendingApproval': deputySchemaEntry(
		'shifts.listOpenPendingApproval',
	),
	'shifts.listRosters': deputySchemaEntry('shifts.listRosters'),
	'shifts.listSwapsPendingApproval': deputySchemaEntry(
		'shifts.listSwapsPendingApproval',
	),
	'shifts.notifyOffers': deputySchemaEntry('shifts.notifyOffers'),
	'shifts.patchMany': deputySchemaEntry('shifts.patchMany'),
	'shifts.previewPublish': deputySchemaEntry('shifts.previewPublish'),
	'shifts.publish': deputySchemaEntry('shifts.publish'),
	'shifts.recommendSwap': deputySchemaEntry('shifts.recommendSwap'),
	'shifts.resave': deputySchemaEntry('shifts.resave'),
	'shifts.resumePublish': deputySchemaEntry('shifts.resumePublish'),
	'shifts.searchMine': deputySchemaEntry('shifts.searchMine'),
	'shifts.split': deputySchemaEntry('shifts.split'),
	'shifts.suggestEmployees': deputySchemaEntry('shifts.suggestEmployees'),
	'shifts.update': deputySchemaEntry('shifts.update'),
	'shifts.updateMany': deputySchemaEntry('shifts.updateMany'),
	'shifts.updateOpenShiftStatus': deputySchemaEntry(
		'shifts.updateOpenShiftStatus',
	),
	'shifts.upsertMany': deputySchemaEntry('shifts.upsertMany'),
	'shifts.validate': deputySchemaEntry('shifts.validate'),
	'subscription.get': deputySchemaEntry('subscription.get'),
	'subscription.listAddOns': deputySchemaEntry('subscription.listAddOns'),
	'subscription.updateAddOns': deputySchemaEntry('subscription.updateAddOns'),
	'supervise.employees.addLocation': deputySchemaEntry(
		'supervise.employees.addLocation',
	),
	'supervise.employees.delete': deputySchemaEntry('supervise.employees.delete'),
	'supervise.employees.get': deputySchemaEntry('supervise.employees.get'),
	'supervise.employees.getShiftInfo': deputySchemaEntry(
		'supervise.employees.getShiftInfo',
	),
	'supervise.employees.invite': deputySchemaEntry('supervise.employees.invite'),
	'supervise.employees.list': deputySchemaEntry('supervise.employees.list'),
	'supervise.employees.reactivate': deputySchemaEntry(
		'supervise.employees.reactivate',
	),
	'supervise.employees.removeLocation': deputySchemaEntry(
		'supervise.employees.removeLocation',
	),
	'supervise.employees.setAwardFromLibrary': deputySchemaEntry(
		'supervise.employees.setAwardFromLibrary',
	),
	'supervise.employees.terminate': deputySchemaEntry(
		'supervise.employees.terminate',
	),
	'supervise.employees.update': deputySchemaEntry('supervise.employees.update'),
	'supervise.leave.listForEmployee': deputySchemaEntry(
		'supervise.leave.listForEmployee',
	),
	'supervise.rosters.getRecommendations': deputySchemaEntry(
		'supervise.rosters.getRecommendations',
	),
	'supervise.rosters.listRecent': deputySchemaEntry(
		'supervise.rosters.listRecent',
	),
	'supervise.timesheets.end': deputySchemaEntry('supervise.timesheets.end'),
	'supervise.timesheets.getDetails': deputySchemaEntry(
		'supervise.timesheets.getDetails',
	),
	'supervise.timesheets.pause': deputySchemaEntry('supervise.timesheets.pause'),
	'supervise.timesheets.start': deputySchemaEntry('supervise.timesheets.start'),
	'supervise.unavailability.listForEmployee': deputySchemaEntry(
		'supervise.unavailability.listForEmployee',
	),
	'time.get': deputySchemaEntry('time.get'),
	'time.getForLocation': deputySchemaEntry('time.getForLocation'),
	'timesheetApproval.addComment': deputySchemaEntry(
		'timesheetApproval.addComment',
	),
	'timesheetApproval.approve': deputySchemaEntry('timesheetApproval.approve'),
	'timesheetApproval.approveMany': deputySchemaEntry(
		'timesheetApproval.approveMany',
	),
	'timesheetApproval.approveRoster': deputySchemaEntry(
		'timesheetApproval.approveRoster',
	),
	'timesheetApproval.approveRosterSync': deputySchemaEntry(
		'timesheetApproval.approveRosterSync',
	),
	'timesheetApproval.approveSync': deputySchemaEntry(
		'timesheetApproval.approveSync',
	),
	'timesheetApproval.approveTime': deputySchemaEntry(
		'timesheetApproval.approveTime',
	),
	'timesheetApproval.approveTimeMany': deputySchemaEntry(
		'timesheetApproval.approveTimeMany',
	),
	'timesheetApproval.approveTimeRoster': deputySchemaEntry(
		'timesheetApproval.approveTimeRoster',
	),
	'timesheetApproval.approveTimeRosterSync': deputySchemaEntry(
		'timesheetApproval.approveTimeRosterSync',
	),
	'timesheetApproval.approveTimeSync': deputySchemaEntry(
		'timesheetApproval.approveTimeSync',
	),
	'timesheetApproval.cancelDisputeAttestation': deputySchemaEntry(
		'timesheetApproval.cancelDisputeAttestation',
	),
	'timesheetApproval.confirmAttestation': deputySchemaEntry(
		'timesheetApproval.confirmAttestation',
	),
	'timesheetApproval.create': deputySchemaEntry('timesheetApproval.create'),
	'timesheetApproval.discard': deputySchemaEntry('timesheetApproval.discard'),
	'timesheetApproval.discardMany': deputySchemaEntry(
		'timesheetApproval.discardMany',
	),
	'timesheetApproval.discardRoster': deputySchemaEntry(
		'timesheetApproval.discardRoster',
	),
	'timesheetApproval.disputeAttestation': deputySchemaEntry(
		'timesheetApproval.disputeAttestation',
	),
	'timesheetApproval.endShift': deputySchemaEntry('timesheetApproval.endShift'),
	'timesheetApproval.forecastMany': deputySchemaEntry(
		'timesheetApproval.forecastMany',
	),
	'timesheetApproval.getApplicableRangeSummary': deputySchemaEntry(
		'timesheetApproval.getApplicableRangeSummary',
	),
	'timesheetApproval.getConfig': deputySchemaEntry(
		'timesheetApproval.getConfig',
	),
	'timesheetApproval.getPayReturnRates': deputySchemaEntry(
		'timesheetApproval.getPayReturnRates',
	),
	'timesheetApproval.getPaySuggestion': deputySchemaEntry(
		'timesheetApproval.getPaySuggestion',
	),
	'timesheetApproval.getRoster': deputySchemaEntry(
		'timesheetApproval.getRoster',
	),
	'timesheetApproval.listEmployeesByStatus': deputySchemaEntry(
		'timesheetApproval.listEmployeesByStatus',
	),
	'timesheetApproval.listQuestions': deputySchemaEntry(
		'timesheetApproval.listQuestions',
	),
	'timesheetApproval.markPaid': deputySchemaEntry('timesheetApproval.markPaid'),
	'timesheetApproval.markPaidMany': deputySchemaEntry(
		'timesheetApproval.markPaidMany',
	),
	'timesheetApproval.markUnpaid': deputySchemaEntry(
		'timesheetApproval.markUnpaid',
	),
	'timesheetApproval.markUnpaidMany': deputySchemaEntry(
		'timesheetApproval.markUnpaidMany',
	),
	'timesheetApproval.reapprove': deputySchemaEntry(
		'timesheetApproval.reapprove',
	),
	'timesheetApproval.reinstate': deputySchemaEntry(
		'timesheetApproval.reinstate',
	),
	'timesheetApproval.resolveDisputedAttestation': deputySchemaEntry(
		'timesheetApproval.resolveDisputedAttestation',
	),
	'timesheetApproval.suggestRounding': deputySchemaEntry(
		'timesheetApproval.suggestRounding',
	),
	'timesheetApproval.unapprovePay': deputySchemaEntry(
		'timesheetApproval.unapprovePay',
	),
	'timesheetApproval.unapprovePayMany': deputySchemaEntry(
		'timesheetApproval.unapprovePayMany',
	),
	'timesheetApproval.unapproveTime': deputySchemaEntry(
		'timesheetApproval.unapproveTime',
	),
	'timesheetApproval.unapproveTimeMany': deputySchemaEntry(
		'timesheetApproval.unapproveTimeMany',
	),
	'timesheetApproval.update': deputySchemaEntry('timesheetApproval.update'),
	'timesheetApproval.validateCreate': deputySchemaEntry(
		'timesheetApproval.validateCreate',
	),
	'timesheetApproval.validateUpdate': deputySchemaEntry(
		'timesheetApproval.validateUpdate',
	),
	'timesheetExport.getConfig': deputySchemaEntry('timesheetExport.getConfig'),
	'timesheetExport.getFeatureStatus': deputySchemaEntry(
		'timesheetExport.getFeatureStatus',
	),
	'timesheetExport.getRateSummary': deputySchemaEntry(
		'timesheetExport.getRateSummary',
	),
	'timesheetExport.getSummary': deputySchemaEntry('timesheetExport.getSummary'),
	'timesheetExport.listPayPeriodFilters': deputySchemaEntry(
		'timesheetExport.listPayPeriodFilters',
	),
	'timesheetExport.refreshEmployeeFilters': deputySchemaEntry(
		'timesheetExport.refreshEmployeeFilters',
	),
	'timesheetExport.refreshLocationFilters': deputySchemaEntry(
		'timesheetExport.refreshLocationFilters',
	),
	'timesheetExport.refreshPayCenterFilters': deputySchemaEntry(
		'timesheetExport.refreshPayCenterFilters',
	),
	'timesheets.autoEnd': deputySchemaEntry('timesheets.autoEnd'),
	'timesheets.create': deputySchemaEntry('timesheets.create'),
	'timesheets.delete': deputySchemaEntry('timesheets.delete'),
	'timesheets.end': deputySchemaEntry('timesheets.end'),
	'timesheets.export': deputySchemaEntry('timesheets.export'),
	'timesheets.get': deputySchemaEntry('timesheets.get'),
	'timesheets.list': deputySchemaEntry('timesheets.list'),
	'timesheets.listForExport': deputySchemaEntry('timesheets.listForExport'),
	'timesheets.pause': deputySchemaEntry('timesheets.pause'),
	'timesheets.start': deputySchemaEntry('timesheets.start'),
	'timesheets.update': deputySchemaEntry('timesheets.update'),
	'weather.getLocationDaily': deputySchemaEntry('weather.getLocationDaily'),
	'webhooks.trigger': deputySchemaEntry('webhooks.trigger'),
	'webhooks.triggerBulk': deputySchemaEntry('webhooks.triggerBulk'),
} satisfies RequiredPluginEndpointSchemas<typeof deputyEndpointsNested>;

export const deputyEndpointMeta = {
	'accessRoles.create': {
		riskLevel: 'write',
		description:
			'Create an access role (a permission set employees can be given): its name, who it reports to and whether it requires two-factor sign-in.',
	},
	'accessRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an access role by id.',
	},
	'accessRoles.get': {
		riskLevel: 'read',
		description:
			'Get one access role by id, with its privileges and reporting lines.',
	},
	'accessRoles.getPrivilegeHierarchy': {
		riskLevel: 'read',
		description: 'Get privilege hierarchy.',
	},
	'accessRoles.list': {
		riskLevel: 'read',
		description: 'List all available roles.',
	},
	'accessRoles.listEmployees': {
		riskLevel: 'read',
		description: 'Get team members by role.',
	},
	'accessRoles.listHistory': {
		riskLevel: 'read',
		description: 'List employee role history.',
	},
	'accessRoles.update': {
		riskLevel: 'destructive',
		description:
			'Update an access role by id: its name, reporting lines, privileges or two-factor requirement. It changes the privileges of everyone who holds the role.',
	},
	'accountStats.getPayCalendarCoverage': {
		riskLevel: 'read',
		description: 'Get pay calendar coverage stats for the current tenant.',
	},
	'accountStats.getPayRateCoverage': {
		riskLevel: 'read',
		description: 'Get pay rate coverage stats for the current tenant.',
	},
	'agreedHours.archiveVersion': {
		riskLevel: 'write',
		description: "Archive an Employee's Agreed Hours version with reason.",
	},
	'agreedHours.consent': {
		riskLevel: 'write',
		description: 'Consent to Agreed Hours for an Employee.',
	},
	'agreedHours.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes/Archives Agreed Hours for an Employee.',
	},
	'agreedHours.diffVersions': {
		riskLevel: 'read',
		description: 'Diff Agreed Hours for an Employee.',
	},
	'agreedHours.get': {
		riskLevel: 'read',
		description: "Get an Employee's Agreed Hours.",
	},
	'agreedHours.getConfiguration': {
		riskLevel: 'read',
		description: "Get an Employee's Agreed Hours configuration.",
	},
	'agreedHours.getConsentRecords': {
		riskLevel: 'read',
		description: "Get an Employee's Agreed Hours Consent Records by RecordId.",
	},
	'agreedHours.getCurrent': {
		riskLevel: 'read',
		description: "Get an Employee's Agreed Hours by Version.",
	},
	'agreedHours.getVersion': {
		riskLevel: 'read',
		description: "Get an Employee's Agreed Hours by Version.",
	},
	'agreedHours.listCommonAreas': {
		riskLevel: 'read',
		description:
			'Get Common Areas by Employee Ids. Get all common areas of the given Employees by Ids NOTE: Will only returned shared areas.',
	},
	'agreedHours.notify': {
		riskLevel: 'destructive',
		description:
			'Notify an Employee of their Agreed Hours. Deputy notifies the employee of their agreed hours.',
	},
	'agreedHours.set': {
		riskLevel: 'write',
		description:
			"Set an Employee's Agreed Hours. Note that agreedHour.details.weeks is required but can be an empty array.",
	},
	'agreedHours.updateMany': {
		riskLevel: 'write',
		description:
			"Set multiple Employees' Agreed Hours. Set one Agreed Hour for multiple Employees. Note that agreedHour.details.weeks is required but can be an empty array.",
	},
	'aiAssistant.getSettings': {
		riskLevel: 'read',
		description: "Get the account's Deputy AI assistant settings.",
	},
	'areaRates.batchSave': {
		riskLevel: 'write',
		description: 'Batch save area rate for multiple employees.',
	},
	'areaRates.get': {
		riskLevel: 'read',
		description: 'Retrieve area rate by given Employee Id.',
	},
	'areas.create': {
		riskLevel: 'write',
		description:
			'Create an area (a department of a location where shifts are worked).',
	},
	'areas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an area by id.',
	},
	'areas.get': {
		riskLevel: 'read',
		description: 'Retrieve area by given Id.',
	},
	'areas.list': {
		riskLevel: 'read',
		description:
			'List all existing areas with filtering capabilities. Supports searching by name, location ID, active status, and other fields using the filters parameter.',
	},
	'areas.listByEmployee': {
		riskLevel: 'read',
		description: 'List data based on employee id.',
	},
	'areas.listInUse': {
		riskLevel: 'read',
		description: 'Fetch list of areas that being used in timesheet or roster.',
	},
	'areas.listTrainedEmployees': {
		riskLevel: 'read',
		description: 'Fetch list of areas that an employee is trained in.',
	},
	'areas.update': {
		riskLevel: 'write',
		description: 'Update an existing area.',
	},
	'availability.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an employee availability entry by id.',
	},
	'availability.get': {
		riskLevel: 'read',
		description:
			'Get one employee availability entry (when an employee can or cannot work) by id.',
	},
	'availability.list': {
		riskLevel: 'read',
		description:
			'List employee availability entries that match the filters in the body (employees, date range).',
	},
	'business.getDetails': {
		riskLevel: 'read',
		description: 'Get the business general details.',
	},
	'business.updateDetails': {
		riskLevel: 'write',
		description: 'Update business general details.',
	},
	'businessSettings.get': {
		riskLevel: 'read',
		description:
			'Get business settings by key: the body names the settings group and keys to read.',
	},
	'businessSettings.getTemplate': {
		riskLevel: 'read',
		description:
			'Get the template of a business settings group for a channel (`group`, `embedChannel`).',
	},
	'businessSettings.listRoleIdsWithTwoFactor': {
		riskLevel: 'read',
		description: 'Get employee role I ds with two FA enforced.',
	},
	'businessSettings.listVisibleEmployeeRoles': {
		riskLevel: 'read',
		description: 'Get all visible employee roles.',
	},
	'businessSettings.listVisibleEmployeeRolesWithAdvisor': {
		riskLevel: 'read',
		description: 'Get all visible employee roles include advisor.',
	},
	'chat.getEmployeesShiftStatus': {
		riskLevel: 'read',
		description:
			'Get Employees Shift Status. Get the shift status of employees - uses a POST request because it expects eventually a large payload that might be too large for a GET request.',
	},
	'compliance.associateLeaveRules': {
		riskLevel: 'write',
		description: 'Associate leave rules.',
	},
	'compliance.batchSaveContractConfigs': {
		riskLevel: 'write',
		description: 'Batch save contract configs.',
	},
	'compliance.batchSavePayRules': {
		riskLevel: 'write',
		description: 'Batch save pay rules.',
	},
	'compliance.deletePayRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a pay rule by id.',
	},
	'compliance.exportContractJson': {
		riskLevel: 'read',
		description: 'Export contract JSON.',
	},
	'compliance.getContract': {
		riskLevel: 'read',
		description:
			'Get one employment contract (award) by id, with its pay rules.',
	},
	'compliance.getPayPolicyLatestVersion': {
		riskLevel: 'read',
		description: 'Get latest pay policy version.',
	},
	'compliance.importContractJson': {
		riskLevel: 'write',
		description: 'Import contract JSON.',
	},
	'compliance.listAwards': {
		riskLevel: 'read',
		description:
			'List the awards (industry pay templates) available to the account.',
	},
	'compliance.listCalculationTypes': {
		riskLevel: 'read',
		description: 'Get calculation types.',
	},
	'compliance.listContractEmployees': {
		riskLevel: 'read',
		description: 'Get employees by contract.',
	},
	'compliance.listContracts': {
		riskLevel: 'read',
		description: "List the account's employment contracts (awards).",
	},
	'compliance.listEmployeeRates': {
		riskLevel: 'read',
		description: 'Get employee rates by contract.',
	},
	'compliance.listLeaveRules': {
		riskLevel: 'read',
		description:
			'List the leave rules that can be attached to employment contracts.',
	},
	'compliance.listPayPolicies': {
		riskLevel: 'read',
		description: "List the account's pay policies.",
	},
	'compliance.saveContractPayRuleOrder': {
		riskLevel: 'write',
		description: 'Save contract pay rule order.',
	},
	'compliance.unassociateLeaveRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassociate leave rule.',
	},
	'compliance.unassociatePayRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassociate pay rule.',
	},
	'compliance.updateContract': {
		riskLevel: 'write',
		description: 'Update an employment contract (award) by id.',
	},
	'compliance.updateContractJson': {
		riskLevel: 'write',
		description: 'Update contract JSON.',
	},
	'compliance.updateEmployeeRates': {
		riskLevel: 'write',
		description: 'Update employee rates.',
	},
	'contractLevels.get': {
		riskLevel: 'read',
		description:
			'Get one contract level (a pay level within an employment contract) by id.',
	},
	'contractLevels.listEmployees': {
		riskLevel: 'read',
		description: 'Get employees by level ID.',
	},
	'contractLevels.saveMany': {
		riskLevel: 'write',
		description: 'Create or update several contract levels in one call.',
	},
	'contractLevels.update': {
		riskLevel: 'write',
		description: 'Update a contract level by id.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description: 'Retrieve custom fields data.',
	},
	'customFields.listByRecordType': {
		riskLevel: 'read',
		description: 'Get custom fields by record type.',
	},
	'embeddedReports.copyWorkbook': {
		riskLevel: 'write',
		description: 'Copy an existing workbook.',
	},
	'embeddedReports.createWorkbook': {
		riskLevel: 'write',
		description: 'Create a new workbook.',
	},
	'embeddedReports.deleteWorkbook': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a report workbook by id.',
	},
	'embeddedReports.generateEmbedUrl': {
		riskLevel: 'destructive',
		description:
			'Generate embed URL for a given workbook. It returns a signed URL that opens the report workbook without signing in.',
	},
	'embeddedReports.list': {
		riskLevel: 'read',
		description: 'List available Embedded reports.',
	},
	'embeddedReports.listClassicReports': {
		riskLevel: 'read',
		description: 'List classic reports.',
	},
	'embeddedReports.listHomeFolderWorkbooks': {
		riskLevel: 'read',
		description: 'List available workbooks under embed user home folder.',
	},
	'embeddedReports.listSharedWith': {
		riskLevel: 'read',
		description: 'List shared status of team and users.',
	},
	'embeddedReports.listSharedWithMe': {
		riskLevel: 'read',
		description: 'List all workbooks that have been shared with me.',
	},
	'embeddedReports.listUsersByPermission': {
		riskLevel: 'read',
		description: 'Get the list of users who has the given permission.',
	},
	'embeddedReports.removeSharedAccess': {
		riskLevel: 'write',
		description: 'Remove shared access to the workbook.',
	},
	'embeddedReports.renameWorkbook': {
		riskLevel: 'write',
		description: 'Rename home folder workbook.',
	},
	'embeddedReports.shareWorkbook': {
		riskLevel: 'destructive',
		description:
			'Create or update grants to the workbook. It shares the report workbook with the users, who can then open it.',
	},
	'employeeAgreements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete employee agreement by given Id.',
	},
	'employeeAgreements.get': {
		riskLevel: 'read',
		description: 'Retrieve employee agreement by given Id.',
	},
	'employeeAgreements.list': {
		riskLevel: 'read',
		description: 'Retrieve list of employee agreements.',
	},
	'employeeOnboarding.countRemainingPromoUsages': {
		riskLevel: 'read',
		description: 'Get remaining promo usages.',
	},
	'employeeOnboarding.listStatus': {
		riskLevel: 'read',
		description: 'List onboarding status.',
	},
	'employeeOnboarding.listUpdatedBetween': {
		riskLevel: 'read',
		description:
			'Getting all the employees for selected locations and date range.',
	},
	'employeeProfiles.get': {
		riskLevel: 'read',
		description: 'Retrieve employee profile by given Id.',
	},
	'employeeProfiles.list': {
		riskLevel: 'read',
		description:
			'Retrieve list of employee profile. Supports searching by name, company, active status, role, and other fields using the filters parameter.',
	},
	'employeeProfiles.listByIds': {
		riskLevel: 'read',
		description: 'Retrieve employee profiles by IDs and custom filters.',
	},
	'employeeProfiles.listHistory': {
		riskLevel: 'read',
		description: 'Retrieve Employee Profile History by Employee ID.',
	},
	'employeeSentiment.getLocationSummary': {
		riskLevel: 'read',
		description: 'Get employee sentiment aggregated by location.',
	},
	'employeeSentiment.getLocationWeeklySummary': {
		riskLevel: 'read',
		description: 'Get weekly aggregated employee sentiment data by location.',
	},
	'employeeSentiment.getSettings': {
		riskLevel: 'read',
		description:
			"Get the account's employee sentiment (pulse survey) settings.",
	},
	'employeeSentiment.getSummary': {
		riskLevel: 'read',
		description: 'Get employee sentiment aggregated data.',
	},
	'employeeSentiment.getWeeklySummary': {
		riskLevel: 'read',
		description: 'Get weekly aggregated employee sentiment data.',
	},
	'employees.create': {
		riskLevel: 'destructive',
		description:
			"Create an employee setup. The answer includes the employee's kiosk sign-in PIN (user.pin).",
	},
	'employees.createMany': {
		riskLevel: 'destructive',
		description:
			"Create a bunch of employee setups. The answer includes each employee's kiosk sign-in PIN (user.pin).",
	},
	'employees.get': {
		riskLevel: 'destructive',
		description:
			"Retrieve employee by given Id. The answer includes the employee's kiosk sign-in PIN (user.pin).",
	},
	'employees.getStandardDayHours': {
		riskLevel: 'read',
		description: 'Get employee standard day hours.',
	},
	'employees.list': {
		riskLevel: 'destructive',
		description:
			"Retrieve list of employees. The answer includes each employee's kiosk sign-in PIN (user.pin).",
	},
	'employees.listPreferences': {
		riskLevel: 'read',
		description:
			"List one employee's preferences (work preferences they set) by employee id.",
	},
	'employees.update': {
		riskLevel: 'destructive',
		description:
			"Patch an employee setup. The answer includes the employee's kiosk sign-in PIN (user.pin).",
	},
	'employees.updateMany': {
		riskLevel: 'destructive',
		description:
			"Patch an employee setup. The answer includes each employee's kiosk sign-in PIN (user.pin).",
	},
	'employees.validateEmails': {
		riskLevel: 'read',
		description:
			'Check whether email addresses can be used for new employees (not already taken in the account).',
	},
	'employmentConditions.get': {
		riskLevel: 'read',
		description:
			'Retrieve employment condition by given Id. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install.',
	},
	'employmentConditions.list': {
		riskLevel: 'read',
		description:
			'Retrieve list of employment conditions. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install.',
	},
	'employmentContracts.create': {
		riskLevel: 'write',
		description: 'Create a new Employment Contract.',
	},
	'employmentContracts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Employment Contracts.',
	},
	'employmentContracts.get': {
		riskLevel: 'read',
		description:
			'Retrieve Employment Contracts by given Id. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install.',
	},
	'employmentContracts.list': {
		riskLevel: 'read',
		description:
			'List all existing Employment Contracts. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install.',
	},
	'employmentContracts.update': {
		riskLevel: 'write',
		description: 'Update an existing Employment Contracts.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Upload a file to Deputy (for example a document to attach to a record); the answer carries the file id.',
	},
	'hr.performOnboardingAction': {
		riskLevel: 'destructive',
		description:
			'Perform. An onboarding action can email the employee (for example, an onboarding invitation).',
	},
	'laborModelRules.copy': {
		riskLevel: 'write',
		description:
			'Bulk copy labor model rules from one location to many locations.',
	},
	'laborModelRules.create': {
		riskLevel: 'write',
		description: 'Create a New Labor Model Rule.',
	},
	'laborModelRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Labor Model Rule.',
	},
	'laborModelRules.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Bulk Delete labor model rules.',
	},
	'laborModelRules.list': {
		riskLevel: 'read',
		description: 'Get all Labor Model Rules.',
	},
	'laborModelRules.listPendingJobs': {
		riskLevel: 'read',
		description: 'Get pending labor model run jobs.',
	},
	'laborModelRules.run': {
		riskLevel: 'write',
		description: 'Run labor model for start and end timestamp.',
	},
	'laborModelRules.update': {
		riskLevel: 'write',
		description: 'Edit an Existing Labor Model Rule.',
	},
	'leave.absences.validate': {
		riskLevel: 'read',
		description: 'Validate employee leave absences.',
	},
	'leave.accruals.previewAgreedHoursRecalculation': {
		riskLevel: 'read',
		description: 'Agreed hours recalculation preview.',
	},
	'leave.auditLog.list': {
		riskLevel: 'read',
		description:
			"List the audit log of one employee's leave policy: balance changes and who made them.",
	},
	'leave.balances.create': {
		riskLevel: 'write',
		description: 'Create leave balance.',
	},
	'leave.balances.get': {
		riskLevel: 'read',
		description: "Get one employee's leave balances under one leave rule.",
	},
	'leave.balances.listForEmployee': {
		riskLevel: 'read',
		description: 'List leave balances for employee.',
	},
	'leave.concurrentCap.get': {
		riskLevel: 'read',
		description: 'Get concurrent leave cap config.',
	},
	'leave.config.get': {
		riskLevel: 'read',
		description: "Get the account's leave configuration.",
	},
	'leave.config.update': {
		riskLevel: 'write',
		description:
			"Update the account's leave configuration (only the fields sent change).",
	},
	'leave.entitlements.listEmployeesForRule': {
		riskLevel: 'read',
		description: 'Get employees by entitled leave rule.',
	},
	'leave.entitlements.listForEmployee': {
		riskLevel: 'read',
		description: 'Get employee leave entitlements.',
	},
	'leave.locationSettings.get': {
		riskLevel: 'read',
		description:
			'Get Leave Location Settings. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install.',
	},
	'leave.nonWorkingDays.list': {
		riskLevel: 'read',
		description: 'Get non working days to given company id and date range.',
	},
	'leave.payRules.countOvertime': {
		riskLevel: 'read',
		description: 'Count overtime pay rules by leave rule ID.',
	},
	'leave.requests.create': {
		riskLevel: 'destructive',
		description:
			'Create a new leave request. Deputy notifies the managers listed in notifyManagerIds.',
	},
	'leave.requests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a leave request.',
	},
	'leave.requests.get': {
		riskLevel: 'read',
		description: 'Retrieve leave request by given Id.',
	},
	'leave.requests.list': {
		riskLevel: 'read',
		description: 'List all existing leave request.',
	},
	'leave.requests.listUpcoming': {
		riskLevel: 'read',
		description: 'List upcoming leave requests for an employee.',
	},
	'leave.requests.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing leave request. Deputy notifies the managers listed in notifyManagerIds.',
	},
	'leave.requests.updateExternalId': {
		riskLevel: 'destructive',
		description:
			'Update the external ID of a leave request. Deputy notifies the managers listed in notifyManagerIds.',
	},
	'leave.rules.listToil': {
		riskLevel: 'read',
		description: 'List toil leave rules.',
	},
	'locations.fetchSettingValues': {
		riskLevel: 'read',
		description: 'Retrieve list of location setting lite version.',
	},
	'locations.fetchSettings': {
		riskLevel: 'read',
		description: 'Retrieve list of location setting.',
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Retrieve location profile by given Id.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			'Retrieve list of location profile with filtering capabilities. Supports searching by name, code, active status, parent location, and other fields using the filters parameter.',
	},
	'locations.unarchive': {
		riskLevel: 'write',
		description: 'Unarchive location by given Id.',
	},
	'locations.updateAddress': {
		riskLevel: 'write',
		description: 'Update Address of location profile by given Id.',
	},
	'locations.updateBusinessNumber': {
		riskLevel: 'write',
		description: 'Update Business Number of location profile by given Id.',
	},
	'me.getIncomingShiftOffer': {
		riskLevel: 'read',
		description: 'Get incoming shift offer.',
	},
	'me.listAlsoWorking': {
		riskLevel: 'read',
		description: 'Retrieve my colleagues that are also working.',
	},
	'me.listPendingSwaps': {
		riskLevel: 'read',
		description: 'Get pending swap shifts.',
	},
	'metrics.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete metric values (sales or other forecast data) that match the body.',
	},
	'metrics.download': {
		riskLevel: 'read',
		description:
			'Download metric values (sales and other forecast data) for a date range.',
	},
	'metrics.getBudgetStatus': {
		riskLevel: 'read',
		description: 'check budget status.',
	},
	'metrics.getRaw': {
		riskLevel: 'read',
		description:
			'Get raw metric values (sales and other forecast data) for a date range.',
	},
	'metrics.upsert': {
		riskLevel: 'write',
		description:
			'Create or update metric values (sales or other forecast data) by location, type and time.',
	},
	'metrics.upsertMany': {
		riskLevel: 'write',
		description: 'Upsert metrics asynchronously.',
	},
	'my.leave.list': {
		riskLevel: 'read',
		description: 'List the leave requests of the user the token belongs to.',
	},
	'my.locations.get': {
		riskLevel: 'read',
		description:
			'Get one location the user the token belongs to can work in, by id.',
	},
	'my.locations.list': {
		riskLevel: 'read',
		description:
			'List the locations the user the token belongs to can work in.',
	},
	'my.rosters.listUpcoming': {
		riskLevel: 'read',
		description:
			'List the upcoming shifts (rosters) of the user the token belongs to: when they next work.',
	},
	'my.tasks.list': {
		riskLevel: 'read',
		description: 'List the tasks of the user the token belongs to.',
	},
	'my.timesheets.list': {
		riskLevel: 'read',
		description: 'List the timesheets of the user the token belongs to.',
	},
	'my.unavailability.list': {
		riskLevel: 'read',
		description:
			'List the unavailability entries of the user the token belongs to.',
	},
	'payCalendars.assignEmployees': {
		riskLevel: 'write',
		description: 'Assign pay calendar to employees.',
	},
	'payCalendars.create': {
		riskLevel: 'write',
		description: 'Create pay calendar.',
	},
	'payCalendars.deactivate': {
		riskLevel: 'write',
		description: 'Deactivate a pay calendar by id.',
	},
	'payCalendars.get': {
		riskLevel: 'read',
		description: 'Retrieve a pay calendar by id.',
	},
	'payCalendars.list': {
		riskLevel: 'read',
		description: 'Retrieve list of pay calendars.',
	},
	'payCalendars.listEmployees': {
		riskLevel: 'read',
		description: 'Retrieve list of employees assigned to a pay calendar.',
	},
	'payCalendars.listPayPeriods': {
		riskLevel: 'read',
		description: 'Retrieve list of employees assigned to a pay calendar.',
	},
	'payCalendars.searchEmployees': {
		riskLevel: 'read',
		description: 'Retrieve list of employees assigned to a pay calendar.',
	},
	'payCalendars.update': {
		riskLevel: 'write',
		description: 'Update pay calendar.',
	},
	'payComparison.cancelReports': {
		riskLevel: 'write',
		description:
			"Cancel Pay Comparison reports. Cancels one or more reports while they are in the PENDING state. Additional results will not be calculated and the Excel spreadsheet will not be created. Reports which can't be found are ignored. Reports which are not PENDING are ignored.",
	},
	'payComparison.deleteReports': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Pay Comparison reports.',
	},
	'payComparison.downloadReport': {
		riskLevel: 'read',
		description: 'Download Pay Comparison reports.',
	},
	'payComparison.listEmployees': {
		riskLevel: 'read',
		description:
			'Gets Pay Comparison Employees. Returns a list of employees matching the criteria. It is better to use the new employeeQuery field, which can match against contract ID and employee ID. NB: It is impossible to retrieve an employee if they have no contract.',
	},
	'payComparison.listReports': {
		riskLevel: 'read',
		description: 'Find a list of Pay Comparison reports.',
	},
	'payComparison.resubmitReports': {
		riskLevel: 'write',
		description: 'Resubmit Pay Comparison reports.',
	},
	'payComparison.submitReport': {
		riskLevel: 'write',
		description:
			'Submit a Pay Comparison report. Use this endpoint to submit a new pay comparison report. Note that you may specify comparisonContractId or awardOverride but not both. If specifying awardOverride, you must also specify baseRateOverride. baseRateOverride must not be specified with comparisonContractId.',
	},
	'payroll.listAwardsLibrary': {
		riskLevel: 'read',
		description:
			'List the award library: the awards (pay templates) by country, each with its award code, that supervise.employees.setAwardFromLibrary takes.',
	},
	'payrollExportTemplates.create': {
		riskLevel: 'write',
		description: 'Create a new Template.',
	},
	'payrollExportTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a payroll export template by id.',
	},
	'payrollExportTemplates.get': {
		riskLevel: 'read',
		description: 'Get a Template with given ID.',
	},
	'payrollExportTemplates.list': {
		riskLevel: 'read',
		description:
			"List the account's payroll export templates (the layouts timesheets are exported in).",
	},
	'payrollExportTemplates.update': {
		riskLevel: 'write',
		description: 'Update a payroll export template by id.',
	},
	'people.listCompanies': {
		riskLevel: 'read',
		description: 'Get a list of Companies.',
	},
	'people.listContracts': {
		riskLevel: 'read',
		description: 'Get a list of Contracts used within a Company.',
	},
	'permissions.list': {
		riskLevel: 'read',
		description:
			'List the permissions (privileges) of the user the token belongs to. Live 12-08 with a permanent token Deputy answered 403 "Invalid subject request".',
	},
	'permissions.listEmployeesWithPrivilege': {
		riskLevel: 'read',
		description:
			'Get employee IDs with privilege. Live 12-08 with a permanent token Deputy answered 403 "Invalid subject request".',
	},
	'permissions.listUsersWithPrivilege': {
		riskLevel: 'read',
		description:
			'Get user IDs with privilege. Live 12-08 with a permanent token Deputy answered 403 "Invalid subject request".',
	},
	'reactions.create': {
		riskLevel: 'write',
		description: 'Create a new reaction.',
	},
	'reactions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing reaction.',
	},
	'reports.create': {
		riskLevel: 'write',
		description:
			'Create a report of the type in the body; the answer carries its id for reports.getUrl.',
	},
	'reports.exportScheduleVariance': {
		riskLevel: 'read',
		description:
			'Retrieve a export schedule vs timesheet vs sales report (via background job). Live 12-08 Deputy answered 400 "areaIds: must specify at least one area" without areaIds.',
	},
	'reports.getUrl': {
		riskLevel: 'write',
		description: 'Get the download URL of a report by type and id.',
	},
	'reports.list': {
		riskLevel: 'read',
		description: 'List the reports of one type.',
	},
	'resource.address.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one address record (Address).',
	},
	'resource.address.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update Address. Accepts an array of records. Each record is processed independently.',
	},
	'resource.address.create': {
		riskLevel: 'write',
		description:
			'Create a address record (Address). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.address.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a address record (Address) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.address.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a address record (Address) by its Id.',
	},
	'resource.address.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a address record (Address).',
	},
	'resource.address.get': {
		riskLevel: 'read',
		description: 'Get one address record (Address) by its Id.',
	},
	'resource.address.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a address record (Address) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.address.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Address. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.address.list': {
		riskLevel: 'read',
		description:
			'List address records (Address) the caller can see, up to 500 per call. For a filtered or paged list use resource.address.search.',
	},
	'resource.address.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one address record (Address).',
	},
	'resource.address.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one address record (Address).',
	},
	'resource.address.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Address record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.address.replace': {
		riskLevel: 'write',
		description:
			'Update a address record (Address) by Id with PUT; Deputy names it replace.',
	},
	'resource.address.search': {
		riskLevel: 'read',
		description:
			'Search address records (Address). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.address.update': {
		riskLevel: 'write',
		description:
			'Update a address record (Address) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.category.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one category record (Category).',
	},
	'resource.category.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a category record (Category).',
	},
	'resource.category.get': {
		riskLevel: 'read',
		description: 'Get one category record (Category) by its Id.',
	},
	'resource.category.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a category record (Category) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.category.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Category. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.category.list': {
		riskLevel: 'read',
		description:
			'List category records (Category) the caller can see, up to 500 per call. For a filtered or paged list use resource.category.search.',
	},
	'resource.category.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one category record (Category).',
	},
	'resource.category.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one category record (Category).',
	},
	'resource.category.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Category record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.category.search': {
		riskLevel: 'read',
		description:
			'Search category records (Category). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.comment.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one comment record (Comment).',
	},
	'resource.comment.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a comment record (Comment).',
	},
	'resource.comment.get': {
		riskLevel: 'read',
		description: 'Get one comment record (Comment) by its Id.',
	},
	'resource.comment.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a comment record (Comment) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.comment.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Comment. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.comment.list': {
		riskLevel: 'read',
		description:
			'List comment records (Comment) the caller can see, up to 500 per call. For a filtered or paged list use resource.comment.search.',
	},
	'resource.comment.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one comment record (Comment).',
	},
	'resource.comment.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one comment record (Comment).',
	},
	'resource.comment.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Comment record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.comment.search': {
		riskLevel: 'read',
		description:
			'Search comment records (Comment). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.company.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one company record (Company).',
	},
	'resource.company.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a company record (Company).',
	},
	'resource.company.get': {
		riskLevel: 'read',
		description: 'Get one company record (Company) by its Id.',
	},
	'resource.company.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a company record (Company) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.company.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Company. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.company.list': {
		riskLevel: 'read',
		description:
			'List company records (Company) the caller can see, up to 500 per call. For a filtered or paged list use resource.company.search.',
	},
	'resource.company.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one company record (Company).',
	},
	'resource.company.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one company record (Company).',
	},
	'resource.company.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Company record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.company.search': {
		riskLevel: 'read',
		description:
			'Search company records (Company). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.companyPeriod.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one company period record (CompanyPeriod).',
	},
	'resource.companyPeriod.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a company period record (CompanyPeriod).',
	},
	'resource.companyPeriod.get': {
		riskLevel: 'read',
		description: 'Get one company period record (CompanyPeriod) by its Id.',
	},
	'resource.companyPeriod.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a company period record (CompanyPeriod) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.companyPeriod.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for CompanyPeriod. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.companyPeriod.list': {
		riskLevel: 'read',
		description:
			'List company period records (CompanyPeriod) the caller can see, up to 500 per call. For a filtered or paged list use resource.companyPeriod.search.',
	},
	'resource.companyPeriod.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one company period record (CompanyPeriod).',
	},
	'resource.companyPeriod.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one company period record (CompanyPeriod).',
	},
	'resource.companyPeriod.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a CompanyPeriod record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.companyPeriod.search': {
		riskLevel: 'read',
		description:
			'Search company period records (CompanyPeriod). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.contact.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one contact record (Contact).',
	},
	'resource.contact.bulkUpsert': {
		riskLevel: 'destructive',
		description:
			"Bulk create/update Contact. Accepts an array of records. Each record is processed independently. It can change an employee's email address, where Deputy sends sign-in and invitation emails.",
	},
	'resource.contact.create': {
		riskLevel: 'destructive',
		description:
			"Create a contact record (Contact). Send the fields to set; the answer is the new record with its Id. It can change an employee's email address, where Deputy sends sign-in and invitation emails.",
	},
	'resource.contact.createOrReplace': {
		riskLevel: 'destructive',
		description:
			"Create a contact record (Contact) with PUT on the collection; Deputy names it create-or-replace. It can change an employee's email address, where Deputy sends sign-in and invitation emails.",
	},
	'resource.contact.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact record (Contact) by its Id.',
	},
	'resource.contact.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a contact record (Contact).',
	},
	'resource.contact.get': {
		riskLevel: 'read',
		description: 'Get one contact record (Contact) by its Id.',
	},
	'resource.contact.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a contact record (Contact) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.contact.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Contact. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.contact.list': {
		riskLevel: 'read',
		description:
			'List contact records (Contact) the caller can see, up to 500 per call. For a filtered or paged list use resource.contact.search.',
	},
	'resource.contact.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one contact record (Contact).',
	},
	'resource.contact.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one contact record (Contact).',
	},
	'resource.contact.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Contact record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.contact.replace': {
		riskLevel: 'destructive',
		description:
			"Update a contact record (Contact) by Id with PUT; Deputy names it replace. It can change an employee's email address, where Deputy sends sign-in and invitation emails.",
	},
	'resource.contact.search': {
		riskLevel: 'read',
		description:
			'Search contact records (Contact). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.contact.update': {
		riskLevel: 'destructive',
		description:
			"Update a contact record (Contact) by Id. Fields left out keep their values; the answer is the updated record. It can change an employee's email address, where Deputy sends sign-in and invitation emails.",
	},
	'resource.country.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one country record (Country).',
	},
	'resource.country.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a country record (Country).',
	},
	'resource.country.get': {
		riskLevel: 'read',
		description: 'Get one country record (Country) by its Id.',
	},
	'resource.country.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a country record (Country) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.country.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Country. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.country.list': {
		riskLevel: 'read',
		description:
			'List country records (Country) the caller can see, up to 500 per call. For a filtered or paged list use resource.country.search.',
	},
	'resource.country.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one country record (Country).',
	},
	'resource.country.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one country record (Country).',
	},
	'resource.country.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Country record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.country.search': {
		riskLevel: 'read',
		description:
			'Search country records (Country). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.customAppData.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one custom app data record (CustomAppData).',
	},
	'resource.customAppData.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a custom app data record (CustomAppData).',
	},
	'resource.customAppData.get': {
		riskLevel: 'read',
		description: 'Get one custom app data record (CustomAppData) by its Id.',
	},
	'resource.customAppData.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a custom app data record (CustomAppData) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.customAppData.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for CustomAppData. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.customAppData.list': {
		riskLevel: 'read',
		description:
			'List custom app data records (CustomAppData) the caller can see, up to 500 per call. For a filtered or paged list use resource.customAppData.search.',
	},
	'resource.customAppData.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one custom app data record (CustomAppData).',
	},
	'resource.customAppData.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one custom app data record (CustomAppData).',
	},
	'resource.customAppData.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a CustomAppData record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.customAppData.search': {
		riskLevel: 'read',
		description:
			'Search custom app data records (CustomAppData). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.customField.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one custom field record (CustomField).',
	},
	'resource.customField.bulkUpsert': {
		riskLevel: 'destructive',
		description:
			'Bulk create/update CustomField. Accepts an array of records. Each record is processed independently. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.customField.create': {
		riskLevel: 'destructive',
		description:
			'Create a custom field record (CustomField). Send the fields to set; the answer is the new record with its Id. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.customField.createOrReplace': {
		riskLevel: 'destructive',
		description:
			'Create a custom field record (CustomField) with PUT on the collection; Deputy names it create-or-replace. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.customField.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom field record (CustomField) by its Id.',
	},
	'resource.customField.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a custom field record (CustomField).',
	},
	'resource.customField.get': {
		riskLevel: 'read',
		description: 'Get one custom field record (CustomField) by its Id.',
	},
	'resource.customField.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a custom field record (CustomField) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.customField.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for CustomField. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.customField.list': {
		riskLevel: 'read',
		description:
			'List custom field records (CustomField) the caller can see, up to 500 per call. For a filtered or paged list use resource.customField.search.',
	},
	'resource.customField.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one custom field record (CustomField).',
	},
	'resource.customField.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one custom field record (CustomField).',
	},
	'resource.customField.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a CustomField record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.customField.replace': {
		riskLevel: 'destructive',
		description:
			'Update a custom field record (CustomField) by Id with PUT; Deputy names it replace. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.customField.search': {
		riskLevel: 'read',
		description:
			'Search custom field records (CustomField). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.customField.update': {
		riskLevel: 'destructive',
		description:
			'Update a custom field record (CustomField) by Id. Fields left out keep their values; the answer is the updated record. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.customFieldData.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one custom field data record (CustomFieldData).',
	},
	'resource.customFieldData.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update CustomFieldData. Accepts an array of records. Each record is processed independently.',
	},
	'resource.customFieldData.create': {
		riskLevel: 'write',
		description:
			'Create a custom field data record (CustomFieldData). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.customFieldData.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a custom field data record (CustomFieldData) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.customFieldData.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom field data record (CustomFieldData) by its Id.',
	},
	'resource.customFieldData.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a custom field data record (CustomFieldData).',
	},
	'resource.customFieldData.get': {
		riskLevel: 'read',
		description:
			'Get one custom field data record (CustomFieldData) by its Id.',
	},
	'resource.customFieldData.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a custom field data record (CustomFieldData) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.customFieldData.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for CustomFieldData. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.customFieldData.list': {
		riskLevel: 'read',
		description:
			'List custom field data records (CustomFieldData) the caller can see, up to 500 per call. For a filtered or paged list use resource.customFieldData.search.',
	},
	'resource.customFieldData.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one custom field data record (CustomFieldData).',
	},
	'resource.customFieldData.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one custom field data record (CustomFieldData).',
	},
	'resource.customFieldData.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a CustomFieldData record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.customFieldData.replace': {
		riskLevel: 'write',
		description:
			'Update a custom field data record (CustomFieldData) by Id with PUT; Deputy names it replace.',
	},
	'resource.customFieldData.search': {
		riskLevel: 'read',
		description:
			'Search custom field data records (CustomFieldData). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.customFieldData.update': {
		riskLevel: 'write',
		description:
			'Update a custom field data record (CustomFieldData) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.employee.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one employee record (Employee).',
	},
	'resource.employee.bulkUpsert': {
		riskLevel: 'destructive',
		description:
			'Bulk create/update Employee. Accepts an array of records. Each record is processed independently. It can set an access level (Role), which changes what an employee can see and do in Deputy.',
	},
	'resource.employee.create': {
		riskLevel: 'destructive',
		description:
			'Create a employee record (Employee). Send the fields to set; the answer is the new record with its Id. It can set an access level (Role), which changes what an employee can see and do in Deputy.',
	},
	'resource.employee.createOrReplace': {
		riskLevel: 'destructive',
		description:
			'Create a employee record (Employee) with PUT on the collection; Deputy names it create-or-replace. It can set an access level (Role), which changes what an employee can see and do in Deputy.',
	},
	'resource.employee.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a employee record (Employee) by its Id.',
	},
	'resource.employee.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a employee record (Employee).',
	},
	'resource.employee.get': {
		riskLevel: 'read',
		description: 'Get one employee record (Employee) by its Id.',
	},
	'resource.employee.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee record (Employee) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employee.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Employee. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employee.list': {
		riskLevel: 'read',
		description:
			'List employee records (Employee) the caller can see, up to 500 per call. For a filtered or paged list use resource.employee.search.',
	},
	'resource.employee.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one employee record (Employee).',
	},
	'resource.employee.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one employee record (Employee).',
	},
	'resource.employee.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Employee record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employee.replace': {
		riskLevel: 'destructive',
		description:
			'Update a employee record (Employee) by Id with PUT; Deputy names it replace. It can set an access level (Role), which changes what an employee can see and do in Deputy.',
	},
	'resource.employee.search': {
		riskLevel: 'read',
		description:
			'Search employee records (Employee). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employee.update': {
		riskLevel: 'destructive',
		description:
			'Update a employee record (Employee) by Id. Fields left out keep their values; the answer is the updated record. It can set an access level (Role), which changes what an employee can see and do in Deputy.',
	},
	'resource.employeeAgreement.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee agreement record (EmployeeAgreement).',
	},
	'resource.employeeAgreement.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update EmployeeAgreement. Accepts an array of records. Each record is processed independently.',
	},
	'resource.employeeAgreement.create': {
		riskLevel: 'write',
		description:
			'Create a employee agreement record (EmployeeAgreement). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.employeeAgreement.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a employee agreement record (EmployeeAgreement) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.employeeAgreement.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employee agreement record (EmployeeAgreement) by its Id.',
	},
	'resource.employeeAgreement.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee agreement record (EmployeeAgreement).',
	},
	'resource.employeeAgreement.get': {
		riskLevel: 'read',
		description:
			'Get one employee agreement record (EmployeeAgreement) by its Id.',
	},
	'resource.employeeAgreement.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee agreement record (EmployeeAgreement) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeAgreement.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeAgreement. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeAgreement.list': {
		riskLevel: 'read',
		description:
			'List employee agreement records (EmployeeAgreement) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAgreement.search.',
	},
	'resource.employeeAgreement.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee agreement record (EmployeeAgreement).',
	},
	'resource.employeeAgreement.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee agreement record (EmployeeAgreement).',
	},
	'resource.employeeAgreement.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeAgreement record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeAgreement.replace': {
		riskLevel: 'write',
		description:
			'Update a employee agreement record (EmployeeAgreement) by Id with PUT; Deputy names it replace.',
	},
	'resource.employeeAgreement.search': {
		riskLevel: 'read',
		description:
			'Search employee agreement records (EmployeeAgreement). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeAgreement.update': {
		riskLevel: 'write',
		description:
			'Update a employee agreement record (EmployeeAgreement) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.employeeAgreementAreaRate.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee agreement area rate record (EmployeeAgreementAreaRate).',
	},
	'resource.employeeAgreementAreaRate.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee agreement area rate record (EmployeeAgreementAreaRate).',
	},
	'resource.employeeAgreementAreaRate.get': {
		riskLevel: 'read',
		description:
			'Get one employee agreement area rate record (EmployeeAgreementAreaRate) by its Id.',
	},
	'resource.employeeAgreementAreaRate.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee agreement area rate record (EmployeeAgreementAreaRate) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeAgreementAreaRate.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeAgreementAreaRate. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeAgreementAreaRate.list': {
		riskLevel: 'read',
		description:
			'List employee agreement area rate records (EmployeeAgreementAreaRate) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAgreementAreaRate.search.',
	},
	'resource.employeeAgreementAreaRate.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee agreement area rate record (EmployeeAgreementAreaRate).',
	},
	'resource.employeeAgreementAreaRate.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee agreement area rate record (EmployeeAgreementAreaRate).',
	},
	'resource.employeeAgreementAreaRate.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeAgreementAreaRate record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeAgreementAreaRate.search': {
		riskLevel: 'read',
		description:
			'Search employee agreement area rate records (EmployeeAgreementAreaRate). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeAgreementHistory.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee agreement history record (EmployeeAgreementHistory).',
	},
	'resource.employeeAgreementHistory.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee agreement history record (EmployeeAgreementHistory).',
	},
	'resource.employeeAgreementHistory.get': {
		riskLevel: 'read',
		description:
			'Get one employee agreement history record (EmployeeAgreementHistory) by its Id.',
	},
	'resource.employeeAgreementHistory.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee agreement history record (EmployeeAgreementHistory) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeAgreementHistory.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeAgreementHistory. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeAgreementHistory.list': {
		riskLevel: 'read',
		description:
			'List employee agreement history records (EmployeeAgreementHistory) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAgreementHistory.search.',
	},
	'resource.employeeAgreementHistory.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee agreement history record (EmployeeAgreementHistory).',
	},
	'resource.employeeAgreementHistory.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee agreement history record (EmployeeAgreementHistory).',
	},
	'resource.employeeAgreementHistory.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeAgreementHistory record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeAgreementHistory.search': {
		riskLevel: 'read',
		description:
			'Search employee agreement history records (EmployeeAgreementHistory). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeAppraisal.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee appraisal record (EmployeeAppraisal).',
	},
	'resource.employeeAppraisal.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update EmployeeAppraisal. Accepts an array of records. Each record is processed independently.',
	},
	'resource.employeeAppraisal.create': {
		riskLevel: 'write',
		description:
			'Create a employee appraisal record (EmployeeAppraisal). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.employeeAppraisal.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a employee appraisal record (EmployeeAppraisal) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.employeeAppraisal.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employee appraisal record (EmployeeAppraisal) by its Id.',
	},
	'resource.employeeAppraisal.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee appraisal record (EmployeeAppraisal).',
	},
	'resource.employeeAppraisal.get': {
		riskLevel: 'read',
		description:
			'Get one employee appraisal record (EmployeeAppraisal) by its Id.',
	},
	'resource.employeeAppraisal.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee appraisal record (EmployeeAppraisal) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeAppraisal.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeAppraisal. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeAppraisal.list': {
		riskLevel: 'read',
		description:
			'List employee appraisal records (EmployeeAppraisal) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAppraisal.search.',
	},
	'resource.employeeAppraisal.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee appraisal record (EmployeeAppraisal).',
	},
	'resource.employeeAppraisal.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee appraisal record (EmployeeAppraisal).',
	},
	'resource.employeeAppraisal.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeAppraisal record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeAppraisal.replace': {
		riskLevel: 'write',
		description:
			'Update a employee appraisal record (EmployeeAppraisal) by Id with PUT; Deputy names it replace.',
	},
	'resource.employeeAppraisal.search': {
		riskLevel: 'read',
		description:
			'Search employee appraisal records (EmployeeAppraisal). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeAppraisal.update': {
		riskLevel: 'write',
		description:
			'Update a employee appraisal record (EmployeeAppraisal) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.employeeAvailability.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee availability record (EmployeeAvailability).',
	},
	'resource.employeeAvailability.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update EmployeeAvailability. Accepts an array of records. Each record is processed independently.',
	},
	'resource.employeeAvailability.create': {
		riskLevel: 'write',
		description:
			'Create a employee availability record (EmployeeAvailability). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.employeeAvailability.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a employee availability record (EmployeeAvailability) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.employeeAvailability.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employee availability record (EmployeeAvailability) by its Id.',
	},
	'resource.employeeAvailability.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee availability record (EmployeeAvailability).',
	},
	'resource.employeeAvailability.get': {
		riskLevel: 'read',
		description:
			'Get one employee availability record (EmployeeAvailability) by its Id.',
	},
	'resource.employeeAvailability.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee availability record (EmployeeAvailability) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeAvailability.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeAvailability. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeAvailability.list': {
		riskLevel: 'read',
		description:
			'List employee availability records (EmployeeAvailability) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAvailability.search.',
	},
	'resource.employeeAvailability.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee availability record (EmployeeAvailability).',
	},
	'resource.employeeAvailability.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee availability record (EmployeeAvailability).',
	},
	'resource.employeeAvailability.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeAvailability record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeAvailability.replace': {
		riskLevel: 'write',
		description:
			'Update a employee availability record (EmployeeAvailability) by Id with PUT; Deputy names it replace.',
	},
	'resource.employeeAvailability.search': {
		riskLevel: 'read',
		description:
			'Search employee availability records (EmployeeAvailability). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeAvailability.update': {
		riskLevel: 'write',
		description:
			'Update a employee availability record (EmployeeAvailability) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.employeeContractedHours.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee contracted hours record (EmployeeContractedHours).',
	},
	'resource.employeeContractedHours.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update EmployeeContractedHours. Accepts an array of records. Each record is processed independently.',
	},
	'resource.employeeContractedHours.create': {
		riskLevel: 'write',
		description:
			'Create a employee contracted hours record (EmployeeContractedHours). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.employeeContractedHours.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a employee contracted hours record (EmployeeContractedHours) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.employeeContractedHours.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employee contracted hours record (EmployeeContractedHours) by its Id.',
	},
	'resource.employeeContractedHours.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee contracted hours record (EmployeeContractedHours).',
	},
	'resource.employeeContractedHours.get': {
		riskLevel: 'read',
		description:
			'Get one employee contracted hours record (EmployeeContractedHours) by its Id.',
	},
	'resource.employeeContractedHours.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee contracted hours record (EmployeeContractedHours) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeContractedHours.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeContractedHours. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeContractedHours.list': {
		riskLevel: 'read',
		description:
			'List employee contracted hours records (EmployeeContractedHours) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeContractedHours.search.',
	},
	'resource.employeeContractedHours.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee contracted hours record (EmployeeContractedHours).',
	},
	'resource.employeeContractedHours.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee contracted hours record (EmployeeContractedHours).',
	},
	'resource.employeeContractedHours.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeContractedHours record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeContractedHours.replace': {
		riskLevel: 'write',
		description:
			'Update a employee contracted hours record (EmployeeContractedHours) by Id with PUT; Deputy names it replace.',
	},
	'resource.employeeContractedHours.search': {
		riskLevel: 'read',
		description:
			'Search employee contracted hours records (EmployeeContractedHours). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeContractedHours.update': {
		riskLevel: 'write',
		description:
			'Update a employee contracted hours record (EmployeeContractedHours) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.employeeContractedHoursShift.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee contracted hours shift record (EmployeeContractedHoursShift).',
	},
	'resource.employeeContractedHoursShift.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update EmployeeContractedHoursShift. Accepts an array of records. Each record is processed independently.',
	},
	'resource.employeeContractedHoursShift.create': {
		riskLevel: 'write',
		description:
			'Create a employee contracted hours shift record (EmployeeContractedHoursShift). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.employeeContractedHoursShift.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a employee contracted hours shift record (EmployeeContractedHoursShift) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.employeeContractedHoursShift.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employee contracted hours shift record (EmployeeContractedHoursShift) by its Id.',
	},
	'resource.employeeContractedHoursShift.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee contracted hours shift record (EmployeeContractedHoursShift).',
	},
	'resource.employeeContractedHoursShift.get': {
		riskLevel: 'read',
		description:
			'Get one employee contracted hours shift record (EmployeeContractedHoursShift) by its Id.',
	},
	'resource.employeeContractedHoursShift.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee contracted hours shift record (EmployeeContractedHoursShift) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeContractedHoursShift.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeContractedHoursShift. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeContractedHoursShift.list': {
		riskLevel: 'read',
		description:
			'List employee contracted hours shift records (EmployeeContractedHoursShift) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeContractedHoursShift.search.',
	},
	'resource.employeeContractedHoursShift.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee contracted hours shift record (EmployeeContractedHoursShift).',
	},
	'resource.employeeContractedHoursShift.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee contracted hours shift record (EmployeeContractedHoursShift).',
	},
	'resource.employeeContractedHoursShift.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeContractedHoursShift record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeContractedHoursShift.replace': {
		riskLevel: 'write',
		description:
			'Update a employee contracted hours shift record (EmployeeContractedHoursShift) by Id with PUT; Deputy names it replace.',
	},
	'resource.employeeContractedHoursShift.search': {
		riskLevel: 'read',
		description:
			'Search employee contracted hours shift records (EmployeeContractedHoursShift). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeContractedHoursShift.update': {
		riskLevel: 'write',
		description:
			'Update a employee contracted hours shift record (EmployeeContractedHoursShift) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.employeeHistory.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee history record (EmployeeHistory).',
	},
	'resource.employeeHistory.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee history record (EmployeeHistory).',
	},
	'resource.employeeHistory.get': {
		riskLevel: 'read',
		description: 'Get one employee history record (EmployeeHistory) by its Id.',
	},
	'resource.employeeHistory.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee history record (EmployeeHistory) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeHistory.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeHistory. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeHistory.list': {
		riskLevel: 'read',
		description:
			'List employee history records (EmployeeHistory) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeHistory.search.',
	},
	'resource.employeeHistory.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee history record (EmployeeHistory).',
	},
	'resource.employeeHistory.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee history record (EmployeeHistory).',
	},
	'resource.employeeHistory.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeHistory record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeHistory.search': {
		riskLevel: 'read',
		description:
			'Search employee history records (EmployeeHistory). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeePaycycle.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee paycycle record (EmployeePaycycle).',
	},
	'resource.employeePaycycle.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee paycycle record (EmployeePaycycle).',
	},
	'resource.employeePaycycle.get': {
		riskLevel: 'read',
		description:
			'Get one employee paycycle record (EmployeePaycycle) by its Id.',
	},
	'resource.employeePaycycle.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee paycycle record (EmployeePaycycle) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeePaycycle.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeePaycycle. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeePaycycle.list': {
		riskLevel: 'read',
		description:
			'List employee paycycle records (EmployeePaycycle) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeePaycycle.search.',
	},
	'resource.employeePaycycle.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee paycycle record (EmployeePaycycle).',
	},
	'resource.employeePaycycle.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee paycycle record (EmployeePaycycle).',
	},
	'resource.employeePaycycle.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeePaycycle record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeePaycycle.search': {
		riskLevel: 'read',
		description:
			'Search employee paycycle records (EmployeePaycycle). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeePaycycleReturn.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee paycycle return record (EmployeePaycycleReturn).',
	},
	'resource.employeePaycycleReturn.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update EmployeePaycycleReturn. Accepts an array of records. Each record is processed independently.',
	},
	'resource.employeePaycycleReturn.create': {
		riskLevel: 'write',
		description:
			'Create a employee paycycle return record (EmployeePaycycleReturn). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.employeePaycycleReturn.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a employee paycycle return record (EmployeePaycycleReturn) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.employeePaycycleReturn.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employee paycycle return record (EmployeePaycycleReturn) by its Id.',
	},
	'resource.employeePaycycleReturn.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee paycycle return record (EmployeePaycycleReturn).',
	},
	'resource.employeePaycycleReturn.get': {
		riskLevel: 'read',
		description:
			'Get one employee paycycle return record (EmployeePaycycleReturn) by its Id.',
	},
	'resource.employeePaycycleReturn.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee paycycle return record (EmployeePaycycleReturn) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeePaycycleReturn.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeePaycycleReturn. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeePaycycleReturn.list': {
		riskLevel: 'read',
		description:
			'List employee paycycle return records (EmployeePaycycleReturn) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeePaycycleReturn.search.',
	},
	'resource.employeePaycycleReturn.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee paycycle return record (EmployeePaycycleReturn).',
	},
	'resource.employeePaycycleReturn.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee paycycle return record (EmployeePaycycleReturn).',
	},
	'resource.employeePaycycleReturn.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeePaycycleReturn record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeePaycycleReturn.replace': {
		riskLevel: 'write',
		description:
			'Update a employee paycycle return record (EmployeePaycycleReturn) by Id with PUT; Deputy names it replace.',
	},
	'resource.employeePaycycleReturn.search': {
		riskLevel: 'read',
		description:
			'Search employee paycycle return records (EmployeePaycycleReturn). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeePaycycleReturn.update': {
		riskLevel: 'write',
		description:
			'Update a employee paycycle return record (EmployeePaycycleReturn) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.employeeRole.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one employee role record (EmployeeRole).',
	},
	'resource.employeeRole.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee role record (EmployeeRole).',
	},
	'resource.employeeRole.get': {
		riskLevel: 'read',
		description: 'Get one employee role record (EmployeeRole) by its Id.',
	},
	'resource.employeeRole.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee role record (EmployeeRole) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeRole.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeRole. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeRole.list': {
		riskLevel: 'read',
		description:
			'List employee role records (EmployeeRole) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeRole.search.',
	},
	'resource.employeeRole.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee role record (EmployeeRole).',
	},
	'resource.employeeRole.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee role record (EmployeeRole).',
	},
	'resource.employeeRole.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeRole record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeRole.search': {
		riskLevel: 'read',
		description:
			'Search employee role records (EmployeeRole). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeSalaryOpunitCosting.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee salary opunit costing record (EmployeeSalaryOpunitCosting).',
	},
	'resource.employeeSalaryOpunitCosting.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update EmployeeSalaryOpunitCosting. Accepts an array of records. Each record is processed independently.',
	},
	'resource.employeeSalaryOpunitCosting.create': {
		riskLevel: 'write',
		description:
			'Create a employee salary opunit costing record (EmployeeSalaryOpunitCosting). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.employeeSalaryOpunitCosting.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a employee salary opunit costing record (EmployeeSalaryOpunitCosting) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.employeeSalaryOpunitCosting.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employee salary opunit costing record (EmployeeSalaryOpunitCosting) by its Id.',
	},
	'resource.employeeSalaryOpunitCosting.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee salary opunit costing record (EmployeeSalaryOpunitCosting).',
	},
	'resource.employeeSalaryOpunitCosting.get': {
		riskLevel: 'read',
		description:
			'Get one employee salary opunit costing record (EmployeeSalaryOpunitCosting) by its Id.',
	},
	'resource.employeeSalaryOpunitCosting.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee salary opunit costing record (EmployeeSalaryOpunitCosting) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeSalaryOpunitCosting.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeSalaryOpunitCosting. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeSalaryOpunitCosting.list': {
		riskLevel: 'read',
		description:
			'List employee salary opunit costing records (EmployeeSalaryOpunitCosting) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeSalaryOpunitCosting.search.',
	},
	'resource.employeeSalaryOpunitCosting.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee salary opunit costing record (EmployeeSalaryOpunitCosting).',
	},
	'resource.employeeSalaryOpunitCosting.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee salary opunit costing record (EmployeeSalaryOpunitCosting).',
	},
	'resource.employeeSalaryOpunitCosting.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeSalaryOpunitCosting record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeSalaryOpunitCosting.replace': {
		riskLevel: 'write',
		description:
			'Update a employee salary opunit costing record (EmployeeSalaryOpunitCosting) by Id with PUT; Deputy names it replace.',
	},
	'resource.employeeSalaryOpunitCosting.search': {
		riskLevel: 'read',
		description:
			'Search employee salary opunit costing records (EmployeeSalaryOpunitCosting). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeSalaryOpunitCosting.update': {
		riskLevel: 'write',
		description:
			'Update a employee salary opunit costing record (EmployeeSalaryOpunitCosting) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.employeeWorkplace.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employee workplace record (EmployeeWorkplace).',
	},
	'resource.employeeWorkplace.bulkUpsert': {
		riskLevel: 'destructive',
		description:
			'Bulk create/update EmployeeWorkplace. Accepts an array of records. Each record is processed independently. It gives employees access to locations (their workplaces).',
	},
	'resource.employeeWorkplace.create': {
		riskLevel: 'destructive',
		description:
			'Create a employee workplace record (EmployeeWorkplace). Send the fields to set; the answer is the new record with its Id. It gives an employee access to a location (their workplaces).',
	},
	'resource.employeeWorkplace.createOrReplace': {
		riskLevel: 'destructive',
		description:
			'Create a employee workplace record (EmployeeWorkplace) with PUT on the collection; Deputy names it create-or-replace. It gives an employee access to a location (their workplaces).',
	},
	'resource.employeeWorkplace.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employee workplace record (EmployeeWorkplace) by its Id.',
	},
	'resource.employeeWorkplace.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employee workplace record (EmployeeWorkplace).',
	},
	'resource.employeeWorkplace.get': {
		riskLevel: 'read',
		description:
			'Get one employee workplace record (EmployeeWorkplace) by its Id.',
	},
	'resource.employeeWorkplace.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employee workplace record (EmployeeWorkplace) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employeeWorkplace.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmployeeWorkplace. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employeeWorkplace.list': {
		riskLevel: 'read',
		description:
			'List employee workplace records (EmployeeWorkplace) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeWorkplace.search.',
	},
	'resource.employeeWorkplace.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employee workplace record (EmployeeWorkplace).',
	},
	'resource.employeeWorkplace.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employee workplace record (EmployeeWorkplace).',
	},
	'resource.employeeWorkplace.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmployeeWorkplace record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employeeWorkplace.replace': {
		riskLevel: 'destructive',
		description:
			'Update a employee workplace record (EmployeeWorkplace) by Id with PUT; Deputy names it replace. It changes which location an employee has access to.',
	},
	'resource.employeeWorkplace.search': {
		riskLevel: 'read',
		description:
			'Search employee workplace records (EmployeeWorkplace). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employeeWorkplace.update': {
		riskLevel: 'destructive',
		description:
			'Update a employee workplace record (EmployeeWorkplace) by Id. Fields left out keep their values; the answer is the updated record. It changes which location an employee has access to.',
	},
	'resource.employmentCondition.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employment condition record (EmploymentCondition).',
	},
	'resource.employmentCondition.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employment condition record (EmploymentCondition).',
	},
	'resource.employmentCondition.get': {
		riskLevel: 'read',
		description:
			'Get one employment condition record (EmploymentCondition) by its Id.',
	},
	'resource.employmentCondition.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employment condition record (EmploymentCondition) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employmentCondition.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmploymentCondition. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employmentCondition.list': {
		riskLevel: 'read',
		description:
			'List employment condition records (EmploymentCondition) the caller can see, up to 500 per call. For a filtered or paged list use resource.employmentCondition.search.',
	},
	'resource.employmentCondition.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employment condition record (EmploymentCondition).',
	},
	'resource.employmentCondition.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employment condition record (EmploymentCondition).',
	},
	'resource.employmentCondition.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmploymentCondition record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employmentCondition.search': {
		riskLevel: 'read',
		description:
			'Search employment condition records (EmploymentCondition). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employmentContract.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employment contract record (EmploymentContract).',
	},
	'resource.employmentContract.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update EmploymentContract. Accepts an array of records. Each record is processed independently.',
	},
	'resource.employmentContract.create': {
		riskLevel: 'write',
		description:
			'Create a employment contract record (EmploymentContract). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.employmentContract.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a employment contract record (EmploymentContract) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.employmentContract.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employment contract record (EmploymentContract) by its Id.',
	},
	'resource.employmentContract.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employment contract record (EmploymentContract).',
	},
	'resource.employmentContract.get': {
		riskLevel: 'read',
		description:
			'Get one employment contract record (EmploymentContract) by its Id.',
	},
	'resource.employmentContract.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employment contract record (EmploymentContract) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employmentContract.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmploymentContract. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employmentContract.list': {
		riskLevel: 'read',
		description:
			'List employment contract records (EmploymentContract) the caller can see, up to 500 per call. For a filtered or paged list use resource.employmentContract.search.',
	},
	'resource.employmentContract.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employment contract record (EmploymentContract).',
	},
	'resource.employmentContract.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employment contract record (EmploymentContract).',
	},
	'resource.employmentContract.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmploymentContract record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employmentContract.replace': {
		riskLevel: 'write',
		description:
			'Update a employment contract record (EmploymentContract) by Id with PUT; Deputy names it replace.',
	},
	'resource.employmentContract.search': {
		riskLevel: 'read',
		description:
			'Search employment contract records (EmploymentContract). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employmentContract.update': {
		riskLevel: 'write',
		description:
			'Update a employment contract record (EmploymentContract) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.employmentContractConfig.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employment contract config record (EmploymentContractConfig).',
	},
	'resource.employmentContractConfig.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employment contract config record (EmploymentContractConfig).',
	},
	'resource.employmentContractConfig.get': {
		riskLevel: 'read',
		description:
			'Get one employment contract config record (EmploymentContractConfig) by its Id.',
	},
	'resource.employmentContractConfig.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employment contract config record (EmploymentContractConfig) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employmentContractConfig.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmploymentContractConfig. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employmentContractConfig.list': {
		riskLevel: 'read',
		description:
			'List employment contract config records (EmploymentContractConfig) the caller can see, up to 500 per call. For a filtered or paged list use resource.employmentContractConfig.search.',
	},
	'resource.employmentContractConfig.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employment contract config record (EmploymentContractConfig).',
	},
	'resource.employmentContractConfig.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employment contract config record (EmploymentContractConfig).',
	},
	'resource.employmentContractConfig.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmploymentContractConfig record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employmentContractConfig.search': {
		riskLevel: 'read',
		description:
			'Search employment contract config records (EmploymentContractConfig). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employmentContractLeaveRules.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one employment contract leave rules record (EmploymentContractLeaveRules).',
	},
	'resource.employmentContractLeaveRules.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update EmploymentContractLeaveRules. Accepts an array of records. Each record is processed independently.',
	},
	'resource.employmentContractLeaveRules.create': {
		riskLevel: 'write',
		description:
			'Create a employment contract leave rules record (EmploymentContractLeaveRules). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.employmentContractLeaveRules.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a employment contract leave rules record (EmploymentContractLeaveRules) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.employmentContractLeaveRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a employment contract leave rules record (EmploymentContractLeaveRules) by its Id.',
	},
	'resource.employmentContractLeaveRules.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a employment contract leave rules record (EmploymentContractLeaveRules).',
	},
	'resource.employmentContractLeaveRules.get': {
		riskLevel: 'read',
		description:
			'Get one employment contract leave rules record (EmploymentContractLeaveRules) by its Id.',
	},
	'resource.employmentContractLeaveRules.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a employment contract leave rules record (EmploymentContractLeaveRules) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.employmentContractLeaveRules.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for EmploymentContractLeaveRules. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.employmentContractLeaveRules.list': {
		riskLevel: 'read',
		description:
			'List employment contract leave rules records (EmploymentContractLeaveRules) the caller can see, up to 500 per call. For a filtered or paged list use resource.employmentContractLeaveRules.search.',
	},
	'resource.employmentContractLeaveRules.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one employment contract leave rules record (EmploymentContractLeaveRules).',
	},
	'resource.employmentContractLeaveRules.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one employment contract leave rules record (EmploymentContractLeaveRules).',
	},
	'resource.employmentContractLeaveRules.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a EmploymentContractLeaveRules record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.employmentContractLeaveRules.replace': {
		riskLevel: 'write',
		description:
			'Update a employment contract leave rules record (EmploymentContractLeaveRules) by Id with PUT; Deputy names it replace.',
	},
	'resource.employmentContractLeaveRules.search': {
		riskLevel: 'read',
		description:
			'Search employment contract leave rules records (EmploymentContractLeaveRules). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.employmentContractLeaveRules.update': {
		riskLevel: 'write',
		description:
			'Update a employment contract leave rules record (EmploymentContractLeaveRules) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.event.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one event record (Event).',
	},
	'resource.event.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update Event. Accepts an array of records. Each record is processed independently.',
	},
	'resource.event.create': {
		riskLevel: 'write',
		description:
			'Create a event record (Event). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.event.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a event record (Event) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.event.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a event record (Event) by its Id.',
	},
	'resource.event.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a event record (Event).',
	},
	'resource.event.get': {
		riskLevel: 'read',
		description: 'Get one event record (Event) by its Id.',
	},
	'resource.event.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a event record (Event) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.event.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Event. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.event.list': {
		riskLevel: 'read',
		description:
			'List event records (Event) the caller can see, up to 500 per call. For a filtered or paged list use resource.event.search.',
	},
	'resource.event.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one event record (Event).',
	},
	'resource.event.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one event record (Event).',
	},
	'resource.event.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Event record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.event.replace': {
		riskLevel: 'write',
		description:
			'Update a event record (Event) by Id with PUT; Deputy names it replace.',
	},
	'resource.event.search': {
		riskLevel: 'read',
		description:
			'Search event records (Event). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.event.update': {
		riskLevel: 'write',
		description:
			'Update a event record (Event) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.geo.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one geo record (Geo).',
	},
	'resource.geo.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a geo record (Geo).',
	},
	'resource.geo.get': {
		riskLevel: 'read',
		description: 'Get one geo record (Geo) by its Id.',
	},
	'resource.geo.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a geo record (Geo) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.geo.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Geo. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.geo.list': {
		riskLevel: 'read',
		description:
			'List geo records (Geo) the caller can see, up to 500 per call. For a filtered or paged list use resource.geo.search.',
	},
	'resource.geo.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one geo record (Geo).',
	},
	'resource.geo.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one geo record (Geo).',
	},
	'resource.geo.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Geo record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.geo.search': {
		riskLevel: 'read',
		description:
			'Search geo records (Geo). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.journal.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one journal record (Journal).',
	},
	'resource.journal.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update Journal. Accepts an array of records. Each record is processed independently.',
	},
	'resource.journal.create': {
		riskLevel: 'write',
		description:
			'Create a journal record (Journal). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.journal.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a journal record (Journal) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.journal.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a journal record (Journal) by its Id.',
	},
	'resource.journal.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a journal record (Journal).',
	},
	'resource.journal.get': {
		riskLevel: 'read',
		description: 'Get one journal record (Journal) by its Id.',
	},
	'resource.journal.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a journal record (Journal) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.journal.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Journal. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.journal.list': {
		riskLevel: 'read',
		description:
			'List journal records (Journal) the caller can see, up to 500 per call. For a filtered or paged list use resource.journal.search.',
	},
	'resource.journal.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one journal record (Journal).',
	},
	'resource.journal.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one journal record (Journal).',
	},
	'resource.journal.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Journal record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.journal.replace': {
		riskLevel: 'write',
		description:
			'Update a journal record (Journal) by Id with PUT; Deputy names it replace.',
	},
	'resource.journal.search': {
		riskLevel: 'read',
		description:
			'Search journal records (Journal). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.journal.update': {
		riskLevel: 'write',
		description:
			'Update a journal record (Journal) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.kiosk.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one kiosk record (Kiosk).',
	},
	'resource.kiosk.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a kiosk record (Kiosk).',
	},
	'resource.kiosk.get': {
		riskLevel: 'read',
		description: 'Get one kiosk record (Kiosk) by its Id.',
	},
	'resource.kiosk.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a kiosk record (Kiosk) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.kiosk.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Kiosk. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.kiosk.list': {
		riskLevel: 'read',
		description:
			'List kiosk records (Kiosk) the caller can see, up to 500 per call. For a filtered or paged list use resource.kiosk.search.',
	},
	'resource.kiosk.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one kiosk record (Kiosk).',
	},
	'resource.kiosk.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one kiosk record (Kiosk).',
	},
	'resource.kiosk.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Kiosk record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.kiosk.search': {
		riskLevel: 'read',
		description:
			'Search kiosk records (Kiosk). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.leave.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one leave record (Leave).',
	},
	'resource.leave.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update Leave. Accepts an array of records. Each record is processed independently.',
	},
	'resource.leave.create': {
		riskLevel: 'write',
		description:
			'Create a leave record (Leave). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.leave.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a leave record (Leave) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.leave.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a leave record (Leave) by its Id.',
	},
	'resource.leave.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a leave record (Leave).',
	},
	'resource.leave.get': {
		riskLevel: 'read',
		description: 'Get one leave record (Leave) by its Id.',
	},
	'resource.leave.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a leave record (Leave) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.leave.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Leave. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.leave.list': {
		riskLevel: 'read',
		description:
			'List leave records (Leave) the caller can see, up to 500 per call. For a filtered or paged list use resource.leave.search.',
	},
	'resource.leave.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one leave record (Leave).',
	},
	'resource.leave.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one leave record (Leave).',
	},
	'resource.leave.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Leave record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.leave.replace': {
		riskLevel: 'write',
		description:
			'Update a leave record (Leave) by Id with PUT; Deputy names it replace.',
	},
	'resource.leave.search': {
		riskLevel: 'read',
		description:
			'Search leave records (Leave). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.leave.update': {
		riskLevel: 'write',
		description:
			'Update a leave record (Leave) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.leaveAccrual.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one leave accrual record (LeaveAccrual).',
	},
	'resource.leaveAccrual.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update LeaveAccrual. Accepts an array of records. Each record is processed independently.',
	},
	'resource.leaveAccrual.create': {
		riskLevel: 'write',
		description:
			'Create a leave accrual record (LeaveAccrual). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.leaveAccrual.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a leave accrual record (LeaveAccrual) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.leaveAccrual.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a leave accrual record (LeaveAccrual) by its Id.',
	},
	'resource.leaveAccrual.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a leave accrual record (LeaveAccrual).',
	},
	'resource.leaveAccrual.get': {
		riskLevel: 'read',
		description: 'Get one leave accrual record (LeaveAccrual) by its Id.',
	},
	'resource.leaveAccrual.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a leave accrual record (LeaveAccrual) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.leaveAccrual.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for LeaveAccrual. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.leaveAccrual.list': {
		riskLevel: 'read',
		description:
			'List leave accrual records (LeaveAccrual) the caller can see, up to 500 per call. For a filtered or paged list use resource.leaveAccrual.search.',
	},
	'resource.leaveAccrual.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one leave accrual record (LeaveAccrual).',
	},
	'resource.leaveAccrual.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one leave accrual record (LeaveAccrual).',
	},
	'resource.leaveAccrual.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a LeaveAccrual record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.leaveAccrual.replace': {
		riskLevel: 'write',
		description:
			'Update a leave accrual record (LeaveAccrual) by Id with PUT; Deputy names it replace.',
	},
	'resource.leaveAccrual.search': {
		riskLevel: 'read',
		description:
			'Search leave accrual records (LeaveAccrual). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.leaveAccrual.update': {
		riskLevel: 'write',
		description:
			'Update a leave accrual record (LeaveAccrual) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.leavePayLine.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one leave pay line record (LeavePayLine).',
	},
	'resource.leavePayLine.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update LeavePayLine. Accepts an array of records. Each record is processed independently.',
	},
	'resource.leavePayLine.create': {
		riskLevel: 'write',
		description:
			'Create a leave pay line record (LeavePayLine). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.leavePayLine.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a leave pay line record (LeavePayLine) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.leavePayLine.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a leave pay line record (LeavePayLine) by its Id.',
	},
	'resource.leavePayLine.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a leave pay line record (LeavePayLine).',
	},
	'resource.leavePayLine.get': {
		riskLevel: 'read',
		description: 'Get one leave pay line record (LeavePayLine) by its Id.',
	},
	'resource.leavePayLine.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a leave pay line record (LeavePayLine) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.leavePayLine.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for LeavePayLine. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.leavePayLine.list': {
		riskLevel: 'read',
		description:
			'List leave pay line records (LeavePayLine) the caller can see, up to 500 per call. For a filtered or paged list use resource.leavePayLine.search.',
	},
	'resource.leavePayLine.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one leave pay line record (LeavePayLine).',
	},
	'resource.leavePayLine.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one leave pay line record (LeavePayLine).',
	},
	'resource.leavePayLine.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a LeavePayLine record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.leavePayLine.replace': {
		riskLevel: 'write',
		description:
			'Update a leave pay line record (LeavePayLine) by Id with PUT; Deputy names it replace.',
	},
	'resource.leavePayLine.search': {
		riskLevel: 'read',
		description:
			'Search leave pay line records (LeavePayLine). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.leavePayLine.update': {
		riskLevel: 'write',
		description:
			'Update a leave pay line record (LeavePayLine) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.leaveRules.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one leave rules record (LeaveRules).',
	},
	'resource.leaveRules.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update LeaveRules. Accepts an array of records. Each record is processed independently.',
	},
	'resource.leaveRules.create': {
		riskLevel: 'write',
		description:
			'Create a leave rules record (LeaveRules). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.leaveRules.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a leave rules record (LeaveRules) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.leaveRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a leave rules record (LeaveRules) by its Id.',
	},
	'resource.leaveRules.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a leave rules record (LeaveRules).',
	},
	'resource.leaveRules.get': {
		riskLevel: 'read',
		description: 'Get one leave rules record (LeaveRules) by its Id.',
	},
	'resource.leaveRules.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a leave rules record (LeaveRules) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.leaveRules.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for LeaveRules. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.leaveRules.list': {
		riskLevel: 'read',
		description:
			'List leave rules records (LeaveRules) the caller can see, up to 500 per call. For a filtered or paged list use resource.leaveRules.search.',
	},
	'resource.leaveRules.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one leave rules record (LeaveRules).',
	},
	'resource.leaveRules.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one leave rules record (LeaveRules).',
	},
	'resource.leaveRules.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a LeaveRules record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.leaveRules.replace': {
		riskLevel: 'write',
		description:
			'Update a leave rules record (LeaveRules) by Id with PUT; Deputy names it replace.',
	},
	'resource.leaveRules.search': {
		riskLevel: 'read',
		description:
			'Search leave rules records (LeaveRules). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.leaveRules.update': {
		riskLevel: 'write',
		description:
			'Update a leave rules record (LeaveRules) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.memo.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one memo record (Memo).',
	},
	'resource.memo.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a memo record (Memo).',
	},
	'resource.memo.get': {
		riskLevel: 'read',
		description: 'Get one memo record (Memo) by its Id.',
	},
	'resource.memo.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a memo record (Memo) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.memo.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Memo. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.memo.list': {
		riskLevel: 'read',
		description:
			'List memo records (Memo) the caller can see, up to 500 per call. For a filtered or paged list use resource.memo.search.',
	},
	'resource.memo.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one memo record (Memo).',
	},
	'resource.memo.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one memo record (Memo).',
	},
	'resource.memo.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Memo record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.memo.search': {
		riskLevel: 'read',
		description:
			'Search memo records (Memo). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.operationalUnit.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one operational unit record (OperationalUnit).',
	},
	'resource.operationalUnit.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update OperationalUnit. Accepts an array of records. Each record is processed independently.',
	},
	'resource.operationalUnit.create': {
		riskLevel: 'write',
		description:
			'Create a operational unit record (OperationalUnit). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.operationalUnit.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a operational unit record (OperationalUnit) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.operationalUnit.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a operational unit record (OperationalUnit) by its Id.',
	},
	'resource.operationalUnit.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a operational unit record (OperationalUnit).',
	},
	'resource.operationalUnit.get': {
		riskLevel: 'read',
		description: 'Get one operational unit record (OperationalUnit) by its Id.',
	},
	'resource.operationalUnit.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a operational unit record (OperationalUnit) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.operationalUnit.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for OperationalUnit. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.operationalUnit.list': {
		riskLevel: 'read',
		description:
			'List operational unit records (OperationalUnit) the caller can see, up to 500 per call. For a filtered or paged list use resource.operationalUnit.search.',
	},
	'resource.operationalUnit.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one operational unit record (OperationalUnit).',
	},
	'resource.operationalUnit.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one operational unit record (OperationalUnit).',
	},
	'resource.operationalUnit.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a OperationalUnit record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.operationalUnit.replace': {
		riskLevel: 'write',
		description:
			'Update a operational unit record (OperationalUnit) by Id with PUT; Deputy names it replace.',
	},
	'resource.operationalUnit.search': {
		riskLevel: 'read',
		description:
			'Search operational unit records (OperationalUnit). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.operationalUnit.update': {
		riskLevel: 'write',
		description:
			'Update a operational unit record (OperationalUnit) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.payPeriod.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one pay period record (PayPeriod).',
	},
	'resource.payPeriod.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a pay period record (PayPeriod).',
	},
	'resource.payPeriod.get': {
		riskLevel: 'read',
		description: 'Get one pay period record (PayPeriod) by its Id.',
	},
	'resource.payPeriod.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a pay period record (PayPeriod) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.payPeriod.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for PayPeriod. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.payPeriod.list': {
		riskLevel: 'read',
		description:
			'List pay period records (PayPeriod) the caller can see, up to 500 per call. For a filtered or paged list use resource.payPeriod.search.',
	},
	'resource.payPeriod.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one pay period record (PayPeriod).',
	},
	'resource.payPeriod.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one pay period record (PayPeriod).',
	},
	'resource.payPeriod.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a PayPeriod record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.payPeriod.search': {
		riskLevel: 'read',
		description:
			'Search pay period records (PayPeriod). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.payRules.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one pay rules record (PayRules).',
	},
	'resource.payRules.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update PayRules. Accepts an array of records. Each record is processed independently.',
	},
	'resource.payRules.create': {
		riskLevel: 'write',
		description:
			'Create a pay rules record (PayRules). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.payRules.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a pay rules record (PayRules) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.payRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a pay rules record (PayRules) by its Id.',
	},
	'resource.payRules.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a pay rules record (PayRules).',
	},
	'resource.payRules.get': {
		riskLevel: 'read',
		description: 'Get one pay rules record (PayRules) by its Id.',
	},
	'resource.payRules.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a pay rules record (PayRules) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.payRules.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for PayRules. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.payRules.list': {
		riskLevel: 'read',
		description:
			'List pay rules records (PayRules) the caller can see, up to 500 per call. For a filtered or paged list use resource.payRules.search.',
	},
	'resource.payRules.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one pay rules record (PayRules).',
	},
	'resource.payRules.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one pay rules record (PayRules).',
	},
	'resource.payRules.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a PayRules record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.payRules.replace': {
		riskLevel: 'write',
		description:
			'Update a pay rules record (PayRules) by Id with PUT; Deputy names it replace.',
	},
	'resource.payRules.search': {
		riskLevel: 'read',
		description:
			'Search pay rules records (PayRules). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.payRules.update': {
		riskLevel: 'write',
		description:
			'Update a pay rules record (PayRules) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.publicHoliday.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one public holiday record (PublicHoliday).',
	},
	'resource.publicHoliday.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update PublicHoliday. Accepts an array of records. Each record is processed independently.',
	},
	'resource.publicHoliday.create': {
		riskLevel: 'write',
		description:
			'Create a public holiday record (PublicHoliday). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.publicHoliday.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a public holiday record (PublicHoliday) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.publicHoliday.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a public holiday record (PublicHoliday) by its Id.',
	},
	'resource.publicHoliday.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a public holiday record (PublicHoliday).',
	},
	'resource.publicHoliday.get': {
		riskLevel: 'read',
		description: 'Get one public holiday record (PublicHoliday) by its Id.',
	},
	'resource.publicHoliday.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a public holiday record (PublicHoliday) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.publicHoliday.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for PublicHoliday. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.publicHoliday.list': {
		riskLevel: 'read',
		description:
			'List public holiday records (PublicHoliday) the caller can see, up to 500 per call. For a filtered or paged list use resource.publicHoliday.search.',
	},
	'resource.publicHoliday.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one public holiday record (PublicHoliday).',
	},
	'resource.publicHoliday.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one public holiday record (PublicHoliday).',
	},
	'resource.publicHoliday.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a PublicHoliday record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.publicHoliday.replace': {
		riskLevel: 'write',
		description:
			'Update a public holiday record (PublicHoliday) by Id with PUT; Deputy names it replace.',
	},
	'resource.publicHoliday.search': {
		riskLevel: 'read',
		description:
			'Search public holiday records (PublicHoliday). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.publicHoliday.update': {
		riskLevel: 'write',
		description:
			'Update a public holiday record (PublicHoliday) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.roster.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one roster record (Roster).',
	},
	'resource.roster.bulkUpsert': {
		riskLevel: 'destructive',
		description:
			'Bulk create/update Roster. Accepts an array of records. Each record is processed independently. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.roster.create': {
		riskLevel: 'destructive',
		description:
			'Create a roster record (Roster). Send the fields to set; the answer is the new record with its Id. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.roster.createOrReplace': {
		riskLevel: 'destructive',
		description:
			'Create a roster record (Roster) with PUT on the collection; Deputy names it create-or-replace. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.roster.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a roster record (Roster) by its Id.',
	},
	'resource.roster.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a roster record (Roster).',
	},
	'resource.roster.get': {
		riskLevel: 'read',
		description: 'Get one roster record (Roster) by its Id.',
	},
	'resource.roster.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a roster record (Roster) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.roster.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Roster. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.roster.list': {
		riskLevel: 'read',
		description:
			'List roster records (Roster) the caller can see, up to 500 per call. For a filtered or paged list use resource.roster.search.',
	},
	'resource.roster.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one roster record (Roster).',
	},
	'resource.roster.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one roster record (Roster).',
	},
	'resource.roster.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Roster record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.roster.replace': {
		riskLevel: 'destructive',
		description:
			'Update a roster record (Roster) by Id with PUT; Deputy names it replace. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.roster.search': {
		riskLevel: 'read',
		description:
			'Search roster records (Roster). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.roster.update': {
		riskLevel: 'destructive',
		description:
			'Update a roster record (Roster) by Id. Fields left out keep their values; the answer is the updated record. A roster saved with Published true is published, and Deputy notifies its employee.',
	},
	'resource.rosterOpen.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one roster open record (RosterOpen).',
	},
	'resource.rosterOpen.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a roster open record (RosterOpen).',
	},
	'resource.rosterOpen.get': {
		riskLevel: 'read',
		description: 'Get one roster open record (RosterOpen) by its Id.',
	},
	'resource.rosterOpen.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a roster open record (RosterOpen) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.rosterOpen.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for RosterOpen. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.rosterOpen.list': {
		riskLevel: 'read',
		description:
			'List roster open records (RosterOpen) the caller can see, up to 500 per call. For a filtered or paged list use resource.rosterOpen.search.',
	},
	'resource.rosterOpen.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one roster open record (RosterOpen).',
	},
	'resource.rosterOpen.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one roster open record (RosterOpen).',
	},
	'resource.rosterOpen.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a RosterOpen record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.rosterOpen.search': {
		riskLevel: 'read',
		description:
			'Search roster open records (RosterOpen). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.rosterSwap.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one roster swap record (RosterSwap).',
	},
	'resource.rosterSwap.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a roster swap record (RosterSwap).',
	},
	'resource.rosterSwap.get': {
		riskLevel: 'read',
		description: 'Get one roster swap record (RosterSwap) by its Id.',
	},
	'resource.rosterSwap.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a roster swap record (RosterSwap) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.rosterSwap.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for RosterSwap. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.rosterSwap.list': {
		riskLevel: 'read',
		description:
			'List roster swap records (RosterSwap) the caller can see, up to 500 per call. For a filtered or paged list use resource.rosterSwap.search.',
	},
	'resource.rosterSwap.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one roster swap record (RosterSwap).',
	},
	'resource.rosterSwap.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one roster swap record (RosterSwap).',
	},
	'resource.rosterSwap.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a RosterSwap record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.rosterSwap.search': {
		riskLevel: 'read',
		description:
			'Search roster swap records (RosterSwap). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.rosterTemplate.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one roster template record (RosterTemplate).',
	},
	'resource.rosterTemplate.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update RosterTemplate. Accepts an array of records. Each record is processed independently.',
	},
	'resource.rosterTemplate.create': {
		riskLevel: 'write',
		description:
			'Create a roster template record (RosterTemplate). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.rosterTemplate.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a roster template record (RosterTemplate) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.rosterTemplate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a roster template record (RosterTemplate) by its Id.',
	},
	'resource.rosterTemplate.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a roster template record (RosterTemplate).',
	},
	'resource.rosterTemplate.get': {
		riskLevel: 'read',
		description: 'Get one roster template record (RosterTemplate) by its Id.',
	},
	'resource.rosterTemplate.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a roster template record (RosterTemplate) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.rosterTemplate.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for RosterTemplate. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.rosterTemplate.list': {
		riskLevel: 'read',
		description:
			'List roster template records (RosterTemplate) the caller can see, up to 500 per call. For a filtered or paged list use resource.rosterTemplate.search.',
	},
	'resource.rosterTemplate.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one roster template record (RosterTemplate).',
	},
	'resource.rosterTemplate.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one roster template record (RosterTemplate).',
	},
	'resource.rosterTemplate.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a RosterTemplate record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.rosterTemplate.replace': {
		riskLevel: 'write',
		description:
			'Update a roster template record (RosterTemplate) by Id with PUT; Deputy names it replace.',
	},
	'resource.rosterTemplate.search': {
		riskLevel: 'read',
		description:
			'Search roster template records (RosterTemplate). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.rosterTemplate.update': {
		riskLevel: 'write',
		description:
			'Update a roster template record (RosterTemplate) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.salesData.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one sales data record (SalesData).',
	},
	'resource.salesData.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update SalesData. Accepts an array of records. Each record is processed independently.',
	},
	'resource.salesData.create': {
		riskLevel: 'write',
		description:
			'Create a sales data record (SalesData). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.salesData.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a sales data record (SalesData) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.salesData.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a sales data record (SalesData) by its Id.',
	},
	'resource.salesData.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a sales data record (SalesData).',
	},
	'resource.salesData.get': {
		riskLevel: 'read',
		description: 'Get one sales data record (SalesData) by its Id.',
	},
	'resource.salesData.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a sales data record (SalesData) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.salesData.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for SalesData. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.salesData.list': {
		riskLevel: 'read',
		description:
			'List sales data records (SalesData) the caller can see, up to 500 per call. For a filtered or paged list use resource.salesData.search.',
	},
	'resource.salesData.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one sales data record (SalesData).',
	},
	'resource.salesData.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one sales data record (SalesData).',
	},
	'resource.salesData.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a SalesData record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.salesData.replace': {
		riskLevel: 'write',
		description:
			'Update a sales data record (SalesData) by Id with PUT; Deputy names it replace.',
	},
	'resource.salesData.search': {
		riskLevel: 'read',
		description:
			'Search sales data records (SalesData). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.salesData.update': {
		riskLevel: 'write',
		description:
			'Update a sales data record (SalesData) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.schedule.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one schedule record (Schedule).',
	},
	'resource.schedule.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update Schedule. Accepts an array of records. Each record is processed independently.',
	},
	'resource.schedule.create': {
		riskLevel: 'write',
		description:
			'Create a schedule record (Schedule). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.schedule.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a schedule record (Schedule) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.schedule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a schedule record (Schedule) by its Id.',
	},
	'resource.schedule.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a schedule record (Schedule).',
	},
	'resource.schedule.get': {
		riskLevel: 'read',
		description: 'Get one schedule record (Schedule) by its Id.',
	},
	'resource.schedule.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a schedule record (Schedule) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.schedule.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Schedule. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.schedule.list': {
		riskLevel: 'read',
		description:
			'List schedule records (Schedule) the caller can see, up to 500 per call. For a filtered or paged list use resource.schedule.search.',
	},
	'resource.schedule.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one schedule record (Schedule).',
	},
	'resource.schedule.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one schedule record (Schedule).',
	},
	'resource.schedule.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Schedule record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.schedule.replace': {
		riskLevel: 'write',
		description:
			'Update a schedule record (Schedule) by Id with PUT; Deputy names it replace.',
	},
	'resource.schedule.search': {
		riskLevel: 'read',
		description:
			'Search schedule records (Schedule). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.schedule.update': {
		riskLevel: 'write',
		description:
			'Update a schedule record (Schedule) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.session.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one session record (Session).',
	},
	'resource.session.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a session record (Session).',
	},
	'resource.session.get': {
		riskLevel: 'read',
		description: 'Get one session record (Session) by its Id.',
	},
	'resource.session.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a session record (Session) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.session.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Session. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.session.list': {
		riskLevel: 'read',
		description:
			'List session records (Session) the caller can see, up to 500 per call. For a filtered or paged list use resource.session.search.',
	},
	'resource.session.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one session record (Session).',
	},
	'resource.session.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one session record (Session).',
	},
	'resource.session.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Session record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.session.search': {
		riskLevel: 'read',
		description:
			'Search session records (Session). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.shiftTemplate.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one shift template record (ShiftTemplate).',
	},
	'resource.shiftTemplate.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update ShiftTemplate. Accepts an array of records. Each record is processed independently.',
	},
	'resource.shiftTemplate.create': {
		riskLevel: 'write',
		description:
			'Create a shift template record (ShiftTemplate). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.shiftTemplate.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a shift template record (ShiftTemplate) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.shiftTemplate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a shift template record (ShiftTemplate) by its Id.',
	},
	'resource.shiftTemplate.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a shift template record (ShiftTemplate).',
	},
	'resource.shiftTemplate.get': {
		riskLevel: 'read',
		description: 'Get one shift template record (ShiftTemplate) by its Id.',
	},
	'resource.shiftTemplate.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a shift template record (ShiftTemplate) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.shiftTemplate.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for ShiftTemplate. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.shiftTemplate.list': {
		riskLevel: 'read',
		description:
			'List shift template records (ShiftTemplate) the caller can see, up to 500 per call. For a filtered or paged list use resource.shiftTemplate.search.',
	},
	'resource.shiftTemplate.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one shift template record (ShiftTemplate).',
	},
	'resource.shiftTemplate.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one shift template record (ShiftTemplate).',
	},
	'resource.shiftTemplate.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a ShiftTemplate record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.shiftTemplate.replace': {
		riskLevel: 'write',
		description:
			'Update a shift template record (ShiftTemplate) by Id with PUT; Deputy names it replace.',
	},
	'resource.shiftTemplate.search': {
		riskLevel: 'read',
		description:
			'Search shift template records (ShiftTemplate). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.shiftTemplate.update': {
		riskLevel: 'write',
		description:
			'Update a shift template record (ShiftTemplate) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.smsLog.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one sms log record (SmsLog).',
	},
	'resource.smsLog.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a sms log record (SmsLog).',
	},
	'resource.smsLog.get': {
		riskLevel: 'read',
		description: 'Get one sms log record (SmsLog) by its Id.',
	},
	'resource.smsLog.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a sms log record (SmsLog) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.smsLog.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for SmsLog. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.smsLog.list': {
		riskLevel: 'read',
		description:
			'List sms log records (SmsLog) the caller can see, up to 500 per call. For a filtered or paged list use resource.smsLog.search.',
	},
	'resource.smsLog.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one sms log record (SmsLog).',
	},
	'resource.smsLog.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one sms log record (SmsLog).',
	},
	'resource.smsLog.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a SmsLog record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.smsLog.search': {
		riskLevel: 'read',
		description:
			'Search sms log records (SmsLog). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.state.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one state record (State).',
	},
	'resource.state.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a state record (State).',
	},
	'resource.state.get': {
		riskLevel: 'read',
		description: 'Get one state record (State) by its Id.',
	},
	'resource.state.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a state record (State) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.state.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for State. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.state.list': {
		riskLevel: 'read',
		description:
			'List state records (State) the caller can see, up to 500 per call. For a filtered or paged list use resource.state.search.',
	},
	'resource.state.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one state record (State).',
	},
	'resource.state.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one state record (State).',
	},
	'resource.state.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a State record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.state.search': {
		riskLevel: 'read',
		description:
			'Search state records (State). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.stressProfile.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one stress profile record (StressProfile).',
	},
	'resource.stressProfile.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update StressProfile. Accepts an array of records. Each record is processed independently.',
	},
	'resource.stressProfile.create': {
		riskLevel: 'write',
		description:
			'Create a stress profile record (StressProfile). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.stressProfile.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a stress profile record (StressProfile) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.stressProfile.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a stress profile record (StressProfile) by its Id.',
	},
	'resource.stressProfile.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a stress profile record (StressProfile).',
	},
	'resource.stressProfile.get': {
		riskLevel: 'read',
		description: 'Get one stress profile record (StressProfile) by its Id.',
	},
	'resource.stressProfile.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a stress profile record (StressProfile) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.stressProfile.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for StressProfile. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.stressProfile.list': {
		riskLevel: 'read',
		description:
			'List stress profile records (StressProfile) the caller can see, up to 500 per call. For a filtered or paged list use resource.stressProfile.search.',
	},
	'resource.stressProfile.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one stress profile record (StressProfile).',
	},
	'resource.stressProfile.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one stress profile record (StressProfile).',
	},
	'resource.stressProfile.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a StressProfile record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.stressProfile.replace': {
		riskLevel: 'write',
		description:
			'Update a stress profile record (StressProfile) by Id with PUT; Deputy names it replace.',
	},
	'resource.stressProfile.search': {
		riskLevel: 'read',
		description:
			'Search stress profile records (StressProfile). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.stressProfile.update': {
		riskLevel: 'write',
		description:
			'Update a stress profile record (StressProfile) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.systemUsageBalance.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one system usage balance record (SystemUsageBalance).',
	},
	'resource.systemUsageBalance.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a system usage balance record (SystemUsageBalance).',
	},
	'resource.systemUsageBalance.get': {
		riskLevel: 'read',
		description:
			'Get one system usage balance record (SystemUsageBalance) by its Id.',
	},
	'resource.systemUsageBalance.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a system usage balance record (SystemUsageBalance) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.systemUsageBalance.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for SystemUsageBalance. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.systemUsageBalance.list': {
		riskLevel: 'read',
		description:
			'List system usage balance records (SystemUsageBalance) the caller can see, up to 500 per call. For a filtered or paged list use resource.systemUsageBalance.search.',
	},
	'resource.systemUsageBalance.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one system usage balance record (SystemUsageBalance).',
	},
	'resource.systemUsageBalance.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one system usage balance record (SystemUsageBalance).',
	},
	'resource.systemUsageBalance.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a SystemUsageBalance record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.systemUsageBalance.search': {
		riskLevel: 'read',
		description:
			'Search system usage balance records (SystemUsageBalance). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.systemUsageTracking.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one system usage tracking record (SystemUsageTracking).',
	},
	'resource.systemUsageTracking.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a system usage tracking record (SystemUsageTracking).',
	},
	'resource.systemUsageTracking.get': {
		riskLevel: 'read',
		description:
			'Get one system usage tracking record (SystemUsageTracking) by its Id.',
	},
	'resource.systemUsageTracking.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a system usage tracking record (SystemUsageTracking) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.systemUsageTracking.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for SystemUsageTracking. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.systemUsageTracking.list': {
		riskLevel: 'read',
		description:
			'List system usage tracking records (SystemUsageTracking) the caller can see, up to 500 per call. For a filtered or paged list use resource.systemUsageTracking.search.',
	},
	'resource.systemUsageTracking.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one system usage tracking record (SystemUsageTracking).',
	},
	'resource.systemUsageTracking.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one system usage tracking record (SystemUsageTracking).',
	},
	'resource.systemUsageTracking.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a SystemUsageTracking record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.systemUsageTracking.search': {
		riskLevel: 'read',
		description:
			'Search system usage tracking records (SystemUsageTracking). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.task.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one task record (Task).',
	},
	'resource.task.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update Task. Accepts an array of records. Each record is processed independently.',
	},
	'resource.task.create': {
		riskLevel: 'write',
		description:
			'Create a task record (Task). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.task.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a task record (Task) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.task.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a task record (Task) by its Id.',
	},
	'resource.task.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a task record (Task).',
	},
	'resource.task.get': {
		riskLevel: 'read',
		description: 'Get one task record (Task) by its Id.',
	},
	'resource.task.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a task record (Task) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.task.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Task. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.task.list': {
		riskLevel: 'read',
		description:
			'List task records (Task) the caller can see, up to 500 per call. For a filtered or paged list use resource.task.search.',
	},
	'resource.task.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one task record (Task).',
	},
	'resource.task.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one task record (Task).',
	},
	'resource.task.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Task record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.task.replace': {
		riskLevel: 'write',
		description:
			'Update a task record (Task) by Id with PUT; Deputy names it replace.',
	},
	'resource.task.search': {
		riskLevel: 'read',
		description:
			'Search task records (Task). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.task.update': {
		riskLevel: 'write',
		description:
			'Update a task record (Task) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.taskGroup.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one task group record (TaskGroup).',
	},
	'resource.taskGroup.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update TaskGroup. Accepts an array of records. Each record is processed independently.',
	},
	'resource.taskGroup.create': {
		riskLevel: 'write',
		description:
			'Create a task group record (TaskGroup). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.taskGroup.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a task group record (TaskGroup) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.taskGroup.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a task group record (TaskGroup) by its Id.',
	},
	'resource.taskGroup.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a task group record (TaskGroup).',
	},
	'resource.taskGroup.get': {
		riskLevel: 'read',
		description: 'Get one task group record (TaskGroup) by its Id.',
	},
	'resource.taskGroup.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a task group record (TaskGroup) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.taskGroup.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TaskGroup. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.taskGroup.list': {
		riskLevel: 'read',
		description:
			'List task group records (TaskGroup) the caller can see, up to 500 per call. For a filtered or paged list use resource.taskGroup.search.',
	},
	'resource.taskGroup.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one task group record (TaskGroup).',
	},
	'resource.taskGroup.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one task group record (TaskGroup).',
	},
	'resource.taskGroup.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TaskGroup record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.taskGroup.replace': {
		riskLevel: 'write',
		description:
			'Update a task group record (TaskGroup) by Id with PUT; Deputy names it replace.',
	},
	'resource.taskGroup.search': {
		riskLevel: 'read',
		description:
			'Search task group records (TaskGroup). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.taskGroup.update': {
		riskLevel: 'write',
		description:
			'Update a task group record (TaskGroup) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.taskGroupSetup.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one task group setup record (TaskGroupSetup).',
	},
	'resource.taskGroupSetup.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update TaskGroupSetup. Accepts an array of records. Each record is processed independently.',
	},
	'resource.taskGroupSetup.create': {
		riskLevel: 'write',
		description:
			'Create a task group setup record (TaskGroupSetup). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.taskGroupSetup.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a task group setup record (TaskGroupSetup) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.taskGroupSetup.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a task group setup record (TaskGroupSetup) by its Id.',
	},
	'resource.taskGroupSetup.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a task group setup record (TaskGroupSetup).',
	},
	'resource.taskGroupSetup.get': {
		riskLevel: 'read',
		description: 'Get one task group setup record (TaskGroupSetup) by its Id.',
	},
	'resource.taskGroupSetup.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a task group setup record (TaskGroupSetup) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.taskGroupSetup.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TaskGroupSetup. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.taskGroupSetup.list': {
		riskLevel: 'read',
		description:
			'List task group setup records (TaskGroupSetup) the caller can see, up to 500 per call. For a filtered or paged list use resource.taskGroupSetup.search.',
	},
	'resource.taskGroupSetup.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one task group setup record (TaskGroupSetup).',
	},
	'resource.taskGroupSetup.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one task group setup record (TaskGroupSetup).',
	},
	'resource.taskGroupSetup.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TaskGroupSetup record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.taskGroupSetup.replace': {
		riskLevel: 'write',
		description:
			'Update a task group setup record (TaskGroupSetup) by Id with PUT; Deputy names it replace.',
	},
	'resource.taskGroupSetup.search': {
		riskLevel: 'read',
		description:
			'Search task group setup records (TaskGroupSetup). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.taskGroupSetup.update': {
		riskLevel: 'write',
		description:
			'Update a task group setup record (TaskGroupSetup) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.taskOpunitConfig.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one task opunit config record (TaskOpunitConfig).',
	},
	'resource.taskOpunitConfig.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a task opunit config record (TaskOpunitConfig).',
	},
	'resource.taskOpunitConfig.get': {
		riskLevel: 'read',
		description:
			'Get one task opunit config record (TaskOpunitConfig) by its Id.',
	},
	'resource.taskOpunitConfig.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a task opunit config record (TaskOpunitConfig) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.taskOpunitConfig.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TaskOpunitConfig. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.taskOpunitConfig.list': {
		riskLevel: 'read',
		description:
			'List task opunit config records (TaskOpunitConfig) the caller can see, up to 500 per call. For a filtered or paged list use resource.taskOpunitConfig.search.',
	},
	'resource.taskOpunitConfig.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one task opunit config record (TaskOpunitConfig).',
	},
	'resource.taskOpunitConfig.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one task opunit config record (TaskOpunitConfig).',
	},
	'resource.taskOpunitConfig.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TaskOpunitConfig record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.taskOpunitConfig.search': {
		riskLevel: 'read',
		description:
			'Search task opunit config records (TaskOpunitConfig). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.taskSetup.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one task setup record (TaskSetup).',
	},
	'resource.taskSetup.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update TaskSetup. Accepts an array of records. Each record is processed independently.',
	},
	'resource.taskSetup.create': {
		riskLevel: 'write',
		description:
			'Create a task setup record (TaskSetup). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.taskSetup.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a task setup record (TaskSetup) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.taskSetup.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a task setup record (TaskSetup) by its Id.',
	},
	'resource.taskSetup.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a task setup record (TaskSetup).',
	},
	'resource.taskSetup.get': {
		riskLevel: 'read',
		description: 'Get one task setup record (TaskSetup) by its Id.',
	},
	'resource.taskSetup.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a task setup record (TaskSetup) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.taskSetup.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TaskSetup. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.taskSetup.list': {
		riskLevel: 'read',
		description:
			'List task setup records (TaskSetup) the caller can see, up to 500 per call. For a filtered or paged list use resource.taskSetup.search.',
	},
	'resource.taskSetup.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one task setup record (TaskSetup).',
	},
	'resource.taskSetup.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one task setup record (TaskSetup).',
	},
	'resource.taskSetup.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TaskSetup record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.taskSetup.replace': {
		riskLevel: 'write',
		description:
			'Update a task setup record (TaskSetup) by Id with PUT; Deputy names it replace.',
	},
	'resource.taskSetup.search': {
		riskLevel: 'read',
		description:
			'Search task setup records (TaskSetup). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.taskSetup.update': {
		riskLevel: 'write',
		description:
			'Update a task setup record (TaskSetup) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.team.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one team record (Team).',
	},
	'resource.team.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update Team. Accepts an array of records. Each record is processed independently.',
	},
	'resource.team.create': {
		riskLevel: 'write',
		description:
			'Create a team record (Team). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.team.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a team record (Team) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.team.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a team record (Team) by its Id.',
	},
	'resource.team.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a team record (Team).',
	},
	'resource.team.get': {
		riskLevel: 'read',
		description: 'Get one team record (Team) by its Id.',
	},
	'resource.team.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a team record (Team) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.team.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Team. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.team.list': {
		riskLevel: 'read',
		description:
			'List team records (Team) the caller can see, up to 500 per call. For a filtered or paged list use resource.team.search.',
	},
	'resource.team.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one team record (Team).',
	},
	'resource.team.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one team record (Team).',
	},
	'resource.team.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Team record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.team.replace': {
		riskLevel: 'write',
		description:
			'Update a team record (Team) by Id with PUT; Deputy names it replace.',
	},
	'resource.team.search': {
		riskLevel: 'read',
		description:
			'Search team records (Team). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.team.update': {
		riskLevel: 'write',
		description:
			'Update a team record (Team) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.timesheet.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one timesheet record (Timesheet).',
	},
	'resource.timesheet.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update Timesheet. Accepts an array of records. Each record is processed independently.',
	},
	'resource.timesheet.create': {
		riskLevel: 'write',
		description:
			'Create a timesheet record (Timesheet). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.timesheet.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a timesheet record (Timesheet) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.timesheet.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a timesheet record (Timesheet) by its Id.',
	},
	'resource.timesheet.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a timesheet record (Timesheet).',
	},
	'resource.timesheet.get': {
		riskLevel: 'read',
		description: 'Get one timesheet record (Timesheet) by its Id.',
	},
	'resource.timesheet.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a timesheet record (Timesheet) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.timesheet.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Timesheet. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.timesheet.list': {
		riskLevel: 'read',
		description:
			'List timesheet records (Timesheet) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheet.search.',
	},
	'resource.timesheet.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one timesheet record (Timesheet).',
	},
	'resource.timesheet.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one timesheet record (Timesheet).',
	},
	'resource.timesheet.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a Timesheet record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.timesheet.replace': {
		riskLevel: 'write',
		description:
			'Update a timesheet record (Timesheet) by Id with PUT; Deputy names it replace.',
	},
	'resource.timesheet.search': {
		riskLevel: 'read',
		description:
			'Search timesheet records (Timesheet). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.timesheet.update': {
		riskLevel: 'write',
		description:
			'Update a timesheet record (Timesheet) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.timesheetExport.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one timesheet export record (TimesheetExport).',
	},
	'resource.timesheetExport.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a timesheet export record (TimesheetExport).',
	},
	'resource.timesheetExport.get': {
		riskLevel: 'read',
		description: 'Get one timesheet export record (TimesheetExport) by its Id.',
	},
	'resource.timesheetExport.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a timesheet export record (TimesheetExport) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.timesheetExport.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TimesheetExport. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.timesheetExport.list': {
		riskLevel: 'read',
		description:
			'List timesheet export records (TimesheetExport) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheetExport.search.',
	},
	'resource.timesheetExport.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one timesheet export record (TimesheetExport).',
	},
	'resource.timesheetExport.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one timesheet export record (TimesheetExport).',
	},
	'resource.timesheetExport.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TimesheetExport record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.timesheetExport.search': {
		riskLevel: 'read',
		description:
			'Search timesheet export records (TimesheetExport). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.timesheetPayForecast.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one timesheet pay forecast record (TimesheetPayForecast).',
	},
	'resource.timesheetPayForecast.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update TimesheetPayForecast. Accepts an array of records. Each record is processed independently.',
	},
	'resource.timesheetPayForecast.create': {
		riskLevel: 'write',
		description:
			'Create a timesheet pay forecast record (TimesheetPayForecast). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.timesheetPayForecast.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a timesheet pay forecast record (TimesheetPayForecast) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.timesheetPayForecast.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a timesheet pay forecast record (TimesheetPayForecast) by its Id.',
	},
	'resource.timesheetPayForecast.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a timesheet pay forecast record (TimesheetPayForecast).',
	},
	'resource.timesheetPayForecast.get': {
		riskLevel: 'read',
		description:
			'Get one timesheet pay forecast record (TimesheetPayForecast) by its Id.',
	},
	'resource.timesheetPayForecast.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a timesheet pay forecast record (TimesheetPayForecast) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.timesheetPayForecast.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TimesheetPayForecast. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.timesheetPayForecast.list': {
		riskLevel: 'read',
		description:
			'List timesheet pay forecast records (TimesheetPayForecast) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheetPayForecast.search.',
	},
	'resource.timesheetPayForecast.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one timesheet pay forecast record (TimesheetPayForecast).',
	},
	'resource.timesheetPayForecast.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one timesheet pay forecast record (TimesheetPayForecast).',
	},
	'resource.timesheetPayForecast.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TimesheetPayForecast record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.timesheetPayForecast.replace': {
		riskLevel: 'write',
		description:
			'Update a timesheet pay forecast record (TimesheetPayForecast) by Id with PUT; Deputy names it replace.',
	},
	'resource.timesheetPayForecast.search': {
		riskLevel: 'read',
		description:
			'Search timesheet pay forecast records (TimesheetPayForecast). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.timesheetPayForecast.update': {
		riskLevel: 'write',
		description:
			'Update a timesheet pay forecast record (TimesheetPayForecast) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.timesheetPayReturn.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one timesheet pay return record (TimesheetPayReturn).',
	},
	'resource.timesheetPayReturn.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update TimesheetPayReturn. Accepts an array of records. Each record is processed independently.',
	},
	'resource.timesheetPayReturn.create': {
		riskLevel: 'write',
		description:
			'Create a timesheet pay return record (TimesheetPayReturn). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.timesheetPayReturn.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a timesheet pay return record (TimesheetPayReturn) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.timesheetPayReturn.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a timesheet pay return record (TimesheetPayReturn) by its Id.',
	},
	'resource.timesheetPayReturn.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a timesheet pay return record (TimesheetPayReturn).',
	},
	'resource.timesheetPayReturn.get': {
		riskLevel: 'read',
		description:
			'Get one timesheet pay return record (TimesheetPayReturn) by its Id.',
	},
	'resource.timesheetPayReturn.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a timesheet pay return record (TimesheetPayReturn) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.timesheetPayReturn.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TimesheetPayReturn. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.timesheetPayReturn.list': {
		riskLevel: 'read',
		description:
			'List timesheet pay return records (TimesheetPayReturn) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheetPayReturn.search.',
	},
	'resource.timesheetPayReturn.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one timesheet pay return record (TimesheetPayReturn).',
	},
	'resource.timesheetPayReturn.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one timesheet pay return record (TimesheetPayReturn).',
	},
	'resource.timesheetPayReturn.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TimesheetPayReturn record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.timesheetPayReturn.replace': {
		riskLevel: 'write',
		description:
			'Update a timesheet pay return record (TimesheetPayReturn) by Id with PUT; Deputy names it replace.',
	},
	'resource.timesheetPayReturn.search': {
		riskLevel: 'read',
		description:
			'Search timesheet pay return records (TimesheetPayReturn). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.timesheetPayReturn.update': {
		riskLevel: 'write',
		description:
			'Update a timesheet pay return record (TimesheetPayReturn) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.timesheetPayReturnDetail.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one timesheet pay return detail record (TimesheetPayReturnDetail).',
	},
	'resource.timesheetPayReturnDetail.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a timesheet pay return detail record (TimesheetPayReturnDetail).',
	},
	'resource.timesheetPayReturnDetail.get': {
		riskLevel: 'read',
		description:
			'Get one timesheet pay return detail record (TimesheetPayReturnDetail) by its Id.',
	},
	'resource.timesheetPayReturnDetail.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a timesheet pay return detail record (TimesheetPayReturnDetail) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.timesheetPayReturnDetail.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TimesheetPayReturnDetail. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.timesheetPayReturnDetail.list': {
		riskLevel: 'read',
		description:
			'List timesheet pay return detail records (TimesheetPayReturnDetail) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheetPayReturnDetail.search.',
	},
	'resource.timesheetPayReturnDetail.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one timesheet pay return detail record (TimesheetPayReturnDetail).',
	},
	'resource.timesheetPayReturnDetail.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one timesheet pay return detail record (TimesheetPayReturnDetail).',
	},
	'resource.timesheetPayReturnDetail.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TimesheetPayReturnDetail record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.timesheetPayReturnDetail.search': {
		riskLevel: 'read',
		description:
			'Search timesheet pay return detail records (TimesheetPayReturnDetail). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.trainingModule.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one training module record (TrainingModule).',
	},
	'resource.trainingModule.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update TrainingModule. Accepts an array of records. Each record is processed independently.',
	},
	'resource.trainingModule.create': {
		riskLevel: 'write',
		description:
			'Create a training module record (TrainingModule). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.trainingModule.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a training module record (TrainingModule) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.trainingModule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a training module record (TrainingModule) by its Id.',
	},
	'resource.trainingModule.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a training module record (TrainingModule).',
	},
	'resource.trainingModule.get': {
		riskLevel: 'read',
		description: 'Get one training module record (TrainingModule) by its Id.',
	},
	'resource.trainingModule.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a training module record (TrainingModule) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.trainingModule.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TrainingModule. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.trainingModule.list': {
		riskLevel: 'read',
		description:
			'List training module records (TrainingModule) the caller can see, up to 500 per call. For a filtered or paged list use resource.trainingModule.search.',
	},
	'resource.trainingModule.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one training module record (TrainingModule).',
	},
	'resource.trainingModule.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one training module record (TrainingModule).',
	},
	'resource.trainingModule.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TrainingModule record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.trainingModule.replace': {
		riskLevel: 'write',
		description:
			'Update a training module record (TrainingModule) by Id with PUT; Deputy names it replace.',
	},
	'resource.trainingModule.search': {
		riskLevel: 'read',
		description:
			'Search training module records (TrainingModule). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.trainingModule.update': {
		riskLevel: 'write',
		description:
			'Update a training module record (TrainingModule) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.trainingRecord.addComment': {
		riskLevel: 'write',
		description:
			'Add a comment to one training record record (TrainingRecord).',
	},
	'resource.trainingRecord.bulkUpsert': {
		riskLevel: 'write',
		description:
			'Bulk create/update TrainingRecord. Accepts an array of records. Each record is processed independently.',
	},
	'resource.trainingRecord.create': {
		riskLevel: 'write',
		description:
			'Create a training record record (TrainingRecord). Send the fields to set; the answer is the new record with its Id.',
	},
	'resource.trainingRecord.createOrReplace': {
		riskLevel: 'write',
		description:
			'Create a training record record (TrainingRecord) with PUT on the collection; Deputy names it create-or-replace.',
	},
	'resource.trainingRecord.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a training record record (TrainingRecord) by its Id.',
	},
	'resource.trainingRecord.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one comment from a training record record (TrainingRecord).',
	},
	'resource.trainingRecord.get': {
		riskLevel: 'read',
		description: 'Get one training record record (TrainingRecord) by its Id.',
	},
	'resource.trainingRecord.getAsOf': {
		riskLevel: 'read',
		description:
			'Get a training record record (TrainingRecord) as it was at an earlier time (`timestamp`, Unix seconds).',
	},
	'resource.trainingRecord.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for TrainingRecord. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.trainingRecord.list': {
		riskLevel: 'read',
		description:
			'List training record records (TrainingRecord) the caller can see, up to 500 per call. For a filtered or paged list use resource.trainingRecord.search.',
	},
	'resource.trainingRecord.listComments': {
		riskLevel: 'read',
		description:
			'List the comments on one training record record (TrainingRecord).',
	},
	'resource.trainingRecord.listHistory': {
		riskLevel: 'read',
		description:
			'List the change history of one training record record (TrainingRecord).',
	},
	'resource.trainingRecord.predict': {
		riskLevel: 'read',
		description:
			'Predict-match a TrainingRecord record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.trainingRecord.replace': {
		riskLevel: 'write',
		description:
			'Update a training record record (TrainingRecord) by Id with PUT; Deputy names it replace.',
	},
	'resource.trainingRecord.search': {
		riskLevel: 'read',
		description:
			'Search training record records (TrainingRecord). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.trainingRecord.update': {
		riskLevel: 'write',
		description:
			'Update a training record record (TrainingRecord) by Id. Fields left out keep their values; the answer is the updated record.',
	},
	'resource.webhook.addComment': {
		riskLevel: 'write',
		description: 'Add a comment to one webhook record (Webhook).',
	},
	'resource.webhook.bulkUpsert': {
		riskLevel: 'destructive',
		description:
			"Bulk create/update Webhook. Accepts an array of records. Each record is processed independently. Deputy sends each topic's records to the webhook addresses.",
	},
	'resource.webhook.create': {
		riskLevel: 'destructive',
		description:
			"Create a webhook record (Webhook). Send the fields to set; the answer is the new record with its Id. Deputy starts sending the topic's records to the webhook address.",
	},
	'resource.webhook.createOrReplace': {
		riskLevel: 'destructive',
		description:
			"Create a webhook record (Webhook) with PUT on the collection; Deputy names it create-or-replace. Deputy starts sending the topic's records to the webhook address.",
	},
	'resource.webhook.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook record (Webhook) by its Id.',
	},
	'resource.webhook.deleteComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one comment from a webhook record (Webhook).',
	},
	'resource.webhook.get': {
		riskLevel: 'destructive',
		description:
			"Get one webhook record (Webhook) by its Id. The webhook records it returns include their Headers, which can carry the receiving endpoint's credentials.",
	},
	'resource.webhook.getAsOf': {
		riskLevel: 'destructive',
		description:
			"Get a webhook record (Webhook) as it was at an earlier time (`timestamp`, Unix seconds). The webhook records it returns include their Headers, which can carry the receiving endpoint's credentials.",
	},
	'resource.webhook.getFieldInfo': {
		riskLevel: 'read',
		description:
			'Get field metadata for Webhook. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable.',
	},
	'resource.webhook.list': {
		riskLevel: 'destructive',
		description:
			"List webhook records (Webhook) the caller can see, up to 500 per call. For a filtered or paged list use resource.webhook.search. The webhook records it returns include their Headers, which can carry the receiving endpoint's credentials.",
	},
	'resource.webhook.listComments': {
		riskLevel: 'read',
		description: 'List the comments on one webhook record (Webhook).',
	},
	'resource.webhook.listHistory': {
		riskLevel: 'destructive',
		description:
			"List the change history of one webhook record (Webhook). The webhook records it returns include their Headers, which can carry the receiving endpoint's credentials.",
	},
	'resource.webhook.predict': {
		riskLevel: 'destructive',
		description:
			'Predict-match a Webhook record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating.',
	},
	'resource.webhook.replace': {
		riskLevel: 'destructive',
		description:
			"Update a webhook record (Webhook) by Id with PUT; Deputy names it replace. Deputy sends the topic's records to the webhook address it is given.",
	},
	'resource.webhook.search': {
		riskLevel: 'destructive',
		description:
			'Search webhook records (Webhook). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}.',
	},
	'resource.webhook.update': {
		riskLevel: 'destructive',
		description:
			"Update a webhook record (Webhook) by Id. Fields left out keep their values; the answer is the updated record. Deputy sends the topic's records to the webhook address it is given.",
	},
	'schedule.getFilters': {
		riskLevel: 'read',
		description:
			'Get a list of all available schedule filters for locations and areas.',
	},
	'scheduleAgent.listLate': {
		riskLevel: 'read',
		description:
			'Get employees who are currently late or were late in the given time range. Note: This endpoint processes a maximum of 1000 rosters per request to ensure reliable performance. For businesses with more shifts in the given time range, use shorter time ranges or filter by specific locations to ensure all late employees are captured.',
	},
	'scheduleAgent.upsertShifts': {
		riskLevel: 'write',
		description:
			'Batch create or update shifts. Creates or updates multiple shifts in a single request. Maximum 500 items per request. Each item is processed independently - partial failures are allowed. Use id=0 or omit id for creates, provide id for updates. Set async=true to process asynchronously and poll via /api/operations/v2/operations/{id}.',
	},
	'scheduleTemplates.create': {
		riskLevel: 'write',
		description: 'Save a schedule template from a week of shifts.',
	},
	'scheduleTemplates.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'bulk delete templates.',
	},
	'scheduleTemplates.load': {
		riskLevel: 'write',
		description: 'Load a schedule template into a week: creates its shifts.',
	},
	'sessions.listHistory': {
		riskLevel: 'read',
		description: 'List session history records.',
	},
	'shifts.approveBids': {
		riskLevel: 'destructive',
		description:
			'Approve. It gives the open shift to the bidding employee, who is notified.',
	},
	'shifts.autoBuild': {
		riskLevel: 'write',
		description:
			'Auto-build shifts (Asynchronous). Automatically builds shifts based on historical patterns for specified areas and date range. Analyses past shift data to generate optimal shift templates. Returns immediately with operation ID for tracking. Use /operations/v2/operations/{id} to poll for completion.',
	},
	'shifts.autoFill': {
		riskLevel: 'write',
		description:
			'Auto-fill shifts (Asynchronous). Automatically assigns employees to open shifts using genetic algorithm optimization. Optimizes for cost, workload equality, coverage, and full-time hours. Returns immediately with operation ID for tracking. Use /operations/v2/operations/{id} to poll for completion.',
	},
	'shifts.cancelOffers': {
		riskLevel: 'destructive',
		description:
			'Cancel a shift offer. Cancels a shift offer. This is a synchronous API that returns the updated shifts after the offer is cancelled. It withdraws the shift offers the employees were sent.',
	},
	'shifts.checkConsent': {
		riskLevel: 'read',
		description: 'Check consents for shifts.',
	},
	'shifts.confirmSwap': {
		riskLevel: 'destructive',
		description:
			'Confirm shift swaps. Confirms and executes shift swaps between source and target shifts. Swaps the employees between the specified shifts. The trial parameter allows testing the swap without committing. The override parameter bypasses validation rules. Returns the updated shifts and any errors encountered. The swapCost field indicates the cost difference after the swap (negative if cost increased). It swaps the shifts between the employees, who are notified.',
	},
	'shifts.copy': {
		riskLevel: 'write',
		description:
			'Copy shifts (asynchronous). Copies shifts to new target dates. Supports two patterns: 1) Copy by date range and areas, 2) Copy specific shift IDs. This is an asynchronous API that returns immediately with a job ID in the response data.jobId field. Use the job ID to poll the /management/v2/shifts/copy/job/{jobId} endpoint to check completion status and retrieve results. The operation processes copying in the background.',
	},
	'shifts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new shift. Creates a new shift with the provided data. This is a synchronous API that returns the created shift immediately upon completion. The shift must include required fields such as start/end times, employee and area. Optional override settings can be provided to bypass normal validation rules. A shift saved with isPublished true is published, and Deputy notifies its employee.',
	},
	'shifts.createConsents': {
		riskLevel: 'write',
		description: 'Create a bulk consents.',
	},
	'shifts.declineBids': {
		riskLevel: 'destructive',
		description:
			"decline a shift. It declines the employees' bids for the open shift; they are notified.",
	},
	'shifts.declineSwap': {
		riskLevel: 'destructive',
		description:
			"Decline shift swaps. Declines shift swap requests. Cancels pending swap requests between source and target shifts. The role parameter is to signify the API caller's intent, caller can behave as a manager or employee. Returns the updated shifts after the decline operation completes. It declines the swap request; the employees are notified.",
	},
	'shifts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing shift.',
	},
	'shifts.deleteMatching': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the shifts that match the filters in the body (locations, areas, date range).',
	},
	'shifts.deleteOpenInvitations': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'delete open shift invitations.',
	},
	'shifts.get': {
		riskLevel: 'read',
		description: 'Retrieve shift data by given Id.',
	},
	'shifts.getBidsStatusCounts': {
		riskLevel: 'read',
		description: 'get the bid count for each status.',
	},
	'shifts.getCopyStatus': {
		riskLevel: 'read',
		description:
			'Get copy status. Gets the status of a copy operation. The copy status includes information about the copy operation such as the number of shifts copied, the number of shifts failed to copy, and the number of shifts pending copy.',
	},
	'shifts.getDefaults': {
		riskLevel: 'read',
		description:
			'Get default shifts. Gets default shift skeleton object for a given date, start time, end time, and area. This is a synchronous API that returns the default shift immediately with correct breaks depending on area and shift templates. The shifts must include required fields such as start/end times, employee assignment, and area.',
	},
	'shifts.getManyDefaults': {
		riskLevel: 'read',
		description:
			'Get default shifts for many dates and areas. Returns a default shift skeleton for every (date, area) combination in the request. Each item carries its own success flag so a single invalid input does not fail the whole call.',
	},
	'shifts.getOpenStatusCounts': {
		riskLevel: 'read',
		description: 'get count for each status in find replacement, open shift.',
	},
	'shifts.getPendingSwap': {
		riskLevel: 'read',
		description:
			'Get pending swap details. Retrieves detailed information about pending swap requests for a specific shift. Returns swap requests involving the specified shift, including source and target shift details, creator information, messages, and status.',
	},
	'shifts.getPermissions': {
		riskLevel: 'read',
		description:
			'Get shift permissions. Gets the permissions for a shift. The permissions include information about the permissions such as the ability to offer, swap, and cancel the shift.',
	},
	'shifts.getPublishStatus': {
		riskLevel: 'read',
		description: 'Get the status of a shift publishing job by id.',
	},
	'shifts.link': {
		riskLevel: 'destructive',
		description:
			'Link shifts. Links two shifts together. This is a synchronous API that returns the linked shift immediately upon completion. The newShift must include required fields such as start/end times, employee assignment, and area. Optional override settings can be provided to bypass normal validation rules. A shift saved with isPublished true is published, and Deputy notifies its employee.',
	},
	'shifts.list': {
		riskLevel: 'read',
		description: 'Retrieve list of shifts.',
	},
	'shifts.listAggregated': {
		riskLevel: 'read',
		description: 'Retrieve an aggregated list of shifts.',
	},
	'shifts.listHistory': {
		riskLevel: 'read',
		description: 'List the change history of one shift.',
	},
	'shifts.listLog': {
		riskLevel: 'read',
		description: 'List the activity log of one shift.',
	},
	'shifts.listOpen': {
		riskLevel: 'read',
		description:
			'List open shifts (shifts any qualified employee can claim) that match the filters in the body. Live 12-08 Deputy answered 400 "Start date cannot be in the past" for a start before today.',
	},
	'shifts.listOpenInvitations': {
		riskLevel: 'read',
		description: 'get open shift invitation list.',
	},
	'shifts.listOpenPendingApproval': {
		riskLevel: 'read',
		description:
			'Get pending approval open shifts. Retrieves open shifts that are pending approval. Returns shifts along with their associated bids and metadata. Supports filtering by location mode, date range, and pagination. Can return count-only results for performance.',
	},
	'shifts.listRosters': {
		riskLevel: 'read',
		description: 'manager to get rosters; replacement of v1 getRosters.',
	},
	'shifts.listSwapsPendingApproval': {
		riskLevel: 'read',
		description:
			'Get pending approval shift swaps. Retrieves shift swaps that are pending approval. Returns swap requests sorted by source shift start time and ID in ascending order. Supports filtering by location mode and pagination. Can return count-only results for performance. Includes metadata with location, area, and employee profile information.',
	},
	'shifts.notifyOffers': {
		riskLevel: 'destructive',
		description:
			'Notify about a shift offer. Notifies about a shift offer. This is a synchronous API that returns the updated shifts after the offer is sent. Deputy sends the shift offer to the employees.',
	},
	'shifts.patchMany': {
		riskLevel: 'write',
		description:
			'Bulk patch shifts (asynchronous). Partially updates multiple shifts in bulk using a patch mask. Only fields specified in the patchMask array will be updated. This is an asynchronous API that returns immediately with an operation ID in the response metadata.operation.id field. Use the operation ID to poll the /operations/v2/operations/{id} endpoint to check completion status. The operation processes patches in the background. Currently supports updating employee assignment and open shift status.',
	},
	'shifts.previewPublish': {
		riskLevel: 'read',
		description:
			'Get preview of shifts to be published. Returns all areas with unpublished shifts (including micro shifts) for the specified date range and locations.',
	},
	'shifts.publish': {
		riskLevel: 'destructive',
		description:
			'Publish shifts (asynchronous). Publishes shifts to make them visible to employees and optionally sends notifications. This is an asynchronous API that returns immediately with an operation ID in the response metadata.operation.operationId field. Use the operation ID to poll the /operations/v2/operations/{id} endpoint to check completion status. The publish operation marks shifts as published and sends notifications based on the specified notification mode. It publishes the shifts, and Deputy notifies each employee of their published shifts.',
	},
	'shifts.recommendSwap': {
		riskLevel: 'read',
		description:
			'Get shift swap recommendations. Retrieves recommended shift swaps for the specified shifts. Returns potential swap partners that would allow employees to exchange shifts. Supports filtering by employee IDs and pagination. Can include expanded metadata with location, area, and employee profile information.',
	},
	'shifts.resave': {
		riskLevel: 'write',
		description:
			"Resave shifts (Asynchronous). Resaves shifts. This is a asynchronous API that returns the shifts scheduled to be resaved in the response. The operation processes resaves in the background. Currently, it doesn't return the operation status, but this should be updated.",
	},
	'shifts.resumePublish': {
		riskLevel: 'destructive',
		description:
			'Resume. It resumes a paused publishing job, which publishes the shifts and notifies their employees.',
	},
	'shifts.searchMine': {
		riskLevel: 'read',
		description:
			'My schedule. Gets the schedule for the current user. The schedule includes information about the shifts for the current user such as the shifts, the bids, and the metadata.',
	},
	'shifts.split': {
		riskLevel: 'destructive',
		description:
			'Split a shift into multiple shifts. A shift saved with isPublished true is published, and Deputy notifies its employee.',
	},
	'shifts.suggestEmployees': {
		riskLevel: 'read',
		description:
			'Suggest employees for a shift. This is a synchronous API that returns a list of employees who are either recommended or not recommended taking into account hard constraints such as overlapping shifts and soft constraints such as unavailability, leave, not trained, not preferred, stressed, and onboarding status. The request must include required fields such as start/end times, employee and area. If the list is greater than 100, a cursor will be returned to paginate the remaining results. Optional filters can be provided to filter the employees considered for the shift.',
	},
	'shifts.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing shift. A shift saved with isPublished true is published, and Deputy notifies its employee.',
	},
	'shifts.updateMany': {
		riskLevel: 'write',
		description:
			'Bulk update shifts (asynchronous). Updates multiple shifts in bulk with field-level updates. Only fields specified in the fieldMasks array will be updated. This is an asynchronous API that returns immediately with an operation ID in the response metadata.operation.id field. Use the operation ID to poll the /operations/v2/operations/{id} endpoint to check completion status. The operation processes updates in the background.',
	},
	'shifts.updateOpenShiftStatus': {
		riskLevel: 'write',
		description: 'Accept/decline an open shift.',
	},
	'shifts.upsertMany': {
		riskLevel: 'destructive',
		description:
			'Bulk create or update shifts (asynchronous). Creates or updates multiple shifts in bulk. This is an asynchronous API that returns immediately with an operation ID in the response metadata.operation.id field. Shifts without an ID will be created, while shifts with an ID will be updated. Use the operation ID to poll the /operations/v2/operations/{id} endpoint to check completion status. The operation processes upserts in the background. External IDs can be provided to track shifts from external systems. Optional override settings can bypass normal validation rules. A shift saved with isPublished true is published, and Deputy notifies its employee.',
	},
	'shifts.validate': {
		riskLevel: 'read',
		description: 'Validate external shifts.',
	},
	'subscription.get': {
		riskLevel: 'read',
		description: 'Get product subscription details.',
	},
	'subscription.listAddOns': {
		riskLevel: 'read',
		description: 'Get all add on products details.',
	},
	'subscription.updateAddOns': {
		riskLevel: 'destructive',
		description:
			"Update. It changes the account's paid add-ons, which changes what Deputy bills.",
	},
	'supervise.employees.addLocation': {
		riskLevel: 'destructive',
		description:
			'Add a location to an employee, so they can be scheduled and clock on there. It gives the employee access to another location.',
	},
	'supervise.employees.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete an employee's account in Deputy.",
	},
	'supervise.employees.get': {
		riskLevel: 'read',
		description: 'Get the details of one employee by id.',
	},
	'supervise.employees.getShiftInfo': {
		riskLevel: 'read',
		description:
			"Find out an employee's status: whether they are on shift, on a break or off, with the current timesheet and roster.",
	},
	'supervise.employees.invite': {
		riskLevel: 'destructive',
		description:
			'Invite an employee to Deputy. Deputy emails the employee an invitation to sign in.',
	},
	'supervise.employees.list': {
		riskLevel: 'read',
		description:
			'Get details for all employees: one record per employee with contact, role and location fields (GET /api/v1/supervise/employee).',
	},
	'supervise.employees.reactivate': {
		riskLevel: 'write',
		description: 'Re-activate a terminated employee.',
	},
	'supervise.employees.removeLocation': {
		riskLevel: 'destructive',
		description:
			"Remove a location from an employee. It removes the employee's access to a location.",
	},
	'supervise.employees.setAwardFromLibrary': {
		riskLevel: 'write',
		description:
			"Set an employee's award (pay template) from the award library: country code, award code and optional pay rule overrides.",
	},
	'supervise.employees.terminate': {
		riskLevel: 'destructive',
		description:
			"Terminate an employee. It ends the employee's employment: they can no longer sign in or be scheduled.",
	},
	'supervise.employees.update': {
		riskLevel: 'write',
		description:
			'Update an existing employee by id (name, contact details, role and other fields).',
	},
	'supervise.leave.listForEmployee': {
		riskLevel: 'read',
		description: "List one employee's leave requests.",
	},
	'supervise.rosters.getRecommendations': {
		riskLevel: 'read',
		description:
			"Get Deputy's suggested employees for one roster (shift) by id.",
	},
	'supervise.rosters.listRecent': {
		riskLevel: 'read',
		description:
			'List rosters (shifts) from the last 12 hours and the next 36 hours.',
	},
	'supervise.timesheets.end': {
		riskLevel: 'write',
		description:
			'Stop an employee\'s running timesheet (clock off). Live 12-08 Deputy answered 412 "The length of the timesheet is less than the minimum of 15 minutes. The timesheet will not be submitted." and removed the timesheet.',
	},
	'supervise.timesheets.getDetails': {
		riskLevel: 'read',
		description:
			'View one timesheet by id, with its breaks, pay lines and approval details.',
	},
	'supervise.timesheets.pause': {
		riskLevel: 'write',
		description:
			"Pause or unpause an employee's running timesheet (start or finish a break).",
	},
	'supervise.timesheets.start': {
		riskLevel: 'write',
		description: "Start an employee's timesheet (clock on) at a location.",
	},
	'supervise.unavailability.listForEmployee': {
		riskLevel: 'read',
		description: "List one employee's unavailability entries.",
	},
	'time.get': {
		riskLevel: 'read',
		description:
			'Get the current system time of the account (date, time, Unix time and time zone).',
	},
	'time.getForLocation': {
		riskLevel: 'read',
		description:
			'Get the current system time at one location (location id), in its time zone.',
	},
	'timesheetApproval.addComment': {
		riskLevel: 'write',
		description:
			'Create a Timesheet comment. Adds a comment for the timesheet.',
	},
	'timesheetApproval.approve': {
		riskLevel: 'write',
		description:
			'Approve Timesheet (Pay and Time). Approve a Timesheet. Can specify overrides for pay returns.',
	},
	'timesheetApproval.approveMany': {
		riskLevel: 'write',
		description:
			'Batch Approve for Timesheet (time and pay). Approve time and pay for one or more timesheets matching the criteria.',
	},
	'timesheetApproval.approveRoster': {
		riskLevel: 'write',
		description:
			'Approve Roster (Pay and Time). Approve a Roster (async). Can specify overrides for pay returns.',
	},
	'timesheetApproval.approveRosterSync': {
		riskLevel: 'write',
		description:
			'Approve Roster Sync (Pay and Time). Approve a Roster (sync). Can specify overrides for pay returns.',
	},
	'timesheetApproval.approveSync': {
		riskLevel: 'write',
		description:
			'Approve Timesheet Sync (Pay and Time). Approve a Timesheet. Can specify overrides for pay returns. Sync version of approveTimesheet.',
	},
	'timesheetApproval.approveTime': {
		riskLevel: 'write',
		description:
			'Approve Time for Timesheet. Time-approve a Timesheet (async).',
	},
	'timesheetApproval.approveTimeMany': {
		riskLevel: 'write',
		description:
			'Batch Approve Time for Timesheet. Time-approve one or more Timesheet (async). Query works as sql AND condition for all the query options.',
	},
	'timesheetApproval.approveTimeRoster': {
		riskLevel: 'write',
		description: 'Approve Time for Roster. Time-approve a Roster (async).',
	},
	'timesheetApproval.approveTimeRosterSync': {
		riskLevel: 'write',
		description: 'Approve Time for Roster Sync. Time-approve a Roster (sync).',
	},
	'timesheetApproval.approveTimeSync': {
		riskLevel: 'write',
		description:
			'Approve Time for Timesheet Sync. Time-approve a Timesheet (sync).',
	},
	'timesheetApproval.cancelDisputeAttestation': {
		riskLevel: 'write',
		description:
			'Cancel dispute particular timesheet. Cancel dispute attestation timesheet.',
	},
	'timesheetApproval.confirmAttestation': {
		riskLevel: 'write',
		description: 'confirm particular timesheet. Confirm attestation timesheet.',
	},
	'timesheetApproval.create': {
		riskLevel: 'write',
		description: 'Add Timesheet. Create a Timesheet.',
	},
	'timesheetApproval.discard': {
		riskLevel: 'destructive',
		description: 'Discard Timesheet. Discard a Timesheet.',
	},
	'timesheetApproval.discardMany': {
		riskLevel: 'destructive',
		description: 'Batch Discard Timesheets. Discard timesheets.',
	},
	'timesheetApproval.discardRoster': {
		riskLevel: 'destructive',
		description: 'Discard Roster. Discard a Roster.',
	},
	'timesheetApproval.disputeAttestation': {
		riskLevel: 'write',
		description: 'Dispute particular timesheet. Dispute attestation timesheet.',
	},
	'timesheetApproval.endShift': {
		riskLevel: 'write',
		description: 'End shift for a timesheet.',
	},
	'timesheetApproval.forecastMany': {
		riskLevel: 'read',
		description:
			'Batch Approve Time for Timesheet. Bulk action trigger forecast.',
	},
	'timesheetApproval.getApplicableRangeSummary': {
		riskLevel: 'read',
		description:
			'Get summarise applicable range either a payCycleId or an employeeId and dateRange.',
	},
	'timesheetApproval.getConfig': {
		riskLevel: 'read',
		description:
			"Get User Access such as Permission / Role specifically for timesheet. Get user's permissions and config related to timesheet.",
	},
	'timesheetApproval.getPayReturnRates': {
		riskLevel: 'read',
		description:
			'Get Pay Return Rates. Get the pay return rates for a specific timesheet.',
	},
	'timesheetApproval.getPaySuggestion': {
		riskLevel: 'read',
		description:
			'Get Pay Suggestion. Get the pay suggestion for a specific timesheet.',
	},
	'timesheetApproval.getRoster': {
		riskLevel: 'read',
		description:
			'Get Roster. Fetch a roster by ID with detailed information including child rosters and area details.',
	},
	'timesheetApproval.listEmployeesByStatus': {
		riskLevel: 'read',
		description:
			'Get Employees for Status Grouping. Get paginated list of employee IDs grouped by timesheet status for the groupByStatus feature. Employees with pending timesheets are grouped first, followed by employees with no pending timesheets.',
	},
	'timesheetApproval.listQuestions': {
		riskLevel: 'read',
		description:
			'Get Timesheet Questions. List all timesheet questions which are visible for this timesheet. Optionally override the timesheet properties.',
	},
	'timesheetApproval.markPaid': {
		riskLevel: 'write',
		description: 'Mark as paid. Mark a single timesheet as paid.',
	},
	'timesheetApproval.markPaidMany': {
		riskLevel: 'write',
		description: 'Batch mark as paid. Mark multiple timesheets as paid.',
	},
	'timesheetApproval.markUnpaid': {
		riskLevel: 'write',
		description: 'Mark as unpaid. Mark a single timesheet as unpaid.',
	},
	'timesheetApproval.markUnpaidMany': {
		riskLevel: 'write',
		description: 'Batch mark as unpaid. Mark multiple timesheets as unpaid.',
	},
	'timesheetApproval.reapprove': {
		riskLevel: 'write',
		description: 'Reapprove Timesheet. Reapprove a Timesheet.',
	},
	'timesheetApproval.reinstate': {
		riskLevel: 'write',
		description: 'Reinstate Timesheet. Reinstate a discarded Timesheet.',
	},
	'timesheetApproval.resolveDisputedAttestation': {
		riskLevel: 'write',
		description: 'Resolve disputed attestation timesheet for managers.',
	},
	'timesheetApproval.suggestRounding': {
		riskLevel: 'read',
		description:
			"Suggest Timesheet Rounding. Suggests a timesheet rounding based on the timesheet's start, end times and mealbreak.",
	},
	'timesheetApproval.unapprovePay': {
		riskLevel: 'write',
		description:
			'Unapprove Pay for Timesheet. Unapprove Pay for a timesheet, leaving it in Time Approved state.',
	},
	'timesheetApproval.unapprovePayMany': {
		riskLevel: 'write',
		description:
			'Batch Unapprove Pay for Timesheets. Unapprove pay for timesheets, leaving them in Time Approved state.',
	},
	'timesheetApproval.unapproveTime': {
		riskLevel: 'write',
		description: 'Un-Approve Timesheet. Un-approve a Timesheet.',
	},
	'timesheetApproval.unapproveTimeMany': {
		riskLevel: 'write',
		description:
			'Batch Unapprove for Timesheets. Unapprove pay and time for timesheets.',
	},
	'timesheetApproval.update': {
		riskLevel: 'write',
		description: 'Update Timesheet. Update a Timesheet.',
	},
	'timesheetApproval.validateCreate': {
		riskLevel: 'read',
		description:
			'Validate Create Timesheet. Validate a timesheet creation request. Runs pre-execution validation and returns structured validation errors without persisting any changes.',
	},
	'timesheetApproval.validateUpdate': {
		riskLevel: 'read',
		description:
			'Validate Update Timesheet. Validate a timesheet update request. Runs pre-execution validation and returns structured validation errors without persisting any changes.',
	},
	'timesheetExport.getConfig': {
		riskLevel: 'read',
		description: "Get the account's timesheet export configuration.",
	},
	'timesheetExport.getFeatureStatus': {
		riskLevel: 'read',
		description:
			'Get status of the timesheet export feature (enabled/disabled).',
	},
	'timesheetExport.getRateSummary': {
		riskLevel: 'read',
		description: 'Fetch a summary grouped and sorted by rate.',
	},
	'timesheetExport.getSummary': {
		riskLevel: 'read',
		description: 'Fetch a summary by filtering timesheets given filters.',
	},
	'timesheetExport.listPayPeriodFilters': {
		riskLevel: 'read',
		description: 'Get options to populate the pay period filters.',
	},
	'timesheetExport.refreshEmployeeFilters': {
		riskLevel: 'write',
		description: 'Refresh the employee filter options.',
	},
	'timesheetExport.refreshLocationFilters': {
		riskLevel: 'write',
		description: 'Refresh the location filter options.',
	},
	'timesheetExport.refreshPayCenterFilters': {
		riskLevel: 'write',
		description: 'Refresh the pay center filter options.',
	},
	'timesheets.autoEnd': {
		riskLevel: 'write',
		description:
			'End a timesheet without children, automatically calculates children from roster Only requires timesheet ID. All other data (start, end, children, meal breaks) are calculated automatically.',
	},
	'timesheets.create': {
		riskLevel: 'write',
		description: 'Create a new timesheets.',
	},
	'timesheets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing timesheets.',
	},
	'timesheets.end': {
		riskLevel: 'write',
		description: 'End a running timesheet by id (clock the employee off).',
	},
	'timesheets.export': {
		riskLevel: 'write',
		description:
			'Export timesheets that match the body to payroll; the answer carries the export id.',
	},
	'timesheets.get': {
		riskLevel: 'read',
		description: 'Retrieve timesheets data by given Id.',
	},
	'timesheets.list': {
		riskLevel: 'read',
		description: 'Retrieve list of timesheets.',
	},
	'timesheets.listForExport': {
		riskLevel: 'read',
		description: 'Retrieve list of timesheets by export id.',
	},
	'timesheets.pause': {
		riskLevel: 'write',
		description: 'Pause or unpause running timesheets (start or end a break).',
	},
	'timesheets.start': {
		riskLevel: 'write',
		description:
			'Start a timesheet (clock an employee on) at a location and area.',
	},
	'timesheets.update': {
		riskLevel: 'write',
		description: 'Update an existing in progress timesheets.',
	},
	'weather.getLocationDaily': {
		riskLevel: 'read',
		description: 'Retrieve daily aggregated weather data.',
	},
	'webhooks.trigger': {
		riskLevel: 'destructive',
		description:
			'Trigger webhooks for specific entities. Deputy sends the records to every webhook subscribed to them.',
	},
	'webhooks.triggerBulk': {
		riskLevel: 'destructive',
		description:
			'Trigger multiple webhook requests in bulk. Deputy sends the records to every webhook subscribed to them.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof deputyEndpointsNested>;
