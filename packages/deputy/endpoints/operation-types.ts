// Generated from Deputy's OpenAPI spec (https://developer.deputy.com/llms.txt (API reference pages, one OpenAPI block each),
// fetched 2026-12-08); deputy-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DeputyJsonValue =
	| null
	| boolean
	| number
	| string
	| DeputyJsonValue[]
	| { [key: string]: DeputyJsonValue | undefined };

export const DEPUTY_OPERATION_IDS = [
	'accessRoles.create',
	'accessRoles.delete',
	'accessRoles.get',
	'accessRoles.getPrivilegeHierarchy',
	'accessRoles.list',
	'accessRoles.listEmployees',
	'accessRoles.listHistory',
	'accessRoles.update',
	'accountStats.getPayCalendarCoverage',
	'accountStats.getPayRateCoverage',
	'agreedHours.archiveVersion',
	'agreedHours.consent',
	'agreedHours.delete',
	'agreedHours.diffVersions',
	'agreedHours.get',
	'agreedHours.getConfiguration',
	'agreedHours.getConsentRecords',
	'agreedHours.getCurrent',
	'agreedHours.getVersion',
	'agreedHours.listCommonAreas',
	'agreedHours.notify',
	'agreedHours.set',
	'agreedHours.updateMany',
	'aiAssistant.getSettings',
	'areaRates.batchSave',
	'areaRates.get',
	'areas.create',
	'areas.delete',
	'areas.get',
	'areas.list',
	'areas.listByEmployee',
	'areas.listInUse',
	'areas.listTrainedEmployees',
	'areas.update',
	'availability.delete',
	'availability.get',
	'availability.list',
	'business.getDetails',
	'business.updateDetails',
	'businessSettings.get',
	'businessSettings.getTemplate',
	'businessSettings.listRoleIdsWithTwoFactor',
	'businessSettings.listVisibleEmployeeRoles',
	'businessSettings.listVisibleEmployeeRolesWithAdvisor',
	'chat.getEmployeesShiftStatus',
	'compliance.associateLeaveRules',
	'compliance.batchSaveContractConfigs',
	'compliance.batchSavePayRules',
	'compliance.deletePayRule',
	'compliance.exportContractJson',
	'compliance.getContract',
	'compliance.getPayPolicyLatestVersion',
	'compliance.importContractJson',
	'compliance.listAwards',
	'compliance.listCalculationTypes',
	'compliance.listContractEmployees',
	'compliance.listContracts',
	'compliance.listEmployeeRates',
	'compliance.listLeaveRules',
	'compliance.listPayPolicies',
	'compliance.saveContractPayRuleOrder',
	'compliance.unassociateLeaveRule',
	'compliance.unassociatePayRule',
	'compliance.updateContract',
	'compliance.updateContractJson',
	'compliance.updateEmployeeRates',
	'contractLevels.get',
	'contractLevels.listEmployees',
	'contractLevels.saveMany',
	'contractLevels.update',
	'customFields.list',
	'customFields.listByRecordType',
	'embeddedReports.copyWorkbook',
	'embeddedReports.createWorkbook',
	'embeddedReports.deleteWorkbook',
	'embeddedReports.generateEmbedUrl',
	'embeddedReports.list',
	'embeddedReports.listClassicReports',
	'embeddedReports.listHomeFolderWorkbooks',
	'embeddedReports.listSharedWith',
	'embeddedReports.listSharedWithMe',
	'embeddedReports.listUsersByPermission',
	'embeddedReports.removeSharedAccess',
	'embeddedReports.renameWorkbook',
	'embeddedReports.shareWorkbook',
	'employeeAgreements.delete',
	'employeeAgreements.get',
	'employeeAgreements.list',
	'employeeOnboarding.countRemainingPromoUsages',
	'employeeOnboarding.listStatus',
	'employeeOnboarding.listUpdatedBetween',
	'employeeProfiles.get',
	'employeeProfiles.list',
	'employeeProfiles.listByIds',
	'employeeProfiles.listHistory',
	'employeeSentiment.getLocationSummary',
	'employeeSentiment.getLocationWeeklySummary',
	'employeeSentiment.getSettings',
	'employeeSentiment.getSummary',
	'employeeSentiment.getWeeklySummary',
	'employees.create',
	'employees.createMany',
	'employees.get',
	'employees.getStandardDayHours',
	'employees.list',
	'employees.listPreferences',
	'employees.update',
	'employees.updateMany',
	'employees.validateEmails',
	'employmentConditions.get',
	'employmentConditions.list',
	'employmentContracts.create',
	'employmentContracts.delete',
	'employmentContracts.get',
	'employmentContracts.list',
	'employmentContracts.update',
	'files.upload',
	'hr.performOnboardingAction',
	'laborModelRules.copy',
	'laborModelRules.create',
	'laborModelRules.delete',
	'laborModelRules.deleteMany',
	'laborModelRules.list',
	'laborModelRules.listPendingJobs',
	'laborModelRules.run',
	'laborModelRules.update',
	'leave.absences.validate',
	'leave.accruals.previewAgreedHoursRecalculation',
	'leave.auditLog.list',
	'leave.balances.create',
	'leave.balances.get',
	'leave.balances.listForEmployee',
	'leave.concurrentCap.get',
	'leave.config.get',
	'leave.config.update',
	'leave.entitlements.listEmployeesForRule',
	'leave.entitlements.listForEmployee',
	'leave.locationSettings.get',
	'leave.nonWorkingDays.list',
	'leave.payRules.countOvertime',
	'leave.requests.create',
	'leave.requests.delete',
	'leave.requests.get',
	'leave.requests.list',
	'leave.requests.listUpcoming',
	'leave.requests.update',
	'leave.requests.updateExternalId',
	'leave.rules.listToil',
	'locations.fetchSettingValues',
	'locations.fetchSettings',
	'locations.get',
	'locations.list',
	'locations.unarchive',
	'locations.updateAddress',
	'locations.updateBusinessNumber',
	'me.getIncomingShiftOffer',
	'me.listAlsoWorking',
	'me.listPendingSwaps',
	'metrics.delete',
	'metrics.download',
	'metrics.getBudgetStatus',
	'metrics.getRaw',
	'metrics.upsert',
	'metrics.upsertMany',
	'my.leave.list',
	'my.locations.get',
	'my.locations.list',
	'my.rosters.listUpcoming',
	'my.tasks.list',
	'my.timesheets.list',
	'my.unavailability.list',
	'payCalendars.assignEmployees',
	'payCalendars.create',
	'payCalendars.deactivate',
	'payCalendars.get',
	'payCalendars.list',
	'payCalendars.listEmployees',
	'payCalendars.listPayPeriods',
	'payCalendars.searchEmployees',
	'payCalendars.update',
	'payComparison.cancelReports',
	'payComparison.deleteReports',
	'payComparison.downloadReport',
	'payComparison.listEmployees',
	'payComparison.listReports',
	'payComparison.resubmitReports',
	'payComparison.submitReport',
	'payroll.listAwardsLibrary',
	'payrollExportTemplates.create',
	'payrollExportTemplates.delete',
	'payrollExportTemplates.get',
	'payrollExportTemplates.list',
	'payrollExportTemplates.update',
	'people.listCompanies',
	'people.listContracts',
	'permissions.list',
	'permissions.listEmployeesWithPrivilege',
	'permissions.listUsersWithPrivilege',
	'reactions.create',
	'reactions.delete',
	'reports.create',
	'reports.exportScheduleVariance',
	'reports.getUrl',
	'reports.list',
	'resource.address.addComment',
	'resource.address.bulkUpsert',
	'resource.address.create',
	'resource.address.createOrReplace',
	'resource.address.delete',
	'resource.address.deleteComment',
	'resource.address.get',
	'resource.address.getAsOf',
	'resource.address.getFieldInfo',
	'resource.address.list',
	'resource.address.listComments',
	'resource.address.listHistory',
	'resource.address.predict',
	'resource.address.replace',
	'resource.address.search',
	'resource.address.update',
	'resource.category.addComment',
	'resource.category.deleteComment',
	'resource.category.get',
	'resource.category.getAsOf',
	'resource.category.getFieldInfo',
	'resource.category.list',
	'resource.category.listComments',
	'resource.category.listHistory',
	'resource.category.predict',
	'resource.category.search',
	'resource.comment.addComment',
	'resource.comment.deleteComment',
	'resource.comment.get',
	'resource.comment.getAsOf',
	'resource.comment.getFieldInfo',
	'resource.comment.list',
	'resource.comment.listComments',
	'resource.comment.listHistory',
	'resource.comment.predict',
	'resource.comment.search',
	'resource.company.addComment',
	'resource.company.deleteComment',
	'resource.company.get',
	'resource.company.getAsOf',
	'resource.company.getFieldInfo',
	'resource.company.list',
	'resource.company.listComments',
	'resource.company.listHistory',
	'resource.company.predict',
	'resource.company.search',
	'resource.companyPeriod.addComment',
	'resource.companyPeriod.deleteComment',
	'resource.companyPeriod.get',
	'resource.companyPeriod.getAsOf',
	'resource.companyPeriod.getFieldInfo',
	'resource.companyPeriod.list',
	'resource.companyPeriod.listComments',
	'resource.companyPeriod.listHistory',
	'resource.companyPeriod.predict',
	'resource.companyPeriod.search',
	'resource.contact.addComment',
	'resource.contact.bulkUpsert',
	'resource.contact.create',
	'resource.contact.createOrReplace',
	'resource.contact.delete',
	'resource.contact.deleteComment',
	'resource.contact.get',
	'resource.contact.getAsOf',
	'resource.contact.getFieldInfo',
	'resource.contact.list',
	'resource.contact.listComments',
	'resource.contact.listHistory',
	'resource.contact.predict',
	'resource.contact.replace',
	'resource.contact.search',
	'resource.contact.update',
	'resource.country.addComment',
	'resource.country.deleteComment',
	'resource.country.get',
	'resource.country.getAsOf',
	'resource.country.getFieldInfo',
	'resource.country.list',
	'resource.country.listComments',
	'resource.country.listHistory',
	'resource.country.predict',
	'resource.country.search',
	'resource.customAppData.addComment',
	'resource.customAppData.deleteComment',
	'resource.customAppData.get',
	'resource.customAppData.getAsOf',
	'resource.customAppData.getFieldInfo',
	'resource.customAppData.list',
	'resource.customAppData.listComments',
	'resource.customAppData.listHistory',
	'resource.customAppData.predict',
	'resource.customAppData.search',
	'resource.customField.addComment',
	'resource.customField.bulkUpsert',
	'resource.customField.create',
	'resource.customField.createOrReplace',
	'resource.customField.delete',
	'resource.customField.deleteComment',
	'resource.customField.get',
	'resource.customField.getAsOf',
	'resource.customField.getFieldInfo',
	'resource.customField.list',
	'resource.customField.listComments',
	'resource.customField.listHistory',
	'resource.customField.predict',
	'resource.customField.replace',
	'resource.customField.search',
	'resource.customField.update',
	'resource.customFieldData.addComment',
	'resource.customFieldData.bulkUpsert',
	'resource.customFieldData.create',
	'resource.customFieldData.createOrReplace',
	'resource.customFieldData.delete',
	'resource.customFieldData.deleteComment',
	'resource.customFieldData.get',
	'resource.customFieldData.getAsOf',
	'resource.customFieldData.getFieldInfo',
	'resource.customFieldData.list',
	'resource.customFieldData.listComments',
	'resource.customFieldData.listHistory',
	'resource.customFieldData.predict',
	'resource.customFieldData.replace',
	'resource.customFieldData.search',
	'resource.customFieldData.update',
	'resource.employee.addComment',
	'resource.employee.bulkUpsert',
	'resource.employee.create',
	'resource.employee.createOrReplace',
	'resource.employee.delete',
	'resource.employee.deleteComment',
	'resource.employee.get',
	'resource.employee.getAsOf',
	'resource.employee.getFieldInfo',
	'resource.employee.list',
	'resource.employee.listComments',
	'resource.employee.listHistory',
	'resource.employee.predict',
	'resource.employee.replace',
	'resource.employee.search',
	'resource.employee.update',
	'resource.employeeAgreement.addComment',
	'resource.employeeAgreement.bulkUpsert',
	'resource.employeeAgreement.create',
	'resource.employeeAgreement.createOrReplace',
	'resource.employeeAgreement.delete',
	'resource.employeeAgreement.deleteComment',
	'resource.employeeAgreement.get',
	'resource.employeeAgreement.getAsOf',
	'resource.employeeAgreement.getFieldInfo',
	'resource.employeeAgreement.list',
	'resource.employeeAgreement.listComments',
	'resource.employeeAgreement.listHistory',
	'resource.employeeAgreement.predict',
	'resource.employeeAgreement.replace',
	'resource.employeeAgreement.search',
	'resource.employeeAgreement.update',
	'resource.employeeAgreementAreaRate.addComment',
	'resource.employeeAgreementAreaRate.deleteComment',
	'resource.employeeAgreementAreaRate.get',
	'resource.employeeAgreementAreaRate.getAsOf',
	'resource.employeeAgreementAreaRate.getFieldInfo',
	'resource.employeeAgreementAreaRate.list',
	'resource.employeeAgreementAreaRate.listComments',
	'resource.employeeAgreementAreaRate.listHistory',
	'resource.employeeAgreementAreaRate.predict',
	'resource.employeeAgreementAreaRate.search',
	'resource.employeeAgreementHistory.addComment',
	'resource.employeeAgreementHistory.deleteComment',
	'resource.employeeAgreementHistory.get',
	'resource.employeeAgreementHistory.getAsOf',
	'resource.employeeAgreementHistory.getFieldInfo',
	'resource.employeeAgreementHistory.list',
	'resource.employeeAgreementHistory.listComments',
	'resource.employeeAgreementHistory.listHistory',
	'resource.employeeAgreementHistory.predict',
	'resource.employeeAgreementHistory.search',
	'resource.employeeAppraisal.addComment',
	'resource.employeeAppraisal.bulkUpsert',
	'resource.employeeAppraisal.create',
	'resource.employeeAppraisal.createOrReplace',
	'resource.employeeAppraisal.delete',
	'resource.employeeAppraisal.deleteComment',
	'resource.employeeAppraisal.get',
	'resource.employeeAppraisal.getAsOf',
	'resource.employeeAppraisal.getFieldInfo',
	'resource.employeeAppraisal.list',
	'resource.employeeAppraisal.listComments',
	'resource.employeeAppraisal.listHistory',
	'resource.employeeAppraisal.predict',
	'resource.employeeAppraisal.replace',
	'resource.employeeAppraisal.search',
	'resource.employeeAppraisal.update',
	'resource.employeeAvailability.addComment',
	'resource.employeeAvailability.bulkUpsert',
	'resource.employeeAvailability.create',
	'resource.employeeAvailability.createOrReplace',
	'resource.employeeAvailability.delete',
	'resource.employeeAvailability.deleteComment',
	'resource.employeeAvailability.get',
	'resource.employeeAvailability.getAsOf',
	'resource.employeeAvailability.getFieldInfo',
	'resource.employeeAvailability.list',
	'resource.employeeAvailability.listComments',
	'resource.employeeAvailability.listHistory',
	'resource.employeeAvailability.predict',
	'resource.employeeAvailability.replace',
	'resource.employeeAvailability.search',
	'resource.employeeAvailability.update',
	'resource.employeeContractedHours.addComment',
	'resource.employeeContractedHours.bulkUpsert',
	'resource.employeeContractedHours.create',
	'resource.employeeContractedHours.createOrReplace',
	'resource.employeeContractedHours.delete',
	'resource.employeeContractedHours.deleteComment',
	'resource.employeeContractedHours.get',
	'resource.employeeContractedHours.getAsOf',
	'resource.employeeContractedHours.getFieldInfo',
	'resource.employeeContractedHours.list',
	'resource.employeeContractedHours.listComments',
	'resource.employeeContractedHours.listHistory',
	'resource.employeeContractedHours.predict',
	'resource.employeeContractedHours.replace',
	'resource.employeeContractedHours.search',
	'resource.employeeContractedHours.update',
	'resource.employeeContractedHoursShift.addComment',
	'resource.employeeContractedHoursShift.bulkUpsert',
	'resource.employeeContractedHoursShift.create',
	'resource.employeeContractedHoursShift.createOrReplace',
	'resource.employeeContractedHoursShift.delete',
	'resource.employeeContractedHoursShift.deleteComment',
	'resource.employeeContractedHoursShift.get',
	'resource.employeeContractedHoursShift.getAsOf',
	'resource.employeeContractedHoursShift.getFieldInfo',
	'resource.employeeContractedHoursShift.list',
	'resource.employeeContractedHoursShift.listComments',
	'resource.employeeContractedHoursShift.listHistory',
	'resource.employeeContractedHoursShift.predict',
	'resource.employeeContractedHoursShift.replace',
	'resource.employeeContractedHoursShift.search',
	'resource.employeeContractedHoursShift.update',
	'resource.employeeHistory.addComment',
	'resource.employeeHistory.deleteComment',
	'resource.employeeHistory.get',
	'resource.employeeHistory.getAsOf',
	'resource.employeeHistory.getFieldInfo',
	'resource.employeeHistory.list',
	'resource.employeeHistory.listComments',
	'resource.employeeHistory.listHistory',
	'resource.employeeHistory.predict',
	'resource.employeeHistory.search',
	'resource.employeePaycycle.addComment',
	'resource.employeePaycycle.deleteComment',
	'resource.employeePaycycle.get',
	'resource.employeePaycycle.getAsOf',
	'resource.employeePaycycle.getFieldInfo',
	'resource.employeePaycycle.list',
	'resource.employeePaycycle.listComments',
	'resource.employeePaycycle.listHistory',
	'resource.employeePaycycle.predict',
	'resource.employeePaycycle.search',
	'resource.employeePaycycleReturn.addComment',
	'resource.employeePaycycleReturn.bulkUpsert',
	'resource.employeePaycycleReturn.create',
	'resource.employeePaycycleReturn.createOrReplace',
	'resource.employeePaycycleReturn.delete',
	'resource.employeePaycycleReturn.deleteComment',
	'resource.employeePaycycleReturn.get',
	'resource.employeePaycycleReturn.getAsOf',
	'resource.employeePaycycleReturn.getFieldInfo',
	'resource.employeePaycycleReturn.list',
	'resource.employeePaycycleReturn.listComments',
	'resource.employeePaycycleReturn.listHistory',
	'resource.employeePaycycleReturn.predict',
	'resource.employeePaycycleReturn.replace',
	'resource.employeePaycycleReturn.search',
	'resource.employeePaycycleReturn.update',
	'resource.employeeRole.addComment',
	'resource.employeeRole.deleteComment',
	'resource.employeeRole.get',
	'resource.employeeRole.getAsOf',
	'resource.employeeRole.getFieldInfo',
	'resource.employeeRole.list',
	'resource.employeeRole.listComments',
	'resource.employeeRole.listHistory',
	'resource.employeeRole.predict',
	'resource.employeeRole.search',
	'resource.employeeSalaryOpunitCosting.addComment',
	'resource.employeeSalaryOpunitCosting.bulkUpsert',
	'resource.employeeSalaryOpunitCosting.create',
	'resource.employeeSalaryOpunitCosting.createOrReplace',
	'resource.employeeSalaryOpunitCosting.delete',
	'resource.employeeSalaryOpunitCosting.deleteComment',
	'resource.employeeSalaryOpunitCosting.get',
	'resource.employeeSalaryOpunitCosting.getAsOf',
	'resource.employeeSalaryOpunitCosting.getFieldInfo',
	'resource.employeeSalaryOpunitCosting.list',
	'resource.employeeSalaryOpunitCosting.listComments',
	'resource.employeeSalaryOpunitCosting.listHistory',
	'resource.employeeSalaryOpunitCosting.predict',
	'resource.employeeSalaryOpunitCosting.replace',
	'resource.employeeSalaryOpunitCosting.search',
	'resource.employeeSalaryOpunitCosting.update',
	'resource.employeeWorkplace.addComment',
	'resource.employeeWorkplace.bulkUpsert',
	'resource.employeeWorkplace.create',
	'resource.employeeWorkplace.createOrReplace',
	'resource.employeeWorkplace.delete',
	'resource.employeeWorkplace.deleteComment',
	'resource.employeeWorkplace.get',
	'resource.employeeWorkplace.getAsOf',
	'resource.employeeWorkplace.getFieldInfo',
	'resource.employeeWorkplace.list',
	'resource.employeeWorkplace.listComments',
	'resource.employeeWorkplace.listHistory',
	'resource.employeeWorkplace.predict',
	'resource.employeeWorkplace.replace',
	'resource.employeeWorkplace.search',
	'resource.employeeWorkplace.update',
	'resource.employmentCondition.addComment',
	'resource.employmentCondition.deleteComment',
	'resource.employmentCondition.get',
	'resource.employmentCondition.getAsOf',
	'resource.employmentCondition.getFieldInfo',
	'resource.employmentCondition.list',
	'resource.employmentCondition.listComments',
	'resource.employmentCondition.listHistory',
	'resource.employmentCondition.predict',
	'resource.employmentCondition.search',
	'resource.employmentContract.addComment',
	'resource.employmentContract.bulkUpsert',
	'resource.employmentContract.create',
	'resource.employmentContract.createOrReplace',
	'resource.employmentContract.delete',
	'resource.employmentContract.deleteComment',
	'resource.employmentContract.get',
	'resource.employmentContract.getAsOf',
	'resource.employmentContract.getFieldInfo',
	'resource.employmentContract.list',
	'resource.employmentContract.listComments',
	'resource.employmentContract.listHistory',
	'resource.employmentContract.predict',
	'resource.employmentContract.replace',
	'resource.employmentContract.search',
	'resource.employmentContract.update',
	'resource.employmentContractConfig.addComment',
	'resource.employmentContractConfig.deleteComment',
	'resource.employmentContractConfig.get',
	'resource.employmentContractConfig.getAsOf',
	'resource.employmentContractConfig.getFieldInfo',
	'resource.employmentContractConfig.list',
	'resource.employmentContractConfig.listComments',
	'resource.employmentContractConfig.listHistory',
	'resource.employmentContractConfig.predict',
	'resource.employmentContractConfig.search',
	'resource.employmentContractLeaveRules.addComment',
	'resource.employmentContractLeaveRules.bulkUpsert',
	'resource.employmentContractLeaveRules.create',
	'resource.employmentContractLeaveRules.createOrReplace',
	'resource.employmentContractLeaveRules.delete',
	'resource.employmentContractLeaveRules.deleteComment',
	'resource.employmentContractLeaveRules.get',
	'resource.employmentContractLeaveRules.getAsOf',
	'resource.employmentContractLeaveRules.getFieldInfo',
	'resource.employmentContractLeaveRules.list',
	'resource.employmentContractLeaveRules.listComments',
	'resource.employmentContractLeaveRules.listHistory',
	'resource.employmentContractLeaveRules.predict',
	'resource.employmentContractLeaveRules.replace',
	'resource.employmentContractLeaveRules.search',
	'resource.employmentContractLeaveRules.update',
	'resource.event.addComment',
	'resource.event.bulkUpsert',
	'resource.event.create',
	'resource.event.createOrReplace',
	'resource.event.delete',
	'resource.event.deleteComment',
	'resource.event.get',
	'resource.event.getAsOf',
	'resource.event.getFieldInfo',
	'resource.event.list',
	'resource.event.listComments',
	'resource.event.listHistory',
	'resource.event.predict',
	'resource.event.replace',
	'resource.event.search',
	'resource.event.update',
	'resource.geo.addComment',
	'resource.geo.deleteComment',
	'resource.geo.get',
	'resource.geo.getAsOf',
	'resource.geo.getFieldInfo',
	'resource.geo.list',
	'resource.geo.listComments',
	'resource.geo.listHistory',
	'resource.geo.predict',
	'resource.geo.search',
	'resource.journal.addComment',
	'resource.journal.bulkUpsert',
	'resource.journal.create',
	'resource.journal.createOrReplace',
	'resource.journal.delete',
	'resource.journal.deleteComment',
	'resource.journal.get',
	'resource.journal.getAsOf',
	'resource.journal.getFieldInfo',
	'resource.journal.list',
	'resource.journal.listComments',
	'resource.journal.listHistory',
	'resource.journal.predict',
	'resource.journal.replace',
	'resource.journal.search',
	'resource.journal.update',
	'resource.kiosk.addComment',
	'resource.kiosk.deleteComment',
	'resource.kiosk.get',
	'resource.kiosk.getAsOf',
	'resource.kiosk.getFieldInfo',
	'resource.kiosk.list',
	'resource.kiosk.listComments',
	'resource.kiosk.listHistory',
	'resource.kiosk.predict',
	'resource.kiosk.search',
	'resource.leave.addComment',
	'resource.leave.bulkUpsert',
	'resource.leave.create',
	'resource.leave.createOrReplace',
	'resource.leave.delete',
	'resource.leave.deleteComment',
	'resource.leave.get',
	'resource.leave.getAsOf',
	'resource.leave.getFieldInfo',
	'resource.leave.list',
	'resource.leave.listComments',
	'resource.leave.listHistory',
	'resource.leave.predict',
	'resource.leave.replace',
	'resource.leave.search',
	'resource.leave.update',
	'resource.leaveAccrual.addComment',
	'resource.leaveAccrual.bulkUpsert',
	'resource.leaveAccrual.create',
	'resource.leaveAccrual.createOrReplace',
	'resource.leaveAccrual.delete',
	'resource.leaveAccrual.deleteComment',
	'resource.leaveAccrual.get',
	'resource.leaveAccrual.getAsOf',
	'resource.leaveAccrual.getFieldInfo',
	'resource.leaveAccrual.list',
	'resource.leaveAccrual.listComments',
	'resource.leaveAccrual.listHistory',
	'resource.leaveAccrual.predict',
	'resource.leaveAccrual.replace',
	'resource.leaveAccrual.search',
	'resource.leaveAccrual.update',
	'resource.leavePayLine.addComment',
	'resource.leavePayLine.bulkUpsert',
	'resource.leavePayLine.create',
	'resource.leavePayLine.createOrReplace',
	'resource.leavePayLine.delete',
	'resource.leavePayLine.deleteComment',
	'resource.leavePayLine.get',
	'resource.leavePayLine.getAsOf',
	'resource.leavePayLine.getFieldInfo',
	'resource.leavePayLine.list',
	'resource.leavePayLine.listComments',
	'resource.leavePayLine.listHistory',
	'resource.leavePayLine.predict',
	'resource.leavePayLine.replace',
	'resource.leavePayLine.search',
	'resource.leavePayLine.update',
	'resource.leaveRules.addComment',
	'resource.leaveRules.bulkUpsert',
	'resource.leaveRules.create',
	'resource.leaveRules.createOrReplace',
	'resource.leaveRules.delete',
	'resource.leaveRules.deleteComment',
	'resource.leaveRules.get',
	'resource.leaveRules.getAsOf',
	'resource.leaveRules.getFieldInfo',
	'resource.leaveRules.list',
	'resource.leaveRules.listComments',
	'resource.leaveRules.listHistory',
	'resource.leaveRules.predict',
	'resource.leaveRules.replace',
	'resource.leaveRules.search',
	'resource.leaveRules.update',
	'resource.memo.addComment',
	'resource.memo.deleteComment',
	'resource.memo.get',
	'resource.memo.getAsOf',
	'resource.memo.getFieldInfo',
	'resource.memo.list',
	'resource.memo.listComments',
	'resource.memo.listHistory',
	'resource.memo.predict',
	'resource.memo.search',
	'resource.operationalUnit.addComment',
	'resource.operationalUnit.bulkUpsert',
	'resource.operationalUnit.create',
	'resource.operationalUnit.createOrReplace',
	'resource.operationalUnit.delete',
	'resource.operationalUnit.deleteComment',
	'resource.operationalUnit.get',
	'resource.operationalUnit.getAsOf',
	'resource.operationalUnit.getFieldInfo',
	'resource.operationalUnit.list',
	'resource.operationalUnit.listComments',
	'resource.operationalUnit.listHistory',
	'resource.operationalUnit.predict',
	'resource.operationalUnit.replace',
	'resource.operationalUnit.search',
	'resource.operationalUnit.update',
	'resource.payPeriod.addComment',
	'resource.payPeriod.deleteComment',
	'resource.payPeriod.get',
	'resource.payPeriod.getAsOf',
	'resource.payPeriod.getFieldInfo',
	'resource.payPeriod.list',
	'resource.payPeriod.listComments',
	'resource.payPeriod.listHistory',
	'resource.payPeriod.predict',
	'resource.payPeriod.search',
	'resource.payRules.addComment',
	'resource.payRules.bulkUpsert',
	'resource.payRules.create',
	'resource.payRules.createOrReplace',
	'resource.payRules.delete',
	'resource.payRules.deleteComment',
	'resource.payRules.get',
	'resource.payRules.getAsOf',
	'resource.payRules.getFieldInfo',
	'resource.payRules.list',
	'resource.payRules.listComments',
	'resource.payRules.listHistory',
	'resource.payRules.predict',
	'resource.payRules.replace',
	'resource.payRules.search',
	'resource.payRules.update',
	'resource.publicHoliday.addComment',
	'resource.publicHoliday.bulkUpsert',
	'resource.publicHoliday.create',
	'resource.publicHoliday.createOrReplace',
	'resource.publicHoliday.delete',
	'resource.publicHoliday.deleteComment',
	'resource.publicHoliday.get',
	'resource.publicHoliday.getAsOf',
	'resource.publicHoliday.getFieldInfo',
	'resource.publicHoliday.list',
	'resource.publicHoliday.listComments',
	'resource.publicHoliday.listHistory',
	'resource.publicHoliday.predict',
	'resource.publicHoliday.replace',
	'resource.publicHoliday.search',
	'resource.publicHoliday.update',
	'resource.roster.addComment',
	'resource.roster.bulkUpsert',
	'resource.roster.create',
	'resource.roster.createOrReplace',
	'resource.roster.delete',
	'resource.roster.deleteComment',
	'resource.roster.get',
	'resource.roster.getAsOf',
	'resource.roster.getFieldInfo',
	'resource.roster.list',
	'resource.roster.listComments',
	'resource.roster.listHistory',
	'resource.roster.predict',
	'resource.roster.replace',
	'resource.roster.search',
	'resource.roster.update',
	'resource.rosterOpen.addComment',
	'resource.rosterOpen.deleteComment',
	'resource.rosterOpen.get',
	'resource.rosterOpen.getAsOf',
	'resource.rosterOpen.getFieldInfo',
	'resource.rosterOpen.list',
	'resource.rosterOpen.listComments',
	'resource.rosterOpen.listHistory',
	'resource.rosterOpen.predict',
	'resource.rosterOpen.search',
	'resource.rosterSwap.addComment',
	'resource.rosterSwap.deleteComment',
	'resource.rosterSwap.get',
	'resource.rosterSwap.getAsOf',
	'resource.rosterSwap.getFieldInfo',
	'resource.rosterSwap.list',
	'resource.rosterSwap.listComments',
	'resource.rosterSwap.listHistory',
	'resource.rosterSwap.predict',
	'resource.rosterSwap.search',
	'resource.rosterTemplate.addComment',
	'resource.rosterTemplate.bulkUpsert',
	'resource.rosterTemplate.create',
	'resource.rosterTemplate.createOrReplace',
	'resource.rosterTemplate.delete',
	'resource.rosterTemplate.deleteComment',
	'resource.rosterTemplate.get',
	'resource.rosterTemplate.getAsOf',
	'resource.rosterTemplate.getFieldInfo',
	'resource.rosterTemplate.list',
	'resource.rosterTemplate.listComments',
	'resource.rosterTemplate.listHistory',
	'resource.rosterTemplate.predict',
	'resource.rosterTemplate.replace',
	'resource.rosterTemplate.search',
	'resource.rosterTemplate.update',
	'resource.salesData.addComment',
	'resource.salesData.bulkUpsert',
	'resource.salesData.create',
	'resource.salesData.createOrReplace',
	'resource.salesData.delete',
	'resource.salesData.deleteComment',
	'resource.salesData.get',
	'resource.salesData.getAsOf',
	'resource.salesData.getFieldInfo',
	'resource.salesData.list',
	'resource.salesData.listComments',
	'resource.salesData.listHistory',
	'resource.salesData.predict',
	'resource.salesData.replace',
	'resource.salesData.search',
	'resource.salesData.update',
	'resource.schedule.addComment',
	'resource.schedule.bulkUpsert',
	'resource.schedule.create',
	'resource.schedule.createOrReplace',
	'resource.schedule.delete',
	'resource.schedule.deleteComment',
	'resource.schedule.get',
	'resource.schedule.getAsOf',
	'resource.schedule.getFieldInfo',
	'resource.schedule.list',
	'resource.schedule.listComments',
	'resource.schedule.listHistory',
	'resource.schedule.predict',
	'resource.schedule.replace',
	'resource.schedule.search',
	'resource.schedule.update',
	'resource.session.addComment',
	'resource.session.deleteComment',
	'resource.session.get',
	'resource.session.getAsOf',
	'resource.session.getFieldInfo',
	'resource.session.list',
	'resource.session.listComments',
	'resource.session.listHistory',
	'resource.session.predict',
	'resource.session.search',
	'resource.shiftTemplate.addComment',
	'resource.shiftTemplate.bulkUpsert',
	'resource.shiftTemplate.create',
	'resource.shiftTemplate.createOrReplace',
	'resource.shiftTemplate.delete',
	'resource.shiftTemplate.deleteComment',
	'resource.shiftTemplate.get',
	'resource.shiftTemplate.getAsOf',
	'resource.shiftTemplate.getFieldInfo',
	'resource.shiftTemplate.list',
	'resource.shiftTemplate.listComments',
	'resource.shiftTemplate.listHistory',
	'resource.shiftTemplate.predict',
	'resource.shiftTemplate.replace',
	'resource.shiftTemplate.search',
	'resource.shiftTemplate.update',
	'resource.smsLog.addComment',
	'resource.smsLog.deleteComment',
	'resource.smsLog.get',
	'resource.smsLog.getAsOf',
	'resource.smsLog.getFieldInfo',
	'resource.smsLog.list',
	'resource.smsLog.listComments',
	'resource.smsLog.listHistory',
	'resource.smsLog.predict',
	'resource.smsLog.search',
	'resource.state.addComment',
	'resource.state.deleteComment',
	'resource.state.get',
	'resource.state.getAsOf',
	'resource.state.getFieldInfo',
	'resource.state.list',
	'resource.state.listComments',
	'resource.state.listHistory',
	'resource.state.predict',
	'resource.state.search',
	'resource.stressProfile.addComment',
	'resource.stressProfile.bulkUpsert',
	'resource.stressProfile.create',
	'resource.stressProfile.createOrReplace',
	'resource.stressProfile.delete',
	'resource.stressProfile.deleteComment',
	'resource.stressProfile.get',
	'resource.stressProfile.getAsOf',
	'resource.stressProfile.getFieldInfo',
	'resource.stressProfile.list',
	'resource.stressProfile.listComments',
	'resource.stressProfile.listHistory',
	'resource.stressProfile.predict',
	'resource.stressProfile.replace',
	'resource.stressProfile.search',
	'resource.stressProfile.update',
	'resource.systemUsageBalance.addComment',
	'resource.systemUsageBalance.deleteComment',
	'resource.systemUsageBalance.get',
	'resource.systemUsageBalance.getAsOf',
	'resource.systemUsageBalance.getFieldInfo',
	'resource.systemUsageBalance.list',
	'resource.systemUsageBalance.listComments',
	'resource.systemUsageBalance.listHistory',
	'resource.systemUsageBalance.predict',
	'resource.systemUsageBalance.search',
	'resource.systemUsageTracking.addComment',
	'resource.systemUsageTracking.deleteComment',
	'resource.systemUsageTracking.get',
	'resource.systemUsageTracking.getAsOf',
	'resource.systemUsageTracking.getFieldInfo',
	'resource.systemUsageTracking.list',
	'resource.systemUsageTracking.listComments',
	'resource.systemUsageTracking.listHistory',
	'resource.systemUsageTracking.predict',
	'resource.systemUsageTracking.search',
	'resource.task.addComment',
	'resource.task.bulkUpsert',
	'resource.task.create',
	'resource.task.createOrReplace',
	'resource.task.delete',
	'resource.task.deleteComment',
	'resource.task.get',
	'resource.task.getAsOf',
	'resource.task.getFieldInfo',
	'resource.task.list',
	'resource.task.listComments',
	'resource.task.listHistory',
	'resource.task.predict',
	'resource.task.replace',
	'resource.task.search',
	'resource.task.update',
	'resource.taskGroup.addComment',
	'resource.taskGroup.bulkUpsert',
	'resource.taskGroup.create',
	'resource.taskGroup.createOrReplace',
	'resource.taskGroup.delete',
	'resource.taskGroup.deleteComment',
	'resource.taskGroup.get',
	'resource.taskGroup.getAsOf',
	'resource.taskGroup.getFieldInfo',
	'resource.taskGroup.list',
	'resource.taskGroup.listComments',
	'resource.taskGroup.listHistory',
	'resource.taskGroup.predict',
	'resource.taskGroup.replace',
	'resource.taskGroup.search',
	'resource.taskGroup.update',
	'resource.taskGroupSetup.addComment',
	'resource.taskGroupSetup.bulkUpsert',
	'resource.taskGroupSetup.create',
	'resource.taskGroupSetup.createOrReplace',
	'resource.taskGroupSetup.delete',
	'resource.taskGroupSetup.deleteComment',
	'resource.taskGroupSetup.get',
	'resource.taskGroupSetup.getAsOf',
	'resource.taskGroupSetup.getFieldInfo',
	'resource.taskGroupSetup.list',
	'resource.taskGroupSetup.listComments',
	'resource.taskGroupSetup.listHistory',
	'resource.taskGroupSetup.predict',
	'resource.taskGroupSetup.replace',
	'resource.taskGroupSetup.search',
	'resource.taskGroupSetup.update',
	'resource.taskOpunitConfig.addComment',
	'resource.taskOpunitConfig.deleteComment',
	'resource.taskOpunitConfig.get',
	'resource.taskOpunitConfig.getAsOf',
	'resource.taskOpunitConfig.getFieldInfo',
	'resource.taskOpunitConfig.list',
	'resource.taskOpunitConfig.listComments',
	'resource.taskOpunitConfig.listHistory',
	'resource.taskOpunitConfig.predict',
	'resource.taskOpunitConfig.search',
	'resource.taskSetup.addComment',
	'resource.taskSetup.bulkUpsert',
	'resource.taskSetup.create',
	'resource.taskSetup.createOrReplace',
	'resource.taskSetup.delete',
	'resource.taskSetup.deleteComment',
	'resource.taskSetup.get',
	'resource.taskSetup.getAsOf',
	'resource.taskSetup.getFieldInfo',
	'resource.taskSetup.list',
	'resource.taskSetup.listComments',
	'resource.taskSetup.listHistory',
	'resource.taskSetup.predict',
	'resource.taskSetup.replace',
	'resource.taskSetup.search',
	'resource.taskSetup.update',
	'resource.team.addComment',
	'resource.team.bulkUpsert',
	'resource.team.create',
	'resource.team.createOrReplace',
	'resource.team.delete',
	'resource.team.deleteComment',
	'resource.team.get',
	'resource.team.getAsOf',
	'resource.team.getFieldInfo',
	'resource.team.list',
	'resource.team.listComments',
	'resource.team.listHistory',
	'resource.team.predict',
	'resource.team.replace',
	'resource.team.search',
	'resource.team.update',
	'resource.timesheet.addComment',
	'resource.timesheet.bulkUpsert',
	'resource.timesheet.create',
	'resource.timesheet.createOrReplace',
	'resource.timesheet.delete',
	'resource.timesheet.deleteComment',
	'resource.timesheet.get',
	'resource.timesheet.getAsOf',
	'resource.timesheet.getFieldInfo',
	'resource.timesheet.list',
	'resource.timesheet.listComments',
	'resource.timesheet.listHistory',
	'resource.timesheet.predict',
	'resource.timesheet.replace',
	'resource.timesheet.search',
	'resource.timesheet.update',
	'resource.timesheetExport.addComment',
	'resource.timesheetExport.deleteComment',
	'resource.timesheetExport.get',
	'resource.timesheetExport.getAsOf',
	'resource.timesheetExport.getFieldInfo',
	'resource.timesheetExport.list',
	'resource.timesheetExport.listComments',
	'resource.timesheetExport.listHistory',
	'resource.timesheetExport.predict',
	'resource.timesheetExport.search',
	'resource.timesheetPayForecast.addComment',
	'resource.timesheetPayForecast.bulkUpsert',
	'resource.timesheetPayForecast.create',
	'resource.timesheetPayForecast.createOrReplace',
	'resource.timesheetPayForecast.delete',
	'resource.timesheetPayForecast.deleteComment',
	'resource.timesheetPayForecast.get',
	'resource.timesheetPayForecast.getAsOf',
	'resource.timesheetPayForecast.getFieldInfo',
	'resource.timesheetPayForecast.list',
	'resource.timesheetPayForecast.listComments',
	'resource.timesheetPayForecast.listHistory',
	'resource.timesheetPayForecast.predict',
	'resource.timesheetPayForecast.replace',
	'resource.timesheetPayForecast.search',
	'resource.timesheetPayForecast.update',
	'resource.timesheetPayReturn.addComment',
	'resource.timesheetPayReturn.bulkUpsert',
	'resource.timesheetPayReturn.create',
	'resource.timesheetPayReturn.createOrReplace',
	'resource.timesheetPayReturn.delete',
	'resource.timesheetPayReturn.deleteComment',
	'resource.timesheetPayReturn.get',
	'resource.timesheetPayReturn.getAsOf',
	'resource.timesheetPayReturn.getFieldInfo',
	'resource.timesheetPayReturn.list',
	'resource.timesheetPayReturn.listComments',
	'resource.timesheetPayReturn.listHistory',
	'resource.timesheetPayReturn.predict',
	'resource.timesheetPayReturn.replace',
	'resource.timesheetPayReturn.search',
	'resource.timesheetPayReturn.update',
	'resource.timesheetPayReturnDetail.addComment',
	'resource.timesheetPayReturnDetail.deleteComment',
	'resource.timesheetPayReturnDetail.get',
	'resource.timesheetPayReturnDetail.getAsOf',
	'resource.timesheetPayReturnDetail.getFieldInfo',
	'resource.timesheetPayReturnDetail.list',
	'resource.timesheetPayReturnDetail.listComments',
	'resource.timesheetPayReturnDetail.listHistory',
	'resource.timesheetPayReturnDetail.predict',
	'resource.timesheetPayReturnDetail.search',
	'resource.trainingModule.addComment',
	'resource.trainingModule.bulkUpsert',
	'resource.trainingModule.create',
	'resource.trainingModule.createOrReplace',
	'resource.trainingModule.delete',
	'resource.trainingModule.deleteComment',
	'resource.trainingModule.get',
	'resource.trainingModule.getAsOf',
	'resource.trainingModule.getFieldInfo',
	'resource.trainingModule.list',
	'resource.trainingModule.listComments',
	'resource.trainingModule.listHistory',
	'resource.trainingModule.predict',
	'resource.trainingModule.replace',
	'resource.trainingModule.search',
	'resource.trainingModule.update',
	'resource.trainingRecord.addComment',
	'resource.trainingRecord.bulkUpsert',
	'resource.trainingRecord.create',
	'resource.trainingRecord.createOrReplace',
	'resource.trainingRecord.delete',
	'resource.trainingRecord.deleteComment',
	'resource.trainingRecord.get',
	'resource.trainingRecord.getAsOf',
	'resource.trainingRecord.getFieldInfo',
	'resource.trainingRecord.list',
	'resource.trainingRecord.listComments',
	'resource.trainingRecord.listHistory',
	'resource.trainingRecord.predict',
	'resource.trainingRecord.replace',
	'resource.trainingRecord.search',
	'resource.trainingRecord.update',
	'resource.webhook.addComment',
	'resource.webhook.bulkUpsert',
	'resource.webhook.create',
	'resource.webhook.createOrReplace',
	'resource.webhook.delete',
	'resource.webhook.deleteComment',
	'resource.webhook.get',
	'resource.webhook.getAsOf',
	'resource.webhook.getFieldInfo',
	'resource.webhook.list',
	'resource.webhook.listComments',
	'resource.webhook.listHistory',
	'resource.webhook.predict',
	'resource.webhook.replace',
	'resource.webhook.search',
	'resource.webhook.update',
	'schedule.getFilters',
	'scheduleAgent.listLate',
	'scheduleAgent.upsertShifts',
	'scheduleTemplates.create',
	'scheduleTemplates.deleteMany',
	'scheduleTemplates.load',
	'sessions.listHistory',
	'shifts.approveBids',
	'shifts.autoBuild',
	'shifts.autoFill',
	'shifts.cancelOffers',
	'shifts.checkConsent',
	'shifts.confirmSwap',
	'shifts.copy',
	'shifts.create',
	'shifts.createConsents',
	'shifts.declineBids',
	'shifts.declineSwap',
	'shifts.delete',
	'shifts.deleteMatching',
	'shifts.deleteOpenInvitations',
	'shifts.get',
	'shifts.getBidsStatusCounts',
	'shifts.getCopyStatus',
	'shifts.getDefaults',
	'shifts.getManyDefaults',
	'shifts.getOpenStatusCounts',
	'shifts.getPendingSwap',
	'shifts.getPermissions',
	'shifts.getPublishStatus',
	'shifts.link',
	'shifts.list',
	'shifts.listAggregated',
	'shifts.listHistory',
	'shifts.listLog',
	'shifts.listOpen',
	'shifts.listOpenInvitations',
	'shifts.listOpenPendingApproval',
	'shifts.listRosters',
	'shifts.listSwapsPendingApproval',
	'shifts.notifyOffers',
	'shifts.patchMany',
	'shifts.previewPublish',
	'shifts.publish',
	'shifts.recommendSwap',
	'shifts.resave',
	'shifts.resumePublish',
	'shifts.searchMine',
	'shifts.split',
	'shifts.suggestEmployees',
	'shifts.update',
	'shifts.updateMany',
	'shifts.updateOpenShiftStatus',
	'shifts.upsertMany',
	'shifts.validate',
	'subscription.get',
	'subscription.listAddOns',
	'subscription.updateAddOns',
	'supervise.employees.addLocation',
	'supervise.employees.delete',
	'supervise.employees.get',
	'supervise.employees.getShiftInfo',
	'supervise.employees.invite',
	'supervise.employees.list',
	'supervise.employees.reactivate',
	'supervise.employees.removeLocation',
	'supervise.employees.setAwardFromLibrary',
	'supervise.employees.terminate',
	'supervise.employees.update',
	'supervise.leave.listForEmployee',
	'supervise.rosters.getRecommendations',
	'supervise.rosters.listRecent',
	'supervise.timesheets.end',
	'supervise.timesheets.getDetails',
	'supervise.timesheets.pause',
	'supervise.timesheets.start',
	'supervise.unavailability.listForEmployee',
	'time.get',
	'time.getForLocation',
	'timesheetApproval.addComment',
	'timesheetApproval.approve',
	'timesheetApproval.approveMany',
	'timesheetApproval.approveRoster',
	'timesheetApproval.approveRosterSync',
	'timesheetApproval.approveSync',
	'timesheetApproval.approveTime',
	'timesheetApproval.approveTimeMany',
	'timesheetApproval.approveTimeRoster',
	'timesheetApproval.approveTimeRosterSync',
	'timesheetApproval.approveTimeSync',
	'timesheetApproval.cancelDisputeAttestation',
	'timesheetApproval.confirmAttestation',
	'timesheetApproval.create',
	'timesheetApproval.discard',
	'timesheetApproval.discardMany',
	'timesheetApproval.discardRoster',
	'timesheetApproval.disputeAttestation',
	'timesheetApproval.endShift',
	'timesheetApproval.forecastMany',
	'timesheetApproval.getApplicableRangeSummary',
	'timesheetApproval.getConfig',
	'timesheetApproval.getPayReturnRates',
	'timesheetApproval.getPaySuggestion',
	'timesheetApproval.getRoster',
	'timesheetApproval.listEmployeesByStatus',
	'timesheetApproval.listQuestions',
	'timesheetApproval.markPaid',
	'timesheetApproval.markPaidMany',
	'timesheetApproval.markUnpaid',
	'timesheetApproval.markUnpaidMany',
	'timesheetApproval.reapprove',
	'timesheetApproval.reinstate',
	'timesheetApproval.resolveDisputedAttestation',
	'timesheetApproval.suggestRounding',
	'timesheetApproval.unapprovePay',
	'timesheetApproval.unapprovePayMany',
	'timesheetApproval.unapproveTime',
	'timesheetApproval.unapproveTimeMany',
	'timesheetApproval.update',
	'timesheetApproval.validateCreate',
	'timesheetApproval.validateUpdate',
	'timesheetExport.getConfig',
	'timesheetExport.getFeatureStatus',
	'timesheetExport.getRateSummary',
	'timesheetExport.getSummary',
	'timesheetExport.listPayPeriodFilters',
	'timesheetExport.refreshEmployeeFilters',
	'timesheetExport.refreshLocationFilters',
	'timesheetExport.refreshPayCenterFilters',
	'timesheets.autoEnd',
	'timesheets.create',
	'timesheets.delete',
	'timesheets.end',
	'timesheets.export',
	'timesheets.get',
	'timesheets.list',
	'timesheets.listForExport',
	'timesheets.pause',
	'timesheets.start',
	'timesheets.update',
	'weather.getLocationDaily',
	'webhooks.trigger',
	'webhooks.triggerBulk',
] as const;

export type DeputyOperationId = (typeof DEPUTY_OPERATION_IDS)[number];

export type DeputyAddressBulkRecordInput = {
	Id?: number;
	ContactName?: string;
	UnitNo?: string;
	StreetNo?: string;
	SuiteNo?: string;
	PoBox?: string;
	Street1?: string;
	Street2?: string;
	City?: string;
	State?: string;
	Postcode?: string;
	Country?: number;
	Phone?: string;
	Notes?: string;
	Format?: number;
	Saved?: boolean;
	Verified?: string;
};

export type DeputyAgreedHourWeekWeekIndexInput =
	| 'UNSPECIFIED'
	| 'ONE'
	| 'TWO'
	| 'THREE'
	| 'FOUR';

export type DeputyAgreementContractOptionsInput = {
	id?: string;
	name?: string;
	contractEmploymentType?: string;
	countryCode?: string;
	awardCode?: string;
	overridePayRules?: Array<DeputyAgreementOverridePayRulesInput>;
};

export type DeputyAgreementLevelDetailInput = {
	levelId?: string;
	levelName?: string;
	levelContractId?: string;
};

export type DeputyAgreementOverridePayRulesInput = {
	payRuleId?: string;
	hourlyRate?: number;
};

export type DeputyAgreementPayCalendarOptionsInput = {
	id?: string;
};

export type DeputyAreaRateAreaRateDataInput = {
	areaId?: number;
	baseRate?: number;
	contractId?: string;
	levelId?: string;
};

export type DeputyAreaRateSaveRequestInput = {
	employeeId?: number;
	areaRateId?: number;
	areaRate?: DeputyAreaRateAreaRateDataInput;
};

export type DeputyBulkPatchRequestPatchDataInput = {
	/** Array of shift IDs to update. */
	shiftIds?: Array<number>;
	/** New employee ID to assign to the shifts (only applied if "employee" is in patchMask). */
	employee?: number;
	/** New open shift status (only applied if "isOpen" is in patchMask). */
	isOpen?: boolean;
};

export type DeputyBulkUpdateFieldsInput = {
	employee?: number;
	start?: string;
	end?: string;
	mealBreak?: number;
	restBreak?: number;
	area?: number;
	comment?: string;
	publish?: boolean;
	open?: boolean;
	approvalRequired?: boolean;
};

export type DeputyChangesetShiftChangesetInput = {
	start?: string;
	end?: string;
	mealbreakSlots?: Array<DeputyModelBreakInput>;
	employee?: number;
	area?: number;
	isOpen?: boolean;
	approvalRequired?: boolean;
};

export type DeputyConsentConsentRecordTypeInput =
	| 'SHIFT'
	| 'TIMESHEET'
	| 'REGULAR_SCHEDULE';

export type DeputyConsentConsentStatusInput =
	| 'PENDING'
	| 'ACCEPTED'
	| 'DECLINED'
	| 'CANCELLED'
	| 'OVERRIDDEN_ACCEPTED';

export type DeputyContactBulkRecordInput = {
	Id?: number;
	Phone1?: string;
	Phone2?: string;
	Phone3?: string;
	Fax?: string;
	Phone1Type?: string;
	Phone2Type?: string;
	Phone3Type?: string;
	PrimaryPhone?: number;
	Email1?: string;
	Email1Type?: string;
	Email2Type?: string;
	Email2?: string;
	PrimaryEmail?: number;
	Im1?: string;
	Im2?: string;
	Im1Type?: string;
	Im2Type?: string;
	Web?: string;
	Notes?: string;
	Saved?: boolean;
};

export type DeputyCustomFieldAnswerSystemInput =
	| 'UNSPECIFIED'
	| 'TIMESHEET'
	| 'EMPLOYEE'
	| 'ROSTER';

export type DeputyCustomFieldBulkRecordInput = {
	Id?: number;
	System?: string;
	Name?: string;
	ApiName?: string;
	DeputyField?: string;
	SortOrder?: number;
	Default?: string;
	Type?: number;
	DisplayTiming?: number;
	ConditionalRules?: string;
	Action?: number;
	Published?: number;
	Valuelist?: string;
	Visible?: boolean;
	EmployeeVisible?: boolean;
	TriggerScript?: number;
	Validation?: string;
	Helptext?: string;
};

export type DeputyCustomFieldDataBulkRecordInput = {
	Id?: number;
	System?: string;
	F01?: string;
	F02?: string;
	F03?: string;
	F04?: string;
	F05?: string;
	F06?: string;
	F07?: string;
	F08?: string;
	F09?: string;
	F10?: string;
	F11?: string;
	F12?: string;
	F13?: string;
	F14?: string;
	F15?: string;
	F16?: string;
	F17?: string;
	F18?: string;
	F19?: string;
	F20?: string;
	F21?: string;
	F22?: string;
	F23?: string;
	F24?: string;
	F25?: string;
	F26?: string;
	F27?: string;
	F28?: string;
	F29?: string;
	F30?: string;
	F31?: string;
	F32?: string;
	F33?: string;
	F34?: string;
	F35?: string;
	F36?: string;
	F37?: string;
	F38?: string;
	F39?: string;
	F40?: string;
	F41?: string;
	F42?: string;
	F43?: string;
	F44?: string;
	F45?: string;
	F46?: string;
	F47?: string;
	F48?: string;
	F49?: string;
	F50?: string;
	F51?: string;
	F52?: string;
	F53?: string;
	F54?: string;
	F55?: string;
	F56?: string;
	F57?: string;
	F58?: string;
	F59?: string;
	F60?: string;
	F61?: string;
	F62?: string;
	F63?: string;
	F64?: string;
	F65?: string;
	F66?: string;
	F67?: string;
	F68?: string;
	F69?: string;
	F70?: string;
	F71?: string;
	F72?: string;
	F73?: string;
	F74?: string;
	F75?: string;
	F76?: string;
	F77?: string;
	F78?: string;
	F79?: string;
	F80?: string;
	F81?: string;
	F82?: string;
	F83?: string;
	F84?: string;
	F85?: string;
	F86?: string;
	F87?: string;
	F88?: string;
	F89?: string;
	F90?: string;
	F91?: string;
	F92?: string;
	F93?: string;
	F94?: string;
	F95?: string;
	F96?: string;
	F97?: string;
	F98?: string;
	F99?: string;
	F100?: string;
	F101?: string;
	F102?: string;
	F103?: string;
	F104?: string;
	F105?: string;
	F106?: string;
	F107?: string;
	F108?: string;
	F109?: string;
	F110?: string;
	F111?: string;
	F112?: string;
	F113?: string;
	F114?: string;
	F115?: string;
	F116?: string;
	F117?: string;
	F118?: string;
	F119?: string;
	F120?: string;
	F121?: string;
	F122?: string;
	F123?: string;
	F124?: string;
	F125?: string;
	F126?: string;
	F127?: string;
	F128?: string;
};

export type DeputyCustomFieldDataFieldDataInput = {
	stringField?: DeputyFieldDataStringFieldDataInput;
	numberField?: DeputyFieldDataNumberFieldDataInput;
	booleanField?: DeputyFieldDataBooleanFieldDataInput;
	listField?: DeputyFieldDataListFieldDataInput;
	multiListField?: DeputyFieldDataMultiListFieldDataInput;
	fileField?: DeputyFieldDataFileFieldDataInput;
	booleanWithCommentField?: DeputyFieldDataBooleanWithCommentFieldDataInput;
};

export type DeputyEmployeeAgreementBulkRecordInput = {
	Id?: number;
	EmployeeId?: number;
	PayPoint?: number;
	EmpType?: number;
	CompanyName?: string;
	Active?: boolean;
	StartDate?: string;
	EndDate?: string;
	EffectiveDate?: string;
	Contract?: number;
	SalaryPayRule?: number;
	ContractFile?: number;
	PayrollId?: string;
	PayPeriod?: number;
	PayCalendarId?: number;
	HistoryId?: number;
	BaseRate?: number;
	LevelId?: number;
	AnnualSalary?: number;
	JuniorRateId?: number;
	Employee?: Record<string, DeputyJsonValue>;
	PayCalendar?: Record<string, DeputyJsonValue>;
	Level?: Record<string, DeputyJsonValue>;
	JuniorRate?: Record<string, DeputyJsonValue>;
};

export type DeputyEmployeeAppraisalBulkRecordInput = {
	Id?: number;
	Employee?: number;
	DayTimestamp?: number;
	Date?: string;
	Mark01?: number;
	Mark02?: number;
	Mark03?: number;
	Mark04?: number;
	Mark05?: number;
};

export type DeputyEmployeeAvailabilityBulkRecordInput = {
	Id?: number;
	Employee?: number;
	Type?: number;
	MaxDateRecurringGenerated?: string;
	StartTime?: number;
	EndTime?: number;
	Date?: string;
	Comment?: string;
	Schedule?: number;
};

export type DeputyEmployeeBulkRecordInput = {
	Id?: number;
	Company?: number;
	FirstName?: string;
	LastName?: string;
	DisplayName?: string;
	OtherName?: string;
	Salutation?: string;
	MainAddress?: number;
	PostalAddress?: number;
	Contact?: number;
	EmergencyAddress?: number;
	DateOfBirth?: string;
	Gender?: number;
	Pronouns?: number;
	CustomPronouns?: string;
	Photo?: number;
	UserId?: number;
	JobAppId?: number;
	Active?: boolean;
	StartDate?: string;
	TerminationDate?: string;
	EmploymentEndDate?: string;
	EmploymentEndReason?: string;
	EmploymentEndSentiment?: string;
	EmploymentEndComment?: string;
	StressProfile?: number;
	Position?: string;
	HigherDuty?: boolean;
	Role?: number;
	AllowAppraisal?: boolean;
	HistoryId?: number;
	CustomFieldData?: number;
	OnboardingId?: string;
	ExternalLinkId?: string;
	User?: Record<string, DeputyJsonValue>;
	JobApp?: Record<string, DeputyJsonValue>;
	DirtyDeputecUserAsEmployeeProfile?: boolean;
};

export type DeputyEmployeeContractedHoursBulkRecordInput = {
	Id?: number;
	EmployeeId?: number;
	StartDate?: string;
	EndDate?: string;
	IsTemplate?: boolean;
	TemplateName?: string;
	ConfirmationType?: number;
	ConfirmationId?: number;
	Employee?: Record<string, DeputyJsonValue>;
};

export type DeputyEmployeeContractedHoursShiftBulkRecordInput = {
	Id?: number;
	EmployeeContractedHoursId?: number;
	CompanyId?: number;
	OperationalUnitId?: number;
	DayOfWeek?: number;
	SortOrder?: number;
	StartTime?: string;
	EndTime?: string;
	Mealbreak?: string;
	ShiftType?: number;
	EmployeeContractedHours?: Record<string, DeputyJsonValue>;
	Company?: Record<string, DeputyJsonValue>;
	OperationalUnit?: Record<string, DeputyJsonValue>;
};

export type DeputyEmployeeGenderOptionsInput = {
	genderId?: DeputyModelGenderTypeInput;
	gender?: string;
};

export type DeputyEmployeePaycycleReturnBulkRecordInput = {
	Id?: number;
	PaycycleId?: number;
	PayRule?: number;
	Approved?: boolean;
	Overridden?: boolean;
	Value?: number;
	Cost?: number;
	OverrideComment?: string;
	Paycycle?: Record<string, DeputyJsonValue>;
};

export type DeputyEmployeePronounsOptionsInput = {
	pronounsId?: DeputyModelPronounsTypeInput;
	pronouns?: string;
};

export type DeputyEmployeeRolePrivilegeInput = {
	name?: string;
};

export type DeputyEmployeeSalaryOpunitCostingBulkRecordInput = {
	Id?: number;
	Employee?: number;
	EmployeeAgreement?: number;
	AgreementHistory?: number;
	DayTimestamp?: number;
	Date?: string;
	OpUnit?: number;
	Cost?: number;
	Final?: boolean;
};

export type DeputyEmployeeWorkplaceBulkRecordInput = {
	Id?: number;
	EmployeeId?: number;
	Company?: number;
	SortOrder?: number;
	Agreement1?: number;
	Agreement2?: number;
	Agreement3?: number;
	Employee?: Record<string, DeputyJsonValue>;
};

export type DeputyEmploymentContractBulkRecordInput = {
	Id?: number;
	Code?: string;
	Name?: string;
	Description?: string;
	EmploymentBasis?: number;
	EmploymentCategory?: number;
	EmploymentStatus?: number;
	EmploymentCondition?: number;
	BasePayRule?: number;
	StressProfile?: number;
	StartDate?: string;
	EndDate?: string;
	PeriodType?: number;
	File?: number;
	StrictLeaveApproval?: boolean;
	Award?: string;
	EmploymentSubType?: string;
	AwardStartDate?: string;
	PpId?: string;
	CountryId?: number;
	Country?: Record<string, DeputyJsonValue>;
};

export type DeputyEmploymentContractLeaveRulesBulkRecordInput = {
	Id?: number;
	ContractId?: number;
	LeaveRuleId?: number;
	BasePayRule?: number;
	LoadingPayRule1?: number;
	LoadingPayRule2?: number;
	LoadingPayRule3?: number;
	Contract?: Record<string, DeputyJsonValue>;
	LeaveRule?: Record<string, DeputyJsonValue>;
};

export type DeputyEventBulkRecordInput = {
	Id?: number;
	Title?: string;
	Schedule?: number;
	Colour?: string;
	ShowOnRoster?: boolean;
	AddToBudget?: number;
	BlockTimeOff?: boolean;
};

export type DeputyFieldDataBooleanFieldDataInput = {
	value?: boolean;
};

export type DeputyFieldDataBooleanWithCommentFieldDataInput = {
	value?: boolean;
	comment?: string;
};

export type DeputyFieldDataFileFieldDataInput = {
	value?: number;
};

export type DeputyFieldDataListFieldDataInput = {
	value?: string;
};

export type DeputyFieldDataMultiListFieldDataInput = {
	value?: Array<string>;
};

export type DeputyFieldDataNumberFieldDataInput = {
	value?: number;
};

export type DeputyFieldDataStringFieldDataInput = {
	value?: string;
};

export type DeputyFilterRRulePublicHolidayInclusionTypeInput =
	| 'PH_INCLUSION_UNSPECIFIED'
	| 'PH_ONLY'
	| 'NON_PH_ONLY';

export type DeputyFilterShiftSchedulingTypeInput =
	| 'UNSPECIFIED'
	| 'SCHEDULED_ONLY'
	| 'UNSCHEDULED_ONLY';

export type DeputyGetRostersRequestOpenInput = 'NOT_SPECIFIED' | 'TRUE' | 'ALL';

export type DeputyJournalBulkRecordInput = {
	Id?: number;
	Date?: string;
	EmployeeId?: number;
	Comment?: string;
	Employee?: Record<string, DeputyJsonValue>;
};

export type DeputyLeaveAccrualBulkRecordInput = {
	Id?: number;
	Employee?: number;
	EmployeeHistory?: number;
	TransactionDate?: string;
	Type?: number;
	LeaveRule?: number;
	Hours?: number;
	Days?: number;
	Comment?: string;
	FkId?: number;
	BalanceCalculatedAt?: string;
};

export type DeputyLeaveBulkRecordInput = {
	Id?: number;
	Employee?: number;
	EmployeeHistory?: number;
	Company?: number;
	LeaveRule?: number;
	Start?: number;
	DateStart?: string;
	End?: number;
	DateEnd?: string;
	Days?: number;
	ApproverTime?: number;
	ApproverPay?: number;
	Comment?: string;
	Status?: number;
	ApprovalComment?: string;
	TotalHours?: number;
	ExternalId?: string;
	AllDay?: boolean;
};

export type DeputyLeavePayLineBulkRecordInput = {
	Id?: number;
	LeaveId?: number;
	LeaveRule?: number;
	EmployeeAgreement?: number;
	Date?: string;
	StartTime?: string;
	EndTime?: string;
	Hours?: string;
	Comment?: string;
	TimesheetId?: number;
	Cost?: number;
	RecalculateWithReferencePeriod?: boolean;
	Leave?: Record<string, DeputyJsonValue>;
	Timesheet?: Record<string, DeputyJsonValue>;
};

export type DeputyLeaveRequestGetUpcomingLeaveForEmployeeRequestDataInput = {
	policyId?: string;
	startDate?: string;
	endDate?: string;
};

export type DeputyLeaveRulesBulkRecordInput = {
	Id?: number;
	SvcLeavePolicyId?: string;
	Name?: string;
	Type?: string;
	Description?: string;
	MaxAllowedAnnually?: number;
	PaidLeave?: boolean;
	AnnualRollOver?: boolean;
	Visible?: boolean;
	UnitType?: number;
	ResetType?: number;
	ResetSchedule?: number;
	ResetValue?: number;
	PayoutOnTermination?: boolean;
	EntitlementAfterMonth?: number;
	ExportType?: number;
	PayrollCategory?: string;
	CalcType?: number;
	Calc?: string;
	F00?: string;
	F01?: string;
	F02?: string;
	F03?: string;
	F04?: string;
	F05?: string;
	F06?: string;
	F07?: string;
	F08?: string;
	F09?: string;
};

export type DeputyLevelUpdateDetailInput = {
	id?: number;
	name?: string;
	baseRate?: number;
	exportCode?: string;
};

/** LocationMode specifies how location filtering should be applied. - ALL: Include all locations accessible by the current user (no filtering) - SELECTED: Filter to only selected locations (requires locationIds to be provided) */
export type DeputyLocationModeInput = 'ALL' | 'SELECTED';

export type DeputyOpenShiftPendingApprovalsRequestDataLocationModeInput =
	| 'ALL'
	| 'SELECTED';

export type DeputyOperationalUnitBulkRecordInput = {
	Id?: number;
	Company?: number;
	WorkType?: string;
	ParentOperationalUnit?: number;
	OperationalUnitName?: string;
	Active?: boolean;
	PayrollExportName?: string;
	Address?: number;
	Contact?: number;
	RosterSortOrder?: number;
	ShowOnRoster?: boolean;
	Colour?: string;
	RosterActiveHoursSchedule?: number;
	DailyRosterBudget?: number;
	OperationalUnitType?: number;
};

export type DeputyPayCalendarPayCalendarFrequencyInput =
	| 'NONE'
	| 'WEEKLY'
	| 'FOUR_WEEKLY'
	| 'FORTNIGHTLY'
	| 'TWICE_MONTHLY'
	| 'MONTHLY'
	| 'QUARTERLY';

export type DeputyPayCalendarsAssignEmployeeInput = {
	employeeId?: string;
	locationId?: string;
};

export type DeputyPayCalendarsAssignEmployeesFilterInput = {
	employmentTypes?: Array<DeputyPayCalendarsEmploymentTypeInput>;
	locationIds?: Array<string>;
	payCalendarIds?: Array<string>;
	employeeDisplayName?: string;
};

export type DeputyPayCalendarsEmploymentTypeInput =
	| 'NONE'
	| 'EMPLOYEE'
	| 'CONTRACTOR';

export type DeputyPayComparisonEmployeeFilterInput = {
	/** Limit the result set returned after applying filters. */
	limit?: number;
	/** Offset (from the first result) the result set returned after applying filters. */
	offset?: number;
	/** Filter the employees based on main contract. */
	contractIds?: Array<number>;
};

export type DeputyPayComparisonEmployeeQueryInput = {
	/** Limit the result set returned after applying filters. */
	limit?: number;
	/** Offset (from the first result) the result set returned after applying filters. */
	offset?: number;
	filter?: DeputyPayComparisonEmployeeQueryFilterInput;
};

export type DeputyPayComparisonEmployeeQueryFilterInput = {
	/** Used to match employees by their contract linked by the agreement on their main location. */
	contractIds?: Array<number>;
	/** Employees with IDs matching this field will be added to the set of results, if they are not matched already. */
	includeEmployeeIds?: Array<number>;
	/** Employees that are associated with the Company matching any of the IDs will be added to the set of results. */
	includeCompanyIds?: Array<number>;
	/** Employees that have any of the matching TrainingModule IDs. */
	includeTrainingModuleIds?: Array<number>;
	/** Employees based on the given Job Positions. (Will be set to empty if install is not Enterprise). */
	includeJobPositions?: Array<string>;
	/** Employees will be added to the results if they have Name matching this value. `%` can be used as a wildcard. */
	includeEmployeesWithNameLike?: string;
};

export type DeputyPayComparisonReportWorkPeriodCycleInput = {
	/** `yyyy-mm-dd` date to specify the start of the cycle. */
	cycleStart?: string;
	/** Number of days in each cycle, e.g. Weekly = 7, Fortnightly = 14, 4-Weekly = 28. */
	daysInCycle?: number;
};

export type DeputyPayRulePayPortionRuleInput =
	| 'PAY_PORTION_RULE_UNKNOWN'
	| 'PAY_PORTION_RULE_GREATER'
	| 'PAY_PORTION_RULE_EXACT'
	| 'PAY_PORTION_RULE_FULL';

export type DeputyPayRuleRemunerationByInput =
	| 'REMUNERATION_BY_UNKNOWN'
	| 'REMUNERATION_BY_BASE'
	| 'REMUNERATION_BY_SHIFT_LOADING'
	| 'REMUNERATION_BY_PERIOD_LOADING';

export type DeputyPayRuleRemunerationTypeInput =
	| 'REMUNERATION_TYPE_UNKNOWN'
	| 'REMUNERATION_TYPE_HOURLY'
	| 'REMUNERATION_TYPE_MULTIPLIER'
	| 'REMUNERATION_TYPE_UNIT'
	| 'REMUNERATION_TYPE_SALARY';

export type DeputyPayRulesBulkRecordInput = {
	Id?: number;
	PayTitle?: string;
	RemunerationType?: number;
	RemunerationBy?: number;
	AnnualSalary?: number;
	HourlyRate?: number;
	IsMultiplier?: boolean;
	MultiplierValue?: number;
	MultiplierBaseRate?: number;
	MinimumType?: number;
	MaximumType?: number;
	MinimumValue?: number;
	MaximumValue?: number;
	MinimumShiftLength?: string;
	MaximumShiftLength?: string;
	AdvancedCalculation?: string;
	IsExported?: boolean;
	UnitValue?: number;
	Schedule?: number;
	RecommendWith?: number;
	DexmlScript?: number;
	DexmlScriptParam?: string;
	PeriodType?: number;
	PayPortionRule?: number;
	PayrollCategory?: string;
	Comment?: string;
	RateType?: number;
	RateTag?: string;
	CtId?: string;
	CrId?: string;
	StpClass?: string;
	StpCode?: string;
};

export type DeputyPublicHolidayBulkRecordInput = {
	Id?: number;
	Title?: string;
	Schedule?: number;
};

export type DeputyPublishPreviewPublishPreviewStatusInput =
	| 'UNPUBLISHED'
	| 'ALL';

export type DeputyRequestFiltersInput = {
	employeeName?: string;
	employeeIds?: Array<number>;
};

export type DeputyRoleRolePrivilegesInput = {
	privileges?: Array<DeputyEmployeeRolePrivilegeInput>;
};

export type DeputyRosterBulkRecordInput = {
	Id?: number;
	Date?: string;
	StartTime?: number;
	EndTime?: number;
	Mealbreak?: string;
	/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
	Slots?: Array<Record<string, DeputyJsonValue>> | string;
	TotalTime?: number;
	Cost?: number;
	OperationalUnit?: number;
	Employee?: number;
	Comment?: string;
	Warning?: string;
	WarningOverrideComment?: string;
	Published?: boolean;
	MatchedByTimesheet?: number;
	CustomFieldData?: number;
	Open?: boolean;
	ApprovalRequired?: boolean;
	ConfirmStatus?: number;
	ConfirmComment?: string;
	ConfirmBy?: number;
	ConfirmTime?: number;
	SwapStatus?: number;
	SwapManageBy?: number;
	ShiftTemplate?: number;
	ConnectStatus?: number;
	ParentId?: number;
	Parent?: Record<string, DeputyJsonValue>;
	DirtyDeputecRosterLiveStateAsRoster?: boolean;
};

export type DeputyRosterTemplateBulkRecordInput = {
	Id?: number;
	Name?: string;
	Company?: number;
	Type?: number;
	Description?: string;
	Shifts?: string;
	TotalCount?: number;
	StartFrom?: string;
	EndTo?: string;
};

export type DeputySalesDataBulkRecordInput = {
	Id?: number;
	Date?: string;
	Timestamp?: number;
	Employee?: number;
	OperationalUnit?: number;
	SalesType?: string;
	SalesRef?: string;
	SalesQty?: number;
	SalesAmount?: number;
	SalesPayload?: string;
};

export type DeputyScheduleAgentUpsertShiftBreakInput = {
	start?: string;
	end?: string;
	type?: DeputyScheduleAgentUpsertShiftBreakTypeInput;
	typeLabel?: string;
};

export type DeputyScheduleAgentUpsertShiftBreakTypeInput =
	| 'UNKNOWN_BREAK_TYPE'
	| 'MEAL'
	| 'REST';

export type DeputyScheduleAgentUpsertShiftsRequestUpsertItemInput = {
	/** Shift ID for updates. Omit or use 0 for create operations. */
	id?: number;
	areaId?: number;
	date?: string;
	start?: string;
	end?: string;
	employeeId?: number;
	note?: string;
	isOpen?: boolean;
	isApprovalRequired?: boolean;
	breaks?: Array<DeputyScheduleAgentUpsertShiftBreakInput>;
	customFields?: Array<DeputyTenantsharedv2modelCustomFieldInput>;
	children?: Array<DeputyUpsertShiftsRequestChildItemInput>;
	/** REQUIRED for update operations (id > 0). Specifies which fields to modify; fields not listed retain their existing values. Omitting this field on an update returns a 400 validation error. Ignored for create operations (id = 0). Valid values: "areaId", "date", "start", "end", "employeeId",… */
	updateFields?: Array<string>;
	/** Meal break duration in minutes. Cannot be used together with breaks. 0 = clear/remove meal break, >0 = set meal break to N minutes. */
	breakDuration?: number;
	publish?: boolean;
};

export type DeputyScheduleBulkRecordInput = {
	Id?: number;
	Name?: string;
	StartDate?: string;
	StartTime?: string;
	EndTime?: string;
	RepeatType?: number;
	RepeatEvery?: number;
	WeeklyOnDays?: string;
	MonthlyOnDates?: string;
	MonthlyOnDays?: string;
	EndDate?: string;
	Exception?: string;
	Saved?: boolean;
	Orm?: string;
	Template?: boolean;
};

export type DeputyScheduleShiftBulkUpsertRequestUpsertItemInput = {
	/** IDs that can be used to identify the shift request from the external system, e.g. a row number in a CSV file. The IDs may be used to identify multiple places e.g. for child shifts taken from multiple rows. */
	externalIds?: Array<string>;
	/** Optional override settings associated with the shift that bypass normal validation rules. */
	override?: DeputyModelShiftOverrideInput;
	/** The shift data to create or update. If the shift ID is null or not provided, a new shift will be created. If an ID is provided, the existing shift will be updated. */
	shift?: DeputyTenantschedulev2modelShiftInput;
};

export type DeputyScheduleShiftCheckConsentRequestActionInput =
	| 'NOT_SPECIFIED'
	| 'DELETE';

export type DeputyScheduleShiftCheckConsentRequestConfigInput = {
	includeIsPublishRequired?: boolean;
};

export type DeputyScheduleShiftCheckConsentRequestShiftInput = {
	id?: number;
	changeset?: DeputyModelChangesetInput;
	action?: DeputyScheduleShiftCheckConsentRequestActionInput;
};

/** Optional override settings for compliance validation during deletion. */
export type DeputyScheduleShiftDeleteShiftRequestDeleteDataOverrideInput = {
	/** Compliance override settings that bypass normal validation rules. */
	compliance?: DeputyModelComplianceInput;
};

export type DeputyScheduleShiftNewShiftsInput = {
	index?: number;
	shift?: DeputyModelShiftRequestInput;
};

export type DeputyScheduleShiftResaveRequestShiftInput = {
	id?: number;
};

export type DeputyShiftConsentChangesetShiftConsentActionInput =
	| 'CREATE'
	| 'MODIFY'
	| 'DELETE';

export type DeputyShiftConsentChangesetShiftConsentChangesetDataInput = {
	start?: string;
	end?: string;
	approvalRequired?: boolean;
	cost?: number;
	date?: string;
	employee?: number;
	mealbreakSlotsUnpaidMinutes?: number;
	mealbreakSlots?: Array<DeputyModelBreakInput>;
	isOpen?: boolean;
	area?: number;
	duration?: number;
	location?: number;
};

export type DeputyShiftConsentChangesetShiftConsentStatusInput =
	| 'PENDING'
	| 'ACTIONED'
	| 'AUTO_ACTIONED';

export type DeputyShiftSuggestionRequestChildShiftInput = {
	area?: number;
	start?: string;
	end?: string;
};

export type DeputyShiftTemplateBulkRecordInput = {
	Id?: number;
	Name?: string;
	TotalTime?: number;
	/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
	Slots?: Array<Record<string, DeputyJsonValue>> | string;
	Schedule?: number;
	Active?: boolean;
	AutoCommitBreak?: boolean;
	BlockEarlyBreakEnd?: boolean;
	BlockEarlyBreakStart?: boolean;
	/** The live API answers an object (break and early-start rules); the reference gives a string. */
	AdditionalConfig?: Record<string, DeputyJsonValue> | string;
	Country?: number;
};

export type DeputyStressProfileBulkRecordInput = {
	Id?: number;
	Name?: string;
	MaxHoursPerShift?: number;
	MaxHoursPerPeriod?: number;
	MaxDaysPerPeriod?: number;
	MaxHoursPerDay?: number;
	GapHoursBetweenShifts?: number;
	CustomRules?: string;
};

export type DeputySummaryFiltersEmployeeSelectionModeInput =
	| 'EMPLOYEE_SELECTION_MODE_UNKNOWN'
	| 'INCLUDE'
	| 'EXCLUDE';

export type DeputyTaskBulkRecordInput = {
	Id?: number;
	TaskSetupId?: number;
	OpUnitId?: number;
	GroupId?: number;
	DayTimestamp?: number;
	Date?: string;
	OrigDayTimestamp?: number;
	OrigDate?: string;
	AvailableAfterTimestamp?: number;
	DueDate?: string;
	DueTimestamp?: number;
	RepeatIfNotCompleted?: boolean;
	SortOrder?: number;
	Type?: number;
	Question?: string;
	Answer?: string;
	Comment?: string;
	UserEntry?: number;
	UserPerformTask?: number;
	UserResponsible?: number;
	TsCompleted?: number;
	Start?: number;
	End?: number;
	Duration?: number;
	TaskSetup?: Record<string, DeputyJsonValue>;
	OpUnit?: Record<string, DeputyJsonValue>;
	Group?: Record<string, DeputyJsonValue>;
};

export type DeputyTaskGroupBulkRecordInput = {
	Id?: number;
	GroupSetupId?: number;
	Key?: string;
	Name?: string;
	DayTimestamp?: number;
	Date?: string;
	OrigDayTimestamp?: number;
	OrigDate?: string;
	OpUnitId?: number;
	SortOrder?: number;
	Comment?: string;
	LaborModel?: boolean;
	GroupSetup?: Record<string, DeputyJsonValue>;
	OpUnit?: Record<string, DeputyJsonValue>;
};

export type DeputyTaskGroupSetupBulkRecordInput = {
	Id?: number;
	Key?: string;
	Name?: string;
	Active?: boolean;
	Compulsory?: boolean;
	Notification?: string;
	Deadline?: number;
	Plugins?: string;
	Oncreate?: string;
	Onsubmit?: string;
	Comment?: string;
	LaborModel?: boolean;
};

export type DeputyTaskSetupBulkRecordInput = {
	Id?: number;
	GroupId?: number;
	Type?: number;
	Parent?: number;
	Question?: string;
	Default?: string;
	SortOrder?: number;
	Schedule?: number;
	OnYes?: string;
	OnNo?: string;
	RenderFunc?: string;
	Active?: boolean;
	AvailableAfter?: string;
	RepeatIfNotCompleted?: boolean;
	Time?: string;
	Section?: string;
	Priority?: string;
	Helptext?: string;
	SupercedePrev?: boolean;
	Colour?: string;
	OnStart?: string;
	OnSubmit?: string;
	Duration?: number;
	Group?: Record<string, DeputyJsonValue>;
};

export type DeputyTeamBulkRecordInput = {
	Id?: number;
	LeaderEmployee?: number;
	Name?: string;
};

export type DeputyTimesheetBatchRequestApprovalStatusInput =
	| 'ANY'
	| 'PENDING'
	| 'TIME_APPROVED'
	| 'PAY_APPROVED';

export type DeputyTimesheetBatchRequestIssueStatusInput =
	| 'ISSUES_INCLUDED'
	| 'ISSUES_ONLY'
	| 'ISSUES_EXCLUDED';

export type DeputyTimesheetBatchRequestQueryInput = {
	dateFrom?: string;
	dateTo?: string;
	operationalUnitIds?: Array<number>;
	includeAllLocations?: boolean;
	approvalStatus?: DeputyTimesheetBatchRequestApprovalStatusInput;
	employeeIds?: Array<number>;
	includeAllEmployees?: boolean;
	timesheetIds?: Array<number>;
	includeAllTimesheets?: boolean;
	issueStatus?: DeputyTimesheetBatchRequestIssueStatusInput;
	rosterIds?: Array<number>;
};

export type DeputyTimesheetBulkRecordInput = {
	Id?: number;
	Employee?: number;
	EmployeeHistory?: number;
	EmployeeAgreement?: number;
	Date?: string;
	StartTime?: number;
	EndTime?: number;
	Mealbreak?: string;
	MealbreakSlots?: string;
	/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
	Slots?: Array<Record<string, DeputyJsonValue>> | string;
	TotalTime?: number;
	TotalTimeInv?: number;
	Cost?: number;
	Roster?: number;
	EmployeeComment?: string;
	SupervisorComment?: string;
	Supervisor?: number;
	Disputed?: boolean;
	TimeApproved?: boolean;
	TimeApprover?: number;
	Discarded?: boolean;
	ValidationFlag?: number;
	OperationalUnit?: number;
	IsInProgress?: boolean;
	IsLeave?: boolean;
	LeaveId?: number;
	LeaveRule?: number;
	Invoiced?: boolean;
	InvoiceComment?: string;
	PayRuleApproved?: boolean;
	Exported?: boolean;
	StagingId?: number;
	PayStaged?: boolean;
	PaycycleId?: number;
	AccrualState?: number;
	AccrualStateChangedAt?: string;
	AccrualAttempts?: number;
	MarkedPaidUnpaidAt?: string;
	File?: number;
	CustomFieldData?: number;
	RealTime?: boolean;
	AutoProcessed?: boolean;
	AutoRounded?: boolean;
	AutoTimeApproved?: boolean;
	AutoPayRuleApproved?: boolean;
	Metadata?: string;
	ParentId?: number;
	ReviewState?: number;
	Leave?: Record<string, DeputyJsonValue>;
	Staging?: Record<string, DeputyJsonValue>;
	Paycycle?: Record<string, DeputyJsonValue>;
	Parent?: Record<string, DeputyJsonValue>;
	DirtyDeputecPayrateCalculationMetadata?: boolean;
};

export type DeputyTimesheetPayForecastBulkRecordInput = {
	Id?: number;
	Timesheet?: number;
	PayRule?: number;
	Value?: number;
	Cost?: number;
};

export type DeputyTimesheetPayReturnBulkRecordInput = {
	Id?: number;
	Timesheet?: number;
	PayRule?: number;
	Overridden?: boolean;
	Value?: number;
	Cost?: number;
	OverrideComment?: string;
	ToilValue?: number;
	ToilMultiplier?: number;
};

export type DeputyTrainingModuleBulkRecordInput = {
	Id?: number;
	Title?: string;
	Provider?: string;
	ProviderAddress?: number;
	Cost?: number;
	TimeRequiredDays?: number;
	RenewalPeriodMonths?: number;
	Comment?: string;
};

export type DeputyTrainingRecordBulkRecordInput = {
	Id?: number;
	Employee?: number;
	Module?: number;
	TrainingDate?: string;
	ExpiryDate?: string;
	Active?: boolean;
	Comment?: string;
	File?: number;
};

export type DeputyTsaChildTimesheetRequestInput = {
	operationalUnitId?: number;
	startTime?: string;
	endTime?: string;
};

export type DeputyTsaTimesheetBreaksRequestInput = {
	/** passing an empty array here will delete all breaks for the timesheet. */
	breaks?: Array<DeputyModelTimesheetBreakInput>;
	/** total duration of meal break in minutes */
	totalDurationMealBreak?: number;
};

export type DeputyTsaTimesheetChildrenRequestInput = {
	childTimesheets?: Array<DeputyTsaChildTimesheetRequestInput>;
};

export type DeputyTsaTimesheetPayReturnOverrideRequestInput = {
	/** passing an empty array here will cause an approval with no pay returns. */
	payReturnOverrides?: Array<DeputyModelPayReturnOverrideInput>;
};

export type DeputyTsaTimesheetPropertyRequestInput = {
	/** unix epoch timestamp, seconds */
	startTime?: string;
	/** unix epoch timestamp, seconds */
	endTime?: string;
	/** operational unit (area) ID */
	operationalUnitId?: number;
	setBreaks?: DeputyTsaTimesheetBreaksRequestInput;
	employeeId?: number;
	/** leave rule (leave type) ID */
	leaveRuleId?: number;
	/** employee comment for the timesheet */
	employeeComment?: string;
};

export type DeputyTsaTimesheetQuestionAnswerSubmissionInput = {
	name?: string;
	employeeAnswer?: string;
};

export type DeputyTsaTimesheetQuestionSubmitAnswersRequestInput = {
	/** omitted answers will be assumed null. */
	answers?: Array<DeputyTsaTimesheetQuestionAnswerSubmissionInput>;
};

export type DeputyUpdateOpenShiftStatusRequestUpdateOpenShiftStatusInput =
	| 'ACCEPTED'
	| 'DECLINED';

export type DeputyUpsertShiftsRequestChildItemInput = {
	areaId?: number;
	start?: string;
	end?: string;
};

export type DeputyWebhookBulkRecordInput = {
	Id?: number;
	Topic?: string;
	Filters?: string;
	Address?: string;
	Type?: string;
	Headers?: string;
	Enabled?: boolean;
};

export type DeputyWebhookTriggersTriggerRequestInput = {
	webhookTopic?: string;
	entityIds?: Array<string>;
	reason?: string;
	options?: DeputyModelWebhookTriggerOptionsInput;
};

export type DeputyWorkPeriodChangesReasonInput =
	| 'UNDEFINED'
	| 'REQUESTED_BY_EMPLOYEE'
	| 'BONA_FIDE'
	| 'OTHER';

export type DeputyWorkPeriodCycleInput = 'WEEKLY' | 'TWO_WEEK' | 'FOUR_WEEK';

export type DeputyCompliancev2modelEmploymentCategoryInput =
	| 'EMPLOYMENT_CATEGORY_UNKNOWN'
	| 'EMPLOYMENT_CATEGORY_PERMANENT'
	| 'EMPLOYMENT_CATEGORY_TEMPORARY';

export type DeputyModelAddressStateInput = {
	id?: string;
	name?: string;
};

export type DeputyModelAgreedHourDayInput = {
	day?: number;
	shifts?: Array<DeputyModelAgreedHourShiftInput>;
};

export type DeputyModelAgreedHourDetailsInput = {
	weeks?: Array<DeputyModelAgreedHourWeekInput>;
};

export type DeputyModelAgreedHourShiftInput = {
	startTime?: string;
	endTime?: string;
	breaks?: Array<DeputyModelBreakTimeInput>;
	location?: number;
	area?: number;
	totalHours?: number;
};

export type DeputyModelAgreedHourStatusInput =
	| 'UNKNOWN'
	| 'PENDING'
	| 'ACCEPTED'
	| 'DECLINED'
	| 'FORCED';

export type DeputyModelAgreedHourWeekInput = {
	week?: DeputyAgreedHourWeekWeekIndexInput;
	days?: Array<DeputyModelAgreedHourDayInput>;
};

export type DeputyModelAgreementInput = {
	id?: string;
	payCenter?: DeputyModelAgreementLocationOptionsInput;
	locationName?: string;
	active?: boolean;
	startDate?: string;
	endDate?: string;
	contract?: DeputyAgreementContractOptionsInput;
	payrollId?: string;
	payPeriod?: string;
	history?: string;
	employmentType?: DeputyModelAgreementEmploymentTypeInput;
	payCalendar?: DeputyAgreementPayCalendarOptionsInput;
	DPHourlyRate?: number;
	DPAnnualSalary?: number;
	effectiveDate?: string;
	createdAt?: string;
	modifiedAt?: string;
	levelDetail?: DeputyAgreementLevelDetailInput;
};

export type DeputyModelAgreementEmploymentTypeInput =
	| 'NONE'
	| 'EMPLOYEE'
	| 'CONTRACTOR';

export type DeputyModelAgreementLocationOptionsInput = {
	id?: string;
	name?: string;
};

export type DeputyModelAreaProfileLocationGeoInput = {
	latitude?: number;
	longitude?: number;
};

export type DeputyModelAreaTypeInput = 'DEFAULT_AREA' | 'AREA_WITH_GEO';

export type DeputyModelBooleanFieldInput = {
	value?: boolean;
};

export type DeputyModelBreakInput = {
	slotType?: DeputyModelSlotTypeInput;
	start?: number;
	end?: number;
	state?: DeputyModelBreakStateInput;
	canStartEarly?: boolean;
	canEndEarly?: boolean;
	isMandatory?: boolean;
	type?: DeputyTenantsharedv2modelBreakTypeInput;
	typeLabel?: string;
	startDateTime?: string;
	endDateTime?: string;
};

export type DeputyModelBreakActionInput = 'M' | 'R' | 'E';

export type DeputyModelBreakStateInput =
	| 'NOT_START'
	| 'IN_PROGRESS'
	| 'FINISHED'
	| 'DURATION_ONLY'
	| 'DURATION_FINISHED';

export type DeputyModelBreakTimeInput = {
	breakType?: DeputyModelBreakTimeBreakTypeInput;
	/** e.g. `00:30` for a 30 minute break, `01:05` for a 1 hour 5 minute break. */
	breakDuration?: string;
	/** Formatted 24-hour time e.g. `10:00` or `14:30` */
	startBreakTime?: string;
	/** Formatted 24-hour time e.g. `10:00` or `14:30` */
	endBreakTime?: string;
};

export type DeputyModelBreakTimeBreakTypeInput = 'NO_BREAK' | 'MEAL' | 'REST';

export type DeputyModelBufferInput = {
	open?: DeputyModelBufferDetailInput;
	close?: DeputyModelBufferDetailInput;
};

export type DeputyModelBufferDetailInput = {
	hours?: number;
	minutes?: number;
	direction?: string;
};

export type DeputyModelBulkUpdateShiftInput = {
	shiftId?: number;
	override?: DeputyModelShiftOverrideInput;
};

export type DeputyModelChangesetInput = {
	newData?: DeputyChangesetShiftChangesetInput;
};

export type DeputyModelChildShiftCreateRequestInput = {
	start?: string;
	end?: string;
	area?: number;
};

export type DeputyModelChildTimesheetInput = {
	start?: string;
	end?: string;
	areaId?: number;
	id?: number;
	areaName?: string;
	locationId?: number;
	locationName?: string;
};

export type DeputyModelCompanyPeriodsInput = {
	companyPeriodIds?: Array<number>;
};

export type DeputyModelComplianceInput = {
	reason?: string;
	type?: DeputyModelComplianceTypeInput;
};

export type DeputyModelComplianceTypeInput = 'ALL';

export type DeputyModelConfirmationStatusInput =
	| 'ROSTER_CONFIRMATION_NOT_REQUIRED'
	| 'ROSTER_CONFIRMATION_REQUIRED'
	| 'ROSTER_CONFIRMATION_DONE'
	| 'ROSTER_CONFIRMATION_DECLINED';

export type DeputyModelConsentInput = {
	id?: string;
	recordId?: string;
	recordType?: DeputyConsentConsentRecordTypeInput;
	transactionId?: string;
	employeeId?: number;
	status?: DeputyConsentConsentStatusInput;
	description?: string;
	metadata?: DeputyModelShiftTypeConsentMetadataInput;
	creator?: number;
	createdAt?: string;
};

export type DeputyModelContractConfigCategoryInput =
	| 'CONTRACT_CONFIG_CATEGORY_UNKNOWN'
	| 'CONTRACT_CONFIG_CATEGORY_GLOBAL_SETTINGS'
	| 'CONTRACT_CONFIG_CATEGORY_JUNIOR_RATE'
	| 'CONTRACT_CONFIG_CATEGORY_CONTRACT_DETAILS'
	| 'CONTRACT_CONFIG_CATEGORY_PAY_POLICY_CONTEXT'
	| 'CONTRACT_CONFIG_CATEGORY_SHARED_CONTEXT'
	| 'CONTRACT_CONFIG_CATEGORY_EXPORT_CODE_TEMPLATE';

export type DeputyModelContractConfigStatusInput =
	| 'CONTRACT_CONFIG_STATUS_INACTIVE'
	| 'CONTRACT_CONFIG_STATUS_ACTIVE'
	| 'CONTRACT_CONFIG_STATUS_ARCHIVED';

export type DeputyModelCopyWorkbookRequestDataInput = {
	workbookId?: string;
	name?: string;
};

export type DeputyModelCreateWorkbookRequestDataInput = {
	name?: string;
	description?: string;
};

export type DeputyModelCustomFieldAnswerInput = {
	identifier?: string;
	system?: DeputyCustomFieldAnswerSystemInput;
	configs?: Array<DeputyModelCustomFieldAnswerConfigInput>;
	type?: DeputyModelCustomFieldAnswerTypeInput;
	action?: DeputyModelCustomFieldAnswerActionInput;
};

export type DeputyModelCustomFieldAnswerActionInput =
	| 'UNSPECIFIED_ACTION'
	| 'FILTER'
	| 'TOIL_ACCRUAL';

export type DeputyModelCustomFieldAnswerConfigInput = {
	operation?: string;
	values?: Array<string>;
};

export type DeputyModelCustomFieldAnswerTypeInput =
	| 'TYPE_UNSPECIFIED'
	| 'TYPE_LIST'
	| 'TYPE_BOOL'
	| 'TYPE_NUMBER'
	| 'TYPE_TEXT'
	| 'TYPE_BOOL_YES_COMMENT'
	| 'TYPE_BOOL_NO_COMMENT';

export type DeputyModelCustomFieldDataInput = {
	apiName?: string;
	data?: DeputyCustomFieldDataFieldDataInput;
};

export type DeputyModelDateRangeInput = {
	startDate?: string;
	endDate?: string;
};

export type DeputyModelDeclineStatusInput = 'DECLINED' | 'MANAGER_DECLINED';

export type DeputyModelEmbedPayloadInput = {
	workbookId?: string;
	workbookUrlId?: string;
	action?: string;
	isCustomWorkbook?: boolean;
};

export type DeputyModelEmployeeRoleInput = {
	id?: string;
	name?: string;
	rolePrivileges?: DeputyRoleRolePrivilegesInput;
};

export type DeputyModelEmploymentBasisInput =
	| 'UNKNOWN_BASIS'
	| 'INDIVIDUAL'
	| 'LABOUR_HIRE';

/** A break from an external source. */
export type DeputyModelExternalBreakInput = {
	externalId?: string;
	type?: string;
	breakMins?: number;
	breakStartDate?: string;
	breakStartTime?: string;
	breakEndDate?: string;
	breakEndTime?: string;
};

/** A shift from an external source, e.g. a spreadsheet. */
export type DeputyModelExternalShiftInput = {
	externalId?: string;
	startDate?: string;
	startTime?: string;
	endDate?: string;
	endTime?: string;
	employeeEmail?: string;
	location?: string;
	area?: string;
	note?: string;
	published?: boolean;
	open?: boolean;
	overrideWarning?: boolean;
	breaks?: Array<DeputyModelExternalBreakInput>;
	/** Note that some child shift fields may be ignored. */
	children?: Array<DeputyModelExternalShiftInput>;
	customFields?: Array<DeputyTenantsharedv2modelCustomFieldInput>;
	approvalRequired?: boolean;
};

export type DeputyModelFileFieldInput = {
	value?: number;
};

export type DeputyModelFwwPayPremiumsCreateRequestInput = {
	locationIds?: Array<number>;
	employeeIds?: Array<number>;
};

export type DeputyModelFwwShiftChangeConsentCreateRequestInput = {
	locationIds?: Array<number>;
	employeeIds?: Array<number>;
};

export type DeputyModelGenderTypeInput =
	| 'DEFAULT_GENDER'
	| 'PREFER_NOT_TO_SAY'
	| 'MALE'
	| 'FEMALE'
	| 'NON_BINARY';

export type DeputyModelGeoLocationInput = {
	latitude?: number;
	longitude?: number;
	accuracy?: number;
};

export type DeputyModelGetUsersByPermissionRequestDataInput = {
	permission?: string;
};

export type DeputyModelLaborModelRuleRequestInput = {
	id?: string;
	area?: number;
	metric?: string;
	metricValueType?: string;
	metricAmount?: number;
	laborAmount?: number;
	minLabor?: number;
	maxLabor?: number;
	coverage?: number;
	steps?: Array<DeputyModelStepInput>;
	maxMetricAmount?: number;
	timeframe?: number;
	useBuffers?: boolean;
	buffers?: DeputyModelBufferInput;
	subMetric?: string;
	task?: DeputyModelTaskRequestInput;
};

export type DeputyModelLeaveBalanceCreateInput = {
	employeeId?: number;
	leaveRuleId?: number;
	amount?: number;
};

export type DeputyModelLeaveStatusInput =
	| 'STATUS_AWAITING'
	| 'STATUS_APPROVED'
	| 'STATUS_DECLINED'
	| 'STATUS_CANCELLED'
	| 'STATUS_DATE_APPROVED'
	| 'STATUS_PAY_APPROVED';

export type DeputyModelListFieldInput = {
	value?: string;
};

export type DeputyModelLoadingLimitInput = {
	limitType?: string;
	limitPer?: string;
	customPeriod?: string;
	minValue?: number;
	maxValue?: number;
};

export type DeputyModelLocationsInput = {
	locationIds?: Array<number>;
};

export type DeputyModelMealBreakInput = {
	type?: DeputyTenantsharedv2modelBreakTypeInput;
	start?: string;
	end?: string;
	state?: DeputyModelBreakStateInput;
};

export type DeputyModelMealBreakSlotsWrapperInput = {
	slots?: Array<DeputyModelMealBreakInput>;
};

export type DeputyModelMetricInput = {
	timestamp?: string;
	employee?: number;
	area?: number;
	type?: string;
	reference?: string;
	value?: number;
	state?: DeputyV2modelStateInput;
	location?: number;
	id?: string;
	created?: string;
	modified?: string;
	payload?: string;
};

export type DeputyModelMultiListFieldInput = {
	value?: Array<string>;
};

export type DeputyModelPayCalendarOptionInput = {
	id?: number;
	startDate?: string;
	endDate?: string;
};

export type DeputyModelPayCentersInput = {
	payCenterIds?: Array<number>;
};

export type DeputyModelPayConfigInput = {
	roundUpHours?: boolean;
	loadingLimit?: DeputyModelLoadingLimitInput;
	classificationReference?: string;
};

export type DeputyModelPayCycleTypeInput =
	| 'UNKNOWN_CYCLE'
	| 'WEEKLY'
	| 'FORTNIGHTLY'
	| 'MONTHLY'
	| 'EVERY_3_WEEKS'
	| 'EVERY_4_WEEKS'
	| 'BIMONTHLY';

export type DeputyModelPayReturnOverrideInput = {
	payRuleId?: number;
	value?: number;
};

export type DeputyModelPayRuleRateTypeInput =
	| 'RATE_TYPE_UNKNOWN'
	| 'RATE_TYPE_ORDINARY'
	| 'RATE_TYPE_OVERTIME'
	| 'RATE_TYPE_PENALTY'
	| 'RATE_TYPE_NON_PAYABLE';

export type DeputyModelPronounsTypeInput =
	| 'NOT_SPECIFIED'
	| 'HE_HIM'
	| 'SHE_HER'
	| 'THEY_THEM'
	| 'CUSTOM';

/** - PUBLISH_NOTIFICATION_NONE: No notifications - PUBLISH_NOTIFICATION_SMS: SMS only - PUBLISH_NOTIFICATION_EMAIL_PUSH: Email and Push only - PUBLISH_NOTIFICATION_SMS_EMAIL_PUSH: SMS, Email, and Push notifications - PUBLISH_NOTIFICATION_SMS_CONFIRM: SMS with confirmation required */
export type DeputyModelPublishNotificationModeInput =
	| 'PUBLISH_NOTIFICATION_NONE'
	| 'PUBLISH_NOTIFICATION_SMS'
	| 'PUBLISH_NOTIFICATION_EMAIL_PUSH'
	| 'PUBLISH_NOTIFICATION_SMS_EMAIL_PUSH'
	| 'PUBLISH_NOTIFICATION_SMS_CONFIRM';

export type DeputyModelPublishedInput =
	| 'NOT_SPECIFIED'
	| 'TRUE'
	| 'ALL'
	| 'FALSE';

export type DeputyModelRateDetailInput = {
	agreementId?: number;
	contractId?: number;
	locationName?: string;
	areaRateId?: number;
	areaName?: string;
	areaId?: number;
	rate?: number;
};

export type DeputyModelRemoveSharedWorkbookAccessRequestDataInput = {
	userUuid?: string;
	removeTeamAccess?: boolean;
};

export type DeputyModelRenameHomeFolderWorkbookRequestDataInput = {
	workbookId?: string;
	name?: string;
};

export type DeputyModelShareWorkbookRequestDataInput = {
	workbookId?: string;
	userGrantRequestData?: Array<DeputyModelUserGrantRequestDataInput>;
	teamWorkbookPermission?: string;
	isCustomWorkbook?: boolean;
};

export type DeputyModelShiftConsentChangesetInput = {
	id?: number;
	shiftId?: number;
	consentTransactionId?: string;
	action?: DeputyShiftConsentChangesetShiftConsentActionInput;
	status?: DeputyShiftConsentChangesetShiftConsentStatusInput;
	newData?: DeputyShiftConsentChangesetShiftConsentChangesetDataInput;
	oldData?: DeputyShiftConsentChangesetShiftConsentChangesetDataInput;
	violatedRules?: Array<DeputyModelViolatedRulesInput>;
	creator?: number;
	createdAt?: string;
	modifiedAt?: string;
	consents?: Array<DeputyModelConsentInput>;
};

export type DeputyModelShiftOverrideInput = {
	shiftValidation?: boolean;
	publishValidation?: boolean;
	compliance?: DeputyModelComplianceInput;
};

export type DeputyModelShiftRequestInput = {
	start?: string;
	end?: string;
	mealbreakSlots?: Array<DeputyModelBreakInput>;
	area?: number;
	employee?: number;
	note?: string;
	isPublished?: boolean;
	isOpen?: boolean;
	approvalRequired?: boolean;
	confirmationStatus?: DeputyModelConfirmationStatusInput;
	confirmationNote?: string;
	swapStatus?: DeputyModelSwapStatusInput;
	shiftTemplate?: number;
	children?: Array<DeputyModelChildShiftCreateRequestInput>;
	customFields?: Array<DeputyTenantsharedv2modelCustomFieldInput>;
};

export type DeputyModelShiftTypeConsentMetadataInput = {
	comment?: string;
	extras?: Record<string, string>;
};

export type DeputyModelSlotTypeInput = 'BREAK' | 'WORK' | 'CUSTOM';

export type DeputyModelStepInput = {
	from?: number;
	to?: number;
	laborAmount?: number;
};

export type DeputyModelStringFieldInput = {
	value?: string;
};

export type DeputyModelSummaryBulkSelectionInput = {
	timesheetIds?: Array<number>;
	payCycleIds?: Array<number>;
};

export type DeputyModelSummaryFiltersInput = {
	companyPeriods?: DeputyModelCompanyPeriodsInput;
	payCalendar?: DeputyModelPayCalendarOptionInput;
	dateRange?: DeputyModelDateRangeInput;
	locations?: DeputyModelLocationsInput;
	payCenters?: DeputyModelPayCentersInput;
	employeeIds?: Array<number>;
	employeeSelectionMode?: DeputySummaryFiltersEmployeeSelectionModeInput;
};

export type DeputyModelSwapStatusInput =
	| 'SWAP_STATUS_NOT_REQUIRED'
	| 'SWAP_STATUS_PENDING_OUT'
	| 'SWAP_STATUS_PENDING_IN'
	| 'SWAP_STATUS_PENDING_IN_OUT'
	| 'SWAP_STATUS_PENDING_APPROVAL'
	| 'SWAP_STATUS_APPROVED'
	| 'SWAP_STATUS_CANCELLED'
	| 'SWAP_STATUS_DECLINED';

export type DeputyModelTaskRequestInput = {
	taskId?: number;
	taskGroupType?: string;
};

export type DeputyModelTemplateTypeInput =
	| 'TYPE_UNKNOWN'
	| 'DEPUTY_TEMPLATE'
	| 'CUSTOMER_TEMPLATE';

export type DeputyModelTimesheetBreakInput = {
	duration?: number;
	startTimeOffset?: number;
	breakType?: DeputyTenanttsav2modelBreakTypeInput;
};

export type DeputyModelTimesheetPayReturnInput = {
	id?: number;
	payRuleId?: number;
	value?: number;
	cost?: number;
	overridden?: boolean;
	overrideComment?: string;
	toilValue?: number;
	toilMultiplier?: number;
};

export type DeputyModelTrainingRecordInput = {
	id?: string;
	module?: string;
	trainingDate?: string;
	expiryDate?: string;
	isActive?: boolean;
	comment?: string;
	createdAt?: string;
	modifiedAt?: string;
};

export type DeputyModelTrainingRequirementInput = {
	module?: string;
};

export type DeputyModelUserGrantRequestDataInput = {
	userUuid?: string;
	workbookPermission?: string;
};

export type DeputyModelValidationFlagInput =
	| 'VALIDATION_FLAG_NONE'
	| 'VALIDATION_FLAG_GENERIC_ERROR'
	| 'VALIDATION_FLAG_DIFFERS_FROM_ROSTER'
	| 'VALIDATION_FLAG_SHORTER_THAN_ROSTER'
	| 'VALIDATION_FLAG_LONGER_THAN_ROSTER'
	| 'VALIDATION_FLAG_NO_MEALBREAK'
	| 'VALIDATION_FLAG_SHORTER_MEALBREAK'
	| 'VALIDATION_FLAG_LONGER_MEALBREAK'
	| 'VALIDATION_FLAG_LATE_MEALBREAK'
	| 'VALIDATION_FLAG_INSUFFICIENT_MEALBREAK'
	| 'VALIDATION_FLAG_OUTSIDE_GEO_BOUNDARIES'
	| 'VALIDATION_FLAG_SHIFT_PLAN_ISSUES'
	| 'VALIDATION_FLAG_NO_START_PHOTO'
	| 'VALIDATION_FLAG_NO_END_PHOTO'
	| 'VALIDATION_FLAG_PHOTO_DOES_NOT_MATCH'
	| 'VALIDATION_FLAG_CLOSED_BY_SYSTEM'
	| 'VALIDATION_FLAG_SHORTER_REST_BREAK'
	| 'VALIDATION_FLAG_SHORTER_MEAL_BREAK'
	| 'VALIDATION_FLAG_MISSED_SCHEDULE_BREAK'
	| 'VALIDATION_FLAG_ATTESTATION_PREVENT_CLOCK_IN'
	| 'VALIDATION_FLAG_ATTESTATION_NOTIFY_MANAGER';

export type DeputyModelViewTypeInput =
	| 'DAILY'
	| 'DAILY_EMP'
	| 'WEEKLY'
	| 'WEEKLY_EMPLOYEE'
	| 'FORTNIGHTLY'
	| 'FORTNIGHTLY_EMP'
	| 'MONTHLY_EMPLOYEE'
	| 'FOURWEEKLY_EMP'
	| 'MONTHLY';

export type DeputyModelViolatedRulesInput = {
	ruleCode?: string;
	warning?: DeputyModelViolatedRulesWarningInput;
	ruleConfigs?: Array<DeputyModelViolatedRulesRuleConfigInput>;
};

export type DeputyModelViolatedRulesOperationInput =
	| 'NOT_SPECIFIED'
	| 'GREATER_THAN'
	| 'LESS_THAN'
	| 'GREATER_THAN_OR_EQUAL'
	| 'LESS_THAN_OR_EQUAL'
	| 'EQUAL'
	| 'NOT_EQUAL';

export type DeputyModelViolatedRulesRuleConfigInput = {
	field?: string;
	operation?: DeputyModelViolatedRulesOperationInput;
	value?: string;
	gap?: number;
	space?: number;
};

export type DeputyModelViolatedRulesWarningInput = {
	message?: string;
};

export type DeputyModelWebhookTriggerOptionsInput = {
	forceImmediate?: boolean;
	bulkMode?: boolean;
	maxBatchSize?: number;
};

export type DeputyModelWorkPeriodInput = {
	cycle?: DeputyWorkPeriodCycleInput;
	dayOfWeek?: DeputyModelWorkPeriodDayOfWeekInput;
	/** Must refer to a day of the week matching `dayOfWeek`, otherwise an error occurs. */
	startDate?: string;
	startCycleDate?: string;
	endCycleDate?: string;
	endDate?: string;
	baselineDate?: string;
	baselineComment?: string;
	changesReason?: DeputyWorkPeriodChangesReasonInput;
	metadata?: string;
};

export type DeputyModelWorkPeriodDayOfWeekInput =
	| 'SUNDAY'
	| 'MONDAY'
	| 'TUESDAY'
	| 'WEDNESDAY'
	| 'THURSDAY'
	| 'FRIDAY'
	| 'SATURDAY';

export type DeputyModelWorkplaceInput = {
	id?: string;
	location?: DeputyModelWorkplaceLocationOptionsInput;
	sortOrder?: number;
	agreement?: DeputyModelAgreementInput;
	createdAt?: string;
	modifiedAt?: string;
};

export type DeputyModelWorkplaceLocationOptionsInput = {
	id?: string;
	name?: string;
};

/** In the code this is also referred to as employment status (employment_status DB table column). */
export type DeputyTenantcompliancev2modelEmploymentTypeInput =
	| 'EMPLOYMENT_TYPE_UNKNOWN'
	| 'EMPLOYMENT_TYPE_FULL_TIME'
	| 'EMPLOYMENT_TYPE_PART_TIME'
	| 'EMPLOYMENT_TYPE_CASUAL'
	| 'EMPLOYMENT_TYPE_CONTRACTOR'
	| 'EMPLOYMENT_TYPE_HOURLY'
	| 'EMPLOYMENT_TYPE_SALARY'
	| 'EMPLOYMENT_TYPE_GENERIC';

export type DeputyTenantcompliancev2modelPayRuleInput = {
	id?: number;
	title?: string;
	value?: number;
	remunerationBy?: DeputyPayRuleRemunerationByInput;
	remunerationType?: DeputyPayRuleRemunerationTypeInput;
	isExported?: boolean;
	payrollCategory?: string;
	payPortionRule?: DeputyPayRulePayPortionRuleInput;
	rateType?: DeputyModelPayRuleRateTypeInput;
	comment?: string;
	operationalUnitIds?: Array<number>;
	calculationRuleId?: string;
	calculationTypeId?: string;
	filter?: DeputyV2modelFilterInput;
	localContext?: string;
	rateTag?: string;
	payConfig?: DeputyModelPayConfigInput;
	levelIds?: Array<number>;
	levelAssnType?: number;
	stpClass?: string;
	stpCode?: string;
	toilMultiplier?: number;
	leaveRuleId?: number;
	payrollTaxCode?: string;
};

export type DeputyTenantemployeev2modelAddressInput = {
	id?: string;
	contactName?: string;
	unitNo?: string;
	streetNo?: string;
	suiteNo?: string;
	poBox?: string;
	street?: string;
	street2?: string;
	suburb?: string;
	state?: DeputyModelAddressStateInput;
	postcode?: string;
	country?: string;
	phone?: string;
	notes?: string;
	format?: string;
	createdAt?: string;
	modifiedAt?: string;
};

export type DeputyTenantemployeev2modelContactInput = {
	id?: string;
	phone1?: string;
	phone2?: string;
	phone3?: string;
	fax?: string;
	phone1Type?: string;
	phone2Type?: string;
	phone3Type?: string;
	primaryPhone?: string;
	email1?: string;
	email1Type?: string;
	email2Type?: string;
	email2?: string;
	primaryEmail?: string;
	im1?: string;
	im2?: string;
	im1Type?: string;
	im2Type?: string;
	web?: string;
	notes?: string;
	saved?: boolean;
	createdAt?: string;
	modifiedAt?: string;
};

export type DeputyTenantemployeev2modelEmployeeInput = {
	id?: string;
	externalId?: string;
	primaryLocation?: DeputyTenantemployeev2modelEmployeeLocationInput;
	firstName?: string;
	lastName?: string;
	displayName?: string;
	otherName?: string;
	salutation?: string;
	pronouns?: DeputyEmployeePronounsOptionsInput;
	customPronouns?: string;
	photo?: string;
	mainAddress?: DeputyTenantemployeev2modelAddressInput;
	postalAddress?: DeputyTenantemployeev2modelAddressInput;
	contact?: DeputyTenantemployeev2modelContactInput;
	emergencyAddress?: DeputyTenantemployeev2modelAddressInput;
	dateOfBirth?: string;
	gender?: DeputyEmployeeGenderOptionsInput;
	user?: DeputyV2modelUserInput;
	active?: boolean;
	startDate?: string;
	terminationDate?: string;
	employmentEndDate?: string;
	employmentEndReason?: string;
	employmentEndSentiment?: string;
	employmentEndComment?: string;
	stressProfile?: DeputyV2modelStressProfileInput;
	trainingRecords?: Array<DeputyModelTrainingRecordInput>;
	/** Job Title - i.e. name of the role. */
	position?: string;
	higherDuty?: boolean;
	role?: DeputyModelEmployeeRoleInput;
	allowAppraisal?: boolean;
	externalLinkId?: string;
	history?: string;
	DPAgreedHours?: number;
	workplaces?: Array<DeputyModelWorkplaceInput>;
	customFieldData?: Array<DeputyModelCustomFieldDataInput>;
	createdAt?: string;
	modifiedAt?: string;
};

export type DeputyTenantemployeev2modelEmployeeLocationInput = {
	id?: string;
	name?: string;
};

export type DeputyTenantlocationv2modelAddressInput = {
	id?: number;
	street?: string;
	state?: string;
	postcode?: string;
	country?: string;
	verifiedAt?: string;
	note?: string;
	print?: string;
};

export type DeputyTenantschedulev2modelShiftInput = {
	id?: number;
	start?: string;
	end?: string;
	mealbreakDuration?: number;
	mealbreakSlots?: Array<DeputyModelBreakInput>;
	duration?: number;
	cost?: number;
	area?: number;
	employee?: number;
	note?: string;
	warning?: string;
	warningOverrideComment?: string;
	isPublished?: boolean;
	timesheet?: number;
	isOpen?: boolean;
	approvalRequired?: boolean;
	confirmationStatus?: DeputyModelConfirmationStatusInput;
	confirmationNote?: string;
	confirmedByWhom?: number;
	confirmedAt?: string;
	swapStatus?: DeputyModelSwapStatusInput;
	swapApprovedBy?: number;
	shiftTemplate?: number;
	children?: Array<DeputyV2modelChildShiftInput>;
	canEdit?: boolean;
	customFields?: Array<DeputyTenantsharedv2modelCustomFieldInput>;
	customFieldData?: number;
	creator?: number;
	createdAt?: string;
	modifiedAt?: string;
	consentChangesets?: Array<DeputyModelShiftConsentChangesetInput>;
	areaName?: string;
	location?: number;
	locationName?: string;
};

export type DeputyTenantsharedv2modelBreakTypeInput =
	| 'MEAL_BREAK'
	| 'REST_BREAK';

export type DeputyTenantsharedv2modelCustomFieldInput = {
	id?: string;
	booleanField?: DeputyModelBooleanFieldInput;
	stringField?: DeputyModelStringFieldInput;
	listField?: DeputyModelListFieldInput;
	multiListField?: DeputyModelMultiListFieldInput;
	fileField?: DeputyModelFileFieldInput;
	employeeVisible?: boolean;
};

export type DeputyTenanttsav2modelBreakTypeInput =
	| 'NO_TYPE'
	| 'MEAL_BREAK'
	| 'REST_BREAK';

export type DeputyV2employeeContractsmodelEmploymentCategoryInput =
	| 'UNKNOWN_CATEGORY'
	| 'PERMANENT'
	| 'TEMPORARY';

export type DeputyV2employeeContractsmodelEmploymentTypeInput =
	| 'UNKNOWN_TYPE'
	| 'FULL_TIME'
	| 'PART_TIME'
	| 'CASUAL';

export type DeputyV2modelAgreedHourInput = {
	threshold?: number;
	applyThreshold?: boolean;
	workPeriod?: DeputyModelWorkPeriodInput;
	details?: DeputyModelAgreedHourDetailsInput;
	workingDaysPerCycle?: number;
	status?: DeputyModelAgreedHourStatusInput;
	statusDate?: string;
	comment?: string;
	effectiveDate?: string;
};

export type DeputyV2modelChildShiftInput = {
	id?: number;
	start?: string;
	end?: string;
	cost?: number;
	area?: number;
	canEdit?: boolean;
	parentId?: number;
	isOpen?: boolean;
	approvalRequired?: boolean;
	isPublished?: boolean;
	confirmationStatus?: DeputyModelConfirmationStatusInput;
	confirmedByWhom?: number;
	confirmedAt?: string;
	creator?: number;
	createdAt?: string;
	modifiedAt?: string;
	warning?: string;
	warningOverrideComment?: string;
	areaName?: string;
	location?: number;
	locationName?: string;
};

export type DeputyV2modelContractConfigInput = {
	id?: number;
	contractId?: number;
	category?: DeputyModelContractConfigCategoryInput;
	config?: string;
	status?: DeputyModelContractConfigStatusInput;
};

export type DeputyV2modelFilterInput = {
	customFieldAnswers?: Array<DeputyModelCustomFieldAnswerInput>;
	recurrenceRule?: string;
	shiftSchedulingType?: DeputyFilterShiftSchedulingTypeInput;
	shiftStartTimeRange?: string;
	shiftEndTimeRange?: string;
	rRulePublicHolidayInclusion?: DeputyFilterRRulePublicHolidayInclusionTypeInput;
	particularDate?: string;
	applyOncePerDay?: boolean;
	areaNames?: Array<string>;
	trainingRequirements?: Array<DeputyModelTrainingRequirementInput>;
};

export type DeputyV2modelLeaveAbsenceInput = {
	leaveRuleId?: number;
	startTime?: string;
	endTime?: string;
};

export type DeputyV2modelLeaveConfigInput = {
	leaveManagementEnabled?: boolean;
	perEmployeeEntitlementsEnabled?: boolean;
	perEmployeeStandardDayEnabled?: boolean;
};

export type DeputyV2modelRoleInput = 'EMPLOYEE' | 'MANAGER';

export type DeputyV2modelStateInput = 'ACTUAL' | 'PLAN' | 'FORECAST' | 'BUDGET';

export type DeputyV2modelStressProfileInput = {
	id?: string;
	name?: string;
	maxHoursPerShift?: number;
	maxHoursPerPeriod?: number;
	maxDaysPerPeriod?: number;
	maxHoursPerDay?: number;
	gapHoursBetweenShifts?: number;
	customRules?: string;
	createdAt?: string;
	modifiedAt?: string;
};

export type DeputyV2modelUserInput = {
	login?: string;
	pin?: number;
	sendInvite?: boolean;
	sendOnlyKioskInfo?: boolean;
	partnerUserId?: string;
};

export type DeputyAccessManagementCreateRoleResponse = {
	success?: boolean | null;
	role?: DeputyTenantauthv2modelEmployeeRole | null;
	error?: string | null;
};

export type DeputyAccessManagementDeleteRoleResponse = {
	success?: boolean | null;
};

export type DeputyAccessManagementGetEmployeeRoleResponse = {
	success?: boolean | null;
	role?: DeputyTenantauthv2modelEmployeeRole | null;
};

export type DeputyAccessManagementGetPrivilegeHierarchyResponse = {
	success?: boolean | null;
	privilegeCategories?: Array<DeputyModelPrivilegeCategory> | null;
};

export type DeputyAccessManagementListEmployeeByRoleResponse = {
	success?: boolean | null;
	employees?: Array<DeputyTenantauthv2modelEmployee> | null;
	total?: number | null;
};

export type DeputyAccessManagementListEmployeeRoleHistoryResponse = {
	success?: boolean | null;
	changes?: Array<DeputyModelEmployeeRoleHistory> | null;
};

export type DeputyAccessManagementListRoleResponse = {
	success?: boolean | null;
	roles?: Array<DeputyTenantauthv2modelEmployeeRole> | null;
};

export type DeputyAccountStatsGetPayCalendarCoverageResponse = {
	success?: boolean | null;
	data?: DeputyAccountStatsGetPayCalendarCoverageResponseData | null;
};

export type DeputyAccountStatsGetPayCalendarCoverageResponseData = {
	employeesWithPayCalendar?: number | null;
	totalActiveEmployees?: number | null;
};

export type DeputyAccountStatsGetPayRateCoverageResponse = {
	success?: boolean | null;
	data?: DeputyAccountStatsGetPayRateCoverageResponseData | null;
};

export type DeputyAccountStatsGetPayRateCoverageResponseData = {
	employeesWithPayRates?: number | null;
	totalActiveEmployees?: number | null;
};

export type DeputyAddress = {
	Id?: number | null;
	ContactName?: string | null;
	UnitNo?: string | null;
	StreetNo?: string | null;
	SuiteNo?: string | null;
	PoBox?: string | null;
	Street1?: string | null;
	Street2?: string | null;
	City?: string | null;
	State?: string | null;
	Postcode?: string | null;
	Country?: number | null;
	Phone?: string | null;
	Notes?: string | null;
	Format?: number | null;
	Saved?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Verified?: string | null;
};

export type DeputyAgreedHourArchiveResponse = {
	success?: boolean | null;
	error?: string | null;
};

export type DeputyAgreedHourArea = {
	id?: number | null;
	operationalUnitName?: string | null;
	company?: number | null;
	companyName?: string | null;
	trainingModuleIds?: Array<number> | null;
};

export type DeputyAgreedHourBatchUpdateResponse = {
	success?: boolean | null;
	successfulEmployeeIds?: Array<number> | null;
	failedEmployeeIds?: Array<number> | null;
};

export type DeputyAgreedHourConsentRecordsResponse = {
	consentRecords?: Array<DeputyModelConsent> | null;
	error?: string | null;
};

export type DeputyAgreedHourConsentResponse = {
	success?: boolean | null;
	error?: string | null;
};

export type DeputyAgreedHourDeleteResponse = {
	success?: boolean | null;
	error?: string | null;
};

export type DeputyAgreedHourDiffResponse = {
	success?: boolean | null;
	agreedHour?: DeputyV2modelAgreedHour | null;
	error?: string | null;
};

export type DeputyAgreedHourEmployeeNotificationResponse = {
	success?: boolean | null;
	error?: string | null;
};

export type DeputyAgreedHourGetAreasResponse = {
	areas?: Array<DeputyAgreedHourArea> | null;
	error?: string | null;
};

export type DeputyAgreedHourGetConfigurationResponse = {
	configuration?: DeputyTenantagreedHoursv2modelConfiguration | null;
	error?: string | null;
};

export type DeputyAgreedHourGetResponse = {
	agreedHour?: DeputyV2modelAgreedHour | null;
	error?: string | null;
};

export type DeputyAgreedHourPostResponse = {
	success?: boolean | null;
	agreedHour?: DeputyV2modelAgreedHour | null;
	error?: string | null;
};

export type DeputyAgreedHourWeekWeekIndex = string;

export type DeputyAgreementContractOptions = {
	id?: string | null;
	name?: string | null;
	contractEmploymentType?: string | null;
	countryCode?: string | null;
	awardCode?: string | null;
	overridePayRules?: Array<DeputyAgreementOverridePayRules> | null;
};

export type DeputyAgreementLevelDetail = {
	levelId?: string | null;
	levelName?: string | null;
	levelContractId?: string | null;
};

export type DeputyAgreementOverridePayRules = {
	payRuleId?: string | null;
	hourlyRate?: number | null;
};

export type DeputyAgreementPayCalendarOptions = {
	id?: string | null;
};

export type DeputyAlsoWorkingResponseEmployeeProfile = {
	id?: number | null;
	displayName?: string | null;
	photoUrl?: string | null;
};

export type DeputyApplicableRangeSummaryResponseApplicableRange = {
	boundary?: string | null;
	payCycleId?: number | null;
	dateFrom?: string | null;
	dateTo?: string | null;
};

export type DeputyApplicableRangeSummaryResponseApplicableRangeTimesheet = {
	id?: number | null;
	startTime?: string | null;
	endTime?: string | null;
	timeApproved?: boolean | null;
	payRuleApproved?: boolean | null;
	discarded?: boolean | null;
	employeeId?: number | null;
};

export type DeputyAreaManagementListByEmployeeIdResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelAreaManagement> | null;
};

export type DeputyAreaProfileAreaInUseResponse = {
	success?: boolean | null;
	data?: Array<DeputyAreaProfileAreaInUseResponseData> | null;
};

export type DeputyAreaProfileAreaInUseResponseData = {
	areaId?: number | null;
	usedInTimesheet?: boolean | null;
	usedInRoster?: boolean | null;
};

export type DeputyAreaProfileCreateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelAreaProfile | null;
};

export type DeputyAreaProfileDeleteResponse = {
	success?: boolean | null;
};

export type DeputyAreaProfileEmployeeTrainedResponse = {
	success?: boolean | null;
	data?: DeputyAreaProfileEmployeeTrainedResponseData | null;
};

export type DeputyAreaProfileEmployeeTrainedResponseData = {
	areas?: Array<number> | null;
};

export type DeputyAreaProfileGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelAreaProfile | null;
};

export type DeputyAreaProfileListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelAreaProfile> | null;
	/** Cursor to fetch the next page of results. Base64 encoded value. Present only if more results are available. Empty string if this is the last page. */
	nextCursor?: string | null;
};

export type DeputyAreaProfileUpdateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelAreaProfile | null;
};

export type DeputyAreaRateBatchSaveResponse = {
	success?: boolean | null;
	errors?: Array<DeputyAreaRateSaveError> | null;
};

export type DeputyAreaRateGetResponse = {
	success?: boolean | null;
	areaRates?: Array<DeputyV2modelAreaRate> | null;
	contracts?: Array<DeputyTenantareaRatev2modelContract> | null;
};

export type DeputyAreaRateSaveError = {
	employeeId?: number | null;
	areaRateId?: number | null;
	areaId?: number | null;
	message?: string | null;
};

export type DeputyAutoBuildAutobuildResponse = {
	success?: boolean | null;
	metadata?: DeputyAutoBuildAutobuildResponseMetadata | null;
};

export type DeputyAutoBuildAutobuildResponseMetadata = {
	operation?: DeputyAutoBuildOperation | null;
};

/** Operation tracking information for asynchronous APIs. */
export type DeputyAutoBuildOperation = {
	/** Unique identifier for the operation. Use this to poll /operations/v2/operations/{id} for status updates. */
	operationId?: string | null;
};

export type DeputyAvailabilityDeleteResponse = {
	success?: boolean | null;
};

export type DeputyAvailabilityGetResponse = {
	success?: boolean | null;
	data?: DeputyModelEmployeeAvailability | null;
};

export type DeputyAvailabilityListResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelEmployeeAvailability> | null;
};

export type DeputyAwardListResponse = {
	success?: boolean | null;
	data?: Array<DeputyTenantcompliancev2modelAward> | null;
};

/** A message type used to describe a single bad request field. */
export type DeputyBadRequestFieldViolation = {
	/** A path that leads to a field in the request body. The value will be a sequence of dot-separated identifiers that identify a protocol buffer field. Consider the following: message CreateContactRequest { message EmailAddress { enum Type { TYPE_UNSPECIFIED = 0; HOME = 1; WORK = 2; } optional string… */
	field?: string | null;
	/** A description of why the request element is bad. */
	description?: string | null;
	/** The reason of the field-level error. This is a constant value that identifies the proximate cause of the field-level error. It should uniquely identify the type of the FieldViolation within the scope of the google.rpc.ErrorInfo.domain. This should be at most 63 characters and match a regular… */
	reason?: string | null;
	/** Provides a localized error message for field-level errors that is safe to return to the API consumer. */
	localizedMessage?: DeputyRpcLocalizedMessage | null;
};

export type DeputyBusinessDetailsGetBusinessDetailsResponse = {
	success?: boolean | null;
	data?: DeputyV2modelBusinessDetails | null;
};

export type DeputyBusinessDetailsUpdateBusinessDetailsResponse = {
	success?: boolean | null;
	data?: DeputyV2modelBusinessDetails | null;
};

export type DeputyBusinessSettingGetAllVisibleEmployeeRolesIncludeAdvisorResponse =
	{
		success?: boolean | null;
		roles?: Array<DeputyV2BusinessSettingRole> | null;
	};

export type DeputyBusinessSettingGetAllVisibleEmployeeRolesResponse = {
	success?: boolean | null;
	roles?: Array<DeputyV2BusinessSettingRole> | null;
};

export type DeputyBusinessSettingGetEmployeeRoleIDsWithTwoFAEnforcedResponse = {
	success?: boolean | null;
	roles?: Array<DeputyV2BusinessSettingRole> | null;
};

export type DeputyBusinessSettingGetSettingResponse = {
	success?: boolean | null;
	settings?: Array<DeputyModelSetting> | null;
};

export type DeputyBusinessSettingSettingGroup = {
	title?: string | null;
	description?: string | null;
	configKey?: string | null;
	templates?: Array<DeputyModelTemplate> | null;
};

export type DeputyBusinessSettingTemplateResponse = {
	success?: boolean | null;
	groups?: Array<DeputyBusinessSettingSettingGroup> | null;
};

export type DeputyCalculationTypeCalculationTypeCategory = string;

export type DeputyCalculationTypeRuleType = string;

export type DeputyCalculationTypeSearchResponse = {
	success?: boolean | null;
	data?: Array<DeputyCompliancev2modelCalculationType> | null;
};

export type DeputyCancelDisputeAttestationResponseCancelDisputeAttestationResponseBody =
	{
		status?: string | null;
	};

export type DeputyCategory = {
	Id?: number | null;
	Category?: string | null;
	Group?: string | null;
	SortOrder?: number | null;
	Stafflog?: boolean | null;
	System?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyCheckConsentResponseAggregated = {
	totalConsentRequired?: number | null;
};

export type DeputyCheckConsentResponseViolatedRule = {
	ruleCode?: string | null;
	warning?: DeputyScheduleShiftCheckConsentResponseWarning | null;
	ruleConfigs?: Array<DeputyScheduleShiftCheckConsentResponseRuleConfig> | null;
};

export type DeputyComment = {
	Id?: number | null;
	Orm?: string | null;
	RecId?: number | null;
	InFeed?: boolean | null;
	IgnorePermission?: boolean | null;
	Comment?: string | null;
	File?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	FileObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyCompany = {
	Id?: number | null;
	Portfolio?: number | null;
	Code?: string | null;
	Active?: boolean | null;
	ParentCompany?: number | null;
	CompanyName?: string | null;
	TradingName?: string | null;
	BusinessNumber?: string | null;
	CompanyNumber?: string | null;
	IsWorkplace?: boolean | null;
	IsPayrollEntity?: boolean | null;
	PayrollExportCode?: string | null;
	Address?: number | null;
	Contact?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	ParentCompanyObject?: Record<string, DeputyJsonValue> | null;
	AddressObject?: Record<string, DeputyJsonValue> | null;
	ContactObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyCompanyPeriod = {
	Id?: number | null;
	Start?: number | null;
	DateStart?: string | null;
	End?: number | null;
	DateEnd?: string | null;
	Company?: number | null;
	PayPeriod?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	CompanyObject?: Record<string, DeputyJsonValue> | null;
	PayPeriodObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyConcurrentLeaveCapConfigGetConcurrentLeaveCapConfigResponse =
	{
		success?: boolean | null;
		data?: DeputyV2modelConcurrentLeaveCapConfig | null;
	};

export type DeputyConfig = {
	name?: DeputyConfigConfigName | null;
	value?: string | null;
};

export type DeputyConfigConfigName = string;

export type DeputyConfigurationBehaviour = string;

export type DeputyConfigurationNeedsEmployeeApproval = string;

export type DeputyConfirmAttestationResponseConfirmAttestationResponseBody = {
	status?: string | null;
};

export type DeputyConsentConsentAction = string;

export type DeputyConsentConsentRecordType = string;

export type DeputyConsentConsentStatus = string;

export type DeputyContact = {
	Id?: number | null;
	Phone1?: string | null;
	Phone2?: string | null;
	Phone3?: string | null;
	Fax?: string | null;
	Phone1Type?: string | null;
	Phone2Type?: string | null;
	Phone3Type?: string | null;
	PrimaryPhone?: number | null;
	Email1?: string | null;
	Email1Type?: string | null;
	Email2Type?: string | null;
	Email2?: string | null;
	PrimaryEmail?: number | null;
	Im1?: string | null;
	Im2?: string | null;
	Im1Type?: string | null;
	Im2Type?: string | null;
	Web?: string | null;
	Notes?: string | null;
	Saved?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyContractConfigBatchSaveResponse = {
	success?: boolean | null;
	error?: string | null;
	requiresConfirmation?: boolean | null;
};

export type DeputyContractExportJsonResponse = {
	success?: boolean | null;
	data?: string | null;
};

export type DeputyContractGetByIdResponse = {
	success?: boolean | null;
	data?: DeputyTenantcompliancev2modelContract | null;
};

export type DeputyContractGetEmployeesByContractIdResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelEmployeeProfilePayRate> | null;
};

export type DeputyContractImportJsonResponse = {
	success?: boolean | null;
	newContractId?: number | null;
};

export type DeputyContractListGetContractListResponse = {
	success?: boolean | null;
	nextPageToken?: string | null;
	totalCount?: number | null;
	data?: Array<DeputyModelContractListItem> | null;
};

export type DeputyContractPayRuleOrderingResponse = {
	success?: boolean | null;
	requiresConfirmation?: boolean | null;
};

export type DeputyContractUpdateJsonResponse = {
	success?: boolean | null;
};

export type DeputyContractUpdateResponse = {
	success?: boolean | null;
};

export type DeputyCopyResponseCopyResponseData = {
	/** Job ID for tracking the copy operation. Use this to poll /management/v2/shifts/copy/job/{jobId} for status updates. */
	jobId?: string | null;
};

/** Current state of the copy operation. - NOT_STARTED: Copy operation has not started yet. - IN_PROGRESS: Copy operation is currently in progress. - FINISHED: Copy operation has completed (either successfully or with failures). */
export type DeputyCopyStatusResponseCopyState = string;

export type DeputyCopyStatusResponseCopyStatusData = {
	/** Current state of the copy operation. */
	state?: DeputyCopyStatusResponseCopyState | null;
	/** List of shift IDs that were successfully copied. */
	succeed?: Array<number> | null;
	/** List of shift IDs that failed to copy. */
	failed?: Array<number> | null;
};

export type DeputyCountry = {
	Id?: number | null;
	Code?: string | null;
	CodeA3?: string | null;
	Region?: string | null;
	Active?: boolean | null;
	SortOrder?: number | null;
	Country?: string | null;
	ZipValidatePreg?: string | null;
	PhoneDisplayPreg?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyCreateFileResponse = {
	success?: boolean | null;
	data?: DeputyCreateFileResponseCreateFileResponseBody | null;
};

export type DeputyCreateFileResponseCreateFileResponseBody = {
	file?: DeputyModelFile | null;
	filePreviews?: Array<DeputyModelFilePreview> | null;
};

export type DeputyCustomAppData = {
	Id?: number | null;
	DocumentId?: string | null;
	/** The stored record. The live API answers an object; the reference gives a JSON string. */
	Data?: (Record<string, DeputyJsonValue> | string) | null;
	KeyInt?: number | null;
	KeyString?: string | null;
	Label?: string | null;
	OperationalUnit?: number | null;
	Employee?: number | null;
	/** Who may read the record. The live API answers an object such as {"com":"0","wkp":"0"} or a string. */
	Permission?: (Record<string, DeputyJsonValue> | string) | null;
	Deleted?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyCustomField = {
	Id?: number | null;
	System?: string | null;
	Name?: string | null;
	ApiName?: string | null;
	DeputyField?: string | null;
	SortOrder?: number | null;
	Default?: string | null;
	Type?: number | null;
	DisplayTiming?: number | null;
	ConditionalRules?: string | null;
	Action?: number | null;
	Published?: number | null;
	Valuelist?: string | null;
	Visible?: boolean | null;
	EmployeeVisible?: boolean | null;
	TriggerScript?: number | null;
	Validation?: string | null;
	Helptext?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	TriggerScriptObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyCustomFieldAnswerSystem = string;

export type DeputyCustomFieldData = {
	Id?: number | null;
	System?: string | null;
	F01?: string | null;
	F02?: string | null;
	F03?: string | null;
	F04?: string | null;
	F05?: string | null;
	F06?: string | null;
	F07?: string | null;
	F08?: string | null;
	F09?: string | null;
	F10?: string | null;
	F11?: string | null;
	F12?: string | null;
	F13?: string | null;
	F14?: string | null;
	F15?: string | null;
	F16?: string | null;
	F17?: string | null;
	F18?: string | null;
	F19?: string | null;
	F20?: string | null;
	F21?: string | null;
	F22?: string | null;
	F23?: string | null;
	F24?: string | null;
	F25?: string | null;
	F26?: string | null;
	F27?: string | null;
	F28?: string | null;
	F29?: string | null;
	F30?: string | null;
	F31?: string | null;
	F32?: string | null;
	F33?: string | null;
	F34?: string | null;
	F35?: string | null;
	F36?: string | null;
	F37?: string | null;
	F38?: string | null;
	F39?: string | null;
	F40?: string | null;
	F41?: string | null;
	F42?: string | null;
	F43?: string | null;
	F44?: string | null;
	F45?: string | null;
	F46?: string | null;
	F47?: string | null;
	F48?: string | null;
	F49?: string | null;
	F50?: string | null;
	F51?: string | null;
	F52?: string | null;
	F53?: string | null;
	F54?: string | null;
	F55?: string | null;
	F56?: string | null;
	F57?: string | null;
	F58?: string | null;
	F59?: string | null;
	F60?: string | null;
	F61?: string | null;
	F62?: string | null;
	F63?: string | null;
	F64?: string | null;
	F65?: string | null;
	F66?: string | null;
	F67?: string | null;
	F68?: string | null;
	F69?: string | null;
	F70?: string | null;
	F71?: string | null;
	F72?: string | null;
	F73?: string | null;
	F74?: string | null;
	F75?: string | null;
	F76?: string | null;
	F77?: string | null;
	F78?: string | null;
	F79?: string | null;
	F80?: string | null;
	F81?: string | null;
	F82?: string | null;
	F83?: string | null;
	F84?: string | null;
	F85?: string | null;
	F86?: string | null;
	F87?: string | null;
	F88?: string | null;
	F89?: string | null;
	F90?: string | null;
	F91?: string | null;
	F92?: string | null;
	F93?: string | null;
	F94?: string | null;
	F95?: string | null;
	F96?: string | null;
	F97?: string | null;
	F98?: string | null;
	F99?: string | null;
	F100?: string | null;
	F101?: string | null;
	F102?: string | null;
	F103?: string | null;
	F104?: string | null;
	F105?: string | null;
	F106?: string | null;
	F107?: string | null;
	F108?: string | null;
	F109?: string | null;
	F110?: string | null;
	F111?: string | null;
	F112?: string | null;
	F113?: string | null;
	F114?: string | null;
	F115?: string | null;
	F116?: string | null;
	F117?: string | null;
	F118?: string | null;
	F119?: string | null;
	F120?: string | null;
	F121?: string | null;
	F122?: string | null;
	F123?: string | null;
	F124?: string | null;
	F125?: string | null;
	F126?: string | null;
	F127?: string | null;
	F128?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyCustomFieldDataFieldData = {
	stringField?: DeputyFieldDataStringFieldData | null;
	numberField?: DeputyFieldDataNumberFieldData | null;
	booleanField?: DeputyFieldDataBooleanFieldData | null;
	listField?: DeputyFieldDataListFieldData | null;
	multiListField?: DeputyFieldDataMultiListFieldData | null;
	fileField?: DeputyFieldDataFileFieldData | null;
	booleanWithCommentField?: DeputyFieldDataBooleanWithCommentFieldData | null;
};

export type DeputyCustomFieldsGetResponse = {
	success?: boolean | null;
	data?: Array<DeputyTenantcustomFieldsv2modelCustomField> | null;
};

export type DeputyDeclineShiftResponseDeclineShiftResponseData = {
	shift?: DeputyTenantschedulev2modelShift | null;
	bid?: DeputyV2modelShiftBid | null;
};

export type DeputyDisputeAttestationResponseDisputeAttestationResponseBody = {
	status?: string | null;
};

export type DeputyEmbeddedReportsCopyWorkbookResponse = {
	success?: boolean | null;
	data?: DeputyModelCopyWorkbookResponseData | null;
};

export type DeputyEmbeddedReportsCreateWorkbookResponse = {
	success?: boolean | null;
	data?: DeputyModelCreateWorkbookResponseData | null;
};

export type DeputyEmbeddedReportsDeleteWorkbookResponse = {
	success?: boolean | null;
};

export type DeputyEmbeddedReportsGenerateURLResponse = {
	success?: boolean | null;
	embedUrl?: string | null;
	isUserMigrated?: boolean | null;
};

export type DeputyEmbeddedReportsGetUsersByPermissionResponse = {
	success?: boolean | null;
	users?: Array<DeputyModelGetUsersByPermissionResponseData> | null;
};

export type DeputyEmbeddedReportsListClassicReportsResponse = {
	success?: boolean | null;
	data?: DeputyModelClassicReportsData | null;
};

export type DeputyEmbeddedReportsListHomeFolderWorkbooksResponse = {
	success?: boolean | null;
	data?: DeputyModelHomeFolderData | null;
};

export type DeputyEmbeddedReportsListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelData> | null;
};

export type DeputyEmbeddedReportsListSharedWithMeWorkbooksResponse = {
	success?: boolean | null;
	data?: DeputyModelSharedWithMeData | null;
};

export type DeputyEmbeddedReportsListSharedWithStatusResponse = {
	success?: boolean | null;
	data?: DeputyModelListSharedWithStatusResponseData | null;
};

export type DeputyEmbeddedReportsRemoveSharedWorkbookAccessResponse = {
	success?: boolean | null;
};

export type DeputyEmbeddedReportsRenameHomeFolderWorkbookResponse = {
	success?: boolean | null;
};

export type DeputyEmbeddedReportsShareWorkbookResponse = {
	success?: boolean | null;
};

export type DeputyEmployee = {
	Id?: number | null;
	Company?: number | null;
	FirstName?: string | null;
	LastName?: string | null;
	DisplayName?: string | null;
	OtherName?: string | null;
	Salutation?: string | null;
	MainAddress?: number | null;
	PostalAddress?: number | null;
	Contact?: number | null;
	EmergencyAddress?: number | null;
	DateOfBirth?: string | null;
	Gender?: number | null;
	Pronouns?: number | null;
	CustomPronouns?: string | null;
	Photo?: number | null;
	UserId?: number | null;
	JobAppId?: number | null;
	Active?: boolean | null;
	StartDate?: string | null;
	TerminationDate?: string | null;
	EmploymentEndDate?: string | null;
	EmploymentEndReason?: string | null;
	EmploymentEndSentiment?: string | null;
	EmploymentEndComment?: string | null;
	StressProfile?: number | null;
	Position?: string | null;
	HigherDuty?: boolean | null;
	Role?: number | null;
	AllowAppraisal?: boolean | null;
	HistoryId?: number | null;
	CustomFieldData?: number | null;
	OnboardingId?: string | null;
	ExternalLinkId?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	CompanyObject?: Record<string, DeputyJsonValue> | null;
	MainAddressObject?: Record<string, DeputyJsonValue> | null;
	PostalAddressObject?: Record<string, DeputyJsonValue> | null;
	ContactObject?: Record<string, DeputyJsonValue> | null;
	EmergencyAddressObject?: Record<string, DeputyJsonValue> | null;
	PhotoObject?: Record<string, DeputyJsonValue> | null;
	User?: Record<string, DeputyJsonValue> | null;
	JobApp?: Record<string, DeputyJsonValue> | null;
	StressProfileObject?: Record<string, DeputyJsonValue> | null;
	RoleObject?: Record<string, DeputyJsonValue> | null;
	CustomFieldDataObject?: Record<string, DeputyJsonValue> | null;
	DirtyDeputecUserAsEmployeeProfile?: boolean | null;
};

export type DeputyEmployeeAgreement = {
	Id?: number | null;
	EmployeeId?: number | null;
	PayPoint?: number | null;
	EmpType?: number | null;
	CompanyName?: string | null;
	Active?: boolean | null;
	StartDate?: string | null;
	EndDate?: string | null;
	EffectiveDate?: string | null;
	Contract?: number | null;
	SalaryPayRule?: number | null;
	ContractFile?: number | null;
	PayrollId?: string | null;
	PayPeriod?: number | null;
	PayCalendarId?: number | null;
	HistoryId?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	BaseRate?: number | null;
	LevelId?: number | null;
	AnnualSalary?: number | null;
	JuniorRateId?: number | null;
	Employee?: Record<string, DeputyJsonValue> | null;
	PayPointObject?: Record<string, DeputyJsonValue> | null;
	ContractObject?: Record<string, DeputyJsonValue> | null;
	SalaryPayRuleObject?: Record<string, DeputyJsonValue> | null;
	ContractFileObject?: Record<string, DeputyJsonValue> | null;
	PayPeriodObject?: Record<string, DeputyJsonValue> | null;
	PayCalendar?: Record<string, DeputyJsonValue> | null;
	Level?: Record<string, DeputyJsonValue> | null;
	JuniorRate?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeeAgreementAreaRate = {
	Id?: number | null;
	EmployeeAgreementId?: number | null;
	OperationalUnitId?: number | null;
	ContractId?: number | null;
	BaseRate?: number | null;
	LevelId?: number | null;
	JuniorRateId?: number | null;
	EmployeeAgreement?: Record<string, DeputyJsonValue> | null;
	OperationalUnit?: Record<string, DeputyJsonValue> | null;
	Contract?: Record<string, DeputyJsonValue> | null;
	Level?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeeAgreementDeleteResponse = {
	success?: boolean | null;
};

export type DeputyEmployeeAgreementGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelEmployeeAgreement | null;
};

export type DeputyEmployeeAgreementHistory = {
	Id?: number | null;
	AgreementId?: number | null;
	PayPoint?: number | null;
	EmpType?: number | null;
	CompanyName?: string | null;
	Active?: boolean | null;
	StartDate?: string | null;
	EffectiveDate?: string | null;
	Contract?: number | null;
	SalaryPayRule?: number | null;
	ContractFile?: number | null;
	PayrollId?: string | null;
	PayPeriod?: number | null;
	BaseRate?: number | null;
	LevelId?: number | null;
	AnnualSalary?: number | null;
	JuniorRateId?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyEmployeeAgreementListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelEmployeeAgreement> | null;
	nextCursor?: string | null;
};

export type DeputyEmployeeAppraisal = {
	Id?: number | null;
	Employee?: number | null;
	DayTimestamp?: number | null;
	Date?: string | null;
	Mark01?: number | null;
	Mark02?: number | null;
	Mark03?: number | null;
	Mark04?: number | null;
	Mark05?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeeAvailability = {
	Id?: number | null;
	Employee?: number | null;
	Type?: number | null;
	MaxDateRecurringGenerated?: string | null;
	StartTime?: number | null;
	EndTime?: number | null;
	Date?: string | null;
	Comment?: string | null;
	Schedule?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
	ScheduleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeeContractedHours = {
	Id?: number | null;
	EmployeeId?: number | null;
	StartDate?: string | null;
	EndDate?: string | null;
	IsTemplate?: boolean | null;
	TemplateName?: string | null;
	ConfirmationType?: number | null;
	ConfirmationId?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Employee?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeeContractedHoursShift = {
	Id?: number | null;
	EmployeeContractedHoursId?: number | null;
	CompanyId?: number | null;
	OperationalUnitId?: number | null;
	DayOfWeek?: number | null;
	SortOrder?: number | null;
	StartTime?: string | null;
	EndTime?: string | null;
	Mealbreak?: string | null;
	ShiftType?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	EmployeeContractedHours?: Record<string, DeputyJsonValue> | null;
	Company?: Record<string, DeputyJsonValue> | null;
	OperationalUnit?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeeGenderOptions = {
	genderId?: DeputyModelGenderType | null;
	gender?: string | null;
};

export type DeputyEmployeeHistory = {
	Id?: number | null;
	Company?: number | null;
	FirstName?: string | null;
	LastName?: string | null;
	DisplayName?: string | null;
	OtherName?: string | null;
	Salutation?: string | null;
	MainAddress?: number | null;
	PostalAddress?: number | null;
	EmergencyAddress?: number | null;
	DateOfBirth?: string | null;
	Gender?: number | null;
	Photo?: number | null;
	JobAppId?: number | null;
	Active?: boolean | null;
	StartDate?: string | null;
	TerminationDate?: string | null;
	Position?: string | null;
	Role?: number | null;
	EmployeeId?: number | null;
	ExternalLinkId?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyEmployeeOnboardingExportListEmployeesByDateRangeResponse = {
	success?: boolean | null;
	data?: Array<DeputyListEmployeesByDateRangeResponseOnboardingData> | null;
};

export type DeputyEmployeeOnboardingListOnboardingStatusResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelOnboardingStatus> | null;
};

export type DeputyEmployeeOnboardingUsageGetCountRemainingPromoUsagesResponse =
	{
		success?: boolean | null;
		data?: DeputyEmployeeOnboardingUsageGetCountRemainingPromoUsagesResponseData | null;
	};

export type DeputyEmployeeOnboardingUsageGetCountRemainingPromoUsagesResponseData =
	{
		count?: number | null;
		freeRemaining?: number | null;
		maxFreeAllowed?: number | null;
	};

export type DeputyEmployeePaycycle = {
	Id?: number | null;
	EmployeeId?: number | null;
	EmployeeAgreementId?: number | null;
	PeriodId?: number | null;
	RecommendedLoadings?: boolean | null;
	Timesheets?: number | null;
	TimesheetsTimeApproved?: number | null;
	TimesheetsPayApproved?: number | null;
	PaycycleRules?: number | null;
	PaycycleRulesApproved?: number | null;
	Exported?: boolean | null;
	ExportId?: number | null;
	Paid?: boolean | null;
	TimeTotal?: number | null;
	CostTotal?: number | null;
	EmployeeAgreementHistoryId?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Employee?: Record<string, DeputyJsonValue> | null;
	EmployeeAgreement?: Record<string, DeputyJsonValue> | null;
	Period?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeePaycycleReturn = {
	Id?: number | null;
	PaycycleId?: number | null;
	PayRule?: number | null;
	Approved?: boolean | null;
	Overridden?: boolean | null;
	Value?: number | null;
	Cost?: number | null;
	OverrideComment?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Paycycle?: Record<string, DeputyJsonValue> | null;
	PayRuleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeePreferencesListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelEmployeePreferences> | null;
	nextCursor?: string | null;
};

export type DeputyEmployeeProfileGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelEmployeeProfile | null;
};

export type DeputyEmployeeProfileHistoryGetResponse = {
	changes?: Array<DeputyEmployeeProfileHistoryProfileHistoryChange> | null;
	success?: boolean | null;
	message?: string | null;
	creators?: Array<DeputyEmployeeProfileHistoryProfileHistoryCreator> | null;
};

export type DeputyEmployeeProfileHistoryProfileHistoryChange = {
	field?: string | null;
	oldValue?: string | null;
	newValue?: string | null;
	resource?: string | null;
	resourceId?: number | null;
	creatorId?: number | null;
	timestamp?: string | null;
};

export type DeputyEmployeeProfileHistoryProfileHistoryCreator = {
	id?: number | null;
	name?: string | null;
};

export type DeputyEmployeeProfileListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelEmployeeProfile> | null;
	/** Cursor to fetch the next page of results. Base64 encoded value. Present only if more results are available. Empty string if this is the last page. */
	nextCursor?: string | null;
};

export type DeputyEmployeeProfileRetrieveEmployeeProfileByIdsAndCustomFiltersResponse =
	{
		success?: boolean | null;
		data?: Array<DeputyModelEmployeeProfileBasic> | null;
		nextCursor?: string | null;
	};

export type DeputyEmployeePronounsOptions = {
	pronounsId?: DeputyModelPronounsType | null;
	pronouns?: string | null;
};

export type DeputyEmployeeRateGetEmployeeRateByContractResponse = {
	success?: boolean | null;
	totalCount?: number | null;
	data?: Array<DeputyV2modelEmployeeRate> | null;
};

export type DeputyEmployeeRateUpdateEmployeeRatesResponse = {
	success?: boolean | null;
};

export type DeputyEmployeeRole = {
	Id?: number | null;
	Role?: string | null;
	Ranking?: number | null;
	ReportTo?: number | null;
	Permissions?: string | null;
	Require2fa?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	ReportToObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeeRoleHistoryEmployeeRoleHistoryValue = {
	title?: string | null;
	oldValue?: string | null;
	newValue?: string | null;
};

export type DeputyEmployeeRoleHistoryFIELDNAME = string;

export type DeputyEmployeeRolePrivilege = {
	name?: string | null;
};

export type DeputyEmployeeSalaryOpunitCosting = {
	Id?: number | null;
	Employee?: number | null;
	EmployeeAgreement?: number | null;
	AgreementHistory?: number | null;
	DayTimestamp?: number | null;
	Date?: string | null;
	OpUnit?: number | null;
	Cost?: number | null;
	Final?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
	EmployeeAgreementObject?: Record<string, DeputyJsonValue> | null;
	OpUnitObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeeSentimentAggregateResponse = {
	success?: boolean | null;
	data?: DeputyEmployeeSentimentAggregateResponseData | null;
};

export type DeputyEmployeeSentimentAggregateResponseData = {
	start?: string | null;
	end?: string | null;
	locationId?: number | null;
	average?: number | null;
	count?: number | null;
	commentsCount?: number | null;
	sentimentsByDate?: Array<DeputyEmployeeSentimentSentimentsByDate> | null;
	percentageChange?: number | null;
	sentimentsCount?: Record<
		string,
		DeputyEmployeeSentimentSentimentCount
	> | null;
};

export type DeputyEmployeeSentimentGetSettingsResponse = {
	success?: boolean | null;
	data?: DeputyModelPulseSettings | null;
};

export type DeputyEmployeeSentimentGetWeeklyAggregatedResponse = {
	success?: boolean | null;
	data?: DeputyModelEmployeeSentimentWeekly | null;
};

export type DeputyEmployeeSentimentSentiment = {
	score?: DeputyModelEmployeeSentimentScore | null;
	comment?: string | null;
	emoji?: string | null;
};

export type DeputyEmployeeSentimentSentimentCount = {
	emoji?: string | null;
	label?: string | null;
	count?: number | null;
	percentage?: number | null;
	order?: number | null;
};

export type DeputyEmployeeSentimentSentimentsByDate = {
	date?: string | null;
	sentiments?: Array<DeputyEmployeeSentimentSentiment> | null;
};

export type DeputyEmployeeShiftStatusEmployeeShiftStatusValues = string;

export type DeputyEmployeeStandardDayGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelEmployeeStandardDay | null;
};

export type DeputyEmployeeWorkplace = {
	Id?: number | null;
	EmployeeId?: number | null;
	Company?: number | null;
	SortOrder?: number | null;
	Agreement1?: number | null;
	Agreement2?: number | null;
	Agreement3?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Employee?: Record<string, DeputyJsonValue> | null;
	CompanyObject?: Record<string, DeputyJsonValue> | null;
	Agreement1Object?: Record<string, DeputyJsonValue> | null;
	Agreement2Object?: Record<string, DeputyJsonValue> | null;
	Agreement3Object?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmployeesByPayCalendarMainAgreement = {
	id?: number | null;
	employmentTypeId?: number | null;
};

export type DeputyEmployeesCreateBulkResponse = {
	success?: boolean | null;
	result?: Array<DeputyEmployeesRequestOutcome> | null;
};

export type DeputyEmployeesCreateResponse = {
	success?: boolean | null;
	result?: DeputyEmployeesRequestOutcome | null;
};

export type DeputyEmployeesGetResponse = {
	success?: boolean | null;
	result?: DeputyEmployeesRequestOutcome | null;
};

export type DeputyEmployeesListResponse = {
	success?: boolean | null;
	result?: Array<DeputyEmployeesRequestOutcome> | null;
	nextCursor?: string | null;
};

export type DeputyEmployeesPatchBulkResponse = {
	success?: boolean | null;
	result?: Array<DeputyEmployeesRequestOutcome> | null;
};

export type DeputyEmployeesPatchResponse = {
	success?: boolean | null;
	result?: DeputyEmployeesRequestOutcome | null;
};

export type DeputyEmployeesRequestOutcome = {
	data?: DeputyTenantemployeev2modelEmployee | null;
	error?: DeputyErrorsError | null;
	externalId?: string | null;
};

export type DeputyEmployeesShiftStatusGetStatusesResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelEmployeeShiftStatus> | null;
};

export type DeputyEmployeesValidateEmailsResponse = {
	results?: Array<DeputyValidateEmailsResponseEmailValidation> | null;
};

export type DeputyEmploymentCondition = {
	Id?: number | null;
	Name?: string | null;
	Description?: string | null;
	AwardLevel?: string | null;
	EmploymentBasis?: number | null;
	EmploymentCategory?: number | null;
	EmploymentPeriod?: number | null;
	EmploymentStatus?: number | null;
	ProbationaryPeriod?: number | null;
	WorkingDaysPerPeriod?: number | null;
	UsualStartTime?: string | null;
	UsualFinishTime?: string | null;
	UsualMealbreak?: string | null;
	AvgHoursPerDay?: number | null;
	MinHoursPerDay?: number | null;
	MinHoursForLeave?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyEmploymentConditionGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelEmploymentCondition | null;
};

export type DeputyEmploymentConditionListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelEmploymentCondition> | null;
};

export type DeputyEmploymentContract = {
	Id?: number | null;
	Code?: string | null;
	Name?: string | null;
	Description?: string | null;
	EmploymentBasis?: number | null;
	EmploymentCategory?: number | null;
	EmploymentStatus?: number | null;
	EmploymentCondition?: number | null;
	BasePayRule?: number | null;
	StressProfile?: number | null;
	StartDate?: string | null;
	EndDate?: string | null;
	PeriodType?: number | null;
	File?: number | null;
	StrictLeaveApproval?: boolean | null;
	Award?: string | null;
	EmploymentSubType?: string | null;
	AwardStartDate?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	PpId?: string | null;
	CountryId?: number | null;
	EmploymentConditionObject?: Record<string, DeputyJsonValue> | null;
	BasePayRuleObject?: Record<string, DeputyJsonValue> | null;
	Country?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmploymentContractConfig = {
	Id?: number | null;
	ContractId?: number | null;
	Category?: number | null;
	Status?: number | null;
	Subcategory?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Contract?: Record<string, DeputyJsonValue> | null;
	CreatorObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmploymentContractLeaveRules = {
	Id?: number | null;
	ContractId?: number | null;
	LeaveRuleId?: number | null;
	BasePayRule?: number | null;
	LoadingPayRule1?: number | null;
	LoadingPayRule2?: number | null;
	LoadingPayRule3?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Contract?: Record<string, DeputyJsonValue> | null;
	LeaveRule?: Record<string, DeputyJsonValue> | null;
	BasePayRuleObject?: Record<string, DeputyJsonValue> | null;
	LoadingPayRule1Object?: Record<string, DeputyJsonValue> | null;
	LoadingPayRule2Object?: Record<string, DeputyJsonValue> | null;
	LoadingPayRule3Object?: Record<string, DeputyJsonValue> | null;
};

export type DeputyEmploymentContractsCreateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelEmploymentContracts | null;
};

export type DeputyEmploymentContractsDeleteResponse = {
	success?: boolean | null;
};

export type DeputyEmploymentContractsGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelEmploymentContracts | null;
};

export type DeputyEmploymentContractsListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelEmploymentContracts> | null;
};

export type DeputyEmploymentContractsUpdateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelEmploymentContracts | null;
};

export type DeputyEvent = {
	Id?: number | null;
	Title?: string | null;
	Schedule?: number | null;
	Colour?: string | null;
	ShowOnRoster?: boolean | null;
	AddToBudget?: number | null;
	BlockTimeOff?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	ScheduleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyFeatureInfo = {
	status?: DeputyFeatureInfoFeatureStatus | null;
	paywall?: DeputyPaywall | null;
};

export type DeputyFeatureInfoFeatureStatus = string;

export type DeputyFieldDataBooleanFieldData = {
	value?: boolean | null;
};

export type DeputyFieldDataBooleanWithCommentFieldData = {
	value?: boolean | null;
	comment?: string | null;
};

export type DeputyFieldDataFileFieldData = {
	value?: number | null;
};

export type DeputyFieldDataListFieldData = {
	value?: string | null;
};

export type DeputyFieldDataMultiListFieldData = {
	value?: Array<string> | null;
};

export type DeputyFieldDataNumberFieldData = {
	value?: number | null;
};

export type DeputyFieldDataStringFieldData = {
	value?: string | null;
};

export type DeputyFilterRRulePublicHolidayInclusionType = string;

export type DeputyFilterShiftSchedulingType = string;

export type DeputyGenericReportCreateResponse = {
	success?: boolean | null;
};

export type DeputyGenericReportListResponse = {
	success?: boolean | null;
	reports?: Array<DeputyGenericReportListResponseReport> | null;
	nextCursor?: string | null;
};

export type DeputyGenericReportListResponseReport = {
	id?: string | null;
	name?: string | null;
	startDate?: string | null;
	endDate?: string | null;
	status?: DeputyGenericReportReportStatus | null;
	contentType?: string | null;
	error?: string | null;
	fwwPayPremium?: DeputyModelFwwPayPremiumsItem | null;
	fwwShiftChangeConsent?: DeputyModelFwwShiftChangeConsentItem | null;
};

export type DeputyGenericReportReportStatus = string;

export type DeputyGenericReportUrlResponse = {
	success?: boolean | null;
	url?: string | null;
};

export type DeputyGeo = {
	Id?: number | null;
	Orm?: string | null;
	RecId?: number | null;
	/** The live API answers a number; the reference gives a string. */
	Longitude?: (number | string) | null;
	/** The live API answers a number; the reference gives a string. */
	Latitude?: (number | string) | null;
	Accuracy?: number | null;
	No?: string | null;
	Street?: string | null;
	Suburb?: string | null;
	State?: string | null;
	Postcode?: string | null;
	Country?: number | null;
	Action?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyGetBidsStatusCountsResponseBidStatus = string;

export type DeputyGetBidsStatusCountsResponseStatusCount = {
	status?: DeputyGetBidsStatusCountsResponseBidStatus | null;
	count?: number | null;
};

export type DeputyGetEmployeeIdsWithPrivilegeResponse = {
	success?: boolean | null;
	ids?: Array<string> | null;
};

export type DeputyGetEmployeesForStatusGroupingResponseGetEmployeesForStatusGroupingResponseBody =
	{
		/** sorted list of unique employee IDs ordered by approval status and first name */
		employeeIds?: Array<number> | null;
		/** cursor for next page of results, empty if no more results */
		nextCursor?: string | null;
	};

export type DeputyGetOpenInvitationsResponseOpenInvitationsData = {
	employee?: DeputyScheduleShiftGetOpenInvitationsResponseEmployee | null;
	offerCreator?: DeputyScheduleShiftGetOpenInvitationsResponseEmployee | null;
	message?: string | null;
	status?: DeputyOpenShiftOpenShiftStatus | null;
	cost?: number | null;
	hoursThisWeek?: number | null;
	isOutsideShiftLocation?: boolean | null;
};

export type DeputyGetOpenShiftsResponseOpenShift = {
	shift?: DeputyTenantschedulev2modelShift | null;
	requestedEmployees?: Array<number> | null;
	offeredBy?: DeputyScheduleShiftGetOpenShiftsResponseEmployee | null;
};

export type DeputyGetOpenShiftsResponseOpenShifts = {
	openShifts?: Array<DeputyGetOpenShiftsResponseOpenShift> | null;
	nextCursor?: string | null;
};

export type DeputyGetOpenStatusCountsResponseOpenStatusCountData = {
	status?: DeputyOpenShiftOpenShiftStatus | null;
	count?: number | null;
};

export type DeputyGetPayReturnRatesResponsePayReturnRatesResponseBody = {
	rateByPayRuleId?: Record<string, number> | null;
};

export type DeputyGetPaySuggestionResponsePaySuggestionResponseBody = {
	payReturns?: Array<DeputyTenanttsav2modelPayReturn> | null;
	cost?: number | null;
};

export type DeputyGetPermissionResponse = {
	success?: boolean | null;
	permissions?: Array<string> | null;
};

export type DeputyGetProductSubscriptionResponse = {
	success?: boolean | null;
	currentPlan?: DeputyGetProductSubscriptionResponseCurrentPlan | null;
	features?: Record<string, DeputyFeatureInfo> | null;
};

export type DeputyGetProductSubscriptionResponseCurrentPlan = {
	id?: number | null;
	name?: string | null;
};

/** Additional metadata that provides context about related entities. */
export type DeputyGetResponseShiftMetadata = {
	/** List of locations referenced in the shift. */
	locations?: Array<DeputyGetResponseShiftMetadataLocation> | null;
	/** List of areas referenced in the shift. */
	areas?: Array<DeputyGetResponseShiftMetadataArea> | null;
	/** List of employee profiles referenced in the shift. */
	employeeProfiles?: Array<DeputyGetResponseShiftMetadataEmployeeProfile> | null;
	customFields?: Array<DeputyMetadataMetadataCustomField> | null;
};

/** Area information included when expandMetadata is true. */
export type DeputyGetResponseShiftMetadataArea = {
	/** Area ID. */
	id?: number | null;
	/** Area name. */
	name?: string | null;
	/** ID of the location. */
	locationId?: number | null;
};

/** Employee profile information included when expandMetadata is true. */
export type DeputyGetResponseShiftMetadataEmployeeProfile = {
	/** Employee ID. */
	id?: number | null;
	/** Employee display name. */
	displayName?: string | null;
	/** URL to the employee's profile photo. */
	photoUrl?: string | null;
};

/** Location information included when expandMetadata is true. */
export type DeputyGetResponseShiftMetadataLocation = {
	/** Location ID. */
	id?: number | null;
	/** Location name. */
	name?: string | null;
};

export type DeputyGetTimesheetQuestionsResponseTimesheetQuestionWithAnswer = {
	question?: DeputyModelTimesheetQuestion | null;
	employeeAnswer?: string | null;
};

export type DeputyGetTimesheetQuestionsResponseTimesheetQuestionsResponseBody =
	{
		questions?: Array<DeputyGetTimesheetQuestionsResponseTimesheetQuestionWithAnswer> | null;
		files?: Record<string, DeputyTimesheetQuestionFileForAnswer> | null;
	};

export type DeputyGetUserIdsWithPrivilegeResponse = {
	success?: boolean | null;
	ids?: Array<string> | null;
};

/** Describes a URL link. */
export type DeputyHelpLink = {
	/** Describes what the link offers. */
	description?: string | null;
	/** The URL of the link. */
	url?: string | null;
};

export type DeputyHistoryDataHistory = {
	creatorName?: string | null;
	dtChanged?: string | null;
	entries?: Array<DeputyHistoryEntry> | null;
	updatedDateTime?: string | null;
	creatorPhoto?: string | null;
};

export type DeputyHistoryEntry = {
	description?: string | null;
	field?: string | null;
	oldValue?: string | null;
	newValue?: string | null;
};

export type DeputyHrOnboardingActionHrOnboardingActionResponse = {
	success?: boolean | null;
	error?: string | null;
};

export type DeputyJournal = {
	Id?: number | null;
	Date?: string | null;
	EmployeeId?: number | null;
	Comment?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Employee?: Record<string, DeputyJsonValue> | null;
	CreatorObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyKiosk = {
	Id?: number | null;
	Name?: string | null;
	InstallationId?: string | null;
	Company?: number | null;
	ConnectionMode?: number | null;
	SubnetRestriction?: string | null;
	AuthenticationMode?: number | null;
	UseBiometric?: boolean | null;
	LastActivity?: string | null;
	IpAddress?: string | null;
	EnableMultiLocations?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	CompanyObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyLaborModelRuleBulkDeleteResponse = {
	success?: boolean | null;
};

export type DeputyLaborModelRuleCopyToLocationsResponse = {
	success?: boolean | null;
};

export type DeputyLaborModelRuleCreateResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelLaborModelRuleResponse> | null;
};

export type DeputyLaborModelRuleDeleteResponse = {
	success?: boolean | null;
};

export type DeputyLaborModelRuleEditResponse = {
	success?: boolean | null;
	data?: DeputyModelLaborModelRuleResponse | null;
};

export type DeputyLaborModelRuleGetResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelLaborModelRuleResponse> | null;
};

export type DeputyLaborModelRunJobJob = {
	startDate?: string | null;
	endDate?: string | null;
	metric?: string | null;
};

export type DeputyLaborModelRunJobJobs = {
	jobs?: Array<DeputyLaborModelRunJobJob> | null;
};

export type DeputyLaborModelRunJobResponse = {
	success?: boolean | null;
	data?: DeputyLaborModelRunJobJobs | null;
};

export type DeputyLaborModelRunResponse = {
	success?: boolean | null;
	data?: DeputyModelLaborModelResult | null;
};

export type DeputyLeave = {
	Id?: number | null;
	Employee?: number | null;
	EmployeeHistory?: number | null;
	Company?: number | null;
	LeaveRule?: number | null;
	Start?: number | null;
	DateStart?: string | null;
	End?: number | null;
	DateEnd?: string | null;
	Days?: number | null;
	ApproverTime?: number | null;
	ApproverPay?: number | null;
	Comment?: string | null;
	Status?: number | null;
	ApprovalComment?: string | null;
	TotalHours?: number | null;
	ExternalId?: string | null;
	AllDay?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
	EmployeeHistoryObject?: Record<string, DeputyJsonValue> | null;
	CompanyObject?: Record<string, DeputyJsonValue> | null;
	LeaveRuleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyLeaveAbsenceValidateLeaveAbsenceResponse = {
	success?: boolean | null;
	warnings?: DeputyModelLeaveAbsenceWarnings | null;
};

export type DeputyLeaveAccrual = {
	Id?: number | null;
	Employee?: number | null;
	EmployeeHistory?: number | null;
	TransactionDate?: string | null;
	Type?: number | null;
	LeaveRule?: number | null;
	Hours?: number | null;
	Days?: number | null;
	Comment?: string | null;
	FkId?: number | null;
	BalanceCalculatedAt?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
	LeaveRuleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyLeaveAccrualAgreedHoursRecalculationPreviewResponse = {
	success?: boolean | null;
	employeeEligibilities?: Array<DeputyLeaveAccrualEmployeeRecalculationEligibility> | null;
};

export type DeputyLeaveAccrualEligibleRecalculationPolicy = {
	policyId?: string | null;
	policyName?: string | null;
};

export type DeputyLeaveAccrualEmployeeRecalculationEligibility = {
	employeeId?: number | null;
	eligiblePolicies?: Array<DeputyLeaveAccrualEligibleRecalculationPolicy> | null;
};

export type DeputyLeaveAuditLogListAuditLogsResponse = {
	success?: boolean | null;
	entries?: Array<DeputyModelLeaveLogEntry> | null;
	nextCursor?: string | null;
};

export type DeputyLeaveBalanceCreateLeaveBalanceResponse = {
	success?: boolean | null;
};

export type DeputyLeaveBalanceForEmployeeAndLeaveRuleBalanceValue = {
	hours?: number | null;
	days?: number | null;
};

export type DeputyLeaveBalanceForEmployeeAndLeaveRuleLeaveYearBalance = {
	yearName?: string | null;
	currentBalance?: DeputyLeaveBalanceForEmployeeAndLeaveRuleBalanceValue | null;
	upcomingLeave?: DeputyLeaveBalanceForEmployeeAndLeaveRuleBalanceValue | null;
	availableBalance?: DeputyLeaveBalanceForEmployeeAndLeaveRuleBalanceValue | null;
};

export type DeputyLeaveBalanceGetLeaveBalancesResponse = {
	employeeId?: string | null;
	policyId?: string | null;
	leaveRuleId?: string | null;
	value?: number | null;
	unit?: DeputyLeaveBalanceGetLeaveBalancesResponseUnit | null;
	startingHoursWorkedSinceThreshold?: number | null;
	amountAccrued?: number | null;
	startingAmountAccrued?: number | null;
	hoursWorkedSinceThreshold?: number | null;
	lastCalculatedAt?: string | null;
	overriddenAt?: string | null;
};

export type DeputyLeaveBalanceGetLeaveBalancesResponseUnit = string;

export type DeputyLeaveBalanceListLeaveBalancesForEmployeeResponse = {
	balances?: Array<DeputyModelLeaveBalanceForEmployeeAndLeaveRule> | null;
};

export type DeputyLeaveConfigGetLeaveConfigResponse = {
	success?: boolean | null;
	config?: DeputyV2modelLeaveConfig | null;
};

export type DeputyLeaveConfigSetLeaveConfigResponse = {
	success?: boolean | null;
	config?: DeputyV2modelLeaveConfig | null;
};

export type DeputyLeaveEntitlementsGetEmployeeLeaveEntitlementsResponse = {
	success?: boolean | null;
	leaveEntitlements?: DeputyV2modelLeaveEntitlements | null;
};

export type DeputyLeaveEntitlementsGetEntitledEmployeesByLeaveRuleResponse = {
	success?: boolean | null;
	employeeIds?: Array<number> | null;
};

export type DeputyLeaveLocationSettingsGetLeaveLocationSettingsResponse = {
	shouldDefaultClosedDaysToNonWorkingDays?: boolean | null;
	shouldDefaultPublicHolidaysToNonWorkingDays?: boolean | null;
	operatingHours?: Array<DeputyModelOperatingHours> | null;
};

export type DeputyLeaveLogEntryLogType = string;

export type DeputyLeaveNonWorkingDaysGetLeaveNonWorkingDaysResponse = {
	success?: boolean | null;
	nonWorkingDays?: Array<string> | null;
	error?: string | null;
};

export type DeputyLeavePayLine = {
	Id?: number | null;
	LeaveId?: number | null;
	LeaveRule?: number | null;
	EmployeeAgreement?: number | null;
	Date?: string | null;
	StartTime?: string | null;
	EndTime?: string | null;
	Hours?: string | null;
	Comment?: string | null;
	TimesheetId?: number | null;
	Cost?: number | null;
	RecalculateWithReferencePeriod?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Leave?: Record<string, DeputyJsonValue> | null;
	LeaveRuleObject?: Record<string, DeputyJsonValue> | null;
	EmployeeAgreementObject?: Record<string, DeputyJsonValue> | null;
	Timesheet?: Record<string, DeputyJsonValue> | null;
};

export type DeputyLeavePayRuleCountPayRulesByLeaveRuleIdResponse = {
	success?: boolean | null;
	payRuleCount?: number | null;
};

export type DeputyLeaveRequestCreateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelLeaveRequest | null;
};

export type DeputyLeaveRequestDeleteResponse = {
	success?: boolean | null;
};

export type DeputyLeaveRequestGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelLeaveRequest | null;
};

export type DeputyLeaveRequestGetUpcomingLeaveForEmployeeResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelUpcomingLeave> | null;
};

export type DeputyLeaveRequestListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelLeaveRequest> | null;
	nextCursor?: string | null;
};

export type DeputyLeaveRequestUpdateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelLeaveRequest | null;
};

export type DeputyLeaveRuleAssociateResponse = {
	success?: boolean | null;
};

export type DeputyLeaveRuleListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelLeaveRule> | null;
};

export type DeputyLeaveRuleUnassociateResponse = {
	success?: boolean | null;
};

export type DeputyLeaveRules = {
	Id?: number | null;
	SvcLeavePolicyId?: string | null;
	Name?: string | null;
	Type?: string | null;
	Description?: string | null;
	MaxAllowedAnnually?: number | null;
	PaidLeave?: boolean | null;
	AnnualRollOver?: boolean | null;
	Visible?: boolean | null;
	UnitType?: number | null;
	ResetType?: number | null;
	ResetSchedule?: number | null;
	ResetValue?: number | null;
	PayoutOnTermination?: boolean | null;
	EntitlementAfterMonth?: number | null;
	ExportType?: number | null;
	PayrollCategory?: string | null;
	CalcType?: number | null;
	Calc?: string | null;
	F00?: string | null;
	F01?: string | null;
	F02?: string | null;
	F03?: string | null;
	F04?: string | null;
	F05?: string | null;
	F06?: string | null;
	F07?: string | null;
	F08?: string | null;
	F09?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	ResetScheduleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyLeaveRulesListToilLeaveRulesResponse = {
	success?: boolean | null;
	leaveRules?: Array<DeputyLeaveRulesTOILLeaveRuleData> | null;
};

export type DeputyLeaveRulesTOILLeaveRuleData = {
	name?: string | null;
	id?: number | null;
};

export type DeputyLevelBatchSaveResponse = {
	success?: boolean | null;
	requiresConfirmation?: boolean | null;
};

export type DeputyLevelGetByIdResponse = {
	success?: boolean | null;
	data?: DeputyModelContractLevel | null;
};

export type DeputyLevelGetEmployeesByLevelIdResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelEmployeeProfile> | null;
};

export type DeputyLevelUpdateResponse = {
	success?: boolean | null;
};

export type DeputyListEmployeesByDateRangeResponseOnboardingData = {
	employeeId?: number | null;
	employeeName?: string | null;
	onboardingStatus?: DeputyV2modelStatus | null;
	locationId?: number | null;
	lastModifiedAt?: string | null;
};

export type DeputyListShiftResponseListShiftData = {
	shifts?: Array<DeputyTenantschedulev2modelShift> | null;
};

export type DeputyLoadTemplateResponseLoadResponseData = {
	correlationId?: string | null;
	jobId?: string | null;
};

export type DeputyLocationProfileGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelLocationProfile | null;
};

export type DeputyLocationProfileListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelLocationProfile> | null;
	/** Cursor to fetch the next page of results. Base64 encoded value. Present only if more results are available. Empty string if this is the last page. */
	nextCursor?: string | null;
};

export type DeputyLocationProfileUnarchiveResponse = {
	success?: boolean | null;
	data?: DeputyV2modelLocationProfile | null;
};

export type DeputyLocationProfileUpdateAddressResponse = {
	success?: boolean | null;
	data?: DeputyLocationProfileUpdateAddressResponseData | null;
};

export type DeputyLocationProfileUpdateAddressResponseData = {
	address?: DeputyTenantlocationv2modelAddress | null;
	stateId?: string | null;
	countryId?: number | null;
};

export type DeputyLocationProfileUpdateBusinessNumberResponse = {
	success?: boolean | null;
	data?: DeputyV2modelLocationProfile | null;
};

export type DeputyLocationSettingFetchResponse = {
	data?: Record<string, DeputyLocationSettingFetchResponseListSetting> | null;
	success?: boolean | null;
};

export type DeputyLocationSettingFetchResponseListSetting = {
	settings?: Array<DeputyV2modelLocationSetting> | null;
};

export type DeputyLocationSettingKeyValueFetchResponse = {
	data?: Record<
		string,
		DeputyLocationSettingKeyValueFetchResponseListSetting
	> | null;
	success?: boolean | null;
};

export type DeputyLocationSettingKeyValueFetchResponseListSetting = {
	settings?: Array<DeputyV2modelLocationSettingKeyValue> | null;
};

export type DeputyMemo = {
	Id?: number | null;
	ShowFrom?: string | null;
	Active?: boolean | null;
	ShowTill?: string | null;
	Title?: string | null;
	Content?: string | null;
	Type?: number | null;
	File?: number | null;
	Url?: string | null;
	ConfirmText?: string | null;
	Keyword?: string | null;
	DisableComment?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	CreatorObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyMetadataSummary = {
	total?: number | null;
	succeeded?: number | null;
	failed?: number | null;
	pending?: number | null;
};

export type DeputyMetricsBudgetStatusResponse = {
	success?: boolean | null;
	type?: string | null;
	data?: Array<DeputyModelBudgetStatusResponseData> | null;
};

export type DeputyMetricsDeleteResponse = {
	success?: boolean | null;
};

export type DeputyMetricsDownloadResponse = {
	success?: boolean | null;
	resources?: Array<string> | null;
};

export type DeputyMetricsRawResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelMetric> | null;
};

export type DeputyMetricsUpsertResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelMetric> | null;
};

export type DeputyOpenShiftPendingApprovalsDataBid = {
	id?: number | null;
	employee?: number | null;
	cost?: number | null;
	status?: DeputyShiftBidShiftBidStatus | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyOpenShiftPendingApprovalsResponseOpenShiftPendingApprovalsData =
	{
		shift?: DeputyTenantschedulev2modelShift | null;
		bids?: Array<DeputyOpenShiftPendingApprovalsDataBid> | null;
	};

export type DeputyOperationLock = {
	kind?: string | null;
	ids?: Record<string, boolean> | null;
};

export type DeputyOperationalUnit = {
	Id?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Company?: number | null;
	WorkType?: string | null;
	ParentOperationalUnit?: number | null;
	OperationalUnitName?: string | null;
	Active?: boolean | null;
	PayrollExportName?: string | null;
	Address?: number | null;
	Contact?: number | null;
	RosterSortOrder?: number | null;
	ShowOnRoster?: boolean | null;
	Colour?: string | null;
	RosterActiveHoursSchedule?: number | null;
	DailyRosterBudget?: number | null;
	OperationalUnitType?: number | null;
	CompanyObject?: Record<string, DeputyJsonValue> | null;
	ParentOperationalUnitObject?: Record<string, DeputyJsonValue> | null;
	AddressObject?: Record<string, DeputyJsonValue> | null;
	ContactObject?: Record<string, DeputyJsonValue> | null;
	RosterActiveHoursScheduleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyPayCalendarPayCalendarFrequency = string;

export type DeputyPayCalendarsAssignEmployeesResponse = {
	success?: boolean | null;
};

export type DeputyPayCalendarsCreateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelPayCalendar | null;
};

export type DeputyPayCalendarsDeactivateResponse = {
	success?: boolean | null;
	data?: string | null;
};

export type DeputyPayCalendarsGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelPayCalendar | null;
};

export type DeputyPayCalendarsListAssignedEmployeesResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelEmployeesByPayCalendar> | null;
	totalCount?: string | null;
	nextCursor?: string | null;
};

export type DeputyPayCalendarsListPayPeriodsResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelPayPeriodByPayCalendar> | null;
};

export type DeputyPayCalendarsListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelPayCalendar> | null;
	nextCursor?: string | null;
};

export type DeputyPayCalendarsSearchAssignedEmployeesResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelEmployeesByPayCalendar> | null;
	nextCursor?: string | null;
};

export type DeputyPayCalendarsUpdateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelPayCalendar | null;
};

export type DeputyPayComparisonDownloadReportResponse = {
	downloadURLs?: Array<string> | null;
};

export type DeputyPayComparisonEmployee = {
	id?: number | null;
	name?: string | null;
	profilePictureURL?: string | null;
	contractId?: number | null;
	payrollId?: string | null;
	mainLocation?: string | null;
	contractName?: string | null;
	basePayRate?: string | null;
};

export type DeputyPayComparisonEmployeeFilter = {
	/** Limit the result set returned after applying filters. */
	limit?: number | null;
	/** Offset (from the first result) the result set returned after applying filters. */
	offset?: number | null;
	/** Filter the employees based on main contract. */
	contractIds?: Array<number> | null;
};

export type DeputyPayComparisonEmployeeQuery = {
	/** Limit the result set returned after applying filters. */
	limit?: number | null;
	/** Offset (from the first result) the result set returned after applying filters. */
	offset?: number | null;
	filter?: DeputyPayComparisonEmployeeQueryFilter | null;
};

export type DeputyPayComparisonEmployeeQueryFilter = {
	/** Used to match employees by their contract linked by the agreement on their main location. */
	contractIds?: Array<number> | null;
	/** Employees with IDs matching this field will be added to the set of results, if they are not matched already. */
	includeEmployeeIds?: Array<number> | null;
	/** Employees that are associated with the Company matching any of the IDs will be added to the set of results. */
	includeCompanyIds?: Array<number> | null;
	/** Employees that have any of the matching TrainingModule IDs. */
	includeTrainingModuleIds?: Array<number> | null;
	/** Employees based on the given Job Positions. (Will be set to empty if install is not Enterprise). */
	includeJobPositions?: Array<string> | null;
	/** Employees will be added to the results if they have Name matching this value. `%` can be used as a wildcard. */
	includeEmployeesWithNameLike?: string | null;
};

export type DeputyPayComparisonGenericReportResponse = {
	success?: boolean | null;
	error?: string | null;
};

export type DeputyPayComparisonGetEmployeesResponse = {
	employees?: Array<DeputyPayComparisonEmployee> | null;
	totalCount?: number | null;
};

export type DeputyPayComparisonGetReportResponse = {
	reports?: Array<DeputyPayComparisonReport> | null;
	totalCount?: number | null;
};

export type DeputyPayComparisonReport = {
	name?: string | null;
	reportId?: string | null;
	creatorEmail?: string | null;
	status?: DeputyPayComparisonReportStatus | null;
	start?: string | null;
	end?: string | null;
	employeeFilter?: DeputyPayComparisonEmployeeFilter | null;
	/** Count of the results which are required to be in the `DONE` status in order for the report to finish. */
	expectedResultCount?: number | null;
	employeeIds?: Array<number> | null;
	awardOverride?: string | null;
	baseRateOverride?: number | null;
	comparisonContractId?: number | null;
	created?: string | null;
	/** Count of the results for the report which have the `DONE` status. */
	doneResultCount?: number | null;
	outerLimitOvertime?: number | null;
	outerLimitPenalty?: number | null;
	includeOuterLimitOvertime?: boolean | null;
	includeOuterLimitPenalty?: boolean | null;
	workPeriodCycle?: DeputyPayComparisonReportWorkPeriodCycle | null;
	employeeQuery?: DeputyPayComparisonEmployeeQuery | null;
};

export type DeputyPayComparisonReportStatus = string;

export type DeputyPayComparisonReportWorkPeriodCycle = {
	/** `yyyy-mm-dd` date to specify the start of the cycle. */
	cycleStart?: string | null;
	/** Number of days in each cycle, e.g. Weekly = 7, Fortnightly = 14, 4-Weekly = 28. */
	daysInCycle?: number | null;
};

export type DeputyPayComparisonResubmitReportResponse = {
	reports?: Array<DeputyPayComparisonReport> | null;
	error?: string | null;
};

export type DeputyPayComparisonSubmitReportResponse = {
	report?: DeputyPayComparisonReport | null;
	error?: string | null;
};

export type DeputyPayPeriod = {
	Id?: number | null;
	Name?: string | null;
	Active?: boolean | null;
	StartDate?: string | null;
	Cycle?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyPayPolicyLatestVersionGetLatestVersionResponse = {
	success?: boolean | null;
	data?: DeputyModelPayPolicyVersion | null;
};

export type DeputyPayPolicyPayPolicySearchResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelPayPolicy> | null;
};

export type DeputyPayRuleBatchSaveResponse = {
	success?: boolean | null;
	error?: string | null;
	requiresConfirmation?: boolean | null;
};

export type DeputyPayRuleDeleteResponse = {
	success?: boolean | null;
};

export type DeputyPayRulePayPortionRule = string;

export type DeputyPayRuleRemunerationBy = string;

export type DeputyPayRuleRemunerationType = string;

export type DeputyPayRuleUnassociateResponse = {
	success?: boolean | null;
};

export type DeputyPayRules = {
	Id?: number | null;
	PayTitle?: string | null;
	RemunerationType?: number | null;
	RemunerationBy?: number | null;
	AnnualSalary?: number | null;
	HourlyRate?: number | null;
	IsMultiplier?: boolean | null;
	MultiplierValue?: number | null;
	MultiplierBaseRate?: number | null;
	MinimumType?: number | null;
	MaximumType?: number | null;
	MinimumValue?: number | null;
	MaximumValue?: number | null;
	MinimumShiftLength?: string | null;
	MaximumShiftLength?: string | null;
	AdvancedCalculation?: string | null;
	IsExported?: boolean | null;
	UnitValue?: number | null;
	Schedule?: number | null;
	RecommendWith?: number | null;
	DexmlScript?: number | null;
	DexmlScriptParam?: string | null;
	PeriodType?: number | null;
	PayPortionRule?: number | null;
	PayrollCategory?: string | null;
	Comment?: string | null;
	RateType?: number | null;
	RateTag?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	CtId?: string | null;
	CrId?: string | null;
	StpClass?: string | null;
	StpCode?: string | null;
	MultiplierBaseRateObject?: Record<string, DeputyJsonValue> | null;
	ScheduleObject?: Record<string, DeputyJsonValue> | null;
	DexmlScriptObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyPayrollExportTemplatesCreateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelPayrollExportTemplates | null;
};

export type DeputyPayrollExportTemplatesDeleteResponse = {
	success?: boolean | null;
};

export type DeputyPayrollExportTemplatesGetResponse = {
	success?: boolean | null;
	data?: DeputyV2modelPayrollExportTemplates | null;
};

export type DeputyPayrollExportTemplatesListResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2modelPayrollExportTemplates> | null;
	nextCursor?: string | null;
};

export type DeputyPayrollExportTemplatesUpdateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelPayrollExportTemplates | null;
};

export type DeputyPaywall = {
	id?: string | null;
	type?: DeputyPaywallPaywallType | null;
	name?: string | null;
	cta?: DeputyPaywallPaywallCta | null;
};

export type DeputyPaywallPaywallCta = string;

export type DeputyPaywallPaywallType = string;

export type DeputyPeopleCompany = {
	Id?: number | null;
	Portfolio?: number | null;
	Code?: string | null;
	Active?: boolean | null;
	ParentCompany?: number | null;
	CompanyName?: string | null;
	TradingName?: string | null;
	BusinessNumber?: string | null;
	CompanyNumber?: string | null;
	IsWorkplace?: boolean | null;
	IsPayrollEntity?: boolean | null;
	PayrollExportCode?: string | null;
	Address?: number | null;
	Contact?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyPeopleContract = {
	Id?: number | null;
	Code?: string | null;
	Name?: string | null;
	BasePayRule?: number | null;
	Description?: string | null;
	EmploymentBasis?: number | null;
	EmploymentCategory?: number | null;
	EmploymentStatus?: number | null;
	EmploymentCondition?: number | null;
	StressProfile?: number | null;
	StartDate?: string | null;
	EndDate?: string | null;
	PeriodType?: number | null;
	File?: number | null;
	StrictLeaveApproval?: boolean | null;
	Award?: string | null;
	EmploymentSubType?: string | null;
	AwardStartDate?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	PpId?: string | null;
	CountryId?: number | null;
	ContractStatus?: number | null;
	IsSalaryContract?: boolean | null;
	IsPayPolicy?: boolean | null;
};

export type DeputyPeopleListCompaniesResponse = {
	companies?: Array<DeputyPeopleCompany> | null;
};

export type DeputyPeopleListContractsResponse = {
	contracts?: Array<DeputyPeopleContract> | null;
};

export type DeputyProRataProRataUnit = string;

export type DeputyProcedure = {
	name?: DeputyProcedureProcedureName | null;
	allow?: boolean | null;
};

export type DeputyProcedureProcedureName = string;

export type DeputyProductAddOnsGetAddOnProductsResponse = {
	success?: boolean | null;
	productAddOns?: Array<DeputyModelAddOnProductInfo> | null;
	availableProductAddOns?: Array<DeputyModelAvailableAddOnProductInfo> | null;
};

export type DeputyProductAddOnsSubscribeAddOnProductResponse = {
	success?: boolean | null;
};

export type DeputyPublicHoliday = {
	Id?: number | null;
	Title?: string | null;
	Schedule?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	ScheduleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyPublishPreviewAreaPreview = {
	areaId?: number | null;
	areaName?: string | null;
	shiftIds?: Array<number> | null;
};

export type DeputyPublishPreviewLocationPreview = {
	locationId?: number | null;
	locationName?: string | null;
	areas?: Array<DeputyPublishPreviewAreaPreview> | null;
};

export type DeputyPublishPreviewPublishPreviewData = {
	microShiftsCount?: number | null;
	totalShiftsCount?: number | null;
	shiftsRequiringConsentCount?: number | null;
	locations?: Array<DeputyPublishPreviewLocationPreview> | null;
};

export type DeputyPublishPreviewPublishPreviewResponse = {
	success?: boolean | null;
	data?: DeputyPublishPreviewPublishPreviewData | null;
};

export type DeputyPublishResponseValidationResult = {
	errors?: Array<DeputyScheduleShiftPublishResponseValidationError> | null;
	isHardBlock?: boolean | null;
};

export type DeputyPulseSettingsPulseFrequency = string;

export type DeputyQuestionQuestionType = string;

export type DeputyRateSummaryValueUnit = string;

export type DeputyReactionCreateResponse = {
	success?: boolean | null;
	data?: DeputyV2modelReaction | null;
};

export type DeputyReactionDeleteResponse = {
	success?: boolean | null;
};

export type DeputyReportExportScheduleTimesheetSalesResponse = {
	success?: boolean | null;
	data?: DeputyReportExportScheduleTimesheetSalesResponseData | null;
};

export type DeputyReportExportScheduleTimesheetSalesResponseData = {
	jobId?: string | null;
};

export type DeputyResolveDisputedAttestationResponseResolveDisputedAttestationResponseBody =
	{
		status?: string | null;
	};

export type DeputyResponseHardConstraint = string;

export type DeputyResponseRecommendedStatus = string;

export type DeputyResponseSoftConstraint = string;

export type DeputyResponseSuggestedEmployee = {
	id?: number | null;
	displayName?: string | null;
	photoUrl?: string | null;
	recommendedStatus?: DeputyResponseRecommendedStatus | null;
	failedHardConstraints?: Array<DeputyResponseHardConstraint> | null;
	failedSoftConstraints?: Array<DeputyResponseSoftConstraint> | null;
	wage?: string | null;
	hoursScheduled?: string | null;
};

export type DeputyRoleRolePrivileges = {
	privileges?: Array<DeputyEmployeeRolePrivilege> | null;
};

export type DeputyRoster = {
	Id?: number | null;
	Date?: string | null;
	StartTime?: number | null;
	EndTime?: number | null;
	Mealbreak?: string | null;
	/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
	Slots?: (Array<Record<string, DeputyJsonValue>> | string) | null;
	TotalTime?: number | null;
	Cost?: number | null;
	OperationalUnit?: number | null;
	Employee?: number | null;
	Comment?: string | null;
	Warning?: string | null;
	WarningOverrideComment?: string | null;
	Published?: boolean | null;
	MatchedByTimesheet?: number | null;
	CustomFieldData?: number | null;
	Open?: boolean | null;
	ApprovalRequired?: boolean | null;
	ConfirmStatus?: number | null;
	ConfirmComment?: string | null;
	ConfirmBy?: number | null;
	ConfirmTime?: number | null;
	SwapStatus?: number | null;
	SwapManageBy?: number | null;
	ShiftTemplate?: number | null;
	ConnectStatus?: number | null;
	ParentId?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	OperationalUnitObject?: Record<string, DeputyJsonValue> | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
	MatchedByTimesheetObject?: Record<string, DeputyJsonValue> | null;
	CustomFieldDataObject?: Record<string, DeputyJsonValue> | null;
	ConfirmByObject?: Record<string, DeputyJsonValue> | null;
	SwapManageByObject?: Record<string, DeputyJsonValue> | null;
	ShiftTemplateObject?: Record<string, DeputyJsonValue> | null;
	Parent?: Record<string, DeputyJsonValue> | null;
	DirtyDeputecRosterLiveStateAsRoster?: boolean | null;
};

export type DeputyRosterChildRoster = {
	id?: number | null;
	date?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	area?: DeputyTenanttsav2modelArea | null;
};

export type DeputyRosterOpen = {
	Id?: number | null;
	Roster?: number | null;
	Employee?: number | null;
	Accepted?: boolean | null;
	Seen?: boolean | null;
	Declined?: boolean | null;
	Link?: string | null;
	Message?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	RosterObject?: Record<string, DeputyJsonValue> | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyRosterSwap = {
	Id?: number | null;
	SourceRoster?: number | null;
	TargetRoster?: number | null;
	Employee?: number | null;
	Status?: number | null;
	RequestMessage?: string | null;
	ResponseMessage?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	SourceRosterObject?: Record<string, DeputyJsonValue> | null;
	TargetRosterObject?: Record<string, DeputyJsonValue> | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyRosterTemplate = {
	Id?: number | null;
	Name?: string | null;
	Company?: number | null;
	Type?: number | null;
	Description?: string | null;
	Shifts?: string | null;
	TotalCount?: number | null;
	StartFrom?: string | null;
	EndTo?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputySalesData = {
	Id?: number | null;
	Date?: string | null;
	Timestamp?: number | null;
	Employee?: number | null;
	OperationalUnit?: number | null;
	SalesType?: string | null;
	SalesRef?: string | null;
	SalesQty?: number | null;
	SalesAmount?: number | null;
	SalesPayload?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
	OperationalUnitObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputySchedule = {
	Id?: number | null;
	Name?: string | null;
	StartDate?: string | null;
	StartTime?: string | null;
	EndTime?: string | null;
	RepeatType?: number | null;
	RepeatEvery?: number | null;
	WeeklyOnDays?: string | null;
	MonthlyOnDates?: string | null;
	MonthlyOnDays?: string | null;
	EndDate?: string | null;
	Exception?: string | null;
	Saved?: boolean | null;
	Orm?: string | null;
	Template?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyScheduleAgentGetLateResponse = {
	success?: boolean | null;
	data?: Array<DeputyScheduleAgentLateEntry> | null;
	metadata?: DeputyScheduleAgentMetadata | null;
};

export type DeputyScheduleAgentLateEntry = {
	employeeId?: number | null;
	employeeName?: string | null;
	shift?: DeputyScheduleAgentShiftInfo | null;
	timesheet?: DeputyScheduleAgentTimesheetInfo | null;
	minutesLate?: number | null;
	status?: DeputyScheduleAgentLateStatus | null;
};

export type DeputyScheduleAgentLateStatus = string;

export type DeputyScheduleAgentMetadata = {
	nextCursor?: string | null;
};

export type DeputyScheduleAgentShiftInfo = {
	id?: number | null;
	startTime?: string | null;
	endTime?: string | null;
	areaId?: number | null;
	areaName?: string | null;
	locationId?: number | null;
	locationName?: string | null;
};

export type DeputyScheduleAgentTimesheetInfo = {
	id?: number | null;
	startTime?: string | null;
	endTime?: string | null;
};

/** Response from upsert shifts. Synchronous and asynchronous modes. */
export type DeputyScheduleAgentUpsertShiftsResponse = {
	success?: boolean | null;
	data?: Array<DeputyUpsertShiftsResponseUpsertResult> | null;
	metadata?: DeputyScheduleAgentUpsertShiftsResponseMetadata | null;
};

export type DeputyScheduleAgentUpsertShiftsResponseMetadata = {
	summary?: DeputyMetadataSummary | null;
	/** Operation ID for async requests. Use /api/operations/v2/operations/{id} to poll for results. Empty for synchronous requests. */
	operationId?: string | null;
};

/** Creates bulk consents response. */
export type DeputyScheduleConsentCreateBulkConsentsResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelConsent> | null;
};

export type DeputyScheduleFiltersData = {
	employmentTypes?: Array<DeputyModelfiltersEmploymentType> | null;
	trainings?: Array<DeputyFiltersTraining> | null;
	stressProfiles?: Array<DeputyModelfiltersStressProfile> | null;
	payRates?: Array<DeputyFiltersPayRate> | null;
	roles?: Array<DeputyFiltersAccessLevel> | null;
	primaryLocations?: Array<DeputyFiltersPrimaryLocation> | null;
};

export type DeputyScheduleFiltersResponse = {
	success?: boolean | null;
	data?: DeputyScheduleFiltersData | null;
};

export type DeputyScheduleShiftAggregatedListResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelAggregatedListData> | null;
	/** Additional metadata (populated when expandMetadata is true). */
	metadata?: DeputyScheduleShiftAggregatedListResponseMetadata | null;
};

export type DeputyScheduleShiftAggregatedListResponseMetadata = {
	/** List of custom field definitions for employees. */
	customFields?: Array<DeputyMetadataMetadataCustomField> | null;
};

export type DeputyScheduleShiftAutofillResponse = {
	success?: boolean | null;
	metadata?: DeputyScheduleShiftAutofillResponseMetadata | null;
};

export type DeputyScheduleShiftAutofillResponseMetadata = {
	operation?: DeputyScheduleShiftOperation | null;
};

export type DeputyScheduleShiftBulkDefaultShiftResponse = {
	success?: boolean | null;
	items?: Array<DeputyScheduleShiftBulkDefaultShiftResponseItem> | null;
};

export type DeputyScheduleShiftBulkDefaultShiftResponseItem = {
	date?: string | null;
	area?: number | null;
	success?: boolean | null;
	shift?: DeputyModelShiftRequest | null;
	errorMessage?: string | null;
};

/** Response after initiating bulk patch operation. Asynchronous API - returns immediately with operation ID. */
export type DeputyScheduleShiftBulkPatchResponse = {
	/** Indicates whether the bulk patch request was accepted. */
	success?: boolean | null;
	/** Metadata containing the operation tracking information. */
	metadata?: DeputyScheduleShiftBulkPatchResponseMetadata | null;
};

export type DeputyScheduleShiftBulkPatchResponseMetadata = {
	/** Operation object containing the operation ID and locks. Use the operation.id to poll for completion status. */
	operation?: DeputyScheduleShiftOperation | null;
};

/** Response after initiating bulk update operation. Asynchronous API - returns immediately with operation ID. */
export type DeputyScheduleShiftBulkUpdateResponse = {
	/** Indicates whether the bulk update request was accepted. */
	success?: boolean | null;
	/** Metadata containing the operation tracking information. */
	metadata?: DeputyScheduleShiftBulkUpdateResponseMetadata | null;
};

export type DeputyScheduleShiftBulkUpdateResponseMetadata = {
	/** Operation object containing the operation ID and locks. Use the operation.id to poll for completion status. */
	operation?: DeputyScheduleShiftOperation | null;
};

/** Response after initiating bulk upsert operation. Asynchronous API - returns immediately with operation ID. */
export type DeputyScheduleShiftBulkUpsertResponse = {
	/** Indicates whether the bulk upsert request was accepted. */
	success?: boolean | null;
	/** Metadata containing the operation tracking information. */
	metadata?: DeputyScheduleShiftBulkUpsertResponseMetadata | null;
};

export type DeputyScheduleShiftBulkUpsertResponseMetadata = {
	/** Operation object containing the operation ID and locks. Use the operation.id to poll for completion status. */
	operation?: DeputyScheduleShiftOperation | null;
};

export type DeputyScheduleShiftCheckConsentResponse = {
	success?: boolean | null;
	data?: DeputyScheduleShiftCheckConsentResponseData | null;
};

export type DeputyScheduleShiftCheckConsentResponseAction = string;

export type DeputyScheduleShiftCheckConsentResponseData = {
	shifts?: Array<DeputyScheduleShiftCheckConsentResponseShift> | null;
	aggregated?: DeputyCheckConsentResponseAggregated | null;
};

export type DeputyScheduleShiftCheckConsentResponseOperation = string;

export type DeputyScheduleShiftCheckConsentResponseRuleConfig = {
	field?: string | null;
	operation?: DeputyScheduleShiftCheckConsentResponseOperation | null;
	value?: string | null;
	gap?: number | null;
	space?: number | null;
	action?: DeputyScheduleShiftCheckConsentResponseAction | null;
	boundary?: string | null;
	overnightGap?: number | null;
};

export type DeputyScheduleShiftCheckConsentResponseShift = {
	id?: number | null;
	isConsentRequired?: boolean | null;
	isPublishRequired?: boolean | null;
	violatedRules?: Array<DeputyCheckConsentResponseViolatedRule> | null;
	action?: DeputyConsentConsentAction | null;
};

export type DeputyScheduleShiftCheckConsentResponseWarning = {
	message?: string | null;
};

/** Response after initiating copy operation. Asynchronous API - returns immediately with job ID. */
export type DeputyScheduleShiftCopyResponse = {
	/** Indicates whether the copy request was accepted. */
	success?: boolean | null;
	/** Data containing the job tracking information. */
	data?: DeputyCopyResponseCopyResponseData | null;
	/** Metadata containing operation details for the new operations-based flow. */
	metadata?: DeputyScheduleShiftCopyResponseMetadata | null;
};

export type DeputyScheduleShiftCopyResponseMetadata = {
	/** Operation details for tracking via /operations/v2/operations/{id}. Present when the operations-based copy flow is enabled. */
	operation?: DeputyScheduleShiftOperation | null;
};

/** Response containing the status of a copy operation. Synchronous API. */
export type DeputyScheduleShiftCopyStatusResponse = {
	/** Indicates whether the status request was successful. */
	success?: boolean | null;
	/** Status data for the copy operation. */
	data?: DeputyCopyStatusResponseCopyStatusData | null;
};

/** Response after creating a shift. Synchronous API - shift creation completes immediately. Cost recalculation for affected shifts runs asynchronously in the background. If cost recalculation is triggered, metadata.operation contains the operation ID for polling status. */
export type DeputyScheduleShiftCreateResponse = {
	/** Indicates whether the creation was successful. */
	success?: boolean | null;
	/** The created shift with all populated fields including the generated ID. */
	data?: DeputyTenantschedulev2modelShift | null;
	/** Optional metadata containing operation tracking information for asynchronous background jobs. */
	metadata?: DeputyScheduleShiftCreateResponseMetadata | null;
};

export type DeputyScheduleShiftCreateResponseMetadata = {
	/** Operation tracking information for background cost recalculation. One operation tracks cost recalculation for all affected employees' shifts in the pay period. */
	operation?: DeputyScheduleShiftOperation | null;
};

export type DeputyScheduleShiftDeclineShiftResponse = {
	success?: boolean | null;
	data?: Array<DeputyDeclineShiftResponseDeclineShiftResponseData> | null;
};

export type DeputyScheduleShiftDefaultShiftResponse = {
	success?: boolean | null;
	data?: DeputyModelShiftRequest | null;
};

export type DeputyScheduleShiftDeleteOpenInvitationsResponse = {
	success?: boolean | null;
};

/** Response after deleting a shift. Synchronous API - shift deletion completes immediately. Cost recalculation for affected shifts runs asynchronously in the background. If cost recalculation is triggered, metadata.operation contains the operation ID for polling status. */
export type DeputyScheduleShiftDeleteResponse = {
	success?: boolean | null;
	metadata?: DeputyScheduleShiftDeleteResponseMetadata | null;
};

export type DeputyScheduleShiftDeleteResponseMetadata = {
	operation?: DeputyScheduleShiftOperation | null;
};

/** Response after deleting a shift. Synchronous API. */
export type DeputyScheduleShiftDeleteShiftResponse = {
	/** Indicates whether the deletion was successful. */
	success?: boolean | null;
	/** The shift that was marked for deletion (if applicable). */
	shiftPendingDelete?: DeputyTenantschedulev2modelShift | null;
};

export type DeputyScheduleShiftGetBidsStatusCountsResponse = {
	success?: boolean | null;
	data?: Array<DeputyGetBidsStatusCountsResponseStatusCount> | null;
};

export type DeputyScheduleShiftGetOpenInvitationsResponse = {
	success?: boolean | null;
	data?: Array<DeputyGetOpenInvitationsResponseOpenInvitationsData> | null;
};

export type DeputyScheduleShiftGetOpenInvitationsResponseEmployee = {
	id?: number | null;
	displayName?: string | null;
	photoUrl?: string | null;
};

export type DeputyScheduleShiftGetOpenShiftsResponse = {
	success?: boolean | null;
	data?: DeputyGetOpenShiftsResponseOpenShifts | null;
	/** Additional metadata (populated when expandMetadata is true). */
	metadata?: DeputyScheduleShiftGetOpenShiftsResponseMetadata | null;
};

export type DeputyScheduleShiftGetOpenShiftsResponseEmployee = {
	id?: number | null;
	displayName?: string | null;
	photoUrl?: string | null;
	message?: string | null;
};

/** Metadata containing custom field definitions and other supplementary data. */
export type DeputyScheduleShiftGetOpenShiftsResponseMetadata = {
	/** List of custom field definitions for employees. */
	customFields?: Array<DeputyMetadataMetadataCustomField> | null;
};

export type DeputyScheduleShiftGetOpenStatusCountsResponse = {
	success?: boolean | null;
	data?: Array<DeputyGetOpenStatusCountsResponseOpenStatusCountData> | null;
};

/** Response containing shift data and optional metadata. Synchronous API. */
export type DeputyScheduleShiftGetResponse = {
	/** Indicates whether the request was successful. */
	success?: boolean | null;
	/** The shift data. */
	data?: DeputyTenantschedulev2modelShift | null;
	/** Additional metadata (only populated if expandMetadata was true in the request). */
	metadata?: DeputyGetResponseShiftMetadata | null;
};

export type DeputyScheduleShiftHistoryResponse = {
	success?: boolean | null;
	data?: DeputyModelHistoryData | null;
};

export type DeputyScheduleShiftLinkShiftResponse = {
	success?: boolean | null;
	data?: DeputyTenantschedulev2modelShift | null;
	/** Optional metadata containing operation tracking information for asynchronous background jobs. */
	metadata?: DeputyScheduleShiftLinkShiftResponseMetadata | null;
};

export type DeputyScheduleShiftLinkShiftResponseMetadata = {
	/** Operation tracking information for background cost recalculation. */
	operation?: DeputyScheduleShiftOperation | null;
};

/** Response containing a list of shifts. Synchronous API. */
export type DeputyScheduleShiftListResponse = {
	/** Indicates whether the request was successful. */
	success?: boolean | null;
	/** List of shifts matching the filter criteria. */
	data?: Array<DeputyTenantschedulev2modelShift> | null;
	/** Cursor to fetch the next page of results. Present only if more results are available. */
	nextCursor?: string | null;
	/** Additional metadata (populated when expandMetadata header is true). */
	metadata?: DeputyScheduleShiftListResponseMetadata | null;
};

export type DeputyScheduleShiftListResponseMetadata = {
	customFields?: Array<DeputyMetadataMetadataCustomField> | null;
};

export type DeputyScheduleShiftListShiftResponse = {
	success?: boolean | null;
	data?: DeputyListShiftResponseListShiftData | null;
	metadata?: DeputyScheduleShiftListShiftResponseMetadata | null;
};

export type DeputyScheduleShiftListShiftResponseEmployeeProfile = {
	id?: number | null;
	name?: string | null;
	displayName?: string | null;
	photoUrl?: string | null;
};

export type DeputyScheduleShiftListShiftResponseMetadata = {
	employee?: Array<DeputyScheduleShiftListShiftResponseEmployeeProfile> | null;
	customFields?: Array<DeputyMetadataMetadataCustomField> | null;
};

export type DeputyScheduleShiftLogResponse = {
	success?: boolean | null;
	data?: DeputyModelShiftLogData | null;
};

export type DeputyScheduleShiftOpenShiftPendingApprovalsResponse = {
	success?: boolean | null;
	data?: Array<DeputyOpenShiftPendingApprovalsResponseOpenShiftPendingApprovalsData> | null;
	metadata?: DeputyScheduleShiftOpenShiftPendingApprovalsResponseMetadata | null;
};

export type DeputyScheduleShiftOpenShiftPendingApprovalsResponseMetadata = {
	nextCursor?: string | null;
	areas?: Array<DeputyScheduleShiftOpenShiftPendingApprovalsResponseMetadataArea> | null;
	locations?: Array<DeputyScheduleShiftOpenShiftPendingApprovalsResponseMetadataLocation> | null;
	employeeProfiles?: Array<DeputyScheduleShiftOpenShiftPendingApprovalsResponseMetadataEmployeeProfile> | null;
	totalCount?: string | null;
	/** List of custom field definitions (populated when expandMetadata is true). */
	customFields?: Array<DeputyMetadataMetadataCustomField> | null;
};

export type DeputyScheduleShiftOpenShiftPendingApprovalsResponseMetadataArea = {
	id?: number | null;
	name?: string | null;
	locationId?: number | null;
};

export type DeputyScheduleShiftOpenShiftPendingApprovalsResponseMetadataEmployeeProfile =
	{
		id?: number | null;
		name?: string | null;
		displayName?: string | null;
		photoUrl?: string | null;
		userId?: number | null;
	};

export type DeputyScheduleShiftOpenShiftPendingApprovalsResponseMetadataLocation =
	{
		id?: number | null;
		name?: string | null;
	};

/** Operation tracking information for asynchronous APIs. */
export type DeputyScheduleShiftOperation = {
	/** Unique identifier for the operation. Use this to poll /operations/v2/operations/{id} for status updates. */
	operationId?: string | null;
	/** Virtual Locks held by this operation that prevent conflicting operations. */
	locks?: Array<DeputyOperationLock> | null;
};

/** Response after initiating publish operation. Asynchronous API - returns immediately with operation ID. If validation errors exist, success=false and data.validation contains the errors. */
export type DeputyScheduleShiftPublishResponse = {
	success?: boolean | null;
	data?: DeputyScheduleShiftPublishResponseData | null;
	metadata?: DeputyScheduleShiftPublishResponseMetadata | null;
};

export type DeputyScheduleShiftPublishResponseData = {
	validation?: DeputyPublishResponseValidationResult | null;
};

export type DeputyScheduleShiftPublishResponseMetadata = {
	/** Operation object containing the operation ID. Use the operation.id to poll for completion status. */
	operation?: DeputyScheduleShiftOperation | null;
};

export type DeputyScheduleShiftPublishResponseValidationError = {
	reason?: string | null;
	employeeId?: number | null;
	employeeName?: string | null;
};

export type DeputyScheduleShiftResaveResponse = {
	success?: boolean | null;
	data?: DeputyScheduleShiftResaveResponseData | null;
};

export type DeputyScheduleShiftResaveResponseData = {
	shifts?: Array<DeputyScheduleShiftResaveResponseShift> | null;
};

export type DeputyScheduleShiftResaveResponseShift = {
	id?: number | null;
};

export type DeputyScheduleShiftShiftPermissionResponse = {
	success?: boolean | null;
	data?: DeputyScheduleShiftShiftPermissionResponseData | null;
};

export type DeputyScheduleShiftShiftPermissionResponseData = {
	canOffer?: boolean | null;
	canSwap?: boolean | null;
};

export type DeputyScheduleShiftSplitShiftResponse = {
	success?: boolean | null;
	data?: Array<DeputyTenantschedulev2modelShift> | null;
	/** Optional metadata containing operation tracking information for asynchronous background jobs. */
	metadata?: DeputyScheduleShiftSplitShiftResponseMetadata | null;
};

export type DeputyScheduleShiftSplitShiftResponseMetadata = {
	/** Operation tracking information for background cost recalculation. */
	operation?: DeputyScheduleShiftOperation | null;
};

export type DeputyScheduleShiftUpdateOpenShiftStatusResponse = {
	success?: boolean | null;
	data?: DeputyTenantschedulev2modelShift | null;
};

/** Response after updating a shift. Synchronous API - shift update completes immediately. Cost recalculation for affected shifts runs asynchronously in the background. If cost recalculation is triggered, metadata.operation contains the operation ID for polling status. */
export type DeputyScheduleShiftUpdateResponse = {
	success?: boolean | null;
	data?: DeputyTenantschedulev2modelShift | null;
	/** Optional metadata containing operation tracking information for asynchronous background jobs. */
	metadata?: DeputyScheduleShiftUpdateResponseMetadata | null;
};

export type DeputyScheduleShiftUpdateResponseMetadata = {
	/** Operation tracking information for background cost recalculation. One operation tracks cost recalculation for all affected employees' shifts in the pay period. */
	operation?: DeputyScheduleShiftOperation | null;
};

export type DeputyScheduleShiftValidateExternalShiftsResponse = {
	success?: boolean | null;
	shifts?: Array<DeputyValidateExternalShiftsResponseValidatedShift> | null;
};

export type DeputyScheduleShiftValidateExternalShiftsResponseValidationError = {
	type?: DeputyValidateExternalShiftsResponseValidationErrorType | null;
	details?: Array<DeputyValidateExternalShiftsResponseValidationErrorDetails> | null;
};

export type DeputyScheduleTemplateBulkDeleteTemplateResponse = {
	success?: boolean | null;
	metadata?: DeputyScheduleTemplateBulkDeleteTemplateResponseMetadata | null;
};

export type DeputyScheduleTemplateBulkDeleteTemplateResponseMetadata = {
	deletedCount?: number | null;
	deletedIds?: Array<number> | null;
	failedIds?: Array<number> | null;
};

export type DeputyScheduleTemplateCreateTemplateResponse = {
	success?: boolean | null;
};

export type DeputyScheduleTemplateLoadTemplateResponse = {
	success?: boolean | null;
	data?: DeputyLoadTemplateResponseLoadResponseData | null;
};

export type DeputySession = {
	Id?: number | null;
	UserId?: number | null;
	Ip?: string | null;
	Host?: string | null;
	Browser?: string | null;
	ScreenRes?: string | null;
	Start?: number | null;
	End?: number | null;
	Modified?: string | null;
	User?: Record<string, DeputyJsonValue> | null;
};

export type DeputySessionHistoryListResponse = {
	success?: boolean | null;
	data?: Array<DeputyModelSessionHistoryRecord> | null;
	nextCursor?: string | null;
};

export type DeputySettingPaywallSettingPaywallCta = string;

export type DeputySettingPaywallSettingPaywallType = string;

export type DeputySettingsGetSettingsData = {
	showDeputyAi?: boolean | null;
};

export type DeputySettingsGetSettingsResponse = {
	success?: boolean | null;
	data?: DeputySettingsGetSettingsData | null;
};

export type DeputyShiftBidBidApproveResponse = {
	success?: boolean | null;
	data?: DeputyShiftBidBidApproveResponseData | null;
};

export type DeputyShiftBidBidApproveResponseData = {
	shifts?: Array<DeputyTenantschedulev2modelShift> | null;
};

export type DeputyShiftConsentChangesetShiftConsentAction = string;

export type DeputyShiftConsentChangesetShiftConsentChangesetData = {
	start?: string | null;
	end?: string | null;
	approvalRequired?: boolean | null;
	cost?: number | null;
	date?: string | null;
	employee?: number | null;
	mealbreakSlotsUnpaidMinutes?: number | null;
	mealbreakSlots?: Array<DeputyModelBreak> | null;
	isOpen?: boolean | null;
	area?: number | null;
	duration?: number | null;
	location?: number | null;
};

export type DeputyShiftConsentChangesetShiftConsentStatus = string;

export type DeputyShiftLogDataShiftLogGroup = {
	date?: string | null;
	timezone?: string | null;
	events?: Array<DeputyShiftLogGroupShiftLogEvent> | null;
};

export type DeputyShiftLogGroupShiftLogEvent = {
	photoUrl?: string | null;
	name?: string | null;
	type?: string | null;
	updated?: string | null;
	details?: Array<DeputyShiftLogGroupShiftLogEventDetail> | null;
};

export type DeputyShiftLogGroupShiftLogEventDetail = {
	field?: string | null;
	old?: string | null;
	new?: string | null;
};

export type DeputyShiftOffersResetOfferResponse = {
	success?: boolean | null;
	data?: Array<DeputyTenantschedulev2modelShift> | null;
};

export type DeputyShiftOffersSendOfferResponse = {
	success?: boolean | null;
	data?: Array<DeputyTenantschedulev2modelShift> | null;
	metadata?: DeputyShiftOffersSendOfferResponseMetadata | null;
};

export type DeputyShiftOffersSendOfferResponseMetadata = {
	countEmployeeWithNoContactInfo?: number | null;
	operationId?: string | null;
};

export type DeputyShiftSuggestionResponse = {
	success?: boolean | null;
	data?: DeputyShiftSuggestionResponseData | null;
	metadata?: DeputyShiftSuggestionResponseMetadata | null;
};

export type DeputyShiftSuggestionResponseData = {
	employees?: Array<DeputyResponseSuggestedEmployee> | null;
};

export type DeputyShiftSuggestionResponseMetadata = {
	nextCursor?: string | null;
};

export type DeputyShiftSwapSwapConfirmResponse = {
	success?: boolean | null;
	data?: DeputyShiftSwapSwapConfirmResponseData | null;
};

export type DeputyShiftSwapSwapConfirmResponseData = {
	shifts?: Array<DeputyTenantschedulev2modelShift> | null;
	errors?: Array<DeputySwapConfirmResponseErrors> | null;
	swapCost?: number | null;
};

export type DeputyShiftSwapSwapDeclineResponse = {
	success?: boolean | null;
	data?: DeputyShiftSwapSwapDeclineResponseData | null;
};

export type DeputyShiftSwapSwapDeclineResponseData = {
	shifts?: Array<DeputyTenantschedulev2modelShift> | null;
};

export type DeputyShiftSwapSwapPendingResponse = {
	success?: boolean | null;
	data?: Array<DeputyShiftSwapSwapPendingResponseData> | null;
	metadata?: DeputyShiftSwapSwapPendingResponseMetadata | null;
};

export type DeputyShiftSwapSwapPendingResponseData = {
	id?: number | null;
	sourceShift?: DeputyTenantschedulev2modelShift | null;
	targetShift?: DeputyTenantschedulev2modelShift | null;
	creatorId?: number | null;
	targetEmployeeId?: number | null;
	requestMessage?: string | null;
	responseMessage?: string | null;
	status?: string | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyShiftSwapSwapPendingResponseMetadata = {
	nextCursor?: string | null;
	locations?: Array<DeputyShiftSwapSwapPendingResponseMetadataLocation> | null;
	areas?: Array<DeputyShiftSwapSwapPendingResponseMetadataArea> | null;
	employeeProfiles?: Array<DeputyShiftSwapSwapPendingResponseMetadataEmployeeProfile> | null;
	totalCount?: string | null;
};

export type DeputyShiftSwapSwapPendingResponseMetadataArea = {
	id?: number | null;
	name?: string | null;
	locationId?: number | null;
};

export type DeputyShiftSwapSwapPendingResponseMetadataEmployeeProfile = {
	id?: number | null;
	displayName?: string | null;
	photoUrl?: string | null;
	userId?: number | null;
};

export type DeputyShiftSwapSwapPendingResponseMetadataLocation = {
	id?: number | null;
	name?: string | null;
};

export type DeputyShiftSwapSwapRecommendationResponse = {
	success?: boolean | null;
	data?: DeputyShiftSwapSwapRecommendationResponseData | null;
	metadata?: DeputyShiftSwapSwapRecommendationResponseMetadata | null;
};

export type DeputyShiftSwapSwapRecommendationResponseData = {
	shifts?: Array<DeputyTenantschedulev2modelShift> | null;
};

export type DeputyShiftSwapSwapRecommendationResponseMetadata = {
	nextCursor?: string | null;
	locations?: Array<DeputyShiftSwapSwapRecommendationResponseMetadataLocation> | null;
	areas?: Array<DeputyShiftSwapSwapRecommendationResponseMetadataArea> | null;
	employeeProfiles?: Array<DeputyShiftSwapSwapRecommendationResponseMetadataEmployeeProfile> | null;
};

export type DeputyShiftSwapSwapRecommendationResponseMetadataArea = {
	id?: number | null;
	name?: string | null;
	locationId?: number | null;
};

export type DeputyShiftSwapSwapRecommendationResponseMetadataEmployeeProfile = {
	id?: number | null;
	displayName?: string | null;
	photoUrl?: string | null;
};

export type DeputyShiftSwapSwapRecommendationResponseMetadataLocation = {
	id?: number | null;
	name?: string | null;
};

export type DeputyShiftTemplate = {
	Id?: number | null;
	Name?: string | null;
	TotalTime?: number | null;
	/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
	Slots?: (Array<Record<string, DeputyJsonValue>> | string) | null;
	Schedule?: number | null;
	Active?: boolean | null;
	AutoCommitBreak?: boolean | null;
	BlockEarlyBreakEnd?: boolean | null;
	BlockEarlyBreakStart?: boolean | null;
	/** The live API answers an object (break and early-start rules); the reference gives a string. */
	AdditionalConfig?: (Record<string, DeputyJsonValue> | string) | null;
	Country?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	ScheduleObject?: Record<string, DeputyJsonValue> | null;
	CountryObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputySmsLog = {
	Id?: number | null;
	Destination?: string | null;
	Message?: string | null;
	Count?: number | null;
	SmsId?: string | null;
	DeliveryReport?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyState = {
	Id?: number | null;
	Country?: number | null;
	Code?: string | null;
	Active?: boolean | null;
	SortOrder?: number | null;
	State?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	CountryObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyStressProfile = {
	Id?: number | null;
	Name?: string | null;
	MaxHoursPerShift?: number | null;
	MaxHoursPerPeriod?: number | null;
	MaxDaysPerPeriod?: number | null;
	MaxHoursPerDay?: number | null;
	GapHoursBetweenShifts?: number | null;
	CustomRules?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputySwapConfirmResponseErrors = {
	shiftId?: number | null;
	messages?: Array<string> | null;
	canOverride?: boolean | null;
};

export type DeputySystemUsageBalance = {
	Id?: number | null;
	Type?: number | null;
	Date?: string | null;
	Credit?: number | null;
	Description?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputySystemUsageTracking = {
	Id?: number | null;
	Date?: string | null;
	EmpId?: number | null;
	CompanyId?: number | null;
	BalanceId?: number | null;
	UsageType?: number | null;
	UsageRecordId?: number | null;
	Usage?: number | null;
	Description?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Company?: Record<string, DeputyJsonValue> | null;
	Balance?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTask = {
	Id?: number | null;
	TaskSetupId?: number | null;
	OpUnitId?: number | null;
	GroupId?: number | null;
	DayTimestamp?: number | null;
	Date?: string | null;
	OrigDayTimestamp?: number | null;
	OrigDate?: string | null;
	AvailableAfterTimestamp?: number | null;
	DueDate?: string | null;
	DueTimestamp?: number | null;
	RepeatIfNotCompleted?: boolean | null;
	SortOrder?: number | null;
	Type?: number | null;
	Question?: string | null;
	Answer?: string | null;
	Comment?: string | null;
	UserEntry?: number | null;
	UserPerformTask?: number | null;
	UserResponsible?: number | null;
	Created?: string | null;
	Modified?: string | null;
	TsCompleted?: number | null;
	Start?: number | null;
	End?: number | null;
	Duration?: number | null;
	TaskSetup?: Record<string, DeputyJsonValue> | null;
	OpUnit?: Record<string, DeputyJsonValue> | null;
	Group?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTaskGroup = {
	Id?: number | null;
	GroupSetupId?: number | null;
	Key?: string | null;
	Name?: string | null;
	DayTimestamp?: number | null;
	Date?: string | null;
	OrigDayTimestamp?: number | null;
	OrigDate?: string | null;
	OpUnitId?: number | null;
	SortOrder?: number | null;
	Comment?: string | null;
	LaborModel?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	GroupSetup?: Record<string, DeputyJsonValue> | null;
	OpUnit?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTaskGroupSetup = {
	Id?: number | null;
	Key?: string | null;
	Name?: string | null;
	Active?: boolean | null;
	Compulsory?: boolean | null;
	Notification?: string | null;
	Deadline?: number | null;
	Plugins?: string | null;
	Oncreate?: string | null;
	Onsubmit?: string | null;
	Comment?: string | null;
	LaborModel?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyTaskOpunitConfig = {
	Id?: number | null;
	TaskSetupId?: number | null;
	TaskGroupId?: number | null;
	Active?: boolean | null;
	SortOrder?: number | null;
	OpUnitId?: number | null;
	Schedule?: number | null;
	Type?: number | null;
	AvailableAfter?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	TaskSetup?: Record<string, DeputyJsonValue> | null;
	TaskGroup?: Record<string, DeputyJsonValue> | null;
	OpUnit?: Record<string, DeputyJsonValue> | null;
	ScheduleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTaskSetup = {
	Id?: number | null;
	GroupId?: number | null;
	Type?: number | null;
	Parent?: number | null;
	Question?: string | null;
	Default?: string | null;
	SortOrder?: number | null;
	Schedule?: number | null;
	OnYes?: string | null;
	OnNo?: string | null;
	RenderFunc?: string | null;
	Active?: boolean | null;
	AvailableAfter?: string | null;
	RepeatIfNotCompleted?: boolean | null;
	Time?: string | null;
	Section?: string | null;
	Priority?: string | null;
	Helptext?: string | null;
	SupercedePrev?: boolean | null;
	Colour?: string | null;
	OnStart?: string | null;
	OnSubmit?: string | null;
	Duration?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	Group?: Record<string, DeputyJsonValue> | null;
	ScheduleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTeam = {
	Id?: number | null;
	LeaderEmployee?: number | null;
	Name?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	LeaderEmployeeObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTemplateSettingPaywall = {
	id?: string | null;
	type?: DeputySettingPaywallSettingPaywallType | null;
	name?: string | null;
	cta?: DeputySettingPaywallSettingPaywallCta | null;
};

export type DeputyTimesheet = {
	Id?: number | null;
	Employee?: number | null;
	EmployeeHistory?: number | null;
	EmployeeAgreement?: number | null;
	Date?: string | null;
	StartTime?: number | null;
	EndTime?: number | null;
	Mealbreak?: string | null;
	MealbreakSlots?: string | null;
	/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
	Slots?: (Array<Record<string, DeputyJsonValue>> | string) | null;
	TotalTime?: number | null;
	TotalTimeInv?: number | null;
	Cost?: number | null;
	Roster?: number | null;
	EmployeeComment?: string | null;
	SupervisorComment?: string | null;
	Supervisor?: number | null;
	Disputed?: boolean | null;
	TimeApproved?: boolean | null;
	TimeApprover?: number | null;
	Discarded?: boolean | null;
	ValidationFlag?: number | null;
	OperationalUnit?: number | null;
	IsInProgress?: boolean | null;
	IsLeave?: boolean | null;
	LeaveId?: number | null;
	LeaveRule?: number | null;
	Invoiced?: boolean | null;
	InvoiceComment?: string | null;
	PayRuleApproved?: boolean | null;
	Exported?: boolean | null;
	StagingId?: number | null;
	PayStaged?: boolean | null;
	PaycycleId?: number | null;
	AccrualState?: number | null;
	AccrualStateChangedAt?: string | null;
	AccrualAttempts?: number | null;
	MarkedPaidUnpaidAt?: string | null;
	File?: number | null;
	CustomFieldData?: number | null;
	RealTime?: boolean | null;
	AutoProcessed?: boolean | null;
	AutoRounded?: boolean | null;
	AutoTimeApproved?: boolean | null;
	AutoPayRuleApproved?: boolean | null;
	Metadata?: string | null;
	ParentId?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	ReviewState?: number | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
	EmployeeAgreementObject?: Record<string, DeputyJsonValue> | null;
	RosterObject?: Record<string, DeputyJsonValue> | null;
	SupervisorObject?: Record<string, DeputyJsonValue> | null;
	OperationalUnitObject?: Record<string, DeputyJsonValue> | null;
	Leave?: Record<string, DeputyJsonValue> | null;
	LeaveRuleObject?: Record<string, DeputyJsonValue> | null;
	Staging?: Record<string, DeputyJsonValue> | null;
	Paycycle?: Record<string, DeputyJsonValue> | null;
	CustomFieldDataObject?: Record<string, DeputyJsonValue> | null;
	Parent?: Record<string, DeputyJsonValue> | null;
	DirtyDeputecPayrateCalculationMetadata?: boolean | null;
};

export type DeputyTimesheetExport = {
	Id?: number | null;
	Label?: string | null;
	Company?: number | null;
	CompanyPeriod?: number | null;
	ExportData?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	CompanyObject?: Record<string, DeputyJsonValue> | null;
	CompanyPeriodObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTimesheetExportConfigFilters = {
	locationType?: DeputyModelLocationTypeFilterOption | null;
	dateRangeType?: DeputyModelDateRangeTypeFilterOption | null;
};

export type DeputyTimesheetExportGetConfigResponse = {
	success?: boolean | null;
	filters?: DeputyTimesheetExportConfigFilters | null;
};

export type DeputyTimesheetExportGetFeatureStatusResponse = {
	success?: boolean | null;
	enabled?: boolean | null;
};

export type DeputyTimesheetExportGetPayPeriodFilterOptionsResponse = {
	success?: boolean | null;
	payPeriods?: Array<DeputyModelPayPeriodFilterOption> | null;
};

export type DeputyTimesheetExportRateSummaryResponse = {
	rateSummaries?: Array<DeputyModelRateSummary> | null;
};

export type DeputyTimesheetExportRefreshEmployeeFilterOptionsResponse = {
	success?: boolean | null;
	employeeIds?: Array<number> | null;
	employees?: Array<DeputyTenanttimesheetv2modelEmployee> | null;
	pagination?: DeputyModelPaginationInfo | null;
};

export type DeputyTimesheetExportRefreshFilterOptionsResponse = {
	success?: boolean | null;
	locationIds?: Array<number> | null;
};

export type DeputyTimesheetExportRefreshPayCenterFilterResponse = {
	success?: boolean | null;
	payCenterIds?: Array<number> | null;
};

export type DeputyTimesheetExportSummaryResponse = {
	totalEmployees?: number | null;
	totalTimesheets?: number | null;
	totalHours?: string | null;
	totalCost?: string | null;
	summarizedTimesheets?: Array<DeputyModelSummarizedTimesheet> | null;
	summarizedPayCycles?: Array<DeputyModelSummarizedTimesheet> | null;
	startDate?: string | null;
	endDate?: string | null;
};

export type DeputyTimesheetPayForecast = {
	Id?: number | null;
	Timesheet?: number | null;
	PayRule?: number | null;
	Value?: number | null;
	Cost?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	TimesheetObject?: Record<string, DeputyJsonValue> | null;
	PayRuleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTimesheetPayReturn = {
	Id?: number | null;
	Timesheet?: number | null;
	PayRule?: number | null;
	Overridden?: boolean | null;
	Value?: number | null;
	Cost?: number | null;
	OverrideComment?: string | null;
	ToilValue?: number | null;
	ToilMultiplier?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	TimesheetObject?: Record<string, DeputyJsonValue> | null;
	PayRuleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTimesheetPayReturnDetail = {
	Id?: number | null;
	TimesheetPayReturnId?: number | null;
	StpClass?: string | null;
	StpCode?: string | null;
	IsMultiplier?: boolean | null;
	MultiplierValue?: number | null;
	Rate?: number | null;
	PayRate?: string | null;
	RemunerationType?: number | null;
	RateType?: number | null;
	RateTag?: string | null;
	ExportCode?: string | null;
	Level?: string | null;
	PayrollId?: string | null;
	TimesheetPayReturn?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTimesheetQuestionFileForAnswer = {
	id?: number | null;
	linkId?: string | null;
	name?: string | null;
	type?: string | null;
	preview500500Link?: string | null;
	downloadLink?: string | null;
};

export type DeputyTimesheetsActionResponse = {
	success?: boolean | null;
	data?: DeputyModelTimesheetActionResponse | null;
};

export type DeputyTimesheetsAsyncResponse = {
	success?: boolean | null;
};

export type DeputyTimesheetsCreateResponse = {
	success?: boolean | null;
	data?: DeputyTenanttimesheetv2modelTimesheet | null;
};

export type DeputyTimesheetsDeleteResponse = {
	success?: boolean | null;
};

export type DeputyTimesheetsGetResponse = {
	success?: boolean | null;
	data?: DeputyTenanttimesheetv2modelTimesheet | null;
};

export type DeputyTimesheetsListExportedTimesheetsResponse = {
	success?: boolean | null;
	data?: Array<DeputyTenanttimesheetv2modelTimesheet> | null;
	payRules?: Array<DeputyTenantcompliancev2modelPayRule> | null;
	metadata?: DeputyTimesheetsMetadata | null;
};

export type DeputyTimesheetsListResponse = {
	success?: boolean | null;
	data?: Array<DeputyTenanttimesheetv2modelTimesheet> | null;
	nextCursor?: string | null;
};

export type DeputyTimesheetsMetadata = {
	nextCursor?: string | null;
};

export type DeputyTimesheetsPauseResponse = {
	success?: boolean | null;
	data?: DeputyTenanttimesheetv2modelTimesheet | null;
};

export type DeputyTrainingModule = {
	Id?: number | null;
	Title?: string | null;
	Provider?: string | null;
	ProviderAddress?: number | null;
	Cost?: number | null;
	TimeRequiredDays?: number | null;
	RenewalPeriodMonths?: number | null;
	Comment?: string | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyTrainingRecord = {
	Id?: number | null;
	Employee?: number | null;
	Module?: number | null;
	TrainingDate?: string | null;
	ExpiryDate?: string | null;
	Active?: boolean | null;
	Comment?: string | null;
	File?: number | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
	EmployeeObject?: Record<string, DeputyJsonValue> | null;
	ModuleObject?: Record<string, DeputyJsonValue> | null;
};

export type DeputyTsaApplicableRangeSummaryResponse = {
	timesheets?: Array<DeputyApplicableRangeSummaryResponseApplicableRangeTimesheet> | null;
	applicableRange?: DeputyApplicableRangeSummaryResponseApplicableRange | null;
};

export type DeputyTsaAsyncResponse = {
	success?: boolean | null;
	operationId?: string | null;
	locks?: Array<DeputyOperationLock> | null;
};

export type DeputyTsaCancelDisputeAttestationResponse = {
	data?: DeputyCancelDisputeAttestationResponseCancelDisputeAttestationResponseBody | null;
	success?: boolean | null;
};

export type DeputyTsaChildTimesheetResponse = {
	operationalUnitId?: number | null;
	startTime?: string | null;
	endTime?: string | null;
};

export type DeputyTsaConfigAndPermission = {
	configurations?: Array<DeputyConfig> | null;
	permissions?: DeputyTsaConfigAndPermissionUserPermissions | null;
	userAllSubordinateEmployeeIds?: Array<number> | null;
	userManagedLocationIds?: Array<number> | null;
	userManagedAreaIds?: Array<number> | null;
	exportableLeaveRuleIds?: Array<number> | null;
};

export type DeputyTsaConfigAndPermissionResponse = {
	success?: boolean | null;
	data?: DeputyTsaConfigAndPermission | null;
};

export type DeputyTsaConfigAndPermissionUserPermissions = {
	procedures?: Array<DeputyProcedure> | null;
};

export type DeputyTsaConfirmAttestationResponse = {
	data?: DeputyConfirmAttestationResponseConfirmAttestationResponseBody | null;
	success?: boolean | null;
};

export type DeputyTsaDisputeAttestationResponse = {
	data?: DeputyDisputeAttestationResponseDisputeAttestationResponseBody | null;
	success?: boolean | null;
};

export type DeputyTsaGetEmployeesForStatusGroupingResponse = {
	success?: boolean | null;
	data?: DeputyGetEmployeesForStatusGroupingResponseGetEmployeesForStatusGroupingResponseBody | null;
};

export type DeputyTsaGetPayReturnRatesResponse = {
	data?: DeputyGetPayReturnRatesResponsePayReturnRatesResponseBody | null;
	success?: boolean | null;
};

export type DeputyTsaGetPaySuggestionResponse = {
	data?: DeputyGetPaySuggestionResponsePaySuggestionResponseBody | null;
	success?: boolean | null;
};

export type DeputyTsaGetRosterResponse = {
	success?: boolean | null;
	roster?: DeputyModelRoster | null;
};

export type DeputyTsaGetTimesheetQuestionsResponse = {
	data?: DeputyGetTimesheetQuestionsResponseTimesheetQuestionsResponseBody | null;
	success?: boolean | null;
};

export type DeputyTsaResolveDisputedAttestationResponse = {
	data?: DeputyResolveDisputedAttestationResponseResolveDisputedAttestationResponseBody | null;
	success?: boolean | null;
};

export type DeputyTsaSuggestTimesheetRoundingResponse = {
	startTime?: string | null;
	endTime?: string | null;
	mealbreak?: string | null;
	operationalUnitId?: number | null;
	childTimesheets?: Array<DeputyTsaChildTimesheetResponse> | null;
};

export type DeputyTsaSynchronousResponse = {
	success?: boolean | null;
	processedTimesheet?: DeputyTenanttsav2modelTimesheet | null;
	otherAffectedTimesheets?: Array<DeputyTenanttsav2modelTimesheet> | null;
};

export type DeputyTsaTimesheetUpdateResponse = {
	data?: DeputyTenanttsav2modelTimesheet | null;
	success?: boolean | null;
};

export type DeputyTsaValidateCreateTimesheetResponse = {
	valid?: boolean | null;
	errors?: Array<DeputyTsaValidationError> | null;
};

export type DeputyTsaValidationError = {
	type?: string | null;
	message?: string | null;
};

export type DeputyUpsertShiftsResponseUpsertResult = {
	id?: number | null;
	success?: boolean | null;
	errorCode?: string | null;
	errorMessage?: string | null;
	index?: number | null;
	created?: boolean | null;
};

export type DeputyValidateEmailsResponseEmailValidation = {
	email?: string | null;
	valid?: boolean | null;
};

export type DeputyValidateExternalShiftsResponseValidatedShift = {
	externalIds?: Array<string> | null;
	success?: boolean | null;
	/** Only populated if the shift is valid. */
	shift?: DeputyTenantschedulev2modelShift | null;
	errors?: Array<DeputyScheduleShiftValidateExternalShiftsResponseValidationError> | null;
};

export type DeputyValidateExternalShiftsResponseValidationErrorDetails = {
	externalId?: string | null;
	field?: DeputyValidateExternalShiftsResponseValidationField | null;
	messages?: Array<string> | null;
	canOverride?: boolean | null;
};

export type DeputyValidateExternalShiftsResponseValidationErrorType = string;

export type DeputyValidateExternalShiftsResponseValidationField = string;

export type DeputyWeatherGetLocationDailyWeatherResponse = {
	success?: boolean | null;
	data?: DeputyWeatherGetLocationDailyWeatherResponseData | null;
};

export type DeputyWeatherGetLocationDailyWeatherResponseData = {
	locationId?: number | null;
	fromDate?: string | null;
	toDate?: string | null;
	unit?: DeputyWeatherUnit | null;
	weatherByDate?: Array<DeputyV2modelWeather> | null;
};

export type DeputyWeatherUnit = string;

export type DeputyWebhook = {
	Id?: number | null;
	Topic?: string | null;
	Filters?: string | null;
	Address?: string | null;
	Type?: string | null;
	Headers?: string | null;
	Enabled?: boolean | null;
	Creator?: number | null;
	Created?: string | null;
	Modified?: string | null;
};

export type DeputyWebhookTriggersBulkSummary = {
	totalRequests?: number | null;
	successfulRequests?: number | null;
	failedRequests?: number | null;
};

export type DeputyWebhookTriggersTriggerBulkResponse = {
	success?: boolean | null;
	message?: string | null;
	data?: DeputyWebhookTriggersBulkSummary | null;
};

export type DeputyWebhookTriggersTriggerResponse = {
	success?: boolean | null;
	message?: string | null;
	data?: DeputyModelWebhookExecutionSummary | null;
};

export type DeputyWorkPeriodChangesReason = string;

export type DeputyWorkPeriodCycle = string;

export type DeputyCompliancev2modelCalculationType = {
	id?: string | null;
	title?: string | null;
	country?: string | null;
	description?: string | null;
	category?: DeputyCalculationTypeCalculationTypeCategory | null;
	localContextList?: Array<string> | null;
	supportedRuleTypes?: Array<DeputyCalculationTypeRuleType> | null;
	systemContextList?: Array<string> | null;
	sharedContextList?: Array<string> | null;
};

export type DeputyCompliancev2modelEmploymentCategory = string;

export type DeputyErrorsError = {
	/** The status code, which should be an enum value of [google.rpc.Code]. */
	code?: number | null;
	/** A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client. */
	message?: string | null;
	/** A list of messages that carry the error details. There is a common set of message types for APIs to use. */
	details?: Array<DeputyErrorsErrorDetail> | null;
};

export type DeputyErrorsErrorDetail = {
	type?: DeputyErrorsErrorType | null;
	retryInfo?: DeputyRpcRetryInfo | null;
	debugInfo?: DeputyRpcDebugInfo | null;
	quotaFailure?: DeputyRpcQuotaFailure | null;
	preconditionFailure?: DeputyRpcPreconditionFailure | null;
	badRequest?: DeputyRpcBadRequest | null;
	requestInfo?: DeputyRpcRequestInfo | null;
	resourceInfo?: DeputyRpcResourceInfo | null;
	help?: DeputyRpcHelp | null;
	localizedMessage?: DeputyRpcLocalizedMessage | null;
	errorInfo?: DeputyRpcErrorInfo | null;
};

export type DeputyErrorsErrorType = string;

export type DeputyFiltersAccessLevel = {
	id?: string | null;
	name?: string | null;
};

export type DeputyFiltersPayRate = {
	id?: string | null;
	name?: string | null;
};

export type DeputyFiltersPrimaryLocation = {
	id?: number | null;
	name?: string | null;
};

export type DeputyFiltersTraining = {
	id?: number | null;
	name?: string | null;
};

export type DeputyMetadataMetadataCustomField = {
	id?: number | null;
	name?: string | null;
	employeeVisible?: boolean | null;
	areas?: Array<number> | null;
};

export type DeputyModelAddOnProductInfo = {
	planIdentifier?: string | null;
	trialAvailable?: boolean | null;
	status?: string | null;
	trialStartDate?: string | null;
	trialEndDate?: string | null;
	terminationDate?: string | null;
	/** pre-computed value for checking whether AddOn product can be accessible via Tenant. */
	canAccess?: boolean | null;
	parentAddOn?: string | null;
	equivalentPaymentFrequencyPlans?: Record<string, string> | null;
};

export type DeputyModelAddressState = {
	id?: string | null;
	name?: string | null;
};

export type DeputyModelAffectedDate = {
	date?: string | null;
	employeesOnLeaveCount?: number | null;
};

export type DeputyModelAggregatedListData = {
	start?: string | null;
	end?: string | null;
	shifts?: Array<DeputyTenantschedulev2modelShift> | null;
	totals?: DeputyModelTotals | null;
};

export type DeputyModelAgreedHourDay = {
	day?: number | null;
	shifts?: Array<DeputyModelAgreedHourShift> | null;
};

export type DeputyModelAgreedHourDetails = {
	weeks?: Array<DeputyModelAgreedHourWeek> | null;
};

export type DeputyModelAgreedHourShift = {
	startTime?: string | null;
	endTime?: string | null;
	breaks?: Array<DeputyModelBreakTime> | null;
	location?: number | null;
	area?: number | null;
	totalHours?: number | null;
	changeDetails?: string | null;
};

export type DeputyModelAgreedHourStatus = string;

export type DeputyModelAgreedHourWeek = {
	week?: DeputyAgreedHourWeekWeekIndex | null;
	days?: Array<DeputyModelAgreedHourDay> | null;
};

export type DeputyModelAgreedHoursDetails = {
	fullTimeAmount?: number | null;
	isProRatedRelease?: boolean | null;
	proRata?: DeputyModelProRata | null;
	averageHoursPerWeek?: number | null;
	averageDaysPerWeek?: number | null;
};

export type DeputyModelAgreement = {
	id?: string | null;
	payCenter?: DeputyModelAgreementLocationOptions | null;
	locationName?: string | null;
	active?: boolean | null;
	startDate?: string | null;
	endDate?: string | null;
	contract?: DeputyAgreementContractOptions | null;
	payrollId?: string | null;
	payPeriod?: string | null;
	history?: string | null;
	employmentType?: DeputyModelAgreementEmploymentType | null;
	payCalendar?: DeputyAgreementPayCalendarOptions | null;
	DPHourlyRate?: number | null;
	DPAnnualSalary?: number | null;
	effectiveDate?: string | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	levelDetail?: DeputyAgreementLevelDetail | null;
};

export type DeputyModelAgreementEmploymentType = string;

export type DeputyModelAgreementLocationOptions = {
	id?: string | null;
	name?: string | null;
};

export type DeputyModelAreaProfileLocationGeo = {
	latitude?: number | null;
	longitude?: number | null;
};

export type DeputyModelAreaType = string;

export type DeputyModelAvailabilityDetail = {
	id?: number | null;
	tag?: string | null;
	kind?: string | null;
	start?: string | null;
	end?: string | null;
	comment?: string | null;
	isAllDay?: boolean | null;
	isOvernight?: boolean | null;
	recurrenceDetail?: DeputyModelRecurrenceDetail | null;
};

export type DeputyModelAvailableAddOnProductInfo = {
	name?: string | null;
	identifier?: string | null;
	trialDays?: number | null;
	prices?: Record<string, DeputyModelCountryPrices> | null;
};

export type DeputyModelAwardEmploymentType = string;

export type DeputyModelBalanceLimitWarning = {
	leaveRuleId?: string | null;
	leaveRuleName?: string | null;
	leaveRuleUnit?: DeputyV2modelUnit | null;
	threshold?: number | null;
	exceededAmount?: number | null;
};

export type DeputyModelBlockType = string;

export type DeputyModelBooleanField = {
	value?: boolean | null;
};

export type DeputyModelBreak = {
	slotType?: DeputyModelSlotType | null;
	start?: number | null;
	end?: number | null;
	state?: DeputyModelBreakState | null;
	canStartEarly?: boolean | null;
	canEndEarly?: boolean | null;
	isMandatory?: boolean | null;
	type?: DeputyTenantsharedv2modelBreakType | null;
	typeLabel?: string | null;
	startDateTime?: string | null;
	endDateTime?: string | null;
};

export type DeputyModelBreakState = string;

export type DeputyModelBreakTime = {
	breakType?: DeputyModelBreakTimeBreakType | null;
	/** e.g. `00:30` for a 30 minute break, `01:05` for a 1 hour 5 minute break. */
	breakDuration?: string | null;
	/** Formatted 24-hour time e.g. `10:00` or `14:30` */
	startBreakTime?: string | null;
	/** Formatted 24-hour time e.g. `10:00` or `14:30` */
	endBreakTime?: string | null;
	changeDetails?: string | null;
};

export type DeputyModelBreakTimeBreakType = string;

export type DeputyModelBudgetStatus = string;

export type DeputyModelBudgetStatusResponseData = {
	date?: string | null;
	budget?: number | null;
	status?: DeputyModelBudgetStatus | null;
};

export type DeputyModelBuffer = {
	open?: DeputyModelBufferDetail | null;
	close?: DeputyModelBufferDetail | null;
};

export type DeputyModelBufferDetail = {
	hours?: number | null;
	minutes?: number | null;
	direction?: string | null;
};

export type DeputyModelChildShiftCreateRequest = {
	start?: string | null;
	end?: string | null;
	area?: number | null;
};

export type DeputyModelChildTimesheet = {
	start?: string | null;
	end?: string | null;
	areaId?: number | null;
	id?: number | null;
	areaName?: string | null;
	locationId?: number | null;
	locationName?: string | null;
};

export type DeputyModelClassicReports = {
	id?: number | null;
	deputecId?: string | null;
	name?: string | null;
};

export type DeputyModelClassicReportsData = {
	category?: string | null;
	reports?: Array<DeputyModelClassicReports> | null;
};

export type DeputyModelComment = {
	content?: string | null;
	creator?: number | null;
};

export type DeputyModelConcurrentLeaveCapConfigLeaveRule = {
	id?: number | null;
	name?: string | null;
};

export type DeputyModelConcurrentLeaveCapRule = {
	locations?: Array<DeputyModelConcurrentLeaveCapRuleLocation> | null;
	maxPeople?: number | null;
	blockType?: DeputyModelBlockType | null;
};

export type DeputyModelConcurrentLeaveCapRuleLocation = {
	id?: number | null;
	name?: string | null;
};

export type DeputyModelConcurrentLeaveCapWarning = {
	locationId?: number | null;
	locationName?: string | null;
	maxConcurrentLeave?: number | null;
	affectedDates?: Array<DeputyModelAffectedDate> | null;
};

export type DeputyModelConfirmationStatus = string;

export type DeputyModelConsent = {
	id?: string | null;
	recordId?: string | null;
	recordType?: DeputyConsentConsentRecordType | null;
	transactionId?: string | null;
	employeeId?: number | null;
	status?: DeputyConsentConsentStatus | null;
	description?: string | null;
	metadata?: DeputyModelShiftTypeConsentMetadata | null;
	creator?: number | null;
	createdAt?: string | null;
};

export type DeputyModelContractConfigCategory = string;

export type DeputyModelContractConfigStatus = string;

export type DeputyModelContractJuniorRate = {
	id?: string | null;
	contractId?: string | null;
	name?: string | null;
	age?: string | null;
	type?: DeputyModelContractJuniorRateType | null;
	value?: string | null;
	exportCode?: string | null;
};

export type DeputyModelContractJuniorRateType = string;

export type DeputyModelContractLevel = {
	id?: number | null;
	name?: string | null;
	levelKsuid?: string | null;
	contractId?: number | null;
	baseRate?: string | null;
	crIds?: Array<string> | null;
	exportCode?: string | null;
};

export type DeputyModelContractListItem = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	ppid?: string | null;
	employeeCount?: number | null;
	employmentType?: DeputyTenantcompliancev2modelEmploymentType | null;
	status?: DeputyModelContractStatus | null;
	type?: DeputyModelContractType | null;
};

export type DeputyModelContractPayType = string;

export type DeputyModelContractStatus = string;

export type DeputyModelContractType = string;

export type DeputyModelCopyWorkbookResponseData = {
	workbookId?: string | null;
	workbookUrlId?: string | null;
	name?: string | null;
};

export type DeputyModelCountryPrices = {
	plans?: Record<string, DeputyModelPlanPrices> | null;
};

export type DeputyModelCreateWorkbookResponseData = {
	workbookId?: string | null;
	name?: string | null;
	workbookUrlId?: string | null;
};

export type DeputyModelCustomFieldAnswer = {
	identifier?: string | null;
	system?: DeputyCustomFieldAnswerSystem | null;
	configs?: Array<DeputyModelCustomFieldAnswerConfig> | null;
	type?: DeputyModelCustomFieldAnswerType | null;
	action?: DeputyModelCustomFieldAnswerAction | null;
};

export type DeputyModelCustomFieldAnswerAction = string;

export type DeputyModelCustomFieldAnswerConfig = {
	operation?: string | null;
	values?: Array<string> | null;
};

export type DeputyModelCustomFieldAnswerType = string;

export type DeputyModelCustomFieldData = {
	apiName?: string | null;
	data?: DeputyCustomFieldDataFieldData | null;
};

export type DeputyModelDateOfMonthRecurrenceAvailability = {
	date?: number | null;
	availability?: Array<DeputyModelAvailabilityDetail> | null;
};

export type DeputyModelDateRangeTypeFilterOption = string;

export type DeputyModelEmployeeAvailability = {
	employee?: number | null;
	lastModifiedAt?: string | null;
	canAddAvailability?: boolean | null;
	hasSetUpAvailability?: boolean | null;
	oneOff?: Array<DeputyModelOneOffAvailability> | null;
	dateOfMonthRecurrences?: Array<DeputyModelDateOfMonthRecurrenceAvailability> | null;
	weekdayRecurrences?: Array<DeputyModelWeekdayRecurrenceAvailability> | null;
	timeZone?: string | null;
};

export type DeputyModelEmployeeProfileBasic = {
	id?: string | null;
	companyId?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	displayName?: string | null;
	userId?: string | null;
	photoUrl?: string | null;
	mainLocation?: string | null;
	employmentType?: string | null;
	email?: string | null;
};

export type DeputyModelEmployeeProfilePayRate = {
	id?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	displayName?: string | null;
	photoUrl?: string | null;
	photoFileId?: string | null;
	baseRate?: string | null;
	levelId?: string | null;
};

export type DeputyModelEmployeeRole = {
	id?: string | null;
	name?: string | null;
	rolePrivileges?: DeputyRoleRolePrivileges | null;
};

export type DeputyModelEmployeeRoleHistory = {
	changedAt?: string | null;
	changedBy?: DeputyTenantauthv2modelEmployee | null;
	fieldName?: DeputyEmployeeRoleHistoryFIELDNAME | null;
	values?: Array<DeputyEmployeeRoleHistoryEmployeeRoleHistoryValue> | null;
};

export type DeputyModelEmployeeRoleOperations = {
	view?: boolean | null;
	edit?: boolean | null;
	delete?: boolean | null;
	duplicate?: boolean | null;
	viewHistory?: boolean | null;
};

/** - UNKNOWN_SCORE: not used - STRESSED: valid scores */
export type DeputyModelEmployeeSentimentScore = string;

export type DeputyModelEmployeeSentimentWeekly = {
	start?: string | null;
	end?: string | null;
	locationId?: number | null;
	sentiments?: Array<DeputyModelEmployeeSentimentWeeklyAverage> | null;
	comments?: Array<string> | null;
};

export type DeputyModelEmployeeSentimentWeeklyAverage = {
	start?: string | null;
	average?: number | null;
};

export type DeputyModelEmployeeShiftStatus = {
	employeeId?: string | null;
	status?: DeputyEmployeeShiftStatusEmployeeShiftStatusValues | null;
};

export type DeputyModelEmployeeStandardDayStandardDayCalculationMethod = string;

export type DeputyModelEmployeesByPayCalendar = {
	id?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	displayName?: string | null;
	location?: DeputyModelEmployeesByPayCalendarLocation | null;
	payCalendar?: DeputyModelEmployeesByPayCalendarPayCalendar | null;
	mainAgreement?: DeputyEmployeesByPayCalendarMainAgreement | null;
	photoUrl?: string | null;
};

export type DeputyModelEmployeesByPayCalendarLocation = {
	id?: string | null;
	name?: string | null;
};

export type DeputyModelEmployeesByPayCalendarPayCalendar = {
	id?: string | null;
	name?: string | null;
};

export type DeputyModelEmploymentBasis = string;

export type DeputyModelFile = {
	id?: number | null;
	name?: string | null;
	type?: string | null;
	size?: number | null;
	session?: number | null;
	linkId?: string | null;
	tags?: string | null;
	tempId?: string | null;
	width?: number | null;
	height?: number | null;
	downloadLink?: string | null;
	previewLink?: string | null;
	p5050Link?: string | null;
	dynamicLink?: string | null;
	creator?: number | null;
	created?: string | null;
	modified?: string | null;
};

export type DeputyModelFileField = {
	value?: number | null;
};

export type DeputyModelFilePreview = {
	id?: number | null;
	fileId?: number | null;
	width?: number | null;
	height?: number | null;
	size?: number | null;
	link?: string | null;
	secureLink?: string | null;
	creator?: number | null;
	created?: string | null;
	modified?: string | null;
};

export type DeputyModelFixedReleaseDetails = {
	fullTimeAmount?: number | null;
	isProRatedRelease?: boolean | null;
	proRata?: DeputyModelProRata | null;
};

export type DeputyModelFwwPayPremiumsItem = {
	locationIds?: Array<number> | null;
	employeeIds?: Array<number> | null;
};

export type DeputyModelFwwShiftChangeConsentItem = {
	locationIds?: Array<number> | null;
	employeeIds?: Array<number> | null;
};

export type DeputyModelGenderType = string;

export type DeputyModelGenericPrivilege = {
	collection?: DeputyModelPrivilegeCollection | null;
	privilege?: DeputyV2modelPrivilege | null;
};

export type DeputyModelGetUsersByPermissionResponseData = {
	userUuid?: string | null;
	displayName?: string | null;
	canManage?: boolean | null;
};

export type DeputyModelHistoryData = {
	id?: number | null;
	creatorName?: string | null;
	created?: string | null;
	history?: Array<DeputyHistoryDataHistory> | null;
	createdDateTime?: string | null;
	creatorPhoto?: string | null;
};

export type DeputyModelHomeFolderData = {
	workbooks?: Array<DeputyModelWorkbooks> | null;
};

export type DeputyModelIssueFlag = string;

export type DeputyModelLaborModelResult = {
	hours?: number | null;
	minutes?: number | null;
	start?: string | null;
	end?: string | null;
	staffByDay?: Array<DeputyModelStaffByDay> | null;
};

export type DeputyModelLaborModelRuleResponse = {
	id?: string | null;
	area?: number | null;
	metric?: string | null;
	metricValueType?: string | null;
	metricAmount?: number | null;
	laborAmount?: number | null;
	minLabor?: number | null;
	maxLabor?: number | null;
	coverage?: number | null;
	steps?: Array<DeputyModelStep> | null;
	maxMetricAmount?: number | null;
	timeframe?: number | null;
	useBuffers?: boolean | null;
	buffers?: DeputyModelBuffer | null;
	subMetric?: string | null;
	task?: DeputyModelTaskResponse | null;
};

export type DeputyModelLeaveAbsenceWarnings = {
	balanceLimits?: Array<DeputyModelBalanceLimitWarning> | null;
	concurrentLeaveCaps?: DeputyModelConcurrentLeaveCapWarning | null;
};

export type DeputyModelLeaveBalanceForEmployeeAndLeaveRule = {
	leaveRule?: DeputyModelLeaveBalanceForEmployeeAndLeaveRuleLeaveRule | null;
	standardDay?: DeputyV2modelEmployeeStandardDay | null;
	isVisibleToEmployee?: boolean | null;
	lastCalculatedAt?: string | null;
	currentYear?: DeputyLeaveBalanceForEmployeeAndLeaveRuleLeaveYearBalance | null;
	futureYears?: Array<DeputyLeaveBalanceForEmployeeAndLeaveRuleLeaveYearBalance> | null;
};

export type DeputyModelLeaveBalanceForEmployeeAndLeaveRuleLeaveRule = {
	id?: number | null;
	name?: string | null;
	unit?: DeputyModelLeaveBalanceForEmployeeAndLeaveRuleUnit | null;
};

export type DeputyModelLeaveBalanceForEmployeeAndLeaveRuleUnit = string;

export type DeputyModelLeaveLogActor = {
	name?: string | null;
	status?: DeputyModelLeaveLogActorStatus | null;
};

export type DeputyModelLeaveLogActorStatus = string;

export type DeputyModelLeaveLogEntry = {
	time?: string | null;
	description?: string | null;
	amount?: number | null;
	balance?: number | null;
	actor?: DeputyModelLeaveLogActor | null;
	timesheet?: DeputyModelLeaveLogEntryTimesheet | null;
	isRecalculation?: boolean | null;
	accrualRateDetails?: string | null;
	logType?: DeputyLeaveLogEntryLogType | null;
	fixedReleaseDetails?: DeputyModelFixedReleaseDetails | null;
	agreedHoursDetails?: DeputyModelAgreedHoursDetails | null;
};

export type DeputyModelLeaveLogEntryTimesheet = {
	timesheetId?: string | null;
	timesheetHours?: number | null;
	startedAt?: string | null;
	timeZone?: string | null;
};

export type DeputyModelLeaveStatus = string;

export type DeputyModelListField = {
	value?: string | null;
};

export type DeputyModelListSharedWithStatusResponseData = {
	workbookOwner?: DeputyModelWorkbookOwner | null;
	teamWorkbookPermission?: string | null;
	users?: Array<DeputyModelSharedUsers> | null;
};

export type DeputyModelLoadingLimit = {
	limitType?: string | null;
	limitPer?: string | null;
	customPeriod?: string | null;
	minValue?: number | null;
	maxValue?: number | null;
};

export type DeputyModelLocationProfileLocationGeo = {
	latitude?: number | null;
	longitude?: number | null;
};

export type DeputyModelLocationTypeFilterOption = string;

export type DeputyModelMealBreak = {
	type?: DeputyTenantsharedv2modelBreakType | null;
	start?: string | null;
	end?: string | null;
	state?: DeputyModelBreakState | null;
};

export type DeputyModelMetric = {
	timestamp?: string | null;
	employee?: number | null;
	area?: number | null;
	type?: string | null;
	reference?: string | null;
	value?: number | null;
	state?: DeputyV2modelState | null;
	location?: number | null;
	id?: string | null;
	created?: string | null;
	modified?: string | null;
	payload?: string | null;
};

export type DeputyModelMultiListField = {
	value?: Array<string> | null;
};

export type DeputyModelOnboardingStatus = {
	employeeId?: string | null;
	onboardingId?: string | null;
	status?: DeputyV2modelStatus | null;
};

export type DeputyModelOneOffAvailability = {
	date?: string | null;
	availability?: Array<DeputyModelAvailabilityDetail> | null;
};

export type DeputyModelOperatingHours = {
	day?: DeputyModelOperatingHoursDayOfWeek | null;
	startTime?: string | null;
	endTime?: string | null;
};

export type DeputyModelOperatingHoursDayOfWeek = string;

export type DeputyModelPaginationInfo = {
	nextCursor?: string | null;
	totalCount?: number | null;
};

export type DeputyModelPayConfig = {
	roundUpHours?: boolean | null;
	loadingLimit?: DeputyModelLoadingLimit | null;
	classificationReference?: string | null;
};

export type DeputyModelPayCycleFilterOption = {
	startDate?: string | null;
	endDate?: string | null;
	companyPeriodIds?: Array<number> | null;
};

export type DeputyModelPayCycleType = string;

export type DeputyModelPayPeriodByPayCalendar = {
	startDate?: string | null;
	endDate?: string | null;
};

export type DeputyModelPayPeriodFilterOption = {
	id?: number | null;
	name?: string | null;
	payCycles?: Array<DeputyModelPayCycleFilterOption> | null;
};

export type DeputyModelPayPolicyVersion = {
	id?: string | null;
	title?: string | null;
	country?: string | null;
	employmentType?: DeputyTenantcompliancev2modelEmploymentType | null;
	effectiveDate?: string | null;
	award?: string | null;
	subType?: string | null;
	deprecationDate?: string | null;
};

export type DeputyModelPayRuleOverride = {
	payRuleId?: number | null;
	value?: number | null;
};

export type DeputyModelPayRuleRateType = string;

export type DeputyModelPayableShiftTime = {
	seconds?: string | null;
};

export type DeputyModelPlanPrices = {
	price?: number | null;
	priceInactive?: number | null;
	period?: string | null;
};

export type DeputyModelPrivilegeCategory = {
	title?: string | null;
	description?: string | null;
	groups?: Array<DeputyModelPrivilegeGroup> | null;
};

export type DeputyModelPrivilegeCollection = {
	title?: string | null;
	privileges?: Array<DeputyModelGenericPrivilege> | null;
};

export type DeputyModelPrivilegeDependency = {
	privilege?: string | null;
	when?: DeputyModelPrivilegeDependencyCondition | null;
};

export type DeputyModelPrivilegeDependencyCondition = {
	privilege?: string | null;
	is?: boolean | null;
};

export type DeputyModelPrivilegeGroup = {
	title?: string | null;
	description?: string | null;
	privileges?: Array<DeputyModelGenericPrivilege> | null;
};

export type DeputyModelProRata = {
	denominator?: DeputyProRataProRataUnit | null;
};

export type DeputyModelPronounsType = string;

export type DeputyModelPublishingStatus = {
	status?: DeputyModelPublishingStatusStatus | null;
	currentStage?: number | null;
	totalStages?: number | null;
	currentStageName?: string | null;
	progress?: DeputyTenantschedulev2modelProgress | null;
	errors?: Record<string, string> | null;
	HardBlock?: boolean | null;
	isResumable?: boolean | null;
};

export type DeputyModelPublishingStatusStatus = string;

export type DeputyModelPulseSettings = {
	tenantId?: string | null;
	isShiftPulseFullVersion?: boolean | null;
	isShiftPulseEnabled?: boolean | null;
	emojis?: Array<DeputyModelPulseSettingsEmoji> | null;
	customQuestions?: Array<DeputyModelQuestion> | null;
	pulseFrequency?: DeputyPulseSettingsPulseFrequency | null;
	roleIds?: Array<number> | null;
	locationIds?: Array<number> | null;
	areaIds?: Array<number> | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyModelPulseSettingsEmoji = {
	icon?: string | null;
	label?: string | null;
	score?: DeputyModelPulseSettingsScore | null;
	order?: number | null;
};

export type DeputyModelPulseSettingsScore = string;

export type DeputyModelQuestion = {
	id?: string | null;
	type?: DeputyQuestionQuestionType | null;
	question?: string | null;
	description?: string | null;
	options?: Array<string> | null;
	isRequired?: boolean | null;
	order?: number | null;
	isSelected?: boolean | null;
	isCustom?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	responses?: Array<DeputyModelQuestionResponse> | null;
};

export type DeputyModelQuestionResponse = {
	answer?: string | null;
	comment?: string | null;
};

export type DeputyModelRateDetail = {
	agreementId?: number | null;
	contractId?: number | null;
	locationName?: string | null;
	areaRateId?: number | null;
	areaName?: string | null;
	areaId?: number | null;
	rate?: number | null;
};

export type DeputyModelRateSummary = {
	name?: string | null;
	type?: DeputyModelRateSummaryRateType | null;
	payRule?: DeputyModelRateSummaryPayRule | null;
	leaveRule?: DeputyModelRateSummaryLeaveRule | null;
	isSetToExport?: boolean | null;
	exportCode?: string | null;
	totalValue?: string | null;
	valueUnit?: DeputyRateSummaryValueUnit | null;
	totalCost?: string | null;
};

export type DeputyModelRateSummaryLeaveRule = {
	id?: number | null;
};

export type DeputyModelRateSummaryPayRule = {
	id?: number | null;
};

export type DeputyModelRateSummaryRateType = string;

export type DeputyModelRecordType = string;

export type DeputyModelRecurrenceDetail = {
	start?: string | null;
	end?: string | null;
	frequency?: string | null;
	interval?: number | null;
	weekOfTheMonth?: number | null;
	isEndingSoon?: boolean | null;
};

export type DeputyModelRoster = {
	id?: number | null;
	date?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	mealbreakDuration?: string | null;
	mealbreakSlots?: string | null;
	note?: string | null;
	children?: Array<DeputyRosterChildRoster> | null;
	area?: DeputyTenanttsav2modelArea | null;
};

export type DeputyModelSessionHistoryRecord = {
	userId?: string | null;
	actionTime?: string | null;
	desc?: string | null;
	url?: string | null;
	action?: string | null;
	recordType?: string | null;
	recordId?: string | null;
	sessionInfo?: DeputyModelSessionInfo | null;
	ksuid?: string | null;
};

export type DeputyModelSessionInfo = {
	sessionId?: string | null;
	ip?: string | null;
	host?: string | null;
	agent?: string | null;
	sessionStart?: string | null;
	loginViaPortal?: boolean | null;
};

export type DeputyModelSetting = {
	key?: string | null;
	value?: string | null;
	helpText?: string | null;
	displayValue?: string | null;
};

export type DeputyModelSharedUsers = {
	userUuid?: string | null;
	displayName?: string | null;
	workbookPermission?: string | null;
};

export type DeputyModelSharedWithMeData = {
	workbooks?: Array<DeputyModelWorkbooks> | null;
};

export type DeputyModelShiftConsentChangeset = {
	id?: number | null;
	shiftId?: number | null;
	consentTransactionId?: string | null;
	action?: DeputyShiftConsentChangesetShiftConsentAction | null;
	status?: DeputyShiftConsentChangesetShiftConsentStatus | null;
	newData?: DeputyShiftConsentChangesetShiftConsentChangesetData | null;
	oldData?: DeputyShiftConsentChangesetShiftConsentChangesetData | null;
	violatedRules?: Array<DeputyModelViolatedRules> | null;
	creator?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	consents?: Array<DeputyModelConsent> | null;
};

export type DeputyModelShiftLogData = {
	groups?: Array<DeputyShiftLogDataShiftLogGroup> | null;
};

export type DeputyModelShiftRequest = {
	start?: string | null;
	end?: string | null;
	mealbreakSlots?: Array<DeputyModelBreak> | null;
	area?: number | null;
	employee?: number | null;
	note?: string | null;
	isPublished?: boolean | null;
	isOpen?: boolean | null;
	approvalRequired?: boolean | null;
	confirmationStatus?: DeputyModelConfirmationStatus | null;
	confirmationNote?: string | null;
	swapStatus?: DeputyModelSwapStatus | null;
	shiftTemplate?: number | null;
	children?: Array<DeputyModelChildShiftCreateRequest> | null;
	customFields?: Array<DeputyTenantsharedv2modelCustomField> | null;
};

export type DeputyModelShiftTypeConsentMetadata = {
	comment?: string | null;
	extras?: Record<string, string> | null;
};

export type DeputyModelSlotType = string;

export type DeputyModelStaffByArea = {
	area?: number | null;
	hours?: number | null;
	minutes?: number | null;
};

export type DeputyModelStaffByDay = {
	date?: string | null;
	staffByArea?: Array<DeputyModelStaffByArea> | null;
};

export type DeputyModelStep = {
	from?: number | null;
	to?: number | null;
	laborAmount?: number | null;
};

export type DeputyModelStringField = {
	value?: string | null;
};

export type DeputyModelSummarizedTimesheet = {
	id?: number | null;
	modifiedTimestamp?: string | null;
	employeeId?: number | null;
};

export type DeputyModelSwapStatus = string;

export type DeputyModelTaskRepeat = {
	frequency?: string | null;
	days?: Array<string> | null;
};

export type DeputyModelTaskResponse = {
	taskId?: number | null;
	taskGroupType?: string | null;
	taskGroupName?: string | null;
	start?: string | null;
	end?: string | null;
	repeat?: DeputyModelTaskRepeat | null;
	estimatedHours?: number | null;
	estimatedMinutes?: number | null;
};

export type DeputyModelTemplate = {
	configKey?: string | null;
	isVisible?: boolean | null;
	paywall?: DeputyTemplateSettingPaywall | null;
	featureKey?: string | null;
};

export type DeputyModelTemplateType = string;

export type DeputyModelTimesheetActionResponse = {
	managerNotified?: boolean | null;
	id?: number | null;
	employeeId?: number | null;
	start?: string | null;
	end?: string | null;
	mealBreakSlots?: Array<DeputyModelMealBreak> | null;
	totalTime?: number | null;
	shiftId?: number | null;
	employeeComment?: string | null;
	disputed?: boolean | null;
	timeApproved?: boolean | null;
	area?: DeputyTenanttimesheetv2modelArea | null;
	inProgress?: boolean | null;
	autoRounded?: boolean | null;
	fileId?: number | null;
	children?: Array<DeputyModelChildTimesheet> | null;
};

export type DeputyModelTimesheetBreak = {
	duration?: number | null;
	startTimeOffset?: number | null;
	breakType?: DeputyTenanttsav2modelBreakType | null;
};

export type DeputyModelTimesheetPayReturn = {
	id?: number | null;
	payRuleId?: number | null;
	value?: number | null;
	cost?: number | null;
	overridden?: boolean | null;
	overrideComment?: string | null;
	toilValue?: number | null;
	toilMultiplier?: number | null;
};

export type DeputyModelTimesheetQuestion = {
	name?: string | null;
	label?: string | null;
	helptext?: string | null;
	sortOrder?: number | null;
	defaultAnswer?: string | null;
	answerType?: number | null;
	requireNotEmpty?: boolean | null;
	valueList?: Array<string> | null;
};

export type DeputyModelTotals = {
	payableShiftTime?: DeputyModelPayableShiftTime | null;
};

export type DeputyModelTrainingRecord = {
	id?: string | null;
	module?: string | null;
	trainingDate?: string | null;
	expiryDate?: string | null;
	isActive?: boolean | null;
	comment?: string | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyModelTrainingRequirement = {
	module?: string | null;
};

export type DeputyModelUpcomingLeave = {
	policyId?: string | null;
	days?: number | null;
	hours?: number | null;
};

export type DeputyModelValidationFlag = string;

export type DeputyModelViolatedRules = {
	ruleCode?: string | null;
	warning?: DeputyModelViolatedRulesWarning | null;
	ruleConfigs?: Array<DeputyModelViolatedRulesRuleConfig> | null;
};

export type DeputyModelViolatedRulesOperation = string;

export type DeputyModelViolatedRulesRuleConfig = {
	field?: string | null;
	operation?: DeputyModelViolatedRulesOperation | null;
	value?: string | null;
	gap?: number | null;
	space?: number | null;
};

export type DeputyModelViolatedRulesWarning = {
	message?: string | null;
};

export type DeputyModelWebhookExecutionSummary = {
	totalProcessed?: number | null;
	successful?: number | null;
	failedIds?: Array<number> | null;
	topic?: string | null;
};

export type DeputyModelWeekdayRecurrenceAvailability = {
	dayOfWeek?: string | null;
	availability?: Array<DeputyModelAvailabilityDetail> | null;
};

export type DeputyModelWorkPeriod = {
	cycle?: DeputyWorkPeriodCycle | null;
	dayOfWeek?: DeputyModelWorkPeriodDayOfWeek | null;
	/** Must refer to a day of the week matching `dayOfWeek`, otherwise an error occurs. */
	startDate?: string | null;
	startCycleDate?: string | null;
	endCycleDate?: string | null;
	endDate?: string | null;
	baselineDate?: string | null;
	baselineComment?: string | null;
	changesReason?: DeputyWorkPeriodChangesReason | null;
	metadata?: string | null;
};

export type DeputyModelWorkPeriodDayOfWeek = string;

export type DeputyModelWorkbookOwner = {
	userUuid?: string | null;
	displayName?: string | null;
};

export type DeputyModelWorkbooks = {
	workbookId?: string | null;
	name?: string | null;
	workbookUrlId?: string | null;
	path?: string | null;
	ownerId?: string | null;
	isArchived?: boolean | null;
	permission?: string | null;
};

export type DeputyModelWorkplace = {
	id?: string | null;
	location?: DeputyModelWorkplaceLocationOptions | null;
	sortOrder?: number | null;
	agreement?: DeputyModelAgreement | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyModelWorkplaceLocationOptions = {
	id?: string | null;
	name?: string | null;
};

export type DeputyModelWorkspaces = {
	name?: string | null;
	workspaceId?: string | null;
	workbooks?: Array<DeputyModelWorkbooks> | null;
};

export type DeputyModelfiltersEmploymentType = {
	id?: string | null;
	name?: string | null;
};

export type DeputyModelfiltersStressProfile = {
	id?: string | null;
	name?: string | null;
};

export type DeputyOpenShiftOpenShiftStatus = string;

/** Describes violations in a client request. This error type focuses on the syntactic aspects of the request. */
export type DeputyRpcBadRequest = {
	/** Describes all violations in a client request. */
	fieldViolations?: Array<DeputyBadRequestFieldViolation> | null;
};

/** Describes additional debugging info. */
export type DeputyRpcDebugInfo = {
	/** The stack trace entries indicating where the error occurred. */
	stackEntries?: Array<string> | null;
	/** Additional debugging information provided by the server. */
	detail?: string | null;
};

/** Describes the cause of the error with structured details. Example of an error when contacting the "pubsub.googleapis.com" API when it is not enabled: { "reason": "API_DISABLED" "domain": "googleapis.com" "metadata": { "resource": "projects/123", "service": "pubsub.googleapis.com" } } This… */
export type DeputyRpcErrorInfo = {
	/** The reason of the error. This is a constant value that identifies the proximate cause of the error. Error reasons are unique within a particular domain of errors. This should be at most 63 characters and match a regular expression of `[A-Z][A-Z0-9_]+[A-Z0-9]`, which represents UPPER_SNAKE_CASE. */
	reason?: string | null;
	/** The logical grouping to which the "reason" belongs. The error domain is typically the registered service name of the tool or product that generates the error. Example: "pubsub.googleapis.com". If the error is generated by some common infrastructure, the error domain must be a globally unique… */
	domain?: string | null;
	/** Additional structured details about this error. Keys must match a regular expression of `[a-z][a-zA-Z0-9-_]+` but should ideally be lowerCamelCase. Also, they must be limited to 64 characters in length. When identifying the current value of an exceeded limit, the units should be contained in the… */
	metadata?: Record<string, string> | null;
};

/** Provides links to documentation or for performing an out of band action. For example, if a quota check failed with an error indicating the calling project hasn't enabled the accessed service, this can contain a URL pointing directly to the right place in the developer console to flip the bit. */
export type DeputyRpcHelp = {
	/** URL(s) pointing to additional information on handling the current error. */
	links?: Array<DeputyHelpLink> | null;
};

/** Provides a localized error message that is safe to return to the user which can be attached to an RPC error. */
export type DeputyRpcLocalizedMessage = {
	locale?: string | null;
	/** The localized error message in the above locale. */
	message?: string | null;
};

/** Describes what preconditions have failed. For example, if an RPC failed because it required the Terms of Service to be acknowledged, it could list the terms of service violation in the PreconditionFailure message. */
export type DeputyRpcPreconditionFailure = {
	/** Describes all precondition violations. */
	violations?: Array<DeputyRpcPreconditionFailureViolation> | null;
};

/** A message type used to describe a single precondition failure. */
export type DeputyRpcPreconditionFailureViolation = {
	/** The type of PreconditionFailure. We recommend using a service-specific enum type to define the supported precondition violation subjects. For example, "TOS" for "Terms of Service violation". */
	type?: string | null;
	/** The subject, relative to the type, that failed. For example, "google.com/cloud" relative to the "TOS" type would indicate which terms of service is being referenced. */
	subject?: string | null;
	/** A description of how the precondition failed. Developers can use this description to understand how to fix the failure. For example: "Terms of service not accepted". */
	description?: string | null;
};

/** Describes how a quota check failed. For example if a daily limit was exceeded for the calling project, a service could respond with a QuotaFailure detail containing the project id and the description of the quota limit that was exceeded. If the calling project hasn't enabled the service in the… */
export type DeputyRpcQuotaFailure = {
	/** Describes all quota violations. */
	violations?: Array<DeputyRpcQuotaFailureViolation> | null;
};

/** A message type used to describe a single quota violation. For example, a daily quota or a custom quota that was exceeded. */
export type DeputyRpcQuotaFailureViolation = {
	/** The subject on which the quota check failed. For example, "clientip:<ip address of client>" or "project:<Google developer project id>". */
	subject?: string | null;
	/** A description of how the quota check failed. Clients can use this description to find more about the quota configuration in the service's public documentation, or find the relevant quota limit to adjust through developer console. For example: "Service disabled" or "Daily Limit for read… */
	description?: string | null;
	/** The API Service from which the `QuotaFailure.Violation` orginates. In some cases, Quota issues originate from an API Service other than the one that was called. In other words, a dependency of the called API Service could be the cause of the `QuotaFailure`, and this field would have the… */
	apiService?: string | null;
	/** The metric of the violated quota. A quota metric is a named counter to measure usage, such as API requests or CPUs. When an activity occurs in a service, such as Virtual Machine allocation, one or more quota metrics may be affected. For example, "compute.googleapis.com/cpus_per_vm_family",… */
	quotaMetric?: string | null;
	/** The id of the violated quota. Also know as "limit name", this is the unique identifier of a quota in the context of an API service. For example, "CPUS-PER-VM-FAMILY-per-project-region". */
	quotaId?: string | null;
	/** The dimensions of the violated quota. Every non-global quota is enforced on a set of dimensions. While quota metric defines what to count, the dimensions specify for what aspects the counter should be increased. For example, the quota "CPUs per region per VM family" enforces a limit on the… */
	quotaDimensions?: Record<string, string> | null;
	/** The enforced quota value at the time of the `QuotaFailure`. For example, if the enforced quota value at the time of the `QuotaFailure` on the number of CPUs is "10", then the value of this field would reflect this quantity. */
	quotaValue?: string | null;
	/** The new quota value being rolled out at the time of the violation. At the completion of the rollout, this value will be enforced in place of quota_value. If no rollout is in progress at the time of the violation, this field is not set. For example, if at the time of the violation a rollout is in… */
	futureQuotaValue?: string | null;
};

/** Contains metadata about the request that clients can attach when filing a bug or providing other forms of feedback. */
export type DeputyRpcRequestInfo = {
	/** An opaque string that should only be interpreted by the service generating it. For example, it can be used to identify requests in the service's logs. */
	requestId?: string | null;
	/** Any data that was used to serve this request. For example, an encrypted stack trace that can be sent back to the service provider for debugging. */
	servingData?: string | null;
};

/** Describes the resource that is being accessed. */
export type DeputyRpcResourceInfo = {
	/** A name for the type of resource being accessed, e.g. "sql table", "cloud storage bucket", "file", "Google calendar"; or the type URL of the resource: e.g. "type.googleapis.com/google.pubsub.v1.Topic". */
	resourceType?: string | null;
	/** The name of the resource being accessed. For example, a shared calendar name: "acme.com_4fghdhgsrgh@group.calendar.google.com", if the current error is [google.rpc.Code.PERMISSION_DENIED][google.rpc.Code.PERMISSION_DENIED]. */
	resourceName?: string | null;
	/** The owner of the resource (optional). For example, "user:<owner email>" or "project:<Google developer project id>". */
	owner?: string | null;
	/** Describes what error is encountered when accessing this resource. For example, updating a cloud project may require the `writer` permission on the developer console project. */
	description?: string | null;
};

/** Describes when the clients can retry a failed request. Clients could ignore the recommendation here or retry when this information is missing from error responses. It's always recommended that clients should use exponential backoff when retrying. Clients should wait until `retry_delay` amount of… */
export type DeputyRpcRetryInfo = {
	/** Clients should wait at least this long between retrying the same request. */
	retryDelay?: string | null;
};

export type DeputyShiftBidShiftBidStatus = string;

export type DeputyTenantagreedHoursv2modelConfiguration = {
	behaviour?: DeputyConfigurationBehaviour | null;
	needsEmployeeApproval?: DeputyConfigurationNeedsEmployeeApproval | null;
};

export type DeputyTenantareaRatev2modelContract = {
	id?: number | null;
	name?: string | null;
	payRules?: Array<DeputyTenantareaRatev2modelPayRule> | null;
	levels?: Array<DeputyTenantareaRatev2modelLevel> | null;
};

export type DeputyTenantareaRatev2modelLevel = {
	id?: number | null;
	title?: string | null;
	baseRate?: number | null;
	levelKsuid?: string | null;
};

export type DeputyTenantareaRatev2modelPayRule = {
	id?: number | null;
	payTitle?: string | null;
	hourlyRate?: number | null;
	isMultiplier?: boolean | null;
	/** Pay rule multiplier value, e.g. 1.5, 2, etc. */
	multiplierValue?: number | null;
	multiplierBaseRate?: number | null;
	unitValue?: number | null;
	remunerationType?: number | null;
	levelIds?: Array<number> | null;
	levelAssnType?: number | null;
	config?: string | null;
};

export type DeputyTenantauthv2modelEmployee = {
	id?: string | null;
	displayName?: string | null;
	primaryLocation?: DeputyTenantauthv2modelEmployeeLocation | null;
};

export type DeputyTenantauthv2modelEmployeeLocation = {
	id?: string | null;
	name?: string | null;
};

export type DeputyTenantauthv2modelEmployeeRole = {
	id?: number | null;
	name?: string | null;
	ranking?: number | null;
	require2fa?: boolean | null;
	reportsTo?: number | null;
	alsoReportsTo?: Array<number> | null;
	employeeCount?: number | null;
	permissionCount?: number | null;
	privilegeNames?: Array<string> | null;
	lastUpdatedAt?: string | null;
	operations?: DeputyModelEmployeeRoleOperations | null;
	acceptsReportees?: boolean | null;
};

export type DeputyTenantcompliancev2modelAward = {
	code?: string | null;
	name?: string | null;
	employmentType?: DeputyModelAwardEmploymentType | null;
	contractId?: string | null;
	basePayRuleId?: string | null;
	levels?: Array<DeputyTenantcompliancev2modelLevel> | null;
	basePayRuleCrId?: string | null;
	basePayRuleRate?: string | null;
};

export type DeputyTenantcompliancev2modelContract = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	employmentCategory?: DeputyCompliancev2modelEmploymentCategory | null;
	employmentType?: DeputyTenantcompliancev2modelEmploymentType | null;
	basePayRule?: DeputyTenantcompliancev2modelPayRule | null;
	payRules?: Array<DeputyTenantcompliancev2modelPayRule> | null;
	configs?: Array<DeputyV2modelContractConfig> | null;
	leaveRules?: Array<DeputyV2modelLeaveRule> | null;
	payPolicyName?: string | null;
	levels?: Array<DeputyModelContractLevel> | null;
	payType?: DeputyModelContractPayType | null;
	juniorRates?: Array<DeputyModelContractJuniorRate> | null;
	/** Standard hours per day for this contract. Maps to employment condition's avgHoursPerDay. Set to 0 to unlink employment condition. */
	standardHours?: string | null;
};

/** In the code this is also referred to as employment status (employment_status DB table column). */
export type DeputyTenantcompliancev2modelEmploymentType = string;

export type DeputyTenantcompliancev2modelLevel = {
	id?: number | null;
	name?: string | null;
	levelKsuid?: string | null;
	levelBaseRate?: string | null;
};

export type DeputyTenantcompliancev2modelPayRule = {
	id?: number | null;
	title?: string | null;
	value?: number | null;
	remunerationBy?: DeputyPayRuleRemunerationBy | null;
	remunerationType?: DeputyPayRuleRemunerationType | null;
	isExported?: boolean | null;
	payrollCategory?: string | null;
	payPortionRule?: DeputyPayRulePayPortionRule | null;
	rateType?: DeputyModelPayRuleRateType | null;
	comment?: string | null;
	operationalUnitIds?: Array<number> | null;
	calculationRuleId?: string | null;
	calculationTypeId?: string | null;
	filter?: DeputyV2modelFilter | null;
	localContext?: string | null;
	rateTag?: string | null;
	payConfig?: DeputyModelPayConfig | null;
	levelIds?: Array<number> | null;
	levelAssnType?: number | null;
	stpClass?: string | null;
	stpCode?: string | null;
	toilMultiplier?: number | null;
	leaveRuleId?: number | null;
	payrollTaxCode?: string | null;
};

export type DeputyTenantcustomFieldsv2modelCustomField = {
	id?: number | null;
	recordType?: DeputyModelRecordType | null;
	title?: string | null;
	identifier?: string | null;
	dataField?: string | null;
	sortOrder?: number | null;
	defaultValue?: string | null;
	type?: number | null;
	displayTiming?: number | null;
	conditionalRules?: string | null;
	action?: number | null;
	published?: boolean | null;
	valueList?: Array<string> | null;
	visible?: boolean | null;
	triggerScript?: number | null;
	validation?: Array<string> | null;
	helptext?: string | null;
	areas?: Array<number> | null;
	creator?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	employeeVisible?: boolean | null;
};

export type DeputyTenantemployeev2modelAddress = {
	id?: string | null;
	contactName?: string | null;
	unitNo?: string | null;
	streetNo?: string | null;
	suiteNo?: string | null;
	poBox?: string | null;
	street?: string | null;
	street2?: string | null;
	suburb?: string | null;
	state?: DeputyModelAddressState | null;
	postcode?: string | null;
	country?: string | null;
	phone?: string | null;
	notes?: string | null;
	format?: string | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyTenantemployeev2modelContact = {
	id?: string | null;
	phone1?: string | null;
	phone2?: string | null;
	phone3?: string | null;
	fax?: string | null;
	phone1Type?: string | null;
	phone2Type?: string | null;
	phone3Type?: string | null;
	primaryPhone?: string | null;
	email1?: string | null;
	email1Type?: string | null;
	email2Type?: string | null;
	email2?: string | null;
	primaryEmail?: string | null;
	im1?: string | null;
	im2?: string | null;
	im1Type?: string | null;
	im2Type?: string | null;
	web?: string | null;
	notes?: string | null;
	saved?: boolean | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyTenantemployeev2modelEmployee = {
	id?: string | null;
	externalId?: string | null;
	primaryLocation?: DeputyTenantemployeev2modelEmployeeLocation | null;
	firstName?: string | null;
	lastName?: string | null;
	displayName?: string | null;
	otherName?: string | null;
	salutation?: string | null;
	pronouns?: DeputyEmployeePronounsOptions | null;
	customPronouns?: string | null;
	photo?: string | null;
	mainAddress?: DeputyTenantemployeev2modelAddress | null;
	postalAddress?: DeputyTenantemployeev2modelAddress | null;
	contact?: DeputyTenantemployeev2modelContact | null;
	emergencyAddress?: DeputyTenantemployeev2modelAddress | null;
	dateOfBirth?: string | null;
	gender?: DeputyEmployeeGenderOptions | null;
	user?: DeputyV2modelUser | null;
	active?: boolean | null;
	startDate?: string | null;
	terminationDate?: string | null;
	employmentEndDate?: string | null;
	employmentEndReason?: string | null;
	employmentEndSentiment?: string | null;
	employmentEndComment?: string | null;
	stressProfile?: DeputyV2modelStressProfile | null;
	trainingRecords?: Array<DeputyModelTrainingRecord> | null;
	/** Job Title - i.e. name of the role. */
	position?: string | null;
	higherDuty?: boolean | null;
	role?: DeputyModelEmployeeRole | null;
	allowAppraisal?: boolean | null;
	externalLinkId?: string | null;
	history?: string | null;
	DPAgreedHours?: number | null;
	workplaces?: Array<DeputyModelWorkplace> | null;
	customFieldData?: Array<DeputyModelCustomFieldData> | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyTenantemployeev2modelEmployeeLocation = {
	id?: string | null;
	name?: string | null;
};

export type DeputyTenantlocationv2modelAddress = {
	id?: number | null;
	street?: string | null;
	state?: string | null;
	postcode?: string | null;
	country?: string | null;
	verifiedAt?: string | null;
	note?: string | null;
	print?: string | null;
};

export type DeputyTenantschedulev2modelProgress = {
	items?: number | null;
	processed?: number | null;
};

export type DeputyTenantschedulev2modelShift = {
	id?: number | null;
	start?: string | null;
	end?: string | null;
	mealbreakDuration?: number | null;
	mealbreakSlots?: Array<DeputyModelBreak> | null;
	duration?: number | null;
	cost?: number | null;
	area?: number | null;
	employee?: number | null;
	note?: string | null;
	warning?: string | null;
	warningOverrideComment?: string | null;
	isPublished?: boolean | null;
	timesheet?: number | null;
	isOpen?: boolean | null;
	approvalRequired?: boolean | null;
	confirmationStatus?: DeputyModelConfirmationStatus | null;
	confirmationNote?: string | null;
	confirmedByWhom?: number | null;
	confirmedAt?: string | null;
	swapStatus?: DeputyModelSwapStatus | null;
	swapApprovedBy?: number | null;
	shiftTemplate?: number | null;
	children?: Array<DeputyV2modelChildShift> | null;
	canEdit?: boolean | null;
	customFields?: Array<DeputyTenantsharedv2modelCustomField> | null;
	customFieldData?: number | null;
	creator?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	consentChangesets?: Array<DeputyModelShiftConsentChangeset> | null;
	areaName?: string | null;
	location?: number | null;
	locationName?: string | null;
};

export type DeputyTenantsharedv2modelBreakType = string;

export type DeputyTenantsharedv2modelCustomField = {
	id?: string | null;
	booleanField?: DeputyModelBooleanField | null;
	stringField?: DeputyModelStringField | null;
	listField?: DeputyModelListField | null;
	multiListField?: DeputyModelMultiListField | null;
	fileField?: DeputyModelFileField | null;
	employeeVisible?: boolean | null;
};

export type DeputyTenanttimesheetv2modelArea = {
	id?: number | null;
	name?: string | null;
	locationId?: number | null;
	locationName?: string | null;
};

export type DeputyTenanttimesheetv2modelEmployee = {
	id?: number | null;
	firstName?: string | null;
	lastName?: string | null;
	displayName?: string | null;
};

export type DeputyTenanttimesheetv2modelTimesheet = {
	id?: number | null;
	employeeId?: number | null;
	employeeHistoryId?: number | null;
	employeeAgreementId?: number | null;
	start?: string | null;
	end?: string | null;
	mealBreak?: number | null;
	mealBreakSlots?: Array<DeputyModelBreak> | null;
	slots?: string | null;
	totalTime?: number | null;
	totalTimeInvoiced?: number | null;
	cost?: number | null;
	shiftId?: number | null;
	comments?: Array<string> | null;
	isDisputed?: boolean | null;
	isTimeApproved?: boolean | null;
	approvedById?: number | null;
	isDiscarded?: boolean | null;
	validationFlag?: DeputyModelValidationFlag | null;
	areaId?: number | null;
	isInProgress?: boolean | null;
	isLeave?: boolean | null;
	leaveId?: number | null;
	leaveRuleId?: number | null;
	isInvoiced?: boolean | null;
	invoiceComment?: string | null;
	isPayRuleApproved?: boolean | null;
	isExported?: boolean | null;
	stagingId?: number | null;
	isPayStaged?: boolean | null;
	payCycleId?: number | null;
	fileId?: number | null;
	customFieldDataId?: number | null;
	isRealTime?: boolean | null;
	isAutoProcessed?: boolean | null;
	isAutoRounded?: boolean | null;
	isAutoTimeApproved?: boolean | null;
	isAutoPayRuleApproved?: boolean | null;
	parentId?: number | null;
	children?: Array<DeputyModelChildTimesheet> | null;
	employeeComment?: string | null;
	areaName?: string | null;
	locationId?: number | null;
	locationName?: string | null;
	createdById?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	payReturns?: Array<DeputyModelTimesheetPayReturn> | null;
	startTimeLocalized?: string | null;
	endTimeLocalized?: string | null;
};

export type DeputyTenanttsav2modelArea = {
	id?: number | null;
	name?: string | null;
	color?: string | null;
	location?: DeputyV2modelLocation | null;
	/** IANA timezone identifier (e.g., "America/New_York"). Do not use offset strings. */
	timezone?: string | null;
};

export type DeputyTenanttsav2modelBreakType = string;

export type DeputyTenanttsav2modelPayReturn = {
	payRuleId?: number | null;
	hours?: number | null;
	cost?: number | null;
};

export type DeputyTenanttsav2modelProgress = string;

export type DeputyTenanttsav2modelTimesheet = {
	id?: number | null;
	employeeId?: number | null;
	startTime?: string | null;
	endTime?: string | null;
	operationalUnitId?: number | null;
	breaks?: Array<DeputyModelTimesheetBreak> | null;
	employeeComment?: string | null;
	discarded?: boolean | null;
	timeApproved?: boolean | null;
	payRuleApproved?: boolean | null;
	rosterId?: number | null;
	issueFlags?: Array<DeputyModelIssueFlag> | null;
	progress?: DeputyTenanttsav2modelProgress | null;
	payReturns?: Array<DeputyTenanttsav2modelPayReturn> | null;
};

export type DeputyV2AccessManagementUpdateRoleResponse = {
	success?: boolean | null;
	message?: string | null;
	role?: DeputyTenantauthv2modelEmployeeRole | null;
};

export type DeputyV2AlsoWorkingResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2AlsoWorkingResponseData> | null;
};

export type DeputyV2AlsoWorkingResponseData = {
	date?: string | null;
	employees?: Array<DeputyAlsoWorkingResponseEmployeeProfile> | null;
};

export type DeputyV2BusinessSettingRole = {
	id?: number | null;
	name?: string | null;
};

export type DeputyV2GetIncommingOfferResponse = {
	success?: boolean | null;
	data?: Array<DeputyV2GetIncommingOfferResponseData> | null;
};

export type DeputyV2GetIncommingOfferResponseData = {
	offerCreator?: DeputyAlsoWorkingResponseEmployeeProfile | null;
	message?: string | null;
};

export type DeputyV2GetPendingSwapShiftsResponse = {
	shifts?: Array<DeputyTenantschedulev2modelShift> | null;
};

export type DeputyV2employeeContractsmodelEmploymentCategory = string;

export type DeputyV2employeeContractsmodelEmploymentType = string;

export type DeputyV2modelAgreedHour = {
	threshold?: number | null;
	applyThreshold?: boolean | null;
	workPeriod?: DeputyModelWorkPeriod | null;
	details?: DeputyModelAgreedHourDetails | null;
	workingDaysPerCycle?: number | null;
	status?: DeputyModelAgreedHourStatus | null;
	statusDate?: string | null;
	statusChangedById?: number | null;
	comment?: string | null;
	version?: string | null;
	createdAt?: string | null;
	archivedAt?: string | null;
	recordId?: string | null;
	creatorEmployeeProfileId?: string | null;
	creatorEmployeeDisplayName?: string | null;
	creatorEmployeeProfilePic?: string | null;
	effectiveDate?: string | null;
};

export type DeputyV2modelAreaManagement = {
	id?: number | null;
	employeeId?: number | null;
	areaId?: number | null;
};

export type DeputyV2modelAreaProfile = {
	id?: number | null;
	name?: string | null;
	locationId?: number | null;
	parentId?: number | null;
	workType?: string | null;
	isActive?: boolean | null;
	exportCode?: string | null;
	addressId?: number | null;
	contactId?: number | null;
	rosterSortOrder?: number | null;
	isOnRoster?: boolean | null;
	color?: string | null;
	areaType?: DeputyModelAreaType | null;
	createdById?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	address?: DeputyTenantlocationv2modelAddress | null;
	geo?: DeputyModelAreaProfileLocationGeo | null;
};

export type DeputyV2modelAreaRate = {
	areaIds?: Array<number> | null;
	baseRate?: number | null;
	contractId?: number | null;
	payRuleOverrides?: Array<DeputyModelPayRuleOverride> | null;
	levelId?: number | null;
	effectiveDate?: string | null;
};

export type DeputyV2modelBusinessDetails = {
	name?: string | null;
};

export type DeputyV2modelChildShift = {
	id?: number | null;
	start?: string | null;
	end?: string | null;
	cost?: number | null;
	area?: number | null;
	canEdit?: boolean | null;
	parentId?: number | null;
	isOpen?: boolean | null;
	approvalRequired?: boolean | null;
	isPublished?: boolean | null;
	confirmationStatus?: DeputyModelConfirmationStatus | null;
	confirmedByWhom?: number | null;
	confirmedAt?: string | null;
	creator?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	warning?: string | null;
	warningOverrideComment?: string | null;
	areaName?: string | null;
	location?: number | null;
	locationName?: string | null;
};

export type DeputyV2modelConcurrentLeaveCapConfig = {
	enabled?: boolean | null;
	excludedLeaveRules?: Array<DeputyModelConcurrentLeaveCapConfigLeaveRule> | null;
	defaultRule?: DeputyModelConcurrentLeaveCapRule | null;
	overrideRules?: Array<DeputyModelConcurrentLeaveCapRule> | null;
	version?: number | null;
	actorUserId?: string | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyV2modelContractConfig = {
	id?: number | null;
	contractId?: number | null;
	category?: DeputyModelContractConfigCategory | null;
	config?: string | null;
	status?: DeputyModelContractConfigStatus | null;
};

export type DeputyV2modelData = {
	category?: string | null;
	workspaces?: Array<DeputyModelWorkspaces> | null;
};

export type DeputyV2modelEmployeeAgreement = {
	id?: number | null;
	employeeId?: number | null;
	payPointId?: number | null;
	isActive?: boolean | null;
	startAt?: string | null;
	endAt?: string | null;
	employmentContractId?: number | null;
	payRuleId?: number | null;
	payPeriodId?: number | null;
	employeeAgreementHistoryId?: number | null;
	createdById?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	payCalendarId?: number | null;
	effectiveDate?: string | null;
};

export type DeputyV2modelEmployeePreferences = {
	id?: string | null;
	key?: string | null;
	value?: string | null;
	createdById?: string | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyV2modelEmployeeProfile = {
	id?: string | null;
	companyId?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	displayName?: string | null;
	contactId?: string | null;
	dateOfBirth?: string | null;
	gender?: DeputyModelGenderType | null;
	userId?: string | null;
	active?: boolean | null;
	startDate?: string | null;
	terminationDate?: string | null;
	role?: string | null;
	allowAppraisal?: boolean | null;
	historyId?: string | null;
	creator?: string | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	photoUrl?: string | null;
};

export type DeputyV2modelEmployeeRate = {
	employeeId?: number | null;
	employeeName?: string | null;
	rates?: Array<DeputyModelRateDetail> | null;
};

export type DeputyV2modelEmployeeStandardDay = {
	standardDayHours?: number | null;
	standardDayCalcMethod?: DeputyModelEmployeeStandardDayStandardDayCalculationMethod | null;
	defaultStandardDayHours?: number | null;
};

export type DeputyV2modelEmploymentCondition = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	awardLevel?: string | null;
	basis?: DeputyModelEmploymentBasis | null;
	category?: DeputyV2employeeContractsmodelEmploymentCategory | null;
	period?: number | null;
	type?: DeputyV2employeeContractsmodelEmploymentType | null;
	probationaryPeriod?: number | null;
	workingDaysPerPeriod?: number | null;
	usualStartTime?: string | null;
	usualFinishTime?: string | null;
	usualMealBreakTime?: string | null;
	averageHoursPerDay?: number | null;
	minHoursPerDay?: number | null;
	minHoursForLeave?: number | null;
	createdById?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyV2modelEmploymentContracts = {
	id?: number | null;
	code?: number | null;
	name?: string | null;
	description?: string | null;
	basis?: DeputyModelEmploymentBasis | null;
	category?: DeputyV2employeeContractsmodelEmploymentCategory | null;
	type?: DeputyV2employeeContractsmodelEmploymentType | null;
	conditionId?: number | null;
	payCycleType?: DeputyModelPayCycleType | null;
	basePayRuleId?: number | null;
	isStrictLeaveApproval?: boolean | null;
	startAt?: string | null;
	endAt?: string | null;
	createdById?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyV2modelFilter = {
	customFieldAnswers?: Array<DeputyModelCustomFieldAnswer> | null;
	recurrenceRule?: string | null;
	shiftSchedulingType?: DeputyFilterShiftSchedulingType | null;
	shiftStartTimeRange?: string | null;
	shiftEndTimeRange?: string | null;
	rRulePublicHolidayInclusion?: DeputyFilterRRulePublicHolidayInclusionType | null;
	particularDate?: string | null;
	applyOncePerDay?: boolean | null;
	areaNames?: Array<string> | null;
	trainingRequirements?: Array<DeputyModelTrainingRequirement> | null;
};

export type DeputyV2modelLeaveConfig = {
	leaveManagementEnabled?: boolean | null;
	perEmployeeEntitlementsEnabled?: boolean | null;
	perEmployeeStandardDayEnabled?: boolean | null;
};

export type DeputyV2modelLeaveEntitlements = {
	leaveRuleIds?: Array<number> | null;
};

export type DeputyV2modelLeaveRequest = {
	id?: number | null;
	employeeId?: number | null;
	employeeHistoryId?: number | null;
	locationId?: number | null;
	leaveRuleId?: number | null;
	startAt?: string | null;
	endAt?: string | null;
	timeApprovedBy?: number | null;
	payApprovedBy?: number | null;
	comment?: string | null;
	notifyManagerIds?: Array<number> | null;
	status?: DeputyModelLeaveStatus | null;
	approverComment?: string | null;
	totalHours?: number | null;
	createdById?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	externalId?: string | null;
	allDay?: boolean | null;
};

export type DeputyV2modelLeaveRule = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	isPaid?: boolean | null;
	type?: number | null;
};

export type DeputyV2modelLocation = {
	id?: number | null;
	name?: string | null;
};

export type DeputyV2modelLocationProfile = {
	id?: number | null;
	code?: string | null;
	isActive?: boolean | null;
	parentId?: number | null;
	name?: string | null;
	isWorkplace?: boolean | null;
	isPayCenter?: boolean | null;
	payrollExportCode?: string | null;
	addressId?: number | null;
	contactId?: number | null;
	createdById?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
	businessNumber?: string | null;
	address?: DeputyTenantlocationv2modelAddress | null;
	geo?: DeputyModelLocationProfileLocationGeo | null;
};

export type DeputyV2modelLocationSetting = {
	id?: number | null;
	key?: string | null;
	title?: string | null;
	value?: string | null;
	category?: number | null;
	type?: number | null;
	sortOrder?: number | null;
	displayFunc?: string | null;
	flags?: number | null;
	helpText?: string | null;
	helpTextUser?: string | null;
	modifiedAt?: string | null;
};

export type DeputyV2modelLocationSettingKeyValue = {
	key?: string | null;
	value?: string | null;
};

export type DeputyV2modelPayCalendar = {
	id?: string | null;
	name?: string | null;
	status?: number | null;
	startDate?: string | null;
	frequency?: DeputyPayCalendarPayCalendarFrequency | null;
	paymentDate?: string | null;
	arrears?: string | null;
	businessNumber?: string | null;
	creator?: string | null;
	externalId?: string | null;
	businessId?: string | null;
	hasLinkedEmployees?: boolean | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyV2modelPayPolicy = {
	id?: string | null;
	title?: string | null;
	country?: string | null;
	award?: string | null;
	effectiveDate?: string | null;
	employmentType?: DeputyTenantcompliancev2modelEmploymentType | null;
};

export type DeputyV2modelPayrollExportTemplates = {
	id?: number | null;
	label?: string | null;
	data?: string | null;
	type?: DeputyModelTemplateType | null;
	scriptId?: number | null;
	createdById?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyV2modelPrivilege = {
	name?: string | null;
	title?: string | null;
	description?: string | null;
	callouts?: Array<string> | null;
	dependencies?: Array<DeputyModelPrivilegeDependency> | null;
};

export type DeputyV2modelReaction = {
	id?: string | null;
	orm?: string | null;
	recId?: string | null;
	reaction?: string | null;
	creator?: string | null;
	created?: string | null;
	modified?: string | null;
};

export type DeputyV2modelShiftBid = {
	id?: number | null;
	employee?: number | null;
	cost?: number | null;
	shift?: number | null;
	status?: DeputyShiftBidShiftBidStatus | null;
	creator?: number | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyV2modelState = string;

export type DeputyV2modelStatus = string;

export type DeputyV2modelStressProfile = {
	id?: string | null;
	name?: string | null;
	maxHoursPerShift?: number | null;
	maxHoursPerPeriod?: number | null;
	maxDaysPerPeriod?: number | null;
	maxHoursPerDay?: number | null;
	gapHoursBetweenShifts?: number | null;
	customRules?: string | null;
	createdAt?: string | null;
	modifiedAt?: string | null;
};

export type DeputyV2modelUnit = string;

export type DeputyV2modelUser = {
	login?: string | null;
	pin?: number | null;
	sendInvite?: boolean | null;
	sendOnlyKioskInfo?: boolean | null;
	partnerUserId?: string | null;
};

export type DeputyV2modelWeather = {
	date?: string | null;
	icon?: string | null;
	temperatureMax?: number | null;
	temperatureMin?: number | null;
	apparentTemperatureHigh?: number | null;
	temperature?: number | null;
	summary?: string | null;
};

export type DeputyOperationInputs = {
	'accessRoles.create': {
		name?: string;
		reportsTo?: number;
		alsoReportsTo?: Array<number>;
		require2fa?: boolean;
		privilegesFrom?: number;
	};
	'accessRoles.delete': {
		roleId: number;
	};
	'accessRoles.get': {
		roleId: string;
	};
	'accessRoles.getPrivilegeHierarchy': Record<string, never>;
	'accessRoles.list': Record<string, never>;
	'accessRoles.listEmployees': {
		/** Role ID */
		roleId: string;
		/** Optional search by display name. */
		displayName?: string;
		/** Optional limit for pagination (default: 20, limit: 100). */
		limit?: number;
		/** Optional offset for pagination (default: 0). */
		offset?: number;
	};
	'accessRoles.listHistory': {
		roleId: number;
	};
	'accessRoles.update': {
		/** Role ID (required) */
		roleId: number;
		name?: string;
		reportsTo?: number;
		alsoReportsTo?: Array<number>;
		require2fa?: boolean;
		privileges?: Array<string>;
	};
	'accountStats.getPayCalendarCoverage': Record<string, never>;
	'accountStats.getPayRateCoverage': Record<string, never>;
	'agreedHours.archiveVersion': {
		employeeId: string;
		version: string;
		changesReason?: DeputyWorkPeriodChangesReasonInput;
		comment?: string;
	};
	'agreedHours.consent': {
		employeeId: string;
		version: string;
		status?: DeputyModelAgreedHourStatusInput;
		comment?: string;
	};
	'agreedHours.delete': {
		employeeId: string;
		version: string;
	};
	'agreedHours.diffVersions': {
		employeeId: string;
		baseVersion: string;
		targetVersion: string;
	};
	'agreedHours.get': {
		employeeId: string;
	};
	'agreedHours.getConfiguration': {
		employeeId: string;
	};
	'agreedHours.getConsentRecords': {
		recordId: string;
	};
	'agreedHours.getCurrent': {
		employeeId: string;
		isBaseline?: boolean;
		date?: string;
	};
	'agreedHours.getVersion': {
		employeeId: string;
		version: string;
	};
	'agreedHours.listCommonAreas': {
		employeeIds?: Array<number>;
	};
	'agreedHours.notify': {
		employeeId: string;
		version: string;
	};
	'agreedHours.set': {
		employeeId: string;
		agreedHour?: DeputyV2modelAgreedHourInput;
	};
	'agreedHours.updateMany': {
		/** One or more numeric employee IDs */
		employeeIds?: Array<number>;
		agreedHour?: DeputyV2modelAgreedHourInput;
	};
	'aiAssistant.getSettings': Record<string, never>;
	'areaRates.batchSave': {
		requests?: Array<DeputyAreaRateSaveRequestInput>;
	};
	'areaRates.get': {
		employeeId: number;
		effectiveDate?: string;
	};
	'areas.create': {
		id?: number;
		name?: string;
		locationId?: number;
		parentId?: number;
		workType?: string;
		isActive?: boolean;
		exportCode?: string;
		addressId?: number;
		contactId?: number;
		rosterSortOrder?: number;
		isOnRoster?: boolean;
		color?: string;
		areaType?: DeputyModelAreaTypeInput;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
		address?: DeputyTenantlocationv2modelAddressInput;
		geo?: DeputyModelAreaProfileLocationGeoInput;
	};
	'areas.delete': {
		id: string;
	};
	'areas.get': {
		id: string;
	};
	'areas.list': {
		/** Filter areas by field values. Format: filters[]={fieldName}:{value} Multiple filters can be combined. Use the 'op' parameter to specify AND (default) or OR operation. AND filter example (default): ``` GET /api/management/v2/areas?filters[]=isActive:1&filters[]=locationId:1 ``` Returns active… */
		filters?: Array<string>;
		/** Controls how multiple filters are combined. Default is AND (all filters must match). Valid values: "AND", "OR" - AND: All filter conditions must match (default behavior) - OR: Any filter condition can match. Example with AND (default): ``` GET… */
		op?: string;
		/** Pagination cursor from a previous response. Base64 encoded value that points to the position in the result set for the next page. Use this value in subsequent requests to fetch the next page of results. */
		cursor?: string;
		/** Maximum number of area profiles to return in a single response. Used for pagination. */
		limit?: number;
		/** When set to 1, excludes soft-deleted areas (areas in the deputec_trash table where orm = "DeputecOperationalUnit"). When 0 or not set, includes all areas. */
		excludeSoft?: number;
		/** Optional shift IDs for permission bypass. When provided, checks if the requesting employee has open shift invitations or cross-location shift assignments, and bypasses normal area permission checks accordingly. Supports multiple shift IDs. */
		shiftIds?: Array<number>;
	};
	'areas.listByEmployee': {
		/** Required: without it Deputy answers 400 "Employee id is required.". */
		employeeId: string;
	};
	'areas.listInUse': {
		locationIds?: Array<number>;
		areaIds?: Array<number>;
	};
	'areas.listTrainedEmployees': {
		employeeId?: number;
		locationIds?: Array<number>;
		shiftId?: number;
		filterAssignedAreas?: boolean;
	};
	'areas.update': {
		id: string;
		name?: string;
		locationId?: number;
		parentId?: number;
		workType?: string;
		isActive?: boolean;
		exportCode?: string;
		addressId?: number;
		contactId?: number;
		rosterSortOrder?: number;
		isOnRoster?: boolean;
		color?: string;
		areaType?: DeputyModelAreaTypeInput;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
		address?: DeputyTenantlocationv2modelAddressInput;
		geo?: DeputyModelAreaProfileLocationGeoInput;
	};
	'availability.delete': {
		id: number;
		dayOfWeek?: string;
	};
	'availability.get': {
		id: number;
	};
	'availability.list': {
		employees?: Array<number>;
		start?: string;
		end?: string;
	};
	'business.getDetails': Record<string, never>;
	'business.updateDetails': {
		name?: string;
	};
	'businessSettings.get': Record<string, never>;
	'businessSettings.getTemplate': {
		group: string;
		embedChannel: string;
	};
	'businessSettings.listRoleIdsWithTwoFactor': Record<string, never>;
	'businessSettings.listVisibleEmployeeRoles': Record<string, never>;
	'businessSettings.listVisibleEmployeeRolesWithAdvisor': Record<string, never>;
	'chat.getEmployeesShiftStatus': {
		employeeIds?: Array<string>;
	};
	'compliance.associateLeaveRules': {
		contractId: number;
		leaveRuleIds?: Array<number>;
	};
	'compliance.batchSaveContractConfigs': {
		configs?: Array<DeputyV2modelContractConfigInput>;
		confirmCustomisation?: boolean;
	};
	'compliance.batchSavePayRules': {
		contractId?: number;
		payRules?: Array<DeputyTenantcompliancev2modelPayRuleInput>;
		confirmCustomisation?: boolean;
	};
	'compliance.deletePayRule': {
		id: number;
	};
	'compliance.exportContractJson': {
		id?: number;
	};
	'compliance.getContract': {
		id: number;
	};
	'compliance.getPayPolicyLatestVersion': {
		ppId: string;
	};
	'compliance.importContractJson': {
		data?: string;
	};
	'compliance.listAwards': Record<string, never>;
	'compliance.listCalculationTypes': {
		includeGlobal?: boolean;
		/** Required: without it Deputy answers 400 "country is required". */
		country: string;
	};
	'compliance.listContractEmployees': {
		id: number;
	};
	'compliance.listContracts': {
		pageSize?: number;
		pageToken?: string;
		title?: string;
		statuses?: string;
	};
	'compliance.listEmployeeRates': {
		contractId?: number;
		pageSize?: number;
		pageToken?: number;
	};
	'compliance.listLeaveRules': Record<string, never>;
	'compliance.listPayPolicies': {
		includeGlobal?: boolean;
		/** Required: without it Deputy answers 400 "country is required". */
		country: string;
	};
	'compliance.saveContractPayRuleOrder': {
		contractId?: number;
		payRuleIds?: Array<number>;
		confirmCustomisation?: boolean;
	};
	'compliance.unassociateLeaveRule': {
		contractId: number;
		leaveRuleId: number;
	};
	'compliance.unassociatePayRule': {
		contractId: number;
		payRuleId: number;
	};
	'compliance.updateContract': {
		id: number;
		name?: string;
		description?: string;
		employmentCategory?: DeputyCompliancev2modelEmploymentCategoryInput;
		employmentType?: DeputyTenantcompliancev2modelEmploymentTypeInput;
		basePayRule?: DeputyTenantcompliancev2modelPayRuleInput;
		/** Standard hours per day for this contract. Omit to leave unchanged, set to 0 to unlink employment condition, or provide a positive value to create/update employment condition. */
		standardHours?: string;
	};
	'compliance.updateContractJson': {
		data?: string;
	};
	'compliance.updateEmployeeRates': {
		data?: Array<DeputyModelRateDetailInput>;
	};
	'contractLevels.get': {
		id: number;
	};
	'contractLevels.listEmployees': {
		id: number;
	};
	'contractLevels.saveMany': {
		contractId?: number;
		levels?: Array<DeputyLevelUpdateDetailInput>;
		confirmCustomisation?: boolean;
	};
	'contractLevels.update': {
		id: number;
		name?: string;
		baseRate?: number;
		exportCode?: string;
	};
	'customFields.list': {
		/** Record type. */
		recordType?: 'ROSTER' | 'TIMESHEET' | 'EMPLOYEE';
		/** List of area ids. */
		areas?: Array<number>;
	};
	'customFields.listByRecordType': {
		/** Record type. */
		recordType?: 'ROSTER' | 'TIMESHEET' | 'EMPLOYEE';
	};
	'embeddedReports.copyWorkbook': {
		data?: DeputyModelCopyWorkbookRequestDataInput;
	};
	'embeddedReports.createWorkbook': {
		data?: DeputyModelCreateWorkbookRequestDataInput;
	};
	'embeddedReports.deleteWorkbook': {
		id: string;
	};
	'embeddedReports.generateEmbedUrl': {
		data?: DeputyModelEmbedPayloadInput;
	};
	'embeddedReports.list': {
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'embeddedReports.listClassicReports': {
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'embeddedReports.listHomeFolderWorkbooks': {
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'embeddedReports.listSharedWith': {
		/** Workbook ID */
		id: string;
	};
	'embeddedReports.listSharedWithMe': {
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'embeddedReports.listUsersByPermission': {
		data?: DeputyModelGetUsersByPermissionRequestDataInput;
	};
	'embeddedReports.removeSharedAccess': {
		/** Workbook ID */
		id: string;
		data?: DeputyModelRemoveSharedWorkbookAccessRequestDataInput;
	};
	'embeddedReports.renameWorkbook': {
		data?: DeputyModelRenameHomeFolderWorkbookRequestDataInput;
	};
	'embeddedReports.shareWorkbook': {
		data?: DeputyModelShareWorkbookRequestDataInput;
	};
	'employeeAgreements.delete': {
		id: string;
	};
	'employeeAgreements.get': {
		id: string;
	};
	'employeeAgreements.list': {
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'employeeOnboarding.countRemainingPromoUsages': Record<string, never>;
	'employeeOnboarding.listStatus': Record<string, never>;
	'employeeOnboarding.listUpdatedBetween': {
		startDate?: string;
		endDate?: string;
		locationIds?: Array<number>;
	};
	'employeeProfiles.get': {
		id: string;
	};
	'employeeProfiles.list': {
		/** Filter employees by field values. Format: filters[]={fieldName}:{value} Multiple filters can be combined. Use the 'op' parameter to specify AND (default) or OR operation. AND filter example (default): ``` GET /api/management/v2/employees-profile?filters[]=active:1&filters[]=company:10 ```… */
		filters?: Array<string>;
		/** Controls how multiple filters are combined. Default is AND (all filters must match). Valid values: "AND", "OR" - AND: All filter conditions must match (default behavior) - OR: Any filter condition can match. Example with AND (default): ``` GET… */
		op?: string;
		/** Pagination cursor from a previous response. Base64 encoded value that points to the position in the result set for the next page. Use this value in subsequent requests to fetch the next page of results. */
		cursor?: string;
		/** Maximum number of employee profiles to return in a single response. Used for pagination. */
		limit?: number;
		/** Field name to sort results by. The field name can be mapped through a column mapper if needed. */
		orderBy?: string;
	};
	'employeeProfiles.listByIds': {
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
		employeeIds?: Array<string>;
		mainLocations?: Array<string>;
		employmentTypes?: Array<string>;
	};
	'employeeProfiles.listHistory': {
		employeeId: number;
	};
	'employeeSentiment.getLocationSummary': {
		/** Start date */
		start: string;
		/** End date */
		end: string;
		/** Location ID */
		locationId: number;
		/** Area ID. */
		areaId?: number;
	};
	'employeeSentiment.getLocationWeeklySummary': {
		start: string;
		end: string;
		locationId: number;
	};
	'employeeSentiment.getSettings': Record<string, never>;
	'employeeSentiment.getSummary': {
		/** Start date */
		start: string;
		/** End date */
		end: string;
		/** Location ID. */
		locationId?: number;
		/** Area ID. */
		areaId?: number;
	};
	'employeeSentiment.getWeeklySummary': {
		start: string;
		end: string;
		locationId?: number;
	};
	'employees.create': {
		data?: DeputyTenantemployeev2modelEmployeeInput;
		fieldMask?: string;
		forceActivate?: boolean;
	};
	'employees.createMany': {
		data?: Array<DeputyTenantemployeev2modelEmployeeInput>;
		fieldMask?: string;
		forceActivate?: boolean;
	};
	'employees.get': {
		id: string;
		/** Fields to fetch in the response. */
		fieldMask?: string;
	};
	'employees.getStandardDayHours': {
		employeeId: string;
	};
	'employees.list': {
		archived?: boolean;
		/** Fields to fetch in the response. */
		fieldMask?: string;
		externalLinkId?: Array<string>;
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'employees.listPreferences': {
		id: string;
		filters?: Array<string>;
		cursor?: string;
		limit?: number;
	};
	'employees.update': {
		id: string;
		data?: DeputyTenantemployeev2modelEmployeeInput;
		fieldMask?: string;
		patchMask?: string;
	};
	'employees.updateMany': {
		data?: Array<DeputyTenantemployeev2modelEmployeeInput>;
		fieldMask?: string;
		patchMask?: string;
	};
	'employees.validateEmails': {
		emails?: Array<string>;
	};
	'employmentConditions.get': {
		id: string;
	};
	'employmentConditions.list': Record<string, never>;
	'employmentContracts.create': {
		id?: number;
		code?: number;
		name?: string;
		description?: string;
		basis?: DeputyModelEmploymentBasisInput;
		category?: DeputyV2employeeContractsmodelEmploymentCategoryInput;
		type?: DeputyV2employeeContractsmodelEmploymentTypeInput;
		conditionId?: number;
		payCycleType?: DeputyModelPayCycleTypeInput;
		basePayRuleId?: number;
		isStrictLeaveApproval?: boolean;
		startAt?: string;
		endAt?: string;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
	};
	'employmentContracts.delete': {
		id: string;
	};
	'employmentContracts.get': {
		id: string;
	};
	'employmentContracts.list': Record<string, never>;
	'employmentContracts.update': {
		id: string;
		code?: number;
		name?: string;
		description?: string;
		basis?: DeputyModelEmploymentBasisInput;
		category?: DeputyV2employeeContractsmodelEmploymentCategoryInput;
		type?: DeputyV2employeeContractsmodelEmploymentTypeInput;
		conditionId?: number;
		payCycleType?: DeputyModelPayCycleTypeInput;
		basePayRuleId?: number;
		isStrictLeaveApproval?: boolean;
		startAt?: string;
		endAt?: string;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
	};
	'files.upload': {
		type?: string;
		data?: string;
		name?: string;
		size?: number;
		preview?: boolean;
	};
	'hr.performOnboardingAction': {
		employeeId: number;
		actionName: string;
	};
	'laborModelRules.copy': {
		locationId: number;
		override?: boolean;
		locations?: Array<number>;
		laborModelIds?: Array<number>;
	};
	'laborModelRules.create': {
		locationId: number;
		data?: Array<DeputyModelLaborModelRuleRequestInput>;
	};
	'laborModelRules.delete': {
		locationId: number;
		laborModelId: string;
	};
	'laborModelRules.deleteMany': {
		locationId: number;
		laborModelIds?: Array<number>;
	};
	'laborModelRules.list': {
		locationId: number;
	};
	'laborModelRules.listPendingJobs': {
		/** location id */
		locationId: number;
	};
	'laborModelRules.run': {
		locationId: number;
		start?: string;
		end?: string;
	};
	'laborModelRules.update': {
		locationId: number;
		laborModelId: string;
		data?: DeputyModelLaborModelRuleRequestInput;
	};
	'leave.absences.validate': {
		employeeId?: number;
		absences?: Array<DeputyV2modelLeaveAbsenceInput>;
	};
	'leave.accruals.previewAgreedHoursRecalculation': {
		employeeIds?: Array<number>;
	};
	'leave.auditLog.list': {
		employeeId: number;
		policyId: string;
		cursor?: string;
	};
	'leave.balances.create': {
		balance?: DeputyModelLeaveBalanceCreateInput;
	};
	'leave.balances.get': {
		employeeId: number;
		leaveRuleId: number;
	};
	'leave.balances.listForEmployee': {
		employeeId: number;
		onlyVisibleToEmployee?: boolean;
	};
	'leave.concurrentCap.get': Record<string, never>;
	'leave.config.get': Record<string, never>;
	'leave.config.update': {
		config?: DeputyV2modelLeaveConfigInput;
		updateMask?: string;
	};
	'leave.entitlements.listEmployeesForRule': {
		leaveRuleId: number;
	};
	'leave.entitlements.listForEmployee': {
		employeeId: number;
		skipPermission?: boolean;
	};
	'leave.locationSettings.get': {
		/** Location ID */
		locationId: number;
	};
	'leave.nonWorkingDays.list': {
		/** Required: without it Deputy answers 400 "Location Id is required.", then "Employee Id is required.". */
		locationId: string;
		/** startDate uses YYYY-MM-DD format. */
		startDate?: string;
		/** endDate uses YYYY-MM-DD format. */
		endDate?: string;
		/** Required: without it Deputy answers 400 "Location Id is required.", then "Employee Id is required.". */
		employeeId: string;
	};
	'leave.payRules.countOvertime': {
		/** Required: without it Deputy answers 400 "Invalid leave rule id". */
		leaveRuleId: number;
	};
	'leave.requests.create': {
		id?: number;
		employeeId?: number;
		employeeHistoryId?: number;
		locationId?: number;
		leaveRuleId?: number;
		startAt?: string;
		endAt?: string;
		timeApprovedBy?: number;
		payApprovedBy?: number;
		comment?: string;
		notifyManagerIds?: Array<number>;
		status?: DeputyModelLeaveStatusInput;
		approverComment?: string;
		totalHours?: number;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
		externalId?: string;
		allDay?: boolean;
	};
	'leave.requests.delete': {
		id: string;
	};
	'leave.requests.get': {
		id: string;
	};
	'leave.requests.list': {
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'leave.requests.listUpcoming': {
		employeeId?: string;
		data?: Array<DeputyLeaveRequestGetUpcomingLeaveForEmployeeRequestDataInput>;
	};
	'leave.requests.update': {
		id: string;
		employeeId?: number;
		employeeHistoryId?: number;
		locationId?: number;
		leaveRuleId?: number;
		startAt?: string;
		endAt?: string;
		timeApprovedBy?: number;
		payApprovedBy?: number;
		comment?: string;
		notifyManagerIds?: Array<number>;
		status?: DeputyModelLeaveStatusInput;
		approverComment?: string;
		totalHours?: number;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
		externalId?: string;
		allDay?: boolean;
	};
	'leave.requests.updateExternalId': {
		id: string;
		updateMask?: string;
		employeeId?: number;
		employeeHistoryId?: number;
		locationId?: number;
		leaveRuleId?: number;
		startAt?: string;
		endAt?: string;
		timeApprovedBy?: number;
		payApprovedBy?: number;
		comment?: string;
		notifyManagerIds?: Array<number>;
		status?: DeputyModelLeaveStatusInput;
		approverComment?: string;
		totalHours?: number;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
		externalId?: string;
		allDay?: boolean;
	};
	'leave.rules.listToil': Record<string, never>;
	'locations.fetchSettingValues': {
		ids?: Array<number>;
		keys?: Array<string>;
	};
	'locations.fetchSettings': {
		ids?: Array<number>;
		keys?: Array<string>;
		/** Optional shift IDs for context-based filtering. When provided, can be used to apply permission bypass logic for cross-location shifts or open shift invitations. */
		shiftIds?: Array<number>;
	};
	'locations.get': {
		id: string;
	};
	'locations.list': {
		/** Filter locations by field values. Format: filters[]={fieldName}:{value} Multiple filters can be combined. Use the 'op' parameter to specify AND (default) or OR operation. AND filter example (default): ``` GET /api/management/v2/locations?filters[]=isActive:1&filters[]=isWorkplace:1 ``` Returns… */
		filters?: Array<string>;
		/** Controls how multiple filters are combined. Default is AND (all filters must match). Valid values: "AND", "OR" - AND: All filter conditions must match (default behavior) - OR: Any filter condition can match. Example with AND (default): ``` GET… */
		op?: string;
		/** Pagination cursor from a previous response. Base64 encoded value that points to the position in the result set for the next page. Use this value in subsequent requests to fetch the next page of results. */
		cursor?: string;
		/** Maximum number of location profiles to return in a single response. Used for pagination. */
		limit?: number;
		/** Excludes soft deleted locations by default. Set to 0 to include soft deleted locations. */
		excludeSoft?: number;
		/** Field name to sort results by. The field name can be mapped through a column mapper if needed. */
		orderBy?: string;
		/** Optional shift IDs for permission bypass. When provided, checks if the requesting employee has open shift invitations or cross-location shift assignments, and bypasses normal location permission checks accordingly. Supports multiple shift IDs. */
		shiftIds?: Array<number>;
	};
	'locations.unarchive': {
		/** Location Id to unarchive */
		id: number;
	};
	'locations.updateAddress': {
		id: string;
		address?: DeputyTenantlocationv2modelAddressInput;
	};
	'locations.updateBusinessNumber': {
		id: string;
		businessNumber?: string;
	};
	'me.getIncomingShiftOffer': {
		shiftId: number;
	};
	'me.listAlsoWorking': {
		/** Required: without it Deputy answers 400 "Start and end date are required.". */
		startDate: string;
		/** Required: without it Deputy answers 400 "Start and end date are required.". */
		endDate: string;
		dailyLimit?: number;
	};
	'me.listPendingSwaps': {
		/** format YYYY-MM-DD. Required: without it Deputy answers 400 "start date is required". */
		start: string;
		/** format YYYY-MM-DD. */
		end?: string;
	};
	'metrics.delete': {
		type?: string;
		start?: string;
		end?: string;
		areas?: Array<number>;
	};
	'metrics.download': {
		/** comma separate area ids, e.g. "1,2". */
		areas?: string;
		/** comma separate types, e.g. "Sales,CustomType". */
		types?: string;
		/** start date, format: YYYYMMDD. Required: without it Deputy answers 400 "start and end YMD string is required.". */
		startYMD: string;
		/** end date, format: YYYYMMDD. Required: without it Deputy answers 400 "start and end YMD string is required.". */
		endYMD: string;
	};
	'metrics.getBudgetStatus': {
		start?: string;
		end?: string;
		areas?: Array<number>;
	};
	'metrics.getRaw': {
		/** Start timestamp. */
		start?: string;
		/** End timestamp. */
		end?: string;
		/** comma separate string, e.g. "1,2". */
		areas?: string;
		/** comma separate types, e.g. "Sales,CustomType". Required: without it Deputy answers 400 "types are required". */
		types: string;
		/** comma separate string, e.g. "ref1,ref2". */
		references?: string;
	};
	'metrics.upsert': {
		data?: Array<DeputyModelMetricInput>;
	};
	'metrics.upsertMany': {
		data?: Array<DeputyModelMetricInput>;
	};
	'my.leave.list': Record<string, never>;
	'my.locations.get': {
		/** The company id */
		id: number;
	};
	'my.locations.list': Record<string, never>;
	'my.rosters.listUpcoming': Record<string, never>;
	'my.tasks.list': Record<string, never>;
	'my.timesheets.list': Record<string, never>;
	'my.unavailability.list': Record<string, never>;
	'payCalendars.assignEmployees': {
		id: string;
		data?: Array<DeputyPayCalendarsAssignEmployeeInput>;
		filter?: DeputyPayCalendarsAssignEmployeesFilterInput;
		businessId?: string;
	};
	'payCalendars.create': {
		id?: string;
		name?: string;
		status?: number;
		startDate?: string;
		frequency?: DeputyPayCalendarPayCalendarFrequencyInput;
		paymentDate?: string;
		arrears?: string;
		businessNumber?: string;
		creator?: string;
		externalId?: string;
		businessId?: string;
		hasLinkedEmployees?: boolean;
		createdAt?: string;
		modifiedAt?: string;
	};
	'payCalendars.deactivate': {
		id: string;
	};
	'payCalendars.get': {
		id: string;
	};
	'payCalendars.list': {
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'payCalendars.listEmployees': {
		id: string;
		businessId?: string;
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'payCalendars.listPayPeriods': {
		id: string;
		/** Min start date as YYYY-MM-DD. Required: without it Deputy answers 400 "The date range must be specified.". */
		minStartDate: string;
		/** Max start date as YYYY-MM-DD. Required: without it Deputy answers 400 "The date range must be specified.". */
		maxStartDate: string;
	};
	'payCalendars.searchEmployees': {
		businessId?: string;
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'payCalendars.update': {
		id: string;
		name?: string;
		status?: number;
		startDate?: string;
		frequency?: DeputyPayCalendarPayCalendarFrequencyInput;
		paymentDate?: string;
		arrears?: string;
		businessNumber?: string;
		creator?: string;
		externalId?: string;
		businessId?: string;
		hasLinkedEmployees?: boolean;
		createdAt?: string;
		modifiedAt?: string;
	};
	'payComparison.cancelReports': {
		reportIds?: Array<string>;
	};
	'payComparison.deleteReports': {
		reportIds?: Array<string>;
	};
	'payComparison.downloadReport': {
		reportIds?: Array<string>;
	};
	'payComparison.listEmployees': {
		/** Deprecated. Limit the result set returned after applying filters. Ignored when using `employeeQuery`. */
		limit?: number;
		/** Deprecated. Offset (from the first result) the result set returned after applying filters. Ignored when using `employeeQuery`. */
		offset?: number;
		/** Deprecated. Filter the employees based on main contract. Ignored when using `employeeQuery`. */
		contractIds?: Array<number>;
		employeeQuery?: DeputyPayComparisonEmployeeQueryInput;
	};
	'payComparison.listReports': {
		/** The maximum number of results to return. */
		limit?: number;
		/** The first N results will be excluded. */
		offset?: number;
		/** Filter for reports where the `name` contains a substring. Leave as empty string to match all reports. */
		nameContains?: string;
		/** `yyyy-mm-dd` date to return only reports created on or after. */
		createdAfter?: string;
		/** `yyyy-mm-dd` date to return only reports created before. */
		createdBefore?: string;
	};
	'payComparison.resubmitReports': {
		reportIds?: Array<string>;
		/** `yyyy-mm-dd` optional start date override for the re-run reports. If provided, `endDate` must also be provided, and `startDate` must be earlier than or equal to `endDate`. */
		startDate?: string;
		/** `yyyy-mm-dd` optional end date override for the re-run reports. If provided, `startDate` must also be provided, and `startDate` must be earlier than or equal to `endDate`. */
		endDate?: string;
	};
	'payComparison.submitReport': {
		/** A user-defined name for the report. */
		name?: string;
		/** The email address of the report creator. This email address will receive an email notification when the report has completed. */
		creatorEmail?: string;
		/** `yyyy-mm-dd` start date of the report time period. */
		start?: string;
		/** `yyyy-mm-dd` end date of the report time period. */
		end?: string;
		/** ID of the EmploymentContract to use for comparison. Set this to empty string if using awardOverride. */
		comparisonContractId?: number;
		/** Name of the award to use for comparison, e.g. `au/casual-2022-01-01-teachersa-earlychildhood-1` */
		awardOverride?: string;
		/** The base hourly rate to use for comparison with an award. */
		awardBaseRateOverride?: number;
		/** Outer limit value for overtime pay, in hours. Optional, default 0. */
		outerLimitOvertime?: number;
		/** Outer limit value for penalty pay, in hours. Optional, default 0. */
		outerLimitPenalty?: number;
		/** Whether outer limit should be used for overtime. Optional, default false. */
		includeOuterLimitOvertime?: boolean;
		/** Whether outer limit should be used for penalty. Optional, default false. */
		includeOuterLimitPenalty?: boolean;
		workPeriodCycle?: DeputyPayComparisonReportWorkPeriodCycleInput;
		/** Deprecated, please use `employeeQuery`. */
		employeeFilter?: DeputyPayComparisonEmployeeFilterInput;
		employeeQuery?: DeputyPayComparisonEmployeeQueryInput;
	};
	'payroll.listAwardsLibrary': Record<string, never>;
	'payrollExportTemplates.create': {
		id?: number;
		label?: string;
		data?: string;
		type?: DeputyModelTemplateTypeInput;
		scriptId?: number;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
	};
	'payrollExportTemplates.delete': {
		id: string;
	};
	'payrollExportTemplates.get': {
		id: string;
	};
	'payrollExportTemplates.list': {
		filters?: Array<string>;
		op?: string;
		cursor?: string;
		limit?: number;
	};
	'payrollExportTemplates.update': {
		id: string;
		label?: string;
		data?: string;
		type?: DeputyModelTemplateTypeInput;
		scriptId?: number;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
	};
	'people.listCompanies': Record<string, never>;
	'people.listContracts': Record<string, never>;
	'permissions.list': Record<string, never>;
	'permissions.listEmployeesWithPrivilege': {
		privilegeName: string;
	};
	'permissions.listUsersWithPrivilege': {
		privilegeName: string;
	};
	'reactions.create': {
		id?: string;
		orm?: string;
		recId?: string;
		reaction?: string;
		creator?: string;
		created?: string;
		modified?: string;
	};
	'reactions.delete': {
		id: number;
	};
	'reports.create': {
		name?: string;
		startDate?: string;
		endDate?: string;
		fwwPayPremiums?: DeputyModelFwwPayPremiumsCreateRequestInput;
		fwwShiftChangeConsent?: DeputyModelFwwShiftChangeConsentCreateRequestInput;
	};
	'reports.exportScheduleVariance': {
		locationIds?: Array<number>;
		areaIds?: Array<number>;
		startDate?: string;
		endDate?: string;
	};
	'reports.getUrl': {
		reportType:
			| 'UNDEFINED_REPORT_TYPE'
			| 'FWW_PAY_PREMIUMS'
			| 'FWW_SHIFT_CHANGE_CONSENT';
		id: string;
	};
	'reports.list': {
		reportType:
			| 'UNDEFINED_REPORT_TYPE'
			| 'FWW_PAY_PREMIUMS'
			| 'FWW_SHIFT_CHANGE_CONSENT';
		filters?: Array<string>;
		cursor?: string;
		limit?: number;
	};
	'resource.address.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.address.bulkUpsert': {
		records: Array<DeputyAddressBulkRecordInput>;
	};
	'resource.address.create': {
		ContactName?: string;
		UnitNo?: string;
		StreetNo?: string;
		SuiteNo?: string;
		PoBox?: string;
		Street1?: string;
		Street2?: string;
		City?: string;
		State?: string;
		Postcode?: string;
		Country?: number;
		Phone?: string;
		Notes?: string;
		Format?: number;
		Saved?: boolean;
		Verified?: string;
	};
	'resource.address.createOrReplace': {
		ContactName?: string;
		UnitNo?: string;
		StreetNo?: string;
		SuiteNo?: string;
		PoBox?: string;
		Street1?: string;
		Street2?: string;
		City?: string;
		State?: string;
		Postcode?: string;
		Country?: number;
		Phone?: string;
		Notes?: string;
		Format?: number;
		Saved?: boolean;
		Verified?: string;
	};
	'resource.address.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.address.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.address.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.address.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.address.getFieldInfo': Record<string, never>;
	'resource.address.list': Record<string, never>;
	'resource.address.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.address.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.address.predict': {
		ContactName?: string;
		UnitNo?: string;
		StreetNo?: string;
		SuiteNo?: string;
		PoBox?: string;
		Street1?: string;
		Street2?: string;
		City?: string;
		State?: string;
		Postcode?: string;
		Country?: number;
		Phone?: string;
		Notes?: string;
		Format?: number;
		Saved?: boolean;
		Verified?: string;
	};
	'resource.address.replace': {
		/** Numeric id of the resource */
		id: number;
		ContactName?: string;
		UnitNo?: string;
		StreetNo?: string;
		SuiteNo?: string;
		PoBox?: string;
		Street1?: string;
		Street2?: string;
		City?: string;
		State?: string;
		Postcode?: string;
		Country?: number;
		Phone?: string;
		Notes?: string;
		Format?: number;
		Saved?: boolean;
		Verified?: string;
	};
	'resource.address.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.address.update': {
		/** Numeric id of the resource */
		id: number;
		ContactName?: string;
		UnitNo?: string;
		StreetNo?: string;
		SuiteNo?: string;
		PoBox?: string;
		Street1?: string;
		Street2?: string;
		City?: string;
		State?: string;
		Postcode?: string;
		Country?: number;
		Phone?: string;
		Notes?: string;
		Format?: number;
		Saved?: boolean;
		Verified?: string;
	};
	'resource.category.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.category.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.category.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.category.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.category.getFieldInfo': Record<string, never>;
	'resource.category.list': Record<string, never>;
	'resource.category.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.category.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.category.predict': {
		Category?: string;
		Group?: string;
		SortOrder?: number;
		Stafflog?: boolean;
		System?: boolean;
	};
	'resource.category.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.comment.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.comment.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.comment.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.comment.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.comment.getFieldInfo': Record<string, never>;
	'resource.comment.list': Record<string, never>;
	'resource.comment.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.comment.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.comment.predict': {
		Orm?: string;
		RecId?: number;
		InFeed?: boolean;
		IgnorePermission?: boolean;
		Comment?: string;
		File?: number;
	};
	'resource.comment.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.company.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.company.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.company.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.company.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.company.getFieldInfo': Record<string, never>;
	'resource.company.list': Record<string, never>;
	'resource.company.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.company.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.company.predict': {
		Portfolio?: number;
		Code?: string;
		Active?: boolean;
		ParentCompany?: number;
		CompanyName?: string;
		TradingName?: string;
		BusinessNumber?: string;
		CompanyNumber?: string;
		IsWorkplace?: boolean;
		IsPayrollEntity?: boolean;
		PayrollExportCode?: string;
		Address?: number;
		Contact?: number;
	};
	'resource.company.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.companyPeriod.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.companyPeriod.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.companyPeriod.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.companyPeriod.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.companyPeriod.getFieldInfo': Record<string, never>;
	'resource.companyPeriod.list': Record<string, never>;
	'resource.companyPeriod.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.companyPeriod.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.companyPeriod.predict': {
		Start?: number;
		DateStart?: string;
		End?: number;
		DateEnd?: string;
		Company?: number;
		PayPeriod?: number;
	};
	'resource.companyPeriod.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.contact.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.contact.bulkUpsert': {
		records: Array<DeputyContactBulkRecordInput>;
	};
	'resource.contact.create': {
		Phone1?: string;
		Phone2?: string;
		Phone3?: string;
		Fax?: string;
		Phone1Type?: string;
		Phone2Type?: string;
		Phone3Type?: string;
		PrimaryPhone?: number;
		Email1?: string;
		Email1Type?: string;
		Email2Type?: string;
		Email2?: string;
		PrimaryEmail?: number;
		Im1?: string;
		Im2?: string;
		Im1Type?: string;
		Im2Type?: string;
		Web?: string;
		Notes?: string;
		Saved?: boolean;
	};
	'resource.contact.createOrReplace': {
		Phone1?: string;
		Phone2?: string;
		Phone3?: string;
		Fax?: string;
		Phone1Type?: string;
		Phone2Type?: string;
		Phone3Type?: string;
		PrimaryPhone?: number;
		Email1?: string;
		Email1Type?: string;
		Email2Type?: string;
		Email2?: string;
		PrimaryEmail?: number;
		Im1?: string;
		Im2?: string;
		Im1Type?: string;
		Im2Type?: string;
		Web?: string;
		Notes?: string;
		Saved?: boolean;
	};
	'resource.contact.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.contact.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.contact.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.contact.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.contact.getFieldInfo': Record<string, never>;
	'resource.contact.list': Record<string, never>;
	'resource.contact.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.contact.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.contact.predict': {
		Phone1?: string;
		Phone2?: string;
		Phone3?: string;
		Fax?: string;
		Phone1Type?: string;
		Phone2Type?: string;
		Phone3Type?: string;
		PrimaryPhone?: number;
		Email1?: string;
		Email1Type?: string;
		Email2Type?: string;
		Email2?: string;
		PrimaryEmail?: number;
		Im1?: string;
		Im2?: string;
		Im1Type?: string;
		Im2Type?: string;
		Web?: string;
		Notes?: string;
		Saved?: boolean;
	};
	'resource.contact.replace': {
		/** Numeric id of the resource */
		id: number;
		Phone1?: string;
		Phone2?: string;
		Phone3?: string;
		Fax?: string;
		Phone1Type?: string;
		Phone2Type?: string;
		Phone3Type?: string;
		PrimaryPhone?: number;
		Email1?: string;
		Email1Type?: string;
		Email2Type?: string;
		Email2?: string;
		PrimaryEmail?: number;
		Im1?: string;
		Im2?: string;
		Im1Type?: string;
		Im2Type?: string;
		Web?: string;
		Notes?: string;
		Saved?: boolean;
	};
	'resource.contact.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.contact.update': {
		/** Numeric id of the resource */
		id: number;
		Phone1?: string;
		Phone2?: string;
		Phone3?: string;
		Fax?: string;
		Phone1Type?: string;
		Phone2Type?: string;
		Phone3Type?: string;
		PrimaryPhone?: number;
		Email1?: string;
		Email1Type?: string;
		Email2Type?: string;
		Email2?: string;
		PrimaryEmail?: number;
		Im1?: string;
		Im2?: string;
		Im1Type?: string;
		Im2Type?: string;
		Web?: string;
		Notes?: string;
		Saved?: boolean;
	};
	'resource.country.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.country.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.country.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.country.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.country.getFieldInfo': Record<string, never>;
	'resource.country.list': Record<string, never>;
	'resource.country.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.country.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.country.predict': {
		Code?: string;
		CodeA3?: string;
		Region?: string;
		Active?: boolean;
		SortOrder?: number;
		Country?: string;
		ZipValidatePreg?: string;
		PhoneDisplayPreg?: string;
	};
	'resource.country.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.customAppData.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.customAppData.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.customAppData.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customAppData.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.customAppData.getFieldInfo': Record<string, never>;
	'resource.customAppData.list': Record<string, never>;
	'resource.customAppData.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customAppData.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customAppData.predict': {
		DocumentId?: string;
		/** The stored record. The live API answers an object; the reference gives a JSON string. */
		Data?: Record<string, DeputyJsonValue> | string;
		KeyInt?: number;
		KeyString?: string;
		Label?: string;
		OperationalUnit?: number;
		Employee?: number;
		/** Who may read the record. The live API answers an object such as {"com":"0","wkp":"0"} or a string. */
		Permission?: Record<string, DeputyJsonValue> | string;
		Deleted?: boolean;
	};
	'resource.customAppData.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.customField.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.customField.bulkUpsert': {
		records: Array<DeputyCustomFieldBulkRecordInput>;
	};
	'resource.customField.create': {
		System: string;
		Name: string;
		ApiName: string;
		DeputyField: string;
		SortOrder?: number;
		Default?: string;
		Type: number;
		DisplayTiming?: number;
		ConditionalRules?: string;
		Action?: number;
		Published?: number;
		Valuelist?: string;
		Visible?: boolean;
		EmployeeVisible?: boolean;
		TriggerScript?: number;
		Validation?: string;
		Helptext?: string;
	};
	'resource.customField.createOrReplace': {
		System: string;
		Name: string;
		ApiName: string;
		DeputyField: string;
		SortOrder?: number;
		Default?: string;
		Type: number;
		DisplayTiming?: number;
		ConditionalRules?: string;
		Action?: number;
		Published?: number;
		Valuelist?: string;
		Visible?: boolean;
		EmployeeVisible?: boolean;
		TriggerScript?: number;
		Validation?: string;
		Helptext?: string;
	};
	'resource.customField.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customField.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.customField.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customField.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.customField.getFieldInfo': Record<string, never>;
	'resource.customField.list': Record<string, never>;
	'resource.customField.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customField.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customField.predict': {
		System?: string;
		Name?: string;
		ApiName?: string;
		DeputyField?: string;
		SortOrder?: number;
		Default?: string;
		Type?: number;
		DisplayTiming?: number;
		ConditionalRules?: string;
		Action?: number;
		Published?: number;
		Valuelist?: string;
		Visible?: boolean;
		EmployeeVisible?: boolean;
		TriggerScript?: number;
		Validation?: string;
		Helptext?: string;
	};
	'resource.customField.replace': {
		/** Numeric id of the resource */
		id: number;
		System?: string;
		Name?: string;
		ApiName?: string;
		DeputyField?: string;
		SortOrder?: number;
		Default?: string;
		Type?: number;
		DisplayTiming?: number;
		ConditionalRules?: string;
		Action?: number;
		Published?: number;
		Valuelist?: string;
		Visible?: boolean;
		EmployeeVisible?: boolean;
		TriggerScript?: number;
		Validation?: string;
		Helptext?: string;
	};
	'resource.customField.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.customField.update': {
		/** Numeric id of the resource */
		id: number;
		System?: string;
		Name?: string;
		ApiName?: string;
		DeputyField?: string;
		SortOrder?: number;
		Default?: string;
		Type?: number;
		DisplayTiming?: number;
		ConditionalRules?: string;
		Action?: number;
		Published?: number;
		Valuelist?: string;
		Visible?: boolean;
		EmployeeVisible?: boolean;
		TriggerScript?: number;
		Validation?: string;
		Helptext?: string;
	};
	'resource.customFieldData.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.customFieldData.bulkUpsert': {
		records: Array<DeputyCustomFieldDataBulkRecordInput>;
	};
	'resource.customFieldData.create': {
		System: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
		F10?: string;
		F11?: string;
		F12?: string;
		F13?: string;
		F14?: string;
		F15?: string;
		F16?: string;
		F17?: string;
		F18?: string;
		F19?: string;
		F20?: string;
		F21?: string;
		F22?: string;
		F23?: string;
		F24?: string;
		F25?: string;
		F26?: string;
		F27?: string;
		F28?: string;
		F29?: string;
		F30?: string;
		F31?: string;
		F32?: string;
		F33?: string;
		F34?: string;
		F35?: string;
		F36?: string;
		F37?: string;
		F38?: string;
		F39?: string;
		F40?: string;
		F41?: string;
		F42?: string;
		F43?: string;
		F44?: string;
		F45?: string;
		F46?: string;
		F47?: string;
		F48?: string;
		F49?: string;
		F50?: string;
		F51?: string;
		F52?: string;
		F53?: string;
		F54?: string;
		F55?: string;
		F56?: string;
		F57?: string;
		F58?: string;
		F59?: string;
		F60?: string;
		F61?: string;
		F62?: string;
		F63?: string;
		F64?: string;
		F65?: string;
		F66?: string;
		F67?: string;
		F68?: string;
		F69?: string;
		F70?: string;
		F71?: string;
		F72?: string;
		F73?: string;
		F74?: string;
		F75?: string;
		F76?: string;
		F77?: string;
		F78?: string;
		F79?: string;
		F80?: string;
		F81?: string;
		F82?: string;
		F83?: string;
		F84?: string;
		F85?: string;
		F86?: string;
		F87?: string;
		F88?: string;
		F89?: string;
		F90?: string;
		F91?: string;
		F92?: string;
		F93?: string;
		F94?: string;
		F95?: string;
		F96?: string;
		F97?: string;
		F98?: string;
		F99?: string;
		F100?: string;
		F101?: string;
		F102?: string;
		F103?: string;
		F104?: string;
		F105?: string;
		F106?: string;
		F107?: string;
		F108?: string;
		F109?: string;
		F110?: string;
		F111?: string;
		F112?: string;
		F113?: string;
		F114?: string;
		F115?: string;
		F116?: string;
		F117?: string;
		F118?: string;
		F119?: string;
		F120?: string;
		F121?: string;
		F122?: string;
		F123?: string;
		F124?: string;
		F125?: string;
		F126?: string;
		F127?: string;
		F128?: string;
	};
	'resource.customFieldData.createOrReplace': {
		System: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
		F10?: string;
		F11?: string;
		F12?: string;
		F13?: string;
		F14?: string;
		F15?: string;
		F16?: string;
		F17?: string;
		F18?: string;
		F19?: string;
		F20?: string;
		F21?: string;
		F22?: string;
		F23?: string;
		F24?: string;
		F25?: string;
		F26?: string;
		F27?: string;
		F28?: string;
		F29?: string;
		F30?: string;
		F31?: string;
		F32?: string;
		F33?: string;
		F34?: string;
		F35?: string;
		F36?: string;
		F37?: string;
		F38?: string;
		F39?: string;
		F40?: string;
		F41?: string;
		F42?: string;
		F43?: string;
		F44?: string;
		F45?: string;
		F46?: string;
		F47?: string;
		F48?: string;
		F49?: string;
		F50?: string;
		F51?: string;
		F52?: string;
		F53?: string;
		F54?: string;
		F55?: string;
		F56?: string;
		F57?: string;
		F58?: string;
		F59?: string;
		F60?: string;
		F61?: string;
		F62?: string;
		F63?: string;
		F64?: string;
		F65?: string;
		F66?: string;
		F67?: string;
		F68?: string;
		F69?: string;
		F70?: string;
		F71?: string;
		F72?: string;
		F73?: string;
		F74?: string;
		F75?: string;
		F76?: string;
		F77?: string;
		F78?: string;
		F79?: string;
		F80?: string;
		F81?: string;
		F82?: string;
		F83?: string;
		F84?: string;
		F85?: string;
		F86?: string;
		F87?: string;
		F88?: string;
		F89?: string;
		F90?: string;
		F91?: string;
		F92?: string;
		F93?: string;
		F94?: string;
		F95?: string;
		F96?: string;
		F97?: string;
		F98?: string;
		F99?: string;
		F100?: string;
		F101?: string;
		F102?: string;
		F103?: string;
		F104?: string;
		F105?: string;
		F106?: string;
		F107?: string;
		F108?: string;
		F109?: string;
		F110?: string;
		F111?: string;
		F112?: string;
		F113?: string;
		F114?: string;
		F115?: string;
		F116?: string;
		F117?: string;
		F118?: string;
		F119?: string;
		F120?: string;
		F121?: string;
		F122?: string;
		F123?: string;
		F124?: string;
		F125?: string;
		F126?: string;
		F127?: string;
		F128?: string;
	};
	'resource.customFieldData.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customFieldData.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.customFieldData.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customFieldData.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.customFieldData.getFieldInfo': Record<string, never>;
	'resource.customFieldData.list': Record<string, never>;
	'resource.customFieldData.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customFieldData.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.customFieldData.predict': {
		System?: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
		F10?: string;
		F11?: string;
		F12?: string;
		F13?: string;
		F14?: string;
		F15?: string;
		F16?: string;
		F17?: string;
		F18?: string;
		F19?: string;
		F20?: string;
		F21?: string;
		F22?: string;
		F23?: string;
		F24?: string;
		F25?: string;
		F26?: string;
		F27?: string;
		F28?: string;
		F29?: string;
		F30?: string;
		F31?: string;
		F32?: string;
		F33?: string;
		F34?: string;
		F35?: string;
		F36?: string;
		F37?: string;
		F38?: string;
		F39?: string;
		F40?: string;
		F41?: string;
		F42?: string;
		F43?: string;
		F44?: string;
		F45?: string;
		F46?: string;
		F47?: string;
		F48?: string;
		F49?: string;
		F50?: string;
		F51?: string;
		F52?: string;
		F53?: string;
		F54?: string;
		F55?: string;
		F56?: string;
		F57?: string;
		F58?: string;
		F59?: string;
		F60?: string;
		F61?: string;
		F62?: string;
		F63?: string;
		F64?: string;
		F65?: string;
		F66?: string;
		F67?: string;
		F68?: string;
		F69?: string;
		F70?: string;
		F71?: string;
		F72?: string;
		F73?: string;
		F74?: string;
		F75?: string;
		F76?: string;
		F77?: string;
		F78?: string;
		F79?: string;
		F80?: string;
		F81?: string;
		F82?: string;
		F83?: string;
		F84?: string;
		F85?: string;
		F86?: string;
		F87?: string;
		F88?: string;
		F89?: string;
		F90?: string;
		F91?: string;
		F92?: string;
		F93?: string;
		F94?: string;
		F95?: string;
		F96?: string;
		F97?: string;
		F98?: string;
		F99?: string;
		F100?: string;
		F101?: string;
		F102?: string;
		F103?: string;
		F104?: string;
		F105?: string;
		F106?: string;
		F107?: string;
		F108?: string;
		F109?: string;
		F110?: string;
		F111?: string;
		F112?: string;
		F113?: string;
		F114?: string;
		F115?: string;
		F116?: string;
		F117?: string;
		F118?: string;
		F119?: string;
		F120?: string;
		F121?: string;
		F122?: string;
		F123?: string;
		F124?: string;
		F125?: string;
		F126?: string;
		F127?: string;
		F128?: string;
	};
	'resource.customFieldData.replace': {
		/** Numeric id of the resource */
		id: number;
		System?: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
		F10?: string;
		F11?: string;
		F12?: string;
		F13?: string;
		F14?: string;
		F15?: string;
		F16?: string;
		F17?: string;
		F18?: string;
		F19?: string;
		F20?: string;
		F21?: string;
		F22?: string;
		F23?: string;
		F24?: string;
		F25?: string;
		F26?: string;
		F27?: string;
		F28?: string;
		F29?: string;
		F30?: string;
		F31?: string;
		F32?: string;
		F33?: string;
		F34?: string;
		F35?: string;
		F36?: string;
		F37?: string;
		F38?: string;
		F39?: string;
		F40?: string;
		F41?: string;
		F42?: string;
		F43?: string;
		F44?: string;
		F45?: string;
		F46?: string;
		F47?: string;
		F48?: string;
		F49?: string;
		F50?: string;
		F51?: string;
		F52?: string;
		F53?: string;
		F54?: string;
		F55?: string;
		F56?: string;
		F57?: string;
		F58?: string;
		F59?: string;
		F60?: string;
		F61?: string;
		F62?: string;
		F63?: string;
		F64?: string;
		F65?: string;
		F66?: string;
		F67?: string;
		F68?: string;
		F69?: string;
		F70?: string;
		F71?: string;
		F72?: string;
		F73?: string;
		F74?: string;
		F75?: string;
		F76?: string;
		F77?: string;
		F78?: string;
		F79?: string;
		F80?: string;
		F81?: string;
		F82?: string;
		F83?: string;
		F84?: string;
		F85?: string;
		F86?: string;
		F87?: string;
		F88?: string;
		F89?: string;
		F90?: string;
		F91?: string;
		F92?: string;
		F93?: string;
		F94?: string;
		F95?: string;
		F96?: string;
		F97?: string;
		F98?: string;
		F99?: string;
		F100?: string;
		F101?: string;
		F102?: string;
		F103?: string;
		F104?: string;
		F105?: string;
		F106?: string;
		F107?: string;
		F108?: string;
		F109?: string;
		F110?: string;
		F111?: string;
		F112?: string;
		F113?: string;
		F114?: string;
		F115?: string;
		F116?: string;
		F117?: string;
		F118?: string;
		F119?: string;
		F120?: string;
		F121?: string;
		F122?: string;
		F123?: string;
		F124?: string;
		F125?: string;
		F126?: string;
		F127?: string;
		F128?: string;
	};
	'resource.customFieldData.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.customFieldData.update': {
		/** Numeric id of the resource */
		id: number;
		System?: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
		F10?: string;
		F11?: string;
		F12?: string;
		F13?: string;
		F14?: string;
		F15?: string;
		F16?: string;
		F17?: string;
		F18?: string;
		F19?: string;
		F20?: string;
		F21?: string;
		F22?: string;
		F23?: string;
		F24?: string;
		F25?: string;
		F26?: string;
		F27?: string;
		F28?: string;
		F29?: string;
		F30?: string;
		F31?: string;
		F32?: string;
		F33?: string;
		F34?: string;
		F35?: string;
		F36?: string;
		F37?: string;
		F38?: string;
		F39?: string;
		F40?: string;
		F41?: string;
		F42?: string;
		F43?: string;
		F44?: string;
		F45?: string;
		F46?: string;
		F47?: string;
		F48?: string;
		F49?: string;
		F50?: string;
		F51?: string;
		F52?: string;
		F53?: string;
		F54?: string;
		F55?: string;
		F56?: string;
		F57?: string;
		F58?: string;
		F59?: string;
		F60?: string;
		F61?: string;
		F62?: string;
		F63?: string;
		F64?: string;
		F65?: string;
		F66?: string;
		F67?: string;
		F68?: string;
		F69?: string;
		F70?: string;
		F71?: string;
		F72?: string;
		F73?: string;
		F74?: string;
		F75?: string;
		F76?: string;
		F77?: string;
		F78?: string;
		F79?: string;
		F80?: string;
		F81?: string;
		F82?: string;
		F83?: string;
		F84?: string;
		F85?: string;
		F86?: string;
		F87?: string;
		F88?: string;
		F89?: string;
		F90?: string;
		F91?: string;
		F92?: string;
		F93?: string;
		F94?: string;
		F95?: string;
		F96?: string;
		F97?: string;
		F98?: string;
		F99?: string;
		F100?: string;
		F101?: string;
		F102?: string;
		F103?: string;
		F104?: string;
		F105?: string;
		F106?: string;
		F107?: string;
		F108?: string;
		F109?: string;
		F110?: string;
		F111?: string;
		F112?: string;
		F113?: string;
		F114?: string;
		F115?: string;
		F116?: string;
		F117?: string;
		F118?: string;
		F119?: string;
		F120?: string;
		F121?: string;
		F122?: string;
		F123?: string;
		F124?: string;
		F125?: string;
		F126?: string;
		F127?: string;
		F128?: string;
	};
	'resource.employee.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employee.bulkUpsert': {
		records: Array<DeputyEmployeeBulkRecordInput>;
	};
	'resource.employee.create': {
		Company: number;
		FirstName: string;
		LastName: string;
		DisplayName: string;
		OtherName?: string;
		Salutation?: string;
		MainAddress?: number;
		PostalAddress?: number;
		Contact: number;
		EmergencyAddress?: number;
		DateOfBirth?: string;
		Gender?: number;
		Pronouns?: number;
		CustomPronouns?: string;
		Photo?: number;
		UserId?: number;
		JobAppId?: number;
		Active: boolean;
		StartDate?: string;
		TerminationDate?: string;
		EmploymentEndDate?: string;
		EmploymentEndReason?: string;
		EmploymentEndSentiment?: string;
		EmploymentEndComment?: string;
		StressProfile?: number;
		Position?: string;
		HigherDuty?: boolean;
		Role: number;
		AllowAppraisal: boolean;
		HistoryId?: number;
		CustomFieldData?: number;
		OnboardingId?: string;
		ExternalLinkId?: string;
		User?: Record<string, DeputyJsonValue>;
		JobApp?: Record<string, DeputyJsonValue>;
		DirtyDeputecUserAsEmployeeProfile?: boolean;
	};
	'resource.employee.createOrReplace': {
		Company: number;
		FirstName: string;
		LastName: string;
		DisplayName: string;
		OtherName?: string;
		Salutation?: string;
		MainAddress?: number;
		PostalAddress?: number;
		Contact: number;
		EmergencyAddress?: number;
		DateOfBirth?: string;
		Gender?: number;
		Pronouns?: number;
		CustomPronouns?: string;
		Photo?: number;
		UserId?: number;
		JobAppId?: number;
		Active: boolean;
		StartDate?: string;
		TerminationDate?: string;
		EmploymentEndDate?: string;
		EmploymentEndReason?: string;
		EmploymentEndSentiment?: string;
		EmploymentEndComment?: string;
		StressProfile?: number;
		Position?: string;
		HigherDuty?: boolean;
		Role: number;
		AllowAppraisal: boolean;
		HistoryId?: number;
		CustomFieldData?: number;
		OnboardingId?: string;
		ExternalLinkId?: string;
		User?: Record<string, DeputyJsonValue>;
		JobApp?: Record<string, DeputyJsonValue>;
		DirtyDeputecUserAsEmployeeProfile?: boolean;
	};
	'resource.employee.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employee.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employee.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employee.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employee.getFieldInfo': Record<string, never>;
	'resource.employee.list': Record<string, never>;
	'resource.employee.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employee.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employee.predict': {
		Company?: number;
		FirstName?: string;
		LastName?: string;
		DisplayName?: string;
		OtherName?: string;
		Salutation?: string;
		MainAddress?: number;
		PostalAddress?: number;
		Contact?: number;
		EmergencyAddress?: number;
		DateOfBirth?: string;
		Gender?: number;
		Pronouns?: number;
		CustomPronouns?: string;
		Photo?: number;
		UserId?: number;
		JobAppId?: number;
		Active?: boolean;
		StartDate?: string;
		TerminationDate?: string;
		EmploymentEndDate?: string;
		EmploymentEndReason?: string;
		EmploymentEndSentiment?: string;
		EmploymentEndComment?: string;
		StressProfile?: number;
		Position?: string;
		HigherDuty?: boolean;
		Role?: number;
		AllowAppraisal?: boolean;
		HistoryId?: number;
		CustomFieldData?: number;
		OnboardingId?: string;
		ExternalLinkId?: string;
		User?: Record<string, DeputyJsonValue>;
		JobApp?: Record<string, DeputyJsonValue>;
		DirtyDeputecUserAsEmployeeProfile?: boolean;
	};
	'resource.employee.replace': {
		/** Numeric id of the resource */
		id: number;
		Company?: number;
		FirstName?: string;
		LastName?: string;
		DisplayName?: string;
		OtherName?: string;
		Salutation?: string;
		MainAddress?: number;
		PostalAddress?: number;
		Contact?: number;
		EmergencyAddress?: number;
		DateOfBirth?: string;
		Gender?: number;
		Pronouns?: number;
		CustomPronouns?: string;
		Photo?: number;
		UserId?: number;
		JobAppId?: number;
		Active?: boolean;
		StartDate?: string;
		TerminationDate?: string;
		EmploymentEndDate?: string;
		EmploymentEndReason?: string;
		EmploymentEndSentiment?: string;
		EmploymentEndComment?: string;
		StressProfile?: number;
		Position?: string;
		HigherDuty?: boolean;
		Role?: number;
		AllowAppraisal?: boolean;
		HistoryId?: number;
		CustomFieldData?: number;
		OnboardingId?: string;
		ExternalLinkId?: string;
		User?: Record<string, DeputyJsonValue>;
		JobApp?: Record<string, DeputyJsonValue>;
		DirtyDeputecUserAsEmployeeProfile?: boolean;
	};
	'resource.employee.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employee.update': {
		/** Numeric id of the resource */
		id: number;
		Company?: number;
		FirstName?: string;
		LastName?: string;
		DisplayName?: string;
		OtherName?: string;
		Salutation?: string;
		MainAddress?: number;
		PostalAddress?: number;
		Contact?: number;
		EmergencyAddress?: number;
		DateOfBirth?: string;
		Gender?: number;
		Pronouns?: number;
		CustomPronouns?: string;
		Photo?: number;
		UserId?: number;
		JobAppId?: number;
		Active?: boolean;
		StartDate?: string;
		TerminationDate?: string;
		EmploymentEndDate?: string;
		EmploymentEndReason?: string;
		EmploymentEndSentiment?: string;
		EmploymentEndComment?: string;
		StressProfile?: number;
		Position?: string;
		HigherDuty?: boolean;
		Role?: number;
		AllowAppraisal?: boolean;
		HistoryId?: number;
		CustomFieldData?: number;
		OnboardingId?: string;
		ExternalLinkId?: string;
		User?: Record<string, DeputyJsonValue>;
		JobApp?: Record<string, DeputyJsonValue>;
		DirtyDeputecUserAsEmployeeProfile?: boolean;
	};
	'resource.employeeAgreement.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeAgreement.bulkUpsert': {
		records: Array<DeputyEmployeeAgreementBulkRecordInput>;
	};
	'resource.employeeAgreement.create': {
		EmployeeId: number;
		PayPoint: number;
		EmpType: number;
		CompanyName?: string;
		Active: boolean;
		StartDate: string;
		EndDate?: string;
		EffectiveDate?: string;
		Contract?: number;
		SalaryPayRule?: number;
		ContractFile?: number;
		PayrollId?: string;
		PayPeriod: number;
		PayCalendarId?: number;
		HistoryId?: number;
		BaseRate?: number;
		LevelId?: number;
		AnnualSalary?: number;
		JuniorRateId?: number;
		Employee?: Record<string, DeputyJsonValue>;
		PayCalendar?: Record<string, DeputyJsonValue>;
		Level?: Record<string, DeputyJsonValue>;
		JuniorRate?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeAgreement.createOrReplace': {
		EmployeeId: number;
		PayPoint: number;
		EmpType: number;
		CompanyName?: string;
		Active: boolean;
		StartDate: string;
		EndDate?: string;
		EffectiveDate?: string;
		Contract?: number;
		SalaryPayRule?: number;
		ContractFile?: number;
		PayrollId?: string;
		PayPeriod: number;
		PayCalendarId?: number;
		HistoryId?: number;
		BaseRate?: number;
		LevelId?: number;
		AnnualSalary?: number;
		JuniorRateId?: number;
		Employee?: Record<string, DeputyJsonValue>;
		PayCalendar?: Record<string, DeputyJsonValue>;
		Level?: Record<string, DeputyJsonValue>;
		JuniorRate?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeAgreement.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreement.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeAgreement.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreement.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeAgreement.getFieldInfo': Record<string, never>;
	'resource.employeeAgreement.list': Record<string, never>;
	'resource.employeeAgreement.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreement.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreement.predict': {
		EmployeeId?: number;
		PayPoint?: number;
		EmpType?: number;
		CompanyName?: string;
		Active?: boolean;
		StartDate?: string;
		EndDate?: string;
		EffectiveDate?: string;
		Contract?: number;
		SalaryPayRule?: number;
		ContractFile?: number;
		PayrollId?: string;
		PayPeriod?: number;
		PayCalendarId?: number;
		HistoryId?: number;
		BaseRate?: number;
		LevelId?: number;
		AnnualSalary?: number;
		JuniorRateId?: number;
		Employee?: Record<string, DeputyJsonValue>;
		PayCalendar?: Record<string, DeputyJsonValue>;
		Level?: Record<string, DeputyJsonValue>;
		JuniorRate?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeAgreement.replace': {
		/** Numeric id of the resource */
		id: number;
		EmployeeId?: number;
		PayPoint?: number;
		EmpType?: number;
		CompanyName?: string;
		Active?: boolean;
		StartDate?: string;
		EndDate?: string;
		EffectiveDate?: string;
		Contract?: number;
		SalaryPayRule?: number;
		ContractFile?: number;
		PayrollId?: string;
		PayPeriod?: number;
		PayCalendarId?: number;
		HistoryId?: number;
		BaseRate?: number;
		LevelId?: number;
		AnnualSalary?: number;
		JuniorRateId?: number;
		Employee?: Record<string, DeputyJsonValue>;
		PayCalendar?: Record<string, DeputyJsonValue>;
		Level?: Record<string, DeputyJsonValue>;
		JuniorRate?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeAgreement.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeAgreement.update': {
		/** Numeric id of the resource */
		id: number;
		EmployeeId?: number;
		PayPoint?: number;
		EmpType?: number;
		CompanyName?: string;
		Active?: boolean;
		StartDate?: string;
		EndDate?: string;
		EffectiveDate?: string;
		Contract?: number;
		SalaryPayRule?: number;
		ContractFile?: number;
		PayrollId?: string;
		PayPeriod?: number;
		PayCalendarId?: number;
		HistoryId?: number;
		BaseRate?: number;
		LevelId?: number;
		AnnualSalary?: number;
		JuniorRateId?: number;
		Employee?: Record<string, DeputyJsonValue>;
		PayCalendar?: Record<string, DeputyJsonValue>;
		Level?: Record<string, DeputyJsonValue>;
		JuniorRate?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeAgreementAreaRate.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeAgreementAreaRate.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeAgreementAreaRate.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreementAreaRate.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeAgreementAreaRate.getFieldInfo': Record<string, never>;
	'resource.employeeAgreementAreaRate.list': Record<string, never>;
	'resource.employeeAgreementAreaRate.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreementAreaRate.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreementAreaRate.predict': {
		EmployeeAgreementId?: number;
		OperationalUnitId?: number;
		ContractId?: number;
		BaseRate?: number;
		LevelId?: number;
		JuniorRateId?: number;
		EmployeeAgreement?: Record<string, DeputyJsonValue>;
		OperationalUnit?: Record<string, DeputyJsonValue>;
		Contract?: Record<string, DeputyJsonValue>;
		Level?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeAgreementAreaRate.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeAgreementHistory.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeAgreementHistory.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeAgreementHistory.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreementHistory.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeAgreementHistory.getFieldInfo': Record<string, never>;
	'resource.employeeAgreementHistory.list': Record<string, never>;
	'resource.employeeAgreementHistory.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreementHistory.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAgreementHistory.predict': {
		AgreementId?: number;
		PayPoint?: number;
		EmpType?: number;
		CompanyName?: string;
		Active?: boolean;
		StartDate?: string;
		EffectiveDate?: string;
		Contract?: number;
		SalaryPayRule?: number;
		ContractFile?: number;
		PayrollId?: string;
		PayPeriod?: number;
		BaseRate?: number;
		LevelId?: number;
		AnnualSalary?: number;
		JuniorRateId?: number;
	};
	'resource.employeeAgreementHistory.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeAppraisal.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeAppraisal.bulkUpsert': {
		records: Array<DeputyEmployeeAppraisalBulkRecordInput>;
	};
	'resource.employeeAppraisal.create': {
		Employee: number;
		DayTimestamp: number;
		Date: string;
		Mark01: number;
		Mark02: number;
		Mark03: number;
		Mark04: number;
		Mark05: number;
	};
	'resource.employeeAppraisal.createOrReplace': {
		Employee: number;
		DayTimestamp: number;
		Date: string;
		Mark01: number;
		Mark02: number;
		Mark03: number;
		Mark04: number;
		Mark05: number;
	};
	'resource.employeeAppraisal.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAppraisal.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeAppraisal.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAppraisal.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeAppraisal.getFieldInfo': Record<string, never>;
	'resource.employeeAppraisal.list': Record<string, never>;
	'resource.employeeAppraisal.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAppraisal.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAppraisal.predict': {
		Employee?: number;
		DayTimestamp?: number;
		Date?: string;
		Mark01?: number;
		Mark02?: number;
		Mark03?: number;
		Mark04?: number;
		Mark05?: number;
	};
	'resource.employeeAppraisal.replace': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		DayTimestamp?: number;
		Date?: string;
		Mark01?: number;
		Mark02?: number;
		Mark03?: number;
		Mark04?: number;
		Mark05?: number;
	};
	'resource.employeeAppraisal.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeAppraisal.update': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		DayTimestamp?: number;
		Date?: string;
		Mark01?: number;
		Mark02?: number;
		Mark03?: number;
		Mark04?: number;
		Mark05?: number;
	};
	'resource.employeeAvailability.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeAvailability.bulkUpsert': {
		records: Array<DeputyEmployeeAvailabilityBulkRecordInput>;
	};
	'resource.employeeAvailability.create': {
		Employee: number;
		Type: number;
		MaxDateRecurringGenerated?: string;
		StartTime?: number;
		EndTime?: number;
		Date?: string;
		Comment?: string;
		Schedule: number;
	};
	'resource.employeeAvailability.createOrReplace': {
		Employee: number;
		Type: number;
		MaxDateRecurringGenerated?: string;
		StartTime?: number;
		EndTime?: number;
		Date?: string;
		Comment?: string;
		Schedule: number;
	};
	'resource.employeeAvailability.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAvailability.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeAvailability.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAvailability.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeAvailability.getFieldInfo': Record<string, never>;
	'resource.employeeAvailability.list': Record<string, never>;
	'resource.employeeAvailability.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAvailability.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeAvailability.predict': {
		Employee?: number;
		Type?: number;
		MaxDateRecurringGenerated?: string;
		StartTime?: number;
		EndTime?: number;
		Date?: string;
		Comment?: string;
		Schedule?: number;
	};
	'resource.employeeAvailability.replace': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		Type?: number;
		MaxDateRecurringGenerated?: string;
		StartTime?: number;
		EndTime?: number;
		Date?: string;
		Comment?: string;
		Schedule?: number;
	};
	'resource.employeeAvailability.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeAvailability.update': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		Type?: number;
		MaxDateRecurringGenerated?: string;
		StartTime?: number;
		EndTime?: number;
		Date?: string;
		Comment?: string;
		Schedule?: number;
	};
	'resource.employeeContractedHours.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeContractedHours.bulkUpsert': {
		records: Array<DeputyEmployeeContractedHoursBulkRecordInput>;
	};
	'resource.employeeContractedHours.create': {
		EmployeeId: number;
		StartDate: string;
		EndDate?: string;
		IsTemplate: boolean;
		TemplateName?: string;
		ConfirmationType?: number;
		ConfirmationId?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeContractedHours.createOrReplace': {
		EmployeeId: number;
		StartDate: string;
		EndDate?: string;
		IsTemplate: boolean;
		TemplateName?: string;
		ConfirmationType?: number;
		ConfirmationId?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeContractedHours.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeContractedHours.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeContractedHours.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeContractedHours.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeContractedHours.getFieldInfo': Record<string, never>;
	'resource.employeeContractedHours.list': Record<string, never>;
	'resource.employeeContractedHours.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeContractedHours.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeContractedHours.predict': {
		EmployeeId?: number;
		StartDate?: string;
		EndDate?: string;
		IsTemplate?: boolean;
		TemplateName?: string;
		ConfirmationType?: number;
		ConfirmationId?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeContractedHours.replace': {
		/** Numeric id of the resource */
		id: number;
		EmployeeId?: number;
		StartDate?: string;
		EndDate?: string;
		IsTemplate?: boolean;
		TemplateName?: string;
		ConfirmationType?: number;
		ConfirmationId?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeContractedHours.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeContractedHours.update': {
		/** Numeric id of the resource */
		id: number;
		EmployeeId?: number;
		StartDate?: string;
		EndDate?: string;
		IsTemplate?: boolean;
		TemplateName?: string;
		ConfirmationType?: number;
		ConfirmationId?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeContractedHoursShift.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeContractedHoursShift.bulkUpsert': {
		records: Array<DeputyEmployeeContractedHoursShiftBulkRecordInput>;
	};
	'resource.employeeContractedHoursShift.create': {
		EmployeeContractedHoursId: number;
		CompanyId: number;
		OperationalUnitId?: number;
		DayOfWeek: number;
		SortOrder: number;
		StartTime: string;
		EndTime: string;
		Mealbreak?: string;
		ShiftType?: number;
		EmployeeContractedHours?: Record<string, DeputyJsonValue>;
		Company?: Record<string, DeputyJsonValue>;
		OperationalUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeContractedHoursShift.createOrReplace': {
		EmployeeContractedHoursId: number;
		CompanyId: number;
		OperationalUnitId?: number;
		DayOfWeek: number;
		SortOrder: number;
		StartTime: string;
		EndTime: string;
		Mealbreak?: string;
		ShiftType?: number;
		EmployeeContractedHours?: Record<string, DeputyJsonValue>;
		Company?: Record<string, DeputyJsonValue>;
		OperationalUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeContractedHoursShift.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeContractedHoursShift.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeContractedHoursShift.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeContractedHoursShift.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeContractedHoursShift.getFieldInfo': Record<string, never>;
	'resource.employeeContractedHoursShift.list': Record<string, never>;
	'resource.employeeContractedHoursShift.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeContractedHoursShift.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeContractedHoursShift.predict': {
		EmployeeContractedHoursId?: number;
		CompanyId?: number;
		OperationalUnitId?: number;
		DayOfWeek?: number;
		SortOrder?: number;
		StartTime?: string;
		EndTime?: string;
		Mealbreak?: string;
		ShiftType?: number;
		EmployeeContractedHours?: Record<string, DeputyJsonValue>;
		Company?: Record<string, DeputyJsonValue>;
		OperationalUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeContractedHoursShift.replace': {
		/** Numeric id of the resource */
		id: number;
		EmployeeContractedHoursId?: number;
		CompanyId?: number;
		OperationalUnitId?: number;
		DayOfWeek?: number;
		SortOrder?: number;
		StartTime?: string;
		EndTime?: string;
		Mealbreak?: string;
		ShiftType?: number;
		EmployeeContractedHours?: Record<string, DeputyJsonValue>;
		Company?: Record<string, DeputyJsonValue>;
		OperationalUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeContractedHoursShift.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeContractedHoursShift.update': {
		/** Numeric id of the resource */
		id: number;
		EmployeeContractedHoursId?: number;
		CompanyId?: number;
		OperationalUnitId?: number;
		DayOfWeek?: number;
		SortOrder?: number;
		StartTime?: string;
		EndTime?: string;
		Mealbreak?: string;
		ShiftType?: number;
		EmployeeContractedHours?: Record<string, DeputyJsonValue>;
		Company?: Record<string, DeputyJsonValue>;
		OperationalUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeHistory.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeHistory.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeHistory.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeHistory.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeHistory.getFieldInfo': Record<string, never>;
	'resource.employeeHistory.list': Record<string, never>;
	'resource.employeeHistory.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeHistory.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeHistory.predict': {
		Company?: number;
		FirstName?: string;
		LastName?: string;
		DisplayName?: string;
		OtherName?: string;
		Salutation?: string;
		MainAddress?: number;
		PostalAddress?: number;
		EmergencyAddress?: number;
		DateOfBirth?: string;
		Gender?: number;
		Photo?: number;
		JobAppId?: number;
		Active?: boolean;
		StartDate?: string;
		TerminationDate?: string;
		Position?: string;
		Role?: number;
		EmployeeId?: number;
		ExternalLinkId?: string;
	};
	'resource.employeeHistory.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeePaycycle.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeePaycycle.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeePaycycle.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeePaycycle.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeePaycycle.getFieldInfo': Record<string, never>;
	'resource.employeePaycycle.list': Record<string, never>;
	'resource.employeePaycycle.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeePaycycle.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeePaycycle.predict': {
		EmployeeId?: number;
		EmployeeAgreementId?: number;
		PeriodId?: number;
		RecommendedLoadings?: boolean;
		Timesheets?: number;
		TimesheetsTimeApproved?: number;
		TimesheetsPayApproved?: number;
		PaycycleRules?: number;
		PaycycleRulesApproved?: number;
		Exported?: boolean;
		ExportId?: number;
		Paid?: boolean;
		TimeTotal?: number;
		CostTotal?: number;
		EmployeeAgreementHistoryId?: number;
		Employee?: Record<string, DeputyJsonValue>;
		EmployeeAgreement?: Record<string, DeputyJsonValue>;
		Period?: Record<string, DeputyJsonValue>;
	};
	'resource.employeePaycycle.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeePaycycleReturn.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeePaycycleReturn.bulkUpsert': {
		records: Array<DeputyEmployeePaycycleReturnBulkRecordInput>;
	};
	'resource.employeePaycycleReturn.create': {
		PaycycleId: number;
		PayRule: number;
		Approved: boolean;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		Paycycle?: Record<string, DeputyJsonValue>;
	};
	'resource.employeePaycycleReturn.createOrReplace': {
		PaycycleId: number;
		PayRule: number;
		Approved: boolean;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		Paycycle?: Record<string, DeputyJsonValue>;
	};
	'resource.employeePaycycleReturn.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeePaycycleReturn.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeePaycycleReturn.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeePaycycleReturn.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeePaycycleReturn.getFieldInfo': Record<string, never>;
	'resource.employeePaycycleReturn.list': Record<string, never>;
	'resource.employeePaycycleReturn.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeePaycycleReturn.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeePaycycleReturn.predict': {
		PaycycleId?: number;
		PayRule?: number;
		Approved?: boolean;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		Paycycle?: Record<string, DeputyJsonValue>;
	};
	'resource.employeePaycycleReturn.replace': {
		/** Numeric id of the resource */
		id: number;
		PaycycleId?: number;
		PayRule?: number;
		Approved?: boolean;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		Paycycle?: Record<string, DeputyJsonValue>;
	};
	'resource.employeePaycycleReturn.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeePaycycleReturn.update': {
		/** Numeric id of the resource */
		id: number;
		PaycycleId?: number;
		PayRule?: number;
		Approved?: boolean;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		Paycycle?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeRole.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeRole.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeRole.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeRole.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeRole.getFieldInfo': Record<string, never>;
	'resource.employeeRole.list': Record<string, never>;
	'resource.employeeRole.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeRole.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeRole.predict': {
		Role?: string;
		Ranking?: number;
		ReportTo?: number;
		Permissions?: string;
		Require2fa?: boolean;
	};
	'resource.employeeRole.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeSalaryOpunitCosting.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeSalaryOpunitCosting.bulkUpsert': {
		records: Array<DeputyEmployeeSalaryOpunitCostingBulkRecordInput>;
	};
	'resource.employeeSalaryOpunitCosting.create': {
		Employee: number;
		EmployeeAgreement: number;
		AgreementHistory: number;
		DayTimestamp: number;
		Date: string;
		OpUnit: number;
		Cost: number;
		Final: boolean;
	};
	'resource.employeeSalaryOpunitCosting.createOrReplace': {
		Employee: number;
		EmployeeAgreement: number;
		AgreementHistory: number;
		DayTimestamp: number;
		Date: string;
		OpUnit: number;
		Cost: number;
		Final: boolean;
	};
	'resource.employeeSalaryOpunitCosting.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeSalaryOpunitCosting.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeSalaryOpunitCosting.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeSalaryOpunitCosting.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeSalaryOpunitCosting.getFieldInfo': Record<string, never>;
	'resource.employeeSalaryOpunitCosting.list': Record<string, never>;
	'resource.employeeSalaryOpunitCosting.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeSalaryOpunitCosting.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeSalaryOpunitCosting.predict': {
		Employee?: number;
		EmployeeAgreement?: number;
		AgreementHistory?: number;
		DayTimestamp?: number;
		Date?: string;
		OpUnit?: number;
		Cost?: number;
		Final?: boolean;
	};
	'resource.employeeSalaryOpunitCosting.replace': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		EmployeeAgreement?: number;
		AgreementHistory?: number;
		DayTimestamp?: number;
		Date?: string;
		OpUnit?: number;
		Cost?: number;
		Final?: boolean;
	};
	'resource.employeeSalaryOpunitCosting.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeSalaryOpunitCosting.update': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		EmployeeAgreement?: number;
		AgreementHistory?: number;
		DayTimestamp?: number;
		Date?: string;
		OpUnit?: number;
		Cost?: number;
		Final?: boolean;
	};
	'resource.employeeWorkplace.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employeeWorkplace.bulkUpsert': {
		records: Array<DeputyEmployeeWorkplaceBulkRecordInput>;
	};
	'resource.employeeWorkplace.create': {
		EmployeeId: number;
		Company: number;
		SortOrder: number;
		Agreement1?: number;
		Agreement2?: number;
		Agreement3?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeWorkplace.createOrReplace': {
		EmployeeId: number;
		Company: number;
		SortOrder: number;
		Agreement1?: number;
		Agreement2?: number;
		Agreement3?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeWorkplace.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeWorkplace.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employeeWorkplace.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeWorkplace.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employeeWorkplace.getFieldInfo': Record<string, never>;
	'resource.employeeWorkplace.list': Record<string, never>;
	'resource.employeeWorkplace.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeWorkplace.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employeeWorkplace.predict': {
		EmployeeId?: number;
		Company?: number;
		SortOrder?: number;
		Agreement1?: number;
		Agreement2?: number;
		Agreement3?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeWorkplace.replace': {
		/** Numeric id of the resource */
		id: number;
		EmployeeId?: number;
		Company?: number;
		SortOrder?: number;
		Agreement1?: number;
		Agreement2?: number;
		Agreement3?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employeeWorkplace.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employeeWorkplace.update': {
		/** Numeric id of the resource */
		id: number;
		EmployeeId?: number;
		Company?: number;
		SortOrder?: number;
		Agreement1?: number;
		Agreement2?: number;
		Agreement3?: number;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentCondition.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employmentCondition.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employmentCondition.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentCondition.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employmentCondition.getFieldInfo': Record<string, never>;
	'resource.employmentCondition.list': Record<string, never>;
	'resource.employmentCondition.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentCondition.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentCondition.predict': {
		Name?: string;
		Description?: string;
		AwardLevel?: string;
		EmploymentBasis?: number;
		EmploymentCategory?: number;
		EmploymentPeriod?: number;
		EmploymentStatus?: number;
		ProbationaryPeriod?: number;
		WorkingDaysPerPeriod?: number;
		UsualStartTime?: string;
		UsualFinishTime?: string;
		UsualMealbreak?: string;
		AvgHoursPerDay?: number;
		MinHoursPerDay?: number;
		MinHoursForLeave?: number;
	};
	'resource.employmentCondition.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employmentContract.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employmentContract.bulkUpsert': {
		records: Array<DeputyEmploymentContractBulkRecordInput>;
	};
	'resource.employmentContract.create': {
		Code?: string;
		Name: string;
		Description?: string;
		EmploymentBasis: number;
		EmploymentCategory: number;
		EmploymentStatus: number;
		EmploymentCondition?: number;
		BasePayRule: number;
		StressProfile?: number;
		StartDate?: string;
		EndDate?: string;
		PeriodType: number;
		File?: number;
		StrictLeaveApproval?: boolean;
		Award?: string;
		EmploymentSubType?: string;
		AwardStartDate?: string;
		PpId?: string;
		CountryId?: number;
		Country?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContract.createOrReplace': {
		Code?: string;
		Name: string;
		Description?: string;
		EmploymentBasis: number;
		EmploymentCategory: number;
		EmploymentStatus: number;
		EmploymentCondition?: number;
		BasePayRule: number;
		StressProfile?: number;
		StartDate?: string;
		EndDate?: string;
		PeriodType: number;
		File?: number;
		StrictLeaveApproval?: boolean;
		Award?: string;
		EmploymentSubType?: string;
		AwardStartDate?: string;
		PpId?: string;
		CountryId?: number;
		Country?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContract.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContract.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employmentContract.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContract.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employmentContract.getFieldInfo': Record<string, never>;
	'resource.employmentContract.list': Record<string, never>;
	'resource.employmentContract.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContract.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContract.predict': {
		Code?: string;
		Name?: string;
		Description?: string;
		EmploymentBasis?: number;
		EmploymentCategory?: number;
		EmploymentStatus?: number;
		EmploymentCondition?: number;
		BasePayRule?: number;
		StressProfile?: number;
		StartDate?: string;
		EndDate?: string;
		PeriodType?: number;
		File?: number;
		StrictLeaveApproval?: boolean;
		Award?: string;
		EmploymentSubType?: string;
		AwardStartDate?: string;
		PpId?: string;
		CountryId?: number;
		Country?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContract.replace': {
		/** Numeric id of the resource */
		id: number;
		Code?: string;
		Name?: string;
		Description?: string;
		EmploymentBasis?: number;
		EmploymentCategory?: number;
		EmploymentStatus?: number;
		EmploymentCondition?: number;
		BasePayRule?: number;
		StressProfile?: number;
		StartDate?: string;
		EndDate?: string;
		PeriodType?: number;
		File?: number;
		StrictLeaveApproval?: boolean;
		Award?: string;
		EmploymentSubType?: string;
		AwardStartDate?: string;
		PpId?: string;
		CountryId?: number;
		Country?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContract.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employmentContract.update': {
		/** Numeric id of the resource */
		id: number;
		Code?: string;
		Name?: string;
		Description?: string;
		EmploymentBasis?: number;
		EmploymentCategory?: number;
		EmploymentStatus?: number;
		EmploymentCondition?: number;
		BasePayRule?: number;
		StressProfile?: number;
		StartDate?: string;
		EndDate?: string;
		PeriodType?: number;
		File?: number;
		StrictLeaveApproval?: boolean;
		Award?: string;
		EmploymentSubType?: string;
		AwardStartDate?: string;
		PpId?: string;
		CountryId?: number;
		Country?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContractConfig.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employmentContractConfig.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employmentContractConfig.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContractConfig.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employmentContractConfig.getFieldInfo': Record<string, never>;
	'resource.employmentContractConfig.list': Record<string, never>;
	'resource.employmentContractConfig.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContractConfig.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContractConfig.predict': {
		ContractId?: number;
		Category?: number;
		Status?: number;
		Subcategory?: number;
		Contract?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContractConfig.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employmentContractLeaveRules.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.employmentContractLeaveRules.bulkUpsert': {
		records: Array<DeputyEmploymentContractLeaveRulesBulkRecordInput>;
	};
	'resource.employmentContractLeaveRules.create': {
		ContractId: number;
		LeaveRuleId: number;
		BasePayRule?: number;
		LoadingPayRule1?: number;
		LoadingPayRule2?: number;
		LoadingPayRule3?: number;
		Contract?: Record<string, DeputyJsonValue>;
		LeaveRule?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContractLeaveRules.createOrReplace': {
		ContractId: number;
		LeaveRuleId: number;
		BasePayRule?: number;
		LoadingPayRule1?: number;
		LoadingPayRule2?: number;
		LoadingPayRule3?: number;
		Contract?: Record<string, DeputyJsonValue>;
		LeaveRule?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContractLeaveRules.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContractLeaveRules.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.employmentContractLeaveRules.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContractLeaveRules.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.employmentContractLeaveRules.getFieldInfo': Record<string, never>;
	'resource.employmentContractLeaveRules.list': Record<string, never>;
	'resource.employmentContractLeaveRules.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContractLeaveRules.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.employmentContractLeaveRules.predict': {
		ContractId?: number;
		LeaveRuleId?: number;
		BasePayRule?: number;
		LoadingPayRule1?: number;
		LoadingPayRule2?: number;
		LoadingPayRule3?: number;
		Contract?: Record<string, DeputyJsonValue>;
		LeaveRule?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContractLeaveRules.replace': {
		/** Numeric id of the resource */
		id: number;
		ContractId?: number;
		LeaveRuleId?: number;
		BasePayRule?: number;
		LoadingPayRule1?: number;
		LoadingPayRule2?: number;
		LoadingPayRule3?: number;
		Contract?: Record<string, DeputyJsonValue>;
		LeaveRule?: Record<string, DeputyJsonValue>;
	};
	'resource.employmentContractLeaveRules.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.employmentContractLeaveRules.update': {
		/** Numeric id of the resource */
		id: number;
		ContractId?: number;
		LeaveRuleId?: number;
		BasePayRule?: number;
		LoadingPayRule1?: number;
		LoadingPayRule2?: number;
		LoadingPayRule3?: number;
		Contract?: Record<string, DeputyJsonValue>;
		LeaveRule?: Record<string, DeputyJsonValue>;
	};
	'resource.event.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.event.bulkUpsert': {
		records: Array<DeputyEventBulkRecordInput>;
	};
	'resource.event.create': {
		Title?: string;
		Schedule: number;
		Colour?: string;
		ShowOnRoster: boolean;
		AddToBudget?: number;
		BlockTimeOff?: boolean;
	};
	'resource.event.createOrReplace': {
		Title?: string;
		Schedule: number;
		Colour?: string;
		ShowOnRoster: boolean;
		AddToBudget?: number;
		BlockTimeOff?: boolean;
	};
	'resource.event.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.event.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.event.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.event.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.event.getFieldInfo': Record<string, never>;
	'resource.event.list': Record<string, never>;
	'resource.event.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.event.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.event.predict': {
		Title?: string;
		Schedule?: number;
		Colour?: string;
		ShowOnRoster?: boolean;
		AddToBudget?: number;
		BlockTimeOff?: boolean;
	};
	'resource.event.replace': {
		/** Numeric id of the resource */
		id: number;
		Title?: string;
		Schedule?: number;
		Colour?: string;
		ShowOnRoster?: boolean;
		AddToBudget?: number;
		BlockTimeOff?: boolean;
	};
	'resource.event.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.event.update': {
		/** Numeric id of the resource */
		id: number;
		Title?: string;
		Schedule?: number;
		Colour?: string;
		ShowOnRoster?: boolean;
		AddToBudget?: number;
		BlockTimeOff?: boolean;
	};
	'resource.geo.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.geo.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.geo.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.geo.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.geo.getFieldInfo': Record<string, never>;
	'resource.geo.list': Record<string, never>;
	'resource.geo.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.geo.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.geo.predict': {
		Orm?: string;
		RecId?: number;
		/** The live API answers a number; the reference gives a string. */
		Longitude?: number | string;
		/** The live API answers a number; the reference gives a string. */
		Latitude?: number | string;
		Accuracy?: number;
		No?: string;
		Street?: string;
		Suburb?: string;
		State?: string;
		Postcode?: string;
		Country?: number;
		Action?: string;
	};
	'resource.geo.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.journal.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.journal.bulkUpsert': {
		records: Array<DeputyJournalBulkRecordInput>;
	};
	'resource.journal.create': {
		Date: string;
		EmployeeId?: number;
		Comment: string;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.journal.createOrReplace': {
		Date: string;
		EmployeeId?: number;
		Comment: string;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.journal.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.journal.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.journal.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.journal.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.journal.getFieldInfo': Record<string, never>;
	'resource.journal.list': Record<string, never>;
	'resource.journal.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.journal.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.journal.predict': {
		Date?: string;
		EmployeeId?: number;
		Comment?: string;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.journal.replace': {
		/** Numeric id of the resource */
		id: number;
		Date?: string;
		EmployeeId?: number;
		Comment?: string;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.journal.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.journal.update': {
		/** Numeric id of the resource */
		id: number;
		Date?: string;
		EmployeeId?: number;
		Comment?: string;
		Employee?: Record<string, DeputyJsonValue>;
	};
	'resource.kiosk.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.kiosk.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.kiosk.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.kiosk.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.kiosk.getFieldInfo': Record<string, never>;
	'resource.kiosk.list': Record<string, never>;
	'resource.kiosk.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.kiosk.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.kiosk.predict': {
		Name?: string;
		InstallationId?: string;
		Company?: number;
		ConnectionMode?: number;
		SubnetRestriction?: string;
		AuthenticationMode?: number;
		UseBiometric?: boolean;
		LastActivity?: string;
		IpAddress?: string;
		EnableMultiLocations?: boolean;
	};
	'resource.kiosk.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.leave.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.leave.bulkUpsert': {
		records: Array<DeputyLeaveBulkRecordInput>;
	};
	'resource.leave.create': {
		Employee: number;
		EmployeeHistory: number;
		Company: number;
		LeaveRule?: number;
		Start: number;
		DateStart?: string;
		End: number;
		DateEnd?: string;
		Days?: number;
		ApproverTime?: number;
		ApproverPay?: number;
		Comment?: string;
		Status: number;
		ApprovalComment?: string;
		TotalHours?: number;
		ExternalId?: string;
		AllDay: boolean;
	};
	'resource.leave.createOrReplace': {
		Employee: number;
		EmployeeHistory: number;
		Company: number;
		LeaveRule?: number;
		Start: number;
		DateStart?: string;
		End: number;
		DateEnd?: string;
		Days?: number;
		ApproverTime?: number;
		ApproverPay?: number;
		Comment?: string;
		Status: number;
		ApprovalComment?: string;
		TotalHours?: number;
		ExternalId?: string;
		AllDay: boolean;
	};
	'resource.leave.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leave.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.leave.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leave.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.leave.getFieldInfo': Record<string, never>;
	'resource.leave.list': Record<string, never>;
	'resource.leave.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leave.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leave.predict': {
		Employee?: number;
		EmployeeHistory?: number;
		Company?: number;
		LeaveRule?: number;
		Start?: number;
		DateStart?: string;
		End?: number;
		DateEnd?: string;
		Days?: number;
		ApproverTime?: number;
		ApproverPay?: number;
		Comment?: string;
		Status?: number;
		ApprovalComment?: string;
		TotalHours?: number;
		ExternalId?: string;
		AllDay?: boolean;
	};
	'resource.leave.replace': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		EmployeeHistory?: number;
		Company?: number;
		LeaveRule?: number;
		Start?: number;
		DateStart?: string;
		End?: number;
		DateEnd?: string;
		Days?: number;
		ApproverTime?: number;
		ApproverPay?: number;
		Comment?: string;
		Status?: number;
		ApprovalComment?: string;
		TotalHours?: number;
		ExternalId?: string;
		AllDay?: boolean;
	};
	'resource.leave.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.leave.update': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		EmployeeHistory?: number;
		Company?: number;
		LeaveRule?: number;
		Start?: number;
		DateStart?: string;
		End?: number;
		DateEnd?: string;
		Days?: number;
		ApproverTime?: number;
		ApproverPay?: number;
		Comment?: string;
		Status?: number;
		ApprovalComment?: string;
		TotalHours?: number;
		ExternalId?: string;
		AllDay?: boolean;
	};
	'resource.leaveAccrual.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.leaveAccrual.bulkUpsert': {
		records: Array<DeputyLeaveAccrualBulkRecordInput>;
	};
	'resource.leaveAccrual.create': {
		Employee: number;
		EmployeeHistory?: number;
		TransactionDate: string;
		Type: number;
		LeaveRule: number;
		Hours: number;
		Days: number;
		Comment?: string;
		FkId?: number;
		BalanceCalculatedAt?: string;
	};
	'resource.leaveAccrual.createOrReplace': {
		Employee: number;
		EmployeeHistory?: number;
		TransactionDate: string;
		Type: number;
		LeaveRule: number;
		Hours: number;
		Days: number;
		Comment?: string;
		FkId?: number;
		BalanceCalculatedAt?: string;
	};
	'resource.leaveAccrual.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leaveAccrual.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.leaveAccrual.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leaveAccrual.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.leaveAccrual.getFieldInfo': Record<string, never>;
	'resource.leaveAccrual.list': Record<string, never>;
	'resource.leaveAccrual.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leaveAccrual.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leaveAccrual.predict': {
		Employee?: number;
		EmployeeHistory?: number;
		TransactionDate?: string;
		Type?: number;
		LeaveRule?: number;
		Hours?: number;
		Days?: number;
		Comment?: string;
		FkId?: number;
		BalanceCalculatedAt?: string;
	};
	'resource.leaveAccrual.replace': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		EmployeeHistory?: number;
		TransactionDate?: string;
		Type?: number;
		LeaveRule?: number;
		Hours?: number;
		Days?: number;
		Comment?: string;
		FkId?: number;
		BalanceCalculatedAt?: string;
	};
	'resource.leaveAccrual.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.leaveAccrual.update': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		EmployeeHistory?: number;
		TransactionDate?: string;
		Type?: number;
		LeaveRule?: number;
		Hours?: number;
		Days?: number;
		Comment?: string;
		FkId?: number;
		BalanceCalculatedAt?: string;
	};
	'resource.leavePayLine.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.leavePayLine.bulkUpsert': {
		records: Array<DeputyLeavePayLineBulkRecordInput>;
	};
	'resource.leavePayLine.create': {
		LeaveId: number;
		LeaveRule?: number;
		EmployeeAgreement?: number;
		Date: string;
		StartTime?: string;
		EndTime?: string;
		Hours: string;
		Comment: string;
		TimesheetId?: number;
		Cost?: number;
		RecalculateWithReferencePeriod?: boolean;
		Leave?: Record<string, DeputyJsonValue>;
		Timesheet?: Record<string, DeputyJsonValue>;
	};
	'resource.leavePayLine.createOrReplace': {
		LeaveId: number;
		LeaveRule?: number;
		EmployeeAgreement?: number;
		Date: string;
		StartTime?: string;
		EndTime?: string;
		Hours: string;
		Comment: string;
		TimesheetId?: number;
		Cost?: number;
		RecalculateWithReferencePeriod?: boolean;
		Leave?: Record<string, DeputyJsonValue>;
		Timesheet?: Record<string, DeputyJsonValue>;
	};
	'resource.leavePayLine.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leavePayLine.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.leavePayLine.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leavePayLine.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.leavePayLine.getFieldInfo': Record<string, never>;
	'resource.leavePayLine.list': Record<string, never>;
	'resource.leavePayLine.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leavePayLine.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leavePayLine.predict': {
		LeaveId?: number;
		LeaveRule?: number;
		EmployeeAgreement?: number;
		Date?: string;
		StartTime?: string;
		EndTime?: string;
		Hours?: string;
		Comment?: string;
		TimesheetId?: number;
		Cost?: number;
		RecalculateWithReferencePeriod?: boolean;
		Leave?: Record<string, DeputyJsonValue>;
		Timesheet?: Record<string, DeputyJsonValue>;
	};
	'resource.leavePayLine.replace': {
		/** Numeric id of the resource */
		id: number;
		LeaveId?: number;
		LeaveRule?: number;
		EmployeeAgreement?: number;
		Date?: string;
		StartTime?: string;
		EndTime?: string;
		Hours?: string;
		Comment?: string;
		TimesheetId?: number;
		Cost?: number;
		RecalculateWithReferencePeriod?: boolean;
		Leave?: Record<string, DeputyJsonValue>;
		Timesheet?: Record<string, DeputyJsonValue>;
	};
	'resource.leavePayLine.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.leavePayLine.update': {
		/** Numeric id of the resource */
		id: number;
		LeaveId?: number;
		LeaveRule?: number;
		EmployeeAgreement?: number;
		Date?: string;
		StartTime?: string;
		EndTime?: string;
		Hours?: string;
		Comment?: string;
		TimesheetId?: number;
		Cost?: number;
		RecalculateWithReferencePeriod?: boolean;
		Leave?: Record<string, DeputyJsonValue>;
		Timesheet?: Record<string, DeputyJsonValue>;
	};
	'resource.leaveRules.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.leaveRules.bulkUpsert': {
		records: Array<DeputyLeaveRulesBulkRecordInput>;
	};
	'resource.leaveRules.create': {
		SvcLeavePolicyId?: string;
		Name: string;
		Type: string;
		Description?: string;
		MaxAllowedAnnually?: number;
		PaidLeave?: boolean;
		AnnualRollOver?: boolean;
		Visible?: boolean;
		UnitType?: number;
		ResetType?: number;
		ResetSchedule?: number;
		ResetValue?: number;
		PayoutOnTermination?: boolean;
		EntitlementAfterMonth?: number;
		ExportType?: number;
		PayrollCategory?: string;
		CalcType?: number;
		Calc?: string;
		F00?: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
	};
	'resource.leaveRules.createOrReplace': {
		SvcLeavePolicyId?: string;
		Name: string;
		Type: string;
		Description?: string;
		MaxAllowedAnnually?: number;
		PaidLeave?: boolean;
		AnnualRollOver?: boolean;
		Visible?: boolean;
		UnitType?: number;
		ResetType?: number;
		ResetSchedule?: number;
		ResetValue?: number;
		PayoutOnTermination?: boolean;
		EntitlementAfterMonth?: number;
		ExportType?: number;
		PayrollCategory?: string;
		CalcType?: number;
		Calc?: string;
		F00?: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
	};
	'resource.leaveRules.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leaveRules.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.leaveRules.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leaveRules.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.leaveRules.getFieldInfo': Record<string, never>;
	'resource.leaveRules.list': Record<string, never>;
	'resource.leaveRules.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leaveRules.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.leaveRules.predict': {
		SvcLeavePolicyId?: string;
		Name?: string;
		Type?: string;
		Description?: string;
		MaxAllowedAnnually?: number;
		PaidLeave?: boolean;
		AnnualRollOver?: boolean;
		Visible?: boolean;
		UnitType?: number;
		ResetType?: number;
		ResetSchedule?: number;
		ResetValue?: number;
		PayoutOnTermination?: boolean;
		EntitlementAfterMonth?: number;
		ExportType?: number;
		PayrollCategory?: string;
		CalcType?: number;
		Calc?: string;
		F00?: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
	};
	'resource.leaveRules.replace': {
		/** Numeric id of the resource */
		id: number;
		SvcLeavePolicyId?: string;
		Name?: string;
		Type?: string;
		Description?: string;
		MaxAllowedAnnually?: number;
		PaidLeave?: boolean;
		AnnualRollOver?: boolean;
		Visible?: boolean;
		UnitType?: number;
		ResetType?: number;
		ResetSchedule?: number;
		ResetValue?: number;
		PayoutOnTermination?: boolean;
		EntitlementAfterMonth?: number;
		ExportType?: number;
		PayrollCategory?: string;
		CalcType?: number;
		Calc?: string;
		F00?: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
	};
	'resource.leaveRules.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.leaveRules.update': {
		/** Numeric id of the resource */
		id: number;
		SvcLeavePolicyId?: string;
		Name?: string;
		Type?: string;
		Description?: string;
		MaxAllowedAnnually?: number;
		PaidLeave?: boolean;
		AnnualRollOver?: boolean;
		Visible?: boolean;
		UnitType?: number;
		ResetType?: number;
		ResetSchedule?: number;
		ResetValue?: number;
		PayoutOnTermination?: boolean;
		EntitlementAfterMonth?: number;
		ExportType?: number;
		PayrollCategory?: string;
		CalcType?: number;
		Calc?: string;
		F00?: string;
		F01?: string;
		F02?: string;
		F03?: string;
		F04?: string;
		F05?: string;
		F06?: string;
		F07?: string;
		F08?: string;
		F09?: string;
	};
	'resource.memo.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.memo.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.memo.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.memo.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.memo.getFieldInfo': Record<string, never>;
	'resource.memo.list': Record<string, never>;
	'resource.memo.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.memo.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.memo.predict': {
		ShowFrom?: string;
		Active?: boolean;
		ShowTill?: string;
		Title?: string;
		Content?: string;
		Type?: number;
		File?: number;
		Url?: string;
		ConfirmText?: string;
		Keyword?: string;
		DisableComment?: boolean;
	};
	'resource.memo.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.operationalUnit.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.operationalUnit.bulkUpsert': {
		records: Array<DeputyOperationalUnitBulkRecordInput>;
	};
	'resource.operationalUnit.create': {
		Company: number;
		WorkType?: string;
		ParentOperationalUnit?: number;
		OperationalUnitName: string;
		Active?: boolean;
		PayrollExportName?: string;
		Address?: number;
		Contact?: number;
		RosterSortOrder?: number;
		ShowOnRoster: boolean;
		Colour?: string;
		RosterActiveHoursSchedule?: number;
		DailyRosterBudget?: number;
		OperationalUnitType?: number;
	};
	'resource.operationalUnit.createOrReplace': {
		Company: number;
		WorkType?: string;
		ParentOperationalUnit?: number;
		OperationalUnitName: string;
		Active?: boolean;
		PayrollExportName?: string;
		Address?: number;
		Contact?: number;
		RosterSortOrder?: number;
		ShowOnRoster: boolean;
		Colour?: string;
		RosterActiveHoursSchedule?: number;
		DailyRosterBudget?: number;
		OperationalUnitType?: number;
	};
	'resource.operationalUnit.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.operationalUnit.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.operationalUnit.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.operationalUnit.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.operationalUnit.getFieldInfo': Record<string, never>;
	'resource.operationalUnit.list': Record<string, never>;
	'resource.operationalUnit.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.operationalUnit.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.operationalUnit.predict': {
		Company?: number;
		WorkType?: string;
		ParentOperationalUnit?: number;
		OperationalUnitName?: string;
		Active?: boolean;
		PayrollExportName?: string;
		Address?: number;
		Contact?: number;
		RosterSortOrder?: number;
		ShowOnRoster?: boolean;
		Colour?: string;
		RosterActiveHoursSchedule?: number;
		DailyRosterBudget?: number;
		OperationalUnitType?: number;
	};
	'resource.operationalUnit.replace': {
		/** Numeric id of the resource */
		id: number;
		Company?: number;
		WorkType?: string;
		ParentOperationalUnit?: number;
		OperationalUnitName?: string;
		Active?: boolean;
		PayrollExportName?: string;
		Address?: number;
		Contact?: number;
		RosterSortOrder?: number;
		ShowOnRoster?: boolean;
		Colour?: string;
		RosterActiveHoursSchedule?: number;
		DailyRosterBudget?: number;
		OperationalUnitType?: number;
	};
	'resource.operationalUnit.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.operationalUnit.update': {
		/** Numeric id of the resource */
		id: number;
		Company?: number;
		WorkType?: string;
		ParentOperationalUnit?: number;
		OperationalUnitName?: string;
		Active?: boolean;
		PayrollExportName?: string;
		Address?: number;
		Contact?: number;
		RosterSortOrder?: number;
		ShowOnRoster?: boolean;
		Colour?: string;
		RosterActiveHoursSchedule?: number;
		DailyRosterBudget?: number;
		OperationalUnitType?: number;
	};
	'resource.payPeriod.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.payPeriod.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.payPeriod.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.payPeriod.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.payPeriod.getFieldInfo': Record<string, never>;
	'resource.payPeriod.list': Record<string, never>;
	'resource.payPeriod.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.payPeriod.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.payPeriod.predict': {
		Name?: string;
		Active?: boolean;
		StartDate?: string;
		Cycle?: number;
	};
	'resource.payPeriod.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.payRules.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.payRules.bulkUpsert': {
		records: Array<DeputyPayRulesBulkRecordInput>;
	};
	'resource.payRules.create': {
		PayTitle: string;
		RemunerationType: number;
		RemunerationBy: number;
		AnnualSalary?: number;
		HourlyRate?: number;
		IsMultiplier?: boolean;
		MultiplierValue?: number;
		MultiplierBaseRate?: number;
		MinimumType?: number;
		MaximumType?: number;
		MinimumValue?: number;
		MaximumValue?: number;
		MinimumShiftLength?: string;
		MaximumShiftLength?: string;
		AdvancedCalculation?: string;
		IsExported: boolean;
		UnitValue?: number;
		Schedule?: number;
		RecommendWith?: number;
		DexmlScript?: number;
		DexmlScriptParam?: string;
		PeriodType?: number;
		PayPortionRule?: number;
		PayrollCategory?: string;
		Comment?: string;
		RateType?: number;
		RateTag?: string;
		CtId?: string;
		CrId?: string;
		StpClass?: string;
		StpCode?: string;
	};
	'resource.payRules.createOrReplace': {
		PayTitle: string;
		RemunerationType: number;
		RemunerationBy: number;
		AnnualSalary?: number;
		HourlyRate?: number;
		IsMultiplier?: boolean;
		MultiplierValue?: number;
		MultiplierBaseRate?: number;
		MinimumType?: number;
		MaximumType?: number;
		MinimumValue?: number;
		MaximumValue?: number;
		MinimumShiftLength?: string;
		MaximumShiftLength?: string;
		AdvancedCalculation?: string;
		IsExported: boolean;
		UnitValue?: number;
		Schedule?: number;
		RecommendWith?: number;
		DexmlScript?: number;
		DexmlScriptParam?: string;
		PeriodType?: number;
		PayPortionRule?: number;
		PayrollCategory?: string;
		Comment?: string;
		RateType?: number;
		RateTag?: string;
		CtId?: string;
		CrId?: string;
		StpClass?: string;
		StpCode?: string;
	};
	'resource.payRules.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.payRules.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.payRules.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.payRules.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.payRules.getFieldInfo': Record<string, never>;
	'resource.payRules.list': Record<string, never>;
	'resource.payRules.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.payRules.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.payRules.predict': {
		PayTitle?: string;
		RemunerationType?: number;
		RemunerationBy?: number;
		AnnualSalary?: number;
		HourlyRate?: number;
		IsMultiplier?: boolean;
		MultiplierValue?: number;
		MultiplierBaseRate?: number;
		MinimumType?: number;
		MaximumType?: number;
		MinimumValue?: number;
		MaximumValue?: number;
		MinimumShiftLength?: string;
		MaximumShiftLength?: string;
		AdvancedCalculation?: string;
		IsExported?: boolean;
		UnitValue?: number;
		Schedule?: number;
		RecommendWith?: number;
		DexmlScript?: number;
		DexmlScriptParam?: string;
		PeriodType?: number;
		PayPortionRule?: number;
		PayrollCategory?: string;
		Comment?: string;
		RateType?: number;
		RateTag?: string;
		CtId?: string;
		CrId?: string;
		StpClass?: string;
		StpCode?: string;
	};
	'resource.payRules.replace': {
		/** Numeric id of the resource */
		id: number;
		PayTitle?: string;
		RemunerationType?: number;
		RemunerationBy?: number;
		AnnualSalary?: number;
		HourlyRate?: number;
		IsMultiplier?: boolean;
		MultiplierValue?: number;
		MultiplierBaseRate?: number;
		MinimumType?: number;
		MaximumType?: number;
		MinimumValue?: number;
		MaximumValue?: number;
		MinimumShiftLength?: string;
		MaximumShiftLength?: string;
		AdvancedCalculation?: string;
		IsExported?: boolean;
		UnitValue?: number;
		Schedule?: number;
		RecommendWith?: number;
		DexmlScript?: number;
		DexmlScriptParam?: string;
		PeriodType?: number;
		PayPortionRule?: number;
		PayrollCategory?: string;
		Comment?: string;
		RateType?: number;
		RateTag?: string;
		CtId?: string;
		CrId?: string;
		StpClass?: string;
		StpCode?: string;
	};
	'resource.payRules.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.payRules.update': {
		/** Numeric id of the resource */
		id: number;
		PayTitle?: string;
		RemunerationType?: number;
		RemunerationBy?: number;
		AnnualSalary?: number;
		HourlyRate?: number;
		IsMultiplier?: boolean;
		MultiplierValue?: number;
		MultiplierBaseRate?: number;
		MinimumType?: number;
		MaximumType?: number;
		MinimumValue?: number;
		MaximumValue?: number;
		MinimumShiftLength?: string;
		MaximumShiftLength?: string;
		AdvancedCalculation?: string;
		IsExported?: boolean;
		UnitValue?: number;
		Schedule?: number;
		RecommendWith?: number;
		DexmlScript?: number;
		DexmlScriptParam?: string;
		PeriodType?: number;
		PayPortionRule?: number;
		PayrollCategory?: string;
		Comment?: string;
		RateType?: number;
		RateTag?: string;
		CtId?: string;
		CrId?: string;
		StpClass?: string;
		StpCode?: string;
	};
	'resource.publicHoliday.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.publicHoliday.bulkUpsert': {
		records: Array<DeputyPublicHolidayBulkRecordInput>;
	};
	'resource.publicHoliday.create': {
		Title: string;
		Schedule: number;
	};
	'resource.publicHoliday.createOrReplace': {
		Title: string;
		Schedule: number;
	};
	'resource.publicHoliday.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.publicHoliday.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.publicHoliday.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.publicHoliday.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.publicHoliday.getFieldInfo': Record<string, never>;
	'resource.publicHoliday.list': Record<string, never>;
	'resource.publicHoliday.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.publicHoliday.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.publicHoliday.predict': {
		Title?: string;
		Schedule?: number;
	};
	'resource.publicHoliday.replace': {
		/** Numeric id of the resource */
		id: number;
		Title?: string;
		Schedule?: number;
	};
	'resource.publicHoliday.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.publicHoliday.update': {
		/** Numeric id of the resource */
		id: number;
		Title?: string;
		Schedule?: number;
	};
	'resource.roster.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.roster.bulkUpsert': {
		records: Array<DeputyRosterBulkRecordInput>;
	};
	'resource.roster.create': {
		Date?: string;
		StartTime: number;
		EndTime: number;
		Mealbreak?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime?: number;
		Cost?: number;
		OperationalUnit?: number;
		Employee?: number;
		Comment?: string;
		Warning?: string;
		WarningOverrideComment?: string;
		Published?: boolean;
		MatchedByTimesheet?: number;
		CustomFieldData?: number;
		Open?: boolean;
		ApprovalRequired?: boolean;
		ConfirmStatus?: number;
		ConfirmComment?: string;
		ConfirmBy?: number;
		ConfirmTime?: number;
		SwapStatus?: number;
		SwapManageBy?: number;
		ShiftTemplate?: number;
		ConnectStatus?: number;
		ParentId?: number;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecRosterLiveStateAsRoster?: boolean;
	};
	'resource.roster.createOrReplace': {
		Date?: string;
		StartTime: number;
		EndTime: number;
		Mealbreak?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime?: number;
		Cost?: number;
		OperationalUnit?: number;
		Employee?: number;
		Comment?: string;
		Warning?: string;
		WarningOverrideComment?: string;
		Published?: boolean;
		MatchedByTimesheet?: number;
		CustomFieldData?: number;
		Open?: boolean;
		ApprovalRequired?: boolean;
		ConfirmStatus?: number;
		ConfirmComment?: string;
		ConfirmBy?: number;
		ConfirmTime?: number;
		SwapStatus?: number;
		SwapManageBy?: number;
		ShiftTemplate?: number;
		ConnectStatus?: number;
		ParentId?: number;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecRosterLiveStateAsRoster?: boolean;
	};
	'resource.roster.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.roster.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.roster.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.roster.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.roster.getFieldInfo': Record<string, never>;
	'resource.roster.list': Record<string, never>;
	'resource.roster.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.roster.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.roster.predict': {
		Date?: string;
		StartTime?: number;
		EndTime?: number;
		Mealbreak?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime?: number;
		Cost?: number;
		OperationalUnit?: number;
		Employee?: number;
		Comment?: string;
		Warning?: string;
		WarningOverrideComment?: string;
		Published?: boolean;
		MatchedByTimesheet?: number;
		CustomFieldData?: number;
		Open?: boolean;
		ApprovalRequired?: boolean;
		ConfirmStatus?: number;
		ConfirmComment?: string;
		ConfirmBy?: number;
		ConfirmTime?: number;
		SwapStatus?: number;
		SwapManageBy?: number;
		ShiftTemplate?: number;
		ConnectStatus?: number;
		ParentId?: number;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecRosterLiveStateAsRoster?: boolean;
	};
	'resource.roster.replace': {
		/** Numeric id of the resource */
		id: number;
		Date?: string;
		StartTime?: number;
		EndTime?: number;
		Mealbreak?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime?: number;
		Cost?: number;
		OperationalUnit?: number;
		Employee?: number;
		Comment?: string;
		Warning?: string;
		WarningOverrideComment?: string;
		Published?: boolean;
		MatchedByTimesheet?: number;
		CustomFieldData?: number;
		Open?: boolean;
		ApprovalRequired?: boolean;
		ConfirmStatus?: number;
		ConfirmComment?: string;
		ConfirmBy?: number;
		ConfirmTime?: number;
		SwapStatus?: number;
		SwapManageBy?: number;
		ShiftTemplate?: number;
		ConnectStatus?: number;
		ParentId?: number;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecRosterLiveStateAsRoster?: boolean;
	};
	'resource.roster.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.roster.update': {
		/** Numeric id of the resource */
		id: number;
		Date?: string;
		StartTime?: number;
		EndTime?: number;
		Mealbreak?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime?: number;
		Cost?: number;
		OperationalUnit?: number;
		Employee?: number;
		Comment?: string;
		Warning?: string;
		WarningOverrideComment?: string;
		Published?: boolean;
		MatchedByTimesheet?: number;
		CustomFieldData?: number;
		Open?: boolean;
		ApprovalRequired?: boolean;
		ConfirmStatus?: number;
		ConfirmComment?: string;
		ConfirmBy?: number;
		ConfirmTime?: number;
		SwapStatus?: number;
		SwapManageBy?: number;
		ShiftTemplate?: number;
		ConnectStatus?: number;
		ParentId?: number;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecRosterLiveStateAsRoster?: boolean;
	};
	'resource.rosterOpen.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.rosterOpen.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.rosterOpen.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterOpen.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.rosterOpen.getFieldInfo': Record<string, never>;
	'resource.rosterOpen.list': Record<string, never>;
	'resource.rosterOpen.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterOpen.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterOpen.predict': {
		Roster?: number;
		Employee?: number;
		Accepted?: boolean;
		Seen?: boolean;
		Declined?: boolean;
		Link?: string;
		Message?: string;
	};
	'resource.rosterOpen.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.rosterSwap.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.rosterSwap.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.rosterSwap.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterSwap.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.rosterSwap.getFieldInfo': Record<string, never>;
	'resource.rosterSwap.list': Record<string, never>;
	'resource.rosterSwap.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterSwap.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterSwap.predict': {
		SourceRoster?: number;
		TargetRoster?: number;
		Employee?: number;
		Status?: number;
		RequestMessage?: string;
		ResponseMessage?: string;
	};
	'resource.rosterSwap.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.rosterTemplate.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.rosterTemplate.bulkUpsert': {
		records: Array<DeputyRosterTemplateBulkRecordInput>;
	};
	'resource.rosterTemplate.create': {
		Name: string;
		Company: number;
		Type: number;
		Description?: string;
		Shifts: string;
		TotalCount: number;
		StartFrom: string;
		EndTo: string;
	};
	'resource.rosterTemplate.createOrReplace': {
		Name: string;
		Company: number;
		Type: number;
		Description?: string;
		Shifts: string;
		TotalCount: number;
		StartFrom: string;
		EndTo: string;
	};
	'resource.rosterTemplate.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterTemplate.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.rosterTemplate.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterTemplate.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.rosterTemplate.getFieldInfo': Record<string, never>;
	'resource.rosterTemplate.list': Record<string, never>;
	'resource.rosterTemplate.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterTemplate.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.rosterTemplate.predict': {
		Name?: string;
		Company?: number;
		Type?: number;
		Description?: string;
		Shifts?: string;
		TotalCount?: number;
		StartFrom?: string;
		EndTo?: string;
	};
	'resource.rosterTemplate.replace': {
		/** Numeric id of the resource */
		id: number;
		Name?: string;
		Company?: number;
		Type?: number;
		Description?: string;
		Shifts?: string;
		TotalCount?: number;
		StartFrom?: string;
		EndTo?: string;
	};
	'resource.rosterTemplate.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.rosterTemplate.update': {
		/** Numeric id of the resource */
		id: number;
		Name?: string;
		Company?: number;
		Type?: number;
		Description?: string;
		Shifts?: string;
		TotalCount?: number;
		StartFrom?: string;
		EndTo?: string;
	};
	'resource.salesData.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.salesData.bulkUpsert': {
		records: Array<DeputySalesDataBulkRecordInput>;
	};
	'resource.salesData.create': {
		Date?: string;
		Timestamp?: number;
		Employee?: number;
		OperationalUnit: number;
		SalesType?: string;
		SalesRef: string;
		SalesQty?: number;
		SalesAmount?: number;
		SalesPayload?: string;
	};
	'resource.salesData.createOrReplace': {
		Date?: string;
		Timestamp?: number;
		Employee?: number;
		OperationalUnit: number;
		SalesType?: string;
		SalesRef: string;
		SalesQty?: number;
		SalesAmount?: number;
		SalesPayload?: string;
	};
	'resource.salesData.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.salesData.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.salesData.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.salesData.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.salesData.getFieldInfo': Record<string, never>;
	'resource.salesData.list': Record<string, never>;
	'resource.salesData.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.salesData.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.salesData.predict': {
		Date?: string;
		Timestamp?: number;
		Employee?: number;
		OperationalUnit?: number;
		SalesType?: string;
		SalesRef?: string;
		SalesQty?: number;
		SalesAmount?: number;
		SalesPayload?: string;
	};
	'resource.salesData.replace': {
		/** Numeric id of the resource */
		id: number;
		Date?: string;
		Timestamp?: number;
		Employee?: number;
		OperationalUnit?: number;
		SalesType?: string;
		SalesRef?: string;
		SalesQty?: number;
		SalesAmount?: number;
		SalesPayload?: string;
	};
	'resource.salesData.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.salesData.update': {
		/** Numeric id of the resource */
		id: number;
		Date?: string;
		Timestamp?: number;
		Employee?: number;
		OperationalUnit?: number;
		SalesType?: string;
		SalesRef?: string;
		SalesQty?: number;
		SalesAmount?: number;
		SalesPayload?: string;
	};
	'resource.schedule.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.schedule.bulkUpsert': {
		records: Array<DeputyScheduleBulkRecordInput>;
	};
	'resource.schedule.create': {
		Name: string;
		StartDate: string;
		StartTime: string;
		EndTime: string;
		RepeatType?: number;
		RepeatEvery?: number;
		WeeklyOnDays?: string;
		MonthlyOnDates?: string;
		MonthlyOnDays?: string;
		EndDate?: string;
		Exception?: string;
		Saved?: boolean;
		Orm?: string;
		Template?: boolean;
	};
	'resource.schedule.createOrReplace': {
		Name: string;
		StartDate: string;
		StartTime: string;
		EndTime: string;
		RepeatType?: number;
		RepeatEvery?: number;
		WeeklyOnDays?: string;
		MonthlyOnDates?: string;
		MonthlyOnDays?: string;
		EndDate?: string;
		Exception?: string;
		Saved?: boolean;
		Orm?: string;
		Template?: boolean;
	};
	'resource.schedule.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.schedule.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.schedule.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.schedule.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.schedule.getFieldInfo': Record<string, never>;
	'resource.schedule.list': Record<string, never>;
	'resource.schedule.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.schedule.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.schedule.predict': {
		Name?: string;
		StartDate?: string;
		StartTime?: string;
		EndTime?: string;
		RepeatType?: number;
		RepeatEvery?: number;
		WeeklyOnDays?: string;
		MonthlyOnDates?: string;
		MonthlyOnDays?: string;
		EndDate?: string;
		Exception?: string;
		Saved?: boolean;
		Orm?: string;
		Template?: boolean;
	};
	'resource.schedule.replace': {
		/** Numeric id of the resource */
		id: number;
		Name?: string;
		StartDate?: string;
		StartTime?: string;
		EndTime?: string;
		RepeatType?: number;
		RepeatEvery?: number;
		WeeklyOnDays?: string;
		MonthlyOnDates?: string;
		MonthlyOnDays?: string;
		EndDate?: string;
		Exception?: string;
		Saved?: boolean;
		Orm?: string;
		Template?: boolean;
	};
	'resource.schedule.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.schedule.update': {
		/** Numeric id of the resource */
		id: number;
		Name?: string;
		StartDate?: string;
		StartTime?: string;
		EndTime?: string;
		RepeatType?: number;
		RepeatEvery?: number;
		WeeklyOnDays?: string;
		MonthlyOnDates?: string;
		MonthlyOnDays?: string;
		EndDate?: string;
		Exception?: string;
		Saved?: boolean;
		Orm?: string;
		Template?: boolean;
	};
	'resource.session.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.session.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.session.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.session.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.session.getFieldInfo': Record<string, never>;
	'resource.session.list': Record<string, never>;
	'resource.session.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.session.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.session.predict': {
		UserId?: number;
		Ip?: string;
		Host?: string;
		Browser?: string;
		ScreenRes?: string;
		Start?: number;
		End?: number;
		User?: Record<string, DeputyJsonValue>;
	};
	'resource.session.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.shiftTemplate.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.shiftTemplate.bulkUpsert': {
		records: Array<DeputyShiftTemplateBulkRecordInput>;
	};
	'resource.shiftTemplate.create': {
		Name: string;
		TotalTime?: number;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		Schedule: number;
		Active: boolean;
		AutoCommitBreak: boolean;
		BlockEarlyBreakEnd: boolean;
		BlockEarlyBreakStart: boolean;
		/** The live API answers an object (break and early-start rules); the reference gives a string. */
		AdditionalConfig?: Record<string, DeputyJsonValue> | string;
		Country?: number;
	};
	'resource.shiftTemplate.createOrReplace': {
		Name: string;
		TotalTime?: number;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		Schedule: number;
		Active: boolean;
		AutoCommitBreak: boolean;
		BlockEarlyBreakEnd: boolean;
		BlockEarlyBreakStart: boolean;
		/** The live API answers an object (break and early-start rules); the reference gives a string. */
		AdditionalConfig?: Record<string, DeputyJsonValue> | string;
		Country?: number;
	};
	'resource.shiftTemplate.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.shiftTemplate.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.shiftTemplate.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.shiftTemplate.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.shiftTemplate.getFieldInfo': Record<string, never>;
	'resource.shiftTemplate.list': Record<string, never>;
	'resource.shiftTemplate.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.shiftTemplate.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.shiftTemplate.predict': {
		Name?: string;
		TotalTime?: number;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		Schedule?: number;
		Active?: boolean;
		AutoCommitBreak?: boolean;
		BlockEarlyBreakEnd?: boolean;
		BlockEarlyBreakStart?: boolean;
		/** The live API answers an object (break and early-start rules); the reference gives a string. */
		AdditionalConfig?: Record<string, DeputyJsonValue> | string;
		Country?: number;
	};
	'resource.shiftTemplate.replace': {
		/** Numeric id of the resource */
		id: number;
		Name?: string;
		TotalTime?: number;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		Schedule?: number;
		Active?: boolean;
		AutoCommitBreak?: boolean;
		BlockEarlyBreakEnd?: boolean;
		BlockEarlyBreakStart?: boolean;
		/** The live API answers an object (break and early-start rules); the reference gives a string. */
		AdditionalConfig?: Record<string, DeputyJsonValue> | string;
		Country?: number;
	};
	'resource.shiftTemplate.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.shiftTemplate.update': {
		/** Numeric id of the resource */
		id: number;
		Name?: string;
		TotalTime?: number;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		Schedule?: number;
		Active?: boolean;
		AutoCommitBreak?: boolean;
		BlockEarlyBreakEnd?: boolean;
		BlockEarlyBreakStart?: boolean;
		/** The live API answers an object (break and early-start rules); the reference gives a string. */
		AdditionalConfig?: Record<string, DeputyJsonValue> | string;
		Country?: number;
	};
	'resource.smsLog.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.smsLog.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.smsLog.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.smsLog.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.smsLog.getFieldInfo': Record<string, never>;
	'resource.smsLog.list': Record<string, never>;
	'resource.smsLog.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.smsLog.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.smsLog.predict': {
		Destination?: string;
		Message?: string;
		Count?: number;
		SmsId?: string;
		DeliveryReport?: string;
	};
	'resource.smsLog.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.state.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.state.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.state.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.state.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.state.getFieldInfo': Record<string, never>;
	'resource.state.list': Record<string, never>;
	'resource.state.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.state.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.state.predict': {
		Country?: number;
		Code?: string;
		Active?: boolean;
		SortOrder?: number;
		State?: string;
	};
	'resource.state.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.stressProfile.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.stressProfile.bulkUpsert': {
		records: Array<DeputyStressProfileBulkRecordInput>;
	};
	'resource.stressProfile.create': {
		Name: string;
		MaxHoursPerShift: number;
		MaxHoursPerPeriod?: number;
		MaxDaysPerPeriod?: number;
		MaxHoursPerDay?: number;
		GapHoursBetweenShifts?: number;
		CustomRules?: string;
	};
	'resource.stressProfile.createOrReplace': {
		Name: string;
		MaxHoursPerShift: number;
		MaxHoursPerPeriod?: number;
		MaxDaysPerPeriod?: number;
		MaxHoursPerDay?: number;
		GapHoursBetweenShifts?: number;
		CustomRules?: string;
	};
	'resource.stressProfile.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.stressProfile.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.stressProfile.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.stressProfile.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.stressProfile.getFieldInfo': Record<string, never>;
	'resource.stressProfile.list': Record<string, never>;
	'resource.stressProfile.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.stressProfile.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.stressProfile.predict': {
		Name?: string;
		MaxHoursPerShift?: number;
		MaxHoursPerPeriod?: number;
		MaxDaysPerPeriod?: number;
		MaxHoursPerDay?: number;
		GapHoursBetweenShifts?: number;
		CustomRules?: string;
	};
	'resource.stressProfile.replace': {
		/** Numeric id of the resource */
		id: number;
		Name?: string;
		MaxHoursPerShift?: number;
		MaxHoursPerPeriod?: number;
		MaxDaysPerPeriod?: number;
		MaxHoursPerDay?: number;
		GapHoursBetweenShifts?: number;
		CustomRules?: string;
	};
	'resource.stressProfile.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.stressProfile.update': {
		/** Numeric id of the resource */
		id: number;
		Name?: string;
		MaxHoursPerShift?: number;
		MaxHoursPerPeriod?: number;
		MaxDaysPerPeriod?: number;
		MaxHoursPerDay?: number;
		GapHoursBetweenShifts?: number;
		CustomRules?: string;
	};
	'resource.systemUsageBalance.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.systemUsageBalance.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.systemUsageBalance.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.systemUsageBalance.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.systemUsageBalance.getFieldInfo': Record<string, never>;
	'resource.systemUsageBalance.list': Record<string, never>;
	'resource.systemUsageBalance.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.systemUsageBalance.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.systemUsageBalance.predict': {
		Type?: number;
		Date?: string;
		Credit?: number;
		Description?: string;
	};
	'resource.systemUsageBalance.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.systemUsageTracking.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.systemUsageTracking.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.systemUsageTracking.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.systemUsageTracking.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.systemUsageTracking.getFieldInfo': Record<string, never>;
	'resource.systemUsageTracking.list': Record<string, never>;
	'resource.systemUsageTracking.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.systemUsageTracking.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.systemUsageTracking.predict': {
		Date?: string;
		EmpId?: number;
		CompanyId?: number;
		BalanceId?: number;
		UsageType?: number;
		UsageRecordId?: number;
		Usage?: number;
		Description?: string;
		Company?: Record<string, DeputyJsonValue>;
		Balance?: Record<string, DeputyJsonValue>;
	};
	'resource.systemUsageTracking.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.task.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.task.bulkUpsert': {
		records: Array<DeputyTaskBulkRecordInput>;
	};
	'resource.task.create': {
		TaskSetupId: number;
		OpUnitId: number;
		GroupId: number;
		DayTimestamp: number;
		Date: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		AvailableAfterTimestamp?: number;
		DueDate?: string;
		DueTimestamp?: number;
		RepeatIfNotCompleted?: boolean;
		SortOrder: number;
		Type?: number;
		Question: string;
		Answer?: string;
		Comment?: string;
		UserEntry: number;
		UserPerformTask?: number;
		UserResponsible?: number;
		TsCompleted?: number;
		Start?: number;
		End?: number;
		Duration?: number;
		TaskSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.task.createOrReplace': {
		TaskSetupId: number;
		OpUnitId: number;
		GroupId: number;
		DayTimestamp: number;
		Date: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		AvailableAfterTimestamp?: number;
		DueDate?: string;
		DueTimestamp?: number;
		RepeatIfNotCompleted?: boolean;
		SortOrder: number;
		Type?: number;
		Question: string;
		Answer?: string;
		Comment?: string;
		UserEntry: number;
		UserPerformTask?: number;
		UserResponsible?: number;
		TsCompleted?: number;
		Start?: number;
		End?: number;
		Duration?: number;
		TaskSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.task.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.task.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.task.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.task.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.task.getFieldInfo': Record<string, never>;
	'resource.task.list': Record<string, never>;
	'resource.task.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.task.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.task.predict': {
		TaskSetupId?: number;
		OpUnitId?: number;
		GroupId?: number;
		DayTimestamp?: number;
		Date?: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		AvailableAfterTimestamp?: number;
		DueDate?: string;
		DueTimestamp?: number;
		RepeatIfNotCompleted?: boolean;
		SortOrder?: number;
		Type?: number;
		Question?: string;
		Answer?: string;
		Comment?: string;
		UserEntry?: number;
		UserPerformTask?: number;
		UserResponsible?: number;
		TsCompleted?: number;
		Start?: number;
		End?: number;
		Duration?: number;
		TaskSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.task.replace': {
		/** Numeric id of the resource */
		id: number;
		TaskSetupId?: number;
		OpUnitId?: number;
		GroupId?: number;
		DayTimestamp?: number;
		Date?: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		AvailableAfterTimestamp?: number;
		DueDate?: string;
		DueTimestamp?: number;
		RepeatIfNotCompleted?: boolean;
		SortOrder?: number;
		Type?: number;
		Question?: string;
		Answer?: string;
		Comment?: string;
		UserEntry?: number;
		UserPerformTask?: number;
		UserResponsible?: number;
		TsCompleted?: number;
		Start?: number;
		End?: number;
		Duration?: number;
		TaskSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.task.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.task.update': {
		/** Numeric id of the resource */
		id: number;
		TaskSetupId?: number;
		OpUnitId?: number;
		GroupId?: number;
		DayTimestamp?: number;
		Date?: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		AvailableAfterTimestamp?: number;
		DueDate?: string;
		DueTimestamp?: number;
		RepeatIfNotCompleted?: boolean;
		SortOrder?: number;
		Type?: number;
		Question?: string;
		Answer?: string;
		Comment?: string;
		UserEntry?: number;
		UserPerformTask?: number;
		UserResponsible?: number;
		TsCompleted?: number;
		Start?: number;
		End?: number;
		Duration?: number;
		TaskSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.taskGroup.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.taskGroup.bulkUpsert': {
		records: Array<DeputyTaskGroupBulkRecordInput>;
	};
	'resource.taskGroup.create': {
		GroupSetupId: number;
		Key: string;
		Name: string;
		DayTimestamp: number;
		Date: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		OpUnitId: number;
		SortOrder: number;
		Comment?: string;
		LaborModel?: boolean;
		GroupSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.taskGroup.createOrReplace': {
		GroupSetupId: number;
		Key: string;
		Name: string;
		DayTimestamp: number;
		Date: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		OpUnitId: number;
		SortOrder: number;
		Comment?: string;
		LaborModel?: boolean;
		GroupSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.taskGroup.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskGroup.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.taskGroup.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskGroup.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.taskGroup.getFieldInfo': Record<string, never>;
	'resource.taskGroup.list': Record<string, never>;
	'resource.taskGroup.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskGroup.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskGroup.predict': {
		GroupSetupId?: number;
		Key?: string;
		Name?: string;
		DayTimestamp?: number;
		Date?: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		OpUnitId?: number;
		SortOrder?: number;
		Comment?: string;
		LaborModel?: boolean;
		GroupSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.taskGroup.replace': {
		/** Numeric id of the resource */
		id: number;
		GroupSetupId?: number;
		Key?: string;
		Name?: string;
		DayTimestamp?: number;
		Date?: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		OpUnitId?: number;
		SortOrder?: number;
		Comment?: string;
		LaborModel?: boolean;
		GroupSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.taskGroup.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.taskGroup.update': {
		/** Numeric id of the resource */
		id: number;
		GroupSetupId?: number;
		Key?: string;
		Name?: string;
		DayTimestamp?: number;
		Date?: string;
		OrigDayTimestamp?: number;
		OrigDate?: string;
		OpUnitId?: number;
		SortOrder?: number;
		Comment?: string;
		LaborModel?: boolean;
		GroupSetup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.taskGroupSetup.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.taskGroupSetup.bulkUpsert': {
		records: Array<DeputyTaskGroupSetupBulkRecordInput>;
	};
	'resource.taskGroupSetup.create': {
		Key: string;
		Name: string;
		Active: boolean;
		Compulsory?: boolean;
		Notification?: string;
		Deadline?: number;
		Plugins?: string;
		Oncreate?: string;
		Onsubmit?: string;
		Comment?: string;
		LaborModel?: boolean;
	};
	'resource.taskGroupSetup.createOrReplace': {
		Key: string;
		Name: string;
		Active: boolean;
		Compulsory?: boolean;
		Notification?: string;
		Deadline?: number;
		Plugins?: string;
		Oncreate?: string;
		Onsubmit?: string;
		Comment?: string;
		LaborModel?: boolean;
	};
	'resource.taskGroupSetup.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskGroupSetup.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.taskGroupSetup.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskGroupSetup.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.taskGroupSetup.getFieldInfo': Record<string, never>;
	'resource.taskGroupSetup.list': Record<string, never>;
	'resource.taskGroupSetup.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskGroupSetup.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskGroupSetup.predict': {
		Key?: string;
		Name?: string;
		Active?: boolean;
		Compulsory?: boolean;
		Notification?: string;
		Deadline?: number;
		Plugins?: string;
		Oncreate?: string;
		Onsubmit?: string;
		Comment?: string;
		LaborModel?: boolean;
	};
	'resource.taskGroupSetup.replace': {
		/** Numeric id of the resource */
		id: number;
		Key?: string;
		Name?: string;
		Active?: boolean;
		Compulsory?: boolean;
		Notification?: string;
		Deadline?: number;
		Plugins?: string;
		Oncreate?: string;
		Onsubmit?: string;
		Comment?: string;
		LaborModel?: boolean;
	};
	'resource.taskGroupSetup.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.taskGroupSetup.update': {
		/** Numeric id of the resource */
		id: number;
		Key?: string;
		Name?: string;
		Active?: boolean;
		Compulsory?: boolean;
		Notification?: string;
		Deadline?: number;
		Plugins?: string;
		Oncreate?: string;
		Onsubmit?: string;
		Comment?: string;
		LaborModel?: boolean;
	};
	'resource.taskOpunitConfig.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.taskOpunitConfig.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.taskOpunitConfig.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskOpunitConfig.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.taskOpunitConfig.getFieldInfo': Record<string, never>;
	'resource.taskOpunitConfig.list': Record<string, never>;
	'resource.taskOpunitConfig.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskOpunitConfig.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskOpunitConfig.predict': {
		TaskSetupId?: number;
		TaskGroupId?: number;
		Active?: boolean;
		SortOrder?: number;
		OpUnitId?: number;
		Schedule?: number;
		Type?: number;
		AvailableAfter?: string;
		TaskSetup?: Record<string, DeputyJsonValue>;
		TaskGroup?: Record<string, DeputyJsonValue>;
		OpUnit?: Record<string, DeputyJsonValue>;
	};
	'resource.taskOpunitConfig.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.taskSetup.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.taskSetup.bulkUpsert': {
		records: Array<DeputyTaskSetupBulkRecordInput>;
	};
	'resource.taskSetup.create': {
		GroupId: number;
		Type: number;
		Parent: number;
		Question: string;
		Default?: string;
		SortOrder?: number;
		Schedule?: number;
		OnYes: string;
		OnNo: string;
		RenderFunc: string;
		Active?: boolean;
		AvailableAfter?: string;
		RepeatIfNotCompleted?: boolean;
		Time?: string;
		Section?: string;
		Priority?: string;
		Helptext?: string;
		SupercedePrev: boolean;
		Colour?: string;
		OnStart?: string;
		OnSubmit?: string;
		Duration?: number;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.taskSetup.createOrReplace': {
		GroupId: number;
		Type: number;
		Parent: number;
		Question: string;
		Default?: string;
		SortOrder?: number;
		Schedule?: number;
		OnYes: string;
		OnNo: string;
		RenderFunc: string;
		Active?: boolean;
		AvailableAfter?: string;
		RepeatIfNotCompleted?: boolean;
		Time?: string;
		Section?: string;
		Priority?: string;
		Helptext?: string;
		SupercedePrev: boolean;
		Colour?: string;
		OnStart?: string;
		OnSubmit?: string;
		Duration?: number;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.taskSetup.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskSetup.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.taskSetup.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskSetup.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.taskSetup.getFieldInfo': Record<string, never>;
	'resource.taskSetup.list': Record<string, never>;
	'resource.taskSetup.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskSetup.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.taskSetup.predict': {
		GroupId?: number;
		Type?: number;
		Parent?: number;
		Question?: string;
		Default?: string;
		SortOrder?: number;
		Schedule?: number;
		OnYes?: string;
		OnNo?: string;
		RenderFunc?: string;
		Active?: boolean;
		AvailableAfter?: string;
		RepeatIfNotCompleted?: boolean;
		Time?: string;
		Section?: string;
		Priority?: string;
		Helptext?: string;
		SupercedePrev?: boolean;
		Colour?: string;
		OnStart?: string;
		OnSubmit?: string;
		Duration?: number;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.taskSetup.replace': {
		/** Numeric id of the resource */
		id: number;
		GroupId?: number;
		Type?: number;
		Parent?: number;
		Question?: string;
		Default?: string;
		SortOrder?: number;
		Schedule?: number;
		OnYes?: string;
		OnNo?: string;
		RenderFunc?: string;
		Active?: boolean;
		AvailableAfter?: string;
		RepeatIfNotCompleted?: boolean;
		Time?: string;
		Section?: string;
		Priority?: string;
		Helptext?: string;
		SupercedePrev?: boolean;
		Colour?: string;
		OnStart?: string;
		OnSubmit?: string;
		Duration?: number;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.taskSetup.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.taskSetup.update': {
		/** Numeric id of the resource */
		id: number;
		GroupId?: number;
		Type?: number;
		Parent?: number;
		Question?: string;
		Default?: string;
		SortOrder?: number;
		Schedule?: number;
		OnYes?: string;
		OnNo?: string;
		RenderFunc?: string;
		Active?: boolean;
		AvailableAfter?: string;
		RepeatIfNotCompleted?: boolean;
		Time?: string;
		Section?: string;
		Priority?: string;
		Helptext?: string;
		SupercedePrev?: boolean;
		Colour?: string;
		OnStart?: string;
		OnSubmit?: string;
		Duration?: number;
		Group?: Record<string, DeputyJsonValue>;
	};
	'resource.team.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.team.bulkUpsert': {
		records: Array<DeputyTeamBulkRecordInput>;
	};
	'resource.team.create': {
		LeaderEmployee: number;
		Name: string;
	};
	'resource.team.createOrReplace': {
		LeaderEmployee: number;
		Name: string;
	};
	'resource.team.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.team.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.team.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.team.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.team.getFieldInfo': Record<string, never>;
	'resource.team.list': Record<string, never>;
	'resource.team.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.team.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.team.predict': {
		LeaderEmployee?: number;
		Name?: string;
	};
	'resource.team.replace': {
		/** Numeric id of the resource */
		id: number;
		LeaderEmployee?: number;
		Name?: string;
	};
	'resource.team.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.team.update': {
		/** Numeric id of the resource */
		id: number;
		LeaderEmployee?: number;
		Name?: string;
	};
	'resource.timesheet.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.timesheet.bulkUpsert': {
		records: Array<DeputyTimesheetBulkRecordInput>;
	};
	'resource.timesheet.create': {
		Employee: number;
		EmployeeHistory?: number;
		EmployeeAgreement?: number;
		Date?: string;
		StartTime: number;
		EndTime?: number;
		Mealbreak: string;
		MealbreakSlots?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime: number;
		TotalTimeInv: number;
		Cost?: number;
		Roster?: number;
		EmployeeComment?: string;
		SupervisorComment?: string;
		Supervisor?: number;
		Disputed: boolean;
		TimeApproved: boolean;
		TimeApprover?: number;
		Discarded?: boolean;
		ValidationFlag: number;
		OperationalUnit?: number;
		IsInProgress?: boolean;
		IsLeave?: boolean;
		LeaveId?: number;
		LeaveRule?: number;
		Invoiced: boolean;
		InvoiceComment?: string;
		PayRuleApproved: boolean;
		Exported?: boolean;
		StagingId?: number;
		PayStaged: boolean;
		PaycycleId: number;
		AccrualState?: number;
		AccrualStateChangedAt?: string;
		AccrualAttempts?: number;
		MarkedPaidUnpaidAt?: string;
		File?: number;
		CustomFieldData?: number;
		RealTime?: boolean;
		AutoProcessed?: boolean;
		AutoRounded?: boolean;
		AutoTimeApproved?: boolean;
		AutoPayRuleApproved?: boolean;
		Metadata?: string;
		ParentId?: number;
		ReviewState: number;
		Leave?: Record<string, DeputyJsonValue>;
		Staging?: Record<string, DeputyJsonValue>;
		Paycycle?: Record<string, DeputyJsonValue>;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecPayrateCalculationMetadata?: boolean;
	};
	'resource.timesheet.createOrReplace': {
		Employee: number;
		EmployeeHistory?: number;
		EmployeeAgreement?: number;
		Date?: string;
		StartTime: number;
		EndTime?: number;
		Mealbreak: string;
		MealbreakSlots?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime: number;
		TotalTimeInv: number;
		Cost?: number;
		Roster?: number;
		EmployeeComment?: string;
		SupervisorComment?: string;
		Supervisor?: number;
		Disputed: boolean;
		TimeApproved: boolean;
		TimeApprover?: number;
		Discarded?: boolean;
		ValidationFlag: number;
		OperationalUnit?: number;
		IsInProgress?: boolean;
		IsLeave?: boolean;
		LeaveId?: number;
		LeaveRule?: number;
		Invoiced: boolean;
		InvoiceComment?: string;
		PayRuleApproved: boolean;
		Exported?: boolean;
		StagingId?: number;
		PayStaged: boolean;
		PaycycleId: number;
		AccrualState?: number;
		AccrualStateChangedAt?: string;
		AccrualAttempts?: number;
		MarkedPaidUnpaidAt?: string;
		File?: number;
		CustomFieldData?: number;
		RealTime?: boolean;
		AutoProcessed?: boolean;
		AutoRounded?: boolean;
		AutoTimeApproved?: boolean;
		AutoPayRuleApproved?: boolean;
		Metadata?: string;
		ParentId?: number;
		ReviewState: number;
		Leave?: Record<string, DeputyJsonValue>;
		Staging?: Record<string, DeputyJsonValue>;
		Paycycle?: Record<string, DeputyJsonValue>;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecPayrateCalculationMetadata?: boolean;
	};
	'resource.timesheet.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheet.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.timesheet.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheet.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.timesheet.getFieldInfo': Record<string, never>;
	'resource.timesheet.list': Record<string, never>;
	'resource.timesheet.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheet.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheet.predict': {
		Employee?: number;
		EmployeeHistory?: number;
		EmployeeAgreement?: number;
		Date?: string;
		StartTime?: number;
		EndTime?: number;
		Mealbreak?: string;
		MealbreakSlots?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime?: number;
		TotalTimeInv?: number;
		Cost?: number;
		Roster?: number;
		EmployeeComment?: string;
		SupervisorComment?: string;
		Supervisor?: number;
		Disputed?: boolean;
		TimeApproved?: boolean;
		TimeApprover?: number;
		Discarded?: boolean;
		ValidationFlag?: number;
		OperationalUnit?: number;
		IsInProgress?: boolean;
		IsLeave?: boolean;
		LeaveId?: number;
		LeaveRule?: number;
		Invoiced?: boolean;
		InvoiceComment?: string;
		PayRuleApproved?: boolean;
		Exported?: boolean;
		StagingId?: number;
		PayStaged?: boolean;
		PaycycleId?: number;
		AccrualState?: number;
		AccrualStateChangedAt?: string;
		AccrualAttempts?: number;
		MarkedPaidUnpaidAt?: string;
		File?: number;
		CustomFieldData?: number;
		RealTime?: boolean;
		AutoProcessed?: boolean;
		AutoRounded?: boolean;
		AutoTimeApproved?: boolean;
		AutoPayRuleApproved?: boolean;
		Metadata?: string;
		ParentId?: number;
		ReviewState?: number;
		Leave?: Record<string, DeputyJsonValue>;
		Staging?: Record<string, DeputyJsonValue>;
		Paycycle?: Record<string, DeputyJsonValue>;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecPayrateCalculationMetadata?: boolean;
	};
	'resource.timesheet.replace': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		EmployeeHistory?: number;
		EmployeeAgreement?: number;
		Date?: string;
		StartTime?: number;
		EndTime?: number;
		Mealbreak?: string;
		MealbreakSlots?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime?: number;
		TotalTimeInv?: number;
		Cost?: number;
		Roster?: number;
		EmployeeComment?: string;
		SupervisorComment?: string;
		Supervisor?: number;
		Disputed?: boolean;
		TimeApproved?: boolean;
		TimeApprover?: number;
		Discarded?: boolean;
		ValidationFlag?: number;
		OperationalUnit?: number;
		IsInProgress?: boolean;
		IsLeave?: boolean;
		LeaveId?: number;
		LeaveRule?: number;
		Invoiced?: boolean;
		InvoiceComment?: string;
		PayRuleApproved?: boolean;
		Exported?: boolean;
		StagingId?: number;
		PayStaged?: boolean;
		PaycycleId?: number;
		AccrualState?: number;
		AccrualStateChangedAt?: string;
		AccrualAttempts?: number;
		MarkedPaidUnpaidAt?: string;
		File?: number;
		CustomFieldData?: number;
		RealTime?: boolean;
		AutoProcessed?: boolean;
		AutoRounded?: boolean;
		AutoTimeApproved?: boolean;
		AutoPayRuleApproved?: boolean;
		Metadata?: string;
		ParentId?: number;
		ReviewState?: number;
		Leave?: Record<string, DeputyJsonValue>;
		Staging?: Record<string, DeputyJsonValue>;
		Paycycle?: Record<string, DeputyJsonValue>;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecPayrateCalculationMetadata?: boolean;
	};
	'resource.timesheet.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.timesheet.update': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		EmployeeHistory?: number;
		EmployeeAgreement?: number;
		Date?: string;
		StartTime?: number;
		EndTime?: number;
		Mealbreak?: string;
		MealbreakSlots?: string;
		/** The break slots. The live API answers a list of slot objects; the reference gives a string. */
		Slots?: Array<Record<string, DeputyJsonValue>> | string;
		TotalTime?: number;
		TotalTimeInv?: number;
		Cost?: number;
		Roster?: number;
		EmployeeComment?: string;
		SupervisorComment?: string;
		Supervisor?: number;
		Disputed?: boolean;
		TimeApproved?: boolean;
		TimeApprover?: number;
		Discarded?: boolean;
		ValidationFlag?: number;
		OperationalUnit?: number;
		IsInProgress?: boolean;
		IsLeave?: boolean;
		LeaveId?: number;
		LeaveRule?: number;
		Invoiced?: boolean;
		InvoiceComment?: string;
		PayRuleApproved?: boolean;
		Exported?: boolean;
		StagingId?: number;
		PayStaged?: boolean;
		PaycycleId?: number;
		AccrualState?: number;
		AccrualStateChangedAt?: string;
		AccrualAttempts?: number;
		MarkedPaidUnpaidAt?: string;
		File?: number;
		CustomFieldData?: number;
		RealTime?: boolean;
		AutoProcessed?: boolean;
		AutoRounded?: boolean;
		AutoTimeApproved?: boolean;
		AutoPayRuleApproved?: boolean;
		Metadata?: string;
		ParentId?: number;
		ReviewState?: number;
		Leave?: Record<string, DeputyJsonValue>;
		Staging?: Record<string, DeputyJsonValue>;
		Paycycle?: Record<string, DeputyJsonValue>;
		Parent?: Record<string, DeputyJsonValue>;
		DirtyDeputecPayrateCalculationMetadata?: boolean;
	};
	'resource.timesheetExport.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.timesheetExport.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.timesheetExport.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetExport.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.timesheetExport.getFieldInfo': Record<string, never>;
	'resource.timesheetExport.list': Record<string, never>;
	'resource.timesheetExport.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetExport.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetExport.predict': {
		Label?: string;
		Company?: number;
		CompanyPeriod?: number;
		ExportData?: string;
	};
	'resource.timesheetExport.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.timesheetPayForecast.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.timesheetPayForecast.bulkUpsert': {
		records: Array<DeputyTimesheetPayForecastBulkRecordInput>;
	};
	'resource.timesheetPayForecast.create': {
		Timesheet: number;
		PayRule: number;
		Value?: number;
		Cost?: number;
	};
	'resource.timesheetPayForecast.createOrReplace': {
		Timesheet: number;
		PayRule: number;
		Value?: number;
		Cost?: number;
	};
	'resource.timesheetPayForecast.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayForecast.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.timesheetPayForecast.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayForecast.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.timesheetPayForecast.getFieldInfo': Record<string, never>;
	'resource.timesheetPayForecast.list': Record<string, never>;
	'resource.timesheetPayForecast.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayForecast.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayForecast.predict': {
		Timesheet?: number;
		PayRule?: number;
		Value?: number;
		Cost?: number;
	};
	'resource.timesheetPayForecast.replace': {
		/** Numeric id of the resource */
		id: number;
		Timesheet?: number;
		PayRule?: number;
		Value?: number;
		Cost?: number;
	};
	'resource.timesheetPayForecast.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.timesheetPayForecast.update': {
		/** Numeric id of the resource */
		id: number;
		Timesheet?: number;
		PayRule?: number;
		Value?: number;
		Cost?: number;
	};
	'resource.timesheetPayReturn.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.timesheetPayReturn.bulkUpsert': {
		records: Array<DeputyTimesheetPayReturnBulkRecordInput>;
	};
	'resource.timesheetPayReturn.create': {
		Timesheet: number;
		PayRule: number;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		ToilValue?: number;
		ToilMultiplier?: number;
	};
	'resource.timesheetPayReturn.createOrReplace': {
		Timesheet: number;
		PayRule: number;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		ToilValue?: number;
		ToilMultiplier?: number;
	};
	'resource.timesheetPayReturn.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayReturn.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.timesheetPayReturn.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayReturn.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.timesheetPayReturn.getFieldInfo': Record<string, never>;
	'resource.timesheetPayReturn.list': Record<string, never>;
	'resource.timesheetPayReturn.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayReturn.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayReturn.predict': {
		Timesheet?: number;
		PayRule?: number;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		ToilValue?: number;
		ToilMultiplier?: number;
	};
	'resource.timesheetPayReturn.replace': {
		/** Numeric id of the resource */
		id: number;
		Timesheet?: number;
		PayRule?: number;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		ToilValue?: number;
		ToilMultiplier?: number;
	};
	'resource.timesheetPayReturn.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.timesheetPayReturn.update': {
		/** Numeric id of the resource */
		id: number;
		Timesheet?: number;
		PayRule?: number;
		Overridden?: boolean;
		Value?: number;
		Cost?: number;
		OverrideComment?: string;
		ToilValue?: number;
		ToilMultiplier?: number;
	};
	'resource.timesheetPayReturnDetail.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.timesheetPayReturnDetail.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.timesheetPayReturnDetail.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayReturnDetail.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.timesheetPayReturnDetail.getFieldInfo': Record<string, never>;
	'resource.timesheetPayReturnDetail.list': Record<string, never>;
	'resource.timesheetPayReturnDetail.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayReturnDetail.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.timesheetPayReturnDetail.predict': {
		TimesheetPayReturnId?: number;
		StpClass?: string;
		StpCode?: string;
		IsMultiplier?: boolean;
		MultiplierValue?: number;
		Rate?: number;
		PayRate?: string;
		RemunerationType?: number;
		RateType?: number;
		RateTag?: string;
		ExportCode?: string;
		Level?: string;
		PayrollId?: string;
		TimesheetPayReturn?: Record<string, DeputyJsonValue>;
	};
	'resource.timesheetPayReturnDetail.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.trainingModule.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.trainingModule.bulkUpsert': {
		records: Array<DeputyTrainingModuleBulkRecordInput>;
	};
	'resource.trainingModule.create': {
		Title: string;
		Provider: string;
		ProviderAddress?: number;
		Cost?: number;
		TimeRequiredDays: number;
		RenewalPeriodMonths?: number;
		Comment: string;
	};
	'resource.trainingModule.createOrReplace': {
		Title: string;
		Provider: string;
		ProviderAddress?: number;
		Cost?: number;
		TimeRequiredDays: number;
		RenewalPeriodMonths?: number;
		Comment: string;
	};
	'resource.trainingModule.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.trainingModule.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.trainingModule.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.trainingModule.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.trainingModule.getFieldInfo': Record<string, never>;
	'resource.trainingModule.list': Record<string, never>;
	'resource.trainingModule.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.trainingModule.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.trainingModule.predict': {
		Title?: string;
		Provider?: string;
		ProviderAddress?: number;
		Cost?: number;
		TimeRequiredDays?: number;
		RenewalPeriodMonths?: number;
		Comment?: string;
	};
	'resource.trainingModule.replace': {
		/** Numeric id of the resource */
		id: number;
		Title?: string;
		Provider?: string;
		ProviderAddress?: number;
		Cost?: number;
		TimeRequiredDays?: number;
		RenewalPeriodMonths?: number;
		Comment?: string;
	};
	'resource.trainingModule.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.trainingModule.update': {
		/** Numeric id of the resource */
		id: number;
		Title?: string;
		Provider?: string;
		ProviderAddress?: number;
		Cost?: number;
		TimeRequiredDays?: number;
		RenewalPeriodMonths?: number;
		Comment?: string;
	};
	'resource.trainingRecord.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.trainingRecord.bulkUpsert': {
		records: Array<DeputyTrainingRecordBulkRecordInput>;
	};
	'resource.trainingRecord.create': {
		Employee: number;
		Module: number;
		TrainingDate: string;
		ExpiryDate?: string;
		Active: boolean;
		Comment?: string;
		File?: number;
	};
	'resource.trainingRecord.createOrReplace': {
		Employee: number;
		Module: number;
		TrainingDate: string;
		ExpiryDate?: string;
		Active: boolean;
		Comment?: string;
		File?: number;
	};
	'resource.trainingRecord.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.trainingRecord.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.trainingRecord.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.trainingRecord.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.trainingRecord.getFieldInfo': Record<string, never>;
	'resource.trainingRecord.list': Record<string, never>;
	'resource.trainingRecord.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.trainingRecord.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.trainingRecord.predict': {
		Employee?: number;
		Module?: number;
		TrainingDate?: string;
		ExpiryDate?: string;
		Active?: boolean;
		Comment?: string;
		File?: number;
	};
	'resource.trainingRecord.replace': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		Module?: number;
		TrainingDate?: string;
		ExpiryDate?: string;
		Active?: boolean;
		Comment?: string;
		File?: number;
	};
	'resource.trainingRecord.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.trainingRecord.update': {
		/** Numeric id of the resource */
		id: number;
		Employee?: number;
		Module?: number;
		TrainingDate?: string;
		ExpiryDate?: string;
		Active?: boolean;
		Comment?: string;
		File?: number;
	};
	'resource.webhook.addComment': {
		/** Numeric id of the resource */
		id: number;
		Comment: string;
	};
	'resource.webhook.bulkUpsert': {
		records: Array<DeputyWebhookBulkRecordInput>;
	};
	'resource.webhook.create': {
		Topic: string;
		Filters?: string;
		Address: string;
		Type: string;
		Headers?: string;
		Enabled: boolean;
	};
	'resource.webhook.createOrReplace': {
		Topic: string;
		Filters?: string;
		Address: string;
		Type: string;
		Headers?: string;
		Enabled: boolean;
	};
	'resource.webhook.delete': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.webhook.deleteComment': {
		/** Numeric id of the resource */
		id: number;
		commentId: number;
	};
	'resource.webhook.get': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.webhook.getAsOf': {
		/** Numeric id of the resource */
		id: number;
		/** Unix epoch seconds */
		timestamp: number;
	};
	'resource.webhook.getFieldInfo': Record<string, never>;
	'resource.webhook.list': Record<string, never>;
	'resource.webhook.listComments': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.webhook.listHistory': {
		/** Numeric id of the resource */
		id: number;
	};
	'resource.webhook.predict': {
		Topic?: string;
		Filters?: string;
		Address?: string;
		Type?: string;
		Headers?: string;
		Enabled?: boolean;
	};
	'resource.webhook.replace': {
		/** Numeric id of the resource */
		id: number;
		Topic?: string;
		Filters?: string;
		Address?: string;
		Type?: string;
		Headers?: string;
		Enabled?: boolean;
	};
	'resource.webhook.search': {
		/** Map of search clauses keyed by an arbitrary id (e.g. `s1`, `s2`). Each clause filters one field. */
		search?: Record<
			string,
			{
				/** Field name to filter on (e.g. `Id`, `Employee`). */
				field: string;
				/** Comparison value. Type depends on the field. */
				data: DeputyJsonValue;
				/** Comparison operator. */
				type:
					| 'eq'
					| 'ne'
					| 'gt'
					| 'lt'
					| 'ge'
					| 'le'
					| 'is'
					| 'is not'
					| 'in'
					| 'not in'
					| 'starts'
					| 'contains';
			}
		>;
		/** Map of field name → `asc` or `desc`. */
		sort?: Record<string, 'asc' | 'desc'>;
		/** Pagination offset (0-indexed). */
		start?: number;
		/** Max records per page (server caps at 500). */
		max?: number;
		/** Related ORMs to expand inline (e.g. `["EmployeeObject"]`). */
		join?: Array<string>;
	};
	'resource.webhook.update': {
		/** Numeric id of the resource */
		id: number;
		Topic?: string;
		Filters?: string;
		Address?: string;
		Type?: string;
		Headers?: string;
		Enabled?: boolean;
	};
	'schedule.getFilters': {
		/** Array of location IDs to filter by. */
		locationIds?: Array<number>;
		/** Array of area IDs to filter by. */
		areaIds?: Array<number>;
	};
	'scheduleAgent.listLate': {
		/** Start date (Y-m-d format, e.g., "2024-01-15"). Required. Must be on or before 'endDate'. Required: without it Deputy answers 400 "startDate is required". */
		startDate: string;
		/** End date (Y-m-d format, e.g., "2024-01-16"). Required. Must be on or after 'startDate'. */
		endDate?: string;
		/** Optional - if empty, uses all locations the user has access to. */
		locationIds?: Array<number>;
		/** Pagination cursor for retrieving subsequent pages. */
		cursor?: string;
		/** Results per page (default 50, max 250). */
		limit?: number;
	};
	'scheduleAgent.upsertShifts': {
		/** When true, process the request asynchronously. Returns immediately with operationId and pending count. Use /api/operations/v2/operations/{id} to poll for results. */
		async?: boolean;
		/** Array of shifts to create or update. Maximum 500 items. */
		items?: Array<DeputyScheduleAgentUpsertShiftsRequestUpsertItemInput>;
		/** When true, bypasses soft validation warnings (untrained, on leave, unavailable). Hard validation errors (overlapping shifts, permission denied) are NOT overridable. */
		override?: boolean;
	};
	'scheduleTemplates.create': {
		locationIds?: Array<number>;
		shiftIds?: Array<number>;
		name?: string;
		description?: string;
		viewType?: DeputyModelViewTypeInput;
		start?: string;
		end?: string;
		override?: boolean;
		areaIds?: Array<number>;
		employeeIds?: Array<number>;
	};
	'scheduleTemplates.deleteMany': {
		templateIds?: Array<number>;
	};
	'scheduleTemplates.load': {
		templateIds?: Array<number>;
		viewType?: DeputyModelViewTypeInput;
		locationIds?: Array<number>;
		targetDate?: string;
		areaIds?: Array<number>;
		employeeIds?: Array<number>;
	};
	'sessions.listHistory': {
		/** Required: without it Deputy answers 400 "Time range is required.". */
		startTime: string;
		/** Required: without it Deputy answers 400 "Time range is required.". */
		endTime: string;
		userId?: string;
		action?: string;
		recordType?: string;
		cursor?: string;
		limit?: number;
	};
	'shifts.approveBids': {
		shifts?: Array<number>;
		employee?: number;
		override?: boolean;
	};
	'shifts.autoBuild': {
		startDate?: string;
		endDate?: string;
		areaIds?: Array<number>;
		weeksOfHistory?: number;
	};
	'shifts.autoFill': {
		shiftIds?: Array<number>;
		employeeIds?: Array<number>;
	};
	'shifts.cancelOffers': {
		shiftIds?: Array<number>;
		employeeIds?: Array<number>;
		role?: DeputyV2modelRoleInput;
	};
	'shifts.checkConsent': {
		shifts?: Array<DeputyScheduleShiftCheckConsentRequestShiftInput>;
		config?: DeputyScheduleShiftCheckConsentRequestConfigInput;
	};
	'shifts.confirmSwap': {
		sourceShiftIds?: Array<number>;
		targetShiftIds?: Array<number>;
		role?: DeputyV2modelRoleInput;
		trial?: boolean;
		override?: boolean;
	};
	'shifts.copy': {
		/** Start date of the shifts to copy. Format: YYYY-MM-DD (e.g., "2023-03-11"). Required for pattern 1. */
		startDate?: string;
		/** End date of the shifts to copy (inclusive). Format: YYYY-MM-DD (e.g., "2023-03-18"). Required for pattern 1. */
		endDate?: string;
		/** Array of area IDs to filter shifts for copying. If empty, all areas are included. Used for pattern 1. */
		areas?: Array<number>;
		/** Target dates to copy shifts to. Format: YYYY-MM-DD. Each date will receive copies of the source shifts. Mutually exclusive with dayOffsets. */
		targetDates?: Array<string>;
		/** View type that determines which shifts are included in the copy operation. Required when using targetDates. Not required when using dayOffsets. */
		viewType?: DeputyModelViewTypeInput;
		/** Array of specific shift IDs to copy. Used for pattern 2. If provided, startDate, endDate, and areas are ignored. */
		shiftIds?: Array<number>;
		/** Day offsets for copying shifts. Each value is the number of days to offset from source shift dates. Mutually exclusive with targetDates. When provided, viewType is not required. */
		dayOffsets?: Array<number>;
	};
	'shifts.create': {
		/** The shift data to create. Must include required fields such as start/end times, employee and area. */
		shift?: DeputyModelShiftRequestInput;
		/** Optional override settings that bypass normal validation rules during creation. */
		override?: DeputyModelShiftOverrideInput;
	};
	'shifts.createConsents': {
		consents?: Array<DeputyModelConsentInput>;
	};
	'shifts.declineBids': {
		employee?: number;
		status?: DeputyModelDeclineStatusInput;
		shifts?: Array<number>;
	};
	'shifts.declineSwap': {
		sourceShiftIds?: Array<number>;
		targetShiftIds?: Array<number>;
		message?: string;
		role?: DeputyV2modelRoleInput;
	};
	'shifts.delete': {
		id: number;
	};
	'shifts.deleteMatching': {
		/** The ID of the shift to delete. */
		id?: number;
		override?: DeputyScheduleShiftDeleteShiftRequestDeleteDataOverrideInput;
	};
	'shifts.deleteOpenInvitations': {
		id: number;
		employees?: Array<number>;
	};
	'shifts.get': {
		/** The ID of the shift to retrieve. */
		id: number;
		/** If true, includes additional metadata such as locations, areas, and employee profiles. */
		expandMetadata?: boolean;
		/** Determines the context of the viewer, affecting what data is returned and permissions checked. - EMPLOYEE: Employee context - returns data visible as an employee. - MANAGER: Manager context - returns full manager-level data and permissions. */
		viewContext?: 'EMPLOYEE' | 'MANAGER';
	};
	'shifts.getBidsStatusCounts': {
		/** The ID of the shift to retrieve. */
		id: number;
		/** If true, includes additional metadata such as locations, areas, and employee profiles. */
		expandMetadata?: boolean;
		/** Determines the context of the viewer, affecting what data is returned and permissions checked. - EMPLOYEE: Employee context - returns data visible as an employee. - MANAGER: Manager context - returns full manager-level data and permissions. */
		viewContext?: 'EMPLOYEE' | 'MANAGER';
	};
	'shifts.getCopyStatus': {
		/** The job ID returned from the copy operation. */
		jobId: string;
	};
	'shifts.getDefaults': {
		date?: string;
		start?: string;
		end?: string;
		area?: number;
	};
	'shifts.getManyDefaults': {
		dates?: Array<string>;
		areas?: Array<number>;
	};
	'shifts.getOpenStatusCounts': {
		/** The ID of the shift to retrieve. */
		id: number;
		/** If true, includes additional metadata such as locations, areas, and employee profiles. */
		expandMetadata?: boolean;
		/** Determines the context of the viewer, affecting what data is returned and permissions checked. - EMPLOYEE: Employee context - returns data visible as an employee. - MANAGER: Manager context - returns full manager-level data and permissions. */
		viewContext?: 'EMPLOYEE' | 'MANAGER';
	};
	'shifts.getPendingSwap': {
		shiftId: number;
	};
	'shifts.getPermissions': {
		id: number;
	};
	'shifts.getPublishStatus': {
		jobId: string;
	};
	'shifts.link': {
		sourceShiftIds?: Array<number>;
		override?: DeputyModelShiftOverrideInput;
		newShift?: DeputyModelShiftRequestInput;
	};
	'shifts.list': {
		/** Filters shifts starting at or after this time. Format: ISO8601 datetime (e.g., "2023-03-11T13:45:00+11:00"). Default: 7 days ago from today. */
		start?: string;
		/** Filters shifts starting before this time (exclusive). Format: ISO8601 datetime (e.g., "2023-03-11T18:45:00+11:00"). Default: today at 00:00:00. */
		end?: string;
		/** Mandatory field. Filters shifts for a specific employee ID. Required: without it Deputy answers 403 "You do not have permission to view shift assigned to others". */
		employee: string;
		/** Not implemented. */
		timesheet?: string;
		/** Filters shifts by published status (PUBLISHED, UNPUBLISHED, etc.). - NOT_SPECIFIED: Not specified - TRUE: Published - ALL: Both published and unpublished - FALSE: Unpublished only */
		published?: 'NOT_SPECIFIED' | 'TRUE' | 'ALL' | 'FALSE';
		/** Pagination cursor from a previous response. Used to fetch the next page of results. */
		cursor?: string;
		/** Maximum number of shifts to return in a single response. Used for pagination. */
		limit?: number;
		/** If true, includes additional metadata such as custom field definitions. */
		expandMetadata?: boolean;
	};
	'shifts.listAggregated': {
		/** Filters shifts starting at/after start e.g. 2023-03-11T13:45:00, default -7 days from today. */
		start?: string;
		/** Filters shift starting before end exclusively e.g. 2023-03-11T18:45:00, default today at 00:00:00. */
		end?: string;
		/** Filters shifts for an employee ID. Required: without it Deputy answers 500 "You do not have permission to view shift assigned to others". */
		employee: string;
		/** Filters shifts for matched or unmatched timesheet. */
		timesheet?: string;
		/** Filters shifts for published status. - NOT_SPECIFIED: Not specified - TRUE: Published - ALL: Both published and unpublished - FALSE: Unpublished only */
		published?: 'NOT_SPECIFIED' | 'TRUE' | 'ALL' | 'FALSE';
		/** Aggregation frequency. */
		frequency?: 'DAILY' | 'WEEKLY';
		/** Omit empty periods in response array. */
		omitEmptyPeriod?: boolean;
		/** If true, includes additional metadata such as custom field definitions and more. */
		expandMetadata?: boolean;
	};
	'shifts.listHistory': {
		/** The ID of the shift to retrieve. */
		id: number;
		/** If true, includes additional metadata such as locations, areas, and employee profiles. */
		expandMetadata?: boolean;
		/** Determines the context of the viewer, affecting what data is returned and permissions checked. - EMPLOYEE: Employee context - returns data visible as an employee. - MANAGER: Manager context - returns full manager-level data and permissions. */
		viewContext?: 'EMPLOYEE' | 'MANAGER';
	};
	'shifts.listLog': {
		/** The ID of the shift to retrieve. */
		id: number;
		/** If true, includes additional metadata such as locations, areas, and employee profiles. */
		expandMetadata?: boolean;
		/** Determines the context of the viewer, affecting what data is returned and permissions checked. - EMPLOYEE: Employee context - returns data visible as an employee. - MANAGER: Manager context - returns full manager-level data and permissions. */
		viewContext?: 'EMPLOYEE' | 'MANAGER';
	};
	'shifts.listOpen': {
		start?: string;
		end?: string;
		employee?: string;
		limit?: number;
		cursor?: string;
		/** If true, includes additional metadata such as custom field definitions. */
		expandMetadata?: boolean;
	};
	'shifts.listOpenInvitations': {
		/** The ID of the shift to retrieve. */
		id: number;
		/** If true, includes additional metadata such as locations, areas, and employee profiles. */
		expandMetadata?: boolean;
		/** Determines the context of the viewer, affecting what data is returned and permissions checked. - EMPLOYEE: Employee context - returns data visible as an employee. - MANAGER: Manager context - returns full manager-level data and permissions. */
		viewContext?: 'EMPLOYEE' | 'MANAGER';
	};
	'shifts.listOpenPendingApproval': {
		/** DEPRECATED: This field is ignored. Full data is always returned regardless of this value. */
		countOnly?: boolean;
		locationMode?: DeputyOpenShiftPendingApprovalsRequestDataLocationModeInput;
		locationIds?: Array<number>;
		cursor?: string;
		limit?: number;
		start?: string;
		end?: string;
		/** DEPRECATED: This field is ignored. Metadata is always returned regardless of this value. */
		expandMetadata?: boolean;
	};
	'shifts.listRosters': {
		locationMode?: DeputyLocationModeInput;
		locationIds?: Array<number>;
		start?: string;
		end?: string;
		open?: DeputyGetRostersRequestOpenInput;
		published?: DeputyModelPublishedInput;
		includeEmployeePhoto?: boolean;
		expandMetadata?: boolean;
	};
	'shifts.listSwapsPendingApproval': {
		countOnly?: boolean;
		locationMode?: DeputyLocationModeInput;
		locationIds?: Array<number>;
		cursor?: string;
		limit?: number;
	};
	'shifts.notifyOffers': {
		shiftIds?: Array<number>;
		employeeIds?: Array<number>;
		replacedEmployeeId?: number;
		message?: string;
		locationIds?: Array<number>;
	};
	'shifts.patchMany': {
		data?: DeputyBulkPatchRequestPatchDataInput;
		/** Array of field names to update. Only fields listed here will be modified (e.g., ["employee", "isOpen"]). */
		patchMask?: Array<string>;
	};
	'shifts.previewPublish': {
		locationIds?: Array<number>;
		locationMode?: DeputyLocationModeInput;
		startDate?: string;
		endDate?: string;
		status?: DeputyPublishPreviewPublishPreviewStatusInput;
	};
	'shifts.publish': {
		shiftIds?: Array<number>;
		notificationMode?: DeputyModelPublishNotificationModeInput;
		isAllLocationsMode?: boolean;
		force?: boolean;
		start?: string;
		end?: string;
	};
	'shifts.recommendSwap': {
		shiftIds?: Array<number>;
		employeeIds?: Array<number>;
		limit?: number;
		cursor?: string;
		expandMetadata?: boolean;
	};
	'shifts.resave': {
		shifts?: Array<DeputyScheduleShiftResaveRequestShiftInput>;
	};
	'shifts.resumePublish': {
		jobId: string;
	};
	'shifts.searchMine': {
		locationMode?: DeputyLocationModeInput;
		locationIds?: Array<number>;
		start?: string;
		end?: string;
		/** If true, includes additional metadata such as custom field definitions. */
		expandMetadata?: boolean;
	};
	'shifts.split': {
		sourceShiftId?: number;
		override?: DeputyModelShiftOverrideInput;
		newShifts?: Array<DeputyScheduleShiftNewShiftsInput>;
	};
	'shifts.suggestEmployees': {
		area?: number;
		start?: string;
		end?: string;
		mealbreakDuration?: number;
		children?: Array<DeputyShiftSuggestionRequestChildShiftInput>;
		filters?: DeputyRequestFiltersInput;
		shiftId?: number;
		cursor?: string;
		limit?: number;
	};
	'shifts.update': {
		id: number;
		shift?: DeputyTenantschedulev2modelShiftInput;
		override?: DeputyModelShiftOverrideInput;
	};
	'shifts.updateMany': {
		/** Array of field masks specifying which fields should be updated. Only fields listed here will be modified. */
		fieldMasks?: Array<
			| 'EMPLOYEE'
			| 'START'
			| 'END'
			| 'MEAL_BREAK'
			| 'REST_BREAK'
			| 'AREA'
			| 'COMMENT'
			| 'PUBLISH'
			| 'OPEN'
			| 'APPROVAL_REQUIRED'
		>;
		/** Field values to apply to all shifts in the update. */
		fields?: DeputyBulkUpdateFieldsInput;
		/** Array of shift IDs to update. */
		shifts?: Array<DeputyModelBulkUpdateShiftInput>;
	};
	'shifts.updateOpenShiftStatus': {
		id: number;
		status?: DeputyUpdateOpenShiftStatusRequestUpdateOpenShiftStatusInput;
	};
	'shifts.upsertMany': {
		/** Array of shifts to create or update. */
		items?: Array<DeputyScheduleShiftBulkUpsertRequestUpsertItemInput>;
		/** If true, skips counting child shifts in the operation result. Useful for performance when dealing with many shifts with children. */
		skipCountChildren?: boolean;
	};
	'shifts.validate': {
		shifts?: Array<DeputyModelExternalShiftInput>;
	};
	'subscription.get': Record<string, never>;
	'subscription.listAddOns': Record<string, never>;
	'subscription.updateAddOns': {
		productIdentifier?: string;
		isTrial?: boolean;
		promoCode?: string;
	};
	'supervise.employees.addLocation': {
		/** The employee id record */
		employeeId: number;
		/** The id of the location being associated with */
		locationId: number;
		/** Identifier of an EmployeeAgreement to assign if it exists for the given Employee. Omit this to create a new agreement */
		intAgreementId?: number;
		/** Sets the Employees Primary Location & Employee Workplace to that of the provided Company Id. Omit this to keep existing allocations */
		blnSetPrimary?: boolean;
	};
	'supervise.employees.delete': {
		employeeId: number;
	};
	'supervise.employees.get': {
		employeeId: number;
	};
	'supervise.employees.getShiftInfo': {
		employeeId: string;
	};
	'supervise.employees.invite': {
		employeeId: number;
	};
	'supervise.employees.list': Record<string, never>;
	'supervise.employees.reactivate': {
		employeeId: number;
	};
	'supervise.employees.removeLocation': {
		/** The employee id record */
		employeeId: number;
		/** The id of the location being associated with */
		locationId: number;
	};
	'supervise.employees.setAwardFromLibrary': {
		employeeId: number;
		/** Country code for the award. Can be find in the awards library list */
		strCountryCode: string;
		/** The award code for the library award to apply. */
		strAwardCode: string;
		arrAgreementId?: Array<number>;
	};
	'supervise.employees.terminate': {
		employeeId: number;
	};
	'supervise.employees.update': {
		employeeId: number;
		Phone: string;
	};
	'supervise.leave.listForEmployee': {
		employeeId: string;
	};
	'supervise.rosters.getRecommendations': {
		/** The roster id */
		rosterId: number;
	};
	'supervise.rosters.listRecent': Record<string, never>;
	'supervise.timesheets.end': {
		/** Record id of the timesheet to stop */
		intTimesheetId: number;
		/** Number of minutes taken as a meal break in the timesheet period */
		intMealbreakMinute: number;
	};
	'supervise.timesheets.getDetails': {
		/** The timesheet id record */
		timesheetId: number;
	};
	'supervise.timesheets.pause': {
		/** Record id of the timesheet to stop */
		intTimesheetId: number;
		/** Number of minutes taken as a meal break in the timesheet period */
		intMealbreakMinute: number;
	};
	'supervise.timesheets.start': {
		/** The id of the location the area the timesheet is for */
		intOpunitId: number;
		/** The id record of the employee for who the timesheet is for */
		intEmployeeId: number;
	};
	'supervise.unavailability.listForEmployee': {
		employeeId: string;
	};
	'time.get': Record<string, never>;
	'time.getForLocation': {
		/** The location id record */
		locationId: number;
	};
	'timesheetApproval.addComment': {
		parent: number;
		content?: string;
		creator?: number;
	};
	'timesheetApproval.approve': {
		id: number;
		/** omit this value to fall back to pay calculation/forecast. */
		setPayReturns?: DeputyTsaTimesheetPayReturnOverrideRequestInput;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.approveMany': {
		query?: DeputyTimesheetBatchRequestQueryInput;
	};
	'timesheetApproval.approveRoster': {
		id: number;
		/** omit this value to fall back to pay calculation/forecast. */
		setPayReturns?: DeputyTsaTimesheetPayReturnOverrideRequestInput;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.approveRosterSync': {
		id: number;
		/** omit this value to fall back to pay calculation/forecast. */
		setPayReturns?: DeputyTsaTimesheetPayReturnOverrideRequestInput;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.approveSync': {
		id: number;
		/** omit this value to fall back to pay calculation/forecast. */
		setPayReturns?: DeputyTsaTimesheetPayReturnOverrideRequestInput;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.approveTime': {
		id: number;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.approveTimeMany': {
		query?: DeputyTimesheetBatchRequestQueryInput;
	};
	'timesheetApproval.approveTimeRoster': {
		id: number;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.approveTimeRosterSync': {
		id: number;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.approveTimeSync': {
		id: number;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.cancelDisputeAttestation': {
		id: number;
	};
	'timesheetApproval.confirmAttestation': {
		id: number;
	};
	'timesheetApproval.create': {
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		rosterId?: number;
		discarded?: boolean;
		payRuleApproved?: boolean;
		timeApproved?: boolean;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
		inProgress?: boolean;
	};
	'timesheetApproval.discard': {
		id: number;
	};
	'timesheetApproval.discardMany': {
		query?: DeputyTimesheetBatchRequestQueryInput;
	};
	'timesheetApproval.discardRoster': {
		id: number;
	};
	'timesheetApproval.disputeAttestation': {
		id: number;
		reason?: string;
	};
	'timesheetApproval.endShift': {
		id: number;
	};
	'timesheetApproval.forecastMany': {
		query?: DeputyTimesheetBatchRequestQueryInput;
	};
	'timesheetApproval.getApplicableRangeSummary': {
		id: number;
	};
	'timesheetApproval.getConfig': {
		includeExportableLeaveRuleIds?: boolean;
	};
	'timesheetApproval.getPayReturnRates': {
		id: number;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setPayReturns?: DeputyTsaTimesheetPayReturnOverrideRequestInput;
	};
	'timesheetApproval.getPaySuggestion': {
		id: number;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.getRoster': {
		rosterId: number;
	};
	'timesheetApproval.listEmployeesByStatus': {
		/** start of date range, inclusive, `Y-m-d` */
		dateFrom?: string;
		/** end of date range, inclusive, `Y-m-d` */
		dateTo?: string;
		/** pagination cursor for getting next page of results */
		cursor?: string;
		/** maximum number of employee IDs to return (default 50) */
		limit?: number;
		/** filter by operational unit area IDs */
		areaIds?: Array<number>;
		/** search employees by first name, last name, or display name */
		employeeNameQuery?: string;
		/** filter by employee location IDs (employee.company) */
		leaveLocationIds?: Array<number>;
		/** filter by timesheet review state */
		reviewState?: string;
		/** restrict results to specific subordinate employee IDs */
		subordinateEmployeeIds?: Array<number>;
	};
	'timesheetApproval.listQuestions': {
		timesheetId: number;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
	};
	'timesheetApproval.markPaid': {
		id: number;
		startDate?: string;
		endDate?: string;
	};
	'timesheetApproval.markPaidMany': {
		ids?: Array<number>;
		startDate?: string;
		endDate?: string;
		payCycleIds?: Array<number>;
	};
	'timesheetApproval.markUnpaid': {
		id: number;
		startDate?: string;
		endDate?: string;
	};
	'timesheetApproval.markUnpaidMany': {
		ids?: Array<number>;
		startDate?: string;
		endDate?: string;
		payCycleIds?: Array<number>;
	};
	'timesheetApproval.reapprove': {
		id: number;
		/** omit this value to fall back to pay calculation/forecast. */
		setPayReturns?: DeputyTsaTimesheetPayReturnOverrideRequestInput;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.reinstate': {
		id: number;
	};
	'timesheetApproval.resolveDisputedAttestation': {
		id: number;
		reason?: string;
	};
	'timesheetApproval.suggestRounding': {
		id: number;
		operationalUnitId?: number;
		startTime?: string;
		endTime?: string;
		mealbreak?: string;
		childTimesheets?: Array<DeputyTsaChildTimesheetRequestInput>;
	};
	'timesheetApproval.unapprovePay': {
		id: number;
	};
	'timesheetApproval.unapprovePayMany': {
		query?: DeputyTimesheetBatchRequestQueryInput;
	};
	'timesheetApproval.unapproveTime': {
		id: number;
	};
	'timesheetApproval.unapproveTimeMany': {
		query?: DeputyTimesheetBatchRequestQueryInput;
	};
	'timesheetApproval.update': {
		id: number;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetApproval.validateCreate': {
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		rosterId?: number;
		discarded?: boolean;
		payRuleApproved?: boolean;
		timeApproved?: boolean;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
		inProgress?: boolean;
	};
	'timesheetApproval.validateUpdate': {
		id: number;
		setProperties?: DeputyTsaTimesheetPropertyRequestInput;
		setAnswers?: DeputyTsaTimesheetQuestionSubmitAnswersRequestInput;
		setChildTimesheets?: DeputyTsaTimesheetChildrenRequestInput;
	};
	'timesheetExport.getConfig': Record<string, never>;
	'timesheetExport.getFeatureStatus': Record<string, never>;
	'timesheetExport.getRateSummary': {
		filters?: DeputyModelSummaryFiltersInput;
		bulkSelection?: DeputyModelSummaryBulkSelectionInput;
	};
	'timesheetExport.getSummary': {
		filters?: DeputyModelSummaryFiltersInput;
		bulkSelection?: DeputyModelSummaryBulkSelectionInput;
	};
	'timesheetExport.listPayPeriodFilters': Record<string, never>;
	'timesheetExport.refreshEmployeeFilters': Record<string, never>;
	'timesheetExport.refreshLocationFilters': Record<string, never>;
	'timesheetExport.refreshPayCenterFilters': {
		companyPeriods?: DeputyModelCompanyPeriodsInput;
		payCalendar?: DeputyModelPayCalendarOptionInput;
		dateRange?: DeputyModelDateRangeInput;
	};
	'timesheets.autoEnd': {
		id: string;
	};
	'timesheets.create': {
		id?: number;
		employeeId?: number;
		employeeHistoryId?: number;
		employeeAgreementId?: number;
		start?: string;
		end?: string;
		mealBreak?: number;
		mealBreakSlots?: Array<DeputyModelBreakInput>;
		slots?: string;
		totalTime?: number;
		totalTimeInvoiced?: number;
		cost?: number;
		shiftId?: number;
		comments?: Array<string>;
		isDisputed?: boolean;
		isTimeApproved?: boolean;
		approvedById?: number;
		isDiscarded?: boolean;
		validationFlag?: DeputyModelValidationFlagInput;
		areaId?: number;
		isInProgress?: boolean;
		isLeave?: boolean;
		leaveId?: number;
		leaveRuleId?: number;
		isInvoiced?: boolean;
		invoiceComment?: string;
		isPayRuleApproved?: boolean;
		isExported?: boolean;
		stagingId?: number;
		isPayStaged?: boolean;
		payCycleId?: number;
		fileId?: number;
		customFieldDataId?: number;
		isRealTime?: boolean;
		isAutoProcessed?: boolean;
		isAutoRounded?: boolean;
		isAutoTimeApproved?: boolean;
		isAutoPayRuleApproved?: boolean;
		parentId?: number;
		children?: Array<DeputyModelChildTimesheetInput>;
		employeeComment?: string;
		areaName?: string;
		locationId?: number;
		locationName?: string;
		createdById?: number;
		createdAt?: string;
		modifiedAt?: string;
		payReturns?: Array<DeputyModelTimesheetPayReturnInput>;
		startTimeLocalized?: string;
		endTimeLocalized?: string;
	};
	'timesheets.delete': {
		id: string;
	};
	'timesheets.end': {
		id: string;
		recordIP?: boolean;
		start?: string;
		end?: string;
		employeeComment?: string;
		children?: Array<DeputyModelChildTimesheetInput>;
		mealBreakSlots?: Array<DeputyModelMealBreakInput>;
		customFields?: Array<DeputyTenantsharedv2modelCustomFieldInput>;
		geoLocation?: DeputyModelGeoLocationInput;
		fileId?: number;
		areaId?: number;
	};
	'timesheets.export': {
		locationId?: number;
		start?: string;
		end?: string;
		markAsPaid?: boolean;
		label?: string;
		isAllLocations?: boolean;
	};
	'timesheets.get': {
		id: string;
	};
	'timesheets.list': {
		/** format ISO8601 eg 2024-06-25T13:45:00+01:00. */
		start?: string;
		/** format ISO8601 eg 2024-06-25T13:45:00+01:00. */
		end?: string;
		employeeId?: string;
		cursor?: string;
		limit?: number;
		locationIds?: string;
		inProgress?: boolean;
		/** Sort by field with direction, e.g., "start DESC", "id ASC", "createdAt DESC" Currently supporting id, start, end, createdAt. */
		orderBy?: string;
		excludeLeave?: boolean;
	};
	'timesheets.listForExport': {
		exportId: string;
		cursor?: string;
	};
	'timesheets.pause': {
		breakId?: number;
		breakAction?: DeputyModelBreakActionInput;
		employeeId?: number;
	};
	'timesheets.start': {
		id?: string;
		recordIP?: boolean;
		areaId?: number;
		employeeComment?: string;
		customFields?: Array<DeputyTenantsharedv2modelCustomFieldInput>;
		fileId?: number;
		employeeId?: number;
		geoLocation?: DeputyModelGeoLocationInput;
	};
	'timesheets.update': {
		id: string;
		recordIP?: boolean;
		employeeComment?: string;
		start?: string;
		customFields?: Array<DeputyTenantsharedv2modelCustomFieldInput>;
		mealBreakMinute?: number;
		areaId?: number;
		mealBreakSlots?: DeputyModelMealBreakSlotsWrapperInput;
	};
	'weather.getLocationDaily': {
		/** location id of the weather data */
		locationId: number;
		/** from date of the weather data */
		fromDate: string;
		/** to date of the weather data */
		toDate: string;
		/** measurement units E.g. Celcius or Farenheit */
		unit: 'DEFAULT_UNIT' | 'METRIC' | 'IMPERIAL';
	};
	'webhooks.trigger': {
		webhookTopic?: string;
		entityIds?: Array<string>;
		reason?: string;
		options?: DeputyModelWebhookTriggerOptionsInput;
	};
	'webhooks.triggerBulk': {
		requests?: Array<DeputyWebhookTriggersTriggerRequestInput>;
		parallelProcessing?: boolean;
		maxConcurrent?: number;
	};
};

export type DeputyOperationOutputs = {
	'accessRoles.create': DeputyAccessManagementCreateRoleResponse;
	'accessRoles.delete': DeputyAccessManagementDeleteRoleResponse;
	'accessRoles.get': DeputyAccessManagementGetEmployeeRoleResponse;
	'accessRoles.getPrivilegeHierarchy': DeputyAccessManagementGetPrivilegeHierarchyResponse;
	'accessRoles.list': DeputyAccessManagementListRoleResponse;
	'accessRoles.listEmployees': DeputyAccessManagementListEmployeeByRoleResponse;
	'accessRoles.listHistory': DeputyAccessManagementListEmployeeRoleHistoryResponse;
	'accessRoles.update': DeputyV2AccessManagementUpdateRoleResponse;
	'accountStats.getPayCalendarCoverage': DeputyAccountStatsGetPayCalendarCoverageResponse;
	'accountStats.getPayRateCoverage': DeputyAccountStatsGetPayRateCoverageResponse;
	'agreedHours.archiveVersion': DeputyAgreedHourArchiveResponse;
	'agreedHours.consent': DeputyAgreedHourConsentResponse;
	'agreedHours.delete': DeputyAgreedHourDeleteResponse;
	'agreedHours.diffVersions': DeputyAgreedHourDiffResponse;
	'agreedHours.get': DeputyAgreedHourGetResponse;
	'agreedHours.getConfiguration': DeputyAgreedHourGetConfigurationResponse;
	'agreedHours.getConsentRecords': DeputyAgreedHourConsentRecordsResponse;
	'agreedHours.getCurrent': DeputyAgreedHourGetResponse;
	'agreedHours.getVersion': DeputyAgreedHourGetResponse;
	'agreedHours.listCommonAreas': DeputyAgreedHourGetAreasResponse;
	'agreedHours.notify': DeputyAgreedHourEmployeeNotificationResponse;
	'agreedHours.set': DeputyAgreedHourPostResponse;
	'agreedHours.updateMany': DeputyAgreedHourBatchUpdateResponse;
	'aiAssistant.getSettings': DeputySettingsGetSettingsResponse;
	'areaRates.batchSave': DeputyAreaRateBatchSaveResponse;
	'areaRates.get': DeputyAreaRateGetResponse;
	'areas.create': DeputyAreaProfileCreateResponse;
	'areas.delete': DeputyAreaProfileDeleteResponse;
	'areas.get': DeputyAreaProfileGetResponse;
	'areas.list': DeputyAreaProfileListResponse;
	'areas.listByEmployee': DeputyAreaManagementListByEmployeeIdResponse;
	'areas.listInUse': DeputyAreaProfileAreaInUseResponse;
	'areas.listTrainedEmployees': DeputyAreaProfileEmployeeTrainedResponse;
	'areas.update': DeputyAreaProfileUpdateResponse;
	'availability.delete': DeputyAvailabilityDeleteResponse;
	'availability.get': DeputyAvailabilityGetResponse;
	'availability.list': DeputyAvailabilityListResponse;
	'business.getDetails': DeputyBusinessDetailsGetBusinessDetailsResponse;
	'business.updateDetails': DeputyBusinessDetailsUpdateBusinessDetailsResponse;
	'businessSettings.get': DeputyBusinessSettingGetSettingResponse;
	'businessSettings.getTemplate': DeputyBusinessSettingTemplateResponse;
	'businessSettings.listRoleIdsWithTwoFactor': DeputyBusinessSettingGetEmployeeRoleIDsWithTwoFAEnforcedResponse;
	'businessSettings.listVisibleEmployeeRoles': DeputyBusinessSettingGetAllVisibleEmployeeRolesResponse;
	'businessSettings.listVisibleEmployeeRolesWithAdvisor': DeputyBusinessSettingGetAllVisibleEmployeeRolesIncludeAdvisorResponse;
	'chat.getEmployeesShiftStatus': DeputyEmployeesShiftStatusGetStatusesResponse;
	'compliance.associateLeaveRules': DeputyLeaveRuleAssociateResponse;
	'compliance.batchSaveContractConfigs': DeputyContractConfigBatchSaveResponse;
	'compliance.batchSavePayRules': DeputyPayRuleBatchSaveResponse;
	'compliance.deletePayRule': DeputyPayRuleDeleteResponse;
	'compliance.exportContractJson': DeputyContractExportJsonResponse;
	'compliance.getContract': DeputyContractGetByIdResponse;
	'compliance.getPayPolicyLatestVersion': DeputyPayPolicyLatestVersionGetLatestVersionResponse;
	'compliance.importContractJson': DeputyContractImportJsonResponse;
	'compliance.listAwards': DeputyAwardListResponse;
	'compliance.listCalculationTypes': DeputyCalculationTypeSearchResponse;
	'compliance.listContractEmployees': DeputyContractGetEmployeesByContractIdResponse;
	'compliance.listContracts': DeputyContractListGetContractListResponse;
	'compliance.listEmployeeRates': DeputyEmployeeRateGetEmployeeRateByContractResponse;
	'compliance.listLeaveRules': DeputyLeaveRuleListResponse;
	'compliance.listPayPolicies': DeputyPayPolicyPayPolicySearchResponse;
	'compliance.saveContractPayRuleOrder': DeputyContractPayRuleOrderingResponse;
	'compliance.unassociateLeaveRule': DeputyLeaveRuleUnassociateResponse;
	'compliance.unassociatePayRule': DeputyPayRuleUnassociateResponse;
	'compliance.updateContract': DeputyContractUpdateResponse;
	'compliance.updateContractJson': DeputyContractUpdateJsonResponse;
	'compliance.updateEmployeeRates': DeputyEmployeeRateUpdateEmployeeRatesResponse;
	'contractLevels.get': DeputyLevelGetByIdResponse;
	'contractLevels.listEmployees': DeputyLevelGetEmployeesByLevelIdResponse;
	'contractLevels.saveMany': DeputyLevelBatchSaveResponse;
	'contractLevels.update': DeputyLevelUpdateResponse;
	'customFields.list': DeputyCustomFieldsGetResponse;
	'customFields.listByRecordType': DeputyCustomFieldsGetResponse;
	'embeddedReports.copyWorkbook': DeputyEmbeddedReportsCopyWorkbookResponse;
	'embeddedReports.createWorkbook': DeputyEmbeddedReportsCreateWorkbookResponse;
	'embeddedReports.deleteWorkbook': DeputyEmbeddedReportsDeleteWorkbookResponse;
	'embeddedReports.generateEmbedUrl': DeputyEmbeddedReportsGenerateURLResponse;
	'embeddedReports.list': DeputyEmbeddedReportsListResponse;
	'embeddedReports.listClassicReports': DeputyEmbeddedReportsListClassicReportsResponse;
	'embeddedReports.listHomeFolderWorkbooks': DeputyEmbeddedReportsListHomeFolderWorkbooksResponse;
	'embeddedReports.listSharedWith': DeputyEmbeddedReportsListSharedWithStatusResponse;
	'embeddedReports.listSharedWithMe': DeputyEmbeddedReportsListSharedWithMeWorkbooksResponse;
	'embeddedReports.listUsersByPermission': DeputyEmbeddedReportsGetUsersByPermissionResponse;
	'embeddedReports.removeSharedAccess': DeputyEmbeddedReportsRemoveSharedWorkbookAccessResponse;
	'embeddedReports.renameWorkbook': DeputyEmbeddedReportsRenameHomeFolderWorkbookResponse;
	'embeddedReports.shareWorkbook': DeputyEmbeddedReportsShareWorkbookResponse;
	'employeeAgreements.delete': DeputyEmployeeAgreementDeleteResponse;
	'employeeAgreements.get': DeputyEmployeeAgreementGetResponse;
	'employeeAgreements.list': DeputyEmployeeAgreementListResponse;
	'employeeOnboarding.countRemainingPromoUsages': DeputyEmployeeOnboardingUsageGetCountRemainingPromoUsagesResponse;
	'employeeOnboarding.listStatus': DeputyEmployeeOnboardingListOnboardingStatusResponse;
	'employeeOnboarding.listUpdatedBetween': DeputyEmployeeOnboardingExportListEmployeesByDateRangeResponse;
	'employeeProfiles.get': DeputyEmployeeProfileGetResponse;
	'employeeProfiles.list': DeputyEmployeeProfileListResponse;
	'employeeProfiles.listByIds': DeputyEmployeeProfileRetrieveEmployeeProfileByIdsAndCustomFiltersResponse;
	'employeeProfiles.listHistory': DeputyEmployeeProfileHistoryGetResponse;
	'employeeSentiment.getLocationSummary': DeputyEmployeeSentimentAggregateResponse;
	'employeeSentiment.getLocationWeeklySummary': DeputyEmployeeSentimentGetWeeklyAggregatedResponse;
	'employeeSentiment.getSettings': DeputyEmployeeSentimentGetSettingsResponse;
	'employeeSentiment.getSummary': DeputyEmployeeSentimentAggregateResponse;
	'employeeSentiment.getWeeklySummary': DeputyEmployeeSentimentGetWeeklyAggregatedResponse;
	'employees.create': DeputyEmployeesCreateResponse;
	'employees.createMany': DeputyEmployeesCreateBulkResponse;
	'employees.get': DeputyEmployeesGetResponse;
	'employees.getStandardDayHours': DeputyEmployeeStandardDayGetResponse;
	'employees.list': DeputyEmployeesListResponse;
	'employees.listPreferences': DeputyEmployeePreferencesListResponse;
	'employees.update': DeputyEmployeesPatchResponse;
	'employees.updateMany': DeputyEmployeesPatchBulkResponse;
	'employees.validateEmails': DeputyEmployeesValidateEmailsResponse;
	'employmentConditions.get': DeputyEmploymentConditionGetResponse;
	'employmentConditions.list': DeputyEmploymentConditionListResponse;
	'employmentContracts.create': DeputyEmploymentContractsCreateResponse;
	'employmentContracts.delete': DeputyEmploymentContractsDeleteResponse;
	'employmentContracts.get': DeputyEmploymentContractsGetResponse;
	'employmentContracts.list': DeputyEmploymentContractsListResponse;
	'employmentContracts.update': DeputyEmploymentContractsUpdateResponse;
	'files.upload': DeputyCreateFileResponse;
	'hr.performOnboardingAction': DeputyHrOnboardingActionHrOnboardingActionResponse;
	'laborModelRules.copy': DeputyLaborModelRuleCopyToLocationsResponse;
	'laborModelRules.create': DeputyLaborModelRuleCreateResponse;
	'laborModelRules.delete': DeputyLaborModelRuleDeleteResponse;
	'laborModelRules.deleteMany': DeputyLaborModelRuleBulkDeleteResponse;
	'laborModelRules.list': DeputyLaborModelRuleGetResponse;
	'laborModelRules.listPendingJobs': DeputyLaborModelRunJobResponse;
	'laborModelRules.run': DeputyLaborModelRunResponse;
	'laborModelRules.update': DeputyLaborModelRuleEditResponse;
	'leave.absences.validate': DeputyLeaveAbsenceValidateLeaveAbsenceResponse;
	'leave.accruals.previewAgreedHoursRecalculation': DeputyLeaveAccrualAgreedHoursRecalculationPreviewResponse;
	'leave.auditLog.list': DeputyLeaveAuditLogListAuditLogsResponse;
	'leave.balances.create': DeputyLeaveBalanceCreateLeaveBalanceResponse;
	'leave.balances.get': DeputyLeaveBalanceGetLeaveBalancesResponse;
	'leave.balances.listForEmployee': DeputyLeaveBalanceListLeaveBalancesForEmployeeResponse;
	'leave.concurrentCap.get': DeputyConcurrentLeaveCapConfigGetConcurrentLeaveCapConfigResponse;
	'leave.config.get': DeputyLeaveConfigGetLeaveConfigResponse;
	'leave.config.update': DeputyLeaveConfigSetLeaveConfigResponse;
	'leave.entitlements.listEmployeesForRule': DeputyLeaveEntitlementsGetEntitledEmployeesByLeaveRuleResponse;
	'leave.entitlements.listForEmployee': DeputyLeaveEntitlementsGetEmployeeLeaveEntitlementsResponse;
	'leave.locationSettings.get': DeputyLeaveLocationSettingsGetLeaveLocationSettingsResponse;
	'leave.nonWorkingDays.list': DeputyLeaveNonWorkingDaysGetLeaveNonWorkingDaysResponse;
	'leave.payRules.countOvertime': DeputyLeavePayRuleCountPayRulesByLeaveRuleIdResponse;
	'leave.requests.create': DeputyLeaveRequestCreateResponse;
	'leave.requests.delete': DeputyLeaveRequestDeleteResponse;
	'leave.requests.get': DeputyLeaveRequestGetResponse;
	'leave.requests.list': DeputyLeaveRequestListResponse;
	'leave.requests.listUpcoming': DeputyLeaveRequestGetUpcomingLeaveForEmployeeResponse;
	'leave.requests.update': DeputyLeaveRequestUpdateResponse;
	'leave.requests.updateExternalId': DeputyLeaveRequestUpdateResponse;
	'leave.rules.listToil': DeputyLeaveRulesListToilLeaveRulesResponse;
	'locations.fetchSettingValues': DeputyLocationSettingKeyValueFetchResponse;
	'locations.fetchSettings': DeputyLocationSettingFetchResponse;
	'locations.get': DeputyLocationProfileGetResponse;
	'locations.list': DeputyLocationProfileListResponse;
	'locations.unarchive': DeputyLocationProfileUnarchiveResponse;
	'locations.updateAddress': DeputyLocationProfileUpdateAddressResponse;
	'locations.updateBusinessNumber': DeputyLocationProfileUpdateBusinessNumberResponse;
	'me.getIncomingShiftOffer': DeputyV2GetIncommingOfferResponse;
	'me.listAlsoWorking': DeputyV2AlsoWorkingResponse;
	'me.listPendingSwaps': DeputyV2GetPendingSwapShiftsResponse;
	'metrics.delete': DeputyMetricsDeleteResponse;
	'metrics.download': DeputyMetricsDownloadResponse;
	'metrics.getBudgetStatus': DeputyMetricsBudgetStatusResponse;
	'metrics.getRaw': DeputyMetricsRawResponse;
	'metrics.upsert': DeputyMetricsUpsertResponse;
	'metrics.upsertMany': DeputyMetricsUpsertResponse;
	'my.leave.list': Array<DeputyLeave>;
	'my.locations.get': {
		Company?: DeputyCompany | null;
		OperationalUnit?: Array<Record<string, DeputyJsonValue>> | null;
		Timesheets?: Array<Record<string, DeputyJsonValue>> | null;
	};
	'my.locations.list': Array<DeputyCompany>;
	'my.rosters.listUpcoming': Array<DeputyRoster>;
	'my.tasks.list': Array<DeputyTask>;
	'my.timesheets.list': Array<DeputyTimesheet>;
	'my.unavailability.list': Array<DeputyEmployeeAvailability>;
	'payCalendars.assignEmployees': DeputyPayCalendarsAssignEmployeesResponse;
	'payCalendars.create': DeputyPayCalendarsCreateResponse;
	'payCalendars.deactivate': DeputyPayCalendarsDeactivateResponse;
	'payCalendars.get': DeputyPayCalendarsGetResponse;
	'payCalendars.list': DeputyPayCalendarsListResponse;
	'payCalendars.listEmployees': DeputyPayCalendarsListAssignedEmployeesResponse;
	'payCalendars.listPayPeriods': DeputyPayCalendarsListPayPeriodsResponse;
	'payCalendars.searchEmployees': DeputyPayCalendarsSearchAssignedEmployeesResponse;
	'payCalendars.update': DeputyPayCalendarsUpdateResponse;
	'payComparison.cancelReports': DeputyPayComparisonGenericReportResponse;
	'payComparison.deleteReports': DeputyPayComparisonGenericReportResponse;
	'payComparison.downloadReport': DeputyPayComparisonDownloadReportResponse;
	'payComparison.listEmployees': DeputyPayComparisonGetEmployeesResponse;
	'payComparison.listReports': DeputyPayComparisonGetReportResponse;
	'payComparison.resubmitReports': DeputyPayComparisonResubmitReportResponse;
	'payComparison.submitReport': DeputyPayComparisonSubmitReportResponse;
	'payroll.listAwardsLibrary': Array<{
		name?: string | null;
		employmentTerm?: number | null;
		CountryCode?: string | null;
		AwardCode?: string | null;
	}>;
	'payrollExportTemplates.create': DeputyPayrollExportTemplatesCreateResponse;
	'payrollExportTemplates.delete': DeputyPayrollExportTemplatesDeleteResponse;
	'payrollExportTemplates.get': DeputyPayrollExportTemplatesGetResponse;
	'payrollExportTemplates.list': DeputyPayrollExportTemplatesListResponse;
	'payrollExportTemplates.update': DeputyPayrollExportTemplatesUpdateResponse;
	'people.listCompanies': DeputyPeopleListCompaniesResponse;
	'people.listContracts': DeputyPeopleListContractsResponse;
	'permissions.list': DeputyGetPermissionResponse;
	'permissions.listEmployeesWithPrivilege': DeputyGetEmployeeIdsWithPrivilegeResponse;
	'permissions.listUsersWithPrivilege': DeputyGetUserIdsWithPrivilegeResponse;
	'reactions.create': DeputyReactionCreateResponse;
	'reactions.delete': DeputyReactionDeleteResponse;
	'reports.create': DeputyGenericReportCreateResponse;
	'reports.exportScheduleVariance': DeputyReportExportScheduleTimesheetSalesResponse;
	'reports.getUrl': DeputyGenericReportUrlResponse;
	'reports.list': DeputyGenericReportListResponse;
	'resource.address.addComment': Record<string, DeputyJsonValue>;
	'resource.address.bulkUpsert': Array<DeputyAddress>;
	'resource.address.create': DeputyAddress;
	'resource.address.createOrReplace': DeputyAddress;
	'resource.address.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.address.deleteComment': {
		success?: boolean | null;
	};
	'resource.address.get': DeputyAddress;
	'resource.address.getAsOf': DeputyAddress;
	'resource.address.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.address.list': Array<DeputyAddress>;
	'resource.address.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.address.listHistory': Array<DeputyAddress>;
	'resource.address.predict': Array<{
		Id?: number | null;
	}>;
	'resource.address.replace': DeputyAddress;
	'resource.address.search': Array<DeputyAddress>;
	'resource.address.update': DeputyAddress;
	'resource.category.addComment': Record<string, DeputyJsonValue>;
	'resource.category.deleteComment': {
		success?: boolean | null;
	};
	'resource.category.get': DeputyCategory;
	'resource.category.getAsOf': DeputyCategory;
	'resource.category.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.category.list': Array<DeputyCategory>;
	'resource.category.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.category.listHistory': Array<DeputyCategory>;
	'resource.category.predict': Array<{
		Id?: number | null;
	}>;
	'resource.category.search': Array<DeputyCategory>;
	'resource.comment.addComment': Record<string, DeputyJsonValue>;
	'resource.comment.deleteComment': {
		success?: boolean | null;
	};
	'resource.comment.get': DeputyComment;
	'resource.comment.getAsOf': DeputyComment;
	'resource.comment.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.comment.list': Array<DeputyComment>;
	'resource.comment.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.comment.listHistory': Array<DeputyComment>;
	'resource.comment.predict': Array<{
		Id?: number | null;
	}>;
	'resource.comment.search': Array<DeputyComment>;
	'resource.company.addComment': Record<string, DeputyJsonValue>;
	'resource.company.deleteComment': {
		success?: boolean | null;
	};
	'resource.company.get': DeputyCompany;
	'resource.company.getAsOf': DeputyCompany;
	'resource.company.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.company.list': Array<DeputyCompany>;
	'resource.company.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.company.listHistory': Array<DeputyCompany>;
	'resource.company.predict': Array<{
		Id?: number | null;
	}>;
	'resource.company.search': Array<DeputyCompany>;
	'resource.companyPeriod.addComment': Record<string, DeputyJsonValue>;
	'resource.companyPeriod.deleteComment': {
		success?: boolean | null;
	};
	'resource.companyPeriod.get': DeputyCompanyPeriod;
	'resource.companyPeriod.getAsOf': DeputyCompanyPeriod;
	'resource.companyPeriod.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.companyPeriod.list': Array<DeputyCompanyPeriod>;
	'resource.companyPeriod.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.companyPeriod.listHistory': Array<DeputyCompanyPeriod>;
	'resource.companyPeriod.predict': Array<{
		Id?: number | null;
	}>;
	'resource.companyPeriod.search': Array<DeputyCompanyPeriod>;
	'resource.contact.addComment': Record<string, DeputyJsonValue>;
	'resource.contact.bulkUpsert': Array<DeputyContact>;
	'resource.contact.create': DeputyContact;
	'resource.contact.createOrReplace': DeputyContact;
	'resource.contact.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.contact.deleteComment': {
		success?: boolean | null;
	};
	'resource.contact.get': DeputyContact;
	'resource.contact.getAsOf': DeputyContact;
	'resource.contact.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.contact.list': Array<DeputyContact>;
	'resource.contact.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.contact.listHistory': Array<DeputyContact>;
	'resource.contact.predict': Array<{
		Id?: number | null;
	}>;
	'resource.contact.replace': DeputyContact;
	'resource.contact.search': Array<DeputyContact>;
	'resource.contact.update': DeputyContact;
	'resource.country.addComment': Record<string, DeputyJsonValue>;
	'resource.country.deleteComment': {
		success?: boolean | null;
	};
	'resource.country.get': DeputyCountry;
	'resource.country.getAsOf': DeputyCountry;
	'resource.country.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.country.list': Array<DeputyCountry>;
	'resource.country.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.country.listHistory': Array<DeputyCountry>;
	'resource.country.predict': Array<{
		Id?: number | null;
	}>;
	'resource.country.search': Array<DeputyCountry>;
	'resource.customAppData.addComment': Record<string, DeputyJsonValue>;
	'resource.customAppData.deleteComment': {
		success?: boolean | null;
	};
	'resource.customAppData.get': DeputyCustomAppData;
	'resource.customAppData.getAsOf': DeputyCustomAppData;
	'resource.customAppData.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.customAppData.list': Array<DeputyCustomAppData>;
	'resource.customAppData.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.customAppData.listHistory': Array<DeputyCustomAppData>;
	'resource.customAppData.predict': Array<{
		Id?: number | null;
	}>;
	'resource.customAppData.search': Array<DeputyCustomAppData>;
	'resource.customField.addComment': Record<string, DeputyJsonValue>;
	'resource.customField.bulkUpsert': Array<DeputyCustomField>;
	'resource.customField.create': DeputyCustomField;
	'resource.customField.createOrReplace': DeputyCustomField;
	'resource.customField.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.customField.deleteComment': {
		success?: boolean | null;
	};
	'resource.customField.get': DeputyCustomField;
	'resource.customField.getAsOf': DeputyCustomField;
	'resource.customField.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.customField.list': Array<DeputyCustomField>;
	'resource.customField.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.customField.listHistory': Array<DeputyCustomField>;
	'resource.customField.predict': Array<{
		Id?: number | null;
	}>;
	'resource.customField.replace': DeputyCustomField;
	'resource.customField.search': Array<DeputyCustomField>;
	'resource.customField.update': DeputyCustomField;
	'resource.customFieldData.addComment': Record<string, DeputyJsonValue>;
	'resource.customFieldData.bulkUpsert': Array<DeputyCustomFieldData>;
	'resource.customFieldData.create': DeputyCustomFieldData;
	'resource.customFieldData.createOrReplace': DeputyCustomFieldData;
	'resource.customFieldData.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.customFieldData.deleteComment': {
		success?: boolean | null;
	};
	'resource.customFieldData.get': DeputyCustomFieldData;
	'resource.customFieldData.getAsOf': DeputyCustomFieldData;
	'resource.customFieldData.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.customFieldData.list': Array<DeputyCustomFieldData>;
	'resource.customFieldData.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.customFieldData.listHistory': Array<DeputyCustomFieldData>;
	'resource.customFieldData.predict': Array<{
		Id?: number | null;
	}>;
	'resource.customFieldData.replace': DeputyCustomFieldData;
	'resource.customFieldData.search': Array<DeputyCustomFieldData>;
	'resource.customFieldData.update': DeputyCustomFieldData;
	'resource.employee.addComment': Record<string, DeputyJsonValue>;
	'resource.employee.bulkUpsert': Array<DeputyEmployee>;
	'resource.employee.create': DeputyEmployee;
	'resource.employee.createOrReplace': DeputyEmployee;
	'resource.employee.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employee.deleteComment': {
		success?: boolean | null;
	};
	'resource.employee.get': DeputyEmployee;
	'resource.employee.getAsOf': DeputyEmployee;
	'resource.employee.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employee.list': Array<DeputyEmployee>;
	'resource.employee.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employee.listHistory': Array<DeputyEmployee>;
	'resource.employee.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employee.replace': DeputyEmployee;
	'resource.employee.search': Array<DeputyEmployee>;
	'resource.employee.update': DeputyEmployee;
	'resource.employeeAgreement.addComment': Record<string, DeputyJsonValue>;
	'resource.employeeAgreement.bulkUpsert': Array<DeputyEmployeeAgreement>;
	'resource.employeeAgreement.create': DeputyEmployeeAgreement;
	'resource.employeeAgreement.createOrReplace': DeputyEmployeeAgreement;
	'resource.employeeAgreement.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employeeAgreement.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeAgreement.get': DeputyEmployeeAgreement;
	'resource.employeeAgreement.getAsOf': DeputyEmployeeAgreement;
	'resource.employeeAgreement.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employeeAgreement.list': Array<DeputyEmployeeAgreement>;
	'resource.employeeAgreement.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeAgreement.listHistory': Array<DeputyEmployeeAgreement>;
	'resource.employeeAgreement.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeAgreement.replace': DeputyEmployeeAgreement;
	'resource.employeeAgreement.search': Array<DeputyEmployeeAgreement>;
	'resource.employeeAgreement.update': DeputyEmployeeAgreement;
	'resource.employeeAgreementAreaRate.addComment': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeAgreementAreaRate.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeAgreementAreaRate.get': DeputyEmployeeAgreementAreaRate;
	'resource.employeeAgreementAreaRate.getAsOf': DeputyEmployeeAgreementAreaRate;
	'resource.employeeAgreementAreaRate.getFieldInfo': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeAgreementAreaRate.list': Array<DeputyEmployeeAgreementAreaRate>;
	'resource.employeeAgreementAreaRate.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeAgreementAreaRate.listHistory': Array<DeputyEmployeeAgreementAreaRate>;
	'resource.employeeAgreementAreaRate.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeAgreementAreaRate.search': Array<DeputyEmployeeAgreementAreaRate>;
	'resource.employeeAgreementHistory.addComment': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeAgreementHistory.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeAgreementHistory.get': DeputyEmployeeAgreementHistory;
	'resource.employeeAgreementHistory.getAsOf': DeputyEmployeeAgreementHistory;
	'resource.employeeAgreementHistory.getFieldInfo': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeAgreementHistory.list': Array<DeputyEmployeeAgreementHistory>;
	'resource.employeeAgreementHistory.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeAgreementHistory.listHistory': Array<DeputyEmployeeAgreementHistory>;
	'resource.employeeAgreementHistory.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeAgreementHistory.search': Array<DeputyEmployeeAgreementHistory>;
	'resource.employeeAppraisal.addComment': Record<string, DeputyJsonValue>;
	'resource.employeeAppraisal.bulkUpsert': Array<DeputyEmployeeAppraisal>;
	'resource.employeeAppraisal.create': DeputyEmployeeAppraisal;
	'resource.employeeAppraisal.createOrReplace': DeputyEmployeeAppraisal;
	'resource.employeeAppraisal.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employeeAppraisal.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeAppraisal.get': DeputyEmployeeAppraisal;
	'resource.employeeAppraisal.getAsOf': DeputyEmployeeAppraisal;
	'resource.employeeAppraisal.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employeeAppraisal.list': Array<DeputyEmployeeAppraisal>;
	'resource.employeeAppraisal.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeAppraisal.listHistory': Array<DeputyEmployeeAppraisal>;
	'resource.employeeAppraisal.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeAppraisal.replace': DeputyEmployeeAppraisal;
	'resource.employeeAppraisal.search': Array<DeputyEmployeeAppraisal>;
	'resource.employeeAppraisal.update': DeputyEmployeeAppraisal;
	'resource.employeeAvailability.addComment': Record<string, DeputyJsonValue>;
	'resource.employeeAvailability.bulkUpsert': Array<DeputyEmployeeAvailability>;
	'resource.employeeAvailability.create': DeputyEmployeeAvailability;
	'resource.employeeAvailability.createOrReplace': DeputyEmployeeAvailability;
	'resource.employeeAvailability.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employeeAvailability.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeAvailability.get': DeputyEmployeeAvailability;
	'resource.employeeAvailability.getAsOf': DeputyEmployeeAvailability;
	'resource.employeeAvailability.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employeeAvailability.list': Array<DeputyEmployeeAvailability>;
	'resource.employeeAvailability.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeAvailability.listHistory': Array<DeputyEmployeeAvailability>;
	'resource.employeeAvailability.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeAvailability.replace': DeputyEmployeeAvailability;
	'resource.employeeAvailability.search': Array<DeputyEmployeeAvailability>;
	'resource.employeeAvailability.update': DeputyEmployeeAvailability;
	'resource.employeeContractedHours.addComment': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeContractedHours.bulkUpsert': Array<DeputyEmployeeContractedHours>;
	'resource.employeeContractedHours.create': DeputyEmployeeContractedHours;
	'resource.employeeContractedHours.createOrReplace': DeputyEmployeeContractedHours;
	'resource.employeeContractedHours.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employeeContractedHours.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeContractedHours.get': DeputyEmployeeContractedHours;
	'resource.employeeContractedHours.getAsOf': DeputyEmployeeContractedHours;
	'resource.employeeContractedHours.getFieldInfo': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeContractedHours.list': Array<DeputyEmployeeContractedHours>;
	'resource.employeeContractedHours.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeContractedHours.listHistory': Array<DeputyEmployeeContractedHours>;
	'resource.employeeContractedHours.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeContractedHours.replace': DeputyEmployeeContractedHours;
	'resource.employeeContractedHours.search': Array<DeputyEmployeeContractedHours>;
	'resource.employeeContractedHours.update': DeputyEmployeeContractedHours;
	'resource.employeeContractedHoursShift.addComment': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeContractedHoursShift.bulkUpsert': Array<DeputyEmployeeContractedHoursShift>;
	'resource.employeeContractedHoursShift.create': DeputyEmployeeContractedHoursShift;
	'resource.employeeContractedHoursShift.createOrReplace': DeputyEmployeeContractedHoursShift;
	'resource.employeeContractedHoursShift.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employeeContractedHoursShift.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeContractedHoursShift.get': DeputyEmployeeContractedHoursShift;
	'resource.employeeContractedHoursShift.getAsOf': DeputyEmployeeContractedHoursShift;
	'resource.employeeContractedHoursShift.getFieldInfo': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeContractedHoursShift.list': Array<DeputyEmployeeContractedHoursShift>;
	'resource.employeeContractedHoursShift.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeContractedHoursShift.listHistory': Array<DeputyEmployeeContractedHoursShift>;
	'resource.employeeContractedHoursShift.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeContractedHoursShift.replace': DeputyEmployeeContractedHoursShift;
	'resource.employeeContractedHoursShift.search': Array<DeputyEmployeeContractedHoursShift>;
	'resource.employeeContractedHoursShift.update': DeputyEmployeeContractedHoursShift;
	'resource.employeeHistory.addComment': Record<string, DeputyJsonValue>;
	'resource.employeeHistory.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeHistory.get': DeputyEmployeeHistory;
	'resource.employeeHistory.getAsOf': DeputyEmployeeHistory;
	'resource.employeeHistory.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employeeHistory.list': Array<DeputyEmployeeHistory>;
	'resource.employeeHistory.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeHistory.listHistory': Array<DeputyEmployeeHistory>;
	'resource.employeeHistory.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeHistory.search': Array<DeputyEmployeeHistory>;
	'resource.employeePaycycle.addComment': Record<string, DeputyJsonValue>;
	'resource.employeePaycycle.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeePaycycle.get': DeputyEmployeePaycycle;
	'resource.employeePaycycle.getAsOf': DeputyEmployeePaycycle;
	'resource.employeePaycycle.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employeePaycycle.list': Array<DeputyEmployeePaycycle>;
	'resource.employeePaycycle.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeePaycycle.listHistory': Array<DeputyEmployeePaycycle>;
	'resource.employeePaycycle.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeePaycycle.search': Array<DeputyEmployeePaycycle>;
	'resource.employeePaycycleReturn.addComment': Record<string, DeputyJsonValue>;
	'resource.employeePaycycleReturn.bulkUpsert': Array<DeputyEmployeePaycycleReturn>;
	'resource.employeePaycycleReturn.create': DeputyEmployeePaycycleReturn;
	'resource.employeePaycycleReturn.createOrReplace': DeputyEmployeePaycycleReturn;
	'resource.employeePaycycleReturn.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employeePaycycleReturn.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeePaycycleReturn.get': DeputyEmployeePaycycleReturn;
	'resource.employeePaycycleReturn.getAsOf': DeputyEmployeePaycycleReturn;
	'resource.employeePaycycleReturn.getFieldInfo': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeePaycycleReturn.list': Array<DeputyEmployeePaycycleReturn>;
	'resource.employeePaycycleReturn.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeePaycycleReturn.listHistory': Array<DeputyEmployeePaycycleReturn>;
	'resource.employeePaycycleReturn.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeePaycycleReturn.replace': DeputyEmployeePaycycleReturn;
	'resource.employeePaycycleReturn.search': Array<DeputyEmployeePaycycleReturn>;
	'resource.employeePaycycleReturn.update': DeputyEmployeePaycycleReturn;
	'resource.employeeRole.addComment': Record<string, DeputyJsonValue>;
	'resource.employeeRole.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeRole.get': DeputyEmployeeRole;
	'resource.employeeRole.getAsOf': DeputyEmployeeRole;
	'resource.employeeRole.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employeeRole.list': Array<DeputyEmployeeRole>;
	'resource.employeeRole.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeRole.listHistory': Array<DeputyEmployeeRole>;
	'resource.employeeRole.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeRole.search': Array<DeputyEmployeeRole>;
	'resource.employeeSalaryOpunitCosting.addComment': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeSalaryOpunitCosting.bulkUpsert': Array<DeputyEmployeeSalaryOpunitCosting>;
	'resource.employeeSalaryOpunitCosting.create': DeputyEmployeeSalaryOpunitCosting;
	'resource.employeeSalaryOpunitCosting.createOrReplace': DeputyEmployeeSalaryOpunitCosting;
	'resource.employeeSalaryOpunitCosting.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employeeSalaryOpunitCosting.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeSalaryOpunitCosting.get': DeputyEmployeeSalaryOpunitCosting;
	'resource.employeeSalaryOpunitCosting.getAsOf': DeputyEmployeeSalaryOpunitCosting;
	'resource.employeeSalaryOpunitCosting.getFieldInfo': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employeeSalaryOpunitCosting.list': Array<DeputyEmployeeSalaryOpunitCosting>;
	'resource.employeeSalaryOpunitCosting.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeSalaryOpunitCosting.listHistory': Array<DeputyEmployeeSalaryOpunitCosting>;
	'resource.employeeSalaryOpunitCosting.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeSalaryOpunitCosting.replace': DeputyEmployeeSalaryOpunitCosting;
	'resource.employeeSalaryOpunitCosting.search': Array<DeputyEmployeeSalaryOpunitCosting>;
	'resource.employeeSalaryOpunitCosting.update': DeputyEmployeeSalaryOpunitCosting;
	'resource.employeeWorkplace.addComment': Record<string, DeputyJsonValue>;
	'resource.employeeWorkplace.bulkUpsert': Array<DeputyEmployeeWorkplace>;
	'resource.employeeWorkplace.create': DeputyEmployeeWorkplace;
	'resource.employeeWorkplace.createOrReplace': DeputyEmployeeWorkplace;
	'resource.employeeWorkplace.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employeeWorkplace.deleteComment': {
		success?: boolean | null;
	};
	'resource.employeeWorkplace.get': DeputyEmployeeWorkplace;
	'resource.employeeWorkplace.getAsOf': DeputyEmployeeWorkplace;
	'resource.employeeWorkplace.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employeeWorkplace.list': Array<DeputyEmployeeWorkplace>;
	'resource.employeeWorkplace.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employeeWorkplace.listHistory': Array<DeputyEmployeeWorkplace>;
	'resource.employeeWorkplace.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employeeWorkplace.replace': DeputyEmployeeWorkplace;
	'resource.employeeWorkplace.search': Array<DeputyEmployeeWorkplace>;
	'resource.employeeWorkplace.update': DeputyEmployeeWorkplace;
	'resource.employmentCondition.addComment': Record<string, DeputyJsonValue>;
	'resource.employmentCondition.deleteComment': {
		success?: boolean | null;
	};
	'resource.employmentCondition.get': DeputyEmploymentCondition;
	'resource.employmentCondition.getAsOf': DeputyEmploymentCondition;
	'resource.employmentCondition.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employmentCondition.list': Array<DeputyEmploymentCondition>;
	'resource.employmentCondition.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employmentCondition.listHistory': Array<DeputyEmploymentCondition>;
	'resource.employmentCondition.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employmentCondition.search': Array<DeputyEmploymentCondition>;
	'resource.employmentContract.addComment': Record<string, DeputyJsonValue>;
	'resource.employmentContract.bulkUpsert': Array<DeputyEmploymentContract>;
	'resource.employmentContract.create': DeputyEmploymentContract;
	'resource.employmentContract.createOrReplace': DeputyEmploymentContract;
	'resource.employmentContract.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employmentContract.deleteComment': {
		success?: boolean | null;
	};
	'resource.employmentContract.get': DeputyEmploymentContract;
	'resource.employmentContract.getAsOf': DeputyEmploymentContract;
	'resource.employmentContract.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.employmentContract.list': Array<DeputyEmploymentContract>;
	'resource.employmentContract.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employmentContract.listHistory': Array<DeputyEmploymentContract>;
	'resource.employmentContract.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employmentContract.replace': DeputyEmploymentContract;
	'resource.employmentContract.search': Array<DeputyEmploymentContract>;
	'resource.employmentContract.update': DeputyEmploymentContract;
	'resource.employmentContractConfig.addComment': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employmentContractConfig.deleteComment': {
		success?: boolean | null;
	};
	'resource.employmentContractConfig.get': DeputyEmploymentContractConfig;
	'resource.employmentContractConfig.getAsOf': DeputyEmploymentContractConfig;
	'resource.employmentContractConfig.getFieldInfo': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employmentContractConfig.list': Array<DeputyEmploymentContractConfig>;
	'resource.employmentContractConfig.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employmentContractConfig.listHistory': Array<DeputyEmploymentContractConfig>;
	'resource.employmentContractConfig.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employmentContractConfig.search': Array<DeputyEmploymentContractConfig>;
	'resource.employmentContractLeaveRules.addComment': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employmentContractLeaveRules.bulkUpsert': Array<DeputyEmploymentContractLeaveRules>;
	'resource.employmentContractLeaveRules.create': DeputyEmploymentContractLeaveRules;
	'resource.employmentContractLeaveRules.createOrReplace': DeputyEmploymentContractLeaveRules;
	'resource.employmentContractLeaveRules.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.employmentContractLeaveRules.deleteComment': {
		success?: boolean | null;
	};
	'resource.employmentContractLeaveRules.get': DeputyEmploymentContractLeaveRules;
	'resource.employmentContractLeaveRules.getAsOf': DeputyEmploymentContractLeaveRules;
	'resource.employmentContractLeaveRules.getFieldInfo': Record<
		string,
		DeputyJsonValue
	>;
	'resource.employmentContractLeaveRules.list': Array<DeputyEmploymentContractLeaveRules>;
	'resource.employmentContractLeaveRules.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.employmentContractLeaveRules.listHistory': Array<DeputyEmploymentContractLeaveRules>;
	'resource.employmentContractLeaveRules.predict': Array<{
		Id?: number | null;
	}>;
	'resource.employmentContractLeaveRules.replace': DeputyEmploymentContractLeaveRules;
	'resource.employmentContractLeaveRules.search': Array<DeputyEmploymentContractLeaveRules>;
	'resource.employmentContractLeaveRules.update': DeputyEmploymentContractLeaveRules;
	'resource.event.addComment': Record<string, DeputyJsonValue>;
	'resource.event.bulkUpsert': Array<DeputyEvent>;
	'resource.event.create': DeputyEvent;
	'resource.event.createOrReplace': DeputyEvent;
	'resource.event.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.event.deleteComment': {
		success?: boolean | null;
	};
	'resource.event.get': DeputyEvent;
	'resource.event.getAsOf': DeputyEvent;
	'resource.event.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.event.list': Array<DeputyEvent>;
	'resource.event.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.event.listHistory': Array<DeputyEvent>;
	'resource.event.predict': Array<{
		Id?: number | null;
	}>;
	'resource.event.replace': DeputyEvent;
	'resource.event.search': Array<DeputyEvent>;
	'resource.event.update': DeputyEvent;
	'resource.geo.addComment': Record<string, DeputyJsonValue>;
	'resource.geo.deleteComment': {
		success?: boolean | null;
	};
	'resource.geo.get': DeputyGeo;
	'resource.geo.getAsOf': DeputyGeo;
	'resource.geo.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.geo.list': Array<DeputyGeo>;
	'resource.geo.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.geo.listHistory': Array<DeputyGeo>;
	'resource.geo.predict': Array<{
		Id?: number | null;
	}>;
	'resource.geo.search': Array<DeputyGeo>;
	'resource.journal.addComment': Record<string, DeputyJsonValue>;
	'resource.journal.bulkUpsert': Array<DeputyJournal>;
	'resource.journal.create': DeputyJournal;
	'resource.journal.createOrReplace': DeputyJournal;
	'resource.journal.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.journal.deleteComment': {
		success?: boolean | null;
	};
	'resource.journal.get': DeputyJournal;
	'resource.journal.getAsOf': DeputyJournal;
	'resource.journal.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.journal.list': Array<DeputyJournal>;
	'resource.journal.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.journal.listHistory': Array<DeputyJournal>;
	'resource.journal.predict': Array<{
		Id?: number | null;
	}>;
	'resource.journal.replace': DeputyJournal;
	'resource.journal.search': Array<DeputyJournal>;
	'resource.journal.update': DeputyJournal;
	'resource.kiosk.addComment': Record<string, DeputyJsonValue>;
	'resource.kiosk.deleteComment': {
		success?: boolean | null;
	};
	'resource.kiosk.get': DeputyKiosk;
	'resource.kiosk.getAsOf': DeputyKiosk;
	'resource.kiosk.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.kiosk.list': Array<DeputyKiosk>;
	'resource.kiosk.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.kiosk.listHistory': Array<DeputyKiosk>;
	'resource.kiosk.predict': Array<{
		Id?: number | null;
	}>;
	'resource.kiosk.search': Array<DeputyKiosk>;
	'resource.leave.addComment': Record<string, DeputyJsonValue>;
	'resource.leave.bulkUpsert': Array<DeputyLeave>;
	'resource.leave.create': DeputyLeave;
	'resource.leave.createOrReplace': DeputyLeave;
	'resource.leave.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.leave.deleteComment': {
		success?: boolean | null;
	};
	'resource.leave.get': DeputyLeave;
	'resource.leave.getAsOf': DeputyLeave;
	'resource.leave.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.leave.list': Array<DeputyLeave>;
	'resource.leave.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.leave.listHistory': Array<DeputyLeave>;
	'resource.leave.predict': Array<{
		Id?: number | null;
	}>;
	'resource.leave.replace': DeputyLeave;
	'resource.leave.search': Array<DeputyLeave>;
	'resource.leave.update': DeputyLeave;
	'resource.leaveAccrual.addComment': Record<string, DeputyJsonValue>;
	'resource.leaveAccrual.bulkUpsert': Array<DeputyLeaveAccrual>;
	'resource.leaveAccrual.create': DeputyLeaveAccrual;
	'resource.leaveAccrual.createOrReplace': DeputyLeaveAccrual;
	'resource.leaveAccrual.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.leaveAccrual.deleteComment': {
		success?: boolean | null;
	};
	'resource.leaveAccrual.get': DeputyLeaveAccrual;
	'resource.leaveAccrual.getAsOf': DeputyLeaveAccrual;
	'resource.leaveAccrual.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.leaveAccrual.list': Array<DeputyLeaveAccrual>;
	'resource.leaveAccrual.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.leaveAccrual.listHistory': Array<DeputyLeaveAccrual>;
	'resource.leaveAccrual.predict': Array<{
		Id?: number | null;
	}>;
	'resource.leaveAccrual.replace': DeputyLeaveAccrual;
	'resource.leaveAccrual.search': Array<DeputyLeaveAccrual>;
	'resource.leaveAccrual.update': DeputyLeaveAccrual;
	'resource.leavePayLine.addComment': Record<string, DeputyJsonValue>;
	'resource.leavePayLine.bulkUpsert': Array<DeputyLeavePayLine>;
	'resource.leavePayLine.create': DeputyLeavePayLine;
	'resource.leavePayLine.createOrReplace': DeputyLeavePayLine;
	'resource.leavePayLine.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.leavePayLine.deleteComment': {
		success?: boolean | null;
	};
	'resource.leavePayLine.get': DeputyLeavePayLine;
	'resource.leavePayLine.getAsOf': DeputyLeavePayLine;
	'resource.leavePayLine.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.leavePayLine.list': Array<DeputyLeavePayLine>;
	'resource.leavePayLine.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.leavePayLine.listHistory': Array<DeputyLeavePayLine>;
	'resource.leavePayLine.predict': Array<{
		Id?: number | null;
	}>;
	'resource.leavePayLine.replace': DeputyLeavePayLine;
	'resource.leavePayLine.search': Array<DeputyLeavePayLine>;
	'resource.leavePayLine.update': DeputyLeavePayLine;
	'resource.leaveRules.addComment': Record<string, DeputyJsonValue>;
	'resource.leaveRules.bulkUpsert': Array<DeputyLeaveRules>;
	'resource.leaveRules.create': DeputyLeaveRules;
	'resource.leaveRules.createOrReplace': DeputyLeaveRules;
	'resource.leaveRules.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.leaveRules.deleteComment': {
		success?: boolean | null;
	};
	'resource.leaveRules.get': DeputyLeaveRules;
	'resource.leaveRules.getAsOf': DeputyLeaveRules;
	'resource.leaveRules.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.leaveRules.list': Array<DeputyLeaveRules>;
	'resource.leaveRules.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.leaveRules.listHistory': Array<DeputyLeaveRules>;
	'resource.leaveRules.predict': Array<{
		Id?: number | null;
	}>;
	'resource.leaveRules.replace': DeputyLeaveRules;
	'resource.leaveRules.search': Array<DeputyLeaveRules>;
	'resource.leaveRules.update': DeputyLeaveRules;
	'resource.memo.addComment': Record<string, DeputyJsonValue>;
	'resource.memo.deleteComment': {
		success?: boolean | null;
	};
	'resource.memo.get': DeputyMemo;
	'resource.memo.getAsOf': DeputyMemo;
	'resource.memo.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.memo.list': Array<DeputyMemo>;
	'resource.memo.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.memo.listHistory': Array<DeputyMemo>;
	'resource.memo.predict': Array<{
		Id?: number | null;
	}>;
	'resource.memo.search': Array<DeputyMemo>;
	'resource.operationalUnit.addComment': Record<string, DeputyJsonValue>;
	'resource.operationalUnit.bulkUpsert': Array<DeputyOperationalUnit>;
	'resource.operationalUnit.create': DeputyOperationalUnit;
	'resource.operationalUnit.createOrReplace': DeputyOperationalUnit;
	'resource.operationalUnit.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.operationalUnit.deleteComment': {
		success?: boolean | null;
	};
	'resource.operationalUnit.get': DeputyOperationalUnit;
	'resource.operationalUnit.getAsOf': DeputyOperationalUnit;
	'resource.operationalUnit.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.operationalUnit.list': Array<DeputyOperationalUnit>;
	'resource.operationalUnit.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.operationalUnit.listHistory': Array<DeputyOperationalUnit>;
	'resource.operationalUnit.predict': Array<{
		Id?: number | null;
	}>;
	'resource.operationalUnit.replace': DeputyOperationalUnit;
	'resource.operationalUnit.search': Array<DeputyOperationalUnit>;
	'resource.operationalUnit.update': DeputyOperationalUnit;
	'resource.payPeriod.addComment': Record<string, DeputyJsonValue>;
	'resource.payPeriod.deleteComment': {
		success?: boolean | null;
	};
	'resource.payPeriod.get': DeputyPayPeriod;
	'resource.payPeriod.getAsOf': DeputyPayPeriod;
	'resource.payPeriod.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.payPeriod.list': Array<DeputyPayPeriod>;
	'resource.payPeriod.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.payPeriod.listHistory': Array<DeputyPayPeriod>;
	'resource.payPeriod.predict': Array<{
		Id?: number | null;
	}>;
	'resource.payPeriod.search': Array<DeputyPayPeriod>;
	'resource.payRules.addComment': Record<string, DeputyJsonValue>;
	'resource.payRules.bulkUpsert': Array<DeputyPayRules>;
	'resource.payRules.create': DeputyPayRules;
	'resource.payRules.createOrReplace': DeputyPayRules;
	'resource.payRules.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.payRules.deleteComment': {
		success?: boolean | null;
	};
	'resource.payRules.get': DeputyPayRules;
	'resource.payRules.getAsOf': DeputyPayRules;
	'resource.payRules.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.payRules.list': Array<DeputyPayRules>;
	'resource.payRules.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.payRules.listHistory': Array<DeputyPayRules>;
	'resource.payRules.predict': Array<{
		Id?: number | null;
	}>;
	'resource.payRules.replace': DeputyPayRules;
	'resource.payRules.search': Array<DeputyPayRules>;
	'resource.payRules.update': DeputyPayRules;
	'resource.publicHoliday.addComment': Record<string, DeputyJsonValue>;
	'resource.publicHoliday.bulkUpsert': Array<DeputyPublicHoliday>;
	'resource.publicHoliday.create': DeputyPublicHoliday;
	'resource.publicHoliday.createOrReplace': DeputyPublicHoliday;
	'resource.publicHoliday.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.publicHoliday.deleteComment': {
		success?: boolean | null;
	};
	'resource.publicHoliday.get': DeputyPublicHoliday;
	'resource.publicHoliday.getAsOf': DeputyPublicHoliday;
	'resource.publicHoliday.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.publicHoliday.list': Array<DeputyPublicHoliday>;
	'resource.publicHoliday.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.publicHoliday.listHistory': Array<DeputyPublicHoliday>;
	'resource.publicHoliday.predict': Array<{
		Id?: number | null;
	}>;
	'resource.publicHoliday.replace': DeputyPublicHoliday;
	'resource.publicHoliday.search': Array<DeputyPublicHoliday>;
	'resource.publicHoliday.update': DeputyPublicHoliday;
	'resource.roster.addComment': Record<string, DeputyJsonValue>;
	'resource.roster.bulkUpsert': Array<DeputyRoster>;
	'resource.roster.create': DeputyRoster;
	'resource.roster.createOrReplace': DeputyRoster;
	'resource.roster.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.roster.deleteComment': {
		success?: boolean | null;
	};
	'resource.roster.get': DeputyRoster;
	'resource.roster.getAsOf': DeputyRoster;
	'resource.roster.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.roster.list': Array<DeputyRoster>;
	'resource.roster.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.roster.listHistory': Array<DeputyRoster>;
	'resource.roster.predict': Array<{
		Id?: number | null;
	}>;
	'resource.roster.replace': DeputyRoster;
	'resource.roster.search': Array<DeputyRoster>;
	'resource.roster.update': DeputyRoster;
	'resource.rosterOpen.addComment': Record<string, DeputyJsonValue>;
	'resource.rosterOpen.deleteComment': {
		success?: boolean | null;
	};
	'resource.rosterOpen.get': DeputyRosterOpen;
	'resource.rosterOpen.getAsOf': DeputyRosterOpen;
	'resource.rosterOpen.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.rosterOpen.list': Array<DeputyRosterOpen>;
	'resource.rosterOpen.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.rosterOpen.listHistory': Array<DeputyRosterOpen>;
	'resource.rosterOpen.predict': Array<{
		Id?: number | null;
	}>;
	'resource.rosterOpen.search': Array<DeputyRosterOpen>;
	'resource.rosterSwap.addComment': Record<string, DeputyJsonValue>;
	'resource.rosterSwap.deleteComment': {
		success?: boolean | null;
	};
	'resource.rosterSwap.get': DeputyRosterSwap;
	'resource.rosterSwap.getAsOf': DeputyRosterSwap;
	'resource.rosterSwap.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.rosterSwap.list': Array<DeputyRosterSwap>;
	'resource.rosterSwap.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.rosterSwap.listHistory': Array<DeputyRosterSwap>;
	'resource.rosterSwap.predict': Array<{
		Id?: number | null;
	}>;
	'resource.rosterSwap.search': Array<DeputyRosterSwap>;
	'resource.rosterTemplate.addComment': Record<string, DeputyJsonValue>;
	'resource.rosterTemplate.bulkUpsert': Array<DeputyRosterTemplate>;
	'resource.rosterTemplate.create': DeputyRosterTemplate;
	'resource.rosterTemplate.createOrReplace': DeputyRosterTemplate;
	'resource.rosterTemplate.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.rosterTemplate.deleteComment': {
		success?: boolean | null;
	};
	'resource.rosterTemplate.get': DeputyRosterTemplate;
	'resource.rosterTemplate.getAsOf': DeputyRosterTemplate;
	'resource.rosterTemplate.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.rosterTemplate.list': Array<DeputyRosterTemplate>;
	'resource.rosterTemplate.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.rosterTemplate.listHistory': Array<DeputyRosterTemplate>;
	'resource.rosterTemplate.predict': Array<{
		Id?: number | null;
	}>;
	'resource.rosterTemplate.replace': DeputyRosterTemplate;
	'resource.rosterTemplate.search': Array<DeputyRosterTemplate>;
	'resource.rosterTemplate.update': DeputyRosterTemplate;
	'resource.salesData.addComment': Record<string, DeputyJsonValue>;
	'resource.salesData.bulkUpsert': Array<DeputySalesData>;
	'resource.salesData.create': DeputySalesData;
	'resource.salesData.createOrReplace': DeputySalesData;
	'resource.salesData.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.salesData.deleteComment': {
		success?: boolean | null;
	};
	'resource.salesData.get': DeputySalesData;
	'resource.salesData.getAsOf': DeputySalesData;
	'resource.salesData.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.salesData.list': Array<DeputySalesData>;
	'resource.salesData.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.salesData.listHistory': Array<DeputySalesData>;
	'resource.salesData.predict': Array<{
		Id?: number | null;
	}>;
	'resource.salesData.replace': DeputySalesData;
	'resource.salesData.search': Array<DeputySalesData>;
	'resource.salesData.update': DeputySalesData;
	'resource.schedule.addComment': Record<string, DeputyJsonValue>;
	'resource.schedule.bulkUpsert': Array<DeputySchedule>;
	'resource.schedule.create': DeputySchedule;
	'resource.schedule.createOrReplace': DeputySchedule;
	'resource.schedule.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.schedule.deleteComment': {
		success?: boolean | null;
	};
	'resource.schedule.get': DeputySchedule;
	'resource.schedule.getAsOf': DeputySchedule;
	'resource.schedule.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.schedule.list': Array<DeputySchedule>;
	'resource.schedule.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.schedule.listHistory': Array<DeputySchedule>;
	'resource.schedule.predict': Array<{
		Id?: number | null;
	}>;
	'resource.schedule.replace': DeputySchedule;
	'resource.schedule.search': Array<DeputySchedule>;
	'resource.schedule.update': DeputySchedule;
	'resource.session.addComment': Record<string, DeputyJsonValue>;
	'resource.session.deleteComment': {
		success?: boolean | null;
	};
	'resource.session.get': DeputySession;
	'resource.session.getAsOf':
		| DeputySession
		| {
				/** Deputy accepted the call; it answered with no body. */ success: true;
		  };
	'resource.session.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.session.list': Array<DeputySession>;
	'resource.session.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.session.listHistory': Array<DeputySession>;
	'resource.session.predict': Array<{
		Id?: number | null;
	}>;
	'resource.session.search': Array<DeputySession>;
	'resource.shiftTemplate.addComment': Record<string, DeputyJsonValue>;
	'resource.shiftTemplate.bulkUpsert': Array<DeputyShiftTemplate>;
	'resource.shiftTemplate.create': DeputyShiftTemplate;
	'resource.shiftTemplate.createOrReplace': DeputyShiftTemplate;
	'resource.shiftTemplate.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.shiftTemplate.deleteComment': {
		success?: boolean | null;
	};
	'resource.shiftTemplate.get': DeputyShiftTemplate;
	'resource.shiftTemplate.getAsOf': DeputyShiftTemplate;
	'resource.shiftTemplate.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.shiftTemplate.list': Array<DeputyShiftTemplate>;
	'resource.shiftTemplate.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.shiftTemplate.listHistory': Array<DeputyShiftTemplate>;
	'resource.shiftTemplate.predict': Array<{
		Id?: number | null;
	}>;
	'resource.shiftTemplate.replace': DeputyShiftTemplate;
	'resource.shiftTemplate.search': Array<DeputyShiftTemplate>;
	'resource.shiftTemplate.update': DeputyShiftTemplate;
	'resource.smsLog.addComment': Record<string, DeputyJsonValue>;
	'resource.smsLog.deleteComment': {
		success?: boolean | null;
	};
	'resource.smsLog.get': DeputySmsLog;
	'resource.smsLog.getAsOf': DeputySmsLog;
	'resource.smsLog.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.smsLog.list': Array<DeputySmsLog>;
	'resource.smsLog.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.smsLog.listHistory': Array<DeputySmsLog>;
	'resource.smsLog.predict': Array<{
		Id?: number | null;
	}>;
	'resource.smsLog.search': Array<DeputySmsLog>;
	'resource.state.addComment': Record<string, DeputyJsonValue>;
	'resource.state.deleteComment': {
		success?: boolean | null;
	};
	'resource.state.get': DeputyState;
	'resource.state.getAsOf': DeputyState;
	'resource.state.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.state.list': Array<DeputyState>;
	'resource.state.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.state.listHistory': Array<DeputyState>;
	'resource.state.predict': Array<{
		Id?: number | null;
	}>;
	'resource.state.search': Array<DeputyState>;
	'resource.stressProfile.addComment': Record<string, DeputyJsonValue>;
	'resource.stressProfile.bulkUpsert': Array<DeputyStressProfile>;
	'resource.stressProfile.create': DeputyStressProfile;
	'resource.stressProfile.createOrReplace': DeputyStressProfile;
	'resource.stressProfile.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.stressProfile.deleteComment': {
		success?: boolean | null;
	};
	'resource.stressProfile.get': DeputyStressProfile;
	'resource.stressProfile.getAsOf': DeputyStressProfile;
	'resource.stressProfile.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.stressProfile.list': Array<DeputyStressProfile>;
	'resource.stressProfile.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.stressProfile.listHistory': Array<DeputyStressProfile>;
	'resource.stressProfile.predict': Array<{
		Id?: number | null;
	}>;
	'resource.stressProfile.replace': DeputyStressProfile;
	'resource.stressProfile.search': Array<DeputyStressProfile>;
	'resource.stressProfile.update': DeputyStressProfile;
	'resource.systemUsageBalance.addComment': Record<string, DeputyJsonValue>;
	'resource.systemUsageBalance.deleteComment': {
		success?: boolean | null;
	};
	'resource.systemUsageBalance.get': DeputySystemUsageBalance;
	'resource.systemUsageBalance.getAsOf': DeputySystemUsageBalance;
	'resource.systemUsageBalance.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.systemUsageBalance.list': Array<DeputySystemUsageBalance>;
	'resource.systemUsageBalance.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.systemUsageBalance.listHistory': Array<DeputySystemUsageBalance>;
	'resource.systemUsageBalance.predict': Array<{
		Id?: number | null;
	}>;
	'resource.systemUsageBalance.search': Array<DeputySystemUsageBalance>;
	'resource.systemUsageTracking.addComment': Record<string, DeputyJsonValue>;
	'resource.systemUsageTracking.deleteComment': {
		success?: boolean | null;
	};
	'resource.systemUsageTracking.get': DeputySystemUsageTracking;
	'resource.systemUsageTracking.getAsOf': DeputySystemUsageTracking;
	'resource.systemUsageTracking.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.systemUsageTracking.list': Array<DeputySystemUsageTracking>;
	'resource.systemUsageTracking.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.systemUsageTracking.listHistory': Array<DeputySystemUsageTracking>;
	'resource.systemUsageTracking.predict': Array<{
		Id?: number | null;
	}>;
	'resource.systemUsageTracking.search': Array<DeputySystemUsageTracking>;
	'resource.task.addComment': Record<string, DeputyJsonValue>;
	'resource.task.bulkUpsert': Array<DeputyTask>;
	'resource.task.create': DeputyTask;
	'resource.task.createOrReplace': DeputyTask;
	'resource.task.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.task.deleteComment': {
		success?: boolean | null;
	};
	'resource.task.get': DeputyTask;
	'resource.task.getAsOf': DeputyTask;
	'resource.task.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.task.list': Array<DeputyTask>;
	'resource.task.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.task.listHistory': Array<DeputyTask>;
	'resource.task.predict': Array<{
		Id?: number | null;
	}>;
	'resource.task.replace': DeputyTask;
	'resource.task.search': Array<DeputyTask>;
	'resource.task.update': DeputyTask;
	'resource.taskGroup.addComment': Record<string, DeputyJsonValue>;
	'resource.taskGroup.bulkUpsert': Array<DeputyTaskGroup>;
	'resource.taskGroup.create': DeputyTaskGroup;
	'resource.taskGroup.createOrReplace': DeputyTaskGroup;
	'resource.taskGroup.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.taskGroup.deleteComment': {
		success?: boolean | null;
	};
	'resource.taskGroup.get': DeputyTaskGroup;
	'resource.taskGroup.getAsOf': DeputyTaskGroup;
	'resource.taskGroup.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.taskGroup.list': Array<DeputyTaskGroup>;
	'resource.taskGroup.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.taskGroup.listHistory': Array<DeputyTaskGroup>;
	'resource.taskGroup.predict': Array<{
		Id?: number | null;
	}>;
	'resource.taskGroup.replace': DeputyTaskGroup;
	'resource.taskGroup.search': Array<DeputyTaskGroup>;
	'resource.taskGroup.update': DeputyTaskGroup;
	'resource.taskGroupSetup.addComment': Record<string, DeputyJsonValue>;
	'resource.taskGroupSetup.bulkUpsert': Array<DeputyTaskGroupSetup>;
	'resource.taskGroupSetup.create': DeputyTaskGroupSetup;
	'resource.taskGroupSetup.createOrReplace': DeputyTaskGroupSetup;
	'resource.taskGroupSetup.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.taskGroupSetup.deleteComment': {
		success?: boolean | null;
	};
	'resource.taskGroupSetup.get': DeputyTaskGroupSetup;
	'resource.taskGroupSetup.getAsOf': DeputyTaskGroupSetup;
	'resource.taskGroupSetup.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.taskGroupSetup.list': Array<DeputyTaskGroupSetup>;
	'resource.taskGroupSetup.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.taskGroupSetup.listHistory': Array<DeputyTaskGroupSetup>;
	'resource.taskGroupSetup.predict': Array<{
		Id?: number | null;
	}>;
	'resource.taskGroupSetup.replace': DeputyTaskGroupSetup;
	'resource.taskGroupSetup.search': Array<DeputyTaskGroupSetup>;
	'resource.taskGroupSetup.update': DeputyTaskGroupSetup;
	'resource.taskOpunitConfig.addComment': Record<string, DeputyJsonValue>;
	'resource.taskOpunitConfig.deleteComment': {
		success?: boolean | null;
	};
	'resource.taskOpunitConfig.get': DeputyTaskOpunitConfig;
	'resource.taskOpunitConfig.getAsOf': DeputyTaskOpunitConfig;
	'resource.taskOpunitConfig.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.taskOpunitConfig.list': Array<DeputyTaskOpunitConfig>;
	'resource.taskOpunitConfig.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.taskOpunitConfig.listHistory': Array<DeputyTaskOpunitConfig>;
	'resource.taskOpunitConfig.predict': Array<{
		Id?: number | null;
	}>;
	'resource.taskOpunitConfig.search': Array<DeputyTaskOpunitConfig>;
	'resource.taskSetup.addComment': Record<string, DeputyJsonValue>;
	'resource.taskSetup.bulkUpsert': Array<DeputyTaskSetup>;
	'resource.taskSetup.create': DeputyTaskSetup;
	'resource.taskSetup.createOrReplace': DeputyTaskSetup;
	'resource.taskSetup.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.taskSetup.deleteComment': {
		success?: boolean | null;
	};
	'resource.taskSetup.get': DeputyTaskSetup;
	'resource.taskSetup.getAsOf': DeputyTaskSetup;
	'resource.taskSetup.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.taskSetup.list': Array<DeputyTaskSetup>;
	'resource.taskSetup.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.taskSetup.listHistory': Array<DeputyTaskSetup>;
	'resource.taskSetup.predict': Array<{
		Id?: number | null;
	}>;
	'resource.taskSetup.replace': DeputyTaskSetup;
	'resource.taskSetup.search': Array<DeputyTaskSetup>;
	'resource.taskSetup.update': DeputyTaskSetup;
	'resource.team.addComment': Record<string, DeputyJsonValue>;
	'resource.team.bulkUpsert': Array<DeputyTeam>;
	'resource.team.create': DeputyTeam;
	'resource.team.createOrReplace': DeputyTeam;
	'resource.team.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.team.deleteComment': {
		success?: boolean | null;
	};
	'resource.team.get': DeputyTeam;
	'resource.team.getAsOf': DeputyTeam;
	'resource.team.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.team.list': Array<DeputyTeam>;
	'resource.team.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.team.listHistory': Array<DeputyTeam>;
	'resource.team.predict': Array<{
		Id?: number | null;
	}>;
	'resource.team.replace': DeputyTeam;
	'resource.team.search': Array<DeputyTeam>;
	'resource.team.update': DeputyTeam;
	'resource.timesheet.addComment': Record<string, DeputyJsonValue>;
	'resource.timesheet.bulkUpsert': Array<DeputyTimesheet>;
	'resource.timesheet.create': DeputyTimesheet;
	'resource.timesheet.createOrReplace': DeputyTimesheet;
	'resource.timesheet.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.timesheet.deleteComment': {
		success?: boolean | null;
	};
	'resource.timesheet.get': DeputyTimesheet;
	'resource.timesheet.getAsOf': DeputyTimesheet;
	'resource.timesheet.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.timesheet.list': Array<DeputyTimesheet>;
	'resource.timesheet.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.timesheet.listHistory': Array<DeputyTimesheet>;
	'resource.timesheet.predict': Array<{
		Id?: number | null;
	}>;
	'resource.timesheet.replace': DeputyTimesheet;
	'resource.timesheet.search': Array<DeputyTimesheet>;
	'resource.timesheet.update': DeputyTimesheet;
	'resource.timesheetExport.addComment': Record<string, DeputyJsonValue>;
	'resource.timesheetExport.deleteComment': {
		success?: boolean | null;
	};
	'resource.timesheetExport.get': DeputyTimesheetExport;
	'resource.timesheetExport.getAsOf': DeputyTimesheetExport;
	'resource.timesheetExport.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.timesheetExport.list': Array<DeputyTimesheetExport>;
	'resource.timesheetExport.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.timesheetExport.listHistory': Array<DeputyTimesheetExport>;
	'resource.timesheetExport.predict': Array<{
		Id?: number | null;
	}>;
	'resource.timesheetExport.search': Array<DeputyTimesheetExport>;
	'resource.timesheetPayForecast.addComment': Record<string, DeputyJsonValue>;
	'resource.timesheetPayForecast.bulkUpsert': Array<DeputyTimesheetPayForecast>;
	'resource.timesheetPayForecast.create': DeputyTimesheetPayForecast;
	'resource.timesheetPayForecast.createOrReplace': DeputyTimesheetPayForecast;
	'resource.timesheetPayForecast.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.timesheetPayForecast.deleteComment': {
		success?: boolean | null;
	};
	'resource.timesheetPayForecast.get': DeputyTimesheetPayForecast;
	'resource.timesheetPayForecast.getAsOf': DeputyTimesheetPayForecast;
	'resource.timesheetPayForecast.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.timesheetPayForecast.list': Array<DeputyTimesheetPayForecast>;
	'resource.timesheetPayForecast.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.timesheetPayForecast.listHistory': Array<DeputyTimesheetPayForecast>;
	'resource.timesheetPayForecast.predict': Array<{
		Id?: number | null;
	}>;
	'resource.timesheetPayForecast.replace': DeputyTimesheetPayForecast;
	'resource.timesheetPayForecast.search': Array<DeputyTimesheetPayForecast>;
	'resource.timesheetPayForecast.update': DeputyTimesheetPayForecast;
	'resource.timesheetPayReturn.addComment': Record<string, DeputyJsonValue>;
	'resource.timesheetPayReturn.bulkUpsert': Array<DeputyTimesheetPayReturn>;
	'resource.timesheetPayReturn.create': DeputyTimesheetPayReturn;
	'resource.timesheetPayReturn.createOrReplace': DeputyTimesheetPayReturn;
	'resource.timesheetPayReturn.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.timesheetPayReturn.deleteComment': {
		success?: boolean | null;
	};
	'resource.timesheetPayReturn.get': DeputyTimesheetPayReturn;
	'resource.timesheetPayReturn.getAsOf': DeputyTimesheetPayReturn;
	'resource.timesheetPayReturn.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.timesheetPayReturn.list': Array<DeputyTimesheetPayReturn>;
	'resource.timesheetPayReturn.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.timesheetPayReturn.listHistory': Array<DeputyTimesheetPayReturn>;
	'resource.timesheetPayReturn.predict': Array<{
		Id?: number | null;
	}>;
	'resource.timesheetPayReturn.replace': DeputyTimesheetPayReturn;
	'resource.timesheetPayReturn.search': Array<DeputyTimesheetPayReturn>;
	'resource.timesheetPayReturn.update': DeputyTimesheetPayReturn;
	'resource.timesheetPayReturnDetail.addComment': Record<
		string,
		DeputyJsonValue
	>;
	'resource.timesheetPayReturnDetail.deleteComment': {
		success?: boolean | null;
	};
	'resource.timesheetPayReturnDetail.get': DeputyTimesheetPayReturnDetail;
	'resource.timesheetPayReturnDetail.getAsOf': DeputyTimesheetPayReturnDetail;
	'resource.timesheetPayReturnDetail.getFieldInfo': Record<
		string,
		DeputyJsonValue
	>;
	'resource.timesheetPayReturnDetail.list': Array<DeputyTimesheetPayReturnDetail>;
	'resource.timesheetPayReturnDetail.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.timesheetPayReturnDetail.listHistory': Array<DeputyTimesheetPayReturnDetail>;
	'resource.timesheetPayReturnDetail.predict': Array<{
		Id?: number | null;
	}>;
	'resource.timesheetPayReturnDetail.search': Array<DeputyTimesheetPayReturnDetail>;
	'resource.trainingModule.addComment': Record<string, DeputyJsonValue>;
	'resource.trainingModule.bulkUpsert': Array<DeputyTrainingModule>;
	'resource.trainingModule.create': DeputyTrainingModule;
	'resource.trainingModule.createOrReplace': DeputyTrainingModule;
	'resource.trainingModule.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.trainingModule.deleteComment': {
		success?: boolean | null;
	};
	'resource.trainingModule.get': DeputyTrainingModule;
	'resource.trainingModule.getAsOf': DeputyTrainingModule;
	'resource.trainingModule.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.trainingModule.list': Array<DeputyTrainingModule>;
	'resource.trainingModule.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.trainingModule.listHistory': Array<DeputyTrainingModule>;
	'resource.trainingModule.predict': Array<{
		Id?: number | null;
	}>;
	'resource.trainingModule.replace': DeputyTrainingModule;
	'resource.trainingModule.search': Array<DeputyTrainingModule>;
	'resource.trainingModule.update': DeputyTrainingModule;
	'resource.trainingRecord.addComment': Record<string, DeputyJsonValue>;
	'resource.trainingRecord.bulkUpsert': Array<DeputyTrainingRecord>;
	'resource.trainingRecord.create': DeputyTrainingRecord;
	'resource.trainingRecord.createOrReplace': DeputyTrainingRecord;
	'resource.trainingRecord.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.trainingRecord.deleteComment': {
		success?: boolean | null;
	};
	'resource.trainingRecord.get': DeputyTrainingRecord;
	'resource.trainingRecord.getAsOf': DeputyTrainingRecord;
	'resource.trainingRecord.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.trainingRecord.list': Array<DeputyTrainingRecord>;
	'resource.trainingRecord.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.trainingRecord.listHistory': Array<DeputyTrainingRecord>;
	'resource.trainingRecord.predict': Array<{
		Id?: number | null;
	}>;
	'resource.trainingRecord.replace': DeputyTrainingRecord;
	'resource.trainingRecord.search': Array<DeputyTrainingRecord>;
	'resource.trainingRecord.update': DeputyTrainingRecord;
	'resource.webhook.addComment': Record<string, DeputyJsonValue>;
	'resource.webhook.bulkUpsert': Array<DeputyWebhook>;
	'resource.webhook.create': DeputyWebhook;
	'resource.webhook.createOrReplace': DeputyWebhook;
	'resource.webhook.delete':
		| string
		| {
				success?: boolean | null;
		  };
	'resource.webhook.deleteComment': {
		success?: boolean | null;
	};
	'resource.webhook.get': DeputyWebhook;
	'resource.webhook.getAsOf': DeputyWebhook;
	'resource.webhook.getFieldInfo': Record<string, DeputyJsonValue>;
	'resource.webhook.list': Array<DeputyWebhook>;
	'resource.webhook.listComments': Array<{
		Id?: number | null;
		Comment?: string | null;
		Creator?: number | null;
		Created?: string | null;
	}>;
	'resource.webhook.listHistory': Array<DeputyWebhook>;
	'resource.webhook.predict': Array<{
		Id?: number | null;
	}>;
	'resource.webhook.replace': DeputyWebhook;
	'resource.webhook.search': Array<DeputyWebhook>;
	'resource.webhook.update': DeputyWebhook;
	'schedule.getFilters': DeputyScheduleFiltersResponse;
	'scheduleAgent.listLate': DeputyScheduleAgentGetLateResponse;
	'scheduleAgent.upsertShifts': DeputyScheduleAgentUpsertShiftsResponse;
	'scheduleTemplates.create': DeputyScheduleTemplateCreateTemplateResponse;
	'scheduleTemplates.deleteMany': DeputyScheduleTemplateBulkDeleteTemplateResponse;
	'scheduleTemplates.load': DeputyScheduleTemplateLoadTemplateResponse;
	'sessions.listHistory': DeputySessionHistoryListResponse;
	'shifts.approveBids': DeputyShiftBidBidApproveResponse;
	'shifts.autoBuild': DeputyAutoBuildAutobuildResponse;
	'shifts.autoFill': DeputyScheduleShiftAutofillResponse;
	'shifts.cancelOffers': DeputyShiftOffersResetOfferResponse;
	'shifts.checkConsent': DeputyScheduleShiftCheckConsentResponse;
	'shifts.confirmSwap': DeputyShiftSwapSwapConfirmResponse;
	'shifts.copy': DeputyScheduleShiftCopyResponse;
	'shifts.create': DeputyScheduleShiftCreateResponse;
	'shifts.createConsents': DeputyScheduleConsentCreateBulkConsentsResponse;
	'shifts.declineBids': DeputyScheduleShiftDeclineShiftResponse;
	'shifts.declineSwap': DeputyShiftSwapSwapDeclineResponse;
	'shifts.delete': DeputyScheduleShiftDeleteResponse;
	'shifts.deleteMatching': DeputyScheduleShiftDeleteShiftResponse;
	'shifts.deleteOpenInvitations': DeputyScheduleShiftDeleteOpenInvitationsResponse;
	'shifts.get': DeputyScheduleShiftGetResponse;
	'shifts.getBidsStatusCounts': DeputyScheduleShiftGetBidsStatusCountsResponse;
	'shifts.getCopyStatus': DeputyScheduleShiftCopyStatusResponse;
	'shifts.getDefaults': DeputyScheduleShiftDefaultShiftResponse;
	'shifts.getManyDefaults': DeputyScheduleShiftBulkDefaultShiftResponse;
	'shifts.getOpenStatusCounts': DeputyScheduleShiftGetOpenStatusCountsResponse;
	'shifts.getPendingSwap': DeputyShiftSwapSwapPendingResponse;
	'shifts.getPermissions': DeputyScheduleShiftShiftPermissionResponse;
	'shifts.getPublishStatus': DeputyModelPublishingStatus;
	'shifts.link': DeputyScheduleShiftLinkShiftResponse;
	'shifts.list': DeputyScheduleShiftListResponse;
	'shifts.listAggregated': DeputyScheduleShiftAggregatedListResponse;
	'shifts.listHistory': DeputyScheduleShiftHistoryResponse;
	'shifts.listLog': DeputyScheduleShiftLogResponse;
	'shifts.listOpen': DeputyScheduleShiftGetOpenShiftsResponse;
	'shifts.listOpenInvitations': DeputyScheduleShiftGetOpenInvitationsResponse;
	'shifts.listOpenPendingApproval': DeputyScheduleShiftOpenShiftPendingApprovalsResponse;
	'shifts.listRosters': DeputyScheduleShiftListShiftResponse;
	'shifts.listSwapsPendingApproval': DeputyShiftSwapSwapPendingResponse;
	'shifts.notifyOffers': DeputyShiftOffersSendOfferResponse;
	'shifts.patchMany': DeputyScheduleShiftBulkPatchResponse;
	'shifts.previewPublish': DeputyPublishPreviewPublishPreviewResponse;
	'shifts.publish': DeputyScheduleShiftPublishResponse;
	'shifts.recommendSwap': DeputyShiftSwapSwapRecommendationResponse;
	'shifts.resave': DeputyScheduleShiftResaveResponse;
	'shifts.resumePublish': DeputyModelPublishingStatus;
	'shifts.searchMine': DeputyScheduleShiftListShiftResponse;
	'shifts.split': DeputyScheduleShiftSplitShiftResponse;
	'shifts.suggestEmployees': DeputyShiftSuggestionResponse;
	'shifts.update': DeputyScheduleShiftUpdateResponse;
	'shifts.updateMany': DeputyScheduleShiftBulkUpdateResponse;
	'shifts.updateOpenShiftStatus': DeputyScheduleShiftUpdateOpenShiftStatusResponse;
	'shifts.upsertMany': DeputyScheduleShiftBulkUpsertResponse;
	'shifts.validate': DeputyScheduleShiftValidateExternalShiftsResponse;
	'subscription.get': DeputyGetProductSubscriptionResponse;
	'subscription.listAddOns': DeputyProductAddOnsGetAddOnProductsResponse;
	'subscription.updateAddOns': DeputyProductAddOnsSubscribeAddOnProductResponse;
	'supervise.employees.addLocation':
		| DeputyJsonValue
		| {
				/** Deputy accepted the call; it answered with no body. */ success: true;
		  };
	'supervise.employees.delete':
		| DeputyJsonValue
		| {
				/** Deputy accepted the call; it answered with no body. */ success: true;
		  };
	'supervise.employees.get': DeputyEmployee;
	'supervise.employees.getShiftInfo': {
		/** The shift state, such as None when the employee is not on shift. */
		Status?: string | null;
		IsCoworker?: boolean | null;
		IsSubordinate?: boolean | null;
	};
	'supervise.employees.invite':
		| DeputyJsonValue
		| {
				/** Deputy accepted the call; it answered with no body. */ success: true;
		  };
	'supervise.employees.list': Array<DeputyEmployee>;
	'supervise.employees.reactivate':
		| DeputyJsonValue
		| {
				/** Deputy accepted the call; it answered with no body. */ success: true;
		  };
	'supervise.employees.removeLocation':
		| DeputyJsonValue
		| {
				/** Deputy accepted the call; it answered with no body. */ success: true;
		  };
	'supervise.employees.setAwardFromLibrary':
		| DeputyJsonValue
		| {
				/** Deputy accepted the call; it answered with no body. */ success: true;
		  };
	'supervise.employees.terminate':
		| DeputyJsonValue
		| {
				/** Deputy accepted the call; it answered with no body. */ success: true;
		  };
	'supervise.employees.update': DeputyEmployee;
	'supervise.leave.listForEmployee': Array<DeputyLeave>;
	'supervise.rosters.getRecommendations':
		| Array<Record<string, DeputyJsonValue>>
		| Record<string, DeputyJsonValue>;
	'supervise.rosters.listRecent': Array<DeputyRoster>;
	'supervise.timesheets.end': {
		Id?: number | null;
	};
	'supervise.timesheets.getDetails': DeputyTimesheet;
	'supervise.timesheets.pause': {
		Id?: number | null;
	};
	'supervise.timesheets.start': {
		Id?: number | null;
	};
	'supervise.unavailability.listForEmployee': Array<DeputyEmployeeAvailability>;
	'time.get': {
		date?: string | null;
		time?: string | null;
		datetime?: string | null;
		unixtime?: number | null;
		timezone?: string | null;
		formats?: Record<string, DeputyJsonValue> | null;
	};
	'time.getForLocation': {
		date?: string | null;
		time?: string | null;
		datetime?: string | null;
		unixtime?: number | null;
		timezone?: string | null;
		formats?: Record<string, DeputyJsonValue> | null;
	};
	'timesheetApproval.addComment': DeputyModelComment;
	'timesheetApproval.approve': DeputyTsaAsyncResponse;
	'timesheetApproval.approveMany': DeputyTsaAsyncResponse;
	'timesheetApproval.approveRoster': DeputyTsaAsyncResponse;
	'timesheetApproval.approveRosterSync': DeputyTsaSynchronousResponse;
	'timesheetApproval.approveSync': DeputyTsaSynchronousResponse;
	'timesheetApproval.approveTime': DeputyTsaAsyncResponse;
	'timesheetApproval.approveTimeMany': DeputyTsaAsyncResponse;
	'timesheetApproval.approveTimeRoster': DeputyTsaAsyncResponse;
	'timesheetApproval.approveTimeRosterSync': DeputyTsaSynchronousResponse;
	'timesheetApproval.approveTimeSync': DeputyTsaSynchronousResponse;
	'timesheetApproval.cancelDisputeAttestation': DeputyTsaCancelDisputeAttestationResponse;
	'timesheetApproval.confirmAttestation': DeputyTsaConfirmAttestationResponse;
	'timesheetApproval.create': DeputyTsaAsyncResponse;
	'timesheetApproval.discard': DeputyTsaAsyncResponse;
	'timesheetApproval.discardMany': DeputyTsaAsyncResponse;
	'timesheetApproval.discardRoster': DeputyTsaAsyncResponse;
	'timesheetApproval.disputeAttestation': DeputyTsaDisputeAttestationResponse;
	'timesheetApproval.endShift': DeputyTsaAsyncResponse;
	'timesheetApproval.forecastMany': DeputyTsaAsyncResponse;
	'timesheetApproval.getApplicableRangeSummary': DeputyTsaApplicableRangeSummaryResponse;
	'timesheetApproval.getConfig': DeputyTsaConfigAndPermissionResponse;
	'timesheetApproval.getPayReturnRates': DeputyTsaGetPayReturnRatesResponse;
	'timesheetApproval.getPaySuggestion': DeputyTsaGetPaySuggestionResponse;
	'timesheetApproval.getRoster': DeputyTsaGetRosterResponse;
	'timesheetApproval.listEmployeesByStatus': DeputyTsaGetEmployeesForStatusGroupingResponse;
	'timesheetApproval.listQuestions': DeputyTsaGetTimesheetQuestionsResponse;
	'timesheetApproval.markPaid': DeputyTsaAsyncResponse;
	'timesheetApproval.markPaidMany': DeputyTsaAsyncResponse;
	'timesheetApproval.markUnpaid': DeputyTsaAsyncResponse;
	'timesheetApproval.markUnpaidMany': DeputyTsaAsyncResponse;
	'timesheetApproval.reapprove': DeputyTsaAsyncResponse;
	'timesheetApproval.reinstate': DeputyTsaAsyncResponse;
	'timesheetApproval.resolveDisputedAttestation': DeputyTsaResolveDisputedAttestationResponse;
	'timesheetApproval.suggestRounding': DeputyTsaSuggestTimesheetRoundingResponse;
	'timesheetApproval.unapprovePay': DeputyTsaAsyncResponse;
	'timesheetApproval.unapprovePayMany': DeputyTsaAsyncResponse;
	'timesheetApproval.unapproveTime': DeputyTsaAsyncResponse;
	'timesheetApproval.unapproveTimeMany': DeputyTsaAsyncResponse;
	'timesheetApproval.update': DeputyTsaTimesheetUpdateResponse;
	'timesheetApproval.validateCreate': DeputyTsaValidateCreateTimesheetResponse;
	'timesheetApproval.validateUpdate': DeputyTsaValidateCreateTimesheetResponse;
	'timesheetExport.getConfig': DeputyTimesheetExportGetConfigResponse;
	'timesheetExport.getFeatureStatus': DeputyTimesheetExportGetFeatureStatusResponse;
	'timesheetExport.getRateSummary': DeputyTimesheetExportRateSummaryResponse;
	'timesheetExport.getSummary': DeputyTimesheetExportSummaryResponse;
	'timesheetExport.listPayPeriodFilters': DeputyTimesheetExportGetPayPeriodFilterOptionsResponse;
	'timesheetExport.refreshEmployeeFilters': DeputyTimesheetExportRefreshEmployeeFilterOptionsResponse;
	'timesheetExport.refreshLocationFilters': DeputyTimesheetExportRefreshFilterOptionsResponse;
	'timesheetExport.refreshPayCenterFilters': DeputyTimesheetExportRefreshPayCenterFilterResponse;
	'timesheets.autoEnd': DeputyTimesheetsActionResponse;
	'timesheets.create': DeputyTimesheetsCreateResponse;
	'timesheets.delete': DeputyTimesheetsDeleteResponse;
	'timesheets.end': DeputyTimesheetsActionResponse;
	'timesheets.export': DeputyTimesheetsAsyncResponse;
	'timesheets.get': DeputyTimesheetsGetResponse;
	'timesheets.list': DeputyTimesheetsListResponse;
	'timesheets.listForExport': DeputyTimesheetsListExportedTimesheetsResponse;
	'timesheets.pause': DeputyTimesheetsPauseResponse;
	'timesheets.start': DeputyTimesheetsActionResponse;
	'timesheets.update': DeputyTimesheetsActionResponse;
	'weather.getLocationDaily': DeputyWeatherGetLocationDailyWeatherResponse;
	'webhooks.trigger': DeputyWebhookTriggersTriggerResponse;
	'webhooks.triggerBulk': DeputyWebhookTriggersTriggerBulkResponse;
};
