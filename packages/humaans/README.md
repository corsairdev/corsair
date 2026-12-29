# @corsair-dev/humaans

Manage people, locations, teams, time away, and HR records in Humaans.

## Install

```bash
pnpm add @corsair-dev/humaans
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bankAccounts.create` | `humaans.api.bankAccounts.create` | `destructive` | Create a bank account. Uses the connected company and the permissions of the access token. |
| `bankAccounts.delete` | `humaans.api.bankAccounts.delete` | `destructive` | Permanently deletes a bank account. It cannot be undone. |
| `bankAccounts.get` | `humaans.api.bankAccounts.get` | `read` | Retrieves the bank account with the given ID. |
| `bankAccounts.list` | `humaans.api.bankAccounts.list` | `read` | Returns a list of bank accounts. |
| `bankAccounts.update` | `humaans.api.bankAccounts.update` | `destructive` | Update a bank account. Uses the connected company and the permissions of the access token. |
| `companies.get` | `humaans.api.companies.get` | `read` | Retrieves the company with the given ID. |
| `companies.list` | `humaans.api.companies.list` | `read` | Returns a list of companies. |
| `companies.update` | `humaans.api.companies.update` | `write` | Update a company. Uses the connected company and the permissions of the access token. |
| `compensations.create` | `humaans.api.compensations.create` | `destructive` | Any number of compensations can be created per each employee, but only the compensation with the highest effectiveDate that is not in the future will be considered as the active compensation of that compensation type. Note, that to preserve accurate records and history typically you want to create new compensations instead of editing existing ones when amounts, periods or other aspects of the compensation change. |
| `compensations.delete` | `humaans.api.compensations.delete` | `destructive` | Permanently deletes a compensation. It cannot be undone. |
| `compensations.get` | `humaans.api.compensations.get` | `read` | Retrieves the compensation with the given ID. |
| `compensations.list` | `humaans.api.compensations.list` | `read` | Returns a list of compensations. |
| `compensations.update` | `humaans.api.compensations.update` | `destructive` | Updates the compensation object. Note, that to preserve accurate records and history typically you want to create new compensations instead of editing existing ones when amounts, periods or other aspects of the compensation change. |
| `compensationTypes.get` | `humaans.api.compensationTypes.get` | `read` | Retrieves the compensation type with the given ID. |
| `compensationTypes.list` | `humaans.api.compensationTypes.list` | `read` | Returns a list of compensation types. |
| `contractTypes.create` | `humaans.api.contractTypes.create` | `write` | Create a contract type. Uses the connected company and the permissions of the access token. |
| `contractTypes.delete` | `humaans.api.contractTypes.delete` | `destructive` | Deletes the contract type. Contract types used by any employment terms cannot be deleted, archive them instead. |
| `contractTypes.get` | `humaans.api.contractTypes.get` | `read` | Retrieves the contract type with the given ID. |
| `contractTypes.list` | `humaans.api.contractTypes.list` | `read` | Returns a list of contract types. |
| `contractTypes.update` | `humaans.api.contractTypes.update` | `write` | Updates the contract type. Renaming it also updates contractType on the people it applies to. Archive a contract type that is no longer used with isArchived . |
| `customFields.create` | `humaans.api.customFields.create` | `write` | Create a custom field. Uses the connected company and the permissions of the access token. |
| `customFields.delete` | `humaans.api.customFields.delete` | `destructive` | Permanently deletes a custom field. It cannot be undone. |
| `customFields.get` | `humaans.api.customFields.get` | `read` | Retrieves the custom field with the given ID. |
| `customFields.list` | `humaans.api.customFields.list` | `read` | Returns a list of custom fields. |
| `customFields.update` | `humaans.api.customFields.update` | `write` | Update a custom field. Uses the connected company and the permissions of the access token. |
| `customValues.create` | `humaans.api.customValues.create` | `write` | Create a custom value. Uses the connected company and the permissions of the access token. |
| `customValues.delete` | `humaans.api.customValues.delete` | `destructive` | Permanently deletes a custom value. It cannot be undone. |
| `customValues.get` | `humaans.api.customValues.get` | `read` | Retrieves the custom value with the given ID. |
| `customValues.list` | `humaans.api.customValues.list` | `read` | Returns a list of custom values. |
| `customValues.update` | `humaans.api.customValues.update` | `write` | Update a custom value. Uses the connected company and the permissions of the access token. |
| `dataExports.delete` | `humaans.api.dataExports.delete` | `destructive` | Permanently deletes a data export. It cannot be undone. Note that data exports expire automatically after a short period of time. |
| `documents.create` | `humaans.api.documents.create` | `destructive` | Create a document. Uses the connected company and the permissions of the access token. |
| `documents.delete` | `humaans.api.documents.delete` | `destructive` | Permanently deletes a document. It cannot be undone. |
| `documents.get` | `humaans.api.documents.get` | `read` | Retrieves the document with the given ID. |
| `documents.list` | `humaans.api.documents.list` | `read` | Returns a list of documents. |
| `documents.update` | `humaans.api.documents.update` | `destructive` | Update a document. Uses the connected company and the permissions of the access token. |
| `documentTypes.create` | `humaans.api.documentTypes.create` | `write` | Create a document type. Uses the connected company and the permissions of the access token. |
| `documentTypes.delete` | `humaans.api.documentTypes.delete` | `destructive` | Permanently deletes a document type. It cannot be undone. |
| `documentTypes.list` | `humaans.api.documentTypes.list` | `read` | Returns a list of document types. |
| `documentTypes.update` | `humaans.api.documentTypes.update` | `write` | Update a document type. Uses the connected company and the permissions of the access token. |
| `emergencyContacts.create` | `humaans.api.emergencyContacts.create` | `write` | Create an emergency contact. Uses the connected company and the permissions of the access token. |
| `emergencyContacts.delete` | `humaans.api.emergencyContacts.delete` | `destructive` | Permanently deletes an emergency contact. It cannot be undone. |
| `emergencyContacts.get` | `humaans.api.emergencyContacts.get` | `read` | Retrieves the emergency contact with the given ID. |
| `emergencyContacts.list` | `humaans.api.emergencyContacts.list` | `read` | Returns a list of emergency contacts. |
| `emergencyContacts.update` | `humaans.api.emergencyContacts.update` | `write` | Update an emergency contact. Uses the connected company and the permissions of the access token. |
| `employmentTerms.create` | `humaans.api.employmentTerms.create` | `write` | Creates employment terms that take effect on effectiveDate . Fields that are omitted keep the values of the terms in effect before effectiveDate , except note and customValues . To keep an accurate history, create new terms when something changes rather than editing existing ones. |
| `employmentTerms.delete` | `humaans.api.employmentTerms.delete` | `destructive` | Deletes the employment terms. The previous terms stay in effect until the next ones take effect. |
| `employmentTerms.get` | `humaans.api.employmentTerms.get` | `read` | Retrieves the employment terms record with the given ID. |
| `employmentTerms.list` | `humaans.api.employmentTerms.list` | `read` | Returns a list of employment terms. To get the full history of a person, filter by personId and sort with $sort[effectiveDate]=1 . |
| `employmentTerms.update` | `humaans.api.employmentTerms.update` | `write` | Updates the employment terms object. To keep an accurate history, create new terms when something changes rather than editing existing ones. |
| `equipment.create` | `humaans.api.equipment.create` | `write` | Create an equipment. Uses the connected company and the permissions of the access token. |
| `equipment.delete` | `humaans.api.equipment.delete` | `destructive` | Permanently deletes an equipment. It cannot be undone. |
| `equipment.get` | `humaans.api.equipment.get` | `read` | Retrieves the equipment with the given ID. |
| `equipment.list` | `humaans.api.equipment.list` | `read` | Returns a list of equipment. |
| `equipment.update` | `humaans.api.equipment.update` | `write` | Update an equipment. Uses the connected company and the permissions of the access token. |
| `equipmentNames.list` | `humaans.api.equipmentNames.list` | `read` | Returns a list of equipment names. |
| `equipmentTypes.list` | `humaans.api.equipmentTypes.list` | `read` | Returns a list of equipment types. |
| `identityDocuments.create` | `humaans.api.identityDocuments.create` | `write` | Create an identity document. Uses the connected company and the permissions of the access token. |
| `identityDocuments.delete` | `humaans.api.identityDocuments.delete` | `destructive` | Permanently deletes an identity document. It cannot be undone. |
| `identityDocuments.get` | `humaans.api.identityDocuments.get` | `read` | Retrieves the identity document with the given ID. |
| `identityDocuments.list` | `humaans.api.identityDocuments.list` | `read` | Returns a list of identity documents. |
| `identityDocuments.update` | `humaans.api.identityDocuments.update` | `write` | Update an identity document. Uses the connected company and the permissions of the access token. |
| `identityDocumentTypes.list` | `humaans.api.identityDocumentTypes.list` | `read` | Returns a list of identity document types. |
| `jobLibraryLevels.create` | `humaans.api.jobLibraryLevels.create` | `write` | Create a job library level. Uses the connected company and the permissions of the access token. |
| `jobLibraryLevels.delete` | `humaans.api.jobLibraryLevels.delete` | `destructive` | Permanently deletes a job library level. It cannot be undone. |
| `jobLibraryLevels.get` | `humaans.api.jobLibraryLevels.get` | `read` | Retrieves the job library level with the given ID. |
| `jobLibraryLevels.list` | `humaans.api.jobLibraryLevels.list` | `read` | Returns a list of job library levels. |
| `jobLibraryLevels.update` | `humaans.api.jobLibraryLevels.update` | `write` | Update a job library level. Uses the connected company and the permissions of the access token. |
| `jobLibraryProfiles.create` | `humaans.api.jobLibraryProfiles.create` | `write` | Create a job library profile. Uses the connected company and the permissions of the access token. |
| `jobLibraryProfiles.delete` | `humaans.api.jobLibraryProfiles.delete` | `destructive` | Permanently deletes a job library profile. It cannot be undone. |
| `jobLibraryProfiles.get` | `humaans.api.jobLibraryProfiles.get` | `read` | Retrieves the job library profile with the given ID. |
| `jobLibraryProfiles.list` | `humaans.api.jobLibraryProfiles.list` | `read` | Returns a list of job library profiles. |
| `jobLibraryProfiles.update` | `humaans.api.jobLibraryProfiles.update` | `write` | Update a job library profile. Uses the connected company and the permissions of the access token. |
| `jobLibraryRoles.create` | `humaans.api.jobLibraryRoles.create` | `write` | Create a job library role. Uses the connected company and the permissions of the access token. |
| `jobLibraryRoles.delete` | `humaans.api.jobLibraryRoles.delete` | `destructive` | Permanently deletes a job library role. It cannot be undone. |
| `jobLibraryRoles.get` | `humaans.api.jobLibraryRoles.get` | `read` | Retrieves the job library role with the given ID. |
| `jobLibraryRoles.list` | `humaans.api.jobLibraryRoles.list` | `read` | Returns a list of job library roles. |
| `jobLibraryRoles.update` | `humaans.api.jobLibraryRoles.update` | `write` | Update a job library role. Uses the connected company and the permissions of the access token. |
| `jobRoles.create` | `humaans.api.jobRoles.create` | `destructive` | An employee can have any number of job roles. The role in effect is the one with the latest effectiveDate that is not in the future. To keep an accurate history, create a new role when a job title, manager or other part of the role changes, rather than editing the existing one. Custom values are not copied from the previous role, so include them in customValues . |
| `jobRoles.delete` | `humaans.api.jobRoles.delete` | `destructive` | Permanently deletes a job role. It cannot be undone. Note that every employee must have at least one job role, deleting the last job role is going to return an error. |
| `jobRoles.get` | `humaans.api.jobRoles.get` | `read` | Retrieves the job role with the given ID. |
| `jobRoles.list` | `humaans.api.jobRoles.list` | `read` | Returns a list of job roles. |
| `jobRoles.update` | `humaans.api.jobRoles.update` | `destructive` | Updates the job role object. Note, that to preserve accurate records and history typically you want to create new roles instead of editing existing ones when job titles, managers or other aspects of the role change. |
| `leavingReasons.create` | `humaans.api.leavingReasons.create` | `write` | Create a leaving reason. Uses the connected company and the permissions of the access token. |
| `leavingReasons.delete` | `humaans.api.leavingReasons.delete` | `destructive` | Deletes the leaving reason. Leaving reasons given to anyone cannot be deleted, archive them instead. |
| `leavingReasons.get` | `humaans.api.leavingReasons.get` | `read` | Retrieves the leaving reason with the given ID. |
| `leavingReasons.list` | `humaans.api.leavingReasons.list` | `read` | Returns a list of leaving reasons. |
| `leavingReasons.update` | `humaans.api.leavingReasons.update` | `write` | Updates the leaving reason. Archive a leaving reason that is no longer used with isArchived . |
| `locations.create` | `humaans.api.locations.create` | `write` | Create a location. Uses the connected company and the permissions of the access token. |
| `locations.delete` | `humaans.api.locations.delete` | `destructive` | Permanently deletes a location. It cannot be undone. |
| `locations.get` | `humaans.api.locations.get` | `read` | Retrieves the location with the given ID. |
| `locations.list` | `humaans.api.locations.list` | `read` | Returns a list of locations. |
| `locations.update` | `humaans.api.locations.update` | `write` | Update a location. Uses the connected company and the permissions of the access token. |
| `me.list` | `humaans.api.me.list` | `read` | Retrieves the currently logged in user. |
| `orgHierarchies.get` | `humaans.api.orgHierarchies.get` | `read` | Retrieves the org hierarchy with the given ID. |
| `orgHierarchies.list` | `humaans.api.orgHierarchies.list` | `read` | Returns a list of org hierarchies. |
| `orgUnitAssignments.get` | `humaans.api.orgUnitAssignments.get` | `read` | Retrieves the org unit assignment with the given ID. |
| `orgUnitAssignments.list` | `humaans.api.orgUnitAssignments.list` | `read` | Returns a list of org unit assignments. |
| `orgUnits.get` | `humaans.api.orgUnits.get` | `read` | Retrieves the org unit with the given ID. |
| `orgUnits.list` | `humaans.api.orgUnits.list` | `read` | Returns a list of org units. |
| `people.create` | `humaans.api.people.create` | `destructive` | People can be created in 2 ways - with status active or newHire . By default, when not specified otherwise, employees get created with active status. In this case, all of the required fields as specified below must be provided. It is possible to create people with status set to newHire . This is typically done in Applicant Tracking System (ATS) integrations. When creating a person as a new hire only one of email or personalEmail is required and all of the other fields are optional. When creating new hires, you can make use of the source and sourceId fields to specify extra metadata about where the new hire was imported from. New hires are only visible to Owner and Admin roles. Their full profiles can not be opened until their status is updated to active . To do so, use the patch method, set the status to active and provide any of the missing required fields that were not provided when creating the new hire. |
| `people.delete` | `humaans.api.people.delete` | `destructive` | Permanently deletes a person. It cannot be undone. |
| `people.get` | `humaans.api.people.get` | `read` | Retrieves the person with the given ID. |
| `people.list` | `humaans.api.people.list` | `read` | Returns a list of people. By default, only people with status active are returned. These are people that are actively employed at the company. Note that people that have already started and people that have the employment start date in the future are considered to be active. If the last working day is set and is in the past, the status changes to offboarded . Fetch only offboarded people with ?status=offboarded . People that are imported from Applicant Tracking Systems (ATS) have the status of newHire . New hires is a way to add people into the system with limited data (e.g. without work email or place of work). Once the missing data is available and is populated, the new hires can be promoted to active status. Fetch only new hires with ?status=newHire . To fetch all people at once, use ?status=all . Note: be cautious when fetching all people, as new statuses might get introduced in the future. It is also possible to fetch multiple statuses at once, e.g. ?status[$in]=active&status[$in]=offboarded . |
| `people.update` | `humaans.api.people.update` | `destructive` | To offboard a person, set the employmentEndDate (and if relevant lastWorkingDay ) to some past or future date. Once that date is in the past (with respect to the UTC timezone), the employee is considered to be offboarded, and their status field will switch to offboarded . |
| `performanceCycleInstances.get` | `humaans.api.performanceCycleInstances.get` | `read` | Retrieves the performance instance with the given ID. |
| `performanceCycleInstances.list` | `humaans.api.performanceCycleInstances.list` | `read` | Returns a list of performance instances. |
| `performanceCycleReviews.get` | `humaans.api.performanceCycleReviews.get` | `read` | Retrieves the performance review with the given ID. |
| `performanceCycleReviews.list` | `humaans.api.performanceCycleReviews.list` | `read` | Returns a list of performance reviews. |
| `performanceCycleReviewTemplates.get` | `humaans.api.performanceCycleReviewTemplates.get` | `read` | Retrieves the performance template with the given ID. |
| `performanceCycleReviewTemplates.list` | `humaans.api.performanceCycleReviewTemplates.list` | `read` | Returns a list of performance templates. |
| `performanceCycles.get` | `humaans.api.performanceCycles.get` | `read` | Retrieves the performance cycle with the given ID. |
| `performanceCycles.list` | `humaans.api.performanceCycles.list` | `read` | Returns a list of performance cycles. |
| `publicHolidayCalendarDays.create` | `humaans.api.publicHolidayCalendarDays.create` | `write` | Create a custom public holiday calendar day. |
| `publicHolidayCalendarDays.delete` | `humaans.api.publicHolidayCalendarDays.delete` | `destructive` | Delete a Public holiday calendar day. Uses the connected company and the permissions of the access token. |
| `publicHolidayCalendarDays.get` | `humaans.api.publicHolidayCalendarDays.get` | `read` | Retrieve a Public holiday calendar day. Uses the connected company and the permissions of the access token. |
| `publicHolidayCalendarDays.list` | `humaans.api.publicHolidayCalendarDays.list` | `read` | List all Public holiday calendar days. Uses the connected company and the permissions of the access token. |
| `publicHolidayCalendarDays.update` | `humaans.api.publicHolidayCalendarDays.update` | `write` | Update a Public holiday calendar day. Uses the connected company and the permissions of the access token. |
| `publicHolidayCalendars.list` | `humaans.api.publicHolidayCalendars.list` | `read` | List all public holiday calendars. Uses the connected company and the permissions of the access token. |
| `publicHolidays.list` | `humaans.api.publicHolidays.list` | `read` | Returns a list of public holidays. |
| `spaces.create` | `humaans.api.spaces.create` | `write` | Create a space. Uses the connected company and the permissions of the access token. |
| `spaces.delete` | `humaans.api.spaces.delete` | `destructive` | Permanently deletes a space. It cannot be undone. |
| `spaces.get` | `humaans.api.spaces.get` | `read` | Retrieves the space with the given ID. |
| `spaces.list` | `humaans.api.spaces.list` | `read` | Returns a list of spaces. |
| `spaces.update` | `humaans.api.spaces.update` | `write` | Update a space. Uses the connected company and the permissions of the access token. |
| `timeAway.create` | `humaans.api.timeAway.create` | `write` | Create a time away. Uses the connected company and the permissions of the access token. |
| `timeAway.delete` | `humaans.api.timeAway.delete` | `destructive` | Permanently deletes a time away. It cannot be undone. |
| `timeAway.get` | `humaans.api.timeAway.get` | `read` | Retrieves the time away with the given ID. |
| `timeAway.list` | `humaans.api.timeAway.list` | `read` | Returns a list of time away entries. The time away entries can be filtered using more complex filter conditions. |
| `timeAway.update` | `humaans.api.timeAway.update` | `write` | Update a time away. Uses the connected company and the permissions of the access token. |
| `timeAwayAdjustments.create` | `humaans.api.timeAwayAdjustments.create` | `write` | Create a time away adjustment. Uses the connected company and the permissions of the access token. |
| `timeAwayAdjustments.delete` | `humaans.api.timeAwayAdjustments.delete` | `destructive` | Permanently deletes a time away adjustment. It cannot be undone. |
| `timeAwayAdjustments.get` | `humaans.api.timeAwayAdjustments.get` | `read` | Retrieves the time away adjustment with the given ID. |
| `timeAwayAdjustments.list` | `humaans.api.timeAwayAdjustments.list` | `read` | Returns a list of time away adjustments. |
| `timeAwayAdjustments.update` | `humaans.api.timeAwayAdjustments.update` | `write` | Update a time away adjustment. Uses the connected company and the permissions of the access token. |
| `timeAwayAllocations.create` | `humaans.api.timeAwayAllocations.create` | `destructive` | Create a time away allocation. Uses the connected company and the permissions of the access token. |
| `timeAwayAllocations.delete` | `humaans.api.timeAwayAllocations.delete` | `destructive` | Permanently deletes a time away allocation. It cannot be undone. |
| `timeAwayAllocations.get` | `humaans.api.timeAwayAllocations.get` | `read` | Retrieves the time away allocation with the given ID. |
| `timeAwayAllocations.list` | `humaans.api.timeAwayAllocations.list` | `read` | Returns a list of time away allocations. |
| `timeAwayAllocations.update` | `humaans.api.timeAwayAllocations.update` | `destructive` | Update a time away allocation. Uses the connected company and the permissions of the access token. |
| `timeAwayPeriods.list` | `humaans.api.timeAwayPeriods.list` | `read` | Returns a list of time away periods. |
| `timeAwayPolicies.create` | `humaans.api.timeAwayPolicies.create` | `write` | Create a time away policy. Uses the connected company and the permissions of the access token. |
| `timeAwayPolicies.delete` | `humaans.api.timeAwayPolicies.delete` | `destructive` | Permanently deletes a time away policy. It cannot be undone. |
| `timeAwayPolicies.get` | `humaans.api.timeAwayPolicies.get` | `read` | Retrieves the time away policy with the given ID. |
| `timeAwayPolicies.list` | `humaans.api.timeAwayPolicies.list` | `read` | Returns a list of time away policies. |
| `timeAwayPolicies.update` | `humaans.api.timeAwayPolicies.update` | `write` | Update a time away policy. Uses the connected company and the permissions of the access token. |
| `timeAwayTypes.create` | `humaans.api.timeAwayTypes.create` | `write` | Create a time away type. Uses the connected company and the permissions of the access token. |
| `timeAwayTypes.delete` | `humaans.api.timeAwayTypes.delete` | `destructive` | Permanently deletes a time away type. It cannot be undone. |
| `timeAwayTypes.get` | `humaans.api.timeAwayTypes.get` | `read` | Retrieves the time away type with the given ID. |
| `timeAwayTypes.list` | `humaans.api.timeAwayTypes.list` | `read` | Returns a list of time away types. |
| `timeAwayTypes.update` | `humaans.api.timeAwayTypes.update` | `write` | Update a time away type. Uses the connected company and the permissions of the access token. |
| `timesheetEntries.create` | `humaans.api.timesheetEntries.create` | `write` | Create a timesheet entry. Uses the connected company and the permissions of the access token. |
| `timesheetEntries.delete` | `humaans.api.timesheetEntries.delete` | `destructive` | Permanently deletes a timesheet entry. It cannot be undone. |
| `timesheetEntries.get` | `humaans.api.timesheetEntries.get` | `read` | Retrieves the timesheet entry with the given ID. |
| `timesheetEntries.list` | `humaans.api.timesheetEntries.list` | `read` | Returns a list of timesheet entries. The timesheet entries can be filtered using more complex filter conditions. |
| `timesheetEntries.update` | `humaans.api.timesheetEntries.update` | `write` | Update a timesheet entry. Uses the connected company and the permissions of the access token. |
| `timesheetSubmissions.create` | `humaans.api.timesheetSubmissions.create` | `destructive` | Create a timesheet submission. Uses the connected company and the permissions of the access token. |
| `timesheetSubmissions.delete` | `humaans.api.timesheetSubmissions.delete` | `destructive` | Permanently deletes a timesheet submission. It cannot be undone. |
| `timesheetSubmissions.get` | `humaans.api.timesheetSubmissions.get` | `read` | Retrieves the timesheet submission with the given ID. |
| `timesheetSubmissions.list` | `humaans.api.timesheetSubmissions.list` | `read` | The timesheet submissions can be filtered using more complex filter conditions. |
| `timesheetSubmissions.update` | `humaans.api.timesheetSubmissions.update` | `destructive` | Update a timesheet submission. Uses the connected company and the permissions of the access token. |
| `tokenInfo.get` | `humaans.api.tokenInfo.get` | `read` | Retrieves the scopes assigned to the current token and when it expires. |
| `webhooks.create` | `humaans.api.webhooks.create` | `destructive` | Create a webhook. Uses the connected company and the permissions of the access token. |
| `webhooks.delete` | `humaans.api.webhooks.delete` | `destructive` | Permanently deletes a webhook. It cannot be undone. |
| `webhooks.get` | `humaans.api.webhooks.get` | `read` | Retrieves the webhook with the given ID. |
| `webhooks.list` | `humaans.api.webhooks.list` | `read` | Returns a list of webhooks. |
| `webhooks.update` | `humaans.api.webhooks.update` | `destructive` | Update a webhook. Uses the connected company and the permissions of the access token. |
| `workingPatternAllocations.create` | `humaans.api.workingPatternAllocations.create` | `write` | Create a working pattern allocation. Uses the connected company and the permissions of the access token. |
| `workingPatternAllocations.delete` | `humaans.api.workingPatternAllocations.delete` | `destructive` | Permanently deletes a working pattern allocation. It cannot be undone. |
| `workingPatternAllocations.get` | `humaans.api.workingPatternAllocations.get` | `read` | Retrieves the working pattern allocation with the given ID. |
| `workingPatternAllocations.list` | `humaans.api.workingPatternAllocations.list` | `read` | Returns a list of working pattern allocations. |
| `workingPatternAllocations.update` | `humaans.api.workingPatternAllocations.update` | `write` | Update a working pattern allocation. Uses the connected company and the permissions of the access token. |
| `workingPatterns.create` | `humaans.api.workingPatterns.create` | `write` | Create a working pattern. Uses the connected company and the permissions of the access token. |
| `workingPatterns.delete` | `humaans.api.workingPatterns.delete` | `destructive` | Permanently deletes a working pattern. It cannot be undone. |
| `workingPatterns.get` | `humaans.api.workingPatterns.get` | `read` | Retrieves the working pattern with the given ID. |
| `workingPatterns.list` | `humaans.api.workingPatterns.list` | `read` | Returns a list of working patterns. |
| `workingPatterns.update` | `humaans.api.workingPatterns.update` | `write` | Update a working pattern. Uses the connected company and the permissions of the access token. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 28 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/humaans

## License

Apache-2.0
