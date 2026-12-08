# @corsair-dev/deputy

Work with Deputy employees, rosters and shifts, timesheets, leave, pay rules and locations (1273 operations).

## Install

```bash
pnpm add @corsair-dev/deputy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessRoles.create` | `deputy.api.accessRoles.create` | `write` | Create an access role (a permission set employees can be given): its name, who it reports to and whether it requires two-factor sign-in. |
| `accessRoles.delete` | `deputy.api.accessRoles.delete` | `destructive` | Delete an access role by id. |
| `accessRoles.get` | `deputy.api.accessRoles.get` | `read` | Get one access role by id, with its privileges and reporting lines. |
| `accessRoles.getPrivilegeHierarchy` | `deputy.api.accessRoles.getPrivilegeHierarchy` | `read` | Get privilege hierarchy. |
| `accessRoles.list` | `deputy.api.accessRoles.list` | `read` | List all available roles. |
| `accessRoles.listEmployees` | `deputy.api.accessRoles.listEmployees` | `read` | Get team members by role. |
| `accessRoles.listHistory` | `deputy.api.accessRoles.listHistory` | `read` | List employee role history. |
| `accessRoles.update` | `deputy.api.accessRoles.update` | `destructive` | Update an access role by id: its name, reporting lines, privileges or two-factor requirement. It changes the privileges of everyone who holds the role. |
| `accountStats.getPayCalendarCoverage` | `deputy.api.accountStats.getPayCalendarCoverage` | `read` | Get pay calendar coverage stats for the current tenant. |
| `accountStats.getPayRateCoverage` | `deputy.api.accountStats.getPayRateCoverage` | `read` | Get pay rate coverage stats for the current tenant. |
| `agreedHours.archiveVersion` | `deputy.api.agreedHours.archiveVersion` | `write` | Archive an Employee's Agreed Hours version with reason. |
| `agreedHours.consent` | `deputy.api.agreedHours.consent` | `write` | Consent to Agreed Hours for an Employee. |
| `agreedHours.delete` | `deputy.api.agreedHours.delete` | `destructive` | Deletes/Archives Agreed Hours for an Employee. |
| `agreedHours.diffVersions` | `deputy.api.agreedHours.diffVersions` | `read` | Diff Agreed Hours for an Employee. |
| `agreedHours.get` | `deputy.api.agreedHours.get` | `read` | Get an Employee's Agreed Hours. |
| `agreedHours.getConfiguration` | `deputy.api.agreedHours.getConfiguration` | `read` | Get an Employee's Agreed Hours configuration. |
| `agreedHours.getConsentRecords` | `deputy.api.agreedHours.getConsentRecords` | `read` | Get an Employee's Agreed Hours Consent Records by RecordId. |
| `agreedHours.getCurrent` | `deputy.api.agreedHours.getCurrent` | `read` | Get an Employee's Agreed Hours by Version. |
| `agreedHours.getVersion` | `deputy.api.agreedHours.getVersion` | `read` | Get an Employee's Agreed Hours by Version. |
| `agreedHours.listCommonAreas` | `deputy.api.agreedHours.listCommonAreas` | `read` | Get Common Areas by Employee Ids. Get all common areas of the given Employees by Ids NOTE: Will only returned shared areas. |
| `agreedHours.notify` | `deputy.api.agreedHours.notify` | `destructive` | Notify an Employee of their Agreed Hours. Deputy notifies the employee of their agreed hours. |
| `agreedHours.set` | `deputy.api.agreedHours.set` | `write` | Set an Employee's Agreed Hours. Note that agreedHour.details.weeks is required but can be an empty array. |
| `agreedHours.updateMany` | `deputy.api.agreedHours.updateMany` | `write` | Set multiple Employees' Agreed Hours. Set one Agreed Hour for multiple Employees. Note that agreedHour.details.weeks is required but can be an empty array. |
| `aiAssistant.getSettings` | `deputy.api.aiAssistant.getSettings` | `read` | Get the account's Deputy AI assistant settings. |
| `areaRates.batchSave` | `deputy.api.areaRates.batchSave` | `write` | Batch save area rate for multiple employees. |
| `areaRates.get` | `deputy.api.areaRates.get` | `read` | Retrieve area rate by given Employee Id. |
| `areas.create` | `deputy.api.areas.create` | `write` | Create an area (a department of a location where shifts are worked). |
| `areas.delete` | `deputy.api.areas.delete` | `destructive` | Delete an area by id. |
| `areas.get` | `deputy.api.areas.get` | `read` | Retrieve area by given Id. |
| `areas.list` | `deputy.api.areas.list` | `read` | List all existing areas with filtering capabilities. Supports searching by name, location ID, active status, and other fields using the filters parameter. |
| `areas.listByEmployee` | `deputy.api.areas.listByEmployee` | `read` | List data based on employee id. |
| `areas.listInUse` | `deputy.api.areas.listInUse` | `read` | Fetch list of areas that being used in timesheet or roster. |
| `areas.listTrainedEmployees` | `deputy.api.areas.listTrainedEmployees` | `read` | Fetch list of areas that an employee is trained in. |
| `areas.update` | `deputy.api.areas.update` | `write` | Update an existing area. |
| `availability.delete` | `deputy.api.availability.delete` | `destructive` | Delete an employee availability entry by id. |
| `availability.get` | `deputy.api.availability.get` | `read` | Get one employee availability entry (when an employee can or cannot work) by id. |
| `availability.list` | `deputy.api.availability.list` | `read` | List employee availability entries that match the filters in the body (employees, date range). |
| `business.getDetails` | `deputy.api.business.getDetails` | `read` | Get the business general details. |
| `business.updateDetails` | `deputy.api.business.updateDetails` | `write` | Update business general details. |
| `businessSettings.get` | `deputy.api.businessSettings.get` | `read` | Get business settings by key: the body names the settings group and keys to read. |
| `businessSettings.getTemplate` | `deputy.api.businessSettings.getTemplate` | `read` | Get the template of a business settings group for a channel (`group`, `embedChannel`). |
| `businessSettings.listRoleIdsWithTwoFactor` | `deputy.api.businessSettings.listRoleIdsWithTwoFactor` | `read` | Get employee role I ds with two FA enforced. |
| `businessSettings.listVisibleEmployeeRoles` | `deputy.api.businessSettings.listVisibleEmployeeRoles` | `read` | Get all visible employee roles. |
| `businessSettings.listVisibleEmployeeRolesWithAdvisor` | `deputy.api.businessSettings.listVisibleEmployeeRolesWithAdvisor` | `read` | Get all visible employee roles include advisor. |
| `chat.getEmployeesShiftStatus` | `deputy.api.chat.getEmployeesShiftStatus` | `read` | Get Employees Shift Status. Get the shift status of employees - uses a POST request because it expects eventually a large payload that might be too large for a GET request. |
| `compliance.associateLeaveRules` | `deputy.api.compliance.associateLeaveRules` | `write` | Associate leave rules. |
| `compliance.batchSaveContractConfigs` | `deputy.api.compliance.batchSaveContractConfigs` | `write` | Batch save contract configs. |
| `compliance.batchSavePayRules` | `deputy.api.compliance.batchSavePayRules` | `write` | Batch save pay rules. |
| `compliance.deletePayRule` | `deputy.api.compliance.deletePayRule` | `destructive` | Delete a pay rule by id. |
| `compliance.exportContractJson` | `deputy.api.compliance.exportContractJson` | `read` | Export contract JSON. |
| `compliance.getContract` | `deputy.api.compliance.getContract` | `read` | Get one employment contract (award) by id, with its pay rules. |
| `compliance.getPayPolicyLatestVersion` | `deputy.api.compliance.getPayPolicyLatestVersion` | `read` | Get latest pay policy version. |
| `compliance.importContractJson` | `deputy.api.compliance.importContractJson` | `write` | Import contract JSON. |
| `compliance.listAwards` | `deputy.api.compliance.listAwards` | `read` | List the awards (industry pay templates) available to the account. |
| `compliance.listCalculationTypes` | `deputy.api.compliance.listCalculationTypes` | `read` | Get calculation types. |
| `compliance.listContractEmployees` | `deputy.api.compliance.listContractEmployees` | `read` | Get employees by contract. |
| `compliance.listContracts` | `deputy.api.compliance.listContracts` | `read` | List the account's employment contracts (awards). |
| `compliance.listEmployeeRates` | `deputy.api.compliance.listEmployeeRates` | `read` | Get employee rates by contract. |
| `compliance.listLeaveRules` | `deputy.api.compliance.listLeaveRules` | `read` | List the leave rules that can be attached to employment contracts. |
| `compliance.listPayPolicies` | `deputy.api.compliance.listPayPolicies` | `read` | List the account's pay policies. |
| `compliance.saveContractPayRuleOrder` | `deputy.api.compliance.saveContractPayRuleOrder` | `write` | Save contract pay rule order. |
| `compliance.unassociateLeaveRule` | `deputy.api.compliance.unassociateLeaveRule` | `destructive` | Unassociate leave rule. |
| `compliance.unassociatePayRule` | `deputy.api.compliance.unassociatePayRule` | `destructive` | Unassociate pay rule. |
| `compliance.updateContract` | `deputy.api.compliance.updateContract` | `write` | Update an employment contract (award) by id. |
| `compliance.updateContractJson` | `deputy.api.compliance.updateContractJson` | `write` | Update contract JSON. |
| `compliance.updateEmployeeRates` | `deputy.api.compliance.updateEmployeeRates` | `write` | Update employee rates. |
| `contractLevels.get` | `deputy.api.contractLevels.get` | `read` | Get one contract level (a pay level within an employment contract) by id. |
| `contractLevels.listEmployees` | `deputy.api.contractLevels.listEmployees` | `read` | Get employees by level ID. |
| `contractLevels.saveMany` | `deputy.api.contractLevels.saveMany` | `write` | Create or update several contract levels in one call. |
| `contractLevels.update` | `deputy.api.contractLevels.update` | `write` | Update a contract level by id. |
| `customFields.list` | `deputy.api.customFields.list` | `read` | Retrieve custom fields data. |
| `customFields.listByRecordType` | `deputy.api.customFields.listByRecordType` | `read` | Get custom fields by record type. |
| `embeddedReports.copyWorkbook` | `deputy.api.embeddedReports.copyWorkbook` | `write` | Copy an existing workbook. |
| `embeddedReports.createWorkbook` | `deputy.api.embeddedReports.createWorkbook` | `write` | Create a new workbook. |
| `embeddedReports.deleteWorkbook` | `deputy.api.embeddedReports.deleteWorkbook` | `destructive` | Delete a report workbook by id. |
| `embeddedReports.generateEmbedUrl` | `deputy.api.embeddedReports.generateEmbedUrl` | `destructive` | Generate embed URL for a given workbook. It returns a signed URL that opens the report workbook without signing in. |
| `embeddedReports.list` | `deputy.api.embeddedReports.list` | `read` | List available Embedded reports. |
| `embeddedReports.listClassicReports` | `deputy.api.embeddedReports.listClassicReports` | `read` | List classic reports. |
| `embeddedReports.listHomeFolderWorkbooks` | `deputy.api.embeddedReports.listHomeFolderWorkbooks` | `read` | List available workbooks under embed user home folder. |
| `embeddedReports.listSharedWith` | `deputy.api.embeddedReports.listSharedWith` | `read` | List shared status of team and users. |
| `embeddedReports.listSharedWithMe` | `deputy.api.embeddedReports.listSharedWithMe` | `read` | List all workbooks that have been shared with me. |
| `embeddedReports.listUsersByPermission` | `deputy.api.embeddedReports.listUsersByPermission` | `read` | Get the list of users who has the given permission. |
| `embeddedReports.removeSharedAccess` | `deputy.api.embeddedReports.removeSharedAccess` | `write` | Remove shared access to the workbook. |
| `embeddedReports.renameWorkbook` | `deputy.api.embeddedReports.renameWorkbook` | `write` | Rename home folder workbook. |
| `embeddedReports.shareWorkbook` | `deputy.api.embeddedReports.shareWorkbook` | `destructive` | Create or update grants to the workbook. It shares the report workbook with the users, who can then open it. |
| `employeeAgreements.delete` | `deputy.api.employeeAgreements.delete` | `destructive` | Delete employee agreement by given Id. |
| `employeeAgreements.get` | `deputy.api.employeeAgreements.get` | `read` | Retrieve employee agreement by given Id. |
| `employeeAgreements.list` | `deputy.api.employeeAgreements.list` | `read` | Retrieve list of employee agreements. |
| `employeeOnboarding.countRemainingPromoUsages` | `deputy.api.employeeOnboarding.countRemainingPromoUsages` | `read` | Get remaining promo usages. |
| `employeeOnboarding.listStatus` | `deputy.api.employeeOnboarding.listStatus` | `read` | List onboarding status. |
| `employeeOnboarding.listUpdatedBetween` | `deputy.api.employeeOnboarding.listUpdatedBetween` | `read` | Getting all the employees for selected locations and date range. |
| `employeeProfiles.get` | `deputy.api.employeeProfiles.get` | `read` | Retrieve employee profile by given Id. |
| `employeeProfiles.list` | `deputy.api.employeeProfiles.list` | `read` | Retrieve list of employee profile. Supports searching by name, company, active status, role, and other fields using the filters parameter. |
| `employeeProfiles.listByIds` | `deputy.api.employeeProfiles.listByIds` | `read` | Retrieve employee profiles by IDs and custom filters. |
| `employeeProfiles.listHistory` | `deputy.api.employeeProfiles.listHistory` | `read` | Retrieve Employee Profile History by Employee ID. |
| `employees.create` | `deputy.api.employees.create` | `destructive` | Create an employee setup. The answer includes the employee's kiosk sign-in PIN (user.pin). |
| `employees.createMany` | `deputy.api.employees.createMany` | `destructive` | Create a bunch of employee setups. The answer includes each employee's kiosk sign-in PIN (user.pin). |
| `employees.get` | `deputy.api.employees.get` | `destructive` | Retrieve employee by given Id. The answer includes the employee's kiosk sign-in PIN (user.pin). |
| `employees.getStandardDayHours` | `deputy.api.employees.getStandardDayHours` | `read` | Get employee standard day hours. |
| `employees.list` | `deputy.api.employees.list` | `destructive` | Retrieve list of employees. The answer includes each employee's kiosk sign-in PIN (user.pin). |
| `employees.listPreferences` | `deputy.api.employees.listPreferences` | `read` | List one employee's preferences (work preferences they set) by employee id. |
| `employees.update` | `deputy.api.employees.update` | `destructive` | Patch an employee setup. The answer includes the employee's kiosk sign-in PIN (user.pin). |
| `employees.updateMany` | `deputy.api.employees.updateMany` | `destructive` | Patch an employee setup. The answer includes each employee's kiosk sign-in PIN (user.pin). |
| `employees.validateEmails` | `deputy.api.employees.validateEmails` | `read` | Check whether email addresses can be used for new employees (not already taken in the account). |
| `employeeSentiment.getLocationSummary` | `deputy.api.employeeSentiment.getLocationSummary` | `read` | Get employee sentiment aggregated by location. |
| `employeeSentiment.getLocationWeeklySummary` | `deputy.api.employeeSentiment.getLocationWeeklySummary` | `read` | Get weekly aggregated employee sentiment data by location. |
| `employeeSentiment.getSettings` | `deputy.api.employeeSentiment.getSettings` | `read` | Get the account's employee sentiment (pulse survey) settings. |
| `employeeSentiment.getSummary` | `deputy.api.employeeSentiment.getSummary` | `read` | Get employee sentiment aggregated data. |
| `employeeSentiment.getWeeklySummary` | `deputy.api.employeeSentiment.getWeeklySummary` | `read` | Get weekly aggregated employee sentiment data. |
| `employmentConditions.get` | `deputy.api.employmentConditions.get` | `read` | Retrieve employment condition by given Id. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install. |
| `employmentConditions.list` | `deputy.api.employmentConditions.list` | `read` | Retrieve list of employment conditions. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install. |
| `employmentContracts.create` | `deputy.api.employmentContracts.create` | `write` | Create a new Employment Contract. |
| `employmentContracts.delete` | `deputy.api.employmentContracts.delete` | `destructive` | Delete a Employment Contracts. |
| `employmentContracts.get` | `deputy.api.employmentContracts.get` | `read` | Retrieve Employment Contracts by given Id. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install. |
| `employmentContracts.list` | `deputy.api.employmentContracts.list` | `read` | List all existing Employment Contracts. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install. |
| `employmentContracts.update` | `deputy.api.employmentContracts.update` | `write` | Update an existing Employment Contracts. |
| `files.upload` | `deputy.api.files.upload` | `write` | Upload a file to Deputy (for example a document to attach to a record); the answer carries the file id. |
| `hr.performOnboardingAction` | `deputy.api.hr.performOnboardingAction` | `destructive` | Perform. An onboarding action can email the employee (for example, an onboarding invitation). |
| `laborModelRules.copy` | `deputy.api.laborModelRules.copy` | `write` | Bulk copy labor model rules from one location to many locations. |
| `laborModelRules.create` | `deputy.api.laborModelRules.create` | `write` | Create a New Labor Model Rule. |
| `laborModelRules.delete` | `deputy.api.laborModelRules.delete` | `destructive` | Delete a Labor Model Rule. |
| `laborModelRules.deleteMany` | `deputy.api.laborModelRules.deleteMany` | `destructive` | Bulk Delete labor model rules. |
| `laborModelRules.list` | `deputy.api.laborModelRules.list` | `read` | Get all Labor Model Rules. |
| `laborModelRules.listPendingJobs` | `deputy.api.laborModelRules.listPendingJobs` | `read` | Get pending labor model run jobs. |
| `laborModelRules.run` | `deputy.api.laborModelRules.run` | `write` | Run labor model for start and end timestamp. |
| `laborModelRules.update` | `deputy.api.laborModelRules.update` | `write` | Edit an Existing Labor Model Rule. |
| `leave.absences.validate` | `deputy.api.leave.absences.validate` | `read` | Validate employee leave absences. |
| `leave.accruals.previewAgreedHoursRecalculation` | `deputy.api.leave.accruals.previewAgreedHoursRecalculation` | `read` | Agreed hours recalculation preview. |
| `leave.auditLog.list` | `deputy.api.leave.auditLog.list` | `read` | List the audit log of one employee's leave policy: balance changes and who made them. |
| `leave.balances.create` | `deputy.api.leave.balances.create` | `write` | Create leave balance. |
| `leave.balances.get` | `deputy.api.leave.balances.get` | `read` | Get one employee's leave balances under one leave rule. |
| `leave.balances.listForEmployee` | `deputy.api.leave.balances.listForEmployee` | `read` | List leave balances for employee. |
| `leave.concurrentCap.get` | `deputy.api.leave.concurrentCap.get` | `read` | Get concurrent leave cap config. |
| `leave.config.get` | `deputy.api.leave.config.get` | `read` | Get the account's leave configuration. |
| `leave.config.update` | `deputy.api.leave.config.update` | `write` | Update the account's leave configuration (only the fields sent change). |
| `leave.entitlements.listEmployeesForRule` | `deputy.api.leave.entitlements.listEmployeesForRule` | `read` | Get employees by entitled leave rule. |
| `leave.entitlements.listForEmployee` | `deputy.api.leave.entitlements.listForEmployee` | `read` | Get employee leave entitlements. |
| `leave.locationSettings.get` | `deputy.api.leave.locationSettings.get` | `read` | Get Leave Location Settings. Live 12-08 on a US (na) trial account Deputy answered 404 "No method for management found": the route is not served on every install. |
| `leave.nonWorkingDays.list` | `deputy.api.leave.nonWorkingDays.list` | `read` | Get non working days to given company id and date range. |
| `leave.payRules.countOvertime` | `deputy.api.leave.payRules.countOvertime` | `read` | Count overtime pay rules by leave rule ID. |
| `leave.requests.create` | `deputy.api.leave.requests.create` | `destructive` | Create a new leave request. Deputy notifies the managers listed in notifyManagerIds. |
| `leave.requests.delete` | `deputy.api.leave.requests.delete` | `destructive` | Delete a leave request. |
| `leave.requests.get` | `deputy.api.leave.requests.get` | `read` | Retrieve leave request by given Id. |
| `leave.requests.list` | `deputy.api.leave.requests.list` | `read` | List all existing leave request. |
| `leave.requests.listUpcoming` | `deputy.api.leave.requests.listUpcoming` | `read` | List upcoming leave requests for an employee. |
| `leave.requests.update` | `deputy.api.leave.requests.update` | `destructive` | Update an existing leave request. Deputy notifies the managers listed in notifyManagerIds. |
| `leave.requests.updateExternalId` | `deputy.api.leave.requests.updateExternalId` | `destructive` | Update the external ID of a leave request. Deputy notifies the managers listed in notifyManagerIds. |
| `leave.rules.listToil` | `deputy.api.leave.rules.listToil` | `read` | List toil leave rules. |
| `locations.fetchSettings` | `deputy.api.locations.fetchSettings` | `read` | Retrieve list of location setting. |
| `locations.fetchSettingValues` | `deputy.api.locations.fetchSettingValues` | `read` | Retrieve list of location setting lite version. |
| `locations.get` | `deputy.api.locations.get` | `read` | Retrieve location profile by given Id. |
| `locations.list` | `deputy.api.locations.list` | `read` | Retrieve list of location profile with filtering capabilities. Supports searching by name, code, active status, parent location, and other fields using the filters parameter. |
| `locations.unarchive` | `deputy.api.locations.unarchive` | `write` | Unarchive location by given Id. |
| `locations.updateAddress` | `deputy.api.locations.updateAddress` | `write` | Update Address of location profile by given Id. |
| `locations.updateBusinessNumber` | `deputy.api.locations.updateBusinessNumber` | `write` | Update Business Number of location profile by given Id. |
| `me.getIncomingShiftOffer` | `deputy.api.me.getIncomingShiftOffer` | `read` | Get incoming shift offer. |
| `me.listAlsoWorking` | `deputy.api.me.listAlsoWorking` | `read` | Retrieve my colleagues that are also working. |
| `me.listPendingSwaps` | `deputy.api.me.listPendingSwaps` | `read` | Get pending swap shifts. |
| `metrics.delete` | `deputy.api.metrics.delete` | `destructive` | Delete metric values (sales or other forecast data) that match the body. |
| `metrics.download` | `deputy.api.metrics.download` | `read` | Download metric values (sales and other forecast data) for a date range. |
| `metrics.getBudgetStatus` | `deputy.api.metrics.getBudgetStatus` | `read` | check budget status. |
| `metrics.getRaw` | `deputy.api.metrics.getRaw` | `read` | Get raw metric values (sales and other forecast data) for a date range. |
| `metrics.upsert` | `deputy.api.metrics.upsert` | `write` | Create or update metric values (sales or other forecast data) by location, type and time. |
| `metrics.upsertMany` | `deputy.api.metrics.upsertMany` | `write` | Upsert metrics asynchronously. |
| `my.leave.list` | `deputy.api.my.leave.list` | `read` | List the leave requests of the user the token belongs to. |
| `my.locations.get` | `deputy.api.my.locations.get` | `read` | Get one location the user the token belongs to can work in, by id. |
| `my.locations.list` | `deputy.api.my.locations.list` | `read` | List the locations the user the token belongs to can work in. |
| `my.rosters.listUpcoming` | `deputy.api.my.rosters.listUpcoming` | `read` | List the upcoming shifts (rosters) of the user the token belongs to: when they next work. |
| `my.tasks.list` | `deputy.api.my.tasks.list` | `read` | List the tasks of the user the token belongs to. |
| `my.timesheets.list` | `deputy.api.my.timesheets.list` | `read` | List the timesheets of the user the token belongs to. |
| `my.unavailability.list` | `deputy.api.my.unavailability.list` | `read` | List the unavailability entries of the user the token belongs to. |
| `payCalendars.assignEmployees` | `deputy.api.payCalendars.assignEmployees` | `write` | Assign pay calendar to employees. |
| `payCalendars.create` | `deputy.api.payCalendars.create` | `write` | Create pay calendar. |
| `payCalendars.deactivate` | `deputy.api.payCalendars.deactivate` | `write` | Deactivate a pay calendar by id. |
| `payCalendars.get` | `deputy.api.payCalendars.get` | `read` | Retrieve a pay calendar by id. |
| `payCalendars.list` | `deputy.api.payCalendars.list` | `read` | Retrieve list of pay calendars. |
| `payCalendars.listEmployees` | `deputy.api.payCalendars.listEmployees` | `read` | Retrieve list of employees assigned to a pay calendar. |
| `payCalendars.listPayPeriods` | `deputy.api.payCalendars.listPayPeriods` | `read` | Retrieve list of employees assigned to a pay calendar. |
| `payCalendars.searchEmployees` | `deputy.api.payCalendars.searchEmployees` | `read` | Retrieve list of employees assigned to a pay calendar. |
| `payCalendars.update` | `deputy.api.payCalendars.update` | `write` | Update pay calendar. |
| `payComparison.cancelReports` | `deputy.api.payComparison.cancelReports` | `write` | Cancel Pay Comparison reports. Cancels one or more reports while they are in the PENDING state. Additional results will not be calculated and the Excel spreadsheet will not be created. Reports which can't be found are ignored. Reports which are not PENDING are ignored. |
| `payComparison.deleteReports` | `deputy.api.payComparison.deleteReports` | `destructive` | Delete Pay Comparison reports. |
| `payComparison.downloadReport` | `deputy.api.payComparison.downloadReport` | `read` | Download Pay Comparison reports. |
| `payComparison.listEmployees` | `deputy.api.payComparison.listEmployees` | `read` | Gets Pay Comparison Employees. Returns a list of employees matching the criteria. It is better to use the new employeeQuery field, which can match against contract ID and employee ID. NB: It is impossible to retrieve an employee if they have no contract. |
| `payComparison.listReports` | `deputy.api.payComparison.listReports` | `read` | Find a list of Pay Comparison reports. |
| `payComparison.resubmitReports` | `deputy.api.payComparison.resubmitReports` | `write` | Resubmit Pay Comparison reports. |
| `payComparison.submitReport` | `deputy.api.payComparison.submitReport` | `write` | Submit a Pay Comparison report. Use this endpoint to submit a new pay comparison report. Note that you may specify comparisonContractId or awardOverride but not both. If specifying awardOverride, you must also specify baseRateOverride. baseRateOverride must not be specified with comparisonContractId. |
| `payroll.listAwardsLibrary` | `deputy.api.payroll.listAwardsLibrary` | `read` | List the award library: the awards (pay templates) by country, each with its award code, that supervise.employees.setAwardFromLibrary takes. |
| `payrollExportTemplates.create` | `deputy.api.payrollExportTemplates.create` | `write` | Create a new Template. |
| `payrollExportTemplates.delete` | `deputy.api.payrollExportTemplates.delete` | `destructive` | Delete a payroll export template by id. |
| `payrollExportTemplates.get` | `deputy.api.payrollExportTemplates.get` | `read` | Get a Template with given ID. |
| `payrollExportTemplates.list` | `deputy.api.payrollExportTemplates.list` | `read` | List the account's payroll export templates (the layouts timesheets are exported in). |
| `payrollExportTemplates.update` | `deputy.api.payrollExportTemplates.update` | `write` | Update a payroll export template by id. |
| `people.listCompanies` | `deputy.api.people.listCompanies` | `read` | Get a list of Companies. |
| `people.listContracts` | `deputy.api.people.listContracts` | `read` | Get a list of Contracts used within a Company. |
| `permissions.list` | `deputy.api.permissions.list` | `read` | List the permissions (privileges) of the user the token belongs to. Live 12-08 with a permanent token Deputy answered 403 "Invalid subject request". |
| `permissions.listEmployeesWithPrivilege` | `deputy.api.permissions.listEmployeesWithPrivilege` | `read` | Get employee IDs with privilege. Live 12-08 with a permanent token Deputy answered 403 "Invalid subject request". |
| `permissions.listUsersWithPrivilege` | `deputy.api.permissions.listUsersWithPrivilege` | `read` | Get user IDs with privilege. Live 12-08 with a permanent token Deputy answered 403 "Invalid subject request". |
| `reactions.create` | `deputy.api.reactions.create` | `write` | Create a new reaction. |
| `reactions.delete` | `deputy.api.reactions.delete` | `destructive` | Delete an existing reaction. |
| `reports.create` | `deputy.api.reports.create` | `write` | Create a report of the type in the body; the answer carries its id for reports.getUrl. |
| `reports.exportScheduleVariance` | `deputy.api.reports.exportScheduleVariance` | `read` | Retrieve a export schedule vs timesheet vs sales report (via background job). Live 12-08 Deputy answered 400 "areaIds: must specify at least one area" without areaIds. |
| `reports.getUrl` | `deputy.api.reports.getUrl` | `write` | Get the download URL of a report by type and id. |
| `reports.list` | `deputy.api.reports.list` | `read` | List the reports of one type. |
| `resource.address.addComment` | `deputy.api.resource.address.addComment` | `write` | Add a comment to one address record (Address). |
| `resource.address.bulkUpsert` | `deputy.api.resource.address.bulkUpsert` | `write` | Bulk create/update Address. Accepts an array of records. Each record is processed independently. |
| `resource.address.create` | `deputy.api.resource.address.create` | `write` | Create a address record (Address). Send the fields to set; the answer is the new record with its Id. |
| `resource.address.createOrReplace` | `deputy.api.resource.address.createOrReplace` | `write` | Create a address record (Address) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.address.delete` | `deputy.api.resource.address.delete` | `destructive` | Delete a address record (Address) by its Id. |
| `resource.address.deleteComment` | `deputy.api.resource.address.deleteComment` | `destructive` | Delete one comment from a address record (Address). |
| `resource.address.get` | `deputy.api.resource.address.get` | `read` | Get one address record (Address) by its Id. |
| `resource.address.getAsOf` | `deputy.api.resource.address.getAsOf` | `read` | Get a address record (Address) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.address.getFieldInfo` | `deputy.api.resource.address.getFieldInfo` | `read` | Get field metadata for Address. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.address.list` | `deputy.api.resource.address.list` | `read` | List address records (Address) the caller can see, up to 500 per call. For a filtered or paged list use resource.address.search. |
| `resource.address.listComments` | `deputy.api.resource.address.listComments` | `read` | List the comments on one address record (Address). |
| `resource.address.listHistory` | `deputy.api.resource.address.listHistory` | `read` | List the change history of one address record (Address). |
| `resource.address.predict` | `deputy.api.resource.address.predict` | `read` | Predict-match a Address record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.address.replace` | `deputy.api.resource.address.replace` | `write` | Update a address record (Address) by Id with PUT; Deputy names it replace. |
| `resource.address.search` | `deputy.api.resource.address.search` | `read` | Search address records (Address). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.address.update` | `deputy.api.resource.address.update` | `write` | Update a address record (Address) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.category.addComment` | `deputy.api.resource.category.addComment` | `write` | Add a comment to one category record (Category). |
| `resource.category.deleteComment` | `deputy.api.resource.category.deleteComment` | `destructive` | Delete one comment from a category record (Category). |
| `resource.category.get` | `deputy.api.resource.category.get` | `read` | Get one category record (Category) by its Id. |
| `resource.category.getAsOf` | `deputy.api.resource.category.getAsOf` | `read` | Get a category record (Category) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.category.getFieldInfo` | `deputy.api.resource.category.getFieldInfo` | `read` | Get field metadata for Category. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.category.list` | `deputy.api.resource.category.list` | `read` | List category records (Category) the caller can see, up to 500 per call. For a filtered or paged list use resource.category.search. |
| `resource.category.listComments` | `deputy.api.resource.category.listComments` | `read` | List the comments on one category record (Category). |
| `resource.category.listHistory` | `deputy.api.resource.category.listHistory` | `read` | List the change history of one category record (Category). |
| `resource.category.predict` | `deputy.api.resource.category.predict` | `read` | Predict-match a Category record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.category.search` | `deputy.api.resource.category.search` | `read` | Search category records (Category). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.comment.addComment` | `deputy.api.resource.comment.addComment` | `write` | Add a comment to one comment record (Comment). |
| `resource.comment.deleteComment` | `deputy.api.resource.comment.deleteComment` | `destructive` | Delete one comment from a comment record (Comment). |
| `resource.comment.get` | `deputy.api.resource.comment.get` | `read` | Get one comment record (Comment) by its Id. |
| `resource.comment.getAsOf` | `deputy.api.resource.comment.getAsOf` | `read` | Get a comment record (Comment) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.comment.getFieldInfo` | `deputy.api.resource.comment.getFieldInfo` | `read` | Get field metadata for Comment. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.comment.list` | `deputy.api.resource.comment.list` | `read` | List comment records (Comment) the caller can see, up to 500 per call. For a filtered or paged list use resource.comment.search. |
| `resource.comment.listComments` | `deputy.api.resource.comment.listComments` | `read` | List the comments on one comment record (Comment). |
| `resource.comment.listHistory` | `deputy.api.resource.comment.listHistory` | `read` | List the change history of one comment record (Comment). |
| `resource.comment.predict` | `deputy.api.resource.comment.predict` | `read` | Predict-match a Comment record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.comment.search` | `deputy.api.resource.comment.search` | `read` | Search comment records (Comment). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.company.addComment` | `deputy.api.resource.company.addComment` | `write` | Add a comment to one company record (Company). |
| `resource.company.deleteComment` | `deputy.api.resource.company.deleteComment` | `destructive` | Delete one comment from a company record (Company). |
| `resource.company.get` | `deputy.api.resource.company.get` | `read` | Get one company record (Company) by its Id. |
| `resource.company.getAsOf` | `deputy.api.resource.company.getAsOf` | `read` | Get a company record (Company) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.company.getFieldInfo` | `deputy.api.resource.company.getFieldInfo` | `read` | Get field metadata for Company. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.company.list` | `deputy.api.resource.company.list` | `read` | List company records (Company) the caller can see, up to 500 per call. For a filtered or paged list use resource.company.search. |
| `resource.company.listComments` | `deputy.api.resource.company.listComments` | `read` | List the comments on one company record (Company). |
| `resource.company.listHistory` | `deputy.api.resource.company.listHistory` | `read` | List the change history of one company record (Company). |
| `resource.company.predict` | `deputy.api.resource.company.predict` | `read` | Predict-match a Company record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.company.search` | `deputy.api.resource.company.search` | `read` | Search company records (Company). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.companyPeriod.addComment` | `deputy.api.resource.companyPeriod.addComment` | `write` | Add a comment to one company period record (CompanyPeriod). |
| `resource.companyPeriod.deleteComment` | `deputy.api.resource.companyPeriod.deleteComment` | `destructive` | Delete one comment from a company period record (CompanyPeriod). |
| `resource.companyPeriod.get` | `deputy.api.resource.companyPeriod.get` | `read` | Get one company period record (CompanyPeriod) by its Id. |
| `resource.companyPeriod.getAsOf` | `deputy.api.resource.companyPeriod.getAsOf` | `read` | Get a company period record (CompanyPeriod) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.companyPeriod.getFieldInfo` | `deputy.api.resource.companyPeriod.getFieldInfo` | `read` | Get field metadata for CompanyPeriod. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.companyPeriod.list` | `deputy.api.resource.companyPeriod.list` | `read` | List company period records (CompanyPeriod) the caller can see, up to 500 per call. For a filtered or paged list use resource.companyPeriod.search. |
| `resource.companyPeriod.listComments` | `deputy.api.resource.companyPeriod.listComments` | `read` | List the comments on one company period record (CompanyPeriod). |
| `resource.companyPeriod.listHistory` | `deputy.api.resource.companyPeriod.listHistory` | `read` | List the change history of one company period record (CompanyPeriod). |
| `resource.companyPeriod.predict` | `deputy.api.resource.companyPeriod.predict` | `read` | Predict-match a CompanyPeriod record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.companyPeriod.search` | `deputy.api.resource.companyPeriod.search` | `read` | Search company period records (CompanyPeriod). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.contact.addComment` | `deputy.api.resource.contact.addComment` | `write` | Add a comment to one contact record (Contact). |
| `resource.contact.bulkUpsert` | `deputy.api.resource.contact.bulkUpsert` | `destructive` | Bulk create/update Contact. Accepts an array of records. Each record is processed independently. It can change an employee's email address, where Deputy sends sign-in and invitation emails. |
| `resource.contact.create` | `deputy.api.resource.contact.create` | `destructive` | Create a contact record (Contact). Send the fields to set; the answer is the new record with its Id. It can change an employee's email address, where Deputy sends sign-in and invitation emails. |
| `resource.contact.createOrReplace` | `deputy.api.resource.contact.createOrReplace` | `destructive` | Create a contact record (Contact) with PUT on the collection; Deputy names it create-or-replace. It can change an employee's email address, where Deputy sends sign-in and invitation emails. |
| `resource.contact.delete` | `deputy.api.resource.contact.delete` | `destructive` | Delete a contact record (Contact) by its Id. |
| `resource.contact.deleteComment` | `deputy.api.resource.contact.deleteComment` | `destructive` | Delete one comment from a contact record (Contact). |
| `resource.contact.get` | `deputy.api.resource.contact.get` | `read` | Get one contact record (Contact) by its Id. |
| `resource.contact.getAsOf` | `deputy.api.resource.contact.getAsOf` | `read` | Get a contact record (Contact) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.contact.getFieldInfo` | `deputy.api.resource.contact.getFieldInfo` | `read` | Get field metadata for Contact. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.contact.list` | `deputy.api.resource.contact.list` | `read` | List contact records (Contact) the caller can see, up to 500 per call. For a filtered or paged list use resource.contact.search. |
| `resource.contact.listComments` | `deputy.api.resource.contact.listComments` | `read` | List the comments on one contact record (Contact). |
| `resource.contact.listHistory` | `deputy.api.resource.contact.listHistory` | `read` | List the change history of one contact record (Contact). |
| `resource.contact.predict` | `deputy.api.resource.contact.predict` | `read` | Predict-match a Contact record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.contact.replace` | `deputy.api.resource.contact.replace` | `destructive` | Update a contact record (Contact) by Id with PUT; Deputy names it replace. It can change an employee's email address, where Deputy sends sign-in and invitation emails. |
| `resource.contact.search` | `deputy.api.resource.contact.search` | `read` | Search contact records (Contact). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.contact.update` | `deputy.api.resource.contact.update` | `destructive` | Update a contact record (Contact) by Id. Fields left out keep their values; the answer is the updated record. It can change an employee's email address, where Deputy sends sign-in and invitation emails. |
| `resource.country.addComment` | `deputy.api.resource.country.addComment` | `write` | Add a comment to one country record (Country). |
| `resource.country.deleteComment` | `deputy.api.resource.country.deleteComment` | `destructive` | Delete one comment from a country record (Country). |
| `resource.country.get` | `deputy.api.resource.country.get` | `read` | Get one country record (Country) by its Id. |
| `resource.country.getAsOf` | `deputy.api.resource.country.getAsOf` | `read` | Get a country record (Country) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.country.getFieldInfo` | `deputy.api.resource.country.getFieldInfo` | `read` | Get field metadata for Country. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.country.list` | `deputy.api.resource.country.list` | `read` | List country records (Country) the caller can see, up to 500 per call. For a filtered or paged list use resource.country.search. |
| `resource.country.listComments` | `deputy.api.resource.country.listComments` | `read` | List the comments on one country record (Country). |
| `resource.country.listHistory` | `deputy.api.resource.country.listHistory` | `read` | List the change history of one country record (Country). |
| `resource.country.predict` | `deputy.api.resource.country.predict` | `read` | Predict-match a Country record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.country.search` | `deputy.api.resource.country.search` | `read` | Search country records (Country). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.customAppData.addComment` | `deputy.api.resource.customAppData.addComment` | `write` | Add a comment to one custom app data record (CustomAppData). |
| `resource.customAppData.deleteComment` | `deputy.api.resource.customAppData.deleteComment` | `destructive` | Delete one comment from a custom app data record (CustomAppData). |
| `resource.customAppData.get` | `deputy.api.resource.customAppData.get` | `read` | Get one custom app data record (CustomAppData) by its Id. |
| `resource.customAppData.getAsOf` | `deputy.api.resource.customAppData.getAsOf` | `read` | Get a custom app data record (CustomAppData) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.customAppData.getFieldInfo` | `deputy.api.resource.customAppData.getFieldInfo` | `read` | Get field metadata for CustomAppData. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.customAppData.list` | `deputy.api.resource.customAppData.list` | `read` | List custom app data records (CustomAppData) the caller can see, up to 500 per call. For a filtered or paged list use resource.customAppData.search. |
| `resource.customAppData.listComments` | `deputy.api.resource.customAppData.listComments` | `read` | List the comments on one custom app data record (CustomAppData). |
| `resource.customAppData.listHistory` | `deputy.api.resource.customAppData.listHistory` | `read` | List the change history of one custom app data record (CustomAppData). |
| `resource.customAppData.predict` | `deputy.api.resource.customAppData.predict` | `read` | Predict-match a CustomAppData record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.customAppData.search` | `deputy.api.resource.customAppData.search` | `read` | Search custom app data records (CustomAppData). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.customField.addComment` | `deputy.api.resource.customField.addComment` | `write` | Add a comment to one custom field record (CustomField). |
| `resource.customField.bulkUpsert` | `deputy.api.resource.customField.bulkUpsert` | `destructive` | Bulk create/update CustomField. Accepts an array of records. Each record is processed independently. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.customField.create` | `deputy.api.resource.customField.create` | `destructive` | Create a custom field record (CustomField). Send the fields to set; the answer is the new record with its Id. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.customField.createOrReplace` | `deputy.api.resource.customField.createOrReplace` | `destructive` | Create a custom field record (CustomField) with PUT on the collection; Deputy names it create-or-replace. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.customField.delete` | `deputy.api.resource.customField.delete` | `destructive` | Delete a custom field record (CustomField) by its Id. |
| `resource.customField.deleteComment` | `deputy.api.resource.customField.deleteComment` | `destructive` | Delete one comment from a custom field record (CustomField). |
| `resource.customField.get` | `deputy.api.resource.customField.get` | `read` | Get one custom field record (CustomField) by its Id. |
| `resource.customField.getAsOf` | `deputy.api.resource.customField.getAsOf` | `read` | Get a custom field record (CustomField) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.customField.getFieldInfo` | `deputy.api.resource.customField.getFieldInfo` | `read` | Get field metadata for CustomField. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.customField.list` | `deputy.api.resource.customField.list` | `read` | List custom field records (CustomField) the caller can see, up to 500 per call. For a filtered or paged list use resource.customField.search. |
| `resource.customField.listComments` | `deputy.api.resource.customField.listComments` | `read` | List the comments on one custom field record (CustomField). |
| `resource.customField.listHistory` | `deputy.api.resource.customField.listHistory` | `read` | List the change history of one custom field record (CustomField). |
| `resource.customField.predict` | `deputy.api.resource.customField.predict` | `read` | Predict-match a CustomField record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.customField.replace` | `deputy.api.resource.customField.replace` | `destructive` | Update a custom field record (CustomField) by Id with PUT; Deputy names it replace. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.customField.search` | `deputy.api.resource.customField.search` | `read` | Search custom field records (CustomField). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.customField.update` | `deputy.api.resource.customField.update` | `destructive` | Update a custom field record (CustomField) by Id. Fields left out keep their values; the answer is the updated record. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.customFieldData.addComment` | `deputy.api.resource.customFieldData.addComment` | `write` | Add a comment to one custom field data record (CustomFieldData). |
| `resource.customFieldData.bulkUpsert` | `deputy.api.resource.customFieldData.bulkUpsert` | `write` | Bulk create/update CustomFieldData. Accepts an array of records. Each record is processed independently. |
| `resource.customFieldData.create` | `deputy.api.resource.customFieldData.create` | `write` | Create a custom field data record (CustomFieldData). Send the fields to set; the answer is the new record with its Id. |
| `resource.customFieldData.createOrReplace` | `deputy.api.resource.customFieldData.createOrReplace` | `write` | Create a custom field data record (CustomFieldData) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.customFieldData.delete` | `deputy.api.resource.customFieldData.delete` | `destructive` | Delete a custom field data record (CustomFieldData) by its Id. |
| `resource.customFieldData.deleteComment` | `deputy.api.resource.customFieldData.deleteComment` | `destructive` | Delete one comment from a custom field data record (CustomFieldData). |
| `resource.customFieldData.get` | `deputy.api.resource.customFieldData.get` | `read` | Get one custom field data record (CustomFieldData) by its Id. |
| `resource.customFieldData.getAsOf` | `deputy.api.resource.customFieldData.getAsOf` | `read` | Get a custom field data record (CustomFieldData) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.customFieldData.getFieldInfo` | `deputy.api.resource.customFieldData.getFieldInfo` | `read` | Get field metadata for CustomFieldData. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.customFieldData.list` | `deputy.api.resource.customFieldData.list` | `read` | List custom field data records (CustomFieldData) the caller can see, up to 500 per call. For a filtered or paged list use resource.customFieldData.search. |
| `resource.customFieldData.listComments` | `deputy.api.resource.customFieldData.listComments` | `read` | List the comments on one custom field data record (CustomFieldData). |
| `resource.customFieldData.listHistory` | `deputy.api.resource.customFieldData.listHistory` | `read` | List the change history of one custom field data record (CustomFieldData). |
| `resource.customFieldData.predict` | `deputy.api.resource.customFieldData.predict` | `read` | Predict-match a CustomFieldData record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.customFieldData.replace` | `deputy.api.resource.customFieldData.replace` | `write` | Update a custom field data record (CustomFieldData) by Id with PUT; Deputy names it replace. |
| `resource.customFieldData.search` | `deputy.api.resource.customFieldData.search` | `read` | Search custom field data records (CustomFieldData). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.customFieldData.update` | `deputy.api.resource.customFieldData.update` | `write` | Update a custom field data record (CustomFieldData) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.employee.addComment` | `deputy.api.resource.employee.addComment` | `write` | Add a comment to one employee record (Employee). |
| `resource.employee.bulkUpsert` | `deputy.api.resource.employee.bulkUpsert` | `destructive` | Bulk create/update Employee. Accepts an array of records. Each record is processed independently. It can set an access level (Role), which changes what an employee can see and do in Deputy. |
| `resource.employee.create` | `deputy.api.resource.employee.create` | `destructive` | Create a employee record (Employee). Send the fields to set; the answer is the new record with its Id. It can set an access level (Role), which changes what an employee can see and do in Deputy. |
| `resource.employee.createOrReplace` | `deputy.api.resource.employee.createOrReplace` | `destructive` | Create a employee record (Employee) with PUT on the collection; Deputy names it create-or-replace. It can set an access level (Role), which changes what an employee can see and do in Deputy. |
| `resource.employee.delete` | `deputy.api.resource.employee.delete` | `destructive` | Delete a employee record (Employee) by its Id. |
| `resource.employee.deleteComment` | `deputy.api.resource.employee.deleteComment` | `destructive` | Delete one comment from a employee record (Employee). |
| `resource.employee.get` | `deputy.api.resource.employee.get` | `read` | Get one employee record (Employee) by its Id. |
| `resource.employee.getAsOf` | `deputy.api.resource.employee.getAsOf` | `read` | Get a employee record (Employee) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employee.getFieldInfo` | `deputy.api.resource.employee.getFieldInfo` | `read` | Get field metadata for Employee. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employee.list` | `deputy.api.resource.employee.list` | `read` | List employee records (Employee) the caller can see, up to 500 per call. For a filtered or paged list use resource.employee.search. |
| `resource.employee.listComments` | `deputy.api.resource.employee.listComments` | `read` | List the comments on one employee record (Employee). |
| `resource.employee.listHistory` | `deputy.api.resource.employee.listHistory` | `read` | List the change history of one employee record (Employee). |
| `resource.employee.predict` | `deputy.api.resource.employee.predict` | `read` | Predict-match a Employee record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employee.replace` | `deputy.api.resource.employee.replace` | `destructive` | Update a employee record (Employee) by Id with PUT; Deputy names it replace. It can set an access level (Role), which changes what an employee can see and do in Deputy. |
| `resource.employee.search` | `deputy.api.resource.employee.search` | `read` | Search employee records (Employee). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employee.update` | `deputy.api.resource.employee.update` | `destructive` | Update a employee record (Employee) by Id. Fields left out keep their values; the answer is the updated record. It can set an access level (Role), which changes what an employee can see and do in Deputy. |
| `resource.employeeAgreement.addComment` | `deputy.api.resource.employeeAgreement.addComment` | `write` | Add a comment to one employee agreement record (EmployeeAgreement). |
| `resource.employeeAgreement.bulkUpsert` | `deputy.api.resource.employeeAgreement.bulkUpsert` | `write` | Bulk create/update EmployeeAgreement. Accepts an array of records. Each record is processed independently. |
| `resource.employeeAgreement.create` | `deputy.api.resource.employeeAgreement.create` | `write` | Create a employee agreement record (EmployeeAgreement). Send the fields to set; the answer is the new record with its Id. |
| `resource.employeeAgreement.createOrReplace` | `deputy.api.resource.employeeAgreement.createOrReplace` | `write` | Create a employee agreement record (EmployeeAgreement) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.employeeAgreement.delete` | `deputy.api.resource.employeeAgreement.delete` | `destructive` | Delete a employee agreement record (EmployeeAgreement) by its Id. |
| `resource.employeeAgreement.deleteComment` | `deputy.api.resource.employeeAgreement.deleteComment` | `destructive` | Delete one comment from a employee agreement record (EmployeeAgreement). |
| `resource.employeeAgreement.get` | `deputy.api.resource.employeeAgreement.get` | `read` | Get one employee agreement record (EmployeeAgreement) by its Id. |
| `resource.employeeAgreement.getAsOf` | `deputy.api.resource.employeeAgreement.getAsOf` | `read` | Get a employee agreement record (EmployeeAgreement) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeAgreement.getFieldInfo` | `deputy.api.resource.employeeAgreement.getFieldInfo` | `read` | Get field metadata for EmployeeAgreement. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeAgreement.list` | `deputy.api.resource.employeeAgreement.list` | `read` | List employee agreement records (EmployeeAgreement) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAgreement.search. |
| `resource.employeeAgreement.listComments` | `deputy.api.resource.employeeAgreement.listComments` | `read` | List the comments on one employee agreement record (EmployeeAgreement). |
| `resource.employeeAgreement.listHistory` | `deputy.api.resource.employeeAgreement.listHistory` | `read` | List the change history of one employee agreement record (EmployeeAgreement). |
| `resource.employeeAgreement.predict` | `deputy.api.resource.employeeAgreement.predict` | `read` | Predict-match a EmployeeAgreement record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeAgreement.replace` | `deputy.api.resource.employeeAgreement.replace` | `write` | Update a employee agreement record (EmployeeAgreement) by Id with PUT; Deputy names it replace. |
| `resource.employeeAgreement.search` | `deputy.api.resource.employeeAgreement.search` | `read` | Search employee agreement records (EmployeeAgreement). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeAgreement.update` | `deputy.api.resource.employeeAgreement.update` | `write` | Update a employee agreement record (EmployeeAgreement) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.employeeAgreementAreaRate.addComment` | `deputy.api.resource.employeeAgreementAreaRate.addComment` | `write` | Add a comment to one employee agreement area rate record (EmployeeAgreementAreaRate). |
| `resource.employeeAgreementAreaRate.deleteComment` | `deputy.api.resource.employeeAgreementAreaRate.deleteComment` | `destructive` | Delete one comment from a employee agreement area rate record (EmployeeAgreementAreaRate). |
| `resource.employeeAgreementAreaRate.get` | `deputy.api.resource.employeeAgreementAreaRate.get` | `read` | Get one employee agreement area rate record (EmployeeAgreementAreaRate) by its Id. |
| `resource.employeeAgreementAreaRate.getAsOf` | `deputy.api.resource.employeeAgreementAreaRate.getAsOf` | `read` | Get a employee agreement area rate record (EmployeeAgreementAreaRate) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeAgreementAreaRate.getFieldInfo` | `deputy.api.resource.employeeAgreementAreaRate.getFieldInfo` | `read` | Get field metadata for EmployeeAgreementAreaRate. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeAgreementAreaRate.list` | `deputy.api.resource.employeeAgreementAreaRate.list` | `read` | List employee agreement area rate records (EmployeeAgreementAreaRate) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAgreementAreaRate.search. |
| `resource.employeeAgreementAreaRate.listComments` | `deputy.api.resource.employeeAgreementAreaRate.listComments` | `read` | List the comments on one employee agreement area rate record (EmployeeAgreementAreaRate). |
| `resource.employeeAgreementAreaRate.listHistory` | `deputy.api.resource.employeeAgreementAreaRate.listHistory` | `read` | List the change history of one employee agreement area rate record (EmployeeAgreementAreaRate). |
| `resource.employeeAgreementAreaRate.predict` | `deputy.api.resource.employeeAgreementAreaRate.predict` | `read` | Predict-match a EmployeeAgreementAreaRate record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeAgreementAreaRate.search` | `deputy.api.resource.employeeAgreementAreaRate.search` | `read` | Search employee agreement area rate records (EmployeeAgreementAreaRate). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeAgreementHistory.addComment` | `deputy.api.resource.employeeAgreementHistory.addComment` | `write` | Add a comment to one employee agreement history record (EmployeeAgreementHistory). |
| `resource.employeeAgreementHistory.deleteComment` | `deputy.api.resource.employeeAgreementHistory.deleteComment` | `destructive` | Delete one comment from a employee agreement history record (EmployeeAgreementHistory). |
| `resource.employeeAgreementHistory.get` | `deputy.api.resource.employeeAgreementHistory.get` | `read` | Get one employee agreement history record (EmployeeAgreementHistory) by its Id. |
| `resource.employeeAgreementHistory.getAsOf` | `deputy.api.resource.employeeAgreementHistory.getAsOf` | `read` | Get a employee agreement history record (EmployeeAgreementHistory) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeAgreementHistory.getFieldInfo` | `deputy.api.resource.employeeAgreementHistory.getFieldInfo` | `read` | Get field metadata for EmployeeAgreementHistory. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeAgreementHistory.list` | `deputy.api.resource.employeeAgreementHistory.list` | `read` | List employee agreement history records (EmployeeAgreementHistory) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAgreementHistory.search. |
| `resource.employeeAgreementHistory.listComments` | `deputy.api.resource.employeeAgreementHistory.listComments` | `read` | List the comments on one employee agreement history record (EmployeeAgreementHistory). |
| `resource.employeeAgreementHistory.listHistory` | `deputy.api.resource.employeeAgreementHistory.listHistory` | `read` | List the change history of one employee agreement history record (EmployeeAgreementHistory). |
| `resource.employeeAgreementHistory.predict` | `deputy.api.resource.employeeAgreementHistory.predict` | `read` | Predict-match a EmployeeAgreementHistory record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeAgreementHistory.search` | `deputy.api.resource.employeeAgreementHistory.search` | `read` | Search employee agreement history records (EmployeeAgreementHistory). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeAppraisal.addComment` | `deputy.api.resource.employeeAppraisal.addComment` | `write` | Add a comment to one employee appraisal record (EmployeeAppraisal). |
| `resource.employeeAppraisal.bulkUpsert` | `deputy.api.resource.employeeAppraisal.bulkUpsert` | `write` | Bulk create/update EmployeeAppraisal. Accepts an array of records. Each record is processed independently. |
| `resource.employeeAppraisal.create` | `deputy.api.resource.employeeAppraisal.create` | `write` | Create a employee appraisal record (EmployeeAppraisal). Send the fields to set; the answer is the new record with its Id. |
| `resource.employeeAppraisal.createOrReplace` | `deputy.api.resource.employeeAppraisal.createOrReplace` | `write` | Create a employee appraisal record (EmployeeAppraisal) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.employeeAppraisal.delete` | `deputy.api.resource.employeeAppraisal.delete` | `destructive` | Delete a employee appraisal record (EmployeeAppraisal) by its Id. |
| `resource.employeeAppraisal.deleteComment` | `deputy.api.resource.employeeAppraisal.deleteComment` | `destructive` | Delete one comment from a employee appraisal record (EmployeeAppraisal). |
| `resource.employeeAppraisal.get` | `deputy.api.resource.employeeAppraisal.get` | `read` | Get one employee appraisal record (EmployeeAppraisal) by its Id. |
| `resource.employeeAppraisal.getAsOf` | `deputy.api.resource.employeeAppraisal.getAsOf` | `read` | Get a employee appraisal record (EmployeeAppraisal) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeAppraisal.getFieldInfo` | `deputy.api.resource.employeeAppraisal.getFieldInfo` | `read` | Get field metadata for EmployeeAppraisal. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeAppraisal.list` | `deputy.api.resource.employeeAppraisal.list` | `read` | List employee appraisal records (EmployeeAppraisal) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAppraisal.search. |
| `resource.employeeAppraisal.listComments` | `deputy.api.resource.employeeAppraisal.listComments` | `read` | List the comments on one employee appraisal record (EmployeeAppraisal). |
| `resource.employeeAppraisal.listHistory` | `deputy.api.resource.employeeAppraisal.listHistory` | `read` | List the change history of one employee appraisal record (EmployeeAppraisal). |
| `resource.employeeAppraisal.predict` | `deputy.api.resource.employeeAppraisal.predict` | `read` | Predict-match a EmployeeAppraisal record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeAppraisal.replace` | `deputy.api.resource.employeeAppraisal.replace` | `write` | Update a employee appraisal record (EmployeeAppraisal) by Id with PUT; Deputy names it replace. |
| `resource.employeeAppraisal.search` | `deputy.api.resource.employeeAppraisal.search` | `read` | Search employee appraisal records (EmployeeAppraisal). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeAppraisal.update` | `deputy.api.resource.employeeAppraisal.update` | `write` | Update a employee appraisal record (EmployeeAppraisal) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.employeeAvailability.addComment` | `deputy.api.resource.employeeAvailability.addComment` | `write` | Add a comment to one employee availability record (EmployeeAvailability). |
| `resource.employeeAvailability.bulkUpsert` | `deputy.api.resource.employeeAvailability.bulkUpsert` | `write` | Bulk create/update EmployeeAvailability. Accepts an array of records. Each record is processed independently. |
| `resource.employeeAvailability.create` | `deputy.api.resource.employeeAvailability.create` | `write` | Create a employee availability record (EmployeeAvailability). Send the fields to set; the answer is the new record with its Id. |
| `resource.employeeAvailability.createOrReplace` | `deputy.api.resource.employeeAvailability.createOrReplace` | `write` | Create a employee availability record (EmployeeAvailability) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.employeeAvailability.delete` | `deputy.api.resource.employeeAvailability.delete` | `destructive` | Delete a employee availability record (EmployeeAvailability) by its Id. |
| `resource.employeeAvailability.deleteComment` | `deputy.api.resource.employeeAvailability.deleteComment` | `destructive` | Delete one comment from a employee availability record (EmployeeAvailability). |
| `resource.employeeAvailability.get` | `deputy.api.resource.employeeAvailability.get` | `read` | Get one employee availability record (EmployeeAvailability) by its Id. |
| `resource.employeeAvailability.getAsOf` | `deputy.api.resource.employeeAvailability.getAsOf` | `read` | Get a employee availability record (EmployeeAvailability) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeAvailability.getFieldInfo` | `deputy.api.resource.employeeAvailability.getFieldInfo` | `read` | Get field metadata for EmployeeAvailability. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeAvailability.list` | `deputy.api.resource.employeeAvailability.list` | `read` | List employee availability records (EmployeeAvailability) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeAvailability.search. |
| `resource.employeeAvailability.listComments` | `deputy.api.resource.employeeAvailability.listComments` | `read` | List the comments on one employee availability record (EmployeeAvailability). |
| `resource.employeeAvailability.listHistory` | `deputy.api.resource.employeeAvailability.listHistory` | `read` | List the change history of one employee availability record (EmployeeAvailability). |
| `resource.employeeAvailability.predict` | `deputy.api.resource.employeeAvailability.predict` | `read` | Predict-match a EmployeeAvailability record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeAvailability.replace` | `deputy.api.resource.employeeAvailability.replace` | `write` | Update a employee availability record (EmployeeAvailability) by Id with PUT; Deputy names it replace. |
| `resource.employeeAvailability.search` | `deputy.api.resource.employeeAvailability.search` | `read` | Search employee availability records (EmployeeAvailability). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeAvailability.update` | `deputy.api.resource.employeeAvailability.update` | `write` | Update a employee availability record (EmployeeAvailability) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.employeeContractedHours.addComment` | `deputy.api.resource.employeeContractedHours.addComment` | `write` | Add a comment to one employee contracted hours record (EmployeeContractedHours). |
| `resource.employeeContractedHours.bulkUpsert` | `deputy.api.resource.employeeContractedHours.bulkUpsert` | `write` | Bulk create/update EmployeeContractedHours. Accepts an array of records. Each record is processed independently. |
| `resource.employeeContractedHours.create` | `deputy.api.resource.employeeContractedHours.create` | `write` | Create a employee contracted hours record (EmployeeContractedHours). Send the fields to set; the answer is the new record with its Id. |
| `resource.employeeContractedHours.createOrReplace` | `deputy.api.resource.employeeContractedHours.createOrReplace` | `write` | Create a employee contracted hours record (EmployeeContractedHours) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.employeeContractedHours.delete` | `deputy.api.resource.employeeContractedHours.delete` | `destructive` | Delete a employee contracted hours record (EmployeeContractedHours) by its Id. |
| `resource.employeeContractedHours.deleteComment` | `deputy.api.resource.employeeContractedHours.deleteComment` | `destructive` | Delete one comment from a employee contracted hours record (EmployeeContractedHours). |
| `resource.employeeContractedHours.get` | `deputy.api.resource.employeeContractedHours.get` | `read` | Get one employee contracted hours record (EmployeeContractedHours) by its Id. |
| `resource.employeeContractedHours.getAsOf` | `deputy.api.resource.employeeContractedHours.getAsOf` | `read` | Get a employee contracted hours record (EmployeeContractedHours) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeContractedHours.getFieldInfo` | `deputy.api.resource.employeeContractedHours.getFieldInfo` | `read` | Get field metadata for EmployeeContractedHours. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeContractedHours.list` | `deputy.api.resource.employeeContractedHours.list` | `read` | List employee contracted hours records (EmployeeContractedHours) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeContractedHours.search. |
| `resource.employeeContractedHours.listComments` | `deputy.api.resource.employeeContractedHours.listComments` | `read` | List the comments on one employee contracted hours record (EmployeeContractedHours). |
| `resource.employeeContractedHours.listHistory` | `deputy.api.resource.employeeContractedHours.listHistory` | `read` | List the change history of one employee contracted hours record (EmployeeContractedHours). |
| `resource.employeeContractedHours.predict` | `deputy.api.resource.employeeContractedHours.predict` | `read` | Predict-match a EmployeeContractedHours record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeContractedHours.replace` | `deputy.api.resource.employeeContractedHours.replace` | `write` | Update a employee contracted hours record (EmployeeContractedHours) by Id with PUT; Deputy names it replace. |
| `resource.employeeContractedHours.search` | `deputy.api.resource.employeeContractedHours.search` | `read` | Search employee contracted hours records (EmployeeContractedHours). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeContractedHours.update` | `deputy.api.resource.employeeContractedHours.update` | `write` | Update a employee contracted hours record (EmployeeContractedHours) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.employeeContractedHoursShift.addComment` | `deputy.api.resource.employeeContractedHoursShift.addComment` | `write` | Add a comment to one employee contracted hours shift record (EmployeeContractedHoursShift). |
| `resource.employeeContractedHoursShift.bulkUpsert` | `deputy.api.resource.employeeContractedHoursShift.bulkUpsert` | `write` | Bulk create/update EmployeeContractedHoursShift. Accepts an array of records. Each record is processed independently. |
| `resource.employeeContractedHoursShift.create` | `deputy.api.resource.employeeContractedHoursShift.create` | `write` | Create a employee contracted hours shift record (EmployeeContractedHoursShift). Send the fields to set; the answer is the new record with its Id. |
| `resource.employeeContractedHoursShift.createOrReplace` | `deputy.api.resource.employeeContractedHoursShift.createOrReplace` | `write` | Create a employee contracted hours shift record (EmployeeContractedHoursShift) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.employeeContractedHoursShift.delete` | `deputy.api.resource.employeeContractedHoursShift.delete` | `destructive` | Delete a employee contracted hours shift record (EmployeeContractedHoursShift) by its Id. |
| `resource.employeeContractedHoursShift.deleteComment` | `deputy.api.resource.employeeContractedHoursShift.deleteComment` | `destructive` | Delete one comment from a employee contracted hours shift record (EmployeeContractedHoursShift). |
| `resource.employeeContractedHoursShift.get` | `deputy.api.resource.employeeContractedHoursShift.get` | `read` | Get one employee contracted hours shift record (EmployeeContractedHoursShift) by its Id. |
| `resource.employeeContractedHoursShift.getAsOf` | `deputy.api.resource.employeeContractedHoursShift.getAsOf` | `read` | Get a employee contracted hours shift record (EmployeeContractedHoursShift) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeContractedHoursShift.getFieldInfo` | `deputy.api.resource.employeeContractedHoursShift.getFieldInfo` | `read` | Get field metadata for EmployeeContractedHoursShift. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeContractedHoursShift.list` | `deputy.api.resource.employeeContractedHoursShift.list` | `read` | List employee contracted hours shift records (EmployeeContractedHoursShift) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeContractedHoursShift.search. |
| `resource.employeeContractedHoursShift.listComments` | `deputy.api.resource.employeeContractedHoursShift.listComments` | `read` | List the comments on one employee contracted hours shift record (EmployeeContractedHoursShift). |
| `resource.employeeContractedHoursShift.listHistory` | `deputy.api.resource.employeeContractedHoursShift.listHistory` | `read` | List the change history of one employee contracted hours shift record (EmployeeContractedHoursShift). |
| `resource.employeeContractedHoursShift.predict` | `deputy.api.resource.employeeContractedHoursShift.predict` | `read` | Predict-match a EmployeeContractedHoursShift record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeContractedHoursShift.replace` | `deputy.api.resource.employeeContractedHoursShift.replace` | `write` | Update a employee contracted hours shift record (EmployeeContractedHoursShift) by Id with PUT; Deputy names it replace. |
| `resource.employeeContractedHoursShift.search` | `deputy.api.resource.employeeContractedHoursShift.search` | `read` | Search employee contracted hours shift records (EmployeeContractedHoursShift). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeContractedHoursShift.update` | `deputy.api.resource.employeeContractedHoursShift.update` | `write` | Update a employee contracted hours shift record (EmployeeContractedHoursShift) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.employeeHistory.addComment` | `deputy.api.resource.employeeHistory.addComment` | `write` | Add a comment to one employee history record (EmployeeHistory). |
| `resource.employeeHistory.deleteComment` | `deputy.api.resource.employeeHistory.deleteComment` | `destructive` | Delete one comment from a employee history record (EmployeeHistory). |
| `resource.employeeHistory.get` | `deputy.api.resource.employeeHistory.get` | `read` | Get one employee history record (EmployeeHistory) by its Id. |
| `resource.employeeHistory.getAsOf` | `deputy.api.resource.employeeHistory.getAsOf` | `read` | Get a employee history record (EmployeeHistory) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeHistory.getFieldInfo` | `deputy.api.resource.employeeHistory.getFieldInfo` | `read` | Get field metadata for EmployeeHistory. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeHistory.list` | `deputy.api.resource.employeeHistory.list` | `read` | List employee history records (EmployeeHistory) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeHistory.search. |
| `resource.employeeHistory.listComments` | `deputy.api.resource.employeeHistory.listComments` | `read` | List the comments on one employee history record (EmployeeHistory). |
| `resource.employeeHistory.listHistory` | `deputy.api.resource.employeeHistory.listHistory` | `read` | List the change history of one employee history record (EmployeeHistory). |
| `resource.employeeHistory.predict` | `deputy.api.resource.employeeHistory.predict` | `read` | Predict-match a EmployeeHistory record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeHistory.search` | `deputy.api.resource.employeeHistory.search` | `read` | Search employee history records (EmployeeHistory). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeePaycycle.addComment` | `deputy.api.resource.employeePaycycle.addComment` | `write` | Add a comment to one employee paycycle record (EmployeePaycycle). |
| `resource.employeePaycycle.deleteComment` | `deputy.api.resource.employeePaycycle.deleteComment` | `destructive` | Delete one comment from a employee paycycle record (EmployeePaycycle). |
| `resource.employeePaycycle.get` | `deputy.api.resource.employeePaycycle.get` | `read` | Get one employee paycycle record (EmployeePaycycle) by its Id. |
| `resource.employeePaycycle.getAsOf` | `deputy.api.resource.employeePaycycle.getAsOf` | `read` | Get a employee paycycle record (EmployeePaycycle) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeePaycycle.getFieldInfo` | `deputy.api.resource.employeePaycycle.getFieldInfo` | `read` | Get field metadata for EmployeePaycycle. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeePaycycle.list` | `deputy.api.resource.employeePaycycle.list` | `read` | List employee paycycle records (EmployeePaycycle) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeePaycycle.search. |
| `resource.employeePaycycle.listComments` | `deputy.api.resource.employeePaycycle.listComments` | `read` | List the comments on one employee paycycle record (EmployeePaycycle). |
| `resource.employeePaycycle.listHistory` | `deputy.api.resource.employeePaycycle.listHistory` | `read` | List the change history of one employee paycycle record (EmployeePaycycle). |
| `resource.employeePaycycle.predict` | `deputy.api.resource.employeePaycycle.predict` | `read` | Predict-match a EmployeePaycycle record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeePaycycle.search` | `deputy.api.resource.employeePaycycle.search` | `read` | Search employee paycycle records (EmployeePaycycle). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeePaycycleReturn.addComment` | `deputy.api.resource.employeePaycycleReturn.addComment` | `write` | Add a comment to one employee paycycle return record (EmployeePaycycleReturn). |
| `resource.employeePaycycleReturn.bulkUpsert` | `deputy.api.resource.employeePaycycleReturn.bulkUpsert` | `write` | Bulk create/update EmployeePaycycleReturn. Accepts an array of records. Each record is processed independently. |
| `resource.employeePaycycleReturn.create` | `deputy.api.resource.employeePaycycleReturn.create` | `write` | Create a employee paycycle return record (EmployeePaycycleReturn). Send the fields to set; the answer is the new record with its Id. |
| `resource.employeePaycycleReturn.createOrReplace` | `deputy.api.resource.employeePaycycleReturn.createOrReplace` | `write` | Create a employee paycycle return record (EmployeePaycycleReturn) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.employeePaycycleReturn.delete` | `deputy.api.resource.employeePaycycleReturn.delete` | `destructive` | Delete a employee paycycle return record (EmployeePaycycleReturn) by its Id. |
| `resource.employeePaycycleReturn.deleteComment` | `deputy.api.resource.employeePaycycleReturn.deleteComment` | `destructive` | Delete one comment from a employee paycycle return record (EmployeePaycycleReturn). |
| `resource.employeePaycycleReturn.get` | `deputy.api.resource.employeePaycycleReturn.get` | `read` | Get one employee paycycle return record (EmployeePaycycleReturn) by its Id. |
| `resource.employeePaycycleReturn.getAsOf` | `deputy.api.resource.employeePaycycleReturn.getAsOf` | `read` | Get a employee paycycle return record (EmployeePaycycleReturn) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeePaycycleReturn.getFieldInfo` | `deputy.api.resource.employeePaycycleReturn.getFieldInfo` | `read` | Get field metadata for EmployeePaycycleReturn. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeePaycycleReturn.list` | `deputy.api.resource.employeePaycycleReturn.list` | `read` | List employee paycycle return records (EmployeePaycycleReturn) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeePaycycleReturn.search. |
| `resource.employeePaycycleReturn.listComments` | `deputy.api.resource.employeePaycycleReturn.listComments` | `read` | List the comments on one employee paycycle return record (EmployeePaycycleReturn). |
| `resource.employeePaycycleReturn.listHistory` | `deputy.api.resource.employeePaycycleReturn.listHistory` | `read` | List the change history of one employee paycycle return record (EmployeePaycycleReturn). |
| `resource.employeePaycycleReturn.predict` | `deputy.api.resource.employeePaycycleReturn.predict` | `read` | Predict-match a EmployeePaycycleReturn record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeePaycycleReturn.replace` | `deputy.api.resource.employeePaycycleReturn.replace` | `write` | Update a employee paycycle return record (EmployeePaycycleReturn) by Id with PUT; Deputy names it replace. |
| `resource.employeePaycycleReturn.search` | `deputy.api.resource.employeePaycycleReturn.search` | `read` | Search employee paycycle return records (EmployeePaycycleReturn). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeePaycycleReturn.update` | `deputy.api.resource.employeePaycycleReturn.update` | `write` | Update a employee paycycle return record (EmployeePaycycleReturn) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.employeeRole.addComment` | `deputy.api.resource.employeeRole.addComment` | `write` | Add a comment to one employee role record (EmployeeRole). |
| `resource.employeeRole.deleteComment` | `deputy.api.resource.employeeRole.deleteComment` | `destructive` | Delete one comment from a employee role record (EmployeeRole). |
| `resource.employeeRole.get` | `deputy.api.resource.employeeRole.get` | `read` | Get one employee role record (EmployeeRole) by its Id. |
| `resource.employeeRole.getAsOf` | `deputy.api.resource.employeeRole.getAsOf` | `read` | Get a employee role record (EmployeeRole) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeRole.getFieldInfo` | `deputy.api.resource.employeeRole.getFieldInfo` | `read` | Get field metadata for EmployeeRole. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeRole.list` | `deputy.api.resource.employeeRole.list` | `read` | List employee role records (EmployeeRole) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeRole.search. |
| `resource.employeeRole.listComments` | `deputy.api.resource.employeeRole.listComments` | `read` | List the comments on one employee role record (EmployeeRole). |
| `resource.employeeRole.listHistory` | `deputy.api.resource.employeeRole.listHistory` | `read` | List the change history of one employee role record (EmployeeRole). |
| `resource.employeeRole.predict` | `deputy.api.resource.employeeRole.predict` | `read` | Predict-match a EmployeeRole record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeRole.search` | `deputy.api.resource.employeeRole.search` | `read` | Search employee role records (EmployeeRole). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeSalaryOpunitCosting.addComment` | `deputy.api.resource.employeeSalaryOpunitCosting.addComment` | `write` | Add a comment to one employee salary opunit costing record (EmployeeSalaryOpunitCosting). |
| `resource.employeeSalaryOpunitCosting.bulkUpsert` | `deputy.api.resource.employeeSalaryOpunitCosting.bulkUpsert` | `write` | Bulk create/update EmployeeSalaryOpunitCosting. Accepts an array of records. Each record is processed independently. |
| `resource.employeeSalaryOpunitCosting.create` | `deputy.api.resource.employeeSalaryOpunitCosting.create` | `write` | Create a employee salary opunit costing record (EmployeeSalaryOpunitCosting). Send the fields to set; the answer is the new record with its Id. |
| `resource.employeeSalaryOpunitCosting.createOrReplace` | `deputy.api.resource.employeeSalaryOpunitCosting.createOrReplace` | `write` | Create a employee salary opunit costing record (EmployeeSalaryOpunitCosting) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.employeeSalaryOpunitCosting.delete` | `deputy.api.resource.employeeSalaryOpunitCosting.delete` | `destructive` | Delete a employee salary opunit costing record (EmployeeSalaryOpunitCosting) by its Id. |
| `resource.employeeSalaryOpunitCosting.deleteComment` | `deputy.api.resource.employeeSalaryOpunitCosting.deleteComment` | `destructive` | Delete one comment from a employee salary opunit costing record (EmployeeSalaryOpunitCosting). |
| `resource.employeeSalaryOpunitCosting.get` | `deputy.api.resource.employeeSalaryOpunitCosting.get` | `read` | Get one employee salary opunit costing record (EmployeeSalaryOpunitCosting) by its Id. |
| `resource.employeeSalaryOpunitCosting.getAsOf` | `deputy.api.resource.employeeSalaryOpunitCosting.getAsOf` | `read` | Get a employee salary opunit costing record (EmployeeSalaryOpunitCosting) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeSalaryOpunitCosting.getFieldInfo` | `deputy.api.resource.employeeSalaryOpunitCosting.getFieldInfo` | `read` | Get field metadata for EmployeeSalaryOpunitCosting. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeSalaryOpunitCosting.list` | `deputy.api.resource.employeeSalaryOpunitCosting.list` | `read` | List employee salary opunit costing records (EmployeeSalaryOpunitCosting) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeSalaryOpunitCosting.search. |
| `resource.employeeSalaryOpunitCosting.listComments` | `deputy.api.resource.employeeSalaryOpunitCosting.listComments` | `read` | List the comments on one employee salary opunit costing record (EmployeeSalaryOpunitCosting). |
| `resource.employeeSalaryOpunitCosting.listHistory` | `deputy.api.resource.employeeSalaryOpunitCosting.listHistory` | `read` | List the change history of one employee salary opunit costing record (EmployeeSalaryOpunitCosting). |
| `resource.employeeSalaryOpunitCosting.predict` | `deputy.api.resource.employeeSalaryOpunitCosting.predict` | `read` | Predict-match a EmployeeSalaryOpunitCosting record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeSalaryOpunitCosting.replace` | `deputy.api.resource.employeeSalaryOpunitCosting.replace` | `write` | Update a employee salary opunit costing record (EmployeeSalaryOpunitCosting) by Id with PUT; Deputy names it replace. |
| `resource.employeeSalaryOpunitCosting.search` | `deputy.api.resource.employeeSalaryOpunitCosting.search` | `read` | Search employee salary opunit costing records (EmployeeSalaryOpunitCosting). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeSalaryOpunitCosting.update` | `deputy.api.resource.employeeSalaryOpunitCosting.update` | `write` | Update a employee salary opunit costing record (EmployeeSalaryOpunitCosting) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.employeeWorkplace.addComment` | `deputy.api.resource.employeeWorkplace.addComment` | `write` | Add a comment to one employee workplace record (EmployeeWorkplace). |
| `resource.employeeWorkplace.bulkUpsert` | `deputy.api.resource.employeeWorkplace.bulkUpsert` | `destructive` | Bulk create/update EmployeeWorkplace. Accepts an array of records. Each record is processed independently. It gives employees access to locations (their workplaces). |
| `resource.employeeWorkplace.create` | `deputy.api.resource.employeeWorkplace.create` | `destructive` | Create a employee workplace record (EmployeeWorkplace). Send the fields to set; the answer is the new record with its Id. It gives an employee access to a location (their workplaces). |
| `resource.employeeWorkplace.createOrReplace` | `deputy.api.resource.employeeWorkplace.createOrReplace` | `destructive` | Create a employee workplace record (EmployeeWorkplace) with PUT on the collection; Deputy names it create-or-replace. It gives an employee access to a location (their workplaces). |
| `resource.employeeWorkplace.delete` | `deputy.api.resource.employeeWorkplace.delete` | `destructive` | Delete a employee workplace record (EmployeeWorkplace) by its Id. |
| `resource.employeeWorkplace.deleteComment` | `deputy.api.resource.employeeWorkplace.deleteComment` | `destructive` | Delete one comment from a employee workplace record (EmployeeWorkplace). |
| `resource.employeeWorkplace.get` | `deputy.api.resource.employeeWorkplace.get` | `read` | Get one employee workplace record (EmployeeWorkplace) by its Id. |
| `resource.employeeWorkplace.getAsOf` | `deputy.api.resource.employeeWorkplace.getAsOf` | `read` | Get a employee workplace record (EmployeeWorkplace) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employeeWorkplace.getFieldInfo` | `deputy.api.resource.employeeWorkplace.getFieldInfo` | `read` | Get field metadata for EmployeeWorkplace. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employeeWorkplace.list` | `deputy.api.resource.employeeWorkplace.list` | `read` | List employee workplace records (EmployeeWorkplace) the caller can see, up to 500 per call. For a filtered or paged list use resource.employeeWorkplace.search. |
| `resource.employeeWorkplace.listComments` | `deputy.api.resource.employeeWorkplace.listComments` | `read` | List the comments on one employee workplace record (EmployeeWorkplace). |
| `resource.employeeWorkplace.listHistory` | `deputy.api.resource.employeeWorkplace.listHistory` | `read` | List the change history of one employee workplace record (EmployeeWorkplace). |
| `resource.employeeWorkplace.predict` | `deputy.api.resource.employeeWorkplace.predict` | `read` | Predict-match a EmployeeWorkplace record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employeeWorkplace.replace` | `deputy.api.resource.employeeWorkplace.replace` | `destructive` | Update a employee workplace record (EmployeeWorkplace) by Id with PUT; Deputy names it replace. It changes which location an employee has access to. |
| `resource.employeeWorkplace.search` | `deputy.api.resource.employeeWorkplace.search` | `read` | Search employee workplace records (EmployeeWorkplace). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employeeWorkplace.update` | `deputy.api.resource.employeeWorkplace.update` | `destructive` | Update a employee workplace record (EmployeeWorkplace) by Id. Fields left out keep their values; the answer is the updated record. It changes which location an employee has access to. |
| `resource.employmentCondition.addComment` | `deputy.api.resource.employmentCondition.addComment` | `write` | Add a comment to one employment condition record (EmploymentCondition). |
| `resource.employmentCondition.deleteComment` | `deputy.api.resource.employmentCondition.deleteComment` | `destructive` | Delete one comment from a employment condition record (EmploymentCondition). |
| `resource.employmentCondition.get` | `deputy.api.resource.employmentCondition.get` | `read` | Get one employment condition record (EmploymentCondition) by its Id. |
| `resource.employmentCondition.getAsOf` | `deputy.api.resource.employmentCondition.getAsOf` | `read` | Get a employment condition record (EmploymentCondition) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employmentCondition.getFieldInfo` | `deputy.api.resource.employmentCondition.getFieldInfo` | `read` | Get field metadata for EmploymentCondition. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employmentCondition.list` | `deputy.api.resource.employmentCondition.list` | `read` | List employment condition records (EmploymentCondition) the caller can see, up to 500 per call. For a filtered or paged list use resource.employmentCondition.search. |
| `resource.employmentCondition.listComments` | `deputy.api.resource.employmentCondition.listComments` | `read` | List the comments on one employment condition record (EmploymentCondition). |
| `resource.employmentCondition.listHistory` | `deputy.api.resource.employmentCondition.listHistory` | `read` | List the change history of one employment condition record (EmploymentCondition). |
| `resource.employmentCondition.predict` | `deputy.api.resource.employmentCondition.predict` | `read` | Predict-match a EmploymentCondition record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employmentCondition.search` | `deputy.api.resource.employmentCondition.search` | `read` | Search employment condition records (EmploymentCondition). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employmentContract.addComment` | `deputy.api.resource.employmentContract.addComment` | `write` | Add a comment to one employment contract record (EmploymentContract). |
| `resource.employmentContract.bulkUpsert` | `deputy.api.resource.employmentContract.bulkUpsert` | `write` | Bulk create/update EmploymentContract. Accepts an array of records. Each record is processed independently. |
| `resource.employmentContract.create` | `deputy.api.resource.employmentContract.create` | `write` | Create a employment contract record (EmploymentContract). Send the fields to set; the answer is the new record with its Id. |
| `resource.employmentContract.createOrReplace` | `deputy.api.resource.employmentContract.createOrReplace` | `write` | Create a employment contract record (EmploymentContract) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.employmentContract.delete` | `deputy.api.resource.employmentContract.delete` | `destructive` | Delete a employment contract record (EmploymentContract) by its Id. |
| `resource.employmentContract.deleteComment` | `deputy.api.resource.employmentContract.deleteComment` | `destructive` | Delete one comment from a employment contract record (EmploymentContract). |
| `resource.employmentContract.get` | `deputy.api.resource.employmentContract.get` | `read` | Get one employment contract record (EmploymentContract) by its Id. |
| `resource.employmentContract.getAsOf` | `deputy.api.resource.employmentContract.getAsOf` | `read` | Get a employment contract record (EmploymentContract) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employmentContract.getFieldInfo` | `deputy.api.resource.employmentContract.getFieldInfo` | `read` | Get field metadata for EmploymentContract. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employmentContract.list` | `deputy.api.resource.employmentContract.list` | `read` | List employment contract records (EmploymentContract) the caller can see, up to 500 per call. For a filtered or paged list use resource.employmentContract.search. |
| `resource.employmentContract.listComments` | `deputy.api.resource.employmentContract.listComments` | `read` | List the comments on one employment contract record (EmploymentContract). |
| `resource.employmentContract.listHistory` | `deputy.api.resource.employmentContract.listHistory` | `read` | List the change history of one employment contract record (EmploymentContract). |
| `resource.employmentContract.predict` | `deputy.api.resource.employmentContract.predict` | `read` | Predict-match a EmploymentContract record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employmentContract.replace` | `deputy.api.resource.employmentContract.replace` | `write` | Update a employment contract record (EmploymentContract) by Id with PUT; Deputy names it replace. |
| `resource.employmentContract.search` | `deputy.api.resource.employmentContract.search` | `read` | Search employment contract records (EmploymentContract). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employmentContract.update` | `deputy.api.resource.employmentContract.update` | `write` | Update a employment contract record (EmploymentContract) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.employmentContractConfig.addComment` | `deputy.api.resource.employmentContractConfig.addComment` | `write` | Add a comment to one employment contract config record (EmploymentContractConfig). |
| `resource.employmentContractConfig.deleteComment` | `deputy.api.resource.employmentContractConfig.deleteComment` | `destructive` | Delete one comment from a employment contract config record (EmploymentContractConfig). |
| `resource.employmentContractConfig.get` | `deputy.api.resource.employmentContractConfig.get` | `read` | Get one employment contract config record (EmploymentContractConfig) by its Id. |
| `resource.employmentContractConfig.getAsOf` | `deputy.api.resource.employmentContractConfig.getAsOf` | `read` | Get a employment contract config record (EmploymentContractConfig) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employmentContractConfig.getFieldInfo` | `deputy.api.resource.employmentContractConfig.getFieldInfo` | `read` | Get field metadata for EmploymentContractConfig. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employmentContractConfig.list` | `deputy.api.resource.employmentContractConfig.list` | `read` | List employment contract config records (EmploymentContractConfig) the caller can see, up to 500 per call. For a filtered or paged list use resource.employmentContractConfig.search. |
| `resource.employmentContractConfig.listComments` | `deputy.api.resource.employmentContractConfig.listComments` | `read` | List the comments on one employment contract config record (EmploymentContractConfig). |
| `resource.employmentContractConfig.listHistory` | `deputy.api.resource.employmentContractConfig.listHistory` | `read` | List the change history of one employment contract config record (EmploymentContractConfig). |
| `resource.employmentContractConfig.predict` | `deputy.api.resource.employmentContractConfig.predict` | `read` | Predict-match a EmploymentContractConfig record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employmentContractConfig.search` | `deputy.api.resource.employmentContractConfig.search` | `read` | Search employment contract config records (EmploymentContractConfig). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employmentContractLeaveRules.addComment` | `deputy.api.resource.employmentContractLeaveRules.addComment` | `write` | Add a comment to one employment contract leave rules record (EmploymentContractLeaveRules). |
| `resource.employmentContractLeaveRules.bulkUpsert` | `deputy.api.resource.employmentContractLeaveRules.bulkUpsert` | `write` | Bulk create/update EmploymentContractLeaveRules. Accepts an array of records. Each record is processed independently. |
| `resource.employmentContractLeaveRules.create` | `deputy.api.resource.employmentContractLeaveRules.create` | `write` | Create a employment contract leave rules record (EmploymentContractLeaveRules). Send the fields to set; the answer is the new record with its Id. |
| `resource.employmentContractLeaveRules.createOrReplace` | `deputy.api.resource.employmentContractLeaveRules.createOrReplace` | `write` | Create a employment contract leave rules record (EmploymentContractLeaveRules) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.employmentContractLeaveRules.delete` | `deputy.api.resource.employmentContractLeaveRules.delete` | `destructive` | Delete a employment contract leave rules record (EmploymentContractLeaveRules) by its Id. |
| `resource.employmentContractLeaveRules.deleteComment` | `deputy.api.resource.employmentContractLeaveRules.deleteComment` | `destructive` | Delete one comment from a employment contract leave rules record (EmploymentContractLeaveRules). |
| `resource.employmentContractLeaveRules.get` | `deputy.api.resource.employmentContractLeaveRules.get` | `read` | Get one employment contract leave rules record (EmploymentContractLeaveRules) by its Id. |
| `resource.employmentContractLeaveRules.getAsOf` | `deputy.api.resource.employmentContractLeaveRules.getAsOf` | `read` | Get a employment contract leave rules record (EmploymentContractLeaveRules) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.employmentContractLeaveRules.getFieldInfo` | `deputy.api.resource.employmentContractLeaveRules.getFieldInfo` | `read` | Get field metadata for EmploymentContractLeaveRules. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.employmentContractLeaveRules.list` | `deputy.api.resource.employmentContractLeaveRules.list` | `read` | List employment contract leave rules records (EmploymentContractLeaveRules) the caller can see, up to 500 per call. For a filtered or paged list use resource.employmentContractLeaveRules.search. |
| `resource.employmentContractLeaveRules.listComments` | `deputy.api.resource.employmentContractLeaveRules.listComments` | `read` | List the comments on one employment contract leave rules record (EmploymentContractLeaveRules). |
| `resource.employmentContractLeaveRules.listHistory` | `deputy.api.resource.employmentContractLeaveRules.listHistory` | `read` | List the change history of one employment contract leave rules record (EmploymentContractLeaveRules). |
| `resource.employmentContractLeaveRules.predict` | `deputy.api.resource.employmentContractLeaveRules.predict` | `read` | Predict-match a EmploymentContractLeaveRules record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.employmentContractLeaveRules.replace` | `deputy.api.resource.employmentContractLeaveRules.replace` | `write` | Update a employment contract leave rules record (EmploymentContractLeaveRules) by Id with PUT; Deputy names it replace. |
| `resource.employmentContractLeaveRules.search` | `deputy.api.resource.employmentContractLeaveRules.search` | `read` | Search employment contract leave rules records (EmploymentContractLeaveRules). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.employmentContractLeaveRules.update` | `deputy.api.resource.employmentContractLeaveRules.update` | `write` | Update a employment contract leave rules record (EmploymentContractLeaveRules) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.event.addComment` | `deputy.api.resource.event.addComment` | `write` | Add a comment to one event record (Event). |
| `resource.event.bulkUpsert` | `deputy.api.resource.event.bulkUpsert` | `write` | Bulk create/update Event. Accepts an array of records. Each record is processed independently. |
| `resource.event.create` | `deputy.api.resource.event.create` | `write` | Create a event record (Event). Send the fields to set; the answer is the new record with its Id. |
| `resource.event.createOrReplace` | `deputy.api.resource.event.createOrReplace` | `write` | Create a event record (Event) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.event.delete` | `deputy.api.resource.event.delete` | `destructive` | Delete a event record (Event) by its Id. |
| `resource.event.deleteComment` | `deputy.api.resource.event.deleteComment` | `destructive` | Delete one comment from a event record (Event). |
| `resource.event.get` | `deputy.api.resource.event.get` | `read` | Get one event record (Event) by its Id. |
| `resource.event.getAsOf` | `deputy.api.resource.event.getAsOf` | `read` | Get a event record (Event) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.event.getFieldInfo` | `deputy.api.resource.event.getFieldInfo` | `read` | Get field metadata for Event. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.event.list` | `deputy.api.resource.event.list` | `read` | List event records (Event) the caller can see, up to 500 per call. For a filtered or paged list use resource.event.search. |
| `resource.event.listComments` | `deputy.api.resource.event.listComments` | `read` | List the comments on one event record (Event). |
| `resource.event.listHistory` | `deputy.api.resource.event.listHistory` | `read` | List the change history of one event record (Event). |
| `resource.event.predict` | `deputy.api.resource.event.predict` | `read` | Predict-match a Event record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.event.replace` | `deputy.api.resource.event.replace` | `write` | Update a event record (Event) by Id with PUT; Deputy names it replace. |
| `resource.event.search` | `deputy.api.resource.event.search` | `read` | Search event records (Event). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.event.update` | `deputy.api.resource.event.update` | `write` | Update a event record (Event) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.geo.addComment` | `deputy.api.resource.geo.addComment` | `write` | Add a comment to one geo record (Geo). |
| `resource.geo.deleteComment` | `deputy.api.resource.geo.deleteComment` | `destructive` | Delete one comment from a geo record (Geo). |
| `resource.geo.get` | `deputy.api.resource.geo.get` | `read` | Get one geo record (Geo) by its Id. |
| `resource.geo.getAsOf` | `deputy.api.resource.geo.getAsOf` | `read` | Get a geo record (Geo) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.geo.getFieldInfo` | `deputy.api.resource.geo.getFieldInfo` | `read` | Get field metadata for Geo. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.geo.list` | `deputy.api.resource.geo.list` | `read` | List geo records (Geo) the caller can see, up to 500 per call. For a filtered or paged list use resource.geo.search. |
| `resource.geo.listComments` | `deputy.api.resource.geo.listComments` | `read` | List the comments on one geo record (Geo). |
| `resource.geo.listHistory` | `deputy.api.resource.geo.listHistory` | `read` | List the change history of one geo record (Geo). |
| `resource.geo.predict` | `deputy.api.resource.geo.predict` | `read` | Predict-match a Geo record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.geo.search` | `deputy.api.resource.geo.search` | `read` | Search geo records (Geo). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.journal.addComment` | `deputy.api.resource.journal.addComment` | `write` | Add a comment to one journal record (Journal). |
| `resource.journal.bulkUpsert` | `deputy.api.resource.journal.bulkUpsert` | `write` | Bulk create/update Journal. Accepts an array of records. Each record is processed independently. |
| `resource.journal.create` | `deputy.api.resource.journal.create` | `write` | Create a journal record (Journal). Send the fields to set; the answer is the new record with its Id. |
| `resource.journal.createOrReplace` | `deputy.api.resource.journal.createOrReplace` | `write` | Create a journal record (Journal) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.journal.delete` | `deputy.api.resource.journal.delete` | `destructive` | Delete a journal record (Journal) by its Id. |
| `resource.journal.deleteComment` | `deputy.api.resource.journal.deleteComment` | `destructive` | Delete one comment from a journal record (Journal). |
| `resource.journal.get` | `deputy.api.resource.journal.get` | `read` | Get one journal record (Journal) by its Id. |
| `resource.journal.getAsOf` | `deputy.api.resource.journal.getAsOf` | `read` | Get a journal record (Journal) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.journal.getFieldInfo` | `deputy.api.resource.journal.getFieldInfo` | `read` | Get field metadata for Journal. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.journal.list` | `deputy.api.resource.journal.list` | `read` | List journal records (Journal) the caller can see, up to 500 per call. For a filtered or paged list use resource.journal.search. |
| `resource.journal.listComments` | `deputy.api.resource.journal.listComments` | `read` | List the comments on one journal record (Journal). |
| `resource.journal.listHistory` | `deputy.api.resource.journal.listHistory` | `read` | List the change history of one journal record (Journal). |
| `resource.journal.predict` | `deputy.api.resource.journal.predict` | `read` | Predict-match a Journal record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.journal.replace` | `deputy.api.resource.journal.replace` | `write` | Update a journal record (Journal) by Id with PUT; Deputy names it replace. |
| `resource.journal.search` | `deputy.api.resource.journal.search` | `read` | Search journal records (Journal). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.journal.update` | `deputy.api.resource.journal.update` | `write` | Update a journal record (Journal) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.kiosk.addComment` | `deputy.api.resource.kiosk.addComment` | `write` | Add a comment to one kiosk record (Kiosk). |
| `resource.kiosk.deleteComment` | `deputy.api.resource.kiosk.deleteComment` | `destructive` | Delete one comment from a kiosk record (Kiosk). |
| `resource.kiosk.get` | `deputy.api.resource.kiosk.get` | `read` | Get one kiosk record (Kiosk) by its Id. |
| `resource.kiosk.getAsOf` | `deputy.api.resource.kiosk.getAsOf` | `read` | Get a kiosk record (Kiosk) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.kiosk.getFieldInfo` | `deputy.api.resource.kiosk.getFieldInfo` | `read` | Get field metadata for Kiosk. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.kiosk.list` | `deputy.api.resource.kiosk.list` | `read` | List kiosk records (Kiosk) the caller can see, up to 500 per call. For a filtered or paged list use resource.kiosk.search. |
| `resource.kiosk.listComments` | `deputy.api.resource.kiosk.listComments` | `read` | List the comments on one kiosk record (Kiosk). |
| `resource.kiosk.listHistory` | `deputy.api.resource.kiosk.listHistory` | `read` | List the change history of one kiosk record (Kiosk). |
| `resource.kiosk.predict` | `deputy.api.resource.kiosk.predict` | `read` | Predict-match a Kiosk record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.kiosk.search` | `deputy.api.resource.kiosk.search` | `read` | Search kiosk records (Kiosk). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.leave.addComment` | `deputy.api.resource.leave.addComment` | `write` | Add a comment to one leave record (Leave). |
| `resource.leave.bulkUpsert` | `deputy.api.resource.leave.bulkUpsert` | `write` | Bulk create/update Leave. Accepts an array of records. Each record is processed independently. |
| `resource.leave.create` | `deputy.api.resource.leave.create` | `write` | Create a leave record (Leave). Send the fields to set; the answer is the new record with its Id. |
| `resource.leave.createOrReplace` | `deputy.api.resource.leave.createOrReplace` | `write` | Create a leave record (Leave) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.leave.delete` | `deputy.api.resource.leave.delete` | `destructive` | Delete a leave record (Leave) by its Id. |
| `resource.leave.deleteComment` | `deputy.api.resource.leave.deleteComment` | `destructive` | Delete one comment from a leave record (Leave). |
| `resource.leave.get` | `deputy.api.resource.leave.get` | `read` | Get one leave record (Leave) by its Id. |
| `resource.leave.getAsOf` | `deputy.api.resource.leave.getAsOf` | `read` | Get a leave record (Leave) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.leave.getFieldInfo` | `deputy.api.resource.leave.getFieldInfo` | `read` | Get field metadata for Leave. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.leave.list` | `deputy.api.resource.leave.list` | `read` | List leave records (Leave) the caller can see, up to 500 per call. For a filtered or paged list use resource.leave.search. |
| `resource.leave.listComments` | `deputy.api.resource.leave.listComments` | `read` | List the comments on one leave record (Leave). |
| `resource.leave.listHistory` | `deputy.api.resource.leave.listHistory` | `read` | List the change history of one leave record (Leave). |
| `resource.leave.predict` | `deputy.api.resource.leave.predict` | `read` | Predict-match a Leave record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.leave.replace` | `deputy.api.resource.leave.replace` | `write` | Update a leave record (Leave) by Id with PUT; Deputy names it replace. |
| `resource.leave.search` | `deputy.api.resource.leave.search` | `read` | Search leave records (Leave). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.leave.update` | `deputy.api.resource.leave.update` | `write` | Update a leave record (Leave) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.leaveAccrual.addComment` | `deputy.api.resource.leaveAccrual.addComment` | `write` | Add a comment to one leave accrual record (LeaveAccrual). |
| `resource.leaveAccrual.bulkUpsert` | `deputy.api.resource.leaveAccrual.bulkUpsert` | `write` | Bulk create/update LeaveAccrual. Accepts an array of records. Each record is processed independently. |
| `resource.leaveAccrual.create` | `deputy.api.resource.leaveAccrual.create` | `write` | Create a leave accrual record (LeaveAccrual). Send the fields to set; the answer is the new record with its Id. |
| `resource.leaveAccrual.createOrReplace` | `deputy.api.resource.leaveAccrual.createOrReplace` | `write` | Create a leave accrual record (LeaveAccrual) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.leaveAccrual.delete` | `deputy.api.resource.leaveAccrual.delete` | `destructive` | Delete a leave accrual record (LeaveAccrual) by its Id. |
| `resource.leaveAccrual.deleteComment` | `deputy.api.resource.leaveAccrual.deleteComment` | `destructive` | Delete one comment from a leave accrual record (LeaveAccrual). |
| `resource.leaveAccrual.get` | `deputy.api.resource.leaveAccrual.get` | `read` | Get one leave accrual record (LeaveAccrual) by its Id. |
| `resource.leaveAccrual.getAsOf` | `deputy.api.resource.leaveAccrual.getAsOf` | `read` | Get a leave accrual record (LeaveAccrual) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.leaveAccrual.getFieldInfo` | `deputy.api.resource.leaveAccrual.getFieldInfo` | `read` | Get field metadata for LeaveAccrual. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.leaveAccrual.list` | `deputy.api.resource.leaveAccrual.list` | `read` | List leave accrual records (LeaveAccrual) the caller can see, up to 500 per call. For a filtered or paged list use resource.leaveAccrual.search. |
| `resource.leaveAccrual.listComments` | `deputy.api.resource.leaveAccrual.listComments` | `read` | List the comments on one leave accrual record (LeaveAccrual). |
| `resource.leaveAccrual.listHistory` | `deputy.api.resource.leaveAccrual.listHistory` | `read` | List the change history of one leave accrual record (LeaveAccrual). |
| `resource.leaveAccrual.predict` | `deputy.api.resource.leaveAccrual.predict` | `read` | Predict-match a LeaveAccrual record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.leaveAccrual.replace` | `deputy.api.resource.leaveAccrual.replace` | `write` | Update a leave accrual record (LeaveAccrual) by Id with PUT; Deputy names it replace. |
| `resource.leaveAccrual.search` | `deputy.api.resource.leaveAccrual.search` | `read` | Search leave accrual records (LeaveAccrual). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.leaveAccrual.update` | `deputy.api.resource.leaveAccrual.update` | `write` | Update a leave accrual record (LeaveAccrual) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.leavePayLine.addComment` | `deputy.api.resource.leavePayLine.addComment` | `write` | Add a comment to one leave pay line record (LeavePayLine). |
| `resource.leavePayLine.bulkUpsert` | `deputy.api.resource.leavePayLine.bulkUpsert` | `write` | Bulk create/update LeavePayLine. Accepts an array of records. Each record is processed independently. |
| `resource.leavePayLine.create` | `deputy.api.resource.leavePayLine.create` | `write` | Create a leave pay line record (LeavePayLine). Send the fields to set; the answer is the new record with its Id. |
| `resource.leavePayLine.createOrReplace` | `deputy.api.resource.leavePayLine.createOrReplace` | `write` | Create a leave pay line record (LeavePayLine) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.leavePayLine.delete` | `deputy.api.resource.leavePayLine.delete` | `destructive` | Delete a leave pay line record (LeavePayLine) by its Id. |
| `resource.leavePayLine.deleteComment` | `deputy.api.resource.leavePayLine.deleteComment` | `destructive` | Delete one comment from a leave pay line record (LeavePayLine). |
| `resource.leavePayLine.get` | `deputy.api.resource.leavePayLine.get` | `read` | Get one leave pay line record (LeavePayLine) by its Id. |
| `resource.leavePayLine.getAsOf` | `deputy.api.resource.leavePayLine.getAsOf` | `read` | Get a leave pay line record (LeavePayLine) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.leavePayLine.getFieldInfo` | `deputy.api.resource.leavePayLine.getFieldInfo` | `read` | Get field metadata for LeavePayLine. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.leavePayLine.list` | `deputy.api.resource.leavePayLine.list` | `read` | List leave pay line records (LeavePayLine) the caller can see, up to 500 per call. For a filtered or paged list use resource.leavePayLine.search. |
| `resource.leavePayLine.listComments` | `deputy.api.resource.leavePayLine.listComments` | `read` | List the comments on one leave pay line record (LeavePayLine). |
| `resource.leavePayLine.listHistory` | `deputy.api.resource.leavePayLine.listHistory` | `read` | List the change history of one leave pay line record (LeavePayLine). |
| `resource.leavePayLine.predict` | `deputy.api.resource.leavePayLine.predict` | `read` | Predict-match a LeavePayLine record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.leavePayLine.replace` | `deputy.api.resource.leavePayLine.replace` | `write` | Update a leave pay line record (LeavePayLine) by Id with PUT; Deputy names it replace. |
| `resource.leavePayLine.search` | `deputy.api.resource.leavePayLine.search` | `read` | Search leave pay line records (LeavePayLine). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.leavePayLine.update` | `deputy.api.resource.leavePayLine.update` | `write` | Update a leave pay line record (LeavePayLine) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.leaveRules.addComment` | `deputy.api.resource.leaveRules.addComment` | `write` | Add a comment to one leave rules record (LeaveRules). |
| `resource.leaveRules.bulkUpsert` | `deputy.api.resource.leaveRules.bulkUpsert` | `write` | Bulk create/update LeaveRules. Accepts an array of records. Each record is processed independently. |
| `resource.leaveRules.create` | `deputy.api.resource.leaveRules.create` | `write` | Create a leave rules record (LeaveRules). Send the fields to set; the answer is the new record with its Id. |
| `resource.leaveRules.createOrReplace` | `deputy.api.resource.leaveRules.createOrReplace` | `write` | Create a leave rules record (LeaveRules) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.leaveRules.delete` | `deputy.api.resource.leaveRules.delete` | `destructive` | Delete a leave rules record (LeaveRules) by its Id. |
| `resource.leaveRules.deleteComment` | `deputy.api.resource.leaveRules.deleteComment` | `destructive` | Delete one comment from a leave rules record (LeaveRules). |
| `resource.leaveRules.get` | `deputy.api.resource.leaveRules.get` | `read` | Get one leave rules record (LeaveRules) by its Id. |
| `resource.leaveRules.getAsOf` | `deputy.api.resource.leaveRules.getAsOf` | `read` | Get a leave rules record (LeaveRules) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.leaveRules.getFieldInfo` | `deputy.api.resource.leaveRules.getFieldInfo` | `read` | Get field metadata for LeaveRules. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.leaveRules.list` | `deputy.api.resource.leaveRules.list` | `read` | List leave rules records (LeaveRules) the caller can see, up to 500 per call. For a filtered or paged list use resource.leaveRules.search. |
| `resource.leaveRules.listComments` | `deputy.api.resource.leaveRules.listComments` | `read` | List the comments on one leave rules record (LeaveRules). |
| `resource.leaveRules.listHistory` | `deputy.api.resource.leaveRules.listHistory` | `read` | List the change history of one leave rules record (LeaveRules). |
| `resource.leaveRules.predict` | `deputy.api.resource.leaveRules.predict` | `read` | Predict-match a LeaveRules record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.leaveRules.replace` | `deputy.api.resource.leaveRules.replace` | `write` | Update a leave rules record (LeaveRules) by Id with PUT; Deputy names it replace. |
| `resource.leaveRules.search` | `deputy.api.resource.leaveRules.search` | `read` | Search leave rules records (LeaveRules). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.leaveRules.update` | `deputy.api.resource.leaveRules.update` | `write` | Update a leave rules record (LeaveRules) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.memo.addComment` | `deputy.api.resource.memo.addComment` | `write` | Add a comment to one memo record (Memo). |
| `resource.memo.deleteComment` | `deputy.api.resource.memo.deleteComment` | `destructive` | Delete one comment from a memo record (Memo). |
| `resource.memo.get` | `deputy.api.resource.memo.get` | `read` | Get one memo record (Memo) by its Id. |
| `resource.memo.getAsOf` | `deputy.api.resource.memo.getAsOf` | `read` | Get a memo record (Memo) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.memo.getFieldInfo` | `deputy.api.resource.memo.getFieldInfo` | `read` | Get field metadata for Memo. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.memo.list` | `deputy.api.resource.memo.list` | `read` | List memo records (Memo) the caller can see, up to 500 per call. For a filtered or paged list use resource.memo.search. |
| `resource.memo.listComments` | `deputy.api.resource.memo.listComments` | `read` | List the comments on one memo record (Memo). |
| `resource.memo.listHistory` | `deputy.api.resource.memo.listHistory` | `read` | List the change history of one memo record (Memo). |
| `resource.memo.predict` | `deputy.api.resource.memo.predict` | `read` | Predict-match a Memo record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.memo.search` | `deputy.api.resource.memo.search` | `read` | Search memo records (Memo). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.operationalUnit.addComment` | `deputy.api.resource.operationalUnit.addComment` | `write` | Add a comment to one operational unit record (OperationalUnit). |
| `resource.operationalUnit.bulkUpsert` | `deputy.api.resource.operationalUnit.bulkUpsert` | `write` | Bulk create/update OperationalUnit. Accepts an array of records. Each record is processed independently. |
| `resource.operationalUnit.create` | `deputy.api.resource.operationalUnit.create` | `write` | Create a operational unit record (OperationalUnit). Send the fields to set; the answer is the new record with its Id. |
| `resource.operationalUnit.createOrReplace` | `deputy.api.resource.operationalUnit.createOrReplace` | `write` | Create a operational unit record (OperationalUnit) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.operationalUnit.delete` | `deputy.api.resource.operationalUnit.delete` | `destructive` | Delete a operational unit record (OperationalUnit) by its Id. |
| `resource.operationalUnit.deleteComment` | `deputy.api.resource.operationalUnit.deleteComment` | `destructive` | Delete one comment from a operational unit record (OperationalUnit). |
| `resource.operationalUnit.get` | `deputy.api.resource.operationalUnit.get` | `read` | Get one operational unit record (OperationalUnit) by its Id. |
| `resource.operationalUnit.getAsOf` | `deputy.api.resource.operationalUnit.getAsOf` | `read` | Get a operational unit record (OperationalUnit) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.operationalUnit.getFieldInfo` | `deputy.api.resource.operationalUnit.getFieldInfo` | `read` | Get field metadata for OperationalUnit. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.operationalUnit.list` | `deputy.api.resource.operationalUnit.list` | `read` | List operational unit records (OperationalUnit) the caller can see, up to 500 per call. For a filtered or paged list use resource.operationalUnit.search. |
| `resource.operationalUnit.listComments` | `deputy.api.resource.operationalUnit.listComments` | `read` | List the comments on one operational unit record (OperationalUnit). |
| `resource.operationalUnit.listHistory` | `deputy.api.resource.operationalUnit.listHistory` | `read` | List the change history of one operational unit record (OperationalUnit). |
| `resource.operationalUnit.predict` | `deputy.api.resource.operationalUnit.predict` | `read` | Predict-match a OperationalUnit record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.operationalUnit.replace` | `deputy.api.resource.operationalUnit.replace` | `write` | Update a operational unit record (OperationalUnit) by Id with PUT; Deputy names it replace. |
| `resource.operationalUnit.search` | `deputy.api.resource.operationalUnit.search` | `read` | Search operational unit records (OperationalUnit). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.operationalUnit.update` | `deputy.api.resource.operationalUnit.update` | `write` | Update a operational unit record (OperationalUnit) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.payPeriod.addComment` | `deputy.api.resource.payPeriod.addComment` | `write` | Add a comment to one pay period record (PayPeriod). |
| `resource.payPeriod.deleteComment` | `deputy.api.resource.payPeriod.deleteComment` | `destructive` | Delete one comment from a pay period record (PayPeriod). |
| `resource.payPeriod.get` | `deputy.api.resource.payPeriod.get` | `read` | Get one pay period record (PayPeriod) by its Id. |
| `resource.payPeriod.getAsOf` | `deputy.api.resource.payPeriod.getAsOf` | `read` | Get a pay period record (PayPeriod) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.payPeriod.getFieldInfo` | `deputy.api.resource.payPeriod.getFieldInfo` | `read` | Get field metadata for PayPeriod. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.payPeriod.list` | `deputy.api.resource.payPeriod.list` | `read` | List pay period records (PayPeriod) the caller can see, up to 500 per call. For a filtered or paged list use resource.payPeriod.search. |
| `resource.payPeriod.listComments` | `deputy.api.resource.payPeriod.listComments` | `read` | List the comments on one pay period record (PayPeriod). |
| `resource.payPeriod.listHistory` | `deputy.api.resource.payPeriod.listHistory` | `read` | List the change history of one pay period record (PayPeriod). |
| `resource.payPeriod.predict` | `deputy.api.resource.payPeriod.predict` | `read` | Predict-match a PayPeriod record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.payPeriod.search` | `deputy.api.resource.payPeriod.search` | `read` | Search pay period records (PayPeriod). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.payRules.addComment` | `deputy.api.resource.payRules.addComment` | `write` | Add a comment to one pay rules record (PayRules). |
| `resource.payRules.bulkUpsert` | `deputy.api.resource.payRules.bulkUpsert` | `write` | Bulk create/update PayRules. Accepts an array of records. Each record is processed independently. |
| `resource.payRules.create` | `deputy.api.resource.payRules.create` | `write` | Create a pay rules record (PayRules). Send the fields to set; the answer is the new record with its Id. |
| `resource.payRules.createOrReplace` | `deputy.api.resource.payRules.createOrReplace` | `write` | Create a pay rules record (PayRules) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.payRules.delete` | `deputy.api.resource.payRules.delete` | `destructive` | Delete a pay rules record (PayRules) by its Id. |
| `resource.payRules.deleteComment` | `deputy.api.resource.payRules.deleteComment` | `destructive` | Delete one comment from a pay rules record (PayRules). |
| `resource.payRules.get` | `deputy.api.resource.payRules.get` | `read` | Get one pay rules record (PayRules) by its Id. |
| `resource.payRules.getAsOf` | `deputy.api.resource.payRules.getAsOf` | `read` | Get a pay rules record (PayRules) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.payRules.getFieldInfo` | `deputy.api.resource.payRules.getFieldInfo` | `read` | Get field metadata for PayRules. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.payRules.list` | `deputy.api.resource.payRules.list` | `read` | List pay rules records (PayRules) the caller can see, up to 500 per call. For a filtered or paged list use resource.payRules.search. |
| `resource.payRules.listComments` | `deputy.api.resource.payRules.listComments` | `read` | List the comments on one pay rules record (PayRules). |
| `resource.payRules.listHistory` | `deputy.api.resource.payRules.listHistory` | `read` | List the change history of one pay rules record (PayRules). |
| `resource.payRules.predict` | `deputy.api.resource.payRules.predict` | `read` | Predict-match a PayRules record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.payRules.replace` | `deputy.api.resource.payRules.replace` | `write` | Update a pay rules record (PayRules) by Id with PUT; Deputy names it replace. |
| `resource.payRules.search` | `deputy.api.resource.payRules.search` | `read` | Search pay rules records (PayRules). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.payRules.update` | `deputy.api.resource.payRules.update` | `write` | Update a pay rules record (PayRules) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.publicHoliday.addComment` | `deputy.api.resource.publicHoliday.addComment` | `write` | Add a comment to one public holiday record (PublicHoliday). |
| `resource.publicHoliday.bulkUpsert` | `deputy.api.resource.publicHoliday.bulkUpsert` | `write` | Bulk create/update PublicHoliday. Accepts an array of records. Each record is processed independently. |
| `resource.publicHoliday.create` | `deputy.api.resource.publicHoliday.create` | `write` | Create a public holiday record (PublicHoliday). Send the fields to set; the answer is the new record with its Id. |
| `resource.publicHoliday.createOrReplace` | `deputy.api.resource.publicHoliday.createOrReplace` | `write` | Create a public holiday record (PublicHoliday) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.publicHoliday.delete` | `deputy.api.resource.publicHoliday.delete` | `destructive` | Delete a public holiday record (PublicHoliday) by its Id. |
| `resource.publicHoliday.deleteComment` | `deputy.api.resource.publicHoliday.deleteComment` | `destructive` | Delete one comment from a public holiday record (PublicHoliday). |
| `resource.publicHoliday.get` | `deputy.api.resource.publicHoliday.get` | `read` | Get one public holiday record (PublicHoliday) by its Id. |
| `resource.publicHoliday.getAsOf` | `deputy.api.resource.publicHoliday.getAsOf` | `read` | Get a public holiday record (PublicHoliday) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.publicHoliday.getFieldInfo` | `deputy.api.resource.publicHoliday.getFieldInfo` | `read` | Get field metadata for PublicHoliday. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.publicHoliday.list` | `deputy.api.resource.publicHoliday.list` | `read` | List public holiday records (PublicHoliday) the caller can see, up to 500 per call. For a filtered or paged list use resource.publicHoliday.search. |
| `resource.publicHoliday.listComments` | `deputy.api.resource.publicHoliday.listComments` | `read` | List the comments on one public holiday record (PublicHoliday). |
| `resource.publicHoliday.listHistory` | `deputy.api.resource.publicHoliday.listHistory` | `read` | List the change history of one public holiday record (PublicHoliday). |
| `resource.publicHoliday.predict` | `deputy.api.resource.publicHoliday.predict` | `read` | Predict-match a PublicHoliday record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.publicHoliday.replace` | `deputy.api.resource.publicHoliday.replace` | `write` | Update a public holiday record (PublicHoliday) by Id with PUT; Deputy names it replace. |
| `resource.publicHoliday.search` | `deputy.api.resource.publicHoliday.search` | `read` | Search public holiday records (PublicHoliday). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.publicHoliday.update` | `deputy.api.resource.publicHoliday.update` | `write` | Update a public holiday record (PublicHoliday) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.roster.addComment` | `deputy.api.resource.roster.addComment` | `write` | Add a comment to one roster record (Roster). |
| `resource.roster.bulkUpsert` | `deputy.api.resource.roster.bulkUpsert` | `destructive` | Bulk create/update Roster. Accepts an array of records. Each record is processed independently. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.roster.create` | `deputy.api.resource.roster.create` | `destructive` | Create a roster record (Roster). Send the fields to set; the answer is the new record with its Id. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.roster.createOrReplace` | `deputy.api.resource.roster.createOrReplace` | `destructive` | Create a roster record (Roster) with PUT on the collection; Deputy names it create-or-replace. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.roster.delete` | `deputy.api.resource.roster.delete` | `destructive` | Delete a roster record (Roster) by its Id. |
| `resource.roster.deleteComment` | `deputy.api.resource.roster.deleteComment` | `destructive` | Delete one comment from a roster record (Roster). |
| `resource.roster.get` | `deputy.api.resource.roster.get` | `read` | Get one roster record (Roster) by its Id. |
| `resource.roster.getAsOf` | `deputy.api.resource.roster.getAsOf` | `read` | Get a roster record (Roster) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.roster.getFieldInfo` | `deputy.api.resource.roster.getFieldInfo` | `read` | Get field metadata for Roster. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.roster.list` | `deputy.api.resource.roster.list` | `read` | List roster records (Roster) the caller can see, up to 500 per call. For a filtered or paged list use resource.roster.search. |
| `resource.roster.listComments` | `deputy.api.resource.roster.listComments` | `read` | List the comments on one roster record (Roster). |
| `resource.roster.listHistory` | `deputy.api.resource.roster.listHistory` | `read` | List the change history of one roster record (Roster). |
| `resource.roster.predict` | `deputy.api.resource.roster.predict` | `read` | Predict-match a Roster record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.roster.replace` | `deputy.api.resource.roster.replace` | `destructive` | Update a roster record (Roster) by Id with PUT; Deputy names it replace. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.roster.search` | `deputy.api.resource.roster.search` | `read` | Search roster records (Roster). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.roster.update` | `deputy.api.resource.roster.update` | `destructive` | Update a roster record (Roster) by Id. Fields left out keep their values; the answer is the updated record. A roster saved with Published true is published, and Deputy notifies its employee. |
| `resource.rosterOpen.addComment` | `deputy.api.resource.rosterOpen.addComment` | `write` | Add a comment to one roster open record (RosterOpen). |
| `resource.rosterOpen.deleteComment` | `deputy.api.resource.rosterOpen.deleteComment` | `destructive` | Delete one comment from a roster open record (RosterOpen). |
| `resource.rosterOpen.get` | `deputy.api.resource.rosterOpen.get` | `read` | Get one roster open record (RosterOpen) by its Id. |
| `resource.rosterOpen.getAsOf` | `deputy.api.resource.rosterOpen.getAsOf` | `read` | Get a roster open record (RosterOpen) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.rosterOpen.getFieldInfo` | `deputy.api.resource.rosterOpen.getFieldInfo` | `read` | Get field metadata for RosterOpen. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.rosterOpen.list` | `deputy.api.resource.rosterOpen.list` | `read` | List roster open records (RosterOpen) the caller can see, up to 500 per call. For a filtered or paged list use resource.rosterOpen.search. |
| `resource.rosterOpen.listComments` | `deputy.api.resource.rosterOpen.listComments` | `read` | List the comments on one roster open record (RosterOpen). |
| `resource.rosterOpen.listHistory` | `deputy.api.resource.rosterOpen.listHistory` | `read` | List the change history of one roster open record (RosterOpen). |
| `resource.rosterOpen.predict` | `deputy.api.resource.rosterOpen.predict` | `read` | Predict-match a RosterOpen record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.rosterOpen.search` | `deputy.api.resource.rosterOpen.search` | `read` | Search roster open records (RosterOpen). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.rosterSwap.addComment` | `deputy.api.resource.rosterSwap.addComment` | `write` | Add a comment to one roster swap record (RosterSwap). |
| `resource.rosterSwap.deleteComment` | `deputy.api.resource.rosterSwap.deleteComment` | `destructive` | Delete one comment from a roster swap record (RosterSwap). |
| `resource.rosterSwap.get` | `deputy.api.resource.rosterSwap.get` | `read` | Get one roster swap record (RosterSwap) by its Id. |
| `resource.rosterSwap.getAsOf` | `deputy.api.resource.rosterSwap.getAsOf` | `read` | Get a roster swap record (RosterSwap) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.rosterSwap.getFieldInfo` | `deputy.api.resource.rosterSwap.getFieldInfo` | `read` | Get field metadata for RosterSwap. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.rosterSwap.list` | `deputy.api.resource.rosterSwap.list` | `read` | List roster swap records (RosterSwap) the caller can see, up to 500 per call. For a filtered or paged list use resource.rosterSwap.search. |
| `resource.rosterSwap.listComments` | `deputy.api.resource.rosterSwap.listComments` | `read` | List the comments on one roster swap record (RosterSwap). |
| `resource.rosterSwap.listHistory` | `deputy.api.resource.rosterSwap.listHistory` | `read` | List the change history of one roster swap record (RosterSwap). |
| `resource.rosterSwap.predict` | `deputy.api.resource.rosterSwap.predict` | `read` | Predict-match a RosterSwap record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.rosterSwap.search` | `deputy.api.resource.rosterSwap.search` | `read` | Search roster swap records (RosterSwap). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.rosterTemplate.addComment` | `deputy.api.resource.rosterTemplate.addComment` | `write` | Add a comment to one roster template record (RosterTemplate). |
| `resource.rosterTemplate.bulkUpsert` | `deputy.api.resource.rosterTemplate.bulkUpsert` | `write` | Bulk create/update RosterTemplate. Accepts an array of records. Each record is processed independently. |
| `resource.rosterTemplate.create` | `deputy.api.resource.rosterTemplate.create` | `write` | Create a roster template record (RosterTemplate). Send the fields to set; the answer is the new record with its Id. |
| `resource.rosterTemplate.createOrReplace` | `deputy.api.resource.rosterTemplate.createOrReplace` | `write` | Create a roster template record (RosterTemplate) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.rosterTemplate.delete` | `deputy.api.resource.rosterTemplate.delete` | `destructive` | Delete a roster template record (RosterTemplate) by its Id. |
| `resource.rosterTemplate.deleteComment` | `deputy.api.resource.rosterTemplate.deleteComment` | `destructive` | Delete one comment from a roster template record (RosterTemplate). |
| `resource.rosterTemplate.get` | `deputy.api.resource.rosterTemplate.get` | `read` | Get one roster template record (RosterTemplate) by its Id. |
| `resource.rosterTemplate.getAsOf` | `deputy.api.resource.rosterTemplate.getAsOf` | `read` | Get a roster template record (RosterTemplate) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.rosterTemplate.getFieldInfo` | `deputy.api.resource.rosterTemplate.getFieldInfo` | `read` | Get field metadata for RosterTemplate. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.rosterTemplate.list` | `deputy.api.resource.rosterTemplate.list` | `read` | List roster template records (RosterTemplate) the caller can see, up to 500 per call. For a filtered or paged list use resource.rosterTemplate.search. |
| `resource.rosterTemplate.listComments` | `deputy.api.resource.rosterTemplate.listComments` | `read` | List the comments on one roster template record (RosterTemplate). |
| `resource.rosterTemplate.listHistory` | `deputy.api.resource.rosterTemplate.listHistory` | `read` | List the change history of one roster template record (RosterTemplate). |
| `resource.rosterTemplate.predict` | `deputy.api.resource.rosterTemplate.predict` | `read` | Predict-match a RosterTemplate record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.rosterTemplate.replace` | `deputy.api.resource.rosterTemplate.replace` | `write` | Update a roster template record (RosterTemplate) by Id with PUT; Deputy names it replace. |
| `resource.rosterTemplate.search` | `deputy.api.resource.rosterTemplate.search` | `read` | Search roster template records (RosterTemplate). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.rosterTemplate.update` | `deputy.api.resource.rosterTemplate.update` | `write` | Update a roster template record (RosterTemplate) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.salesData.addComment` | `deputy.api.resource.salesData.addComment` | `write` | Add a comment to one sales data record (SalesData). |
| `resource.salesData.bulkUpsert` | `deputy.api.resource.salesData.bulkUpsert` | `write` | Bulk create/update SalesData. Accepts an array of records. Each record is processed independently. |
| `resource.salesData.create` | `deputy.api.resource.salesData.create` | `write` | Create a sales data record (SalesData). Send the fields to set; the answer is the new record with its Id. |
| `resource.salesData.createOrReplace` | `deputy.api.resource.salesData.createOrReplace` | `write` | Create a sales data record (SalesData) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.salesData.delete` | `deputy.api.resource.salesData.delete` | `destructive` | Delete a sales data record (SalesData) by its Id. |
| `resource.salesData.deleteComment` | `deputy.api.resource.salesData.deleteComment` | `destructive` | Delete one comment from a sales data record (SalesData). |
| `resource.salesData.get` | `deputy.api.resource.salesData.get` | `read` | Get one sales data record (SalesData) by its Id. |
| `resource.salesData.getAsOf` | `deputy.api.resource.salesData.getAsOf` | `read` | Get a sales data record (SalesData) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.salesData.getFieldInfo` | `deputy.api.resource.salesData.getFieldInfo` | `read` | Get field metadata for SalesData. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.salesData.list` | `deputy.api.resource.salesData.list` | `read` | List sales data records (SalesData) the caller can see, up to 500 per call. For a filtered or paged list use resource.salesData.search. |
| `resource.salesData.listComments` | `deputy.api.resource.salesData.listComments` | `read` | List the comments on one sales data record (SalesData). |
| `resource.salesData.listHistory` | `deputy.api.resource.salesData.listHistory` | `read` | List the change history of one sales data record (SalesData). |
| `resource.salesData.predict` | `deputy.api.resource.salesData.predict` | `read` | Predict-match a SalesData record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.salesData.replace` | `deputy.api.resource.salesData.replace` | `write` | Update a sales data record (SalesData) by Id with PUT; Deputy names it replace. |
| `resource.salesData.search` | `deputy.api.resource.salesData.search` | `read` | Search sales data records (SalesData). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.salesData.update` | `deputy.api.resource.salesData.update` | `write` | Update a sales data record (SalesData) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.schedule.addComment` | `deputy.api.resource.schedule.addComment` | `write` | Add a comment to one schedule record (Schedule). |
| `resource.schedule.bulkUpsert` | `deputy.api.resource.schedule.bulkUpsert` | `write` | Bulk create/update Schedule. Accepts an array of records. Each record is processed independently. |
| `resource.schedule.create` | `deputy.api.resource.schedule.create` | `write` | Create a schedule record (Schedule). Send the fields to set; the answer is the new record with its Id. |
| `resource.schedule.createOrReplace` | `deputy.api.resource.schedule.createOrReplace` | `write` | Create a schedule record (Schedule) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.schedule.delete` | `deputy.api.resource.schedule.delete` | `destructive` | Delete a schedule record (Schedule) by its Id. |
| `resource.schedule.deleteComment` | `deputy.api.resource.schedule.deleteComment` | `destructive` | Delete one comment from a schedule record (Schedule). |
| `resource.schedule.get` | `deputy.api.resource.schedule.get` | `read` | Get one schedule record (Schedule) by its Id. |
| `resource.schedule.getAsOf` | `deputy.api.resource.schedule.getAsOf` | `read` | Get a schedule record (Schedule) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.schedule.getFieldInfo` | `deputy.api.resource.schedule.getFieldInfo` | `read` | Get field metadata for Schedule. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.schedule.list` | `deputy.api.resource.schedule.list` | `read` | List schedule records (Schedule) the caller can see, up to 500 per call. For a filtered or paged list use resource.schedule.search. |
| `resource.schedule.listComments` | `deputy.api.resource.schedule.listComments` | `read` | List the comments on one schedule record (Schedule). |
| `resource.schedule.listHistory` | `deputy.api.resource.schedule.listHistory` | `read` | List the change history of one schedule record (Schedule). |
| `resource.schedule.predict` | `deputy.api.resource.schedule.predict` | `read` | Predict-match a Schedule record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.schedule.replace` | `deputy.api.resource.schedule.replace` | `write` | Update a schedule record (Schedule) by Id with PUT; Deputy names it replace. |
| `resource.schedule.search` | `deputy.api.resource.schedule.search` | `read` | Search schedule records (Schedule). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.schedule.update` | `deputy.api.resource.schedule.update` | `write` | Update a schedule record (Schedule) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.session.addComment` | `deputy.api.resource.session.addComment` | `write` | Add a comment to one session record (Session). |
| `resource.session.deleteComment` | `deputy.api.resource.session.deleteComment` | `destructive` | Delete one comment from a session record (Session). |
| `resource.session.get` | `deputy.api.resource.session.get` | `read` | Get one session record (Session) by its Id. |
| `resource.session.getAsOf` | `deputy.api.resource.session.getAsOf` | `read` | Get a session record (Session) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.session.getFieldInfo` | `deputy.api.resource.session.getFieldInfo` | `read` | Get field metadata for Session. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.session.list` | `deputy.api.resource.session.list` | `read` | List session records (Session) the caller can see, up to 500 per call. For a filtered or paged list use resource.session.search. |
| `resource.session.listComments` | `deputy.api.resource.session.listComments` | `read` | List the comments on one session record (Session). |
| `resource.session.listHistory` | `deputy.api.resource.session.listHistory` | `read` | List the change history of one session record (Session). |
| `resource.session.predict` | `deputy.api.resource.session.predict` | `read` | Predict-match a Session record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.session.search` | `deputy.api.resource.session.search` | `read` | Search session records (Session). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.shiftTemplate.addComment` | `deputy.api.resource.shiftTemplate.addComment` | `write` | Add a comment to one shift template record (ShiftTemplate). |
| `resource.shiftTemplate.bulkUpsert` | `deputy.api.resource.shiftTemplate.bulkUpsert` | `write` | Bulk create/update ShiftTemplate. Accepts an array of records. Each record is processed independently. |
| `resource.shiftTemplate.create` | `deputy.api.resource.shiftTemplate.create` | `write` | Create a shift template record (ShiftTemplate). Send the fields to set; the answer is the new record with its Id. |
| `resource.shiftTemplate.createOrReplace` | `deputy.api.resource.shiftTemplate.createOrReplace` | `write` | Create a shift template record (ShiftTemplate) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.shiftTemplate.delete` | `deputy.api.resource.shiftTemplate.delete` | `destructive` | Delete a shift template record (ShiftTemplate) by its Id. |
| `resource.shiftTemplate.deleteComment` | `deputy.api.resource.shiftTemplate.deleteComment` | `destructive` | Delete one comment from a shift template record (ShiftTemplate). |
| `resource.shiftTemplate.get` | `deputy.api.resource.shiftTemplate.get` | `read` | Get one shift template record (ShiftTemplate) by its Id. |
| `resource.shiftTemplate.getAsOf` | `deputy.api.resource.shiftTemplate.getAsOf` | `read` | Get a shift template record (ShiftTemplate) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.shiftTemplate.getFieldInfo` | `deputy.api.resource.shiftTemplate.getFieldInfo` | `read` | Get field metadata for ShiftTemplate. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.shiftTemplate.list` | `deputy.api.resource.shiftTemplate.list` | `read` | List shift template records (ShiftTemplate) the caller can see, up to 500 per call. For a filtered or paged list use resource.shiftTemplate.search. |
| `resource.shiftTemplate.listComments` | `deputy.api.resource.shiftTemplate.listComments` | `read` | List the comments on one shift template record (ShiftTemplate). |
| `resource.shiftTemplate.listHistory` | `deputy.api.resource.shiftTemplate.listHistory` | `read` | List the change history of one shift template record (ShiftTemplate). |
| `resource.shiftTemplate.predict` | `deputy.api.resource.shiftTemplate.predict` | `read` | Predict-match a ShiftTemplate record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.shiftTemplate.replace` | `deputy.api.resource.shiftTemplate.replace` | `write` | Update a shift template record (ShiftTemplate) by Id with PUT; Deputy names it replace. |
| `resource.shiftTemplate.search` | `deputy.api.resource.shiftTemplate.search` | `read` | Search shift template records (ShiftTemplate). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.shiftTemplate.update` | `deputy.api.resource.shiftTemplate.update` | `write` | Update a shift template record (ShiftTemplate) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.smsLog.addComment` | `deputy.api.resource.smsLog.addComment` | `write` | Add a comment to one sms log record (SmsLog). |
| `resource.smsLog.deleteComment` | `deputy.api.resource.smsLog.deleteComment` | `destructive` | Delete one comment from a sms log record (SmsLog). |
| `resource.smsLog.get` | `deputy.api.resource.smsLog.get` | `read` | Get one sms log record (SmsLog) by its Id. |
| `resource.smsLog.getAsOf` | `deputy.api.resource.smsLog.getAsOf` | `read` | Get a sms log record (SmsLog) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.smsLog.getFieldInfo` | `deputy.api.resource.smsLog.getFieldInfo` | `read` | Get field metadata for SmsLog. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.smsLog.list` | `deputy.api.resource.smsLog.list` | `read` | List sms log records (SmsLog) the caller can see, up to 500 per call. For a filtered or paged list use resource.smsLog.search. |
| `resource.smsLog.listComments` | `deputy.api.resource.smsLog.listComments` | `read` | List the comments on one sms log record (SmsLog). |
| `resource.smsLog.listHistory` | `deputy.api.resource.smsLog.listHistory` | `read` | List the change history of one sms log record (SmsLog). |
| `resource.smsLog.predict` | `deputy.api.resource.smsLog.predict` | `read` | Predict-match a SmsLog record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.smsLog.search` | `deputy.api.resource.smsLog.search` | `read` | Search sms log records (SmsLog). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.state.addComment` | `deputy.api.resource.state.addComment` | `write` | Add a comment to one state record (State). |
| `resource.state.deleteComment` | `deputy.api.resource.state.deleteComment` | `destructive` | Delete one comment from a state record (State). |
| `resource.state.get` | `deputy.api.resource.state.get` | `read` | Get one state record (State) by its Id. |
| `resource.state.getAsOf` | `deputy.api.resource.state.getAsOf` | `read` | Get a state record (State) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.state.getFieldInfo` | `deputy.api.resource.state.getFieldInfo` | `read` | Get field metadata for State. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.state.list` | `deputy.api.resource.state.list` | `read` | List state records (State) the caller can see, up to 500 per call. For a filtered or paged list use resource.state.search. |
| `resource.state.listComments` | `deputy.api.resource.state.listComments` | `read` | List the comments on one state record (State). |
| `resource.state.listHistory` | `deputy.api.resource.state.listHistory` | `read` | List the change history of one state record (State). |
| `resource.state.predict` | `deputy.api.resource.state.predict` | `read` | Predict-match a State record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.state.search` | `deputy.api.resource.state.search` | `read` | Search state records (State). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.stressProfile.addComment` | `deputy.api.resource.stressProfile.addComment` | `write` | Add a comment to one stress profile record (StressProfile). |
| `resource.stressProfile.bulkUpsert` | `deputy.api.resource.stressProfile.bulkUpsert` | `write` | Bulk create/update StressProfile. Accepts an array of records. Each record is processed independently. |
| `resource.stressProfile.create` | `deputy.api.resource.stressProfile.create` | `write` | Create a stress profile record (StressProfile). Send the fields to set; the answer is the new record with its Id. |
| `resource.stressProfile.createOrReplace` | `deputy.api.resource.stressProfile.createOrReplace` | `write` | Create a stress profile record (StressProfile) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.stressProfile.delete` | `deputy.api.resource.stressProfile.delete` | `destructive` | Delete a stress profile record (StressProfile) by its Id. |
| `resource.stressProfile.deleteComment` | `deputy.api.resource.stressProfile.deleteComment` | `destructive` | Delete one comment from a stress profile record (StressProfile). |
| `resource.stressProfile.get` | `deputy.api.resource.stressProfile.get` | `read` | Get one stress profile record (StressProfile) by its Id. |
| `resource.stressProfile.getAsOf` | `deputy.api.resource.stressProfile.getAsOf` | `read` | Get a stress profile record (StressProfile) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.stressProfile.getFieldInfo` | `deputy.api.resource.stressProfile.getFieldInfo` | `read` | Get field metadata for StressProfile. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.stressProfile.list` | `deputy.api.resource.stressProfile.list` | `read` | List stress profile records (StressProfile) the caller can see, up to 500 per call. For a filtered or paged list use resource.stressProfile.search. |
| `resource.stressProfile.listComments` | `deputy.api.resource.stressProfile.listComments` | `read` | List the comments on one stress profile record (StressProfile). |
| `resource.stressProfile.listHistory` | `deputy.api.resource.stressProfile.listHistory` | `read` | List the change history of one stress profile record (StressProfile). |
| `resource.stressProfile.predict` | `deputy.api.resource.stressProfile.predict` | `read` | Predict-match a StressProfile record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.stressProfile.replace` | `deputy.api.resource.stressProfile.replace` | `write` | Update a stress profile record (StressProfile) by Id with PUT; Deputy names it replace. |
| `resource.stressProfile.search` | `deputy.api.resource.stressProfile.search` | `read` | Search stress profile records (StressProfile). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.stressProfile.update` | `deputy.api.resource.stressProfile.update` | `write` | Update a stress profile record (StressProfile) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.systemUsageBalance.addComment` | `deputy.api.resource.systemUsageBalance.addComment` | `write` | Add a comment to one system usage balance record (SystemUsageBalance). |
| `resource.systemUsageBalance.deleteComment` | `deputy.api.resource.systemUsageBalance.deleteComment` | `destructive` | Delete one comment from a system usage balance record (SystemUsageBalance). |
| `resource.systemUsageBalance.get` | `deputy.api.resource.systemUsageBalance.get` | `read` | Get one system usage balance record (SystemUsageBalance) by its Id. |
| `resource.systemUsageBalance.getAsOf` | `deputy.api.resource.systemUsageBalance.getAsOf` | `read` | Get a system usage balance record (SystemUsageBalance) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.systemUsageBalance.getFieldInfo` | `deputy.api.resource.systemUsageBalance.getFieldInfo` | `read` | Get field metadata for SystemUsageBalance. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.systemUsageBalance.list` | `deputy.api.resource.systemUsageBalance.list` | `read` | List system usage balance records (SystemUsageBalance) the caller can see, up to 500 per call. For a filtered or paged list use resource.systemUsageBalance.search. |
| `resource.systemUsageBalance.listComments` | `deputy.api.resource.systemUsageBalance.listComments` | `read` | List the comments on one system usage balance record (SystemUsageBalance). |
| `resource.systemUsageBalance.listHistory` | `deputy.api.resource.systemUsageBalance.listHistory` | `read` | List the change history of one system usage balance record (SystemUsageBalance). |
| `resource.systemUsageBalance.predict` | `deputy.api.resource.systemUsageBalance.predict` | `read` | Predict-match a SystemUsageBalance record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.systemUsageBalance.search` | `deputy.api.resource.systemUsageBalance.search` | `read` | Search system usage balance records (SystemUsageBalance). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.systemUsageTracking.addComment` | `deputy.api.resource.systemUsageTracking.addComment` | `write` | Add a comment to one system usage tracking record (SystemUsageTracking). |
| `resource.systemUsageTracking.deleteComment` | `deputy.api.resource.systemUsageTracking.deleteComment` | `destructive` | Delete one comment from a system usage tracking record (SystemUsageTracking). |
| `resource.systemUsageTracking.get` | `deputy.api.resource.systemUsageTracking.get` | `read` | Get one system usage tracking record (SystemUsageTracking) by its Id. |
| `resource.systemUsageTracking.getAsOf` | `deputy.api.resource.systemUsageTracking.getAsOf` | `read` | Get a system usage tracking record (SystemUsageTracking) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.systemUsageTracking.getFieldInfo` | `deputy.api.resource.systemUsageTracking.getFieldInfo` | `read` | Get field metadata for SystemUsageTracking. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.systemUsageTracking.list` | `deputy.api.resource.systemUsageTracking.list` | `read` | List system usage tracking records (SystemUsageTracking) the caller can see, up to 500 per call. For a filtered or paged list use resource.systemUsageTracking.search. |
| `resource.systemUsageTracking.listComments` | `deputy.api.resource.systemUsageTracking.listComments` | `read` | List the comments on one system usage tracking record (SystemUsageTracking). |
| `resource.systemUsageTracking.listHistory` | `deputy.api.resource.systemUsageTracking.listHistory` | `read` | List the change history of one system usage tracking record (SystemUsageTracking). |
| `resource.systemUsageTracking.predict` | `deputy.api.resource.systemUsageTracking.predict` | `read` | Predict-match a SystemUsageTracking record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.systemUsageTracking.search` | `deputy.api.resource.systemUsageTracking.search` | `read` | Search system usage tracking records (SystemUsageTracking). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.task.addComment` | `deputy.api.resource.task.addComment` | `write` | Add a comment to one task record (Task). |
| `resource.task.bulkUpsert` | `deputy.api.resource.task.bulkUpsert` | `write` | Bulk create/update Task. Accepts an array of records. Each record is processed independently. |
| `resource.task.create` | `deputy.api.resource.task.create` | `write` | Create a task record (Task). Send the fields to set; the answer is the new record with its Id. |
| `resource.task.createOrReplace` | `deputy.api.resource.task.createOrReplace` | `write` | Create a task record (Task) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.task.delete` | `deputy.api.resource.task.delete` | `destructive` | Delete a task record (Task) by its Id. |
| `resource.task.deleteComment` | `deputy.api.resource.task.deleteComment` | `destructive` | Delete one comment from a task record (Task). |
| `resource.task.get` | `deputy.api.resource.task.get` | `read` | Get one task record (Task) by its Id. |
| `resource.task.getAsOf` | `deputy.api.resource.task.getAsOf` | `read` | Get a task record (Task) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.task.getFieldInfo` | `deputy.api.resource.task.getFieldInfo` | `read` | Get field metadata for Task. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.task.list` | `deputy.api.resource.task.list` | `read` | List task records (Task) the caller can see, up to 500 per call. For a filtered or paged list use resource.task.search. |
| `resource.task.listComments` | `deputy.api.resource.task.listComments` | `read` | List the comments on one task record (Task). |
| `resource.task.listHistory` | `deputy.api.resource.task.listHistory` | `read` | List the change history of one task record (Task). |
| `resource.task.predict` | `deputy.api.resource.task.predict` | `read` | Predict-match a Task record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.task.replace` | `deputy.api.resource.task.replace` | `write` | Update a task record (Task) by Id with PUT; Deputy names it replace. |
| `resource.task.search` | `deputy.api.resource.task.search` | `read` | Search task records (Task). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.task.update` | `deputy.api.resource.task.update` | `write` | Update a task record (Task) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.taskGroup.addComment` | `deputy.api.resource.taskGroup.addComment` | `write` | Add a comment to one task group record (TaskGroup). |
| `resource.taskGroup.bulkUpsert` | `deputy.api.resource.taskGroup.bulkUpsert` | `write` | Bulk create/update TaskGroup. Accepts an array of records. Each record is processed independently. |
| `resource.taskGroup.create` | `deputy.api.resource.taskGroup.create` | `write` | Create a task group record (TaskGroup). Send the fields to set; the answer is the new record with its Id. |
| `resource.taskGroup.createOrReplace` | `deputy.api.resource.taskGroup.createOrReplace` | `write` | Create a task group record (TaskGroup) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.taskGroup.delete` | `deputy.api.resource.taskGroup.delete` | `destructive` | Delete a task group record (TaskGroup) by its Id. |
| `resource.taskGroup.deleteComment` | `deputy.api.resource.taskGroup.deleteComment` | `destructive` | Delete one comment from a task group record (TaskGroup). |
| `resource.taskGroup.get` | `deputy.api.resource.taskGroup.get` | `read` | Get one task group record (TaskGroup) by its Id. |
| `resource.taskGroup.getAsOf` | `deputy.api.resource.taskGroup.getAsOf` | `read` | Get a task group record (TaskGroup) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.taskGroup.getFieldInfo` | `deputy.api.resource.taskGroup.getFieldInfo` | `read` | Get field metadata for TaskGroup. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.taskGroup.list` | `deputy.api.resource.taskGroup.list` | `read` | List task group records (TaskGroup) the caller can see, up to 500 per call. For a filtered or paged list use resource.taskGroup.search. |
| `resource.taskGroup.listComments` | `deputy.api.resource.taskGroup.listComments` | `read` | List the comments on one task group record (TaskGroup). |
| `resource.taskGroup.listHistory` | `deputy.api.resource.taskGroup.listHistory` | `read` | List the change history of one task group record (TaskGroup). |
| `resource.taskGroup.predict` | `deputy.api.resource.taskGroup.predict` | `read` | Predict-match a TaskGroup record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.taskGroup.replace` | `deputy.api.resource.taskGroup.replace` | `write` | Update a task group record (TaskGroup) by Id with PUT; Deputy names it replace. |
| `resource.taskGroup.search` | `deputy.api.resource.taskGroup.search` | `read` | Search task group records (TaskGroup). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.taskGroup.update` | `deputy.api.resource.taskGroup.update` | `write` | Update a task group record (TaskGroup) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.taskGroupSetup.addComment` | `deputy.api.resource.taskGroupSetup.addComment` | `write` | Add a comment to one task group setup record (TaskGroupSetup). |
| `resource.taskGroupSetup.bulkUpsert` | `deputy.api.resource.taskGroupSetup.bulkUpsert` | `write` | Bulk create/update TaskGroupSetup. Accepts an array of records. Each record is processed independently. |
| `resource.taskGroupSetup.create` | `deputy.api.resource.taskGroupSetup.create` | `write` | Create a task group setup record (TaskGroupSetup). Send the fields to set; the answer is the new record with its Id. |
| `resource.taskGroupSetup.createOrReplace` | `deputy.api.resource.taskGroupSetup.createOrReplace` | `write` | Create a task group setup record (TaskGroupSetup) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.taskGroupSetup.delete` | `deputy.api.resource.taskGroupSetup.delete` | `destructive` | Delete a task group setup record (TaskGroupSetup) by its Id. |
| `resource.taskGroupSetup.deleteComment` | `deputy.api.resource.taskGroupSetup.deleteComment` | `destructive` | Delete one comment from a task group setup record (TaskGroupSetup). |
| `resource.taskGroupSetup.get` | `deputy.api.resource.taskGroupSetup.get` | `read` | Get one task group setup record (TaskGroupSetup) by its Id. |
| `resource.taskGroupSetup.getAsOf` | `deputy.api.resource.taskGroupSetup.getAsOf` | `read` | Get a task group setup record (TaskGroupSetup) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.taskGroupSetup.getFieldInfo` | `deputy.api.resource.taskGroupSetup.getFieldInfo` | `read` | Get field metadata for TaskGroupSetup. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.taskGroupSetup.list` | `deputy.api.resource.taskGroupSetup.list` | `read` | List task group setup records (TaskGroupSetup) the caller can see, up to 500 per call. For a filtered or paged list use resource.taskGroupSetup.search. |
| `resource.taskGroupSetup.listComments` | `deputy.api.resource.taskGroupSetup.listComments` | `read` | List the comments on one task group setup record (TaskGroupSetup). |
| `resource.taskGroupSetup.listHistory` | `deputy.api.resource.taskGroupSetup.listHistory` | `read` | List the change history of one task group setup record (TaskGroupSetup). |
| `resource.taskGroupSetup.predict` | `deputy.api.resource.taskGroupSetup.predict` | `read` | Predict-match a TaskGroupSetup record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.taskGroupSetup.replace` | `deputy.api.resource.taskGroupSetup.replace` | `write` | Update a task group setup record (TaskGroupSetup) by Id with PUT; Deputy names it replace. |
| `resource.taskGroupSetup.search` | `deputy.api.resource.taskGroupSetup.search` | `read` | Search task group setup records (TaskGroupSetup). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.taskGroupSetup.update` | `deputy.api.resource.taskGroupSetup.update` | `write` | Update a task group setup record (TaskGroupSetup) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.taskOpunitConfig.addComment` | `deputy.api.resource.taskOpunitConfig.addComment` | `write` | Add a comment to one task opunit config record (TaskOpunitConfig). |
| `resource.taskOpunitConfig.deleteComment` | `deputy.api.resource.taskOpunitConfig.deleteComment` | `destructive` | Delete one comment from a task opunit config record (TaskOpunitConfig). |
| `resource.taskOpunitConfig.get` | `deputy.api.resource.taskOpunitConfig.get` | `read` | Get one task opunit config record (TaskOpunitConfig) by its Id. |
| `resource.taskOpunitConfig.getAsOf` | `deputy.api.resource.taskOpunitConfig.getAsOf` | `read` | Get a task opunit config record (TaskOpunitConfig) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.taskOpunitConfig.getFieldInfo` | `deputy.api.resource.taskOpunitConfig.getFieldInfo` | `read` | Get field metadata for TaskOpunitConfig. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.taskOpunitConfig.list` | `deputy.api.resource.taskOpunitConfig.list` | `read` | List task opunit config records (TaskOpunitConfig) the caller can see, up to 500 per call. For a filtered or paged list use resource.taskOpunitConfig.search. |
| `resource.taskOpunitConfig.listComments` | `deputy.api.resource.taskOpunitConfig.listComments` | `read` | List the comments on one task opunit config record (TaskOpunitConfig). |
| `resource.taskOpunitConfig.listHistory` | `deputy.api.resource.taskOpunitConfig.listHistory` | `read` | List the change history of one task opunit config record (TaskOpunitConfig). |
| `resource.taskOpunitConfig.predict` | `deputy.api.resource.taskOpunitConfig.predict` | `read` | Predict-match a TaskOpunitConfig record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.taskOpunitConfig.search` | `deputy.api.resource.taskOpunitConfig.search` | `read` | Search task opunit config records (TaskOpunitConfig). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.taskSetup.addComment` | `deputy.api.resource.taskSetup.addComment` | `write` | Add a comment to one task setup record (TaskSetup). |
| `resource.taskSetup.bulkUpsert` | `deputy.api.resource.taskSetup.bulkUpsert` | `write` | Bulk create/update TaskSetup. Accepts an array of records. Each record is processed independently. |
| `resource.taskSetup.create` | `deputy.api.resource.taskSetup.create` | `write` | Create a task setup record (TaskSetup). Send the fields to set; the answer is the new record with its Id. |
| `resource.taskSetup.createOrReplace` | `deputy.api.resource.taskSetup.createOrReplace` | `write` | Create a task setup record (TaskSetup) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.taskSetup.delete` | `deputy.api.resource.taskSetup.delete` | `destructive` | Delete a task setup record (TaskSetup) by its Id. |
| `resource.taskSetup.deleteComment` | `deputy.api.resource.taskSetup.deleteComment` | `destructive` | Delete one comment from a task setup record (TaskSetup). |
| `resource.taskSetup.get` | `deputy.api.resource.taskSetup.get` | `read` | Get one task setup record (TaskSetup) by its Id. |
| `resource.taskSetup.getAsOf` | `deputy.api.resource.taskSetup.getAsOf` | `read` | Get a task setup record (TaskSetup) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.taskSetup.getFieldInfo` | `deputy.api.resource.taskSetup.getFieldInfo` | `read` | Get field metadata for TaskSetup. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.taskSetup.list` | `deputy.api.resource.taskSetup.list` | `read` | List task setup records (TaskSetup) the caller can see, up to 500 per call. For a filtered or paged list use resource.taskSetup.search. |
| `resource.taskSetup.listComments` | `deputy.api.resource.taskSetup.listComments` | `read` | List the comments on one task setup record (TaskSetup). |
| `resource.taskSetup.listHistory` | `deputy.api.resource.taskSetup.listHistory` | `read` | List the change history of one task setup record (TaskSetup). |
| `resource.taskSetup.predict` | `deputy.api.resource.taskSetup.predict` | `read` | Predict-match a TaskSetup record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.taskSetup.replace` | `deputy.api.resource.taskSetup.replace` | `write` | Update a task setup record (TaskSetup) by Id with PUT; Deputy names it replace. |
| `resource.taskSetup.search` | `deputy.api.resource.taskSetup.search` | `read` | Search task setup records (TaskSetup). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.taskSetup.update` | `deputy.api.resource.taskSetup.update` | `write` | Update a task setup record (TaskSetup) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.team.addComment` | `deputy.api.resource.team.addComment` | `write` | Add a comment to one team record (Team). |
| `resource.team.bulkUpsert` | `deputy.api.resource.team.bulkUpsert` | `write` | Bulk create/update Team. Accepts an array of records. Each record is processed independently. |
| `resource.team.create` | `deputy.api.resource.team.create` | `write` | Create a team record (Team). Send the fields to set; the answer is the new record with its Id. |
| `resource.team.createOrReplace` | `deputy.api.resource.team.createOrReplace` | `write` | Create a team record (Team) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.team.delete` | `deputy.api.resource.team.delete` | `destructive` | Delete a team record (Team) by its Id. |
| `resource.team.deleteComment` | `deputy.api.resource.team.deleteComment` | `destructive` | Delete one comment from a team record (Team). |
| `resource.team.get` | `deputy.api.resource.team.get` | `read` | Get one team record (Team) by its Id. |
| `resource.team.getAsOf` | `deputy.api.resource.team.getAsOf` | `read` | Get a team record (Team) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.team.getFieldInfo` | `deputy.api.resource.team.getFieldInfo` | `read` | Get field metadata for Team. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.team.list` | `deputy.api.resource.team.list` | `read` | List team records (Team) the caller can see, up to 500 per call. For a filtered or paged list use resource.team.search. |
| `resource.team.listComments` | `deputy.api.resource.team.listComments` | `read` | List the comments on one team record (Team). |
| `resource.team.listHistory` | `deputy.api.resource.team.listHistory` | `read` | List the change history of one team record (Team). |
| `resource.team.predict` | `deputy.api.resource.team.predict` | `read` | Predict-match a Team record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.team.replace` | `deputy.api.resource.team.replace` | `write` | Update a team record (Team) by Id with PUT; Deputy names it replace. |
| `resource.team.search` | `deputy.api.resource.team.search` | `read` | Search team records (Team). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.team.update` | `deputy.api.resource.team.update` | `write` | Update a team record (Team) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.timesheet.addComment` | `deputy.api.resource.timesheet.addComment` | `write` | Add a comment to one timesheet record (Timesheet). |
| `resource.timesheet.bulkUpsert` | `deputy.api.resource.timesheet.bulkUpsert` | `write` | Bulk create/update Timesheet. Accepts an array of records. Each record is processed independently. |
| `resource.timesheet.create` | `deputy.api.resource.timesheet.create` | `write` | Create a timesheet record (Timesheet). Send the fields to set; the answer is the new record with its Id. |
| `resource.timesheet.createOrReplace` | `deputy.api.resource.timesheet.createOrReplace` | `write` | Create a timesheet record (Timesheet) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.timesheet.delete` | `deputy.api.resource.timesheet.delete` | `destructive` | Delete a timesheet record (Timesheet) by its Id. |
| `resource.timesheet.deleteComment` | `deputy.api.resource.timesheet.deleteComment` | `destructive` | Delete one comment from a timesheet record (Timesheet). |
| `resource.timesheet.get` | `deputy.api.resource.timesheet.get` | `read` | Get one timesheet record (Timesheet) by its Id. |
| `resource.timesheet.getAsOf` | `deputy.api.resource.timesheet.getAsOf` | `read` | Get a timesheet record (Timesheet) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.timesheet.getFieldInfo` | `deputy.api.resource.timesheet.getFieldInfo` | `read` | Get field metadata for Timesheet. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.timesheet.list` | `deputy.api.resource.timesheet.list` | `read` | List timesheet records (Timesheet) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheet.search. |
| `resource.timesheet.listComments` | `deputy.api.resource.timesheet.listComments` | `read` | List the comments on one timesheet record (Timesheet). |
| `resource.timesheet.listHistory` | `deputy.api.resource.timesheet.listHistory` | `read` | List the change history of one timesheet record (Timesheet). |
| `resource.timesheet.predict` | `deputy.api.resource.timesheet.predict` | `read` | Predict-match a Timesheet record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.timesheet.replace` | `deputy.api.resource.timesheet.replace` | `write` | Update a timesheet record (Timesheet) by Id with PUT; Deputy names it replace. |
| `resource.timesheet.search` | `deputy.api.resource.timesheet.search` | `read` | Search timesheet records (Timesheet). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.timesheet.update` | `deputy.api.resource.timesheet.update` | `write` | Update a timesheet record (Timesheet) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.timesheetExport.addComment` | `deputy.api.resource.timesheetExport.addComment` | `write` | Add a comment to one timesheet export record (TimesheetExport). |
| `resource.timesheetExport.deleteComment` | `deputy.api.resource.timesheetExport.deleteComment` | `destructive` | Delete one comment from a timesheet export record (TimesheetExport). |
| `resource.timesheetExport.get` | `deputy.api.resource.timesheetExport.get` | `read` | Get one timesheet export record (TimesheetExport) by its Id. |
| `resource.timesheetExport.getAsOf` | `deputy.api.resource.timesheetExport.getAsOf` | `read` | Get a timesheet export record (TimesheetExport) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.timesheetExport.getFieldInfo` | `deputy.api.resource.timesheetExport.getFieldInfo` | `read` | Get field metadata for TimesheetExport. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.timesheetExport.list` | `deputy.api.resource.timesheetExport.list` | `read` | List timesheet export records (TimesheetExport) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheetExport.search. |
| `resource.timesheetExport.listComments` | `deputy.api.resource.timesheetExport.listComments` | `read` | List the comments on one timesheet export record (TimesheetExport). |
| `resource.timesheetExport.listHistory` | `deputy.api.resource.timesheetExport.listHistory` | `read` | List the change history of one timesheet export record (TimesheetExport). |
| `resource.timesheetExport.predict` | `deputy.api.resource.timesheetExport.predict` | `read` | Predict-match a TimesheetExport record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.timesheetExport.search` | `deputy.api.resource.timesheetExport.search` | `read` | Search timesheet export records (TimesheetExport). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.timesheetPayForecast.addComment` | `deputy.api.resource.timesheetPayForecast.addComment` | `write` | Add a comment to one timesheet pay forecast record (TimesheetPayForecast). |
| `resource.timesheetPayForecast.bulkUpsert` | `deputy.api.resource.timesheetPayForecast.bulkUpsert` | `write` | Bulk create/update TimesheetPayForecast. Accepts an array of records. Each record is processed independently. |
| `resource.timesheetPayForecast.create` | `deputy.api.resource.timesheetPayForecast.create` | `write` | Create a timesheet pay forecast record (TimesheetPayForecast). Send the fields to set; the answer is the new record with its Id. |
| `resource.timesheetPayForecast.createOrReplace` | `deputy.api.resource.timesheetPayForecast.createOrReplace` | `write` | Create a timesheet pay forecast record (TimesheetPayForecast) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.timesheetPayForecast.delete` | `deputy.api.resource.timesheetPayForecast.delete` | `destructive` | Delete a timesheet pay forecast record (TimesheetPayForecast) by its Id. |
| `resource.timesheetPayForecast.deleteComment` | `deputy.api.resource.timesheetPayForecast.deleteComment` | `destructive` | Delete one comment from a timesheet pay forecast record (TimesheetPayForecast). |
| `resource.timesheetPayForecast.get` | `deputy.api.resource.timesheetPayForecast.get` | `read` | Get one timesheet pay forecast record (TimesheetPayForecast) by its Id. |
| `resource.timesheetPayForecast.getAsOf` | `deputy.api.resource.timesheetPayForecast.getAsOf` | `read` | Get a timesheet pay forecast record (TimesheetPayForecast) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.timesheetPayForecast.getFieldInfo` | `deputy.api.resource.timesheetPayForecast.getFieldInfo` | `read` | Get field metadata for TimesheetPayForecast. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.timesheetPayForecast.list` | `deputy.api.resource.timesheetPayForecast.list` | `read` | List timesheet pay forecast records (TimesheetPayForecast) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheetPayForecast.search. |
| `resource.timesheetPayForecast.listComments` | `deputy.api.resource.timesheetPayForecast.listComments` | `read` | List the comments on one timesheet pay forecast record (TimesheetPayForecast). |
| `resource.timesheetPayForecast.listHistory` | `deputy.api.resource.timesheetPayForecast.listHistory` | `read` | List the change history of one timesheet pay forecast record (TimesheetPayForecast). |
| `resource.timesheetPayForecast.predict` | `deputy.api.resource.timesheetPayForecast.predict` | `read` | Predict-match a TimesheetPayForecast record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.timesheetPayForecast.replace` | `deputy.api.resource.timesheetPayForecast.replace` | `write` | Update a timesheet pay forecast record (TimesheetPayForecast) by Id with PUT; Deputy names it replace. |
| `resource.timesheetPayForecast.search` | `deputy.api.resource.timesheetPayForecast.search` | `read` | Search timesheet pay forecast records (TimesheetPayForecast). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.timesheetPayForecast.update` | `deputy.api.resource.timesheetPayForecast.update` | `write` | Update a timesheet pay forecast record (TimesheetPayForecast) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.timesheetPayReturn.addComment` | `deputy.api.resource.timesheetPayReturn.addComment` | `write` | Add a comment to one timesheet pay return record (TimesheetPayReturn). |
| `resource.timesheetPayReturn.bulkUpsert` | `deputy.api.resource.timesheetPayReturn.bulkUpsert` | `write` | Bulk create/update TimesheetPayReturn. Accepts an array of records. Each record is processed independently. |
| `resource.timesheetPayReturn.create` | `deputy.api.resource.timesheetPayReturn.create` | `write` | Create a timesheet pay return record (TimesheetPayReturn). Send the fields to set; the answer is the new record with its Id. |
| `resource.timesheetPayReturn.createOrReplace` | `deputy.api.resource.timesheetPayReturn.createOrReplace` | `write` | Create a timesheet pay return record (TimesheetPayReturn) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.timesheetPayReturn.delete` | `deputy.api.resource.timesheetPayReturn.delete` | `destructive` | Delete a timesheet pay return record (TimesheetPayReturn) by its Id. |
| `resource.timesheetPayReturn.deleteComment` | `deputy.api.resource.timesheetPayReturn.deleteComment` | `destructive` | Delete one comment from a timesheet pay return record (TimesheetPayReturn). |
| `resource.timesheetPayReturn.get` | `deputy.api.resource.timesheetPayReturn.get` | `read` | Get one timesheet pay return record (TimesheetPayReturn) by its Id. |
| `resource.timesheetPayReturn.getAsOf` | `deputy.api.resource.timesheetPayReturn.getAsOf` | `read` | Get a timesheet pay return record (TimesheetPayReturn) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.timesheetPayReturn.getFieldInfo` | `deputy.api.resource.timesheetPayReturn.getFieldInfo` | `read` | Get field metadata for TimesheetPayReturn. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.timesheetPayReturn.list` | `deputy.api.resource.timesheetPayReturn.list` | `read` | List timesheet pay return records (TimesheetPayReturn) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheetPayReturn.search. |
| `resource.timesheetPayReturn.listComments` | `deputy.api.resource.timesheetPayReturn.listComments` | `read` | List the comments on one timesheet pay return record (TimesheetPayReturn). |
| `resource.timesheetPayReturn.listHistory` | `deputy.api.resource.timesheetPayReturn.listHistory` | `read` | List the change history of one timesheet pay return record (TimesheetPayReturn). |
| `resource.timesheetPayReturn.predict` | `deputy.api.resource.timesheetPayReturn.predict` | `read` | Predict-match a TimesheetPayReturn record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.timesheetPayReturn.replace` | `deputy.api.resource.timesheetPayReturn.replace` | `write` | Update a timesheet pay return record (TimesheetPayReturn) by Id with PUT; Deputy names it replace. |
| `resource.timesheetPayReturn.search` | `deputy.api.resource.timesheetPayReturn.search` | `read` | Search timesheet pay return records (TimesheetPayReturn). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.timesheetPayReturn.update` | `deputy.api.resource.timesheetPayReturn.update` | `write` | Update a timesheet pay return record (TimesheetPayReturn) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.timesheetPayReturnDetail.addComment` | `deputy.api.resource.timesheetPayReturnDetail.addComment` | `write` | Add a comment to one timesheet pay return detail record (TimesheetPayReturnDetail). |
| `resource.timesheetPayReturnDetail.deleteComment` | `deputy.api.resource.timesheetPayReturnDetail.deleteComment` | `destructive` | Delete one comment from a timesheet pay return detail record (TimesheetPayReturnDetail). |
| `resource.timesheetPayReturnDetail.get` | `deputy.api.resource.timesheetPayReturnDetail.get` | `read` | Get one timesheet pay return detail record (TimesheetPayReturnDetail) by its Id. |
| `resource.timesheetPayReturnDetail.getAsOf` | `deputy.api.resource.timesheetPayReturnDetail.getAsOf` | `read` | Get a timesheet pay return detail record (TimesheetPayReturnDetail) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.timesheetPayReturnDetail.getFieldInfo` | `deputy.api.resource.timesheetPayReturnDetail.getFieldInfo` | `read` | Get field metadata for TimesheetPayReturnDetail. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.timesheetPayReturnDetail.list` | `deputy.api.resource.timesheetPayReturnDetail.list` | `read` | List timesheet pay return detail records (TimesheetPayReturnDetail) the caller can see, up to 500 per call. For a filtered or paged list use resource.timesheetPayReturnDetail.search. |
| `resource.timesheetPayReturnDetail.listComments` | `deputy.api.resource.timesheetPayReturnDetail.listComments` | `read` | List the comments on one timesheet pay return detail record (TimesheetPayReturnDetail). |
| `resource.timesheetPayReturnDetail.listHistory` | `deputy.api.resource.timesheetPayReturnDetail.listHistory` | `read` | List the change history of one timesheet pay return detail record (TimesheetPayReturnDetail). |
| `resource.timesheetPayReturnDetail.predict` | `deputy.api.resource.timesheetPayReturnDetail.predict` | `read` | Predict-match a TimesheetPayReturnDetail record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.timesheetPayReturnDetail.search` | `deputy.api.resource.timesheetPayReturnDetail.search` | `read` | Search timesheet pay return detail records (TimesheetPayReturnDetail). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.trainingModule.addComment` | `deputy.api.resource.trainingModule.addComment` | `write` | Add a comment to one training module record (TrainingModule). |
| `resource.trainingModule.bulkUpsert` | `deputy.api.resource.trainingModule.bulkUpsert` | `write` | Bulk create/update TrainingModule. Accepts an array of records. Each record is processed independently. |
| `resource.trainingModule.create` | `deputy.api.resource.trainingModule.create` | `write` | Create a training module record (TrainingModule). Send the fields to set; the answer is the new record with its Id. |
| `resource.trainingModule.createOrReplace` | `deputy.api.resource.trainingModule.createOrReplace` | `write` | Create a training module record (TrainingModule) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.trainingModule.delete` | `deputy.api.resource.trainingModule.delete` | `destructive` | Delete a training module record (TrainingModule) by its Id. |
| `resource.trainingModule.deleteComment` | `deputy.api.resource.trainingModule.deleteComment` | `destructive` | Delete one comment from a training module record (TrainingModule). |
| `resource.trainingModule.get` | `deputy.api.resource.trainingModule.get` | `read` | Get one training module record (TrainingModule) by its Id. |
| `resource.trainingModule.getAsOf` | `deputy.api.resource.trainingModule.getAsOf` | `read` | Get a training module record (TrainingModule) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.trainingModule.getFieldInfo` | `deputy.api.resource.trainingModule.getFieldInfo` | `read` | Get field metadata for TrainingModule. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.trainingModule.list` | `deputy.api.resource.trainingModule.list` | `read` | List training module records (TrainingModule) the caller can see, up to 500 per call. For a filtered or paged list use resource.trainingModule.search. |
| `resource.trainingModule.listComments` | `deputy.api.resource.trainingModule.listComments` | `read` | List the comments on one training module record (TrainingModule). |
| `resource.trainingModule.listHistory` | `deputy.api.resource.trainingModule.listHistory` | `read` | List the change history of one training module record (TrainingModule). |
| `resource.trainingModule.predict` | `deputy.api.resource.trainingModule.predict` | `read` | Predict-match a TrainingModule record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.trainingModule.replace` | `deputy.api.resource.trainingModule.replace` | `write` | Update a training module record (TrainingModule) by Id with PUT; Deputy names it replace. |
| `resource.trainingModule.search` | `deputy.api.resource.trainingModule.search` | `read` | Search training module records (TrainingModule). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.trainingModule.update` | `deputy.api.resource.trainingModule.update` | `write` | Update a training module record (TrainingModule) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.trainingRecord.addComment` | `deputy.api.resource.trainingRecord.addComment` | `write` | Add a comment to one training record record (TrainingRecord). |
| `resource.trainingRecord.bulkUpsert` | `deputy.api.resource.trainingRecord.bulkUpsert` | `write` | Bulk create/update TrainingRecord. Accepts an array of records. Each record is processed independently. |
| `resource.trainingRecord.create` | `deputy.api.resource.trainingRecord.create` | `write` | Create a training record record (TrainingRecord). Send the fields to set; the answer is the new record with its Id. |
| `resource.trainingRecord.createOrReplace` | `deputy.api.resource.trainingRecord.createOrReplace` | `write` | Create a training record record (TrainingRecord) with PUT on the collection; Deputy names it create-or-replace. |
| `resource.trainingRecord.delete` | `deputy.api.resource.trainingRecord.delete` | `destructive` | Delete a training record record (TrainingRecord) by its Id. |
| `resource.trainingRecord.deleteComment` | `deputy.api.resource.trainingRecord.deleteComment` | `destructive` | Delete one comment from a training record record (TrainingRecord). |
| `resource.trainingRecord.get` | `deputy.api.resource.trainingRecord.get` | `read` | Get one training record record (TrainingRecord) by its Id. |
| `resource.trainingRecord.getAsOf` | `deputy.api.resource.trainingRecord.getAsOf` | `read` | Get a training record record (TrainingRecord) as it was at an earlier time (`timestamp`, Unix seconds). |
| `resource.trainingRecord.getFieldInfo` | `deputy.api.resource.trainingRecord.getFieldInfo` | `read` | Get field metadata for TrainingRecord. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.trainingRecord.list` | `deputy.api.resource.trainingRecord.list` | `read` | List training record records (TrainingRecord) the caller can see, up to 500 per call. For a filtered or paged list use resource.trainingRecord.search. |
| `resource.trainingRecord.listComments` | `deputy.api.resource.trainingRecord.listComments` | `read` | List the comments on one training record record (TrainingRecord). |
| `resource.trainingRecord.listHistory` | `deputy.api.resource.trainingRecord.listHistory` | `read` | List the change history of one training record record (TrainingRecord). |
| `resource.trainingRecord.predict` | `deputy.api.resource.trainingRecord.predict` | `read` | Predict-match a TrainingRecord record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.trainingRecord.replace` | `deputy.api.resource.trainingRecord.replace` | `write` | Update a training record record (TrainingRecord) by Id with PUT; Deputy names it replace. |
| `resource.trainingRecord.search` | `deputy.api.resource.trainingRecord.search` | `read` | Search training record records (TrainingRecord). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.trainingRecord.update` | `deputy.api.resource.trainingRecord.update` | `write` | Update a training record record (TrainingRecord) by Id. Fields left out keep their values; the answer is the updated record. |
| `resource.webhook.addComment` | `deputy.api.resource.webhook.addComment` | `write` | Add a comment to one webhook record (Webhook). |
| `resource.webhook.bulkUpsert` | `deputy.api.resource.webhook.bulkUpsert` | `destructive` | Bulk create/update Webhook. Accepts an array of records. Each record is processed independently. Deputy sends each topic's records to the webhook addresses. |
| `resource.webhook.create` | `deputy.api.resource.webhook.create` | `destructive` | Create a webhook record (Webhook). Send the fields to set; the answer is the new record with its Id. Deputy starts sending the topic's records to the webhook address. |
| `resource.webhook.createOrReplace` | `deputy.api.resource.webhook.createOrReplace` | `destructive` | Create a webhook record (Webhook) with PUT on the collection; Deputy names it create-or-replace. Deputy starts sending the topic's records to the webhook address. |
| `resource.webhook.delete` | `deputy.api.resource.webhook.delete` | `destructive` | Delete a webhook record (Webhook) by its Id. |
| `resource.webhook.deleteComment` | `deputy.api.resource.webhook.deleteComment` | `destructive` | Delete one comment from a webhook record (Webhook). |
| `resource.webhook.get` | `deputy.api.resource.webhook.get` | `destructive` | Get one webhook record (Webhook) by its Id. The webhook records it returns include their Headers, which can carry the receiving endpoint's credentials. |
| `resource.webhook.getAsOf` | `deputy.api.resource.webhook.getAsOf` | `destructive` | Get a webhook record (Webhook) as it was at an earlier time (`timestamp`, Unix seconds). The webhook records it returns include their Headers, which can carry the receiving endpoint's credentials. |
| `resource.webhook.getFieldInfo` | `deputy.api.resource.webhook.getFieldInfo` | `read` | Get field metadata for Webhook. Returns the field list, types, and associations for this resource. Useful when building integrations that need to know which fields are queryable. |
| `resource.webhook.list` | `deputy.api.resource.webhook.list` | `destructive` | List webhook records (Webhook) the caller can see, up to 500 per call. For a filtered or paged list use resource.webhook.search. The webhook records it returns include their Headers, which can carry the receiving endpoint's credentials. |
| `resource.webhook.listComments` | `deputy.api.resource.webhook.listComments` | `read` | List the comments on one webhook record (Webhook). |
| `resource.webhook.listHistory` | `deputy.api.resource.webhook.listHistory` | `destructive` | List the change history of one webhook record (Webhook). The webhook records it returns include their Headers, which can carry the receiving endpoint's credentials. |
| `resource.webhook.predict` | `deputy.api.resource.webhook.predict` | `destructive` | Predict-match a Webhook record. Returns the closest matching existing record for a partial payload. Used by upsert-style integrations to find an existing row before creating. |
| `resource.webhook.replace` | `deputy.api.resource.webhook.replace` | `destructive` | Update a webhook record (Webhook) by Id with PUT; Deputy names it replace. Deputy sends the topic's records to the webhook address it is given. |
| `resource.webhook.search` | `deputy.api.resource.webhook.search` | `destructive` | Search webhook records (Webhook). Flexible search endpoint. Body supports search, sort, start, max, and join clauses. Example: {"search": {"s1": {"field": "Id", "data": 1, "type": "eq"}}}. |
| `resource.webhook.update` | `deputy.api.resource.webhook.update` | `destructive` | Update a webhook record (Webhook) by Id. Fields left out keep their values; the answer is the updated record. Deputy sends the topic's records to the webhook address it is given. |
| `schedule.getFilters` | `deputy.api.schedule.getFilters` | `read` | Get a list of all available schedule filters for locations and areas. |
| `scheduleAgent.listLate` | `deputy.api.scheduleAgent.listLate` | `read` | Get employees who are currently late or were late in the given time range. Note: This endpoint processes a maximum of 1000 rosters per request to ensure reliable performance. For businesses with more shifts in the given time range, use shorter time ranges or filter by specific locations to ensure all late employees are captured. |
| `scheduleAgent.upsertShifts` | `deputy.api.scheduleAgent.upsertShifts` | `write` | Batch create or update shifts. Creates or updates multiple shifts in a single request. Maximum 500 items per request. Each item is processed independently - partial failures are allowed. Use id=0 or omit id for creates, provide id for updates. Set async=true to process asynchronously and poll via /api/operations/v2/operations/{id}. |
| `scheduleTemplates.create` | `deputy.api.scheduleTemplates.create` | `write` | Save a schedule template from a week of shifts. |
| `scheduleTemplates.deleteMany` | `deputy.api.scheduleTemplates.deleteMany` | `destructive` | bulk delete templates. |
| `scheduleTemplates.load` | `deputy.api.scheduleTemplates.load` | `write` | Load a schedule template into a week: creates its shifts. |
| `sessions.listHistory` | `deputy.api.sessions.listHistory` | `read` | List session history records. |
| `shifts.approveBids` | `deputy.api.shifts.approveBids` | `destructive` | Approve. It gives the open shift to the bidding employee, who is notified. |
| `shifts.autoBuild` | `deputy.api.shifts.autoBuild` | `write` | Auto-build shifts (Asynchronous). Automatically builds shifts based on historical patterns for specified areas and date range. Analyses past shift data to generate optimal shift templates. Returns immediately with operation ID for tracking. Use /operations/v2/operations/{id} to poll for completion. |
| `shifts.autoFill` | `deputy.api.shifts.autoFill` | `write` | Auto-fill shifts (Asynchronous). Automatically assigns employees to open shifts using genetic algorithm optimization. Optimizes for cost, workload equality, coverage, and full-time hours. Returns immediately with operation ID for tracking. Use /operations/v2/operations/{id} to poll for completion. |
| `shifts.cancelOffers` | `deputy.api.shifts.cancelOffers` | `destructive` | Cancel a shift offer. Cancels a shift offer. This is a synchronous API that returns the updated shifts after the offer is cancelled. It withdraws the shift offers the employees were sent. |
| `shifts.checkConsent` | `deputy.api.shifts.checkConsent` | `read` | Check consents for shifts. |
| `shifts.confirmSwap` | `deputy.api.shifts.confirmSwap` | `destructive` | Confirm shift swaps. Confirms and executes shift swaps between source and target shifts. Swaps the employees between the specified shifts. The trial parameter allows testing the swap without committing. The override parameter bypasses validation rules. Returns the updated shifts and any errors encountered. The swapCost field indicates the cost difference after the swap (negative if cost increased). It swaps the shifts between the employees, who are notified. |
| `shifts.copy` | `deputy.api.shifts.copy` | `write` | Copy shifts (asynchronous). Copies shifts to new target dates. Supports two patterns: 1) Copy by date range and areas, 2) Copy specific shift IDs. This is an asynchronous API that returns immediately with a job ID in the response data.jobId field. Use the job ID to poll the /management/v2/shifts/copy/job/{jobId} endpoint to check completion status and retrieve results. The operation processes copying in the background. |
| `shifts.create` | `deputy.api.shifts.create` | `destructive` | Create a new shift. Creates a new shift with the provided data. This is a synchronous API that returns the created shift immediately upon completion. The shift must include required fields such as start/end times, employee and area. Optional override settings can be provided to bypass normal validation rules. A shift saved with isPublished true is published, and Deputy notifies its employee. |
| `shifts.createConsents` | `deputy.api.shifts.createConsents` | `write` | Create a bulk consents. |
| `shifts.declineBids` | `deputy.api.shifts.declineBids` | `destructive` | decline a shift. It declines the employees' bids for the open shift; they are notified. |
| `shifts.declineSwap` | `deputy.api.shifts.declineSwap` | `destructive` | Decline shift swaps. Declines shift swap requests. Cancels pending swap requests between source and target shifts. The role parameter is to signify the API caller's intent, caller can behave as a manager or employee. Returns the updated shifts after the decline operation completes. It declines the swap request; the employees are notified. |
| `shifts.delete` | `deputy.api.shifts.delete` | `destructive` | Delete an existing shift. |
| `shifts.deleteMatching` | `deputy.api.shifts.deleteMatching` | `destructive` | Delete the shifts that match the filters in the body (locations, areas, date range). |
| `shifts.deleteOpenInvitations` | `deputy.api.shifts.deleteOpenInvitations` | `destructive` | delete open shift invitations. |
| `shifts.get` | `deputy.api.shifts.get` | `read` | Retrieve shift data by given Id. |
| `shifts.getBidsStatusCounts` | `deputy.api.shifts.getBidsStatusCounts` | `read` | get the bid count for each status. |
| `shifts.getCopyStatus` | `deputy.api.shifts.getCopyStatus` | `read` | Get copy status. Gets the status of a copy operation. The copy status includes information about the copy operation such as the number of shifts copied, the number of shifts failed to copy, and the number of shifts pending copy. |
| `shifts.getDefaults` | `deputy.api.shifts.getDefaults` | `read` | Get default shifts. Gets default shift skeleton object for a given date, start time, end time, and area. This is a synchronous API that returns the default shift immediately with correct breaks depending on area and shift templates. The shifts must include required fields such as start/end times, employee assignment, and area. |
| `shifts.getManyDefaults` | `deputy.api.shifts.getManyDefaults` | `read` | Get default shifts for many dates and areas. Returns a default shift skeleton for every (date, area) combination in the request. Each item carries its own success flag so a single invalid input does not fail the whole call. |
| `shifts.getOpenStatusCounts` | `deputy.api.shifts.getOpenStatusCounts` | `read` | get count for each status in find replacement, open shift. |
| `shifts.getPendingSwap` | `deputy.api.shifts.getPendingSwap` | `read` | Get pending swap details. Retrieves detailed information about pending swap requests for a specific shift. Returns swap requests involving the specified shift, including source and target shift details, creator information, messages, and status. |
| `shifts.getPermissions` | `deputy.api.shifts.getPermissions` | `read` | Get shift permissions. Gets the permissions for a shift. The permissions include information about the permissions such as the ability to offer, swap, and cancel the shift. |
| `shifts.getPublishStatus` | `deputy.api.shifts.getPublishStatus` | `read` | Get the status of a shift publishing job by id. |
| `shifts.link` | `deputy.api.shifts.link` | `destructive` | Link shifts. Links two shifts together. This is a synchronous API that returns the linked shift immediately upon completion. The newShift must include required fields such as start/end times, employee assignment, and area. Optional override settings can be provided to bypass normal validation rules. A shift saved with isPublished true is published, and Deputy notifies its employee. |
| `shifts.list` | `deputy.api.shifts.list` | `read` | Retrieve list of shifts. |
| `shifts.listAggregated` | `deputy.api.shifts.listAggregated` | `read` | Retrieve an aggregated list of shifts. |
| `shifts.listHistory` | `deputy.api.shifts.listHistory` | `read` | List the change history of one shift. |
| `shifts.listLog` | `deputy.api.shifts.listLog` | `read` | List the activity log of one shift. |
| `shifts.listOpen` | `deputy.api.shifts.listOpen` | `read` | List open shifts (shifts any qualified employee can claim) that match the filters in the body. Live 12-08 Deputy answered 400 "Start date cannot be in the past" for a start before today. |
| `shifts.listOpenInvitations` | `deputy.api.shifts.listOpenInvitations` | `read` | get open shift invitation list. |
| `shifts.listOpenPendingApproval` | `deputy.api.shifts.listOpenPendingApproval` | `read` | Get pending approval open shifts. Retrieves open shifts that are pending approval. Returns shifts along with their associated bids and metadata. Supports filtering by location mode, date range, and pagination. Can return count-only results for performance. |
| `shifts.listRosters` | `deputy.api.shifts.listRosters` | `read` | manager to get rosters; replacement of v1 getRosters. |
| `shifts.listSwapsPendingApproval` | `deputy.api.shifts.listSwapsPendingApproval` | `read` | Get pending approval shift swaps. Retrieves shift swaps that are pending approval. Returns swap requests sorted by source shift start time and ID in ascending order. Supports filtering by location mode and pagination. Can return count-only results for performance. Includes metadata with location, area, and employee profile information. |
| `shifts.notifyOffers` | `deputy.api.shifts.notifyOffers` | `destructive` | Notify about a shift offer. Notifies about a shift offer. This is a synchronous API that returns the updated shifts after the offer is sent. Deputy sends the shift offer to the employees. |
| `shifts.patchMany` | `deputy.api.shifts.patchMany` | `write` | Bulk patch shifts (asynchronous). Partially updates multiple shifts in bulk using a patch mask. Only fields specified in the patchMask array will be updated. This is an asynchronous API that returns immediately with an operation ID in the response metadata.operation.id field. Use the operation ID to poll the /operations/v2/operations/{id} endpoint to check completion status. The operation processes patches in the background. Currently supports updating employee assignment and open shift status. |
| `shifts.previewPublish` | `deputy.api.shifts.previewPublish` | `read` | Get preview of shifts to be published. Returns all areas with unpublished shifts (including micro shifts) for the specified date range and locations. |
| `shifts.publish` | `deputy.api.shifts.publish` | `destructive` | Publish shifts (asynchronous). Publishes shifts to make them visible to employees and optionally sends notifications. This is an asynchronous API that returns immediately with an operation ID in the response metadata.operation.operationId field. Use the operation ID to poll the /operations/v2/operations/{id} endpoint to check completion status. The publish operation marks shifts as published and sends notifications based on the specified notification mode. It publishes the shifts, and Deputy notifies each employee of their published shifts. |
| `shifts.recommendSwap` | `deputy.api.shifts.recommendSwap` | `read` | Get shift swap recommendations. Retrieves recommended shift swaps for the specified shifts. Returns potential swap partners that would allow employees to exchange shifts. Supports filtering by employee IDs and pagination. Can include expanded metadata with location, area, and employee profile information. |
| `shifts.resave` | `deputy.api.shifts.resave` | `write` | Resave shifts (Asynchronous). Resaves shifts. This is a asynchronous API that returns the shifts scheduled to be resaved in the response. The operation processes resaves in the background. Currently, it doesn't return the operation status, but this should be updated. |
| `shifts.resumePublish` | `deputy.api.shifts.resumePublish` | `destructive` | Resume. It resumes a paused publishing job, which publishes the shifts and notifies their employees. |
| `shifts.searchMine` | `deputy.api.shifts.searchMine` | `read` | My schedule. Gets the schedule for the current user. The schedule includes information about the shifts for the current user such as the shifts, the bids, and the metadata. |
| `shifts.split` | `deputy.api.shifts.split` | `destructive` | Split a shift into multiple shifts. A shift saved with isPublished true is published, and Deputy notifies its employee. |
| `shifts.suggestEmployees` | `deputy.api.shifts.suggestEmployees` | `read` | Suggest employees for a shift. This is a synchronous API that returns a list of employees who are either recommended or not recommended taking into account hard constraints such as overlapping shifts and soft constraints such as unavailability, leave, not trained, not preferred, stressed, and onboarding status. The request must include required fields such as start/end times, employee and area. If the list is greater than 100, a cursor will be returned to paginate the remaining results. Optional filters can be provided to filter the employees considered for the shift. |
| `shifts.update` | `deputy.api.shifts.update` | `destructive` | Update an existing shift. A shift saved with isPublished true is published, and Deputy notifies its employee. |
| `shifts.updateMany` | `deputy.api.shifts.updateMany` | `write` | Bulk update shifts (asynchronous). Updates multiple shifts in bulk with field-level updates. Only fields specified in the fieldMasks array will be updated. This is an asynchronous API that returns immediately with an operation ID in the response metadata.operation.id field. Use the operation ID to poll the /operations/v2/operations/{id} endpoint to check completion status. The operation processes updates in the background. |
| `shifts.updateOpenShiftStatus` | `deputy.api.shifts.updateOpenShiftStatus` | `write` | Accept/decline an open shift. |
| `shifts.upsertMany` | `deputy.api.shifts.upsertMany` | `destructive` | Bulk create or update shifts (asynchronous). Creates or updates multiple shifts in bulk. This is an asynchronous API that returns immediately with an operation ID in the response metadata.operation.id field. Shifts without an ID will be created, while shifts with an ID will be updated. Use the operation ID to poll the /operations/v2/operations/{id} endpoint to check completion status. The operation processes upserts in the background. External IDs can be provided to track shifts from external systems. Optional override settings can bypass normal validation rules. A shift saved with isPublished true is published, and Deputy notifies its employee. |
| `shifts.validate` | `deputy.api.shifts.validate` | `read` | Validate external shifts. |
| `subscription.get` | `deputy.api.subscription.get` | `read` | Get product subscription details. |
| `subscription.listAddOns` | `deputy.api.subscription.listAddOns` | `read` | Get all add on products details. |
| `subscription.updateAddOns` | `deputy.api.subscription.updateAddOns` | `destructive` | Update. It changes the account's paid add-ons, which changes what Deputy bills. |
| `supervise.employees.addLocation` | `deputy.api.supervise.employees.addLocation` | `destructive` | Add a location to an employee, so they can be scheduled and clock on there. It gives the employee access to another location. |
| `supervise.employees.delete` | `deputy.api.supervise.employees.delete` | `destructive` | Delete an employee's account in Deputy. |
| `supervise.employees.get` | `deputy.api.supervise.employees.get` | `read` | Get the details of one employee by id. |
| `supervise.employees.getShiftInfo` | `deputy.api.supervise.employees.getShiftInfo` | `read` | Find out an employee's status: whether they are on shift, on a break or off, with the current timesheet and roster. |
| `supervise.employees.invite` | `deputy.api.supervise.employees.invite` | `destructive` | Invite an employee to Deputy. Deputy emails the employee an invitation to sign in. |
| `supervise.employees.list` | `deputy.api.supervise.employees.list` | `read` | Get details for all employees: one record per employee with contact, role and location fields (GET /api/v1/supervise/employee). |
| `supervise.employees.reactivate` | `deputy.api.supervise.employees.reactivate` | `write` | Re-activate a terminated employee. |
| `supervise.employees.removeLocation` | `deputy.api.supervise.employees.removeLocation` | `destructive` | Remove a location from an employee. It removes the employee's access to a location. |
| `supervise.employees.setAwardFromLibrary` | `deputy.api.supervise.employees.setAwardFromLibrary` | `write` | Set an employee's award (pay template) from the award library: country code, award code and optional pay rule overrides. |
| `supervise.employees.terminate` | `deputy.api.supervise.employees.terminate` | `destructive` | Terminate an employee. It ends the employee's employment: they can no longer sign in or be scheduled. |
| `supervise.employees.update` | `deputy.api.supervise.employees.update` | `write` | Update an existing employee by id (name, contact details, role and other fields). |
| `supervise.leave.listForEmployee` | `deputy.api.supervise.leave.listForEmployee` | `read` | List one employee's leave requests. |
| `supervise.rosters.getRecommendations` | `deputy.api.supervise.rosters.getRecommendations` | `read` | Get Deputy's suggested employees for one roster (shift) by id. |
| `supervise.rosters.listRecent` | `deputy.api.supervise.rosters.listRecent` | `read` | List rosters (shifts) from the last 12 hours and the next 36 hours. |
| `supervise.timesheets.end` | `deputy.api.supervise.timesheets.end` | `write` | Stop an employee's running timesheet (clock off). Live 12-08 Deputy answered 412 "The length of the timesheet is less than the minimum of 15 minutes. The timesheet will not be submitted." and removed the timesheet. |
| `supervise.timesheets.getDetails` | `deputy.api.supervise.timesheets.getDetails` | `read` | View one timesheet by id, with its breaks, pay lines and approval details. |
| `supervise.timesheets.pause` | `deputy.api.supervise.timesheets.pause` | `write` | Pause or unpause an employee's running timesheet (start or finish a break). |
| `supervise.timesheets.start` | `deputy.api.supervise.timesheets.start` | `write` | Start an employee's timesheet (clock on) at a location. |
| `supervise.unavailability.listForEmployee` | `deputy.api.supervise.unavailability.listForEmployee` | `read` | List one employee's unavailability entries. |
| `time.get` | `deputy.api.time.get` | `read` | Get the current system time of the account (date, time, Unix time and time zone). |
| `time.getForLocation` | `deputy.api.time.getForLocation` | `read` | Get the current system time at one location (location id), in its time zone. |
| `timesheetApproval.addComment` | `deputy.api.timesheetApproval.addComment` | `write` | Create a Timesheet comment. Adds a comment for the timesheet. |
| `timesheetApproval.approve` | `deputy.api.timesheetApproval.approve` | `write` | Approve Timesheet (Pay and Time). Approve a Timesheet. Can specify overrides for pay returns. |
| `timesheetApproval.approveMany` | `deputy.api.timesheetApproval.approveMany` | `write` | Batch Approve for Timesheet (time and pay). Approve time and pay for one or more timesheets matching the criteria. |
| `timesheetApproval.approveRoster` | `deputy.api.timesheetApproval.approveRoster` | `write` | Approve Roster (Pay and Time). Approve a Roster (async). Can specify overrides for pay returns. |
| `timesheetApproval.approveRosterSync` | `deputy.api.timesheetApproval.approveRosterSync` | `write` | Approve Roster Sync (Pay and Time). Approve a Roster (sync). Can specify overrides for pay returns. |
| `timesheetApproval.approveSync` | `deputy.api.timesheetApproval.approveSync` | `write` | Approve Timesheet Sync (Pay and Time). Approve a Timesheet. Can specify overrides for pay returns. Sync version of approveTimesheet. |
| `timesheetApproval.approveTime` | `deputy.api.timesheetApproval.approveTime` | `write` | Approve Time for Timesheet. Time-approve a Timesheet (async). |
| `timesheetApproval.approveTimeMany` | `deputy.api.timesheetApproval.approveTimeMany` | `write` | Batch Approve Time for Timesheet. Time-approve one or more Timesheet (async). Query works as sql AND condition for all the query options. |
| `timesheetApproval.approveTimeRoster` | `deputy.api.timesheetApproval.approveTimeRoster` | `write` | Approve Time for Roster. Time-approve a Roster (async). |
| `timesheetApproval.approveTimeRosterSync` | `deputy.api.timesheetApproval.approveTimeRosterSync` | `write` | Approve Time for Roster Sync. Time-approve a Roster (sync). |
| `timesheetApproval.approveTimeSync` | `deputy.api.timesheetApproval.approveTimeSync` | `write` | Approve Time for Timesheet Sync. Time-approve a Timesheet (sync). |
| `timesheetApproval.cancelDisputeAttestation` | `deputy.api.timesheetApproval.cancelDisputeAttestation` | `write` | Cancel dispute particular timesheet. Cancel dispute attestation timesheet. |
| `timesheetApproval.confirmAttestation` | `deputy.api.timesheetApproval.confirmAttestation` | `write` | confirm particular timesheet. Confirm attestation timesheet. |
| `timesheetApproval.create` | `deputy.api.timesheetApproval.create` | `write` | Add Timesheet. Create a Timesheet. |
| `timesheetApproval.discard` | `deputy.api.timesheetApproval.discard` | `destructive` | Discard Timesheet. Discard a Timesheet. |
| `timesheetApproval.discardMany` | `deputy.api.timesheetApproval.discardMany` | `destructive` | Batch Discard Timesheets. Discard timesheets. |
| `timesheetApproval.discardRoster` | `deputy.api.timesheetApproval.discardRoster` | `destructive` | Discard Roster. Discard a Roster. |
| `timesheetApproval.disputeAttestation` | `deputy.api.timesheetApproval.disputeAttestation` | `write` | Dispute particular timesheet. Dispute attestation timesheet. |
| `timesheetApproval.endShift` | `deputy.api.timesheetApproval.endShift` | `write` | End shift for a timesheet. |
| `timesheetApproval.forecastMany` | `deputy.api.timesheetApproval.forecastMany` | `read` | Batch Approve Time for Timesheet. Bulk action trigger forecast. |
| `timesheetApproval.getApplicableRangeSummary` | `deputy.api.timesheetApproval.getApplicableRangeSummary` | `read` | Get summarise applicable range either a payCycleId or an employeeId and dateRange. |
| `timesheetApproval.getConfig` | `deputy.api.timesheetApproval.getConfig` | `read` | Get User Access such as Permission / Role specifically for timesheet. Get user's permissions and config related to timesheet. |
| `timesheetApproval.getPayReturnRates` | `deputy.api.timesheetApproval.getPayReturnRates` | `read` | Get Pay Return Rates. Get the pay return rates for a specific timesheet. |
| `timesheetApproval.getPaySuggestion` | `deputy.api.timesheetApproval.getPaySuggestion` | `read` | Get Pay Suggestion. Get the pay suggestion for a specific timesheet. |
| `timesheetApproval.getRoster` | `deputy.api.timesheetApproval.getRoster` | `read` | Get Roster. Fetch a roster by ID with detailed information including child rosters and area details. |
| `timesheetApproval.listEmployeesByStatus` | `deputy.api.timesheetApproval.listEmployeesByStatus` | `read` | Get Employees for Status Grouping. Get paginated list of employee IDs grouped by timesheet status for the groupByStatus feature. Employees with pending timesheets are grouped first, followed by employees with no pending timesheets. |
| `timesheetApproval.listQuestions` | `deputy.api.timesheetApproval.listQuestions` | `read` | Get Timesheet Questions. List all timesheet questions which are visible for this timesheet. Optionally override the timesheet properties. |
| `timesheetApproval.markPaid` | `deputy.api.timesheetApproval.markPaid` | `write` | Mark as paid. Mark a single timesheet as paid. |
| `timesheetApproval.markPaidMany` | `deputy.api.timesheetApproval.markPaidMany` | `write` | Batch mark as paid. Mark multiple timesheets as paid. |
| `timesheetApproval.markUnpaid` | `deputy.api.timesheetApproval.markUnpaid` | `write` | Mark as unpaid. Mark a single timesheet as unpaid. |
| `timesheetApproval.markUnpaidMany` | `deputy.api.timesheetApproval.markUnpaidMany` | `write` | Batch mark as unpaid. Mark multiple timesheets as unpaid. |
| `timesheetApproval.reapprove` | `deputy.api.timesheetApproval.reapprove` | `write` | Reapprove Timesheet. Reapprove a Timesheet. |
| `timesheetApproval.reinstate` | `deputy.api.timesheetApproval.reinstate` | `write` | Reinstate Timesheet. Reinstate a discarded Timesheet. |
| `timesheetApproval.resolveDisputedAttestation` | `deputy.api.timesheetApproval.resolveDisputedAttestation` | `write` | Resolve disputed attestation timesheet for managers. |
| `timesheetApproval.suggestRounding` | `deputy.api.timesheetApproval.suggestRounding` | `read` | Suggest Timesheet Rounding. Suggests a timesheet rounding based on the timesheet's start, end times and mealbreak. |
| `timesheetApproval.unapprovePay` | `deputy.api.timesheetApproval.unapprovePay` | `write` | Unapprove Pay for Timesheet. Unapprove Pay for a timesheet, leaving it in Time Approved state. |
| `timesheetApproval.unapprovePayMany` | `deputy.api.timesheetApproval.unapprovePayMany` | `write` | Batch Unapprove Pay for Timesheets. Unapprove pay for timesheets, leaving them in Time Approved state. |
| `timesheetApproval.unapproveTime` | `deputy.api.timesheetApproval.unapproveTime` | `write` | Un-Approve Timesheet. Un-approve a Timesheet. |
| `timesheetApproval.unapproveTimeMany` | `deputy.api.timesheetApproval.unapproveTimeMany` | `write` | Batch Unapprove for Timesheets. Unapprove pay and time for timesheets. |
| `timesheetApproval.update` | `deputy.api.timesheetApproval.update` | `write` | Update Timesheet. Update a Timesheet. |
| `timesheetApproval.validateCreate` | `deputy.api.timesheetApproval.validateCreate` | `read` | Validate Create Timesheet. Validate a timesheet creation request. Runs pre-execution validation and returns structured validation errors without persisting any changes. |
| `timesheetApproval.validateUpdate` | `deputy.api.timesheetApproval.validateUpdate` | `read` | Validate Update Timesheet. Validate a timesheet update request. Runs pre-execution validation and returns structured validation errors without persisting any changes. |
| `timesheetExport.getConfig` | `deputy.api.timesheetExport.getConfig` | `read` | Get the account's timesheet export configuration. |
| `timesheetExport.getFeatureStatus` | `deputy.api.timesheetExport.getFeatureStatus` | `read` | Get status of the timesheet export feature (enabled/disabled). |
| `timesheetExport.getRateSummary` | `deputy.api.timesheetExport.getRateSummary` | `read` | Fetch a summary grouped and sorted by rate. |
| `timesheetExport.getSummary` | `deputy.api.timesheetExport.getSummary` | `read` | Fetch a summary by filtering timesheets given filters. |
| `timesheetExport.listPayPeriodFilters` | `deputy.api.timesheetExport.listPayPeriodFilters` | `read` | Get options to populate the pay period filters. |
| `timesheetExport.refreshEmployeeFilters` | `deputy.api.timesheetExport.refreshEmployeeFilters` | `write` | Refresh the employee filter options. |
| `timesheetExport.refreshLocationFilters` | `deputy.api.timesheetExport.refreshLocationFilters` | `write` | Refresh the location filter options. |
| `timesheetExport.refreshPayCenterFilters` | `deputy.api.timesheetExport.refreshPayCenterFilters` | `write` | Refresh the pay center filter options. |
| `timesheets.autoEnd` | `deputy.api.timesheets.autoEnd` | `write` | End a timesheet without children, automatically calculates children from roster Only requires timesheet ID. All other data (start, end, children, meal breaks) are calculated automatically. |
| `timesheets.create` | `deputy.api.timesheets.create` | `write` | Create a new timesheets. |
| `timesheets.delete` | `deputy.api.timesheets.delete` | `destructive` | Delete an existing timesheets. |
| `timesheets.end` | `deputy.api.timesheets.end` | `write` | End a running timesheet by id (clock the employee off). |
| `timesheets.export` | `deputy.api.timesheets.export` | `write` | Export timesheets that match the body to payroll; the answer carries the export id. |
| `timesheets.get` | `deputy.api.timesheets.get` | `read` | Retrieve timesheets data by given Id. |
| `timesheets.list` | `deputy.api.timesheets.list` | `read` | Retrieve list of timesheets. |
| `timesheets.listForExport` | `deputy.api.timesheets.listForExport` | `read` | Retrieve list of timesheets by export id. |
| `timesheets.pause` | `deputy.api.timesheets.pause` | `write` | Pause or unpause running timesheets (start or end a break). |
| `timesheets.start` | `deputy.api.timesheets.start` | `write` | Start a timesheet (clock an employee on) at a location and area. |
| `timesheets.update` | `deputy.api.timesheets.update` | `write` | Update an existing in progress timesheets. |
| `weather.getLocationDaily` | `deputy.api.weather.getLocationDaily` | `read` | Retrieve daily aggregated weather data. |
| `webhooks.trigger` | `deputy.api.webhooks.trigger` | `destructive` | Trigger webhooks for specific entities. Deputy sends the records to every webhook subscribed to them. |
| `webhooks.triggerBulk` | `deputy.api.webhooks.triggerBulk` | `destructive` | Trigger multiple webhook requests in bulk. Deputy sends the records to every webhook subscribed to them. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/deputy

## License

Apache-2.0
